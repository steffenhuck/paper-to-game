// Headless calibration check for THE LAST LULL. Runs mechanism.js unchanged against the numbers the paper reports.
const M = require('./mechanism.js'), C = M.CONFIG;
let pass = 0, fail = 0; const out = [];
function chk(name, got, want, tol) { const ok = Math.abs(got - want) <= tol; ok ? pass++ : fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (+got.toFixed(4)) + ', paper ' + want + ' (tol ' + tol + ')'); }
function is(name, cond, note) { cond ? pass++ : fail++; out.push((cond ? 'ok   ' : 'FAIL ') + name + (note ? ': ' + note : '')); }

out.push('== Proposition 3: the frontier (eq. 4; App. A, "The diagonal value match") ==');
[[3.70, 0.0393], [4.17, 0.0527], [4.55, 0.0763], [4.76, 0.1047], [5.00, 0.1836]].forEach(([s, k]) => chk('K*(s=' + s + ')', M.frontier(s), k, 0.001));
chk('critical surveillance s_c', Math.sqrt(C.g / (C.eps * (C.mbar - C.g * C.eps))), 5.30, 0.01);
{ let lo = 5.0, hi = 5.29; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; M.frontier(m) > C.K0 ? hi = m : lo = m; } chk('s_init, where K* = K0', lo, 5.19, 0.01); }
chk('floor meets viability at the frontier (s=4.76)', M.floorAt(M.frontier(4.76), 4.76), C.eps, 0.0003);
{ let mono = true, prev = 0; for (let K = 0.06; K <= 0.5; K += 0.02) { const f = M.floorAt(K, 4.76); if (f < prev) mono = false; prev = f; } is('the floor rises with the base (Lemma, App. A)', mono); }
is('above the frontier the floor is above viability', M.floorAt(0.5, 4.76) > C.eps, 'floor at K0 = ' + M.floorAt(0.5, 4.76).toFixed(4));

out.push('== Figure 1(b), the benchmark history (Sec. 4.3, 4.7; Table 1) ==');
const B = M.runPlan('mid'), kb = M.classify(B);
is('classified as the surprise ending', kb.ending === 'surprise');
chk('ordinary waves', kb.ordinary, 9, 0);
chk('share of the ceiling attained (Sec. 4.6)', M.share(B), 0.59, 0.01);
chk('survival through the opposition channel', M.survival(B), 0.27, 0.01);
chk('survival at the last stand-down', Math.exp(-M.Hat(B, kb.lastDown)), 0.40, 0.02);
chk('survival at the final launch', Math.exp(-M.Hat(B, kb.tFinal)), 0.30, 0.02);
chk('capacity at the final launch', C.K0 - C.theta * kb.tFinal, 0.118, 0.002);
chk('stock at the final launch', B.spells[B.spells.length - 1].x0, 0.129, 0.006);
chk('final crackdown, periods', kb.grind, 6.6, 0.3);
chk('collapse date', kb.collapse, 70.2, 0.5);
chk('last lull, periods', kb.lastLull, 14.2, 1.5);
chk('average ordinary lull', kb.avgLull, 4.33, 0.3);
chk('ordinary crackdown, periods', B.spells.slice(0, 9).reduce((a, s) => a + s.t1 - s.t0, 0) / 9, 1.5, 0.15);
chk('risk run in the waves', kb.riskShare.waves, 0.70, 0.04);
chk('risk run in the last lull', kb.riskShare.lull, 0.22, 0.04);
chk('risk run in the final crackdown', kb.riskShare.final, 0.08, 0.03);
chk('the bill as a share of the price of coexistence', B.billD / (M.ceiling() - B.V), 0.23, 0.03);
{ const cyc = M.Hat(B, B.spells[2].t0) - M.Hat(B, B.spells[1].t0); is('log-survival cost of one cycle within 0.09 to 0.11', cyc > 0.085 && cyc < 0.115, cyc.toFixed(3)); }
{ let pk = 0; B.hist.forEach(h => { if (h.t > kb.lastDown && h.t < kb.tFinal) pk = Math.max(pk, h.x); }); chk('peak of the last lull', pk, 0.159, 0.012);
  is('the last lull never regains the last ordinary trigger', pk < B.spells[8].x0, pk.toFixed(3) + ' < ' + B.spells[8].x0.toFixed(3)); }
is('launches come at falling stocks; the final one is the lowest', B.spells.every((s, i) => i === 0 || s.x0 < B.spells[i - 1].x0));

