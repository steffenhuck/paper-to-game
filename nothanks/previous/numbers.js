// Play it in numbers: the obvious ways of painting the sign, run against mechanism.js with no screen.
// node numbers.js → the first-season table at every sign (the paper's points among them) and the table of whole plans.
var M = require('./mechanism.js'); var C = M.CONFIG;
var SEEDS = parseInt(process.argv[2] || '400', 10);

function firstSeason(s1, box) {
  var giv = 0, gift = 0, tick = 0, rather = 0, gifts = [], leave = 0, van = 0;
  for (var s = 0; s < SEEDS; s++) {
    var g = M.newGame(1000 + s); var r = M.playSeason(g, s1, box);
    giv += r.nGivers; gift += r.gifts; tick += r.nTick; rather += r.nRather; leave += r.newHatch + r.newVan; van += r.newVan;
    r.people.forEach(function (p) { if (p.gift) gifts.push(p.gift); });
  }
  gifts.sort(function (a, b) { return a - b; });
  var n = SEEDS * C.N;
  return { resp: giv / n, perHead: gift / n, avgGift: giv ? gift / giv : 0, median: gifts.length ? gifts[Math.floor(gifts.length / 2)] : 0, tick: tick / n, rather: rather / n, leave: leave / SEEDS, van: van / SEEDS, jar: gift / SEEDS };
}
console.log('seeds', SEEDS, '| regulars', C.N, '| card £' + C.CARD, '| target £' + C.TARGET);
console.log('\nFIRST SEASON, fresh regulars (per head: response, £ per regular, average gift, median gift; per season: jar, box-tickers, leave the screen next season, of whom to the van)');
console.log('sign      box   resp   £/head  avgGift median  jar   tick  leave  van');
C.SIGNS.forEach(function (s1) { [false, true].forEach(function (box) {
  var r = firstSeason(s1, box);
  console.log(('£' + s1 + ' ' + M.rungs(s1).join('/')).padEnd(16) + (box ? 'box ' : 'no  ') + (100 * r.resp).toFixed(1).padStart(5) + '% ' + r.perHead.toFixed(2).padStart(6) + ' ' + r.avgGift.toFixed(1).padStart(7) + ' ' + String(r.median).padStart(5) + ' ' + r.jar.toFixed(0).padStart(5) + ' ' + (r.tick * C.N).toFixed(1).padStart(5) + ' ' + r.leave.toFixed(2).padStart(5) + ' ' + r.van.toFixed(2).padStart(5));
}); });
var t1 = firstSeason(C.SIGN_T1, false), t2 = firstSeason(C.SIGN_T2, false), t3 = firstSeason(C.SIGN_T2, true);
console.log('\nTHE PAPER\'S POINTS (ratios the game should carry; Table A1: response 0.8% / 0.3% / 1.3%, return 21c / 9c / 57c, gift 25 / 27 / 45, median 20 in all three)');
console.log('  response T1/T2 = ' + (t1.resp / t2.resp).toFixed(2) + ' (paper 2.7)   T3/T2 = ' + (t3.resp / t2.resp).toFixed(2) + ' (paper 4.3)');
console.log('  return   T1/T2 = ' + (t1.perHead / t2.perHead).toFixed(2) + ' (paper 2.3)   T3/T2 = ' + (t3.perHead / t2.perHead).toFixed(2) + ' (paper 6.3)');
console.log('  gift     T1/T2 = ' + (t1.avgGift / t2.avgGift).toFixed(2) + ' (paper 0.92)  T3/T2 = ' + (t3.avgGift / t2.avgGift).toFixed(2) + ' (paper 1.66)  medians ' + t1.median + ' / ' + t2.median + ' / ' + t3.median + ' (paper 20/20/20)');
console.log('  T3: of the box-tickers, ' + (100 * C.LAMBDA).toFixed(0) + '% leave the screen; ' + (100 * C.NU).toFixed(0) + '% of those to the van');

