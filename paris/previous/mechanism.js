// The Ones That Opened — mechanism. The single source of truth: every rule that moves a number on screen lives here.
// Runs unchanged in Node (calibration.js, numbers.js, loop.js) and in the browser (inlined verbatim by build.py).
// Built from Barron, Huck & Jehiel (2024), "Everyday Econometricians: Selection Neglect and Overoptimism When
// Learning from Others", AEJ: Microeconomics 16(3), 162-198. https://doi.org/10.1257/mic.20200030
// Kind: extended. The dice, the threshold rule, the stakes and the feedback scenarios are the paper's (Sec. II, III.A, Table 1);
// the Paris world, the player's own fates, the sequence of three guides and the handover are the game's.
(function (root) {
  'use strict';
  var CONFIG = {
    // --- the paper's data-generating process (Sec. II, III.A) ---
    SIDES: 10,            // Sec. II: three fair ten-sided dice; the game calls them street, chef, concept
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
    SITES_PER_STREET: 8,  // our choice: eight sites of each kind of street come up each year (paper: 50 projects per round = 5 per value)
    FLOOR_GAP: 2,         // our choice, a floor on the draw: where a guide's promise is inflated, the year is redrawn until it falls at least this far short of the promise
    YEARS: 3,             // our choice: one year per guide: the cooks' guide, the guide with the star in it, the club's book
    SOURCES: ['cooks', 'star', 'club'],   // Scenario 1, Scenario 3, Scenario 2, in the order the player meets them
    NIECE_SOURCES: ['cooks', 'star', 'club'], // the handover: the same three guides read through the chef lens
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

  // ---------- a year of the player's own restaurants ----------
  function rng(seed) { // mulberry32
    var a = seed >>> 0;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function die(r) { return 1 + Math.floor(r() * N); }
  // Plan: a threshold t (open on every street of score t and up: the paper's threshold strategy, elicited by the strategy method)
  // or a boolean array by score. lens 'street': the player's dice are (street known, chef drawn, concept drawn); 'chef': the niece's.
  function runYear(plan, seed, lens) {
    lens = lens || 'street';
    var open = typeof plan === 'number' ? thresholdPlan(plan) : plan, t = typeof plan === 'number' ? plan : null;
    var r = rng(seed), streets = [], opened = 0, lasted = 0, first = null, chefs = [];
    for (var v = 1; v <= N; v++) {
      var sites = [];
      if (open[v]) for (var i = 0; i < CONFIG.SITES_PER_STREET; i++) {
        var x = die(r), y = die(r), a, b, c;
        if (lens === 'street') { a = v; b = x; c = y; } else { a = x; b = v; c = y; }
        var ok = success(a, b, c);
        var site = { street: a, chef: b, concept: c, sum: a + b + c, lasted: ok };
        sites.push(site); opened++; if (ok) lasted++; chefs.push(b);
        if (!first) first = site;
      }
      streets.push({ v: v, open: !!open[v], sites: sites, lasted: sites.filter(function (s) { return s.lasted; }).length });
    }
    var paid = opened * CONFIG.LEASE, back = lasted * CONFIG.PAYBACK;
    return { t: t, plan: open, lens: lens, streets: streets, opened: opened, lasted: lasted, closed: opened - lasted, first: first, chefs: chefs,
      paid: paid, back: back, net: back - paid };
  }
  function promised(g, plan) { var open = typeof plan === 'number' ? thresholdPlan(plan) : plan, s = 0; for (var v = 1; v <= N; v++) if (open[v]) s += CONFIG.SITES_PER_STREET * g[v].rate; return s; }
  function expectedYear(t) { var s = 0; for (var v = t; v <= N; v++) s += CONFIG.SITES_PER_STREET * (CONFIG.PAYBACK * pSuccess(v) - CONFIG.LEASE); return s; }
  function expectedPlan(plan) { var open = typeof plan === 'number' ? thresholdPlan(plan) : plan, s = 0; for (var v = 1; v <= N; v++) if (open[v]) s += CONFIG.SITES_PER_STREET * (CONFIG.PAYBACK * pSuccess(v) - CONFIG.LEASE); return s; }
  function expectedLasted(t) { var s = 0; for (var v = t; v <= N; v++) s += CONFIG.SITES_PER_STREET * pSuccess(v); return s; }

  // ---------- the whole game ----------
  function newGame(seed) { return { seed: seed, years: [], niece: null }; }
  function yearGuide(i) { return printed(guide(CONFIG.SOURCES[i], 'street')); }
  function playYear(game, t) {
    var i = game.years.length, g = yearGuide(i), prom = promised(g, t), inflated = prom > expectedLasted(t) + CONFIG.FLOOR_GAP, y, k = 0;
    do { y = runYear(t, game.seed * 7919 + i * 104729 + k * 31, 'street'); k++; } // the floor: a redraw only where the guide overpromises, never where it is honest
    while (inflated && y.lasted > prom - CONFIG.FLOOR_GAP && k < 40);
    y.source = CONFIG.SOURCES[i]; y.guide = g; y.promised = prom; y.naiveT = naiveThreshold(g); y.redraws = k - 1;
    game.years.push(y); return y;
  }
  function nieceGuide(source) { return printed(guide(source, 'chef')); }
  function playNiece(game, source) {
    var g = nieceGuide(source), p = naivePlan(g);
    var y = runYear(p, game.seed * 7919 + 999983, 'chef');
    y.source = source; y.guide = g; y.promised = promised(g, p); y.naiveT = naiveThreshold(g);
    game.niece = y; return y;
  }
  // The verdict's facts. Words are the interface's, from these codes.
  function verdict(game) {
    var bt = bayesThreshold(), ys = game.years, codes = ys.map(function (y) {
      if (y.t < bt) return 'rosy'; if (y.t === bt) return 'right'; return 'careful';
    });
    var paid = 0, back = 0, lasted = 0, opened = 0;
    ys.forEach(function (y) { paid += y.paid; back += y.back; lasted += y.lasted; opened += y.opened; });
    var best = expectedYear(bt) * ys.length, mine = ys.reduce(function (s, y) { return s + expectedYear(y.t); }, 0);
    var truth = []; for (var v = 1; v <= N; v++) truth.push({ v: v, rate: pSuccess(v), above: pSuccess(v) * CONFIG.PAYBACK > CONFIG.LEASE });
    var nieceBest = 'cooks', nieceCode = game.niece ? (game.niece.source === nieceBest ? 'right' : (game.niece.source === 'star' ? 'star' : 'club')) : null;
    var naiveT = CONFIG.SOURCES.map(function (s) { return naiveThreshold(printed(guide(s, 'street'))); });
    return { codes: codes, bayesT: bt, naiveT: naiveT, paid: paid, back: back, net: back - paid, lasted: lasted, opened: opened,
      expectedMine: mine, expectedBest: best, truth: truth, niece: nieceCode, nieceBest: nieceBest,
      likeStudy: codes[0] === 'rosy' }; // the study's average participant was fooled in year one's scenario (Result A.1, B.1)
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
    guide: guide, printed: printed, naiveThreshold: naiveThreshold, naivePlan: naivePlan, thresholdPlan: thresholdPlan, rng: rng, runYear: runYear, promised: promised,
    expectedYear: expectedYear, expectedPlan: expectedPlan, expectedLasted: expectedLasted, newGame: newGame, yearGuide: yearGuide, playYear: playYear,
    nieceGuide: nieceGuide, playNiece: playNiece, verdict: verdict, scenarioRates: scenarioRates, bestResponse: bestResponse,
    fixedPoints: fixedPoints, mixedIndifference: mixedIndifference };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.MECH = M;
})(typeof window !== 'undefined' ? window : this);
