// Sausage Diplomacy — mechanism. The single source of truth: every rule that moves a number,
// every random draw, every benchmark. No DOM. Runs unchanged in Node (calibration.js, numbers.js)
// and in the browser (inlined verbatim by build.py).
//
// Paper: Ensthaler, Huck & Leutgeb (2020), "Games played through agents in the laboratory — a test of
// Prat & Rustichini's model", Games and Economic Behavior 119:30–55. doi:10.1016/j.geb.2019.09.013
//
// Frame. Two farmers (you = principal A, Marlow = principal B) promise sausages to two dogs (the agents).
// Your dog Biscuit (row agent) can stay home (U) or raid Marlow's meadow (D). Marlow's dog Gravy (column
// agent) can stay home (L) or raid yours (R). You may promise Biscuit sausages to raid and Gravy sausages
// to stay; Marlow promises Biscuit to stay and Gravy to raid. A dog does what it was promised more for;
// a tie keeps it home (the paper's tie rule: U and L). A promise is paid only if the dog does that thing.
// Grass is counted in sausages too (the island runs on sausages: our choice, so that bids and payoffs
// share one unit, as euros do in the paper).

var CONFIG = {
  SCALE: 2,                 // our choice: the paper's 0.5-step bidding grid (Appendix B.1) becomes whole sausages
  // The pocket (budget) each week is the paper's: the largest grass count of the week (Section 3.1), in sausages = 2*G.
  ROUND_WEEKS: 8,           // our choice: 4 rich, 2 dry, 1 snow, 1 truffle (see WEEKS)

  // Gross payoffs in the paper's units, A's frame: PA[raid][keep] where raid=1 if Biscuit raids (D),
  // keep=1 if Gravy stays (L). PB likewise, Marlow's payoff at the same outcome.
  WEEKS: [
    // PD High (Table 2): UL 4,4 | UR 0,6 | DL 6,0 | DR 1,1. Budget 6. lambda 1.91 (Section 3.4).
    { key: 'rich', name: 'rich grass', PA: [[0, 4], [1, 6]], PB: [[6, 4], [1, 0]], G: 6, lambda: 1.91,
      theory: [2, 2],      // lowest-transfer equilibrium, Section 3.1: offers of 2 for D and 2 for L
      labMedian: [1.02, 1.80], // Section 3.3.1: median offers (D/R, U/L) in PD High, in that order (raid, keep)
      labUL: 0.51,         // Table 3: share of UL outcomes in PD High
      source: 'Table 2, PD High' },
    { key: 'rich', name: 'rich grass', PA: [[0, 4], [1, 6]], PB: [[6, 4], [1, 0]], G: 6, lambda: 1.91, theory: [2, 2], labMedian: [1.02, 1.80], labUL: 0.51, source: 'Table 2, PD High' },
    { key: 'rich', name: 'rich grass', PA: [[0, 4], [1, 6]], PB: [[6, 4], [1, 0]], G: 6, lambda: 1.91, theory: [2, 2], labMedian: [1.02, 1.80], labUL: 0.51, source: 'Table 2, PD High' },
    { key: 'rich', name: 'rich grass', PA: [[0, 4], [1, 6]], PB: [[6, 4], [1, 0]], G: 6, lambda: 1.91, theory: [2, 2], labMedian: [1.02, 1.80], labUL: 0.51, source: 'Table 2, PD High' },
    // PD Low (Table 2): UL 4,4 | UR 0,5 | DL 5,0 | DR 1,1. Budget 5. lambda 2.27.
    { key: 'dry', name: 'dry summer', PA: [[0, 4], [1, 5]], PB: [[5, 4], [1, 0]], G: 5, lambda: 2.27,
      theory: [1, 1],      // Section 3.1: lowest-transfer equilibrium offers of 1 and 1
      labMedian: [0.49, 1.01], // Section 3.3.1: median offers in PD Low (D/R, U/L)
      labUL: 0.61,         // Table 3
      source: 'Table 2, PD Low' },
    { key: 'dry', name: 'dry summer', PA: [[0, 4], [1, 5]], PB: [[5, 4], [1, 0]], G: 5, lambda: 2.27, theory: [1, 1], labMedian: [0.49, 1.01], labUL: 0.61, source: 'Table 2, PD Low' },
    // COORD (Table 2): UL 3,3 | UR 0,0 | DL 0,0 | DR 1,1. Budget 3. lambda 5.23.
    { key: 'snow', name: 'snow', PA: [[0, 3], [1, 0]], PB: [[0, 3], [1, 0]], G: 3, lambda: 5.23,
      theory: [0, 0],      // Section 3.1
      labMedian: [0.00, 0.00], // Section 3.3.1
      labUL: 0.92,         // Table 3
      source: 'Table 2, COORD' },
    // TRUFFLES — invented, the paper never ran it: UL 4,4 | UR 0,6 | DL 10,0 | DR 1,1. A raid onto
    // Marlow's meadow is now worth 10 to you (the truffles) and still costs him his 4. The efficient
    // outcome (largest sum, Section 2) is now the raid, DL. lambda 2 is our choice (the paper's symmetric
    // fits lie between 1.9 and 2.3 and it warns that lambda does not travel between games, Section 4.1).
    { key: 'truffle', name: 'truffles', PA: [[0, 4], [1, 10]], PB: [[6, 4], [1, 0]], G: 10, lambda: 2,
      theory: [4.5, 2],    // Prat & Rustichini's conditions for this matrix (memo, Divergences): the raid promise at
                           // least 4 (Marlow's loss), Gravy's at least 2 (Marlow's gain from his own raid), the two
                           // together at least 6; (4, 2) is a lowest-transfer equilibrium; plus half a step on the raid
                           // because here a tie keeps the dog home and the efficient action is the raid
      labMedian: null, labUL: null,
      source: 'invented: a matrix the paper did not run' }
  ],

  // Marlow's learning between weeks of the same grass: Selten's learning direction theory as the paper
  // applies it (Section 3.3.2). Each week, for each of his two promises, the theory prescribes down (-),
  // up (+) or nothing (NA); he then moves one sausage in some direction with these probabilities, read off
  // Table 4 (PD High, periods 1–14; first row the U/L auction, second the D/R auction).
  // Order inside each: [moved with the prescription, stayed, moved against].
  LDT: {
    keep: { down: [0.445, 0.373, 0.182], up: [0.583, 0.356, 0.061], na: [0.063, 0.688, 0.250] }, // Table 4, U/L PD High: cols -, +, NA (NA: 1 down, 11 stay, 4 up)
    raid: { down: [0.553, 0.360, 0.087], up: [0.326, 0.530, 0.144], na: [0.166, 0.514, 0.320] }, // Table 4, D/R PD High (NA: 55 down, 170 stay, 106 up)
    STEP: 0.5,            // our choice: one sausage (the theory gives a direction, not a size)
    JUMP_UP: true         // our choice: when the theory says 'up' after a lost auction, he moves at least to the lowest
                          // bid that would have won last week (a step of one sausage would leave him losing the same
                          // auction for weeks, which the lab's offers (Fig. 1, near theory on the won auction) do not show)
  },

  QRE: { DAMP: 0.5, TOL: 1e-7, MAXIT: 5000 } // fixed-point iteration as Appendix B.1; tolerance tighter than the paper's 0.001
};

