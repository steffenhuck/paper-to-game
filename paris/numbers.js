// Play it in numbers: the obvious ways of playing, run against the mechanism with no screen.
var M = require('./mechanism.js'); var C = M.CONFIG; var N = C.SIDES;
function f(x, d) { return (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toFixed(d || 0); }
console.log('line (lease/payback): ' + f(M.line(), 3) + '   Bayes threshold: ' + M.bayesThreshold());
console.log('truth Pr(lasts | street):      ' + [1,2,3,4,5,6,7,8,9,10].map(function (s) { return s + ':' + f(M.pSuccess(s), 2); }).join(' '));
C.SOURCES.forEach(function (src) {
  var g = M.printed(M.guide(src, 'street'));
  console.log('guide "' + src + '" via street lens:  ' + g.slice(1).map(function (e) { return e.v + ':' + (e.has ? f(e.rate, 2) : '--'); }).join(' ') + '   naive plan: ' + M.naiveThreshold(g) + ' and up');
});
C.NIECE_SOURCES.forEach(function (src) {
  var g = M.printed(M.guide(src, 'chef'));
  console.log('guide "' + src + '" via chef lens:    ' + g.slice(1).map(function (e) { return e.v + ':' + (e.has ? f(e.rate, 2) : '--'); }).join(' ') + '   niece opens: ' + M.naiveThreshold(g) + ' and up');
});
console.log('\nexpected net per year (leases) by plan t:  ' + [1,2,3,4,5,6,7,8,9,10,11].map(function (t) { return t + ':' + f(M.expectedYear(t), 1); }).join('  '));

var ways = [
  ['Naive: open wherever the bar is above the line', [7, 5, 9], 'club'],
  ['Loose naive: 6 counts as above the line', [6, 5, 9], 'club'],
  ['Bayesian: 9 and up, ignore every guide', [9, 9, 9], 'cooks'],
  ['Burned: fooled once, then trusts nothing', [7, 10, 10], 'club'],
  ['Discounter: knocks a street or two off each guide', [7, 8, 9], 'cooks'],
  ['Always careful: 10 only', [10, 10, 10], 'cooks'],
  ['Spreader: opens everywhere', [1, 1, 1], 'star'],
  ['Thinker: fooled once, reads the star right, trusts the club, gives the niece the cooks', [7, 9, 9], 'cooks'],
  ['Thinker who gives the niece the star guide', [7, 9, 9], 'star']
];
console.log('\nways of playing (expected net over three years, then drawn net: mean and sd over 400 seeds; niece expected net)');
ways.forEach(function (w) {
  var plan = w[1], exp = plan.reduce(function (s, t) { return s + M.expectedYear(t); }, 0);
  var nets = [], seeds = 400;
  for (var seed = 1; seed <= seeds; seed++) { var g = M.newGame(seed); plan.forEach(function (t) { M.playYear(g, t); }); nets.push(g.years.reduce(function (s, y) { return s + y.net; }, 0)); }
  var mean = nets.reduce(function (s, x) { return s + x; }, 0) / seeds, sd = Math.sqrt(nets.reduce(function (s, x) { return s + (x - mean) * (x - mean); }, 0) / seeds);
  var ng = M.printed(M.guide(w[2], 'chef')), nt = M.naiveThreshold(ng), nexp = M.expectedPlan(M.naivePlan(ng));
  console.log('  ' + w[0].padEnd(88) + ' plan ' + plan.join('/') + '  expected ' + f(exp, 1).padStart(6) + '  drawn ' + f(mean, 1).padStart(6) + ' ± ' + f(sd, 1) + '   niece<-' + w[2] + ': opens ' + nt + '+, expected ' + f(nexp, 1));
});

// the draw's shape: does the naive year-one plan fall visibly short of the guide's promise?
console.log('\nseeds: year one at plan 7 (the naive read of the cooks\' guide): lasted vs promised, and money');
var short = 0, moneyUp = 0, seeds = 1000, gaps = [];
for (var seed = 1; seed <= seeds; seed++) { var g = M.newGame(seed); var y = M.playYear(g, 7); gaps.push(y.promised - y.lasted); if (y.lasted <= y.promised - 3) short++; if (y.net > 0) moneyUp++; }
console.log('  promised ' + f(M.promised(M.yearGuide(0), 7), 1) + ' of ' + (4 * C.SITES_PER_STREET) + '; expected lasted ' + f(M.expectedLasted(7), 1) + '; seeds with lasted at least 3 under the promise: ' + f(100 * short / seeds) + '%; seeds where the year still made money: ' + f(100 * moneyUp / seeds) + '%');
var short5 = 0, loss5 = 0;
for (seed = 1; seed <= seeds; seed++) { g = M.newGame(seed); M.playYear(g, 7); y = M.playYear(g, 5); if (y.lasted <= y.promised - 3) short5++; if (y.net < 0) loss5++; }
console.log('  year two at plan 5 (the naive read with the star in the guide): promised ' + f(M.promised(M.yearGuide(1), 5), 1) + ' of ' + (6 * C.SITES_PER_STREET) + '; short by 3+: ' + f(100 * short5 / seeds) + '%; lost money: ' + f(100 * loss5 / seeds) + '%');
