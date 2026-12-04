// Play it in numbers: the obvious ways of hunting, run against the mechanism with no screen.
var M = require('./mechanism.js'), C = M.CONFIG;
function f(x, d) { return x.toFixed(d || 0); }
console.log('worth of opening on a street, thousand euros: ' + [5,6,7,8,9,10].map(function (s) { return s + ':' + f(M.evOpen(s), 1); }).join('  '));
console.log('value of a year with k sites to come: ' + [1,2,3,4,5,6].map(function (k) { return k + ':' + f(M.contValue(k), 1); }).join('  '));
console.log('best threshold with k sites still to come after this one: ' + [0,1,2,3,4].map(function (k) { return k + ':' + M.bestThreshold(k); }).join('  '));
['cooks','star','club'].forEach(function (src) { var g = M.printed(M.guide(src, 'street')); console.log('guide ' + src + ': ' + g.slice(1).map(function (e) { return e.v + ':' + (e.has ? f(e.rate, 2) : '--'); }).join(' ') + '  naive: ' + M.naiveThreshold(g) + '+'); });
var ways = [['Naive: first site whose bar is above the line', [7,5,9]], ['Loose naive', [6,5,9]], ['Right: 9 or 10, else nothing', [9,9,9]],
  ['Burned: fooled, then 10 only', [7,10,10]], ['Discounter', [7,8,9]], ['10 only', [10,10,10]], ['Always opens the first site', [1,1,1]], ['Thinker', [7,9,9]], ['Never opens', [11,11,11]]]; // one threshold per guide
ways.forEach(function (w) {
  var seeds = 4000, sum = 0, sq = 0, pos = 0, neg = 0, opened = 0, bust = 0, exp = w[1].reduce(function (s, t) { return s + C.YEARS_PER_GUIDE * M.ruleValue(t, C.SITES_PER_YEAR); }, 0);
  for (var seed = 1; seed <= seeds; seed++) {
    var g = M.newGame(seed);
    for (var i = 0; i < C.YEARS && M.canOpen(g); i++) { var y = M.startYear(g); while (!y.done) { if (y.sites[y.at] >= w[1][Math.floor(i / C.YEARS_PER_GUIDE)]) M.openSite(g); else M.passSite(g); } if (y.opened) opened++; }
    if (!M.canOpen(g)) bust++;
    var net = g.savings - C.SAVINGS_EUR; sum += net; sq += net * net; if (net > 0) pos++; if (net < 0) neg++;
  }
  var mean = sum / seeds, sd = Math.sqrt(sq / seeds - mean * mean);
  console.log((w[0] + ' ' + w[1].join('/')).padEnd(52) + ' expected ' + f(exp).padStart(5) + '  drawn ' + f(mean).padStart(5) + ' ± ' + f(sd).padStart(4) + '  ahead ' + f(100 * pos / seeds) + '%  behind ' + f(100 * neg / seeds) + '%  opened ' + f(opened / seeds, 1) + '  out of money ' + f(100 * bust / seeds) + '%');
});
