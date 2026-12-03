// Calibration check for Enough to Tip: mechanism.js against the paper's closed forms for its illustration
// (Section 2.5), Lemma 1, Proposition 1, Proposition 2 and Corollary 1, then the game's own rules.
// node calibration.js — exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js');
var C = M.CONFIG, N = C.N;
var fails = 0, n = 0;
function check(name, ok, detail) { n++; console.log((ok ? 'ok   ' : 'FAIL ') + n + '. ' + name + (detail ? '  [' + detail + ']' : '')); if (!ok) fails++; }
function near(a, b, tol) { return Math.abs(a - b) <= (tol == null ? 1e-9 : tol); }
var rng = M.makeRng(7);
function rnd(a, b) { return a + (b - a) * rng(); }

console.log('Enough to Tip — calibration against Schweighofer-Kodritsch, Huck & Humphreys (2025), Section 2.5 illustration');
console.log('N = ' + N + ', rhoA = ' + C.rhoA + ', values uniform on [' + C.valueLo + ', ' + C.valueHi + ']\n');

// 1. m_1 = 1 − F(0) = 1/3; ten of thirty figures have a positive wish
var vals = M.values();
check('m_1 = 1 − F(0) = 1/3 (Section 2.5)', near(M.m1(), 1 / 3), M.m1().toFixed(4));
check('10 of 30 figures want the government gone (wish > 0)', vals.filter(function (e) { return e > 0; }).length === 10);
check('figures sit at the quantiles: F(e_j) = (j + 0.5)/N', vals.every(function (e, j) { return near(M.F(e), (j + 0.5) / N); }));

// 2. m_0 = ρ_D/(ρ_D + ρ_A): the two fears balance there (eq. 2)
[0.2, 0.4, 0.8].forEach(function (rhoD) {
  var m = M.m0(rhoD);
  check('m_0(ρ_D=' + rhoD + ') = ' + m.toFixed(4) + ': fearStay = fearMarch there (eq. 2)', near(M.fearStay(m), M.fearMarch(m, rhoD)));
  check('   at m_0 the line sits at the politically indifferent citizen, τ(m_0) = 0, for any σ', [0.05, 0.3, 0.9].every(function (s) { return near(M.threshold(m, s, rhoD), 0); }));
});

// 3. τ(m) of eq. (3) equals the line the game draws, random m, σ, ρ_D
var ok3 = true;
for (var i = 0; i < 2000; i++) {
  var m = rnd(0, 1), s = rnd(0.01, 0.99), r = rnd(0.05, 1.5);
  var st = s / (1 - s);
  var tau = (1 / st) * (r + C.rhoA) * (C.p(M.m0(r)) - C.p(m));
  if (!near(M.threshold(m, s, r), tau, 1e-9)) { ok3 = false; break; }
}
check('τ(m) = (ρ_D + ρ_A)(p(m_0) − p(m))/σ̃ (eq. 3) on 2000 random (m, σ, ρ_D)', ok3);
check('τ is decreasing in m (coordination incentives)', [0.05, 0.3, 0.7].every(function (s) { return M.threshold(0.2, s, 0.5) > M.threshold(0.6, s, 0.5); }));

// 4. μ(m) = 1 − F(τ(m)) (eq. 5) against the town's count, within one person
var worst = 0;
for (var i2 = 0; i2 < 2000; i2++) {
  var m2 = rnd(0, 1), s2 = rnd(0.01, 0.99), r2 = rnd(0.05, 1.5);
  var town = { sigma: s2, rhoD: r2 };
  var cnt = 0; vals.forEach(function (e) { if (M.marches(e, m2, s2, r2)) cnt++; });
  worst = Math.max(worst, Math.abs(cnt / N - M.mu(m2, s2, r2)));
}
check('town count/N within 1/N of the continuous μ(m) on 2000 random draws', worst <= 1 / N + 1e-12, 'worst gap ' + worst.toFixed(4));
check('μ is non-decreasing in m', [0.05, 0.3, 0.7].every(function (s) { var ok = true; for (var k = 1; k <= 50; k++) if (M.mu(k / 50, s, 0.5) < M.mu((k - 1) / 50, s, 0.5) - 1e-12) ok = false; return ok; }));
check('μ(m_0) = m_1 for any σ: no bandwagoning at the countervailing-coordination share', [0.05, 0.3, 0.7, 0.95].every(function (s) { return near(M.mu(M.m0(0.6), s, 0.6), M.m1()); }));