// ---------- small seeded RNG (mulberry32) ----------
function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- the auction rule ----------
// A bids a=[raid, keep]; B bids b=[keepBiscuit, raidGravy]. Paper units.
// raid happens iff a.raid > b.keepBiscuit (tie keeps Biscuit home = U); keep iff a.keep >= b.raidGravy (tie keeps Gravy home = L).
function outcome(a, b, ties) {
  ties = ties || { rowA: false, colA: true };
  var raid = a[0] > b[0] || (a[0] === b[0] && ties.rowA);
  var keep = a[1] > b[1] || (a[1] === b[1] && ties.colA);
  return { raid: raid ? 1 : 0, keep: keep ? 1 : 0 };
}
function payoffs(week, a, b, ties) {
  var o = outcome(a, b, ties);
  var grossA = week.PA[o.raid][o.keep], grossB = week.PB[o.raid][o.keep];
  var paidA = (o.raid ? a[0] : 0) + (o.keep ? a[1] : 0);
  var paidB = (o.raid ? 0 : b[0]) + (o.keep ? 0 : b[1]);
  return { raid: o.raid, keep: o.keep, grossA: grossA, grossB: grossB, paidA: paidA, paidB: paidB, netA: grossA - paidA, netB: grossB - paidB };
}

// ---------- strategies on the grid ----------
function strategies(G) {
  var S = [];
  for (var i = 0; i <= 2 * G; i++) for (var j = 0; j <= 2 * G - i; j++) S.push([i / 2, j / 2]);
  return S;
}

