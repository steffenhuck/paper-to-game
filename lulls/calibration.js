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


out.push(''); out.push('== The game: takeover in year 7, moves, treasury (ours; CONFIG.game) ==');
{ const T = M.takeover('mid'), G = C.game;
  chk('the takeover is a whole half year on the paper\'s path: period', T.t0, 26, 1e-6); chk('the takeover: stock', T.x, 0.053, 0.002); chk('the takeover: base', T.K, 0.344, 0.001);
  const planRule = st => M.planMode(st, 'mid'), E = M.expect(T, planRule);
  chk('the plan continued from the takeover collapses when the paper says', E.tEnd, 70.2, 0.5);
  chk('its risk from the takeover on is the paper\'s survival ratio', 1 - E.risk, M.survival(B) / Math.exp(-T.H0), 0.005);
  // play the middle options to the last decision
  const S = M.cloneState(T); let rounds = 0;
  for (;;) { const pv = M.preview(S, M.moveGrow(0.18)); if (!pv.reached) break; rounds++;
    let mv = M.moveGrow(0.18); while (!mv.done(S)) M.step(S, false); mv = M.movePress(0.05); while (!mv.done(S)) M.step(S, true); M.step(S, false); }
  is('playing 18 and 5 gives four rounds before the last decision', rounds === 4, rounds + ' rounds, last decision in period ' + S.t.toFixed(1));
  is('at the takeover all three sizes can be reached', G.growTo.every(l => M.preview(T, M.moveGrow(l)).reached));
  const lb = M.preview(S, M.moveLetBe()); is('at the last decision the opposition peaks under 18 and sinks', lb.peak < 0.18 && lb.peak > 0.12, 'peak ' + lb.peak.toFixed(3) + ' in period ' + lb.tPeak.toFixed(1));
  const launchK = Math.min(S.K, M.frontier(S.s) + G.finalMargin);
  const roads = [['let it be', M.moveLetBe()], ['crack down now', M.moveFinish(1)], ['wait, then crack down', M.moveFinish(launchK)]].map(([n, mv]) => [n, M.expect(S, mv.on)]);
  roads.forEach(([n, e]) => out.push('  ' + (n + ' '.repeat(24)).slice(0, 24) + ' value from there ' + e.pv.toFixed(0) + '  risk ' + Math.round(100 * e.risk) + '  cost ' + e.cost.toFixed(0) + '  ends ' + e.tEnd.toFixed(1)));
  const evs = roads.map(r => r[1].pv); is('by the paper\'s objective letting it be and the well-timed last crackdown are worth the same within 2 percent; cracking down at once is worth less', Math.abs(evs[0] - evs[2]) / evs[2] < 0.02 && evs[1] < Math.min(evs[0], evs[2]));
  is('letting it be costs nothing and runs the most risk; cracking down now costs most and runs least', roads[0][1].cost === 0 && roads[0][1].risk > roads[2][1].risk && roads[2][1].risk > roads[1][1].risk && roads[1][1].cost > roads[2][1].cost);
  const band = (h, l) => st => (st.on ? st.x > l : (M.preview(st, M.moveGrow(0.18)).reached || st._w) && st.x >= h);
  const wav = M.expect(T, st => M.planMode(st, 'mid')).pv, nev = M.expect(T, () => false).pv, alw = M.expect(T, () => true).pv;
  is('from the takeover waves beat never and always', wav > nev && wav > alw, 'plan ' + wav.toFixed(0) + ', never ' + nev.toFixed(0) + ', always ' + alw.toFixed(0));
  is('a move\'s preview is what the move then does', (() => { const pv = M.preview(T, M.moveGrow(0.18)), R = M.cloneState(T); while (R.x < 0.18) M.step(R, false); return Math.abs(R.t - pv.tEnd) < 1e-9 && Math.abs((1 - Math.exp(-(R.H - T.H))) - pv.risk) < 1e-12; })());
  { const R = M.cloneState(T), sizes = []; for (let i = 0; i < 3; i++) { const mv = M.moveWait(R.t + G.waitQuarters); while (!mv.done(R)) M.step(R, false); sizes.push(R.x); }
    is('three half years of waiting from the takeover take the opposition to about 11, 20 and 25', Math.abs(sizes[0] - 0.11) < 0.015 && Math.abs(sizes[1] - 0.20) < 0.015 && Math.abs(sizes[2] - 0.25) < 0.015, sizes.map(x => x.toFixed(3)).join(', ')); }
  { const c0 = M.preview(S, M.moveFinish(1)).cost, R = M.cloneState(S); const mv = M.moveWait(R.t + 12); while (!mv.done(R)) M.step(R, false); const c1 = M.preview(R, M.moveFinish(1)).cost;
    is('in the last quiet a last crackdown gets cheaper with waiting', c1 < c0 - 20, 'at once ' + c0.toFixed(0) + ', after three years ' + c1.toFixed(0)); }
  { const pv = M.preview(M.cloneState((() => { const R = M.cloneState(T); const mv = M.moveWait(R.t + 4); while (!mv.done(R)) M.step(R, false); return R; })()), M.movePress(0.05)), m = M.moveMoney(C, pv.dt, pv.cost, pv.calls);
    is('a crackdown costs 4 to call out and 5 a quarter out, and the screen\'s sum adds up', pv.calls === 1 && Math.abs(pv.cost - (4 + 5 * pv.dt)) < 0.01 && m.call === 4 && m.net === m.collect - m.call - m.run, 'for ' + pv.dt.toFixed(2) + ' quarters: collect ' + m.collect + ', police ' + m.call + '+' + m.run + ', net ' + m.net); }
  { const R = M.cloneState(T), pv = M.preview(R, M.moveWait(R.t + 2)); let q = 1, h0 = R.H; for (let i = 0; i < 2; i++) { const mv = M.moveWait(R.t + 1); while (!mv.done(R)) M.step(R, false); q *= Math.exp(-(R.H - h0)); h0 = R.H; }
    is('the risk on a button is its quarterly rolls taken together', Math.abs((1 - q) - pv.risk) < 1e-9, 'half a year: ' + (100 * pv.risk).toFixed(2) + ' percent'); }
  is('dice: a certain hazard topples, none does not', M.topples(50, 0.999) && !M.topples(0, 0));
  { let n = 0, N = 200000, h = 0.0324, u; for (let i = 0; i < N; i++) { u = (i + 0.5) / N; if (M.fallMark(u) <= h) n++; } chk('one roll per half year: the regime falls with the model\'s own chance', n / N, 1 - Math.exp(-0.0324), 1e-4); }
  { const R = M.cloneState(T); let mv = M.menuMove(R, 'out'); while (!mv.done(R)) M.step(R, mv.on(R)); const l1 = R.launches; mv = M.menuMove(R, 'out'); while (!mv.done(R)) M.step(R, mv.on(R)); const pv = M.preview(M.cloneState(T), M.menuMove(T, 'out')), m = M.moveMoney(C, pv.dt, pv.cost, pv.calls);
    is('a crackdown of half a year costs 4 + 10; police who are out stay out and pay no second call-out', m.call === 4 && m.run === 10 && m.collect === 30 && R.launches === l1 && R.on === true, 'collect ' + m.collect + ', police ' + m.call + '+' + m.run); }
  for (const e of ['dull', 'sharp']) { const Te = M.takeover(e), Ee = M.expect(Te, st => M.planMode(st, e)); out.push('  ' + e + ': takeover in period ' + Te.t0.toFixed(1) + ', the plan from there: risk ' + Math.round(100 * Ee.risk) + ', cost ' + Ee.cost.toFixed(0) + ', value ' + Ee.pv.toFixed(0)); }
}


