// Calibration check for Sausage Diplomacy (second build): mechanism.js against the paper's own numbers.
// Exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js');
var fails = 0, n = 0;
function check(name, got, want, tol) { n++; var ok = Math.abs(got - want) <= tol; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (typeof got === 'number' ? got.toFixed(3) : got) + ', paper ' + want + ' (tol ' + tol + ')'); }
function same(name, got, want) { n++; var ok = got === want; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + got + (ok ? '' : ' (wanted ' + want + ')')); }
var T = {}; M.CONFIG.TABLES.forEach(function (t) { T[t.key] = t; });

console.log('== 1. The auction rule (Section 2 and the instructions, Appendix D), on Fox week = PD High');
// Instructions' example: you offer 2 for D and 3 for L; opponent 2.50 for U and 2.70 for R → U and L; you net 6 + 4 − 3 = 7, opponent 6 + 4 − 2.5 = 7.5
var p = M.payoffs(T.pdhigh, [2, 3], [2.5, 2.7]);
same('example: Bruno goes to the river (U)', p.d1, 0); same('example: Pip goes to the hill (L)', p.d2, 1);
check('example: your net (budget 6 added in the paper)', 6 + p.netA, 7, 0); check('example: opponent net', 6 + p.netB, 7.5, 0);
p = M.payoffs(T.pdhigh, [0.84, 3.5], [1.73, 2.5]);
same('comprehension test: U', p.d1, 0); same('comprehension test: L', p.d2, 1); check('test: your net', 6 + p.netA, 6.5, 1e-9); check('test: opponent net', 6 + p.netB, 8.27, 1e-9);
p = M.payoffs(T.pdhigh, [0.84, 2.5], [1.73, 2.5]); same('test Q4: a tie sends Pip to the hill (L)', p.d2, 1);
p = M.payoffs(T.pdhigh, [2, 1], [2, 3]); same('a tie sends Bruno to the river (U)', p.d1, 0);
p = M.payoffs(T.dom, [1, 1], [1, 1]); same('DOM: ties go to U and L, your places', p.d1 + p.d2, 2);

console.log('== 1b. The general rule (any place for any dog, totals per place) agrees with the lab\'s form and handles the same place twice');
var g = M.resolve(T.pdhigh, [['hill', 2], ['hill', 3]], [2.5, 2.7]); same('general form, lab places: Bruno river, Pip hill', g.where.join(','), 'river,hill'); check('general form: your net as before', g.netA, M.payoffs(T.pdhigh, [2, 3], [2.5, 2.7]).netA, 0);
g = M.resolve(T.coord, [['river', 1], ['hill', 0]], [0, 0]); same('wolf week: you promise Bruno the river (Marlow\'s place too): he goes there', g.where[0], 'river'); check('and you pay your promise for it', g.paidA, 1, 0); check('Marlow pays his 0', g.paidB, 0, 0);
g = M.resolve(T.pdhigh, [['river', 1], ['hill', 0]], [1, 0]); same('both promise Bruno the river: totals 2 for the river, 0 for the hill: river', g.where[0], 'river'); check('both pay', g.paidA + g.paidB, 2, 0);
g = M.resolve(T.pdhigh, [['hill', 2], ['hill', 2]], [2, 2]); same('equal totals: ties to U (river) and L (hill)', g.where.join(','), 'river,hill'); check('you pay for Pip only', g.paidA, 2, 0);
g = M.resolve(T.pdhigh, [['hill', 3], ['hill', 2]], [2, 2]); same('3 for the hill beats 2 for the river', g.where[0], 'hill'); check('you pay 3 for Bruno and 2 for Pip', g.paidA, 5, 0); check('Marlow pays nothing', g.paidB, 0, 0);

