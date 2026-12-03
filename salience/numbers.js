// Section 9 of the memo: the mechanism played in numbers, with no screen. node numbers.js
var M = require('./mechanism.js'); var C = M.CONFIG;
function f(x, d) { return (Math.round(x * Math.pow(10, d == null ? 3 : d)) / Math.pow(10, d == null ? 3 : d)).toFixed(d == null ? 3 : d); }
function spearman(x, y) {
  function rank(a) { var idx = a.map(function (v, i) { return [v, i]; }).sort(function (p, q) { return p[0] - q[0]; }); var r = new Array(a.length); var i = 0; while (i < idx.length) { var j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; var avg = (i + j) / 2 + 1; for (var k = i; k <= j; k++) r[idx[k][1]] = avg; i = j + 1; } return r; }
  var rx = rank(x), ry = rank(y), n = x.length, mx = 0, my = 0; for (var i = 0; i < n; i++) { mx += rx[i]; my += ry[i]; } mx /= n; my /= n;
  var sxy = 0, sxx = 0, syy = 0; for (i = 0; i < n; i++) { sxy += (rx[i] - mx) * (ry[i] - my); sxx += (rx[i] - mx) * (rx[i] - mx); syy += (ry[i] - my) * (ry[i] - my); }
  return sxy / Math.sqrt(sxx * syy);
}
var rng = M.makeRng(11);
function pool(opener, n) { var a = []; for (var i = 0; i < n; i++) a.push(M.drawPerson(rng, opener)); return a; }

console.log('== the population (20,000 per regime) ==');
var cold = M.stats(pool('cold', 20000)), moral = M.stats(pool('moral', 20000));
console.log('camp means  cold: left ' + f(cold.left.mean) + ' right ' + f(cold.right.mean) + ' (Table 3: 3.594 / 3.325)');
console.log('            moral: left ' + f(moral.left.mean) + ' right ' + f(moral.right.mean) + ' (Table 3: 3.669 / 3.201)');
console.log('room mean   cold ' + f(cold.room.mean) + '  moral ' + f(moral.room.mean) + '  shift ' + f(moral.room.mean - cold.room.mean));
console.log('shares cold  ' + cold.room.shares.map(function (s) { return f(s, 2); }).join(' ') + '  (Fig. 3a cumulative read-off: .10 .25 .45 .77 1)');
console.log('shares moral ' + moral.room.shares.map(function (s) { return f(s, 2); }).join(' '));
console.log('ten seats cold  ' + cold.blocks.map(function (b) { return f(b.mean, 2); }).join(' '));
console.log('ten seats moral ' + moral.blocks.map(function (b) { return f(b.mean, 2); }).join(' '));
var mp = pool('moral', 20000);
var bs = [], vs = [], ps = [], ds = [];
mp.forEach(function (q) { for (var j = 0; j < 6; j++) { bs.push(q.beliefs[j]); vs.push(q.values[j]); ps.push(q.p); ds.push(q.gives[j]); } });
console.log('Spearman value~belief ' + f(spearman(vs, bs), 2) + ' (0.37)   value~leftright ' + f(spearman(vs, ps), 2) + ' (−0.29)   give~belief ' + f(spearman(ds, bs), 2) + ' (0.16–0.18)   give~value ' + f(spearman(ds, vs), 2) + ' (0.19)');
var vshares = [0, 0, 0, 0, 0]; vs.forEach(function (v) { vshares[v - 1]++; }); console.log('value shares ' + vshares.map(function (s) { return f(s / vs.length, 2); }).join(' ') + '  (Fig. 5b read-off: .14 .21 .15 .26 .24)   mean ' + f(vs.reduce(function (a, b) { return a + b; }, 0) / vs.length, 2));
var zero = ds.filter(function (d) { return d === 0; }).length / ds.length, all = ds.filter(function (d) { return d >= 3; }).length / ds.length;
console.log('giving: mean $' + f(ds.reduce(function (a, b) { return a + b; }, 0) / ds.length, 2) + '  nothing ' + f(zero, 2) + '  all three ' + f(all, 2) + '  (Fig. 5c: mean ≈ 0.72, spike at 0 ≈ 0.45)');
var bsd = 0, bm = bs.reduce(function (a, b) { return a + b; }, 0) / bs.length; bs.forEach(function (b) { bsd += (b - bm) * (b - bm); }); console.log('item-level belief SD ' + f(Math.sqrt(bsd / bs.length), 2) + '; person-mean SD ' + f(Math.sqrt(mp.reduce(function (a, q) { return a + (q.bMean - bm) * (q.bMean - bm); }, 0) / mp.length), 2));