// ---------- quantal response equilibrium, Appendix B (two principals, logit, fixed point) ----------
var _qreCache = {};
function qre(week, ties) {
  ties = ties || { rowA: false, colA: true };
  var ck = JSON.stringify([week.PA, week.PB, week.G, week.lambda, ties]);
  if (_qreCache[ck]) return _qreCache[ck];
  var S = strategies(week.G), n = S.length, lam = week.lambda;
  var sA = [], sB = [], i, j;
  for (i = 0; i < n; i++) { sA.push(1 / n); sB.push(1 / n); }
  var payA = [], payB = [];
  for (i = 0; i < n; i++) { payA.push([]); payB.push([]); for (j = 0; j < n; j++) { var p = payoffs(week, S[i], S[j], ties); payA[i].push(p.netA); payB[i].push(p.netB); } }
  function logit(E) { var m = -Infinity, k; for (k = 0; k < E.length; k++) if (E[k] > m) m = E[k]; var w = [], z = 0; for (k = 0; k < E.length; k++) { var v = Math.exp(lam * (E[k] - m)); w.push(v); z += v; } for (k = 0; k < E.length; k++) w[k] /= z; return w; }
  for (var it = 0; it < CONFIG.QRE.MAXIT; it++) {
    var EA = [], EB = [];
    for (i = 0; i < n; i++) { var e = 0; for (j = 0; j < n; j++) e += sB[j] * payA[i][j]; EA.push(e); }
    var nA = logit(EA);
    for (j = 0; j < n; j++) { var f = 0; for (i = 0; i < n; i++) f += nA[i] * payB[i][j]; EB.push(f); }
    var nB = logit(EB);
    var d = 0;
    for (i = 0; i < n; i++) { d += Math.abs(nA[i] - sA[i]) + Math.abs(nB[i] - sB[i]); sA[i] = CONFIG.QRE.DAMP * sA[i] + (1 - CONFIG.QRE.DAMP) * nA[i]; sB[i] = CONFIG.QRE.DAMP * sB[i] + (1 - CONFIG.QRE.DAMP) * nB[i]; }
    if (d < CONFIG.QRE.TOL) break;
  }
  var res = { S: S, sA: sA, sB: sB, payA: payA, payB: payB };
  res.meanA = [0, 0]; res.meanB = [0, 0]; res.out = [[0, 0], [0, 0]];
  for (i = 0; i < n; i++) { res.meanA[0] += sA[i] * S[i][0]; res.meanA[1] += sA[i] * S[i][1]; res.meanB[0] += sB[i] * S[i][0]; res.meanB[1] += sB[i] * S[i][1]; }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var o = outcome(S[i], S[j], ties); res.out[o.raid][o.keep] += sA[i] * sB[j]; }
  _qreCache[ck] = res;
  return res;
}
function drawFrom(S, sigma, rng) {
  var u = rng(), acc = 0;
  for (var i = 0; i < S.length; i++) { acc += sigma[i]; if (u < acc) return [S[i][0], S[i][1]]; }
  return [S[S.length - 1][0], S[S.length - 1][1]];
}

