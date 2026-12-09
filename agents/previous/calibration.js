// Calibration check for Sausage Diplomacy: mechanism.js against the paper's own numbers.
// Exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js');
var fails = 0, n = 0;
function check(name, got, want, tol) {
  n++;
  var ok = Math.abs(got - want) <= tol;
  if (!ok) fails++;
  console.log((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (typeof got === 'number' ? got.toFixed(3) : got) + ', paper ' + want + ' (tol ' + tol + ')');
}
function same(name, got, want) { n++; var ok = got === want; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + got + (ok ? '' : ' (wanted ' + want + ')')); }

console.log('== 1. The auction rule (Section 2 and the instructions, Appendix D)');
// Instructions' example: you offer 2 for D and 3 for L; opponent 2.50 for U and 2.70 for R → U and L; you net 6 + 4 − 3 = 7, opponent 6 + 4 − 2.5 = 7.5
var W = M.CONFIG.WEEKS[0], p = M.payoffs(W, [2, 3], [2.5, 2.7]);
same('example: Biscuit stays (U)', p.raid, 0); same('example: Gravy stays (L)', p.keep, 1);
check('example: your net (budget 6 added in the paper)', 6 + p.netA, 7, 0); check('example: opponent net', 6 + p.netB, 7.5, 0);
// Comprehension test: you 0.84 for D, 3.50 for L; opponent 1.73 for U, 2.50 for R → U, L; you 6 + 4 − 3.5 = 6.5; opp 6 + 4 − 1.73 = 8.27
p = M.payoffs(W, [0.84, 3.5], [1.73, 2.5]);
same('test: U', p.raid, 0); same('test: L', p.keep, 1); check('test: your net', 6 + p.netA, 6.5, 1e-9); check('test: opponent net', 6 + p.netB, 8.27, 1e-9);
// Q4: had you offered 2.50 for L as well, the column agent chooses L (tie → L)
p = M.payoffs(W, [0.84, 2.5], [1.73, 2.5]); same('test Q4: a tie keeps Gravy home (L)', p.keep, 1);
p = M.payoffs(W, [2, 1], [2, 3]); same('tie on the row keeps Biscuit home (U)', p.raid, 0);

console.log('== 2. Lowest-transfer equilibria (Section 3.1, Appendix C): no profitable deviation on the paper\'s grid, and the outcome is the efficient one');
function isEq(week, a, b, ties) {
  var S = M.strategies(week.G), base = M.payoffs(week, a, b, ties), i;
  for (i = 0; i < S.length; i++) { if (M.payoffs(week, S[i], b, ties).netA > base.netA + 1e-9) return false; if (M.payoffs(week, a, S[i], ties).netB > base.netB + 1e-9) return false; }
  return true;
}
[[0, 'PD High (2,2)'], [4, 'PD Low (1,1)'], [6, 'COORD (0,0)']].forEach(function (x) {
  var w = M.CONFIG.WEEKS[x[0]]; var t = w.theory; var b = [t[0], t[1]]; // Marlow mirrors: keep-bid = your raid-bid, raid-bid = your keep-bid
  same(x[1] + ' is an equilibrium on the grid', isEq(w, t, b), true);
  var o = M.outcome(t, b); same(x[1] + ' outcome is U,L (both home)', (o.raid === 0 && o.keep === 1), true);
});
var tr = M.CONFIG.WEEKS[7];
same('truffles: theory bids (4.5, 2) vs Marlow (4, 2) is an equilibrium on the grid', isEq(tr, tr.theory, [4, 2]), true);
var ot = M.outcome(tr.theory, [4, 2]); same('truffles: outcome is the raid, D,L (the efficient one: 10 > 8)', (ot.raid === 1 && ot.keep === 1), true);
same('truffles: (4, 2) against Marlow (4, 2) would keep Biscuit home (tie), so the half step is needed', M.outcome([4, 2], [4, 2]).raid, 0);

