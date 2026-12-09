// Calibration check for mechanism.js against Barron, Huck & Jehiel (2024). Exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js'); var C = M.CONFIG; var fails = 0, n = 0;
function check(name, ok, detail) { n++; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (detail ? '   [' + detail + ']' : '')); }
function near(a, b, tol) { return Math.abs(a - b) <= tol; }
console.log('CALIBRATION: The Ones That Opened vs Barron, Huck & Jehiel (2024), AEJ: Micro 16(3)\n');

console.log('-- the data-generating process (Sec. II, III.A) --');
for (var s = 1; s <= 10; s++) check('Pr(success | s=' + s + ') = (s^2 - s)/200 (Sec. II.B)', near(M.pSuccess(s), (s * s - s) / 200, 1e-12), M.pSuccess(s).toFixed(3));
check('a project succeeds iff the three dice sum to 22 or more', M.success(10, 10, 2) && !M.success(10, 10, 1) && M.success(7, 7, 8), '');

console.log('\n-- the Bayesian benchmark (eq. 1, Table 1) --');
check('Bayesian threshold s^Bayes = 9 at c=1, x=3.40', M.bayesThreshold() === 9, M.bayesThreshold());
check('Bayesian propensity to invest = 0.2', near(M.propensity(9), 0.2, 1e-12), M.propensity(9));

console.log('\n-- naive-extrapolation equilibria (Sec. II.C, Table 1, online Appendix A) --');
check('Scenario 1 (Selected): threshold 6 is the fixed point', M.fixedPoints(1).indexOf(6) >= 0 && M.fixedPoints(1).filter(function (t) { return t <= 10; }).length === 1, M.fixedPoints(1).join(','));
check('Scenario 1 propensity 0.5', near(M.propensity(6), 0.5, 1e-12), '');
check('Scenario 2 (Correlated): threshold 9 is a fixed point (honest data wherever covered)', M.fixedPoints(2).indexOf(9) >= 0, M.fixedPoints(2).join(','));
check('Scenario 2 propensity 0.2', near(M.propensity(9), 0.2, 1e-12), '');
check('Scenario 4 (Control): threshold 9, the only fixed point', M.fixedPoints(4).length === 1 && M.fixedPoints(4)[0] === 9, M.fixedPoints(4).join(','));
check('Scenario 3 (Externality): no pure fixed point; best response to 6 is 5 and to 5 is 6', M.fixedPoints(3).length === 0 && M.bestResponse(3, 6) === 5 && M.bestResponse(3, 5) === 6, 'BR(6)=' + M.bestResponse(3, 6) + ' BR(5)=' + M.bestResponse(3, 5));
var mu = M.mixedIndifference(5);
check('Scenario 3 mixing weight mu = 0.8 on threshold 5 (Table 1)', near(mu, 0.8, 1e-9), mu.toFixed(4));
check('Scenario 3 propensity 0.58 = 0.8 x 0.6 + 0.2 x 0.5', near(mu * M.propensity(5) + (1 - mu) * M.propensity(6), 0.58, 1e-9), '');
check('Ranking of naive propensities: Correlated = Control < Selected < Externality (Sec. III.B)', M.propensity(9) === M.propensity(9) && M.propensity(9) < M.propensity(6) && M.propensity(6) < 0.58, '');

