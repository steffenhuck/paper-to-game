// Sausage Diplomacy (second build) — mechanism. The single source of truth: every rule that moves a number,
// every random draw, every benchmark. No DOM. Runs unchanged in Node (calibration.js, numbers.js)
// and in the browser (inlined verbatim by build.py).
//
// Paper: Ensthaler, Huck & Leutgeb (2020), "Games played through agents in the laboratory — a test of
// Prat & Rustichini's model", Games and Economic Behavior 119:30–55. doi:10.1016/j.geb.2019.09.013
//
// Frame. Two farmers (you = principal A, Marlow = principal B) promise sausages to the village's two dogs
// (the agents): Bruno, the big dog (the row agent), and Pip, the small dog (the column agent). Nobody owns them.
// Each week each dog goes to one of two places, the hill or the river. You promise each dog sausages for a place
// of your choice (Prat & Rustichini's model lets a principal offer for any action); Marlow promises each dog for
// the place he prefers (the lab's restriction, Section 3.1, which is where his fitted offers come from). For each
// dog, everything promised for the hill is added up and everything promised for the river; the dog goes where the
// bigger total is; a tie sends it to the place the week names (the paper's tie rule: U and L). A promise is paid
// only if the dog goes to the place it was promised for. Sausages are money on the island: the dogs are paid in
// them and so are the farmers (one unit, as the paper's euros are one unit for transfers and payoffs).