out.push('== Figure 1(a) and (c) ==');
const A = M.runPlan('sharp'), ka = M.classify(A), D = M.runPlan('dull'), kd = M.classify(D);
is('(a) classified as the sudden ending', ka.ending === 'sudden');
chk('(a) ordinary waves (Table 1, first row for a)', ka.ordinary, 8, 0);
chk('(a) collapse date', ka.collapse, 56.1, 1.0);
chk('(a) survival', M.survival(A), 0.37, 0.02);
chk('(a) capacity at the final launch', C.K0 - C.theta * ka.tFinal, 0.2262, 0.006);
is('(c) classified as the silent ending', kd.ending === 'silent');
chk('(c) ordinary waves', kd.ordinary, 8, 0);
chk('(c) collapse date (attrition)', kd.collapse, 80.0, 0.1);
chk('(c) survival', M.survival(D), 0.21, 0.02);
chk('(c) risk run in the dying tail', kd.riskShare.lull, 0.38, 0.05);
is('survival orders sudden > surprise > silent', M.survival(A) > M.survival(B) && M.survival(B) > M.survival(D));

out.push('== Sec. 4.1: cycling is the middle course ==');
['mid', 'sharp', 'dull'].forEach(k => { const p = M.share(M.runPlan(k)), n = M.share(M.runNever(k)), a = M.share(M.runAlways(k));
  is(k + ': waves beat permanent mobilisation and no mobilisation', p > a + 0.03 && p > n + 0.03, 'plan ' + p.toFixed(3) + ', always ' + a.toFixed(3) + ', never ' + n.toFixed(3)); });
{ const S = M.run('mid', s => M.ordersMode(s, { high: 0.19, low: 0.045 })), k = M.classify(S);
  is('App. B counterfactual: an unchanged containment rule stays quiet to the end', k.ending === 'silent' && k.lastLull > 25, k.ordinary + ' waves, then ' + k.lastLull.toFixed(1) + ' quiet periods'); }

out.push('== the discovery under other assumptions (App. B robustness) ==');
// App. B: other exponents move the frontier; rescaling surveillance (s = 2.27 at q = 1.5, s = 9.9 at q = 3) restores it.
[[1.5, 2.27], [3, 9.9]].forEach(([q, s]) => { const old = C.q; C.q = q; const rule = st => M.ordersMode(st, { high: 0.19, low: 0.06 });
  const p = M.run(s, rule), n = M.run(s, () => false), a = M.run(s, () => true);
  is('detection exponent ' + q + ' at s = ' + s + ': waves still beat both extremes', M.share(p) > M.share(n) && M.share(p) > M.share(a), 'waves ' + M.share(p).toFixed(3) + ', always ' + M.share(a).toFixed(3) + ', never ' + M.share(n).toFixed(3)); C.q = old; });

out.push('== the game\'s own readings ==');
{ const h = M.hundred(B), left = h.filter(x => x === null).length; chk('of a hundred histories, still standing at the end', left, 27, 1);
  const inWaves = h.filter(x => x !== null && x <= kb.lastDown).length; is('most falls come in the wave phase (Sec. 4.7)', inWaves > 50, inWaves + ' of ' + (100 - left)); }
{ const S = M.newState('mid'); M.advance(S, true, 1); M.advance(S, false, 1); M.advance(S, true, 1); chk('a call-out is charged once per switch-on', S.launches, 2, 0); chk('plain bill after two call-outs and two years out', S.bill, 2 * C.kappa + 2 * C.c, 0.01); }

out.push('== play it in numbers: ways of ruling (plain eyes) ==');
function row(name, S) { const k = M.classify(S); out.push('  ' + (name + ' '.repeat(46)).slice(0, 46) + ' keeps ' + (100 * M.share(S)).toFixed(1) + '  standing ' + Math.round(100 * M.survival(S)) + '  bill ' + Math.round(C.coin * S.bill) + '  crackdowns ' + S.launches + '  ' + k.ending + ' @' + k.collapse.toFixed(0)); }
row('the paper\'s plan', B); row('never crack down', M.runNever('mid')); row('never stand down', M.runAlways('mid'));
const band = (h, l) => M.run('mid', s => M.ordersMode(s, { high: h, low: l }));
row('jumpy: strike at 12, stop at 9', band(0.12, 0.09)); row('tidy: strike at 12, stop at 5', band(0.12, 0.05));
row('strike at 19, stop at 5 (no final blow)', band(0.19, 0.05)); row('strike at 19, press to 3', band(0.19, 0.03));
row('patient: strike at 30, stop at 5', band(0.30, 0.05)); row('strike at 19, stop early at 12', band(0.19, 0.12));
const fin = (K) => M.run('mid', s => { if (s._f || (s.K <= K && s.t > 46)) { s._f = 1; return true; } return s.K > 0.2 ? M.ordersMode(s, { high: 0.2 - 0.08 * (0.5 - s.K), low: 0.044 }) : false; });
[0.20, 0.16, 0.135, 0.118, 0.105, 0.06].forEach(K => row('waves, then the final blow at base ' + Math.round(K * 100), fin(K)));
row('opening blow in year 0, then the plan', M.run('mid', s => s.t < 1.5 ? true : M.planMode(s, 'mid')));

out.push(''); out.push(pass + ' checks passed, ' + fail + ' failed');
console.log(out.join('\n')); process.exit(fail ? 1 : 0);