// ---------- learning direction theory for Marlow (Section 3.3.2) ----------
// For one auction: x = his bid, y = the rival's bid, v = what winning that auction was worth to him this
// week (the gain in gross payoff given what the other dog did), won = whether he won it, tieWins = whether a
// tie would have given it to him. Returns 'down', 'up' or 'na'.
function ldtDirection(x, y, v, won, tieWins) {
  if (won) {
    var lowestWinning = tieWins ? y : y + CONFIG.LDT.STEP;
    if (x > lowestWinning) return 'down';   // won, could have won with less
    if (x > v) return 'down';               // paid more than it was worth
    return 'na';
  }
  var needed = tieWins ? y : y + CONFIG.LDT.STEP;
  if (needed < v) return 'up';              // lost, but winning would have paid
  return 'na';
}
// What each of Marlow's auctions was worth to him, given the other dog's realised action. Paper units.
function marlowValues(week, o) {
  // keep Biscuit home (U rather than D), given Gravy's action: PB[0][keep] - PB[1][keep]
  var vKeep = week.PB[0][o.keep] - week.PB[1][o.keep];
  // Gravy raids (R rather than L), given Biscuit's action: PB[raid][0] - PB[raid][1]
  var vRaid = week.PB[o.raid][0] - week.PB[o.raid][1];
  return { keep: vKeep, raid: vRaid };
}
// Returns the number of steps to move: -1, 0, +1, or more than +1 when JUMP_UP applies (stepsToWin given).
function ldtMove(dir, table, rng, stepsToWin) {
  var p = table[dir === 'na' ? 'na' : dir];
  var u = rng();
  if (dir === 'na') { // p = [down, stay, up]
    if (u < p[0]) return -1; if (u < p[0] + p[1]) return 0; return +1;
  }
  var sign = dir === 'down' ? -1 : +1; // p = [with, stay, against]
  if (u < p[0]) return sign > 0 && CONFIG.LDT.JUMP_UP ? Math.max(1, stepsToWin || 1) : sign;
  if (u < p[0] + p[1]) return 0; return -sign;
}
// the lowest bid that would have won last week's auction, in steps above the current bid
function stepsToWin(x, y, tieWins) { var needed = tieWins ? y : y + CONFIG.LDT.STEP; return Math.round((needed - x) / CONFIG.LDT.STEP); }
function clampBids(b, G) {
  b[0] = Math.max(0, Math.min(G, b[0])); b[1] = Math.max(0, Math.min(G, b[1]));
  if (b[0] + b[1] > G) b[1] = G - b[0];
  return b;
}
// Marlow's promises for this week. Fresh grass (first week of a kind, or the kind changed): a draw from the
// paper's QRE for that matrix. Same grass as last week: last week's promises, adjusted by learning direction theory.
function marlowBids(week, prevWeek, prevMarlow, prevPlayer, rng) {
  if (!prevWeek || prevWeek.key !== week.key) return drawFrom(qre(week).S, qre(week).sB, rng);
  var o = outcome(prevPlayer, prevMarlow);
  var v = marlowValues(week, o);
  var dKeep = ldtDirection(prevMarlow[0], prevPlayer[0], v.keep, o.raid === 0, true);
  var dRaid = ldtDirection(prevMarlow[1], prevPlayer[1], v.raid, o.keep === 0, false);
  var b = [prevMarlow[0] + CONFIG.LDT.STEP * ldtMove(dKeep, CONFIG.LDT.keep, rng, stepsToWin(prevMarlow[0], prevPlayer[0], true)),
           prevMarlow[1] + CONFIG.LDT.STEP * ldtMove(dRaid, CONFIG.LDT.raid, rng, stepsToWin(prevMarlow[1], prevPlayer[1], false))];
  return clampBids(b, week.G);
}

// ---------- a season ----------
// Everything in sausages at the boundary: toS() and fromS() convert. Player bids arrive in sausages.
function toS(x) { return Math.round(x * CONFIG.SCALE); }
function fromS(s) { return s / CONFIG.SCALE; }
function pocketS(week) { return toS(week.G); }

function newSeason(seed) {
  return { seed: seed >>> 0, rng: makeRng(seed), week: 0, larder: 0, marlowLarder: 0, history: [], marlowPending: null };
}
function currentWeek(season) { return CONFIG.WEEKS[season.week]; }
// Marlow's promises are drawn when the week opens (before the player decides), so the player's decision cannot
// affect them; they stay sealed until the whistle.
function openWeek(season) {
  if (season.marlowPending) return season.marlowPending;
  var w = currentWeek(season), prev = season.history.length ? season.history[season.history.length - 1] : null;
  season.marlowPending = marlowBids(w, prev ? CONFIG.WEEKS[prev.week] : null, prev ? prev.marlow : null, prev ? prev.player : null, season.rng);
  return season.marlowPending;
}
// playerS = [raidBiscuit, keepGravy] in sausages. Returns the week's record in sausages.
function whistle(season, playerS) {
  var w = currentWeek(season);
  var mp = openWeek(season);
  var a = [fromS(playerS[0]), fromS(playerS[1])];
  var p = payoffs(w, a, mp);
  var rec = {
    week: season.week, key: w.key, name: w.name,
    player: a, marlow: mp,
    playerS: [playerS[0], playerS[1]], marlowS: [toS(mp[0]), toS(mp[1])],
    raid: p.raid, keep: p.keep,
    grassS: toS(p.grossA), paidS: toS(p.paidA), netS: toS(p.netA),
    returnedS: toS((p.raid ? 0 : a[0]) + (p.keep ? 0 : a[1])),
    marlowGrassS: toS(p.grossB), marlowPaidS: toS(p.paidB), marlowNetS: toS(p.netB)
  };
  season.larder += rec.netS; season.marlowLarder += rec.marlowNetS;
  rec.larderS = season.larder;
  season.history.push(rec);
  season.week += 1; season.marlowPending = null;
  return rec;
}
function seasonOver(season) { return season.week >= CONFIG.WEEKS.length; }

