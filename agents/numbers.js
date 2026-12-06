// Play it in numbers (second build): the obvious ways of playing a season, over many seeds. Run: node numbers.js
var M = require('./mechanism.js');
var N = 800;
function tf(t) { return [M.toS(t.theory[0]), M.toS(t.theory[1])]; }
// what each dog is worth to you if the other dog goes your way, in sausages (what a "pay what it is worth to me" player promises)
function worthToMe(t) { var w = M.worth(t); return [Math.max(0, w.brunoIfPipYours), Math.max(0, w.pipIfBrunoYours)]; }
// what each dog is worth to Marlow if the other goes your way (the theory's price), in sausages
function worthToHim(t) { var w = M.worth(t); return [Math.max(0, w.mBrunoIfPipYours), Math.max(0, w.mPipIfBrunoYours)]; }
var plans = {
  'Theory farmer (the paper\'s lowest-transfer equilibrium each week)': 'theory',
  'Berlin farmer (a draw from the paper\'s QRE for your side each week)': 'berlin',
  'Pays what it is worth to Marlow (the theory\'s price, read off the pictures), ties as they fall': function (t) { return worthToHim(t); },
  'Pays what it is worth to himself (what you would gain if the other dog goes your way)': function (t) { return worthToMe(t); },
  'One over the theory on both dogs': function (t) { return [tf(t)[0] + 1, tf(t)[1] + 1]; },
  'One under the theory on both dogs (never below 0)': function (t) { return [Math.max(0, tf(t)[0] - 1), Math.max(0, tf(t)[1] - 1)]; },
  'Half the limit on each dog': function (t) { return [M.pocketS(t) / 2, M.pocketS(t) / 2]; },
  'All on Bruno, nothing on Pip': function (t) { return [M.pocketS(t), 0]; },
  'Nothing': function () { return [0, 0]; },
  'Wrong place (promises the theory\'s amounts for the places Marlow wants)': function (t) { return [[M.other(t.you[0]), tf(t)[0]], [M.other(t.you[1]), tf(t)[1]]]; },
  'Watcher (best reply on the grid to the QRE\'s mean promise for Marlow)': function (t) {
    var q = M.qre(t), S = q.S, best = null, bestV = -Infinity;
    for (var i = 0; i < S.length; i++) { var v = 0; for (var j = 0; j < S.length; j++) v += q.sB[j] * M.payoffs(t, S[i], S[j]).netA; if (v > bestV + 1e-9) { bestV = v; best = S[i]; } }
    return [M.toS(best[0]), M.toS(best[1])];
  }
};
function run(kind, plan) {
  var tot = 0, sq = 0, perKey = {}, worst = Infinity, best = -Infinity, mTot = 0, eff = 0, weeks = 0;
  for (var s = 1; s <= N; s++) {
    var season = M.benchmarkSeason(s * 7919, kind, plan);
    tot += season.larder; sq += season.larder * season.larder; mTot += season.marlowLarder;
    if (season.larder < worst) worst = season.larder; if (season.larder > best) best = season.larder;
    season.history.forEach(function (r) {
      weeks++; perKey[r.key] = perKey[r.key] || { n: 0, net: 0 }; perKey[r.key].n++; perKey[r.key].net += r.netS;
      var t = M.tableByKey(r.key), sum = t.PA[r.d1][r.d2] + t.PB[r.d1][r.d2], mx = -1; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) mx = Math.max(mx, t.PA[i][j] + t.PB[i][j]); if (sum === mx) eff++;
    });
  }
  var mean = tot / N, sd = Math.sqrt(sq / N - mean * mean);
  var pk = Object.keys(perKey).sort().map(function (k) { return k + ' ' + (perKey[k].net / perKey[k].n).toFixed(1); }).join(', ');
  return { mean: mean, sd: sd, pk: pk, worst: worst, best: best, marlow: mTot / N, eff: eff / weeks };
}
console.log('Ways of playing, ' + N + ' seasons each (5 weeks drawn from 7 tables, Marlow a QRE draw each week). Larder = season net in sausages.');
console.log('');
var rows = [];
Object.keys(plans).forEach(function (name) { var p = plans[name]; rows.push([name, typeof p === 'string' ? run(p) : run('fixed', p)]); });
rows.sort(function (a, b) { return b[1].mean - a[1].mean; });
rows.forEach(function (x) { var r = x[1]; console.log(x[0]); console.log('   larder ' + r.mean.toFixed(1) + ' (sd ' + r.sd.toFixed(1) + ', worst ' + r.worst + ', best ' + r.best + ') | the week ended in the largest-sum arrangement ' + Math.round(100 * r.eff) + '% of weeks | per table: ' + r.pk + ' | Marlow\'s larder ' + r.marlow.toFixed(1)); });
