// Play it in numbers: the obvious ways of playing a season against Marlow, over many seeds.
// Run: node numbers.js  (writes nothing; numbers-result.txt is its captured output)
var M = require('./mechanism.js');
var N = 600;
var T = M.CONFIG.WEEKS;

function tf(w) { return [M.toS(w.theory[0]), M.toS(w.theory[1])]; }
var plans = {
  'Theory farmer (the paper\'s equilibrium each week: 4+4, 2+2, 0+0, truffles 9+4)': function (w) { return tf(w); },
  'Berlin farmer (a draw from the paper\'s QRE for the player\'s side each week)': 'berlin',
  'Raider (all on Biscuit\'s raid, nothing for Gravy)': function (w) { return [M.pocketS(w), 0]; },
  'Nothing (promise nobody anything)': function () { return [0, 0]; },
  'Big spender (6 for Gravy, 6 for the raid; dry 5+5; snow 3+3; truffles 10+10)': function (w) { return [M.pocketS(w) / 2, M.pocketS(w) / 2]; },
  'Gravy only, theory amount (4 for Gravy, 0 raid; dry 2; snow 0; truffles 0+4)': function (w) { return [0, tf(w)[1]]; },
  'Shaver (one sausage under theory for Gravy, nothing for the raid; truffles 9+3)': function (w) { return w.key === 'truffle' ? [9, 3] : [0, Math.max(0, tf(w)[1] - 1)]; },
  'Safe (one sausage over theory for Gravy, raid at 3; truffles 9+5)': function (w) { return w.key === 'truffle' ? [9, 5] : [Math.min(3, M.pocketS(w) - tf(w)[1] - 1), tf(w)[1] + 1]; },
  'Sleeper (bids as in rich weeks all season: 4+4, truffles too)': function () { return [4, 4]; },
  'Timid in truffle week (theory until truffles, then 4+4)': function (w) { return w.key === 'truffle' ? [4, 4] : tf(w); },
  'Watcher (best reply on the grid to Marlow\'s last promises; week one as theory)': function (w, season) {
    var h = season.history;
    if (!h.length || h[h.length - 1].key !== w.key) return tf(w);
    var mb = h[h.length - 1].marlow, best = null, bestV = -Infinity, S = M.strategies(w.G);
    for (var i = 0; i < S.length; i++) { var v = M.payoffs(w, S[i], mb).netA; if (v > bestV + 1e-9 || (Math.abs(v - bestV) < 1e-9 && S[i][0] + S[i][1] < best[0] + best[1])) { bestV = v; best = S[i]; } }
    return [M.toS(best[0]), M.toS(best[1])];
  }
};

function run(kind, plan) {
  var tot = 0, sq = 0, peace = 0, raided = 0, raids = 0, weeks = 0, perKey = {}, truffleRaid = 0, mTot = 0, worst = Infinity, best = -Infinity;
  for (var s = 1; s <= N; s++) {
    var season = M.benchmarkSeason(s * 7919, kind, plan);
    tot += season.larder; sq += season.larder * season.larder; mTot += season.marlowLarder;
    if (season.larder < worst) worst = season.larder; if (season.larder > best) best = season.larder;
    season.history.forEach(function (r) {
      weeks++; if (!r.raid && r.keep) peace++; if (!r.keep) raided++; if (r.raid) raids++;
      perKey[r.key] = perKey[r.key] || { n: 0, net: 0 }; perKey[r.key].n++; perKey[r.key].net += r.netS;
      if (r.key === 'truffle' && r.raid) truffleRaid++;
    });
  }
  var mean = tot / N, sd = Math.sqrt(sq / N - mean * mean);
  var pk = Object.keys(perKey).map(function (k) { return k + ' ' + (perKey[k].net / perKey[k].n).toFixed(1); }).join(', ');
  return { mean: mean, sd: sd, peace: peace / weeks, raided: raided / weeks, raids: raids / weeks, pk: pk, truffleRaid: truffleRaid / N, marlow: mTot / N, worst: worst, best: best };
}

console.log('Ways of playing, ' + N + ' seasons each (' + T.length + ' weeks: 4 rich, 2 dry, 1 snow, 1 truffles). Larder = season net in sausages.');
console.log('');
var rows = [];
Object.keys(plans).forEach(function (name) {
  var p = plans[name];
  var r = p === 'berlin' ? run('berlin') : run('fixed', p);
  rows.push([name, r]);
});
rows.sort(function (a, b) { return b[1].mean - a[1].mean; });
rows.forEach(function (x) {
  var r = x[1];
  console.log(x[0]);
  console.log('   larder ' + r.mean.toFixed(1) + ' (sd ' + r.sd.toFixed(1) + ', worst ' + r.worst + ', best ' + r.best + ') | peace ' + Math.round(100 * r.peace) + '% of weeks, Gravy raided you ' + Math.round(100 * r.raided) + '%, Biscuit raided ' + Math.round(100 * r.raids) + '% | per week: ' + r.pk + ' | truffle raid came off ' + Math.round(100 * r.truffleRaid) + '% | Marlow\'s larder ' + r.marlow.toFixed(1));
});
console.log('');
console.log('Marlow\'s promises on fresh grass come from the paper\'s QRE (Appendix B); between weeks of the same grass he moves by learning direction theory (Table 4).');
