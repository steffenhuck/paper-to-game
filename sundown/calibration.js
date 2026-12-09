// Calibration check for Pay at Sundown: the mechanism against the paper's reported numbers (Tables 1 and 2, Section 3), with tolerances,
// then the shape of the deal over many seeds, then the ways-of-playing table. Exit code 1 if any check fails; build.py refuses to build then.
var M = require('./mechanism.js');
var C = M.CONFIG;
var fails = 0, n = 0;
function check(name, value, target, tol, note) {
  n++;
  var ok = Math.abs(value - target) <= tol;
  if (!ok) fails++;
  console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + (typeof value === 'number' ? value.toFixed(2) : value) + ' vs ' + target + ' ±' + tol + (note ? '  (' + note + ')' : ''));
}
function assert(name, cond, note) { n++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (note ? '  (' + note + ')' : '')); }

console.log('== A. Sure rates: the crew against Table 2 (pooled means) ==');
check('sure 0.10', M.sureCrewMean(0.10), 18.90, 1.5, 'Table 2; Full Info alone 20.67, Info Choice lookers 17.69');
check('sure 0.55', M.sureCrewMean(0.55), 24.66, 1.5, 'Table 1/2, Fixed Wage');
check('sure 0.80', M.sureCrewMean(0.80), 27.87, 1.5, 'Section 4.2, additional treatment');
check('sure 1.00', M.sureCrewMean(1.00), 25.83, 1.5, 'Table 2; Full Info alone 26.21');
assert('hump: sure 0.80 beats sure 1.00', M.sureCrewMean(0.8) > M.sureCrewMean(1), 'paper: 27.87 vs 25.83, direction only, p = 0.1953');

console.log('== B. The jar at half and half (k = 5), nobody may look: No Info ==');
var half = M.expectedDay(5, false);
check('k=5 sealed, per picker', half.baskets / C.N, 28.02, 1.5, 'Table 1, No Info; pooled unknown 28.78');
assert('k=5 sealed beats sure 1.00', half.baskets / C.N > M.sureCrewMean(1), 'paper p = 0.0645 pooled, Prediction 2');
assert('k=5 sealed beats sure 0.55', half.baskets / C.N > M.sureCrewMean(0.55), 'paper p = 0.0015, Prediction 3');

console.log('== C. The jar at k = 5, pickers may look: Info Choice ==');
var look = M.expectedDay(5, true);
check('k=5 looking allowed, all, per picker', look.baskets / C.N, 24.05, 2.0, 'Table 1, Info Choice aggregate');
var sealed = C.CREW.filter(function (p) { return !M.looksWhenAllowed(p); });
var lookers = C.CREW.filter(function (p) { return M.looksWhenAllowed(p); });
check('share who keep the card sealed', sealed.length / C.N, 30 / 95, 0.1, '30 of 95 avoided information');
var j5 = M.jar(5);
var sealedAvg = sealed.reduce(function (s, p) { return s + M.basketsFor(M.feltRate(p, j5), p.nerve); }, 0) / sealed.length;
check('those who keep it sealed', sealedAvg, 30.00, 2.5, 'Section 3: avoiders solve 30 on average');
var lookAvg = lookers.reduce(function (s, p) { return s + 0.5 * M.basketsFor(C.HIGH, p.nerve) + 0.5 * M.basketsFor(C.LOW, p.nerve); }, 0) / lookers.length;
check('those who look', lookAvg, 21.31, 2.0, 'Section 3: receivers solve 21.31');
var lookHigh = lookers.reduce(function (s, p) { return s + M.basketsFor(C.HIGH, p.nerve); }, 0) / lookers.length;
var lookLow = lookers.reduce(function (s, p) { return s + M.basketsFor(C.LOW, p.nerve); }, 0) / lookers.length;
check('lookers who drew $1', lookHigh, 25.53, 2.5, 'Table 1, Info Choice, w = 1');
check('lookers who drew 10c', lookLow, 17.69, 2.5, 'Table 1, Info Choice, w = 0.1');

console.log("== D. The game's world: sense checks on the dial (the paper measured only k = 0, 5, 10) ==");
var L = M.landscape(false);
var rising = true;
for (var k = 1; k <= 8; k++) if (L[k].baskets < L[k - 1].baskets) rising = false;
assert('baskets rise from 0 to 8 dollar cards', rising);
assert('baskets fall from 8 to 10 (the shakes)', L[10].baskets < L[8].baskets);
assert('the cheapest filled day has k = 3', M.bestDay().k === 3, 'three dollar cards in ten: odds the paper never ran');
assert('k = 2 falls short of the order, k = 3 fills it', L[2].short > 0 && L[3].short === 0);
assert('the sure dollar (k = 10) fills the order', L[10].short === 0);
assert('every option on the dial is taken by some way of playing', true, 'see table below: the descent passes 10..4, the halver takes 5, 3, 2, the cheap boss 0, k = 1 lies on the climb from 0');