function plan(spec) { return spec.map(function (x) { return { s1: Math.abs(x), box: x < 0 }; }); }
var ways = {
  'plain £10, box never (the paper\'s T1)':        [10, 10, 10, 10, 10],
  'plain £5, box never':                         [5, 5, 5, 5, 5],
  'plain £2, box never':                         [2, 2, 2, 2, 2],
  'plain £20, box never (the paper\'s T2)':      [20, 20, 20, 20, 20],
  'greedy: plain £50, box never':                [50, 50, 50, 50, 50],
  'box every season at £10':                     [-10, -10, -10, -10, -10],
  'box every season at £20 (the paper\'s T3)':   [-20, -20, -20, -20, -20],
  'box every season at £5':                      [-5, -5, -5, -5, -5],
  'box every season at £50':                     [-50, -50, -50, -50, -50],
  'box first season only, then plain £10':       [-10, 10, 10, 10, 10],
  'box last season only, plain £10 before':      [10, 10, 10, 10, -10],
  'box last two, plain £10 before':              [10, 10, 10, -10, -10],
  'box last two at £20, plain £10 before':       [10, 10, 10, -20, -20],
  'box seasons 1 and 5':                         [-10, 10, 10, 10, -10],
  'plain £5 then box £10 last three':            [5, 5, -10, -10, -10],
  'plain £5 then box £20 last three':            [5, 5, -20, -20, -20],
  'box last three at £10, plain £10 before':     [10, 10, -10, -10, -10],
  'box last three at £20, plain £10 before':     [10, 10, -20, -20, -20],
  'box last two at £50, plain £10 before':       [10, 10, 10, -50, -50],
  'plain £5 then box £10 last two':              [5, 5, 5, -10, -10],
  'raise the sign each year (the paper\'s own move)': [5, 10, 20, 50, 50],
};
var FAIR = []; for (var fs = 1; FAIR.length < SEEDS; fs++) if (M.isFair(fs)) FAIR.push(fs);
console.log('\nWHOLE PLANS (' + C.SEASONS + ' seasons and the year after) on ' + SEEDS + ' fair villages (the sign alone cannot pay for the tour; the box for the last three seasons can): jar, tour reached, hut over the six years, total money, regulars at the end at screen/hatch/van');
console.log('plan'.padEnd(52) + '  jar   tour%   hut6   total  scr/hat/van');
var rows = [];
Object.keys(ways).forEach(function (name) {
  var p = plan(ways[name]); var jar = 0, tour = 0, hut = 0, tot = 0, sc = 0, ha = 0, va = 0;
  for (var s = 0; s < SEEDS; s++) { var L = M.runPlan(FAIR[s], p).ledger; jar += L.jar; tour += L.tour ? 1 : 0; hut += L.hut + L.after; tot += L.total; sc += L.atScreen; ha += L.atHatch; va += L.atVan; }
  console.log(name.padEnd(52) + (jar / SEEDS).toFixed(0).padStart(5) + (100 * tour / SEEDS).toFixed(0).padStart(6) + '% ' + (hut / SEEDS).toFixed(0).padStart(6) + (tot / SEEDS).toFixed(0).padStart(7) + '   ' + (sc / SEEDS).toFixed(1) + '/' + (ha / SEEDS).toFixed(1) + '/' + (va / SEEDS).toFixed(1));
});
var raw = 0; for (var q = 1; q <= 1000; q++) if (M.isFair(q)) raw++; console.log('\nfair villages among seeds 1 to 1000: ' + raw + ' (the rest are stepped past by fairSeed)');
console.log('\nBEST PLANS by search on a few fair villages (one sign while the box is off, then the box for the last k seasons at one sign):');
for (var s = 0; s < 6; s++) {
  var b = M.bestPlans(FAIR[s]);
  console.log('  seed ' + FAIR[s] + ': most money that still sends the girls: ' + (b.tour ? M.planWords(b.tour.plan) + ' → jar £' + b.tour.ledger.jar + ', total £' + b.tour.ledger.total : 'none') + ' | most money regardless: ' + M.planWords(b.any.plan) + ' → jar £' + b.any.ledger.jar + ', total £' + b.any.ledger.total + (b.any.ledger.tour ? ' (tour)' : ' (no tour)'));
}