console.log('== 2. Lowest-transfer equilibria (Section 3.1, Appendix C): no profitable deviation on the paper\'s grid; the efficient outcome');
function isEq(t, a, b) {
  var S = M.strategies(t.G), base = M.payoffs(t, a, b), i;
  for (i = 0; i < S.length; i++) { if (M.payoffs(t, S[i], b).netA > base.netA + 1e-9) return false; if (M.payoffs(t, a, S[i]).netB > base.netB + 1e-9) return false; }
  return true;
}
function effOutcome(t) { var best = -1, arg = null; for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) { var s = t.PA[i][j] + t.PB[i][j]; if (s > best) { best = s; arg = [i, j]; } } return arg; }
[['pdhigh', [2, 2], [2, 2]], ['pdlow', [1, 1], [1, 1]], ['coord', [0, 0], [0, 0]], ['dom', [1, 1], [1, 1]], ['bos', [1, 1], [1, 1]], ['truffle', [4.5, 2], [4, 2]], ['hunt', [2, 2], [2, 2]]].forEach(function (x) {
  var t = T[x[0]]; same(x[0] + ': theory (' + x[1] + ') against Marlow (' + x[2] + ') is an equilibrium on the grid', isEq(t, x[1], x[2]), true);
  var o = M.outcome(t, x[1], x[2]), e = effOutcome(t);
  same(x[0] + ': its outcome has the largest sum of payoffs', t.PA[o.d1][o.d2] + t.PB[o.d1][o.d2] === t.PA[e[0]][e[1]] + t.PB[e[0]][e[1]], true);
});
same('truffle: (4, 2) against (4, 2) would send Bruno to the river (tie), so the half step is needed', M.outcome(T.truffle, [4, 2], [4, 2]).d1, 0);

console.log('== 3. Quantal response equilibrium (Appendix B) against Table 9 (symmetric), Table 11 (DOM), Table 10 (BoS)');
var q = M.qre(T.pdhigh);
check('PD High mean offer U/L (Pip)', q.meanA[1], 1.71, 0.03); check('PD High mean offer D/R (Bruno)', q.meanA[0], 1.13, 0.03);
check('PD High QRE outcome UL', q.out[0][1], 0.59, 0.02); check('UR', q.out[0][0], 0.18, 0.02); check('DL', q.out[1][1], 0.18, 0.02); check('DR', q.out[1][0], 0.04, 0.02);
check('PD High symmetry: Marlow\'s Bruno mean = your Pip mean', q.meanB[0], q.meanA[1], 1e-6);
q = M.qre(T.pdlow);
check('PD Low mean offer U/L', q.meanA[1], 1.42, 0.1); check('PD Low mean offer D/R', q.meanA[0], 0.81, 0.1);
check('PD Low UL', q.out[0][1], 0.71, 0.02); check('PD Low UR', q.out[0][0], 0.13, 0.02); check('PD Low DR', q.out[1][0], 0.02, 0.02);
q = M.qre(T.coord);
check('COORD mean offer U/L', q.meanA[1], 0.04, 0.02); check('COORD mean offer D/R', q.meanA[0], 0.00, 0.02); check('COORD UL', q.out[0][1], 1.00, 0.01);
q = M.qre(T.dom);
check('DOM A mean offer U', q.meanA[0], 1.31, 0.03); check('DOM A mean offer L', q.meanA[1], 1.31, 0.03); check('DOM B mean offer D', q.meanB[0], 0.68, 0.03); check('DOM B mean offer R', q.meanB[1], 0.68, 0.03);
check('DOM UL', q.out[1][1], 0.80, 0.02); check('DOM UR', q.out[1][0], 0.09, 0.02); check('DOM DL', q.out[0][1], 0.09, 0.02); check('DOM DR', q.out[0][0], 0.02, 0.02);
q = M.qre(T.bos);
check('BoS A mean total offer', q.meanA[0] + q.meanA[1], 1.81, 0.03); check('BoS B mean total offer', q.meanB[0] + q.meanB[1], 0.92, 0.03);
check('BoS UL', q.out[1][1], 0.77, 0.02); check('BoS DR', q.out[0][0], 0.08, 0.02);
['truffle', 'hunt'].forEach(function (k) { q = M.qre(T[k]); var s = 0; for (var i = 0; i < q.sB.length; i++) s += q.sB[i]; check(k + ' (invented): Marlow\'s QRE is a distribution', s, 1, 1e-6); });