var CONFIG = {
  SCALE: 2,          // our choice: the paper's 0.5-step bidding grid (Appendix B.1) becomes whole sausages
  ROUNDS: 5,         // our choice: five weeks drawn from the seven tables below, no table twice
  FIRST_FROM: ['pdhigh', 'pdlow'], // our choice: the first week is a simple symmetric table, so the first idea lands

  // Each table in the paper's units, A's frame. PA[d1][d2] where d1 = 1 if Bruno goes where YOU promise him,
  // d2 = 1 if Pip goes where you promise him; PB likewise for Marlow at the same outcome. 'you' names the place
  // you may promise each dog; Marlow may promise the other place. 'tie' says where a tie sends each dog.
  // lambda: the paper's fitted precision for that table (Sections 3.4 and 4.2, Appendix A); ours where marked.
  // theory: the lowest-transfer equilibrium offers (your two promises) in the paper's units.
  // lab: the lab's median offers for your two promises, paper units, where the paper reports them.
  TABLES: [
    { key: 'pdhigh', name: 'Fox week', G: 6, lambda: 1.91,
      PA: [[0, 4], [1, 6]], PB: [[6, 4], [1, 0]],            // Table 2, PD High: UL 4,4 | UR 0,6 | DL 6,0 | DR 1,1
      you: ['hill', 'hill'], tie: ['river', 'hill'],         // you bid D (Bruno to the hill) and L (Pip to the hill); ties to U, L
      theory: [2, 2],                                        // Section 3.1
      lab: [1.02, 1.80], labPeace: 0.51,                     // Section 3.3.1 medians (D/R, U/L); Table 3 share of UL
      story: 'A fox is about. Your lambs are on the hill, Marlow\'s geese are at the river. You want both dogs on the hill; Marlow wants both at the river.' },
    { key: 'pdlow', name: 'Fox week, thin flocks', G: 5, lambda: 2.27,
      PA: [[0, 4], [1, 5]], PB: [[5, 4], [1, 0]],            // Table 2, PD Low
      you: ['hill', 'hill'], tie: ['river', 'hill'],
      theory: [1, 1], lab: [0.49, 1.01], labPeace: 0.61,     // Section 3.3.1; Table 3
      story: 'A fox is about, and the flocks are thin: a few lambs of yours on the hill, a few geese of Marlow\'s at the river, so there is less to protect than in a good year. You want both dogs on the hill; Marlow wants both at the river.' },
    { key: 'coord', name: 'Wolf week', G: 3, lambda: 5.23,
      PA: [[0, 3], [1, 0]], PB: [[0, 3], [1, 0]],            // Table 2, COORD: UL 3,3 | UR 0,0 | DL 0,0 | DR 1,1
      you: ['hill', 'hill'], tie: ['river', 'hill'],
      theory: [0, 0], lab: [0, 0], labPeace: 0.92,           // Section 3.3.1; Table 3
      story: 'A wolf comes along the river at night and a fox over the hill. Only Bruno can hold a wolf; Pip is enough for a fox. Both of you want the same thing this week: Bruno at the river and Pip on the hill.' },
    { key: 'dom', name: 'Harvest week', G: 5, lambda: 3.07,
      PA: [[0, 0], [0, 5]], PB: [[2, 1], [1, 0]],            // Table 5, DOM: UL 5,0 | UR 0,1 | DL 0,1 | DR 0,2; you are A (U and L)
      you: ['hill', 'hill'], tie: ['hill', 'hill'],          // ties to U and L = your places
      theory: [1, 1], lab: [1.05, 1.10], labPeace: 0.72,     // Appendix C.1; Section 4.2 medians for A (U, L); Table 6 share of UL
      story: 'Your harvest is on the hill and needs both dogs to bring it in. Marlow would like a dog or two for company at the river, but it is not worth much to him.' },
    { key: 'bos', name: 'Wedding week', G: 5, lambda: 1.62,
      PA: [[2, 0], [0, 5]], PB: [[4, 0], [0, 2]],            // Table 7, BoS: UL 5,2 | UR 0,0 | DL 0,0 | DR 2,4; you are A
      you: ['hill', 'hill'], tie: ['hill', 'hill'],
      theory: [1, 1],                                        // Appendix C.2: any split of a total of 2; shown as 1 and 1
      lab: [0.54, 0.54], labPeace: 0.59,                     // Appendix A: A's median total 1.08, shown as an even split; Table 8 share of UL
      story: 'A wedding, and the dogs must be together for the dance. You want the dance on the hill; Marlow wants it at the river. Dogs apart: no dance, nothing for anybody.' },
    // invented — the paper did not run these
    { key: 'truffle', name: 'Truffle week', G: 10, lambda: 2,
      PA: [[0, 4], [1, 10]], PB: [[6, 4], [1, 0]],           // invented: fox week with truffles under your hill (DL worth 10 to you)
      you: ['hill', 'hill'], tie: ['river', 'hill'],
      theory: [4.5, 2],                                      // Prat & Rustichini's conditions (memo): 4 for Bruno (Marlow's loss) and 2 for Pip, 6 together;
                                                             // half a step more on Bruno because a tie sends him to the river and the efficient place is the hill
      lab: null, labPeace: null,
      story: 'Truffles under your hill. With both dogs digging there you get 20 this week. Marlow wants both dogs at the river, where his geese are.' },
    { key: 'hunt', name: 'Hunt week', G: 5, lambda: 2,
      PA: [[1, 2], [2, 5]], PB: [[5, 2], [2, 1]],            // invented: you want Bruno on the hill and Pip at the river (5,1); Marlow the reverse (1,5); dogs together 2,2
      you: ['hill', 'river'], tie: ['hill', 'river'],
      theory: [2, 2],                                        // Prat & Rustichini's conditions (memo): your two promises sum to 4, each at least 1; shown as 2 and 2
      lab: null, labPeace: null,
      story: 'The hunt needs one dog on the hill and one at the river. You want Bruno on the hill and Pip at the river; Marlow wants it the other way round. Both dogs in one place: a poor hunt for both of you.' }
  ],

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
// General form: ag = your two promises as [[place, amount], [place, amount]] for [Bruno, Pip]; b = Marlow's two
// amounts [Bruno, Pip], each for the place he prefers (the other place than table.you). Paper units.
// For each dog the amounts for the hill are added up and the amounts for the river; the dog goes where the total is
// bigger; equal totals send it to table.tie. d1/d2 = 1 if the dog went to table.you's place (the frame of PA/PB).
function other(place) { return place === 'hill' ? 'river' : 'hill'; }
function tiesToA(table) { return [table.tie[0] === table.you[0], table.tie[1] === table.you[1]]; }
function resolveDog(table, k, aPlace, aAmt, bAmt) {
  var bPlace = other(table.you[k]);
  var tot = { hill: 0, river: 0 };
  tot[aPlace] += aAmt; tot[bPlace] += bAmt;
  var went = tot.hill > tot.river ? 'hill' : (tot.river > tot.hill ? 'river' : table.tie[k]);
  return { went: went, totals: tot, paidA: went === aPlace ? aAmt : 0, paidB: went === bPlace ? bAmt : 0, d: went === table.you[k] ? 1 : 0 };
}
function resolve(table, ag, b) {
  var r1 = resolveDog(table, 0, ag[0][0], ag[0][1], b[0]), r2 = resolveDog(table, 1, ag[1][0], ag[1][1], b[1]);
  var grossA = table.PA[r1.d][r2.d], grossB = table.PB[r1.d][r2.d];
  var paidA = r1.paidA + r2.paidA, paidB = r1.paidB + r2.paidB;
  return { d1: r1.d, d2: r2.d, where: [r1.went, r2.went], totals: [r1.totals, r2.totals], paidEach: [r1.paidA, r2.paidA], marlowPaidEach: [r1.paidB, r2.paidB],
           grossA: grossA, grossB: grossB, paidA: paidA, paidB: paidB, netA: grossA - paidA, netB: grossB - paidB };
}
// The lab's form, used by the QRE and the benchmark farmers: a = your two amounts, each for table.you's place.
function outcome(table, a, b) { var r = resolve(table, [[table.you[0], a[0]], [table.you[1], a[1]]], b); return { d1: r.d1, d2: r.d2 }; }
function payoffs(table, a, b) { return resolve(table, [[table.you[0], a[0]], [table.you[1], a[1]]], b); }

// ---------- strategies on the grid ----------
function strategies(G) {
  var S = [];
  for (var i = 0; i <= 2 * G; i++) for (var j = 0; j <= 2 * G - i; j++) S.push([i / 2, j / 2]);
  return S;
}

// ---------- quantal response equilibrium, Appendix B (two principals, logit, fixed point) ----------
var _qreCache = {};
function qre(table) {
  var ck = JSON.stringify([table.PA, table.PB, table.G, table.lambda, table.you, table.tie]);
  if (_qreCache[ck]) return _qreCache[ck];
  var S = strategies(table.G), n = S.length, lam = table.lambda;
  var sA = [], sB = [], i, j;
  for (i = 0; i < n; i++) { sA.push(1 / n); sB.push(1 / n); }
  var payA = [], payB = [];
  for (i = 0; i < n; i++) { payA.push([]); payB.push([]); for (j = 0; j < n; j++) { var p = payoffs(table, S[i], S[j]); payA[i].push(p.netA); payB[i].push(p.netB); } }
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
  var res = { S: S, sA: sA, sB: sB };
  res.meanA = [0, 0]; res.meanB = [0, 0]; res.out = [[0, 0], [0, 0]];
  for (i = 0; i < n; i++) { res.meanA[0] += sA[i] * S[i][0]; res.meanA[1] += sA[i] * S[i][1]; res.meanB[0] += sB[i] * S[i][0]; res.meanB[1] += sB[i] * S[i][1]; }
  for (i = 0; i < n; i++) for (j = 0; j < n; j++) { var o = outcome(table, S[i], S[j]); res.out[o.d1][o.d2] += sA[i] * sB[j]; }
  _qreCache[ck] = res;
  return res;
}
function drawFrom(S, sigma, rng) {
  var u = rng(), acc = 0;
  for (var i = 0; i < S.length; i++) { acc += sigma[i]; if (u < acc) return [S[i][0], S[i][1]]; }
  return [S[S.length - 1][0], S[S.length - 1][1]];
}

// ---------- the season ----------
function toS(x) { return Math.round(x * CONFIG.SCALE); }
function fromS(s) { return s / CONFIG.SCALE; }
function pocketS(table) { return toS(table.G); }
function tableByKey(k) { for (var i = 0; i < CONFIG.TABLES.length; i++) if (CONFIG.TABLES[i].key === k) return CONFIG.TABLES[i]; return null; }

// Five tables, no repeats: the first from FIRST_FROM, the other four drawn from the rest in random order.
function drawSeason(rng) {
  var first = CONFIG.FIRST_FROM[Math.floor(rng() * CONFIG.FIRST_FROM.length)];
  var rest = CONFIG.TABLES.map(function (t) { return t.key; }).filter(function (k) { return k !== first; });
  for (var i = rest.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var tmp = rest[i]; rest[i] = rest[j]; rest[j] = tmp; }
  return [first].concat(rest.slice(0, CONFIG.ROUNDS - 1));
}
// Marlow's promises for every week are drawn when the season starts, so nothing the player does can move them.
function newSeason(seed) {
  var rng = makeRng(seed);
  var keys = drawSeason(rng);
  var marlow = keys.map(function (k) { var t = tableByKey(k); var q = qre(t); return drawFrom(q.S, q.sB, rng); });
  return { seed: seed >>> 0, keys: keys, marlow: marlow, week: 0, larder: 0, marlowLarder: 0, history: [] };
}
function currentTable(season) { return tableByKey(season.keys[season.week]); }
// playerG = your two promises in sausages as [[place, amount], [place, amount]] for [Bruno, Pip]; a plain
// [amount, amount] means the amounts are for table.you's places. Returns the week's record in sausages.
function whistle(season, playerG) {
  var t = currentTable(season), mp = season.marlow[season.week];
  var g = typeof playerG[0] === 'number' ? [[t.you[0], playerG[0]], [t.you[1], playerG[1]]] : playerG;
  var ag = [[g[0][0], fromS(g[0][1])], [g[1][0], fromS(g[1][1])]];
  var p = resolve(t, ag, mp);
  var rec = {
    week: season.week, key: t.key, name: t.name,
    playerPlaces: [g[0][0], g[1][0]], marlowPlaces: [other(t.you[0]), other(t.you[1])],
    playerS: [g[0][1], g[1][1]], marlowS: [toS(mp[0]), toS(mp[1])],
    d1: p.d1, d2: p.d2, where: p.where,
    totalsS: [{ hill: toS(p.totals[0].hill), river: toS(p.totals[0].river) }, { hill: toS(p.totals[1].hill), river: toS(p.totals[1].river) }],
    paidEachS: [toS(p.paidEach[0]), toS(p.paidEach[1])], marlowPaidEachS: [toS(p.marlowPaidEach[0]), toS(p.marlowPaidEach[1])],
    gotS: toS(p.grossA), paidS: toS(p.paidA), netS: toS(p.netA),
    unpaidS: g[0][1] + g[1][1] - toS(p.paidA),
    marlowGotS: toS(p.grossB), marlowPaidS: toS(p.paidB), marlowNetS: toS(p.netB)
  };
  season.larder += rec.netS; season.marlowLarder += rec.marlowNetS;
  rec.larderS = season.larder;
  season.history.push(rec);
  season.week += 1;
  return rec;
}
function seasonOver(season) { return season.week >= season.keys.length; }

// The four arrangements of a table in sausages, for the screen: [you, Marlow] for each (d1, d2).
function tableS(t) {
  return { yourBoth: [toS(t.PA[1][1]), toS(t.PB[1][1])], brunoYours: [toS(t.PA[1][0]), toS(t.PB[1][0])],
           pipYours: [toS(t.PA[0][1]), toS(t.PB[0][1])], neither: [toS(t.PA[0][0]), toS(t.PB[0][0])] };
}
// What the week brings [you, Marlow] with Bruno at place p and Pip at place q, in sausages.
function bringsS(t, p, q) { var d1 = p === t.you[0] ? 1 : 0, d2 = q === t.you[1] ? 1 : 0; return [toS(t.PA[d1][d2]), toS(t.PB[d1][d2])]; }
// What winning each dog is worth to you and to Marlow, in sausages, given where the other dog goes.
function worth(t) {
  return {
    brunoIfPipYours: toS(t.PA[1][1] - t.PA[0][1]), brunoIfPipHis: toS(t.PA[1][0] - t.PA[0][0]),
    pipIfBrunoYours: toS(t.PA[1][1] - t.PA[1][0]), pipIfBrunoHis: toS(t.PA[0][1] - t.PA[0][0]),
    mBrunoIfPipYours: toS(t.PB[0][1] - t.PB[1][1]), mBrunoIfPipHis: toS(t.PB[0][0] - t.PB[1][0]),
    mPipIfBrunoYours: toS(t.PB[1][0] - t.PB[1][1]), mPipIfBrunoHis: toS(t.PB[0][0] - t.PB[0][1])
  };
}

// ---------- benchmark farmers on the same season (same tables, same Marlow promises) ----------
// 'theory': the lowest-transfer equilibrium each week. 'berlin': a draw from the paper's QRE for your side.
// 'fixed': a function of (table, season) returning promises in sausages.
function benchmarkSeason(seed, kind, fixedS) {
  var season = newSeason(seed);
  var rng2 = makeRng((seed ^ 0x9E3779B9) >>> 0);
  while (!seasonOver(season)) {
    var t = currentTable(season), bidS;
    if (kind === 'theory') bidS = [toS(t.theory[0]), toS(t.theory[1])];
    else if (kind === 'berlin') { var q = qre(t); var d = drawFrom(q.S, q.sA, rng2); bidS = [toS(d[0]), toS(d[1])]; }
    else bidS = fixedS(t, season);
    var P = pocketS(t);
    if (typeof bidS[0] === 'number') {
      bidS = [Math.max(0, Math.min(P, bidS[0])), Math.max(0, Math.min(P, bidS[1]))];
      if (bidS[0] + bidS[1] > P) bidS[1] = P - bidS[0];
    }
    whistle(season, bidS);
  }
  return season;
}

var MECHANISM = { CONFIG: CONFIG, makeRng: makeRng, outcome: outcome, payoffs: payoffs, resolve: resolve, bringsS: bringsS, strategies: strategies, qre: qre, drawFrom: drawFrom,
  tiesToA: tiesToA, drawSeason: drawSeason, newSeason: newSeason, currentTable: currentTable, whistle: whistle, seasonOver: seasonOver,
  tableS: tableS, worth: worth, other: other, tableByKey: tableByKey, benchmarkSeason: benchmarkSeason, toS: toS, fromS: fromS, pocketS: pocketS };
if (typeof module !== 'undefined' && module.exports) module.exports = MECHANISM;
