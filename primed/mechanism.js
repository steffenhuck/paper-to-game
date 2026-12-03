// WHICH WAY THE ARROW RUNS — the mechanism. The single source of truth: every rule that moves anything on screen
// lives here. Runs unchanged in Node (calibration.js, numbers.js) and in the browser (inlined verbatim by build.py).
// Reconstructed from Adena & Huck (2024), PLoS ONE 19(6): e0303133, https://doi.org/10.1371/journal.pone.0303133
// The paper reports means of a "feeling worse" score (the share of four yes/no answers that say "worse than a year
// ago" / "worse next year"). The game draws individual respondents whose answers average to those means; the
// individuals are our construction, the means are the paper's.
(function (root) {
'use strict';

var CONFIG = {
  // --- the paper's numbers -------------------------------------------------------------------------------------
  baseE: 0.191,                 // Table 2 col I, constant: mean "feeling worse" score of steady non-AfD supporters
  record: {                     // Table 2 col I: the panel's own levels, the record the player sees before acting
    J: 0.191 + 0.159,           //   new AfD: constant + 0.159
    L: 0.191 + 0.166,           //   steady AfD: constant + 0.166
    E: 0.191                    //   steady non-AfD: the constant
  },
  // Table 1 col I (controlled survey experiment, wave 4, 2021): coefficients A..F of an OLS without constant.
  // They are means after corrections for observables, so each is placed relative to non-AfD without priming (E)
  // and anchored to baseE: level = baseE + coef - coef_E_noprime.
  controlled: {                 // [no priming, priming]
    J: [0.113, 0.217],          //   A, B: new AfD x no priming, new AfD x priming
    L: [0.077, 0.102],          //   C, D: other AfD
    E: [-0.063, -0.039]         //   E, F: non AfD
  },
  // Table 1 col II (natural experiment, wave 2, 2020: the AfD federal party convention, 28-30 Nov, is the prime).
  natural: {                    // [outside the convention days, convention days]
    J: [0.159, 0.193],          //   marginal AfD
    L: [0.268, 0.199],          //   other AfD
    E: [0.074, 0.069]           //   non AfD
  },
  pvals: {                      // Table 1, Wald test p-values, for the About screen and the verdict's caveats
    controlled: { H1: 0.024, H2: 0.115, H3: 0.097, H4: 0.018 },
    natural: { H1: 0.278, H2: 0.074, H3: 0.259, H4: 0.345 }
  },
  panel: { J: 252, L: 1471, E: 2297 },  // text, p. 5-6: respondents of each kind in the controlled experiment
  // --- our choices -----------------------------------------------------------------------------------------------
  perDay: 80,                   // our choice: interviews per survey day; enough that a gap of 0.1 shows above the noise
  perWindow: 160,               // our choice: the fortnight's interviews of each group, pooled into convention days and other days
  days: 4,                      // our choice: four survey days for six possible cells, so the design is a decision
  names: { J: 160, L: 400, E: 2000 },   // our choice: names left on last year's list, in the panel's order of rarity
  questions: 4,                 // text, p. 4-5: four well-being questions, each scored 1 if "worse"
  gloomSD: 0.15,                // our choice: spread of individual gloom around the cell mean (the paper gives means only)
  seenGap: 0.05,                // our choice: a gap of 5 share points or more between two jars is "clearly different"
  sameBand: 0.03,               // our choice: a change within 3 share points is "about the same"
  floors: {                     // our choice: a seed is re-drawn when a lesson could not appear at all (a floor, not a ramp)
    controlledJGap: 0.05,       //   the fresh converts' order gap must be at least this
    naturalJminusL: 0.05        //   on the convention days, the converts must move at least this much relative to the old hands
  },
  maxRedraws: 50
};

var GROUPS = ['J', 'L', 'E'];
var GROUP_NAME = { J: 'just decided', L: 'long-time', E: 'everyone else' };

// level of a cell: baseE anchors the non-AfD, no-priming cell; the rest follow the table's differences
function level(exp, g, primed) {
  var t = CONFIG[exp];
  return CONFIG.baseE + t[g][primed ? 1 : 0] - t.E[0];
}

// ---- random numbers: a seeded generator so a town can be replayed ----------------------------------------------
function hashSeed(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { var a = hashSeed(seed) || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gauss(r) { var u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

// one respondent: four answers, each true if "worse"; their own gloom is the cell mean plus individual spread
function drawPerson(r, p) {
  var own = Math.min(1, Math.max(0, p + CONFIG.gloomSD * gauss(r)));
  var a = [];
  for (var q = 0; q < CONFIG.questions; q++) a.push(r() < own);
  return a;
}
function drawCell(r, p, n) { var c = []; for (var i = 0; i < n; i++) c.push(drawPerson(r, p)); return c; }
function share(cell) { var w = 0, t = 0; for (var i = 0; i < cell.length; i++) { t += cell[i].length; for (var q = 0; q < cell[i].length; q++) if (cell[i][q]) w++; } return t ? w / t : 0; }
function worseCount(person) { var w = 0; for (var q = 0; q < person.length; q++) if (person[q]) w++; return w; }

// ---- the town: every answer is drawn at the start; which ones the player hears depends on where they knock ---------
function drawTown(seed) {
  var attempt = 0, town;
  while (attempt < CONFIG.maxRedraws) {
    var r = rng(seed + (attempt ? '#' + attempt : ''));
    town = { seed: seed, attempt: attempt, controlled: {}, natural: {} };
    GROUPS.forEach(function (g) {
      town.controlled[g] = [drawCell(r, level('controlled', g, false), CONFIG.perDay), drawCell(r, level('controlled', g, true), CONFIG.perDay)];
      town.natural[g] = [drawCell(r, level('natural', g, false), CONFIG.perWindow), drawCell(r, level('natural', g, true), CONFIG.perWindow)];
    });
    if (floorsHold(town)) break;
    attempt++;
  }
  return town;
}
function gap(town, exp, g) { return share(town[exp][g][1]) - share(town[exp][g][0]); }
function floorsHold(town) {
  return gap(town, 'controlled', 'J') >= CONFIG.floors.controlledJGap &&
    gap(town, 'natural', 'J') - gap(town, 'natural', 'L') >= CONFIG.floors.naturalJminusL;
}

// ---- the game state ----------------------------------------------------------------------------------------------
function newGame(seed) {
  var town = drawTown(seed);
  return {
    seed: seed, town: town, day: 0, done: [],           // done: [{g, primed}] in order
    names: { J: CONFIG.names.J, L: CONFIG.names.L, E: CONFIG.names.E },
    bets: null, phase: 'survey'                         // survey -> convention -> verdict
  };
}
function cellDone(G, g, primed) { for (var i = 0; i < G.done.length; i++) if (G.done[i].g === g && G.done[i].primed === primed) return true; return false; }
function canSend(G, g, primed) { return G.phase === 'survey' && G.day < CONFIG.days && G.names[g] >= CONFIG.perDay && !cellDone(G, g, primed); }
// a survey day: the player names a group and an order; the town's answers for that cell are heard
function send(G, g, primed) {
  if (!canSend(G, g, primed)) return null;
  G.done.push({ g: g, primed: primed }); G.names[g] -= CONFIG.perDay; G.day++;
  if (G.day >= CONFIG.days) G.phase = 'convention';
  var cell = G.town.controlled[g][primed ? 1 : 0];
  var res = { g: g, primed: primed, people: cell, share: share(cell), n: cell.length, pair: null };
  if (cellDone(G, g, !primed)) { var other = G.town.controlled[g][primed ? 0 : 1]; res.pair = { primedShare: share(G.town.controlled[g][1]), plainShare: share(G.town.controlled[g][0]), gap: gap(G.town, 'controlled', g) }; }
  return res;
}
// what a pair of jars shows: 'more', 'same' or 'fewer' worse answers with the prime, by the game's own bands
function reading(delta) { return delta >= CONFIG.seenGap ? 'more' : delta <= -CONFIG.seenGap ? 'fewer' : 'same'; }
function natReading(delta) { return delta > CONFIG.sameBand ? 'more' : delta < -CONFIG.sameBand ? 'fewer' : 'same'; }

// the convention: the player bets, then hears the two jars for every group
function bet(G, bets) { if (G.phase !== 'convention') return null; G.bets = { J: bets.J, L: bets.L, E: bets.E }; G.phase = 'verdict';
  var out = {}; GROUPS.forEach(function (g) { var d = gap(G.town, 'natural', g); out[g] = { plainShare: share(G.town.natural[g][0]), primedShare: share(G.town.natural[g][1]), gap: d, came: natReading(d), bet: G.bets[g], right: natReading(d) === G.bets[g] }; });
  return out;
}

// ---- what the player's fortnight can say -------------------------------------------------------------------------
// claims: for each group, whether both orders were heard and what the pair showed; then the headline the data carry
function claims(G) {
  var c = { pairs: {}, levelsOnly: [] };
  GROUPS.forEach(function (g) {
    var both = cellDone(G, g, true) && cellDone(G, g, false);
    if (both) c.pairs[g] = reading(gap(G.town, 'controlled', g));
    else if (cellDone(G, g, true) || cellDone(G, g, false)) c.levelsOnly.push(g);
  });
  c.arrow = c.pairs.J === 'more' ? 'party-to-misery' : (c.pairs.J ? 'no-effect-seen' : 'cannot-tell');
  c.oldHands = c.pairs.L || null; c.others = c.pairs.E || null;
  return c;
}
// the paper's own readings of the same cells, for the ghost on the verdict board
function paperReading(exp, g) { var t = CONFIG[exp][g]; return exp === 'controlled' ? reading(t[1] - t[0]) : natReading(t[1] - t[0]); }

// words for a share: direction first, rough size
function roughly(s) {
  if (s < 0.14) return 'about 1 in 8';
  if (s < 0.22) return 'about 1 in 5';
  if (s < 0.29) return 'about 1 in 4';
  if (s < 0.40) return 'about 1 in 3';
  if (s < 0.56) return 'about half';
  if (s < 0.70) return 'about 2 in 3';
  return 'most';
}

// shorter words for the bars themselves
function short(s) { return roughly(s).replace('about ', ''); }

var M = { CONFIG: CONFIG, GROUPS: GROUPS, GROUP_NAME: GROUP_NAME, level: level, rng: rng, hashSeed: hashSeed, drawPerson: drawPerson, drawCell: drawCell,
  share: share, worseCount: worseCount, drawTown: drawTown, floorsHold: floorsHold, gap: gap, newGame: newGame, canSend: canSend, cellDone: cellDone,
  send: send, bet: bet, reading: reading, natReading: natReading, claims: claims, paperReading: paperReading, roughly: roughly, short: short };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MECH = M;
})(typeof window !== 'undefined' ? window : this);