console.log('== 4. The draw: Marlow\'s promises over many seeds have the QRE\'s shape (Appendix B)');
(function () {
  var rng = M.makeRng(7), t = T.pdhigh, q = M.qre(t), N = 20000, s0 = 0, s1 = 0, peace = 0;
  for (var i = 0; i < N; i++) { var b = M.drawFrom(q.S, q.sB, rng); s0 += b[0]; s1 += b[1]; }
  check('mean of Marlow\'s Bruno promise in the draw (paper units)', s0 / N, q.meanB[0], 0.03); check('mean of his Pip promise', s1 / N, q.meanB[1], 0.03);
  var rng2 = M.makeRng(11);
  for (i = 0; i < N; i++) { var a = M.drawFrom(q.S, q.sA, rng2), bb = M.drawFrom(q.S, q.sB, rng2); var o = M.outcome(t, a, bb); if (!o.d1 && o.d2) peace++; }
  check('two lab-like farmers: share of UL (Bruno at the river, Pip on the hill)', peace / N, 0.59, 0.02);
})();

console.log('== 5. The season: five different tables, the first a simple symmetric one; Marlow drawn once per week');
(function () {
  var rng = M.makeRng(3), counts = {}, firstOk = 0, distinct = 0, N = 2000;
  for (var s = 0; s < N; s++) { var keys = M.drawSeason(rng); if (M.CONFIG.FIRST_FROM.indexOf(keys[0]) >= 0) firstOk++; if (new Set(keys).size === keys.length && keys.length === 5) distinct++; keys.forEach(function (k) { counts[k] = (counts[k] || 0) + 1; }); }
  same('first week always from FIRST_FROM', firstOk, N); same('five distinct tables every season', distinct, N);
  var seen = Object.keys(counts).length; same('all seven tables appear across seasons', seen, 7);
  var s2 = M.newSeason(4821); same('a season holds one Marlow draw per week', s2.marlow.length, 5);
})();

console.log('== 6. Sausages: the screen\'s numbers are the paper\'s times two');
var ts = M.tableS(T.pdhigh);
same('Fox week, both dogs on your hill: 12 and 0', ts.yourBoth.join(','), '12,0'); same('Pip on the hill, Bruno at the river (UL): 8 and 8', ts.pipYours.join(','), '8,8'); same('Bruno on the hill, Pip at the river (DR): 2 and 2', ts.brunoYours.join(','), '2,2');
same('Fox week limit 12', M.pocketS(T.pdhigh), 12); same('Wolf week limit 6', M.pocketS(T.coord), 6); same('Truffle week limit 20', M.pocketS(T.truffle), 20);
var w = M.worth(T.pdhigh);
same('Fox week: Bruno on the hill is worth 4 more to you with Pip on the hill', w.brunoIfPipYours, 4); same('Fox week: keeping Bruno off the hill is worth 8 to Marlow with Pip on the hill', w.mBrunoIfPipYours, 8);

console.log('== 7. A whole season runs, and the larder is the sum of the weeks');
(function () {
  var s = M.newSeason(4821), sum = 0;
  while (!M.seasonOver(s)) { var r = M.whistle(s, [['hill', 3], ['river', 3]]); sum += r.netS; if (r.gotS - r.paidS !== r.netS) { fails++; console.log('FAIL week arithmetic'); } if (r.paidS + r.unpaidS !== 6) { fails++; console.log('FAIL paid + unpaid = promised'); } }
  n++; same('5 weeks played', s.history.length, 5); check('larder = sum of weekly nets', s.larder, sum, 0);
  var th = M.benchmarkSeason(4821, 'theory'); same('the theory farmer meets the same tables and the same Marlow', th.keys.join() === s.keys.join() && th.marlow.join() === s.marlow.join(), true);
})();

console.log('');
console.log(fails === 0 ? 'ALL ' + n + ' CHECKS PASSED' : fails + ' of ' + n + ' CHECKS FAILED');
process.exit(fails === 0 ? 0 : 1);