// 5. the interior equilibrium of Section 2.5 is a fixed point of μ; the existence conditions of "none attack" and "all attack"
var ok5 = true, tested = 0;
for (var i3 = 0; i3 < 3000; i3++) {
  var s3 = rnd(0.01, 0.99), r3 = rnd(0.05, 1.5);
  var ms = M.interiorStar(s3, r3);
  if (ms === null || ms <= 0 || ms >= 1) continue;
  tested++;
  if (!near(M.mu(ms, s3, r3), ms, 1e-9)) { ok5 = false; break; }
}
check('m* = (0.5σ̃ − ρ_D)/((0.5σ̃ − ρ_D) + (σ̃ − ρ_A)) is a fixed point of μ wherever interior (Section 2.5)', ok5, tested + ' cases');
var ok5b = true;
for (var i4 = 0; i4 < 3000; i4++) {
  var s4 = rnd(0.01, 0.99), r4 = rnd(0.05, 1.5), st4 = s4 / (1 - s4);
  var none = M.mu(0, s4, r4) === 0, all = M.mu(1, s4, r4) === 1;
  if (none !== (st4 <= 2 * r4 + 1e-12) || all !== (st4 <= C.rhoA + 1e-12)) { ok5b = false; break; }
}
check('"none attack" is an equilibrium iff σ̃ ≤ 2ρ_D; "all attack" iff σ̃ ≤ ρ_A (Section 2.5, Prop. 1 i)', ok5b);

// 6. Fig. 2 in words
function tp(s, r) { return M.threatCont(s, r); }
var weak = 0.2, strong = 0.8;
var fallsW = true, prev = tp(0.001, weak);
for (var s5 = 0.01; s5 / (1 - s5) < 2 * weak; s5 += 0.01) { var t5 = tp(s5, weak); if (t5 > prev + 1e-12) fallsW = false; prev = t5; }
check('weak safeguards (2ρ_D < ρ_A): the threat point falls as σ rises (Prop. 1 iii, Cor. 1)', fallsW);
check('   and reaches 0 at σ̃ = 2ρ_D: "none attack" vanishes', tp(2 * weak / (1 + 2 * weak) + 1e-6, weak) === 0 && tp(2 * weak / (1 + 2 * weak) - 1e-3, weak) < 0.01);
check('   below that, with σ̃ < ρ_A, "all attack" is the other stable equilibrium (Fig. 2 upper right)', M.mu(1, 0.25, weak) === 1);
var risesS = true; prev = tp(0.001, strong);
for (var s6 = 0.01; s6 / (1 - s6) < C.rhoA; s6 += 0.01) { var t6 = tp(s6, strong); if (t6 < prev - 1e-12) risesS = false; prev = t6; }
check('strong safeguards (2ρ_D > ρ_A): the threat point rises as σ rises (Prop. 1 iii, Cor. 1)', risesS);
check('   and for ρ_A ≤ σ̃ < 2ρ_D "none attack" is the unique equilibrium (no shock holds)', tp(0.6, strong) === Infinity && M.interiorStar(0.6, strong) === null);
var okP2 = true, p2prev = M.interiorStar(0.85, 0.05);
for (var r7 = 0.1; r7 <= 1.5; r7 += 0.05) { var x = M.interiorStar(0.85, r7); if (x === null || x > p2prev + 1e-12) okP2 = false; p2prev = x; }
check('σ̃ > max(2ρ_D, ρ_A): a unique interior equilibrium, decreasing in ρ_D (Prop. 2, stable case; Fig. 3 right)', okP2);
var okSig = true, sprev = M.interiorStar(0.70, weak);
for (var s8 = 0.71; s8 < 0.999; s8 += 0.01) { var y = M.interiorStar(s8, weak); if (y === null || y > sprev + 1e-12) okSig = false; sprev = y; }
check('   and decreasing in σ towards m_1 = 1/3 (Prop. 1 iii; Lemma 1 ii as σ → 1)', okSig && near(M.interiorStar(0.9999, weak), M.m1(), 1e-3));
check('stable interior equilibria have slope of μ below 1; the threat points above 1 (eq. 6)', (function () {
  var h = 1e-6, ok = true;
  [[0.85, 0.2], [0.85, 0.8]].forEach(function (c) { var ms = M.interiorStar(c[0], c[1]); if ((M.mu(ms + h, c[0], c[1]) - M.mu(ms - h, c[0], c[1])) / (2 * h) >= 1) ok = false; });
  [[0.05, 0.2], [0.25, 0.2], [0.05, 0.8], [0.38, 0.8]].forEach(function (c) { var ms = M.interiorStar(c[0], c[1]); if ((M.mu(ms + h, c[0], c[1]) - M.mu(ms - h, c[0], c[1])) / (2 * h) <= 1) ok = false; });
  return ok;
})());