console.log('== 3. Quantal response equilibrium (Appendix B) against Table 9 (symmetric), Table 11 (DOM), Table 10 (BoS)');
var q = M.qre(M.CONFIG.WEEKS[0]);
check('PD High mean offer U/L (keep)', q.meanA[1], 1.71, 0.03); check('PD High mean offer D/R (raid)', q.meanA[0], 1.13, 0.03);
check('PD High QRE outcome UL', q.out[0][1], 0.59, 0.02); check('PD High UR', q.out[0][0], 0.18, 0.02); check('PD High DL', q.out[1][1], 0.18, 0.02); check('PD High DR', q.out[1][0], 0.04, 0.02);
check('PD High symmetry: Marlow\'s keep-bid mean = your keep-bid mean', q.meanB[0], q.meanA[1], 1e-6);
q = M.qre(M.CONFIG.WEEKS[4]);
check('PD Low mean offer U/L', q.meanA[1], 1.42, 0.1); check('PD Low mean offer D/R', q.meanA[0], 0.81, 0.1);
check('PD Low UL', q.out[0][1], 0.71, 0.02); check('PD Low UR', q.out[0][0], 0.13, 0.02); check('PD Low DR', q.out[1][0], 0.02, 0.02);
q = M.qre(M.CONFIG.WEEKS[6]);
check('COORD mean offer U/L', q.meanA[1], 0.04, 0.02); check('COORD mean offer D/R', q.meanA[0], 0.00, 0.02); check('COORD UL', q.out[0][1], 1.00, 0.01);
// DOM (Table 5): A prefers U and L, ties to A on both; A: UL 5 else 0; B: UL 0, UR 1, DL 1, DR 2. lambda 3.07, budget 5.
var DOM = { PA: [[0, 0], [0, 5]], PB: [[2, 1], [1, 0]], G: 5, lambda: 3.07 }, tA = { rowA: true, colA: true };
q = M.qre(DOM, tA);
check('DOM A mean offer U', q.meanA[0], 1.31, 0.03); check('DOM A mean offer L', q.meanA[1], 1.31, 0.03); check('DOM B mean offer D', q.meanB[0], 0.68, 0.03); check('DOM B mean offer R', q.meanB[1], 0.68, 0.03);
check('DOM UL', q.out[1][1], 0.80, 0.02); check('DOM UR', q.out[1][0], 0.09, 0.02); check('DOM DL', q.out[0][1], 0.09, 0.02); check('DOM DR', q.out[0][0], 0.02, 0.02);
var BOS = { PA: [[2, 0], [0, 5]], PB: [[4, 0], [0, 2]], G: 5, lambda: 1.62 };
q = M.qre(BOS, tA);
check('BoS A mean total offer', q.meanA[0] + q.meanA[1], 1.81, 0.03); check('BoS B mean total offer', q.meanB[0] + q.meanB[1], 0.92, 0.03);
check('BoS UL', q.out[1][1], 0.77, 0.02); check('BoS DR', q.out[0][0], 0.08, 0.02);

console.log('== 4. Learning direction theory (Section 3.3.2): the prescriptions on cases the text describes');
same('won, could have won with less → down', M.ldtDirection(3, 1, 4, true, true), 'down');
same('won with the least that wins → no prescription', M.ldtDirection(2, 2, 4, true, true), 'na');
same('won but paid more than it was worth → down', M.ldtDirection(4.5, 4.5, 4, true, true), 'down');
same('lost, could have won at a profit → up', M.ldtDirection(1, 2, 4, false, false), 'up');
same('lost, the rival is above your value → no prescription', M.ldtDirection(1, 4, 4, false, false), 'na');
same('lost by a tie on the raid (a tie keeps the dog home), winning one step up would still pay → up', M.ldtDirection(1, 1, 2, false, false), 'up');
same('lost by a tie on the raid, winning needs more than it is worth → no prescription', M.ldtDirection(2, 2, 2, false, false), 'na');
var v = M.marlowValues(M.CONFIG.WEEKS[0], { raid: 0, keep: 1 });
check('PD High: keeping Biscuit home is worth 4 to Marlow when Gravy stays', v.keep, 4, 0); check('PD High: Gravy\'s raid is worth 2 to Marlow when Biscuit stays', v.raid, 2, 0);
v = M.marlowValues(M.CONFIG.WEEKS[0], { raid: 1, keep: 0 });
check('PD High: keeping Biscuit home is worth 5 to Marlow when Gravy raids', v.keep, 5, 0); check('PD High: Gravy\'s raid is worth 1 to Marlow when Biscuit raids', v.raid, 1, 0);
console.log('   Table 4 move frequencies (CONFIG.LDT) are read off the table and used as given; the step of one sausage is ours.');
// Simulated frequencies: with the player at theory, Marlow's moves follow the prescribed direction at the configured rates
(function () {
  var rng = M.makeRng(99), cnt = { keep: { down: [0, 0, 0] }, raid: {} }, tot = 0, withDir = 0, against = 0;
  for (var s = 0; s < 4000; s++) {
    var w = M.CONFIG.WEEKS[0], mb = M.drawFrom(M.qre(w).S, M.qre(w).sB, rng), pl = [2, 2];
    var o = M.outcome(pl, mb), vv = M.marlowValues(w, o);
    var dir = M.ldtDirection(mb[0], pl[0], vv.keep, o.raid === 0, true);
    var nb = M.marlowBids(w, w, mb, pl, rng);
    if (dir !== 'na') { tot++; var mv = nb[0] - mb[0]; if ((dir === 'down' && mv < 0) || (dir === 'up' && mv > 0)) withDir++; if ((dir === 'down' && mv > 0) || (dir === 'up' && mv < 0)) against++; }
  }
  console.log('   simulated: on the keep-bid, Marlow moved with the prescription ' + Math.round(100 * withDir / tot) + '% and against it ' + Math.round(100 * against / tot) + '% of prescribed cases (Table 4, U/L PD High: 47% with, 14% against, rest stayed)');
  check('   Marlow moves with the prescription about as often as the lab did', withDir / tot, 0.47, 0.1);
})();

