// WHICH WAY THE ARROW RUNS — the mechanism. The single source of truth: every rule that moves anything on screen
// lives here. Runs unchanged in Node (calibration.js, numbers.js) and in the browser (inlined verbatim by build.py).
// Reconstructed from Adena & Huck (2024), PLoS ONE 19(6): e0303133, https://doi.org/10.1371/journal.pone.0303133
// The paper reports means of a "feeling worse" score (the share of four answers that say "worse than a year ago" /
// "worse next year"). The game draws individual respondents whose answers average to those means; the individuals,
// the survey days and the days' news are our construction, the means are the paper's.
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
  controlled: {                 // [party block after the mood questions, party block before them]
    J: [0.113, 0.217],          //   A, B: new AfD x no priming, new AfD x priming
    L: [0.077, 0.102],          //   C, D: other AfD
    E: [-0.063, -0.039]         //   E, F: non AfD
  },
  // Table 1 col II (natural experiment, wave 2, 2020: the AfD federal party convention of 28-29 Nov is the prime;
  // the paper's window is 28-30 Nov, the two convention days and the day after).
  natural: {                    // [outside the convention window, inside it]
    J: [0.159, 0.193],          //   marginal AfD
    L: [0.268, 0.199],          //   other AfD
    E: [0.074, 0.069]           //   non AfD
  },
  pvals: {                      // Table 1, Wald test p-values, for the About screen and the verdict's caveats
    controlled: { H1: 0.024, H2: 0.115, H3: 0.097, H4: 0.018 },
    natural: { H1: 0.278, H2: 0.074, H3: 0.259, H4: 0.345 }
  },
  panel: { J: 252, L: 1471, E: 2297 },  // text: respondents of each kind in the controlled experiment
  questions: 4,                 // text: four well-being questions, each scored 1 if "worse"
  // --- our choices -----------------------------------------------------------------------------------------------
  perDay: 80,                   // our choice: interviews per survey day
  days: 4,                      // our choice: four survey days
  dayNames: ['MON', 'TUE', 'WED', 'THU'],
  names: { J: 240, L: 1440, E: 2240 },  // our choice: the panel's counts (252 / 1,471 / 2,297) rounded down to whole days of 80
  spread: 0.12,                 // our choice: a respondent's own gloom lies within this much of the group's mean (the paper gives means only)
  // our invention: every survey day has news, and the news moves everybody's answers that day by the same amount.
  // The paper has no survey days and no daily news; its party block was put before or after the mood questions for
  // half the respondents each, within one wave. The days are here so that the player can meet the comparison the
  // half-and-half split protects against.
  newsBad: [0.03, 0.07],        // our choice: a bad-news day adds this much to the share of "worse" answers
  newsGood: [-0.07, -0.03],     // our choice: a good-news day takes this much off
  newsQuiet: [-0.01, 0.01],     // our choice: a quiet day does next to nothing
  news: [                       // our invention: the headlines; kind decides which range the day's effect is drawn from
    { t: 'FACTORY TO CLOSE', kind: 'bad' }, { t: 'ENERGY BILLS UP', kind: 'bad' }, { t: 'TRAINS ON STRIKE', kind: 'bad' },
    { t: 'FLOOD WARNING', kind: 'bad' }, { t: 'RENTS RISE AGAIN', kind: 'bad' },
    { t: 'CUP FINAL WON', kind: 'good' }, { t: 'FIRST SUNNY WEEK', kind: 'good' }, { t: 'PENSIONS GO UP', kind: 'good' },
    { t: 'NEW JOBS IN TOWN', kind: 'good' }, { t: 'CHEAPER FUEL', kind: 'good' },
    { t: 'NOTHING MUCH', kind: 'quiet' }, { t: 'A SLOW NEWS DAY', kind: 'quiet' }
  ],
  perWindow: 160,               // our choice: the fortnight's interviews of each kind, on the convention days and on the other days
  seenGap: 0.05,                // our choice: a gap of 5 in 100 or more between two bars is "clearly different"
  farGap: 0.10,                 // our choice: 10 in 100 or more is "far more"
  samePoints: 2,                // our choice: on the weekend, bars 2 or less apart (in 100, as shown) are "about the same"
  maxRedraws: 50
};

var GROUPS = ['J', 'L', 'E'];
var GROUP_NAME = { J: 'just decided', L: 'long-time', E: 'everyone else' };

// level of a cell: baseE anchors the non-AfD, mood-first cell; the rest follow the table's differences
function level(exp, g, primed) {
  var t = CONFIG[exp];
  return CONFIG.baseE + t[g][primed ? 1 : 0] - t.E[0];
}
// what the party block, asked first, adds for a kind of people (Table 1 col I: B-A, D-C, F-E)
function primeEffect(g) { return CONFIG.controlled[g][1] - CONFIG.controlled[g][0]; }

