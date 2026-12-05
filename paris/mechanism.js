// The Ones That Opened — mechanism. The single source of truth: every rule that moves a number on screen lives here.
// Runs unchanged in Node (calibration.js, numbers.js, loop.js) and in the browser (inlined verbatim by build.py).
// Built from Barron, Huck & Jehiel (2024), "Everyday Econometricians: Selection Neglect and Overoptimism When
// Learning from Others", AEJ: Microeconomics 16(3), 162-198. https://doi.org/10.1257/mic.20200030
// Kind: extended. The dice, the threshold rule, the stakes and the feedback scenarios are the paper's (Sec. II, III.A, Table 1);
// the Paris world, the hunt for one site a year, the player's own restaurant and the sequence of three guides are the game's.
(function (root) {
  'use strict';
  var CONFIG = {
    // --- the paper's data-generating process (Sec. II, III.A) ---
    SIDES: 10,            // Sec. II: three fair ten-sided dice; the game calls them street, kitchen, cellar (in the code: a street, b chef, c concept)
    SUCCESS_SUM: 22,      // Sec. II: a project succeeds if the three dice sum to 22 or more
    LEASE: 1,             // Fig. 1, high stakes: investing costs €1 (the game's unit: one lease)
    PAYBACK: 3.4,         // Fig. 1, high stakes: a successful project pays €3.40 (3.4 leases)
    // --- who wrote each guide (the paper's feedback scenarios) ---
    WRITER_T: 6,          // Table 1, Scenario 1: the naive-extrapolation equilibrium threshold; the cooks open at chef >= 6
    STAR_PROJECTS: 100,   // Scenario 3 / Externality: one omniscient robot per group faces as many projects as a human (100 per street score)
    HUMAN_PROJECTS: 100,  // per street score, the (chef, concept) grid: 10 x 10 projects faced by a human writer
    CLUB_FLOOR: 5,        // invented: the street-watchers' club tried streets down to 5 in its early years (Scenario 2 gives honest data wherever covered)
    GUIDE_N: 50,          // Fig. 2: about 50-66 listed projects per attribute value; the guide prints 50 per street
    // --- the game's own world (our choice) ---
    SITES_PER_YEAR: 5,    // our choice: the agent shows five sites a year, one at a time; with five, "open on 9 or 10, else nothing" is the best rule at every site (checked in calibration.js)
    SITE_WEIGHTS: [0, 0, 0, 0, 0, 2, 2, 2, 2, 1, 1], // our choice (index = street score): the agent shows streets of 5 to 8 twice as often as a 9 or a 10; one site in five is a 9 or a 10, as with a fair die
    LEASE_EUR: 100,       // our choice of unit: the paper's cost of 1 is a lease of 100 (thousand euros); a lasting restaurant pays PAYBACK x that
    DELAY_EUR: 10,        // our choice: each site turned down in a year means opening later; a restaurant that lasts then pays this much less (thousand euros)
    SAVINGS_EUR: 500,     // our choice: savings of five leases; when less than one lease is left the game is over
    YEARS: 9,             // our choice: nine years, all with Le Guide (the record of the two other kinds: the paper's Selected scenario)
    YEARS_PER_GUIDE: 3,   // our choice: three years with each guide: the cooks' guide, the guide with the star in it, the club's book
    SOURCES: ['cooks', 'star', 'club'],   // Scenario 1, Scenario 3, Scenario 2, in the order the player meets them
    START_T: 9,           // our choice, for the simulated world of worldPath only (the check that play reaches Table 1's steady states)
    MIRROR_START: 10,     // our choice: in the first edition chefs and sommeliers opened only with a 10 of what they can judge
    MIRROR_NOISE: 0.25,   // our choice: each year their line also moves one down, or one up, with this chance each
    MIRROR_MIN: 3,        // our choice: their line never goes below this
    STEP: 2,              // our choice: from one year to the next a kind moves its line by at most two towards what its guide suggests
    // --- what the paper found, for the verdict (read off Fig. 3, last five rounds; Table 2 constants) ---
    STUDY: { control: 0.28, selected: 0.36, externality: 0.43, correlated: 0.29 }, // Fig. 3, read off the figure
    STUDY_NAIVE_INDEX: -0.09 // Experiment 2, 3-Dice PastData: mu^n = -0.09 (0 = fully naive, 1 = Bayesian)
  };

  // ---------- the dice ----------
  var N = CONFIG.SIDES;
  function success(a, b, c) { return a + b + c >= CONFIG.SUCCESS_SUM; }
  // Pr(success | one die = s): brute force over the other two; the paper's closed form is (s^2 - s)/200 (Sec. II.B)
  function pSuccess(s) {
    var k = 0;
    for (var b = 1; b <= N; b++) for (var c = 1; c <= N; c++) if (success(s, b, c)) k++;
    return k / (N * N);
  }
  function line() { return CONFIG.LEASE / CONFIG.PAYBACK; } // a street pays if more than this share lasts (eq. 1)
  function bayesThreshold() { for (var s = 1; s <= N; s++) if (pSuccess(s) * CONFIG.PAYBACK > CONFIG.LEASE) return s; return N + 1; }
  function propensity(t) { return t > N ? 0 : (N + 1 - t) / N; } // footnote 12: each signal equally likely

  // ---------- the guides ----------
  // A guide is the list of restaurants that some group opened, read through the reader's own lens.
  // Dice: a = street, b = chef, c = concept. Writers: cooks open iff chef >= WRITER_T; the club opens iff street >= CLUB_FLOOR;
  // the star opens iff the restaurant will last (she sees all three). The reader buckets entries by the die they can judge.
  // Returns, per value v of the reader's die, {opened, lasted, rate, has} as expected counts per HUMAN_PROJECTS projects.
  function guide(source, lens, writerT) {
    writerT = writerT == null ? CONFIG.WRITER_T : writerT;
    var out = [null];
    for (var v = 1; v <= N; v++) {
      var opened = 0, lasted = 0;
      for (var x = 1; x <= N; x++) for (var y = 1; y <= N; y++) {
        var a, b, c;
        if (lens === 'street') { a = v; b = x; c = y; } else { a = x; b = v; c = y; } // lens 'chef'
        var ok = success(a, b, c);
        var human = source === 'club' ? (a >= CONFIG.CLUB_FLOOR) : (b >= writerT); // 'cooks' and 'star' both have the cooks writing
        if (human) { opened += 1; if (ok) lasted += 1; }
        if (source === 'star' && ok) { var w = CONFIG.STAR_PROJECTS / CONFIG.HUMAN_PROJECTS; opened += w; lasted += w; }
      }
      out.push({ v: v, opened: opened, lasted: lasted, rate: opened ? lasted / opened : 0, has: opened > 0 });
    }
    return out;
  }
  // The printed guide: GUIDE_N entries per value (rounded), so the player sees counts, not shares.
  function printed(g) {
    return g.map(function (e) { if (!e) return e; var n = e.has ? CONFIG.GUIDE_N : 0; var l = Math.round(n * e.rate);
      return { v: e.v, n: n, lasted: l, closed: n - l, rate: e.rate, has: e.has, above: e.has && e.rate > line() }; });
  }
  // The naive reader's plan: open wherever the printed bar is above the line (eq. 2 and the rule below it). With threshold-shaped
  // guides this is "v and up"; naiveThreshold gives the lowest such v, naivePlan the exact set (the star guide read by chef has a hole).
  function naiveThreshold(g) { for (var v = 1; v <= N; v++) if (g[v].has && g[v].rate > line()) return v; return N + 1; }
  function naivePlan(g) { var p = [false]; for (var v = 1; v <= N; v++) p.push(!!(g[v].has && g[v].rate > line())); return p; }
  function thresholdPlan(t) { var p = [false]; for (var v = 1; v <= N; v++) p.push(v >= t); return p; }

  // ---------- the player's hunt: one restaurant a year, one site at a time (the game's own; extended) ----------
  function rng(seed) { // mulberry32
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function die(r) { return 1 + Math.floor(r() * N); }
  // What opening on a street of score s is worth on average, in thousand euros (eq. 1 at the paper's stakes, times LEASE_EUR)
  // What a lasting restaurant pays when opened on the k-th site of the year (k = 0 for the first): later openings pay less.
  function payEur(k) { return CONFIG.LEASE_EUR * CONFIG.PAYBACK - CONFIG.DELAY_EUR * (k || 0); }
  function lineAt(k) { return CONFIG.LEASE_EUR / payEur(k); } // the share that must last for opening on the k-th site to pay (eq. 1 at that pay)
  // What opening on a street of score s is worth on average, in thousand euros, on the k-th site of the year
  function evOpen(s, k) { return payEur(k) * pSuccess(s) - CONFIG.LEASE_EUR; }
  function siteProb(v) { var w = CONFIG.SITE_WEIGHTS, t = 0; for (var i = 1; i <= N; i++) t += w[i]; return w[v] / t; }
  // The hunt as an optimal-stopping problem over the year's sites 0..n-1: valueFrom(j) is the value of standing before site j, opening at most one, none allowed.
  function valueFrom(j) { var n = CONFIG.SITES_PER_YEAR, V = 0; for (var q = n - 1; q >= j; q--) { var x = 0; for (var v = 1; v <= N; v++) x += siteProb(v) * Math.max(evOpen(v, q), V); V = x; } return V; }
  function contValue(k) { return valueFrom(CONFIG.SITES_PER_YEAR - k); } // value of the year with k sites still to come
  // The lowest street worth taking when k sites are still to come after this one
  function bestThreshold(kAfter) { var j = CONFIG.SITES_PER_YEAR - 1 - kAfter, V = valueFrom(j + 1); for (var v = 1; v <= N; v++) if (evOpen(v, j) > V && evOpen(v, j) > 0) return v; return N + 1; }
  // Value over a year of the rule "open on the first site of score t or more"
  function ruleValue(t, n) { var q = 0, tot = 0, stay = 1; for (var v = t; v <= N; v++) q += siteProb(v); for (var j = 0; j < n; j++) { for (var u = t; u <= N; u++) tot += stay * siteProb(u) * evOpen(u, j); stay *= 1 - q; } return tot; }
  function yearSites(seed, i) { var r = rng(seed * 7919 + i * 104729 + 3), out = []; for (var k = 0; k < CONFIG.SITES_PER_YEAR; k++) { var u = r(), c = 0, pick = N; for (var v = 1; v <= N; v++) { c += siteProb(v); if (u < c) { pick = v; break; } } out.push(pick); } return out; }
  function siteDice(seed, i, k) { var r = rng(seed * 7919 + i * 104729 + (k + 1) * 1009 + 17); return { chef: die(r), concept: die(r) }; }
  function newGame(seed) { return { seed: seed, years: [], savings: CONFIG.SAVINGS_EUR }; }
  function sourceOf(i) { return CONFIG.SOURCES[Math.floor(i / CONFIG.YEARS_PER_GUIDE)]; }
  function canOpen(game) { return game.savings >= CONFIG.LEASE_EUR; } // no lease, no restaurant: the game ends when this fails

  // ---------- the world: three kinds of restaurateurs, each reading the others' record (Sec. II.A, the paper's steady states reached by play) ----------
  // Dice index: 0 street, 1 kitchen, 2 cellar. A kind judges one die and opens when it is at or above its line.
  // table(lens, writers, star): for each value v of the reader's die, the record of restaurants opened by the writers
  // (a list of [die, line]; each kind contributes equally) plus, with star, the omniscient opener's winners.
  function table(lens, writers, star) {
    var out = [null], others = [0, 1, 2].filter(function (i) { return i !== lens; }), w = CONFIG.STAR_PROJECTS / CONFIG.HUMAN_PROJECTS;
    for (var v = 1; v <= N; v++) {
      var opened = 0, lasted = 0, starN = 0;
      for (var x = 1; x <= N; x++) for (var y = 1; y <= N; y++) {
        var d = [0, 0, 0]; d[lens] = v; d[others[0]] = x; d[others[1]] = y;
        var ok = success(d[0], d[1], d[2]);
        writers.forEach(function (wr) { if (d[wr[0]] >= wr[1]) { opened += 1 / writers.length; if (ok) lasted += 1 / writers.length; } });
        if (star && ok) { opened += w; lasted += w; starN += w; }
      }
      out.push({ v: v, opened: opened, lasted: lasted, star: starN, rate: opened ? lasted / opened : 0, has: opened > 1e-9 });
    }
    return out;
  }
  function naiveLine(t) { var th = N + 1; for (var v = N; v >= 1; v--) { if (t[v].has && t[v].rate > line()) th = v; else break; } return th; }
  // What each kind reads in year i. Years with 'cooks' and 'star': the record of the two other kinds (plus the star's winners).
  // Years with 'club': the record of one's own kind. Symmetry: chefs and sommeliers share one line, tC; street people have tS.
  function streetTable(i, st) { var src = sourceOf(i); return src === 'club' ? table(0, [[0, st.tS]], false) : table(0, [[1, st.tC], [2, st.tC]], src === 'star'); }
  function craftTable(i, st) { var src = sourceOf(i); return src === 'club' ? table(1, [[1, st.tC]], false) : table(1, [[0, st.tS], [2, st.tC]], src === 'star'); }
  // The lines of the two populations year by year: each reads its record naively and moves at most STEP towards what it suggests.
  function worldPath() {
    var st = { tS: CONFIG.START_T, tC: CONFIG.START_T }, path = [];
    for (var i = 0; i < CONFIG.YEARS; i++) {
      path.push({ tS: st.tS, tC: st.tC });
      var nS = naiveLine(streetTable(i, st)), nC = naiveLine(craftTable(i, st)), k = CONFIG.STEP;
      st = { tS: st.tS + Math.max(-k, Math.min(k, nS - st.tS)), tC: st.tC + Math.max(-k, Math.min(k, nC - st.tC)) };
    }
    return path;
  }
  var PATH = null;
  function world(i) { if (!PATH) PATH = worldPath(); return PATH[i]; }
  // The guide as printed in year i for a game: GUIDE_N restaurants per kind of street, drawn from that year's record (so the counts wobble).
  function yearGuide(i, seed) {
    var t = streetTable(i, world(i)), r = rng((seed || 1) * 31 + i * 977 + 5);
    return t.map(function (e) {
      if (!e) return e;
      var n = e.has ? CONFIG.GUIDE_N : 0, l = 0, sN = 0, pStar = e.opened ? e.star / e.opened : 0;
      for (var k = 0; k < n; k++) { var u = r(); if (u < e.rate) { l++; if (u < pStar) sN++; } }
      return { v: e.v, n: n, lasted: l, closed: n - l, star: sN, rate: n ? l / n : 0, trueRate: e.rate, has: e.has, above: n > 0 && l / n > line() };
    });
  }
  // ---------- the mirror (the game's own): chefs and sommeliers are as bold or as careful as the player has shown themselves to be ----------
  // After a year, their line moves to the value nearest to where it was that fits what the player did:
  // no higher than the street the player opened on, no lower than one above the best street the player turned down.
  function mirrorNext(old, y, seed) {
    var hi = y.opened ? y.opened.street : N, lo = y.passed.length ? Math.min(N, Math.max.apply(null, y.passed) + 1) : 1;
    if (lo > hi) lo = hi; // the player turned down a better street earlier in the year and then opened on a worse one: the opening counts
    var t = Math.max(lo, Math.min(hi, old)), u = rng((seed || 1) * 131 + y.i * 7 + 11)();
    if (u < CONFIG.MIRROR_NOISE) t -= 1; else if (u > 1 - CONFIG.MIRROR_NOISE) t += 1;
    return Math.max(CONFIG.MIRROR_MIN, Math.min(N, t));
  }
  function printGuide(t, i, seed) { // the edition of year i when chefs and sommeliers open at t and up: GUIDE_N restaurants per kind of street, drawn
    var tb = table(0, [[1, t], [2, t]], false), r = rng((seed || 1) * 31 + i * 977 + 5);
    return tb.map(function (e) { if (!e) return e; var l = 0; for (var k = 0; k < CONFIG.GUIDE_N; k++) if (r() < e.rate) l++;
      return { v: e.v, n: CONFIG.GUIDE_N, lasted: l, closed: CONFIG.GUIDE_N - l, rate: l / CONFIG.GUIDE_N, trueRate: e.rate, has: true, above: l / CONFIG.GUIDE_N > line() }; });
  }
  function startYear(game) {
    var i = game.years.length; if (!game.lines) game.lines = [CONFIG.MIRROR_START];
    if (i > 0 && game.lines.length <= i) game.lines.push(mirrorNext(game.lines[i - 1], game.years[i - 1], game.seed));
    var y = { i: i, source: 'cooks', line: game.lines[i], guide: printGuide(game.lines[i], i, game.seed), sites: yearSites(game.seed, i), at: 0, passed: [], opened: null, done: false, before: game.savings };
    game.years.push(y); return y;
  }
  function passSite(game) {
    var y = game.years[game.years.length - 1]; if (y.done) return y;
    y.passed.push(y.sites[y.at]); y.at++; if (y.at >= y.sites.length) { y.done = true; y.after = game.savings; }
    return y;
  }
  function openSite(game) {
    var y = game.years[game.years.length - 1]; if (y.done) return y;
    var s = y.sites[y.at], d = siteDice(game.seed, y.i, y.at), ok = success(s, d.chef, d.concept);
    var pay = payEur(y.at); game.savings -= CONFIG.LEASE_EUR; if (ok) game.savings += pay;
    y.opened = { street: s, chef: d.chef, concept: d.concept, sum: s + d.chef + d.concept, lasted: ok, siteNo: y.at + 1, pay: pay };
    y.done = true; y.after = game.savings; return y;
  }
  // The verdict's facts. Words are the interface's, from these codes.
  function verdict(game) {
    var bt = bayesThreshold(), ys = game.years;
    var codes = ys.map(function (y) {
      if (y.opened) return y.opened.street < bt ? 'rosy' : 'right';
      return y.sites.some(function (s) { return s >= bt; }) ? 'careful' : 'none';
    });
    var mine = 0, opened = 0, lasted = 0;
    ys.forEach(function (y) { if (y.opened) { mine += evOpen(y.opened.street, y.opened.siteNo - 1); opened++; if (y.opened.lasted) lasted++; } });
    var net = game.savings - CONFIG.SAVINGS_EUR;
    var naiveT = CONFIG.SOURCES.map(function (s) { return naiveThreshold(printed(guide(s, 'street'))); });
    return { codes: codes, bayesT: bt, naiveT: naiveT, net: net, opened: opened, lasted: lasted, expectedMine: mine,
      expectedBest: ruleValue(bt, CONFIG.SITES_PER_YEAR) * CONFIG.YEARS, luck: net - mine, bust: !canOpen(game) };
  }

  // ---------- the paper's equilibria, for calibration (Sec. II.C, Table 1, online Appendix A) ----------
  // A naive extrapolator of type A reads the database generated by the other types' thresholds and invests where the
  // observed success share exceeds c/x. Scenario 1: others are B and C humans at threshold t. Scenario 2: all type A at t
  // (honest data where covered). Scenario 3: a B human at t plus the robot. Scenario 4: all projects, no selection.
  function scenarioRates(scn, t) {
    if (scn === 1) return guide('cooks', 'street', t);
    if (scn === 3) return guide('star', 'street', t);
    if (scn === 2) { var out = [null]; for (var v = 1; v <= N; v++) out.push({ v: v, rate: pSuccess(v), has: v >= t }); return out; }
    var o = [null]; for (var u = 1; u <= N; u++) o.push({ v: u, rate: pSuccess(u), has: true }); return o;
  }
  function bestResponse(scn, t) { return naiveThreshold(scenarioRates(scn, t)); }
  function fixedPoints(scn) { var fp = []; for (var t = 1; t <= N + 1; t++) if (bestResponse(scn, t) === t) fp.push(t); return fp; }
  // Scenario 3's mixed equilibrium: the share mu of B humans at threshold tLow (rest at tLow + 1) that makes the reader indifferent at tLow
  function mixedIndifference(tLow) {
    var lo = guide('star', 'street', tLow)[tLow], hi = guide('star', 'street', tLow + 1)[tLow], L = line();
    // rate(mu) = (mu*lo.lasted + (1-mu)*hi.lasted) / (mu*lo.opened + (1-mu)*hi.opened) = L  ->  solve for mu
    var num = L * hi.opened - hi.lasted, den = (lo.lasted - hi.lasted) - L * (lo.opened - hi.opened);
    return num / den;
  }

  var M = { CONFIG: CONFIG, success: success, pSuccess: pSuccess, line: line, bayesThreshold: bayesThreshold, propensity: propensity,
    guide: guide, printed: printed, naiveThreshold: naiveThreshold, naivePlan: naivePlan, thresholdPlan: thresholdPlan, rng: rng,
    siteProb: siteProb, payEur: payEur, lineAt: lineAt, evOpen: evOpen, contValue: contValue, bestThreshold: bestThreshold, ruleValue: ruleValue, yearSites: yearSites, siteDice: siteDice,
    mirrorNext: mirrorNext, printGuide: printGuide, newGame: newGame, sourceOf: sourceOf, canOpen: canOpen, yearGuide: yearGuide, table: table, naiveLine: naiveLine, streetTable: streetTable, craftTable: craftTable, worldPath: worldPath, world: world, startYear: startYear, passSite: passSite, openSite: openSite, verdict: verdict, scenarioRates: scenarioRates, bestResponse: bestResponse,
    fixedPoints: fixedPoints, mixedIndifference: mixedIndifference };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MECH = M;
})(typeof window !== 'undefined' ? window : this);