// The matrix of a week in sausages, for the screen: four outcomes, each [you, Marlow].
function weekTable(week) {
  return {
    stayStay: [toS(week.PA[0][1]), toS(week.PB[0][1])],
    biscuitRaids: [toS(week.PA[1][1]), toS(week.PB[1][1])],
    gravyRaids: [toS(week.PA[0][0]), toS(week.PB[0][0])],
    bothRaid: [toS(week.PA[1][0]), toS(week.PB[1][0])]
  };
}
// What a raid is worth to each farmer, in sausages, given the other dog stays home: the numbers the player reasons with.
function raidWorth(week) {
  return { you: toS(week.PA[1][1] - week.PA[0][1]), marlow: toS(week.PB[0][0] - week.PB[0][1]),
           yourLoss: toS(week.PA[0][1] - week.PA[0][0]), marlowLoss: toS(week.PB[0][1] - week.PB[1][1]) };
}

// ---------- benchmark farmers, replayed against a Marlow who starts the season the same way ----------
// 'theory': the paper's lowest-transfer equilibrium each week. 'berlin': a draw each week from the paper's
// QRE for the player's side (a farmer who bids like the lab's subjects). 'fixed': a constant pair in sausages.
function benchmarkSeason(seed, kind, fixedS) {
  var season = newSeason(seed);
  var rng2 = makeRng((seed ^ 0x9E3779B9) >>> 0);
  while (!seasonOver(season)) {
    var w = currentWeek(season), bidS;
    if (kind === 'theory') bidS = [toS(w.theory[0]), toS(w.theory[1])];
    else if (kind === 'berlin') { var q = qre(w); var d = drawFrom(q.S, q.sA, rng2); bidS = [toS(d[0]), toS(d[1])]; }
    else bidS = typeof fixedS === 'function' ? fixedS(w, season) : fixedS;
    var P = pocketS(w);
    bidS = [Math.max(0, Math.min(P, bidS[0])), Math.max(0, Math.min(P, bidS[1]))];
    if (bidS[0] + bidS[1] > P) bidS[1] = P - bidS[0];
    whistle(season, bidS);
  }
  return season;
}

// The lab's numbers for the verdict, in sausages: median offers (raid, keep) per kind of week, and the share of weeks with peace.
function labNumbers(key) {
  for (var i = 0; i < CONFIG.WEEKS.length; i++) if (CONFIG.WEEKS[i].key === key) {
    var w = CONFIG.WEEKS[i];
    return w.labMedian ? { raidS: w.labMedian[0] * CONFIG.SCALE, keepS: w.labMedian[1] * CONFIG.SCALE, theoryRaidS: w.theory[0] * CONFIG.SCALE, theoryKeepS: w.theory[1] * CONFIG.SCALE, peace: w.labUL } : null;
  }
  return null;
}

var MECHANISM = { CONFIG: CONFIG, makeRng: makeRng, outcome: outcome, payoffs: payoffs, strategies: strategies, qre: qre, drawFrom: drawFrom,
  ldtDirection: ldtDirection, marlowValues: marlowValues, marlowBids: marlowBids, newSeason: newSeason, currentWeek: currentWeek, openWeek: openWeek,
  whistle: whistle, seasonOver: seasonOver, weekTable: weekTable, raidWorth: raidWorth, benchmarkSeason: benchmarkSeason, labNumbers: labNumbers, toS: toS, fromS: fromS, pocketS: pocketS };
if (typeof module !== 'undefined' && module.exports) module.exports = MECHANISM;