// ---- random numbers: a seeded generator so a town can be replayed ----------------------------------------------
function hashSeed(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { var a = hashSeed(seed) || 1; return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function between(r, range) { return range[0] + (range[1] - range[0]) * r(); }
function shuffled(r, n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (i = n - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }

// ---- one respondent ------------------------------------------------------------------------------------------------
// base: their own gloom, the chance that an answer of theirs is "worse" when the mood block comes first on a day
// without news; u and order fix which answers turn "worse" as that chance rises, so that the same person can be
// asked in thought both ways; coin: the flip at their door (true = party block first), used on a coin day only.
function drawPerson(r, mean) {
  return { base: mean + CONFIG.spread * (2 * r() - 1), u: r(), order: shuffled(r, CONFIG.questions), coin: r() < 0.5 };
}
// the four answers of a person whose chance of "worse" is base + shift: true = "worse". The mean number of "worse"
// answers is exactly 4 x (base + shift).
function answers(person, shift) {
  var x = Math.min(1, Math.max(0, person.base + shift)) * CONFIG.questions;
  var k = Math.floor(x) + (person.u < x - Math.floor(x) ? 1 : 0), a = [];
  for (var q = 0; q < CONFIG.questions; q++) a.push(false);
  for (var i = 0; i < k; i++) a[person.order[i]] = true;
  return a;
}
function count(list) { var w = 0, t = 0; for (var i = 0; i < list.length; i++) { t += list[i].length; for (var q = 0; q < list[i].length; q++) if (list[i][q]) w++; } return { worse: w, total: t, share: t ? w / t : 0 }; }
function worseCount(a) { var w = 0; for (var q = 0; q < a.length; q++) if (a[q]) w++; return w; }

// ---- the town: everything is drawn at the start; what the player hears depends on whom they ask, how, and when ------
function drawNews(r) {
  var pool = CONFIG.news, picks, tries = 0;
  do { var idx = shuffled(r, pool.length).slice(0, CONFIG.days); picks = idx.map(function (i) { return pool[i]; }); tries++; }
  // our choice (a floor): the four days hold at least one bad-news day and one good-news day, so that days do differ
  while (tries < 200 && !(picks.some(function (n) { return n.kind === 'bad'; }) && picks.some(function (n) { return n.kind === 'good'; })));
  return picks.map(function (n) { var range = n.kind === 'bad' ? CONFIG.newsBad : n.kind === 'good' ? CONFIG.newsGood : CONFIG.newsQuiet;
    return { t: n.t, kind: n.kind, effect: between(r, range) }; });
}
function drawTown(seed) {
  var r = rng(seed), town = { seed: seed, news: drawNews(r), doors: [], natural: {} };
  for (var d = 0; d < CONFIG.days; d++) { var day = {};
    GROUPS.forEach(function (g) { var list = []; for (var i = 0; i < CONFIG.perDay; i++) list.push(drawPerson(r, level('controlled', g, false))); day[g] = list; });
    town.doors.push(day); }
  GROUPS.forEach(function (g) { town.natural[g] = [0, 1].map(function (w) { var list = [];
    for (var i = 0; i < CONFIG.perWindow; i++) list.push(answers(drawPerson(r, level('natural', g, !!w)), 0)); return list; }); });
  return town;
}

// ---- the game state ----------------------------------------------------------------------------------------------
// how: 'P' = party block first at every door, 'M' = mood block first at every door, 'C' = a coin at each door
var HOWS = ['P', 'M', 'C'];
function newGame(seed) {
  return { seed: seed, town: drawTown(seed), day: 0, log: [],
    names: { J: CONFIG.names.J, L: CONFIG.names.L, E: CONFIG.names.E }, bets: null, phase: 'survey' };  // survey -> convention -> verdict
}
function canSend(G, g, how) { return G.phase === 'survey' && G.day < CONFIG.days && GROUPS.indexOf(g) >= 0 && HOWS.indexOf(how) >= 0 && G.names[g] >= CONFIG.perDay; }
// a survey day: the player names a kind of people and a way; the day's 80 doors are asked
function send(G, g, how) {
  if (!canSend(G, g, how)) return null;
  var d = G.day, news = G.town.news[d], people = G.town.doors[d][g], doors = [], lists = { P: [], M: [] };
  for (var i = 0; i < people.length; i++) { var primed = how === 'P' ? true : how === 'M' ? false : people[i].coin;
    var a = answers(people[i], news.effect + (primed ? primeEffect(g) : 0));
    doors.push({ primed: primed, a: a }); lists[primed ? 'P' : 'M'].push(a); }
  var entry = { d: d, g: g, how: how, doors: doors, P: lists.P.length ? count(lists.P) : null, M: lists.M.length ? count(lists.M) : null,
    nP: lists.P.length, nM: lists.M.length };
  entry.gap = entry.P && entry.M ? entry.P.share - entry.M.share : null;
  G.log.push(entry); G.names[g] -= CONFIG.perDay; G.day++;
  if (G.day >= CONFIG.days) G.phase = 'convention';
  return entry;
}
// what two bars show: 'more', 'same' or 'fewer' worse answers with the party block first, by the game's own bands
function reading(delta) { return delta >= CONFIG.seenGap ? 'more' : delta <= -CONFIG.seenGap ? 'fewer' : 'same'; }
// the weekend is read off the two numbers the screen shows, so the word always agrees with the bars
function natReading(plainShare, primedShare) { var d = per100(primedShare) - per100(plainShare); return d > CONFIG.samePoints ? 'more' : d < -CONFIG.samePoints ? 'fewer' : 'same'; }
function natRead(town, g) { return natReading(count(town.natural[g][0]).share, count(town.natural[g][1]).share); }

function pool(entries, key) { var w = 0, t = 0; entries.forEach(function (e) { if (e[key]) { w += e[key].worse; t += e[key].total; } }); return t ? { worse: w, total: t, share: w / t } : null; }
function meanEffect(G, entries) { var s = 0; entries.forEach(function (e) { s += G.town.news[e.d].effect; }); return entries.length ? s / entries.length : 0; }

// what the player's week can say about one kind of people
//   clean: the coin days, pooled. Both bars come from the same days, so only the order differs between them.
//   mixed: a party-first day set against a mood-first day. The order differs, and so do the days; newsPart is how
//          much of the gap the days' news put there (only the game can know it).
//   single: one order only, nothing to set it against.
function readGroup(G, g) {
  var mine = G.log.filter(function (e) { return e.g === g; });
  var coin = mine.filter(function (e) { return e.how === 'C'; }), wp = mine.filter(function (e) { return e.how === 'P'; }), wm = mine.filter(function (e) { return e.how === 'M'; });
  var out = { asked: mine.length > 0, clean: null, mixed: null, single: null };
  if (coin.length) { var P = pool(coin, 'P'), Mo = pool(coin, 'M');
    if (P && Mo) out.clean = { P: P, M: Mo, gap: P.share - Mo.share, reading: reading(P.share - Mo.share), days: coin.map(function (e) { return e.d; }), each: coin.map(function (e) { return { d: e.d, gap: e.gap, P: e.P, M: e.M }; }) }; }
  if (wp.length && wm.length) { var p = pool(wp, 'P'), m = pool(wm, 'M'), news = meanEffect(G, wp) - meanEffect(G, wm);
    out.mixed = { P: p, M: m, gap: p.share - m.share, reading: reading(p.share - m.share), newsPart: news, withoutNews: p.share - m.share - news,
      pDays: wp.map(function (e) { return e.d; }), mDays: wm.map(function (e) { return e.d; }) }; }
  else if (wp.length || wm.length) out.single = { how: wp.length ? 'P' : 'M', days: (wp.length ? wp : wm).map(function (e) { return e.d; }) };
  return out;
}
// the headline the week can carry: it rests on the just-decided
function claims(G) {
  var c = { groups: {} }; GROUPS.forEach(function (g) { c.groups[g] = readGroup(G, g); });
  var J = c.groups.J;
  c.arrow = J.clean ? (J.clean.reading === 'more' ? 'clean-more' : 'clean-little') : J.mixed ? 'mixed' : J.single ? 'one-order' : 'never';
  return c;
}

// the convention: the player bets, then hears the two bars for every kind
function natGap(town, g) { return count(town.natural[g][1]).share - count(town.natural[g][0]).share; }
function bet(G, bets) { if (G.phase !== 'convention') return null; G.bets = { J: bets.J, L: bets.L, E: bets.E }; G.phase = 'verdict';
  var out = {}; GROUPS.forEach(function (g) { var d = natGap(G.town, g); out[g] = { plainShare: count(G.town.natural[g][0]).share, primedShare: count(G.town.natural[g][1]).share, gap: d, came: natRead(G.town, g), bet: G.bets[g], right: natRead(G.town, g) === G.bets[g] }; });
  return out;
}
// the paper's own readings of the same cells
function paperReading(exp, g) { var t = CONFIG[exp][g]; return exp === 'controlled' ? reading(t[1] - t[0]) : natReading(level('natural', g, false), level('natural', g, true)); }

// words for a share: rough size
function roughly(s) {
  if (s < 0.14) return 'about 1 in 8';
  if (s < 0.22) return 'about 1 in 5';
  if (s < 0.29) return 'about 1 in 4';
  if (s < 0.40) return 'about 1 in 3';
  if (s < 0.56) return 'about half';
  if (s < 0.70) return 'about 2 in 3';
  return 'most';
}
function per100(s) { return Math.round(s * 100); }

var M = { CONFIG: CONFIG, GROUPS: GROUPS, GROUP_NAME: GROUP_NAME, HOWS: HOWS, level: level, primeEffect: primeEffect, rng: rng, hashSeed: hashSeed,
  drawPerson: drawPerson, answers: answers, count: count, worseCount: worseCount, drawNews: drawNews, drawTown: drawTown, newGame: newGame, canSend: canSend,
  send: send, bet: bet, reading: reading, natReading: natReading, natRead: natRead, readGroup: readGroup, claims: claims, natGap: natGap, paperReading: paperReading,
  roughly: roughly, per100: per100 };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MECH = M;
})(typeof window !== 'undefined' ? window : this);
