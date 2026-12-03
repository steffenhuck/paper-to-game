/* Calibration check for Five Days in Ten, against Bohnet, Frey & Huck (2001). Run: node calibration.js
   Exits non-zero on any failed check. The build refuses to embed a mechanism that fails here. */
var M = require('./mechanism.js'), C = M.CONFIG;
var fails = 0, lines = [];
function out(s) { lines.push(s); console.log(s); }
function check(name, ok, detail) { out((ok ? 'PASS ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); if (!ok) fails++; }
function close(x, y, tol) { return Math.abs(x - y) <= tol; }

out('Five Days in Ten — calibration against the paper (typeset text and tables; nothing read off a figure)');

// 1. Units: coins = (lab cents - 50)/10, Appendix C payoff table.
var lab = { build: [150, 150], caught: [150, 120], free: [20, 250], idle: [50, 50] };
var coins = { build: [C.PAY_BUILD_OWNER, C.PAY_BUILD_BUILDER], caught: [C.PAY_CAUGHT_OWNER, C.PAY_CAUGHT_BUILDER], free: [C.PAY_FREE_OWNER, C.PAY_FREE_BUILDER], idle: [C.PAY_IDLE, C.PAY_IDLE] };
var unitsOk = true;
for (var k in lab) for (var j = 0; j < 2; j++) if ((lab[k][j] - 50) / 10 !== coins[k][j]) unitsOk = false;
check('payoffs are the lab payoff table in (cents - 50)/10', unitsOk, JSON.stringify(coins));

// 2. The paper's parameters recovered from the coins: a = .3, b = 1, c = .3 (Experiment: "The normalized payoff variables were a = .3, b = 1, and c = .3").
var th = M.paperThresholds();
check('a = .3, b = 1, c = .3', close(th.a, .3, 1e-9) && close(th.b, 1, 1e-9) && close(th.c, .3, 1e-9), 'a=' + th.a + ' b=' + th.b + ' c=' + th.c);
check('assumptions a >= c, ac < b, b < 1 + a hold', th.a >= th.c && th.a * th.c < th.b && th.b < 1 + th.a);
check('thresholds a/(1+a) = .2308 and b/(b+c) = .7692', close(th.low, 3 / 13, 1e-9) && close(th.high, 10 / 13, 1e-9), 'low=' + th.low.toFixed(4) + ' high=' + th.high.toFixed(4));

// 3. Proposition 1: regimes by p, with p = days/10.
var regOk = true, regs = [];
for (var d = 0; d <= C.DAYS; d++) {
  var p = d / C.DAYS, expect = p > th.high ? 'high' : (p > th.low ? 'medium' : 'low');
  regs.push(d + ':' + M.regime(d));
  if (M.regime(d) !== expect) regOk = false;
}
check('Proposition 1 regimes for every court setting', regOk, regs.join(' '));
check('the lab\'s p = .1, .5, .9 fall in low, medium, high', M.regime(1) === 'low' && M.regime(5) === 'medium' && M.regime(9) === 'high');
// Eq. (2): M breaches iff p < b/(b+c). Eq. (3): player 1 enters against M iff p > a/(1+a).
var eqOk = true;
for (var d2 = 0; d2 <= C.DAYS; d2++) {
  var p2 = d2 / C.DAYS;
  if (M.knaveRuns(d2) !== (p2 < th.high)) eqOk = false;
  if (M.knaveRuns(d2) && M.ownerHiresKnave(d2) !== (p2 > th.low)) eqOk = false;
}
check('eq. (2) and eq. (3) hold at every setting', eqOk);

// 4. Tables 1 and 2: second-mover earnings by type (in coins, x10 of the paper's units).
var t1 = true;
for (var d3 = 3; d3 <= 7; d3++) { var p3 = d3 / 10; if (!close(M.runTake(d3), 10 * (p3 * (1 - th.c) + (1 - p3) * (1 + th.b)), 1e-9)) t1 = false; if (!(M.runTake(d3) > 10)) t1 = false; }
check('Table 1 (medium p): M as second mover earns p(1-c)+(1-p)(1+b) > 1 = H', t1, 'runTake(3..7) = ' + [3, 4, 5, 6, 7].map(function (d) { return M.runTake(d).toFixed(1); }).join(', '));
var g = M.newGame(1); var low = M.playSeason(g, 0).entry;
check('Table 2 (low p): M earns 0, H earns 1 (x10)', low.knaveAvg === 0 && low.honestAvg === 10, 'knaveAvg=' + low.knaveAvg + ' honestAvg=' + low.honestAvg);
var high = M.playSeason(M.newGame(1), 8).entry;
check('high p: both types earn 1 (x10), all contracts performed', high.knaveAvg === 10 && high.honestAvg === 10 && high.houses === C.N_BUILDERS);

// 5. Proposition 2: crowding direction per regime, over many seeds (the draws make the medium regime stochastic, as the paper says, fn. 22).
function switchStats(days, seeds) {
  var up = 0, down = 0, none = 0;
  for (var s = 1; s <= seeds; s++) { var e = M.playSeason(M.newGame(s), days).entry; if (e.switchFrom === 'knave') up++; else if (e.switchFrom === 'honest') down++; else none++; }
  return { up: up, down: down, none: none };
}
var sLow = switchStats(0, 500), sLow2 = switchStats(2, 500), sMed = switchStats(5, 500), sMed7 = switchStats(7, 500), sMed3 = switchStats(3, 500), sHigh = switchStats(8, 500);
check('low p crowds honesty in (every seed)', sLow.up === 500 && sLow2.up === 500, JSON.stringify(sLow));
check('medium p = .5 crowds honesty out (most seeds)', sMed.down > 400, JSON.stringify(sMed));
check('medium p = .3 crowds honesty out (nearly every seed)', sMed3.down > 480, JSON.stringify(sMed3));
check('medium p = .7 crowds honesty out on balance, weakly (the boundary)', sMed7.down > sMed7.up, JSON.stringify(sMed7));
check('high p: no crowding (every seed)', sHigh.none === 500, JSON.stringify(sHigh));

// 6. Houses = contracts performed: high -> all; low and medium -> the honest only.
var hOk = true;
for (var s2 = 1; s2 <= 50; s2++) { var e5 = M.playSeason(M.newGame(s2), 5).entry, e0 = M.playSeason(M.newGame(s2), 0).entry, e9 = M.playSeason(M.newGame(s2), 8).entry; if (e5.houses !== C.H0 || e0.houses !== C.H0 || e9.houses !== C.N_BUILDERS) hOk = false; }
check('houses count performed contracts only (the paper\'s efficiency measure)', hOk);

// 7. The draw's shape: with 5 days and 6 runaways, caught ~ Binomial(6, .5): mean 3, variance 1.5. Over 2000 seeds.
var sum = 0, sumsq = 0, N = 2000;
for (var s3 = 1; s3 <= N; s3++) { var e6 = M.playSeason(M.newGame(s3), 5).entry; sum += e6.caught; sumsq += e6.caught * e6.caught; }
var mean = sum / N, varc = sumsq / N - mean * mean;
check('card draws: caught ~ Binomial(6, .5) at 5 days', close(mean, 3, .1) && close(varc, 1.5, .2), 'mean=' + mean.toFixed(2) + ' var=' + varc.toFixed(2));
var sum8 = 0; for (var s4 = 1; s4 <= N; s4++) { sum8 += M.playSeason(M.newGame(s4), 7).entry.caught; }
check('card draws: 7 days catches about 7 in 10 runaways', close(sum8 / N / 6, .7, .03), 'rate=' + (sum8 / N / 6).toFixed(3));
check('the same seed replays the same game', JSON.stringify(M.playSeason(M.newGame(42), 5).entry.builders.map(function (b) { return b.card; })) === JSON.stringify(M.playSeason(M.newGame(42), 5).entry.builders.map(function (b) { return b.card; })));

// 8. The best possible, by search, and that it never touches the middle; that order does not matter.
var best = M.bestPossible();
var middle = best.path.filter(function (d) { return M.regime(d) === 'medium'; }).length;
check('best path found by search', best.houses === 45 && middle === 0, 'houses=' + best.houses + ' path=' + best.path.join(','));
function playPath(path, seed) { var st = M.newGame(seed); for (var i = 0; i < path.length; i++) st = M.playSeason(st, path[i]).state; return st; }
var perms = [[0, 0, 0, 8, 8, 8], [8, 0, 8, 0, 8, 0], [0, 8, 0, 8, 0, 8], [8, 0, 0, 8, 0, 8]];
var permOk = perms.every(function (p) { return playPath(p, 3).houses === best.houses; });
check('every order of three full courts and three shut seasons the purse allows reaches the best', permOk);
check('the dark road (never open the court) reaches ' + M.darkRoad().houses + ' with ten honest builders', M.darkRoad().houses === 39 && M.darkRoad().honestEnd === 10);

// 9. Ways of playing (the memo's table), 300 seeds each; the ordering the paper predicts must hold.
var policies = {
  dark: function () { return 0; },
  spendAll: function (t, h, p) { return Math.min(10, p); },
  spendIncome: function (t, h, p) { return Math.min(p, C.INCOME); },
  bitMore7: function (t, h, p) { return p >= 7 ? 7 : 0; },
  full8or0: function (t, h, p) { return p >= 8 ? 8 : 0; },
  full10or0: function (t, h, p) { return p >= 10 ? 10 : 0; },
  full8elseRest: function (t, h, p) { return p >= 8 ? 8 : Math.min(10, p); }
};
function runPolicy(pol, seeds) {
  var tot = 0, hEnd = 0, mn = Infinity, mx = -Infinity;
  for (var s = 1; s <= seeds; s++) {
    var st = M.newGame(s);
    while (!M.isOver(st)) st = M.playSeason(st, pol(st.season, M.honestCount(st), st.purse)).state;
    tot += st.houses; hEnd += M.honestCount(st); mn = Math.min(mn, st.houses); mx = Math.max(mx, st.houses);
  }
  return { mean: tot / seeds, min: mn, max: mx, honestEnd: hEnd / seeds };
}
var R = {};
for (var name in policies) { R[name] = runPolicy(policies[name], 300); out('  ' + name.padEnd(14) + ' houses ' + R[name].mean.toFixed(1).padStart(5) + '  (' + R[name].min + '–' + R[name].max + ')  honest at end ' + R[name].honestEnd.toFixed(1)); }
check('full-or-nothing is best; dark beats every middle road; spending what you have loses for the paper\'s reason',
  R.full8or0.mean === 45 && R.dark.mean > R.bitMore7.mean && R.bitMore7.mean > R.spendAll.mean && R.spendAll.mean > R.spendIncome.mean && R.full8elseRest.mean < R.dark.mean);

// 10. Result 2 in the game: short run full court best; medium term the dark road overtakes the half-court; long run the difference between dark and full narrows.
var darkSeasons = [], midSeasons = [];
var hD = C.H0, hM = C.H0;
for (var t = 0; t < C.SEASONS; t++) { darkSeasons.push(M.expectedHouses(0, hD)); hD = Math.min(10, hD + M.expectedSwitch(0, hD)); midSeasons.push(M.expectedHouses(5, hM)); hM = Math.max(0, hM + M.expectedSwitch(5, hM)); }
check('Result 2: season 1 full court (10) > dark (' + darkSeasons[0] + '); by season 3 dark (' + darkSeasons[2] + ') > half-court (' + midSeasons[2] + '); by season 6 dark (' + darkSeasons[5] + ') is within one house of a full court',
  darkSeasons[0] < 10 && darkSeasons[2] > midSeasons[2] && 10 - darkSeasons[5] <= 1);

// 11. Robustness of the central discovery to the designer's choices (section 8 of the skill): alternative switching rules and alternative income.
function simulate(rule, cfgOverride, pol, seeds) {
  var saved = {}; for (var k in cfgOverride) { saved[k] = C[k]; C[k] = cfgOverride[k]; }
  var tot = 0;
  for (var s = 1; s <= seeds; s++) {
    var h = C.H0, purse = C.PURSE0, houses = 0, rand = M.makeRng(s);
    for (var t = 0; t < C.SEASONS; t++) {
      var d = Math.min(pol(t, h, purse), purse); purse -= d;
      var reg = M.regime(d), k = C.N_BUILDERS - h, caught = 0;
      if (reg === 'high') houses += C.N_BUILDERS; else houses += h;
      var kAvg = null;
      if (reg === 'medium') { for (var i = 0; i < k; i++) if (rand() < d / 10) caught++; kAvg = k ? (caught * 7 + (k - caught) * 20) / k : null; }
      else if (reg === 'low') kAvg = k ? 0 : null; else kAvg = k ? 10 : null;
      if (h && k && kAvg !== null) h = rule(h, k, kAvg, 10, rand);
      purse += C.INCOME;
    }
    tot += houses;
  }
  for (var k2 in saved) C[k2] = saved[k2];
  return tot / seeds;
}
var rules = {
  oneSwitch: function (h, k, kAvg, hAvg) { return kAvg > hAvg ? h - 1 : (kAvg < hAvg ? h + 1 : h); },
  proportional: function (h, k, kAvg, hAvg) { var n = Math.round(Math.abs(kAvg - hAvg) / 5); return Math.max(0, Math.min(10, kAvg > hAvg ? h - n : h + n)); },
  stochastic: function (h, k, kAvg, hAvg, rand) { // each builder on the poorer side switches with prob .3 (Appendix B flavour)
    var n = 0, m = kAvg > hAvg ? h : k; for (var i = 0; i < m; i++) if (rand() < .3) n++; return Math.max(0, Math.min(10, kAvg > hAvg ? h - n : h + n));
  }
};
var robustOk = true;
for (var rn in rules) {
  var v = {}; for (var pn in policies) v[pn] = simulate(rules[rn], {}, policies[pn], 200);
  out('  rule ' + rn.padEnd(13) + ' dark ' + v.dark.toFixed(1) + '  spendIncome ' + v.spendIncome.toFixed(1) + '  bitMore7 ' + v.bitMore7.toFixed(1) + '  full8or0 ' + v.full8or0.toFixed(1) + '  full8elseRest ' + v.full8elseRest.toFixed(1));
  if (!(v.full8or0 >= v.dark && v.dark > v.spendIncome && v.full8or0 > v.full8elseRest)) robustOk = false;
}
for (var inc = 2; inc <= 6; inc++) {
  var w = {}; for (var pn2 in policies) w[pn2] = simulate(rules.oneSwitch, { INCOME: inc }, policies[pn2], 200);
  out('  income ' + inc + '        dark ' + w.dark.toFixed(1) + '  spendIncome ' + w.spendIncome.toFixed(1) + '  bitMore7 ' + w.bitMore7.toFixed(1) + '  full8or0 ' + w.full8or0.toFixed(1) + '  full8elseRest ' + w.full8elseRest.toFixed(1));
  if (!(w.full8or0 >= w.dark && w.dark >= w.spendIncome)) robustOk = false; // at income 2 the spender buys two days, still a shut court: a tie
}
check('the discovery survives other switching rules and other incomes: the middle loses to the dark road, full-or-nothing wins', robustOk);

// 12. The clock, reported, not checked: the lab saw 33 of 69 second movers switch breach -> perform in six low-p rounds (Table 7);
//     the game's dark road turns all six knaves honest in six seasons.
out('NOTE clock: lab switchers ' + C.LAB_SWITCHERS.breachToPerform + '/' + C.LAB_SWITCHERS.n + ' in six rounds; game dark road 6/6 in six seasons (our compression, CONFIG.SWITCH_PER_SEASON)');
out('NOTE Table 5 performance rate, rounds 4-9, low p: ' + C.LAB_PERFORMANCE_ROUNDS_4_9.join(' ') + ' (shown on the end screen)');

out(fails ? 'RESULT: ' + fails + ' check(s) failed' : 'RESULT: all checks passed');
process.exit(fails ? 1 : 0);