console.log('\n-- the game\'s guides, built from those rules --');
var g1 = M.printed(M.guide('cooks', 'street')), g2 = M.printed(M.guide('star', 'street')), g3 = M.printed(M.guide('club', 'street'));
check('year one (cooks at 6): naive plan is 6 and up, the Selected threshold', M.naiveThreshold(g1) === 6, M.naiveThreshold(g1));
check('year one guide rate at street 6 is 0.30, at 10 is 0.70 (eq. 2 at q from threshold 6)', near(g1[6].rate, 0.30, 1e-9) && near(g1[10].rate, 0.70, 1e-9), g1[6].rate.toFixed(2) + ', ' + g1[10].rate.toFixed(2));
check('year one guide overstates the truth at every street 2..10', [2,3,4,5,6,7,8,9,10].every(function (v) { return g1[v].rate > M.pSuccess(v); }), '');
check('year two (cooks + star): naive plan is 5 and up, the Externality threshold', M.naiveThreshold(g2) === 5, M.naiveThreshold(g2));
check('year two guide is rosier than year one at every street 2..10 (Fig. 17 in the online appendix, as described in Sec. III.B)', [2,3,4,5,6,7,8,9,10].every(function (v) { return g2[v].rate > g1[v].rate; }), '');
check('year three (club, same lens): rates equal the truth wherever covered', [5,6,7,8,9,10].every(function (v) { return near(g3[v].rate, M.pSuccess(v), 1e-12); }) && !g3[4].has, '');
check('year three naive plan is 9 and up, the Correlated threshold', M.naiveThreshold(g3) === 9, M.naiveThreshold(g3));
console.log('\n-- the hunt (our construction; checked for sense and shape) --');
check('worth of opening is positive on 9 and 10 only (eq. 1)', [1,2,3,4,5,6,7,8].every(function (s) { return M.evOpen(s) < 0; }) && M.evOpen(9) > 0 && M.evOpen(10) > 0, M.evOpen(8).toFixed(1) + ' / ' + M.evOpen(9).toFixed(1));
check('opening later pays less, and at every site of the year a 9 still pays and an 8 does not', [0,1,2,3,4].every(function (k) { return M.payEur(k) === 340 - 10 * k && M.evOpen(9, k) > 0 && M.evOpen(8, k) < 0; }), M.evOpen(9, 4).toFixed(1) + ' / ' + M.evOpen(8, 0).toFixed(1));
var ks = []; for (var k = 0; k < C.SITES_PER_YEAR; k++) ks.push(M.bestThreshold(k));
check('with ' + C.SITES_PER_YEAR + ' sites a year the best rule is "9 or 10, else nothing" at every site (optimal stopping)', ks.every(function (t) { return t === 9; }), ks.join(','));
check('one site in five is a 9 or a 10, as with a fair die', near(M.siteProb(9) + M.siteProb(10), 0.2, 1e-12), '');
check('the right rule beats every other threshold rule over a year', [1,2,3,4,5,6,7,8,10,11].every(function (t) { return M.ruleValue(9, C.SITES_PER_YEAR) > M.ruleValue(t, C.SITES_PER_YEAR); }), M.ruleValue(9, C.SITES_PER_YEAR).toFixed(1));
var P = M.worldPath(), blk = function (b) { return P.slice(b * C.YEARS_PER_GUIDE, (b + 1) * C.YEARS_PER_GUIDE).map(function (p) { return p.tC + '/' + p.tS; }).join(' '); };
check('the world, played forward: with the others\' record every kind settles at 6 (Table 1, Selected)', P[2].tC === 6 && P[2].tS === 6, blk(0));
check('with the star in the record the kinds move between 5 and 6 (Table 1, Externality: a 5/6 mix)', P.slice(3, 6).every(function (p) { return p.tC === 5 || p.tC === 6; }) && P.slice(4, 6).some(function (p) { return p.tC === 5; }), blk(1));
check('with their own kind\'s record they climb back to 9 (Table 1, Correlated)', P[8].tS === 9 && P[8].tC === 9, blk(2));
var sym = M.table(0, [[1, 6], [2, 6]], false), one = M.guide('cooks', 'street');
check('the record of chefs and sommeliers together equals the record of one of them (symmetry), 0.20 to 0.70 on streets 5 to 10', [5,6,7,8,9,10].every(function (v) { return near(sym[v].rate, one[v].rate, 1e-12); }), sym[5].rate.toFixed(2) + '..' + sym[10].rate.toFixed(2));
var own = M.table(0, [[0, 5]], false);
check('the record of one\'s own kind is the truth wherever it has entries', [5,6,7,8,9,10].every(function (v) { return near(own[v].rate, M.pSuccess(v), 1e-12); }) && !own[4].has, '');
var pg = M.yearGuide(0, 7); check('a printed guide lists ' + C.GUIDE_N + ' restaurants per kind of street', pg.slice(1).every(function (e) { return e.n === C.GUIDE_N && e.lasted + e.closed === e.n; }), '');
// the mirror: a reader who takes each printed edition at face value drags the chefs and sommeliers down to about 6; a careful one keeps them high
function mirrorRun(seed, rule) { var g = M.newGame(seed); for (var i = 0; i < C.YEARS; i++) { var y = M.startYear(g); while (!y.done) { if (rule(y, y.sites[y.at])) M.openSite(g); else M.passSite(g); } } M.startYear(g); return g.lines; }
var endN = 0, endR = 0, firstOk = true, MS = 2000;
for (var ms = 1; ms <= MS; ms++) { var ln = mirrorRun(ms, function (y, s) { return y.guide[s].rate > M.lineAt(y.at); }), lr = mirrorRun(ms, function (y, s) { return s >= 9; }); endN += (ln[7] + ln[8] + ln[9]) / 3; endR += (lr[7] + lr[8] + lr[9]) / 3; if (ln[0] !== C.MIRROR_START) firstOk = false; }
check('the mirror: the first edition is written at ' + C.MIRROR_START + '; facing a face-value reader the writers end near 6 (Table 1, Selected)', firstOk && endN / MS > 5.2 && endN / MS < 6.8, (endN / MS).toFixed(2));
check('the mirror: facing a reader who opens only on 9 or 10 the writers stay at 8 or above on average', endR / MS >= 8, (endR / MS).toFixed(2));
var seeds = 20000, cnt = {}, lastN = {}, drawnNet = 0, moneyOk = true, cap = true;
for (var seed = 1; seed <= seeds; seed++) {
  var g = M.newGame(seed);
  for (var i = 0; i < C.YEARS && M.canOpen(g); i++) { var y = M.startYear(g); while (!y.done) { if (y.sites[y.at] >= 9) M.openSite(g); else M.passSite(g); }
    y.sites.forEach(function (s) { cnt[s] = (cnt[s] || 0) + 1; });
    if (y.opened) { var o = y.opened; lastN[o.street] = lastN[o.street] || [0, 0]; lastN[o.street][0]++; if (o.lasted) lastN[o.street][1]++; if (o.lasted !== (o.sum >= 22)) moneyOk = false; }
    if (g.savings < 0) cap = false; }
  drawnNet += g.savings - C.SAVINGS_EUR;
}
var tot = 0; for (var kk in cnt) tot += cnt[kk];
check('sites are drawn by the stated weights (5 to 8 at 0.2 each, 9 and 10 at 0.1 each, none below 5)', [5,6,7,8].every(function (s) { return near(cnt[s] / tot, 0.2, 0.01); }) && near(cnt[9] / tot, 0.1, 0.01) && !cnt[4], (cnt[9] / tot).toFixed(3));
check('a restaurant lasts iff its three scores reach 22, and savings never go below zero', moneyOk && cap, '');
check('drawn lasting share on 9 and on 10 is near the truth (0.36, 0.45)', near(lastN[9][1] / lastN[9][0], 0.36, 0.02) && near(lastN[10][1] / lastN[10][0], 0.45, 0.02), (lastN[9][1] / lastN[9][0]).toFixed(3) + ', ' + (lastN[10][1] / lastN[10][0]).toFixed(3));
check('mean drawn net of the right rule is near its expectation (a little under it: a game that runs out of money stops)', near(drawnNet / seeds, M.ruleValue(9, C.SITES_PER_YEAR) * C.YEARS, 25), (drawnNet / seeds).toFixed(1) + ' vs ' + (M.ruleValue(9, C.SITES_PER_YEAR) * C.YEARS).toFixed(1));
var r = M.rng(5), u = 0; for (var i = 0; i < 1000; i++) u += r(); check('rng is uniform-ish (mean of 1000 draws within 0.45..0.55)', u / 1000 > 0.45 && u / 1000 < 0.55, (u / 1000).toFixed(3));

console.log('\n-- the study numbers carried to the verdict (read off Fig. 3) --');
check('Selected > Control and Externality > Selected and Correlated near Control', C.STUDY.selected > C.STUDY.control && C.STUDY.externality > C.STUDY.selected && near(C.STUDY.correlated, C.STUDY.control, 0.03), '');

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
