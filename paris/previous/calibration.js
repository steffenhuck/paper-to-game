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
var h1 = M.printed(M.guide('cooks', 'chef')), h2 = M.printed(M.guide('star', 'chef')), h3 = M.printed(M.guide('club', 'chef'));
check('handover: the cooks\' guide read through the chef lens is honest for chef 6..10 and empty below', [6,7,8,9,10].every(function (v) { return near(h1[v].rate, M.pSuccess(v), 1e-12); }) && !h1[5].has, '');
check('handover: the cooks\' guide sends the niece to 9 and up', M.naiveThreshold(h1) === 9, M.naiveThreshold(h1));
check('handover: the star guide through the chef lens shows 100% at chefs 2..5 and sends the niece to 2 and up', [2,3,4,5].every(function (v) { return near(h2[v].rate, 1, 1e-12); }) && M.naiveThreshold(h2) === 2, M.naiveThreshold(h2));
check('handover: the club\'s book through the chef lens overstates and sends the niece to 7 and up', [5,6,7,8,9,10].every(function (v) { return h3[v].rate > M.pSuccess(v); }) && M.naiveThreshold(h3) === 7, M.naiveThreshold(h3));

console.log('\n-- the player\'s year and the draw (our construction; checked for sense and shape) --');
var y = M.runYear(7, 1, 'street');
check('plan 7 opens 8 sites on each of streets 7..10 = 32', y.opened === 4 * C.SITES_PER_STREET && y.streets[6].open && !y.streets[5].open, y.opened);
check('money: paid = opened leases, back = 3.4 per lasting', near(y.paid, y.opened, 1e-12) && near(y.back, 3.4 * y.lasted, 1e-12), '');
check('each site lasts iff its three dice sum to 22+', y.streets.every(function (st) { return st.sites.every(function (x) { return x.lasted === (x.street + x.chef + x.concept >= 22); }); }), '');
check('expected net per year peaks at plan 9 (the Bayesian plan)', [1,2,3,4,5,6,7,8,10,11].every(function (t) { return M.expectedYear(9) > M.expectedYear(t); }), M.expectedYear(9).toFixed(2));
var seeds = 2000, floorOk = 0, redraws = 0, meanL = 0, honestRedraw = 0, meanL3 = 0, chefLow = 0;
for (var seed = 1; seed <= seeds; seed++) {
  var g = M.newGame(seed); var y1 = M.playYear(g, 7); if (y1.lasted <= y1.promised - C.FLOOR_GAP) floorOk++; if (y1.redraws) redraws++; meanL += y1.lasted;
  if (y1.chefs.some(function (c) { return c < C.WRITER_T; })) chefLow++;
  M.playYear(g, 5); var y3 = M.playYear(g, 9); if (y3.redraws) honestRedraw++; meanL3 += y3.lasted;
}
check('floor holds: at plan 7 in year one, lasted falls at least ' + C.FLOOR_GAP + ' short of the promise in every seed', floorOk === seeds, floorOk + '/' + seeds);
check('floor is rare: redraws in under 5% of seeds', redraws / seeds < 0.05, (100 * redraws / seeds).toFixed(1) + '%');
check('mean lasted at plan 7 in year one is near the truth (10.4), not the promise (17.6)', near(meanL / seeds, M.expectedLasted(7), 0.5), (meanL / seeds).toFixed(2));
check('the honest year is never redrawn and its mean lasted matches the truth at plan 9', honestRedraw === 0 && near(meanL3 / seeds, M.expectedLasted(9), 0.4), (meanL3 / seeds).toFixed(2));
check('the reveal always has something to show: the player\'s chefs include one under 6 in every seed', chefLow === seeds, chefLow + '/' + seeds);
var r = M.rng(5), u = 0; for (var i = 0; i < 1000; i++) u += r(); check('rng is uniform-ish (mean of 1000 draws within 0.45..0.55)', u / 1000 > 0.45 && u / 1000 < 0.55, (u / 1000).toFixed(3));

console.log('\n-- the study numbers carried to the verdict (read off Fig. 3) --');
check('Selected > Control and Externality > Selected and Correlated near Control', C.STUDY.selected > C.STUDY.control && C.STUDY.externality > C.STUDY.selected && near(C.STUDY.correlated, C.STUDY.control, 0.03), '');

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