console.log('\n== night-to-night wobble of the difference-in-differences, 375 cold + 385 moral, 400 seasons ==');
var dids = [], avgs = [];
for (var r = 0; r < 400; r++) { var c = M.stats(pool('cold', 375)), m = M.stats(pool('moral', 385)); dids.push(m.gap.mean - c.gap.mean); avgs.push(m.room.mean - c.room.mean); }
var dm = dids.reduce(function (a, b) { return a + b; }, 0) / dids.length, dsd = Math.sqrt(dids.reduce(function (a, b) { return a + (b - dm) * (b - dm); }, 0) / dids.length);
var am = avgs.reduce(function (a, b) { return a + b; }, 0) / avgs.length, asd = Math.sqrt(avgs.reduce(function (a, b) { return a + (b - am) * (b - am); }, 0) / avgs.length);
console.log('DiD mean ' + f(dm) + ' SD ' + f(dsd) + '  (Table 3: 0.199 [0.067])      room shift mean ' + f(am) + ' SD ' + f(asd) + '  (Table 3 implies about −0.03)');

console.log('\n== ways of playing (300 seasons each) ==');
function season(seed, plan) {
  var s = M.newSeason(seed);
  plan.forEach(function (step) { if (M.canRun(s, step[1])) M.runShow(s, step[0], step[1]); });
  return M.verdict(s);
}
var plans = {
  'the paper: cold, moral, jar, stranger, each the usual room; spare on moral': [['cold', 'usual'], ['moral', 'usual'], ['jar', 'usual'], ['stranger', 'usual'], ['moral', 'small'], ['moral', 'small'], ['moral', 'small']],
  'the usual room, cold then moral, then stop (two shows)': [['cold', 'usual'], ['moral', 'usual']],
  'two packed rooms: cold, moral (nothing else tested)': [['cold', 'packed'], ['moral', 'packed']],
  'small rooms, one of each, then stop': [['cold', 'small'], ['moral', 'small'], ['jar', 'small'], ['stranger', 'small']],
  'small rooms, adaptive: one of each, then pile the rest on cold and moral': [['cold', 'small'], ['moral', 'small'], ['jar', 'small'], ['stranger', 'small'], ['cold', 'usual'], ['moral', 'usual'], ['cold', 'small'], ['moral', 'small'], ['cold', 'small'], ['moral', 'small'], ['cold', 'small'], ['moral', 'small'], ['cold', 'small'], ['moral', 'small']],
  'the spreader: eighteen small rooms, round-robin': (function () { var a = []; for (var i = 0; i < 18; i++) a.push([['cold', 'moral', 'jar', 'stranger'][i % 4], 'small']); return a; })(),
  'the cautious: cold packed, moral packed, moral usual-ish (all on the one that works)': [['cold', 'packed'], ['moral', 'packed'], ['moral', 'small'], ['moral', 'small'], ['moral', 'small']],
  'jar first, never the moral question alone': [['cold', 'usual'], ['jar', 'usual'], ['stranger', 'usual'], ['jar', 'usual'], ['jar', 'small']],
  'the small cold night: cold small, then moral packed': [['cold', 'small'], ['moral', 'packed'], ['jar', 'usual'], ['stranger', 'usual']],
  'everything on one night: cold packed, then nothing': [['cold', 'packed'], ['cold', 'packed']]
};
console.log(pad('way of playing', 78) + pad('shows', 6) + pad('seats', 6) + pad('found', 7) + pad('hint', 6) + pad('flat', 6) + pad('jar=moral', 10) + pad('str=moral', 10) + 'confounded');
function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
Object.keys(plans).forEach(function (name) {
  var found = 0, hint = 0, flat = 0, jar = 0, str = 0, conf = 0, shows = 0, seats = 0, N = 300;
  for (var i = 0; i < N; i++) {
    var v = season(1000 + i, plans[name]);
    shows += v.shows; seats += v.seatsUsed;
    if (v.found) found++; if (v.hint) hint++; if (v.confounded) conf++;
    if (v.openers.moral.ran && v.openers.moral.vsCold && v.openers.moral.vsCold.avgWord === 'flat') flat++;
    if (v.openers.jar.ran && v.openers.jar.vsMoral && v.openers.jar.vsMoral.gapWord !== 'wider' && v.openers.jar.vsMoral.gapWord !== 'narrower' && v.openers.jar.vsMoral.avgWord === 'flat') jar++;
    if (v.openers.stranger.ran && v.openers.stranger.vsMoral && v.openers.stranger.vsMoral.gapWord !== 'wider' && v.openers.stranger.vsMoral.gapWord !== 'narrower' && v.openers.stranger.vsMoral.avgWord === 'flat') str++;
  }
  console.log(pad(name, 78) + pad(f(shows / N, 1), 6) + pad(Math.round(seats / N), 6) + pad(f(found / N, 2), 7) + pad(f(hint / N, 2), 6) + pad(f(flat / N, 2), 6) + pad(f(jar / N, 2), 10) + pad(f(str / N, 2), 10) + f(conf / N, 2));
});
console.log('\nfound: the moral pool against the cold pool shows a flat room and a clearly wider left–right gap (outside the wobble).');
console.log('hint: the gap grew but inside the wobble. flat: the room average moved less than the wobble. jar=moral / str=moral: the jar or the');
console.log('stranger night, set against the moral night, shows neither a shift in the room nor a change in the gap outside the wobble.');
console.log('confounded: the player never ran the moral question alone and saw the split on a jar or stranger night.');