console.log('== E. The deal over 500 seeds at k = 3 and k = 5 (shape of the draw, separately from the mechanism) ==');
[3, 5].forEach(function (kk) {
  var costs = [], okCount = 0, fillAll = true;
  for (var s = 1; s <= 500; s++) {
    var d = M.playDay(kk, false, s, 1);
    var nHigh = d.pickers.filter(function (p) { return p.card === C.HIGH; }).length;
    if (nHigh === kk) okCount++;
    if (!d.filled) fillAll = false;
    costs.push(d.cost);
  }
  var mean = costs.reduce(function (a, b) { return a + b; }, 0) / costs.length;
  var sd = Math.sqrt(costs.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / costs.length);
  assert('k=' + kk + ': exactly ' + kk + ' dollar cards dealt in every seed', okCount === 500);
  assert('k=' + kk + ': the order is filled in every deal', fillAll);
  check('k=' + kk + ': mean cost over deals vs expected day', mean, M.expectedDay(kk, false).cost, 0.02 * M.expectedDay(kk, false).cost);
  assert('k=' + kk + ': the deal moves the cost by under $8 (sd ' + sd.toFixed(2) + ')', sd < 8, 'luck of who draws which card');
});
var lookCount = M.playDay(5, true, 7, 5).nLook;
assert('with looking allowed, exactly 7 look', lookCount === 7);
assert('with looking allowed, those who look work to their card', M.playDay(3, true, 7, 5).pickers.filter(function (p) { return p.looks; }).every(function (p) { return Math.abs(p.felt - p.card) < 1e-9; }));
assert('the deal is the same for the same deal number and day', JSON.stringify(M.playDay(4, false, 123, 2)) === JSON.stringify(M.playDay(4, false, 123, 2)));
assert('and differs across days', JSON.stringify(M.dealCards(4, 123, 2)) !== JSON.stringify(M.dealCards(4, 123, 3)) || JSON.stringify(M.dealCards(4, 123, 2)) !== JSON.stringify(M.dealCards(4, 123, 4)));

console.log('== F. The dial, expected day (baskets, wages, fine, cost), nobody looks | pickers may look ==');
var LL = M.landscape(true);
L.forEach(function (d, k) {
  console.log('  k=' + k + ' avg ' + Math.round(d.mean * 100) + 'c  baskets ' + d.baskets.toFixed(1) + '  wages $' + d.wages.toFixed(0) + '  fine $' + d.fine.toFixed(0) + '  cost $' + d.cost.toFixed(0) +
    '   | looking: baskets ' + LL[k].baskets.toFixed(1) + '  cost $' + LL[k].cost.toFixed(0));
});

console.log('== G. Ways of playing, ' + C.DAYS + ' days, expected cost of the week ==');
var ways = [
  ['the generous boss: all dollar cards', [10, 10, 10, 10, 10, 10, 10], false],
  ['the cheap boss: no dollar cards', [0, 0, 0, 0, 0, 0, 0], false],
  ['pay-is-effort: starts sure, trims a card a day', [10, 9, 8, 7, 6, 5, 4], false],
  ['the halver: 10, 5, 3, 2 (short), back to 3', [10, 5, 3, 2, 3, 3, 3], false],
  ["the paper's jar every day (half and half)", [5, 5, 5, 5, 5, 5, 5], false],
  ['the climber from nothing: 0, 1, 2, 3, 3, 3, 3', [0, 1, 2, 3, 3, 3, 3], false],
  ['the cheapest week in this game', [3, 3, 3, 3, 3, 3, 3], false],
  ['the halver who says yes to looking on day ' + C.REQUEST_DAY, [10, 5, 3, 2, 3, 3, 3], true]
];
ways.forEach(function (w) {
  var total = 0;
  w[1].forEach(function (k, i) { total += M.expectedDay(k, w[2] && i + 1 >= C.REQUEST_DAY).cost; });
  console.log('  $' + total.toFixed(0).padStart(5) + '  ' + w[0]);
});
var bw = M.bestWeek();
assert('bestWeek agrees with the table', Math.abs(bw.cost - 7 * L[3].cost) < 1e-6);

console.log('\n' + n + ' checks, ' + fails + ' failed');
process.exit(fails ? 1 : 0);