out.push(''); out.push('== The score: the paper\'s objective, and the best play of the game\'s menu (optimum.js) ==');
for (const key of ['mid', 'sharp', 'dull']) { const T = M.takeover(key), best = C.game.best[key]; let S = M.cloneState(T), W = 0, alive = 1, EW = 0;
  // replay the best play; alongside, run the treasury with interest and average its final worth over when the regime may fall
  for (const name of best.path) { const mv = M.menuMove(S, name); let g = 0;
    while (!S.over && S.t < C.game.endT - 1e-9 && !mv.done(S) && g++ < 1e6) { const on = mv.on(S), l0 = S.launches, H0 = S.H; M.step(S, on); const W1 = M.accrue(C, W, on, S.launches > l0), p = 1 - Math.exp(-(S.H - H0));
      EW += alive * p * M.endWealth(C, (W + W1) / 2, S.t, false); alive *= 1 - p; W = W1; }
  }
  EW += alive * M.endWealth(C, W, S.t, true);
  const v = (S.V - T.V) * Math.exp(C.rho * T.t + T.H), plan = M.expect(T, st => M.planMode(st, key)).pv / C.coin;
  chk(key + ': the best play replayed is worth what optimum.js found', v, best.value, 0.01);
  chk(key + ': the best play\'s chance of being toppled before the end', 1 - alive, best.risk, 0.01);
  chk(key + ': the average final treasury is the paper\'s objective with interest to the end', EW, M.bestWealth(key), M.bestWealth(key) * 0.004);
  is(key + ': the paper\'s fitted plan, free to switch at any moment, is within one percent of the menu\'s best', Math.abs(plan - best.value) / best.value < 0.01, 'plan ' + plan.toFixed(3) + ', best ' + best.value.toFixed(3) + '; the yardstick on screen: ' + Math.round(M.bestWealth(key)));
  is(key + ': the best play ends as the paper says (' + C.eyes[key].paper + ')', (key === 'dull') === (best.path[best.path.length - 1] === 'letbe')); }

out.push(''); out.push(pass + ' checks passed, ' + fail + ' failed');
console.log(out.join('\n')); process.exit(fail ? 1 : 0);
