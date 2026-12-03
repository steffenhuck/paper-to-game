// Calibration check for The Question Before: mechanism.js against Barron, Becker & Huck (2025), Tables 3 and 4,
// Figures 1–5, then the game's own rules and the robustness of the discovery to the game's choices.
// node calibration.js — exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js'); var C = M.CONFIG;
var fails = 0, n = 0;
function check(name, ok, detail) { n++; console.log((ok ? 'ok   ' : 'FAIL ') + n + '. ' + name + (detail ? '  [' + detail + ']' : '')); if (!ok) fails++; }
function near(a, b, tol) { return Math.abs(a - b) <= tol; }
function f(x, d) { d = d == null ? 3 : d; return x.toFixed(d); }
function mean(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
function sd(a) { var m = mean(a); return Math.sqrt(a.reduce(function (s, x) { return s + (x - m) * (x - m); }, 0) / a.length); }
function spearman(x, y) {
  function rank(a) { var idx = a.map(function (v, i) { return [v, i]; }).sort(function (p, q) { return p[0] - q[0]; }); var r = new Array(a.length); var i = 0; while (i < idx.length) { var j = i; while (j + 1 < idx.length && idx[j + 1][0] === idx[i][0]) j++; var avg = (i + j) / 2 + 1; for (var k = i; k <= j; k++) r[idx[k][1]] = avg; i = j + 1; } return r; }
  var rx = rank(x), ry = rank(y), N = x.length, mx = mean(rx), my = mean(ry), sxy = 0, sxx = 0, syy = 0;
  for (var i = 0; i < N; i++) { sxy += (rx[i] - mx) * (ry[i] - my); sxx += (rx[i] - mx) * (rx[i] - mx); syy += (ry[i] - my) * (ry[i] - my); }
  return sxy / Math.sqrt(sxx * syy);
}
var rng = M.makeRng(2025);
function pool(opener, k, r) { var a = []; for (var i = 0; i < k; i++) a.push(M.drawPerson(r || rng, opener)); return a; }

console.log('The Question Before — calibration against Barron, Becker & Huck (2025), EER 172, 104929');
console.log('pool ' + C.POOL + ', rooms ' + JSON.stringify(C.ROOMS) + ', left share ' + f(M.leftShare(), 2) + ', wobble ' + C.WOBBLE + ' SE\n');

// 1. Table 3, column 1: camp means by regime
var cold = M.stats(pool('cold', 20000)), moral = M.stats(pool('moral', 20000));
check('cold night, right stands = 3.325 (Table 3 col 1 constant)', near(cold.right.mean, 3.325, 0.015), f(cold.right.mean));
check('cold night, left stands = 3.594 (constant + 0.269)', near(cold.left.mean, 3.594, 0.015), f(cold.left.mean));
check('moral night, right stands = 3.201 (constant − 0.124)', near(moral.right.mean, 3.201, 0.015), f(moral.right.mean));
check('moral night, left stands = 3.669 (constant + 0.269 − 0.124 + 0.199)', near(moral.left.mean, 3.669, 0.015), f(moral.left.mean));
var gapCold = cold.left.mean - cold.right.mean, gapMoral = moral.left.mean - moral.right.mean;
check('the gap grows by 0.199, about three quarters of the cold gap of 0.269', near(gapMoral - gapCold, 0.199, 0.02) && near((gapMoral - gapCold) / gapCold, 0.74, 0.1), f(gapMoral - gapCold) + ', ratio ' + f((gapMoral - gapCold) / gapCold, 2));
var shift = moral.room.mean - cold.room.mean;
check('the room\'s average barely moves: between −0.06 and 0 (Table 3 weighted by the seat shares; Fig. 3a)', shift <= 0 && shift >= -0.06, f(shift));

// 2. Fig. 3a: the five shares of the room (read off the CDF: .10 .25 .45 .77 1)
var tgt = [0.10, 0.15, 0.20, 0.32, 0.23];
check('cold night five shares within ±0.08 of Fig. 3a (read off)', tgt.every(function (t, i) { return near(cold.room.shares[i], t, 0.08); }), cold.room.shares.map(function (s) { return f(s, 2); }).join(' '));
check('moral night five shares within ±0.08 of Fig. 3a (read off): the two CDFs lie on each other', tgt.every(function (t, i) { return near(moral.room.shares[i], t, 0.08); }), moral.room.shares.map(function (s) { return f(s, 2); }).join(' '));
check('the two histograms differ by less than 0.02 in every bar (KS p = 0.09: not distinguishable)', cold.room.shares.every(function (s, i) { return near(s, moral.room.shares[i], 0.02); }));

// 3. Fig. 4: the ten seat means keep the figure's shape
['cold', 'moral'].forEach(function (reg) {
  var S = reg === 'cold' ? cold : moral, T = M.blockTargets(reg), shape = C.BLOCK_SHAPE[reg];
  check(reg + ' night: ten seat means within ±0.08 of the camp-shifted Fig. 4 read-offs', S.blocks.every(function (b, i) { return near(b.mean, T[i], 0.08); }), S.blocks.map(function (b) { return f(b.mean, 2); }).join(' '));
  check('   camp shift applied to Fig. 4 is small (|shift| < 0.05): Fig. 4 and Table 3 agree', T.every(function (t, i) { return near(t, shape[i], 0.05); }));
});
check('moral night: left seats move up, right seats move down, and the far right moves most (Fig. 4)',
  [0, 1, 2].every(function (i) { return moral.blocks[i].mean > cold.blocks[i].mean; }) && [6, 7, 8, 9].every(function (i) { return moral.blocks[i].mean < cold.blocks[i].mean; }) &&
  (cold.blocks[7].mean - moral.blocks[7].mean) > (cold.blocks[0].mean - moral.blocks[0].mean) * -1);

// 4. the night-to-night wobble of the difference-in-differences on the paper's cell sizes
var dids = [], shifts = [];
for (var r = 0; r < 400; r++) { var c = M.stats(pool('cold', 375)), m = M.stats(pool('moral', 385)); dids.push(m.gap.mean - c.gap.mean); shifts.push(m.room.mean - c.room.mean); }
check('difference-in-differences on 375 + 385 people: mean 0.199 ± 0.02 (Table 3)', near(mean(dids), 0.199, 0.02), f(mean(dids)));
check('   its night-to-night SD within 0.067 ± 0.015 (Table 3 clustered SE)', near(sd(dids), 0.067, 0.015), f(sd(dids)));
check('   the room shift on those nights: SD of the average below 0.06 and mean within −0.03 ± 0.02', sd(shifts) < 0.06 && near(mean(shifts), -0.03, 0.02), 'mean ' + f(mean(shifts)) + ' sd ' + f(sd(shifts)));

// 5. Fig. 1, Fig. 5b: values
var mp = pool('moral', 20000), bs = [], vs = [], ps = [], ds = [];
mp.forEach(function (q) { for (var j = 0; j < C.ITEMS; j++) { bs.push(q.beliefs[j]); vs.push(q.values[j]); ps.push(q.p); ds.push(q.gives[j]); } });
check('Spearman value~belief = 0.37 ± 0.06 (Fig. 1a)', near(spearman(vs, bs), 0.37, 0.06), f(spearman(vs, bs), 2));
check('Spearman value~left–right = −0.29 ± 0.06 (Fig. 1b)', near(spearman(vs, ps), -0.29, 0.06), f(spearman(vs, ps), 2));
var vsh = [0, 0, 0, 0, 0]; vs.forEach(function (v) { vsh[v - 1]++; }); vsh = vsh.map(function (x) { return x / vs.length; });
check('value shares within ±0.1 of Fig. 5b (read off: .14 .21 .15 .26 .24) and mean 3.25 ± 0.1', [0.14, 0.21, 0.15, 0.26, 0.24].every(function (t, i) { return near(vsh[i], t, 0.1); }) && near(mean(vs), 3.25, 0.1), vsh.map(function (s) { return f(s, 2); }).join(' ') + ', mean ' + f(mean(vs), 2));
check('values are not asked on the cold night (ValueNotSalient skips the moral statements)', pool('cold', 5).every(function (q) { return q.values === null && q.vMean === null; }));

// 6. Fig. 2, Fig. 5c: giving
var zero = ds.filter(function (d) { return d === 0; }).length / ds.length, all3 = ds.filter(function (d) { return d >= 3; }).length / ds.length;
check('giving: mean $0.72 ± 0.1 (Fig. 5c vertical line)', near(mean(ds), 0.72, 0.1), f(mean(ds), 2));
check('   share giving nothing 0.45 ± 0.07 (Fig. 5c spike)', near(zero, 0.45, 0.07), f(zero, 2));
check('   a few give all $3 (Fig. 5c rises at 3): between 2% and 12%', all3 > 0.02 && all3 < 0.12, f(all3, 2));
check('Spearman give~belief = 0.17 ± 0.06 (Fig. 2a, b: 0.16, 0.18)', near(spearman(ds, bs), 0.17, 0.06), f(spearman(ds, bs), 2));
check('Spearman give~value = 0.19 ± 0.06 (Fig. 2c)', near(spearman(ds, vs), 0.19, 0.06), f(spearman(ds, vs), 2));
check('by giving: beliefs rise from "nothing" to "some" to "most" on both nights (Fig. 2a, b)', [cold, moral].every(function (S) { return S.giving[0].mean < S.giving[1].mean && S.giving[1].mean < S.giving[2].mean; }));
var cg = cold.giving.map(function (g) { return g.mean; }), mg = moral.giving.map(function (g) { return g.mean; });
check('   and the giving lens moves by less than 0.1 between the nights (footnote 21: donations unchanged by salience)', cg.every(function (x, i) { return near(x, mg[i], 0.1); }));

// 7. the jar and the stranger are the moral regime
var jar = M.stats(pool('jar', 20000)), str = M.stats(pool('stranger', 20000));
check('jar night camp means within 0.02 of the moral night (Fig. 5a–c: ConvinceSelf on ValueSalient)', near(jar.left.mean, moral.left.mean, 0.02) && near(jar.right.mean, moral.right.mean, 0.02), f(jar.left.mean) + ' / ' + f(jar.right.mean));
check('stranger night camp means within 0.02 of the moral night (Table 4: interaction 0.005)', near(str.left.mean, moral.left.mean, 0.02) && near(str.right.mean, moral.right.mean, 0.02), f(str.left.mean) + ' / ' + f(str.right.mean));
check('jar and stranger nights ask the moral statements (Table 1: values elicited in ConvinceSelf and ConvinceOther)', pool('jar', 3).concat(pool('stranger', 3)).every(function (q) { return q.values !== null; }));

// 8. the draw's shape over many seeds: standard errors scale with the room, the halo covers the truth
var cover = { small: 0, usual: 0, packed: 0 }, seAvg = { small: [], usual: [], packed: [] }, truth = cold.left.mean;
for (var s = 0; s < 300; s++) {
  Object.keys(C.ROOMS).forEach(function (room) {
    var S = M.stats(pool('cold', C.ROOMS[room], M.makeRng(10000 + s * 7 + C.ROOMS[room])));
    seAvg[room].push(S.left.se);
    if (Math.abs(S.left.mean - truth) <= C.WOBBLE * S.left.se) cover[room]++;
  });
}
check('the halo (±1.65 SE) covers the true left-stands mean about 90% of the time (85–95%) in every room size', Object.keys(cover).every(function (k) { return cover[k] / 300 >= 0.85 && cover[k] / 300 <= 0.95; }), Object.keys(cover).map(function (k) { return k + ' ' + f(cover[k] / 300, 2); }).join(', '));
check('standard errors shrink with the room: small > usual > packed, roughly as 1/√n', mean(seAvg.small) > mean(seAvg.usual) && mean(seAvg.usual) > mean(seAvg.packed) && near(mean(seAvg.small) / mean(seAvg.packed), Math.sqrt(7.5), 0.5), Object.keys(seAvg).map(function (k) { return k + ' ' + f(mean(seAvg[k])); }).join(', '));

// 9. the game's own rules
var season = M.newSeason(4242);
M.runShow(season, 'cold', 'usual'); M.runShow(season, 'moral', 'small'); M.runShow(season, 'moral', 'small');
check('the budget is exact: 1863 − 375 − 100 − 100 = 1288 left outside', season.left === 1288, season.left);
check('a second night with the same opener pools with the first: the moral pool holds 200', season.pools.moral.length === 200 && season.shows[2].pooled === 200);
check('a room cannot be run with fewer people outside than it seats', !M.canRun({ left: 99 }, 'small') && M.canRun({ left: 100 }, 'small') && M.seasonOver({ left: 99 }) && !M.seasonOver({ left: 100 }));
var v = M.verdict(season);
check('the verdict reads every opener that ran and none that did not', v.openers.moral.ran && !v.openers.jar.ran && !v.openers.stranger.ran && v.coldN === 375);
var cmp = M.compare(M.stats(season.pools.moral), M.stats(season.pools.cold));
check('compare: "wider" iff the gap grew by more than the wobble; "flat" iff the room moved by less than a tenth or less than the wobble',
  (cmp.gapWord === 'wider') === (cmp.gap.d > C.WOBBLE * cmp.gap.se) && (cmp.avgWord === 'flat') === !(Math.abs(cmp.avg.d) > C.WOBBLE * cmp.avg.se && Math.abs(cmp.avg.d) > C.FLAT), cmp.gapWord + ' / ' + cmp.avgWord);
var same = M.compare(cold, cold);
check('a board against itself: the room flat, the gap the same', same.avgWord === 'flat' && same.gapWord === 'same');
var s1 = M.newSeason(77), s2 = M.newSeason(77); M.runShow(s1, 'cold', 'small'); M.runShow(s2, 'cold', 'small');
check('the same seed replays the same season', JSON.stringify(s1.pools.cold[50]) === JSON.stringify(s2.pools.cold[50]));

// 10. robustness of the discovery to the game's own choices
function foundRate(plan, seatShare, wobble, N) {
  var keepP = C.P_SHARE, keepW = C.WOBBLE; if (seatShare) C.P_SHARE = seatShare; if (wobble) C.WOBBLE = wobble;
  M.latentTables.reset();
  var hits = 0, flat = 0;
  for (var i = 0; i < N; i++) { var s = M.newSeason(500 + i); plan.forEach(function (st) { if (M.canRun(s, st[1])) M.runShow(s, st[0], st[1]); }); var vv = M.verdict(s); if (vv.found) hits++; if (vv.openers.moral.vsCold.avgWord === 'flat') flat++; }
  C.P_SHARE = keepP; C.WOBBLE = keepW; M.latentTables.reset();
  return { found: hits / N, flat: flat / N };
}
var paperPlan = [['cold', 'usual'], ['moral', 'usual'], ['jar', 'usual'], ['stranger', 'usual'], ['moral', 'small'], ['moral', 'small'], ['moral', 'small']];
var base = foundRate(paperPlan, null, null, 150);
check('the paper\'s own allocation finds the split and a flat room most of the time (≥ 0.8 each)', base.found >= 0.8 && base.flat >= 0.8, 'found ' + f(base.found, 2) + ', flat ' + f(base.flat, 2));
var strict = foundRate(paperPlan, null, 2, 150);
check('   still found more often than not with a stricter 2-SE wobble (our choice does not create the finding)', strict.found >= 0.5, 'found ' + f(strict.found, 2));
// the seat shares are ours: a right-leaning room and a symmetric room (the latent tables are rebuilt from CONFIG.P_SHARE)
var rightRoom = [0.04, 0.03, 0.07, 0.08, 0.12, 0.12, 0.20, 0.14, 0.11, 0.09], symRoom = [0.1, 0.1, 0.15, 0.15, 0.15, 0.15, 0.1, 0.1, 0.05, 0.05];
var rr = foundRate(paperPlan, rightRoom, null, 150), sy = foundRate(paperPlan, symRoom, null, 150);
check('   a right-leaning room: the split is still found (≥ 0.7) and the room still flat (≥ 0.7)', rr.found >= 0.7 && rr.flat >= 0.7, 'found ' + f(rr.found, 2) + ', flat ' + f(rr.flat, 2));
check('   a half-and-half room: the split is still found (≥ 0.7) and the room still flat (≥ 0.7)', sy.found >= 0.7 && sy.flat >= 0.7, 'found ' + f(sy.found, 2) + ', flat ' + f(sy.flat, 2));

console.log('\n' + (fails ? fails + ' FAILED of ' + n : 'all ' + n + ' checks passed'));
process.exit(fails ? 1 : 0);