console.log('== 5. The draw: Marlow\'s fresh-grass promises over many seeds have the QRE\'s shape (Appendix B), in sausages');
(function () {
  var rng = M.makeRng(7), w = M.CONFIG.WEEKS[0], q = M.qre(w), N = 20000, sk = 0, sr = 0, peace = 0;
  for (var i = 0; i < N; i++) { var b = M.drawFrom(q.S, q.sB, rng); sk += b[0]; sr += b[1]; }
  check('mean keep-bid of the draw (paper units)', sk / N, q.meanB[0], 0.03); check('mean raid-bid of the draw', sr / N, q.meanB[1], 0.03);
  // a Berlin farmer against this Marlow, week one, lands on the QRE's outcome shares
  var rng2 = M.makeRng(11);
  for (i = 0; i < N; i++) { var a = M.drawFrom(q.S, q.sA, rng2), bb = M.drawFrom(q.S, q.sB, rng2); var o = M.outcome(a, bb); if (!o.raid && o.keep) peace++; }
  check('two lab-like farmers, week one: both dogs home (UL) share', peace / N, 0.59, 0.02);
  console.log('   (the lab itself: UL 51% in PD High over all periods, Table 3; the QRE fit is to periods 15–28)');
})();

console.log('== 6. Sausages: the screen\'s numbers are the paper\'s times two');
var t = M.weekTable(M.CONFIG.WEEKS[0]);
same('rich week, both home: 8 and 8', t.stayStay.join(','), '8,8'); same('rich week, Biscuit raids: 12 and 0', t.biscuitRaids.join(','), '12,0'); same('rich week, both raid: 2 and 2', t.bothRaid.join(','), '2,2');
same('rich week pocket: 12', M.pocketS(M.CONFIG.WEEKS[0]), 12); same('dry week pocket: 10', M.pocketS(M.CONFIG.WEEKS[4]), 10); same('snow pocket: 6', M.pocketS(M.CONFIG.WEEKS[6]), 6); same('truffle pocket: 20', M.pocketS(M.CONFIG.WEEKS[7]), 20);
var rw = M.raidWorth(M.CONFIG.WEEKS[0]);
same('rich: a raid is worth 4 more to Marlow than staying (12 against 8)', rw.marlow, 4); same('rich: a raid by Biscuit costs Marlow 8', rw.marlowLoss, 8);
var ln = M.labNumbers('rich');
check('lab median keep-bid in sausages (1.80 × 2)', ln.keepS, 3.6, 1e-9); check('lab median raid-bid in sausages (1.02 × 2)', ln.raidS, 2.04, 1e-9);

console.log('== 7. A whole season runs, and the larder is the sum of the weeks');
(function () {
  var s = M.newSeason(4821), sum = 0;
  while (!M.seasonOver(s)) { var r = M.whistle(s, [3, 3]); sum += r.netS; if (r.grassS - r.paidS !== r.netS) { fails++; console.log('FAIL week arithmetic'); } }
  n++; same('8 weeks played', s.history.length, 8); check('larder = sum of weekly nets', s.larder, sum, 0);
  same('a week\'s returned pile = promises not paid', s.history[0].returnedS, (s.history[0].raid ? 0 : 3) + (s.history[0].keep ? 0 : 3));
})();

console.log('');
console.log(fails === 0 ? 'ALL ' + n + ' CHECKS PASSED' : fails + ' of ' + n + ' CHECKS FAILED');
process.exit(fails === 0 ? 0 : 1);