// 7. the shipped towns
console.log('\nThe seven towns as shipped (continuous threat point from the paper; town counts from the cascade):');
console.log('town  σ     ρ_D   safeguards  threat point  first n that tips  best n  own crowd  finals n=0..30');
var expectTip = [5, 2, 14, 18, null, null, 8];
C.towns.forEach(function (t, i) {
  var th = M.threatCont(t.sigma, t.rhoD), ft = M.firstTip(t), bp = M.bestPlay(t), own = M.ownCrowd(t);
  var finals = []; for (var k = 0; k <= N; k++) finals.push(M.cascade(k, t).final);
  console.log((i + 1) + '     ' + t.sigma.toFixed(2) + '  ' + t.rhoD.toFixed(2) + '  ' + M.safeguards(t.rhoD).padEnd(10) + '  ' + (th === Infinity ? 'none (unique)' : th.toFixed(3)).padEnd(13) + ' ' + String(ft).padEnd(18) + ' ' + String(bp.n).padEnd(7) + ' ' + String(own).padEnd(9) + ' ' + finals.join(' '));
});
C.towns.forEach(function (t, i) {
  var th = M.threatCont(t.sigma, t.rhoD), ft = M.firstTip(t);
  if (th === 0 || th === Infinity) check('town ' + (i + 1) + ': no paid crowd tips it by itself (' + (th === 0 ? 'no "none attack" equilibrium' : '"none attack" unique') + ')', ft === null);
  else check('town ' + (i + 1) + ': first tipping count ' + ft + ' is within one person of 30 × threat point ' + (30 * th).toFixed(2), Math.abs(ft - Math.ceil(30 * th)) <= 1 && ft > 30 * th);
  check('   town ' + (i + 1) + ' first tipping count as the memo expects (' + expectTip[i] + ')', ft === expectTip[i]);
});
var c5 = M.cascade(N, C.towns[4]);
check('town 5: thirty paid unwind to nobody (' + c5.days.map(function (d) { return d.count; }).join('>') + ')', c5.final === 0 && c5.status === 'melted' && c5.days.length > 5);
var c6 = []; for (var k6 = 0; k6 <= N; k6++) c6.push(M.cascade(k6, C.towns[5]).final);
check('town 6: every start ends at the same crowd (' + c6[0] + ' of 30), the paper\'s unique stable equilibrium', c6.every(function (f) { return f === c6[0]; }) && near(c6[0] / N, M.interiorStar(0.85, 0.2), 1 / N));
check('town 6: bandwagoning has vanished: nobody marches or stays against their wish', M.cascade(0, C.towns[5]).fearMarchers + M.cascade(0, C.towns[5]).fearStayers <= 1);
check('town 1: the five who tip it drag the rest in by fear: on the last day 20 march against their wish', M.cascade(5, C.towns[0]).fearMarchers === 20);
check('town 3: twelve paid go home; the red ones stay home out of fear of the courts', (function () { var c = M.cascade(12, C.towns[2]); return c.final === 0 && c.fearStayers === 10; })());
check('every shipped town settles within the day cap', C.towns.every(function (t) { for (var k = 0; k <= N; k++) if (M.cascade(k, t).days.length > C.daysMax) return false; return true; }));

// 8. the books
var bt = M.bestTotal();
check('the best path is the first tipping count in every town that tips, and nobody elsewhere', C.towns.every(function (t) { var ft = M.firstTip(t); return M.bestPlay(t).n === (ft === null ? 0 : ft); }));
console.log('best total (expected, dice town at its chance): ' + bt.toFixed(2));
var fee0 = C.fee, pr0 = C.price;
C.fee = 60; C.price = 2;
check('the best crowd per town does not move under fee 60, price 2 (the threshold is the paper\'s, not the books\')', C.towns.every(function (t) { var ft = M.firstTip(t); return M.bestPlay(t).n === (ft === null ? 0 : ft); }));
C.fee = fee0; C.price = pr0;
var hits = 0, trials = 2000, chance = M.successChance(11);
for (var q = 0; q < trials; q++) { var rr = M.makeRng(1000 + q); if (M.resolve({ final: 11, status: 'stood' }, rr).success) hits++; }
check('the die: a crowd of 11 in 30 wins about 11 times in 30 over 2000 seeds', Math.abs(hits / trials - chance) < 0.03, (hits / trials).toFixed(3) + ' vs ' + chance.toFixed(3));
check('taken needs no die, melted never wins', M.resolve({ final: N, status: 'taken' }, rng).success && !M.resolve({ final: 0, status: 'melted' }, rng).success);
check('the ledger in days: the Marshal 100, courts 20 / 80 / 40', M.days(C.rhoA) === 100 && M.days(0.2) === 20 && M.days(0.8) === 80 && M.days(0.4) === 40);
check('feelings : fear parts sum to 20', [0.05, 0.25, 0.38, 0.6, 0.85].every(function (s) { var f = M.feelingsParts(s); return f.feelings + f.fear === 20 && f.feelings >= 1; }));

// ways of playing (the memo's table, on the shipped parameters)
console.log('\nWays of playing (coins cleared; the dice town at its expected value):');
var ways = {
  'optimum': function (t) { return M.bestPlay(t).n; },
  'pay nobody': function () { return 0; },
  'pay everyone (cautious)': function () { return N; },
  'pay half': function () { return 15; },
  'pay a third': function () { return 10; },
  'intuitive: caring is harder (8/16/24)': function (t) { return t.sigma < 0.2 ? 8 : t.sigma < 0.5 ? 16 : 24; },
  'over-generalised from town 2: caring is easier (8/3/1)': function (t) { return t.sigma < 0.2 ? 8 : t.sigma < 0.5 ? 3 : 1; }
};
Object.keys(ways).forEach(function (w) {
  var tot = 0, row = [];
  C.towns.forEach(function (t) { var k = ways[w](t); var v = M.expectedNet(k, t); tot += v; row.push(k + ':' + v.toFixed(0)); });
  console.log('  ' + w.padEnd(52) + row.join(' ').padEnd(44) + ' total ' + tot.toFixed(0));
});

console.log('\n' + (fails ? fails + ' FAILED of ' + n : 'all ' + n + ' checks passed'));
process.exit(fails ? 1 : 0);
