// Calibration check for The Clockwork Couple. Runs mechanism.js (the only copy) against the paper's
// equations and reported numbers. node calibration.js ; exits 1 on any failure.
'use strict';
const M = require('./mechanism.js'), C = M.CONFIG;
let fails = 0, n = 0;
function ok(cond, label) { n++; if (!cond) fails++; console.log((cond ? 'PASS  ' : 'FAIL  ') + label); }
const near = (a, b, tol) => Math.abs(a - b) <= tol;
const sum = a => a.reduce((x, y) => x + y, 0);
const beta1 = sum(C.daily.map(k => C.care[k])), beta2 = C.care.fix;

console.log('== 1. The paper\'s couple against the paper\'s closed forms (Lemma 1, eqs. 5-6; Theorem 1, eqs. 10-12) ==');
const P = M.paperCouple();
for (const reg of ['A', 'B', 'LAW']) {
  const s = M.solve(P, reg), R = M.REGIMES[reg];
  const him = beta2 / C.payHim;                                   // eq. (5)/(10): beta_2 / (w_m + rho_m2), rho_m2 = 0
  const her = Math.min(beta1 / R.payHer, C.T - R.law);            // eq. (6): min{ beta_1 / (w_f + rho_f1), M_L }
  ok(near(s.himMin, him * 60, 1e-6), `${reg}: his housework = beta2/w_m = ${him * 60} min (got ${s.himMin.toFixed(3)})`);
  ok(near(s.herMin, her * 60, 1e-6), `${reg}: her housework = min(beta1/w_f, T-K) = ${her * 60} min (got ${s.herMin.toFixed(3)})`);
  ok(s.rows.every(r => (C.daily.includes(r.chore) ? r.him === 0 && r.her > 0 : r.her === 0 && r.him > 0)), `${reg}: separate spheres, h_f2 = h_m1 = 0 (Prop. 1 (i))`);
}
{ const a = M.solve(P, 'A'), b = M.solve(P, 'B'), l = M.solve(P, 'LAW');
  ok(a.himMin === b.himMin && b.himMin === l.himMin, 'Prop. 1 (iii): his time allocation identical across household types and with the law');
  ok(a.herMin > b.herMin, 'Prop. 1 (ii): without the law her housework falls with her wage');
  ok(near(l.herMin, b.herMin, 1e-6), 'p. 17: with K = l_f^B the low-wage couple under the law keeps the dual-earner allocation');
  ok(b.himMin < b.herMin && b.himJobMin > b.herJobMin, 'Sec. 4.2: with equal wages he still does less housework and more paid work (gamma1 > gamma2)');
  const c = M.solve(P, 'C');
  ok(near(c.herMin - b.herMin, 90, 1e-6) && c.himMin === b.himMin, 'fn. 18: a rise in gamma_1 alone adds 90 min to her and nothing to him');
}

console.log('== 2. Lemma 1, conditions (3) and (4), for the paper\'s couple and its custom twin, per chore ==');
for (const [name, S] of [['experience', P], ['custom', M.twin(P)]]) for (const reg of ['A', 'B', 'LAW']) {
  const R = M.REGIMES[reg], ML = C.T - R.law; let good = true;
  for (const k of C.chores) {
    const lh = M.loadHoursOf(S.experience[k]), mi = M.mindOf(S.custom[k]);
    const cf = 1 / lh.her, cm = 1 / lh.him, wf = R.payHer, wm = C.payHim;
    if (C.daily.includes(k)) { // (3), her sphere, chore by chore: max{beta1/M_L, w_f+rho_f1} <= (c_f1/c_m1)(w_m+rho_m1)
      if (!(Math.max(beta1 / ML, wf + mi.her) <= (cf / cm) * (wm + mi.him) + 1e-12)) good = false;
    } else {                   // (4): beta2/M_L < w_m+rho_m2 <= (c_m2/c_f2)((rho_f2-rho_f1)+max{beta1/M_L, w_f+rho_f1})
      if (!(beta2 / ML < wm + mi.him && wm + mi.him <= (cm / cf) * (mi.her + Math.max(beta1 / ML, wf)) + 1e-12)) good = false;
    }
  }
  ok(good, `${name} couple, ${reg}: conditions (3) and (4) hold`);
}

console.log('== 3. Every couple the player can set, every regime: the solver\'s day is an equilibrium of Appendix A.1 (Kuhn-Tucker) ==');
let outside = 0;
function kkt(S, reg) {   // independent of solve(): checks the first-order conditions of A.1 for both partners
  const s = M.solve(S, reg), R = M.REGIMES[reg], cap = C.T - R.law; let worst = 0;
  if (s.outside) { if (reg !== 'LAW') return 1; outside++; return 0; }
  const herH = sum(s.rows.map(r => r.her)), himH = sum(s.rows.map(r => r.him));
  if (herH > cap + 1e-7 || himH > cap + 1e-7) return 1;
  // multipliers: her mu from any chore she does; his from any he does (0 if day not full)
  const muOf = (who) => { let mu = 0; const H = who === 'her' ? herH : himH;
    if (H < cap - 1e-7) return 0;
    for (const r of s.rows) { const h = r[who]; if (h > 1e-9) { const c = 1 / (who === 'her' ? r.loadHer : r.loadHim);
      const w = who === 'her' ? R.payHer + r.mindHer : C.payHim + r.mindHim; mu = Math.max(mu, r.care * c / r.loads - w); } }
    return Math.max(0, mu); };
  for (const who of ['her', 'him']) { const mu = muOf(who);
    for (const r of s.rows) { const c = 1 / (who === 'her' ? r.loadHer : r.loadHim), w = who === 'her' ? R.payHer + r.mindHer : C.payHim + r.mindHim;
      const gap = r.care * c / r.loads - w - mu;          // beta_k c_ik / b_k - rho_ik - w_i - mu_i0
      if (r[who] > 1e-9) worst = Math.max(worst, Math.abs(gap)); else worst = Math.max(worst, gap); } }
  return worst;
}
{ let worst = 0, count = 0; const L = [-2, -1, 0, 1, 2];
  for (const a of L) for (const b of L) for (const c of L) for (const d of L)
    for (const e of L) for (const f of L) for (const g of L) for (const h of L) {
      const S = M.blank(); [a, b, c, d].forEach((v, i) => S.experience[C.chores[i]] = v); [e, f, g, h].forEach((v, i) => S.custom[C.chores[i]] = v);
      for (const reg of ['A', 'B', 'LAW']) { worst = Math.max(worst, kkt(S, reg)); count++; }
      S.baby = { cook: true, clean: true, shop: true, fix: (a + e) % 2 === 0 }; worst = Math.max(worst, kkt(S, 'C')); count++;
    }
  ok(worst < 1e-6, `${count} days checked (625 experience x 625 custom settings, 4 regimes): largest Kuhn-Tucker violation ${worst.toExponential(2)}; ${outside} law-days flagged outside the solver (his day over-full), none in the other regimes`);
}

console.log('== 4. One sphere: with nothing between them he responds (Lemma 2) ==');
{ const B0 = M.blank(), a = M.solve(B0, 'A'), b = M.solve(B0, 'B'), l = M.solve(B0, 'LAW');
  ok(a.himMin === 0 && b.himMin > 0 && l.himMin > 0, `blank couple: his housework 0 -> ${b.himMin} (equal pay), ${l.himMin} (law): he is unresponsive only at zero`);
  const S = M.blank(); S.experience.fix = 2; const a2 = M.solve(S, 'A'), b2 = M.solve(S, 'B');
  ok(a2.himMin === 90 && b2.himMin > a2.himMin + C.tolerance, `only the repairs his, kitchen open: he moves ${a2.himMin} -> ${b2.himMin}`);
}

console.log('== 5. The record in CONFIG against the paper\'s typeset numbers ==');
{ const w = C.real.west, e = C.real.east;
  ok(near(0.78 * e.B.her + 0.22 * e.A.her, 223.78, 10), 'Fig. 2 read-offs x Table 1 shares give Table 2 women, GDR 223.78 (within 10)');
  ok(near(0.25 * w.B.her + 0.75 * w.A.her, 325.55, 10), 'same, West Germany 325.55 (within 10)');
  ok(near(w.A.her - w.B.her, 189, 5) && near(w.B.him - w.A.him, 22, 3), 'Fig. 3 note: West 1991, women -189, men +22');
  const ratio = (M.realPage('B').him - M.realPage('A').him) / (M.realPage('A').her - M.realPage('B').her);
  ok(ratio > 0 && ratio < 0.16, `pooled male response ratio ${ratio.toFixed(3)} inside Fig. 3's range (about 0.08 on average, 0.12 for West 1991)`);
  for (const pg of M.PAGES) { const j = M.judge(P, pg); ok(j.kept, `paper's couple keeps page ${pg}: her ${j.herMin} vs ${j.real.her}, him ${j.himMin} vs ${j.real.him}`); }
  for (const k of C.chores) ok((C.realChoresAll[k].her > C.realChoresAll[k].him ? 'her' : 'him') === C.realMostly[k], `Table 2 (all couples): ${k} mostly ${C.realMostly[k]}`);
  { const A = M.realPage('A'), sh = sum(C.chores.map(k => C.realChoresA[k].her)), sm = sum(C.chores.map(k => C.realChoresA[k].him));
    ok(sh === M.round5(A.her) && sm === M.round5(A.him), `page-1 chore chart adds up to the page's bars: her ${sh} = ${M.round5(A.her)}, him ${sm} = ${M.round5(A.him)}`);
    const rH = sum(C.daily.map(k => C.realChoresA[k].her)), rM = sum(C.daily.map(k => C.realChoresA[k].him));
    ok(near(rH, (305 + 335) / 2, 10) && near(C.realChoresA.fix.her, (60 + 35) / 2, 10) && near(rM, (35 + 30) / 2, 10) && near(C.realChoresA.fix.him, (60 + 35) / 2, 10),
       'and its routine / non-routine split is within 10 min of the Fig. A.4 read-offs for male-breadwinner homes');
    const t = C.realChoresAll, th = t.cook.her + t.clean.her + t.shop.her;
    ok(C.daily.every(k => near(C.realChoresA[k].her / rH, t[k].her / th, 0.03)), 'and her daily chores keep Table 2\'s proportions (within 3 points)'); }
}

console.log('== 6. Which couples keep the pages (all 390,625 settings; baby as the paper has it, daily chores only) ==');
let keepers = [];
{ const L = [-2, -1, 0, 1, 2]; let keepA = 0, keepAB = 0;
  for (const a of L) for (const b of L) for (const c of L) for (const d of L)
    for (const e of L) for (const f of L) for (const g of L) for (const h of L) {
      const S = M.blank(); [a, b, c, d].forEach((v, i) => S.experience[C.chores[i]] = v); [e, f, g, h].forEach((v, i) => S.custom[C.chores[i]] = v);
      const A = M.judge(S, 'A'); if (!A.kept) continue; keepA++;
      const B = M.judge(S, 'B'); if (!B.kept) continue; keepAB++; keepers.push(S);
    }
  console.log(`      keep page A: ${keepA}; keep A and B: ${keepAB}`);
  ok(keepers.every(S => { const b = M.solve(S, 'B'); return b.rows.every(r => r.doer === C.realMostly[r.chore]); }),
     'every couple that keeps A and B has fully separate spheres at equal pay: daily chores hers alone, repairs his alone');
  ok(keepers.every(S => Math.abs(M.solve(S, 'B').himMin - M.solve(S, 'A').himMin) < 1e-9), 'and in every one of them his housework does not move at all between the two pages');
  ok(keepers.every(S => { const T = M.blank(); T.experience = S.experience; T.custom = S.custom; C.daily.forEach(k => T.baby[k] = true); return M.judge(T, 'C').kept; }),
     'and every one of them keeps the baby page once the baby adds to the daily chores');
  ok(keepers.every(S => { const T = M.copy(S); C.chores.forEach(k => T.baby[k] = true); return !M.judge(T, 'C').kept; }),
     'and none keeps it if the baby adds to every chore (fn. 18: gamma_1, not beta)');
  ok(keepers.some(S => C.chores.every(k => S.custom[k] === 0)) && keepers.some(S => C.chores.every(k => S.experience[k] === 0)),
     'keepers exist by experience alone and by custom alone: the pages cannot tell the two sources apart (Sec. 4.1)');
  ok(keepers.every(S => M.judge(S, 'LAW').kept), 'every keeper also keeps the both-full-time page under the GDR\'s law');
}

console.log('== 7. Does the discovery survive the designer\'s choices? ==');
function withConfig(patch, fn) { const old = {}; for (const k in patch) { old[k] = C[k]; C[k] = patch[k]; } try { return fn(); } finally { for (const k in old) C[k] = old[k]; } }
for (const [label, patch] of [
  ['much experience = 1.2 h a load, some = 2.5', { loadHours: { plain: 3, some: 2.5, much: 1.2 } }],
  ['custom 0.5 and 8 coins', { mind: { some: 0.5, much: 8 } }],
  ['tolerance 15 min (at 10 the stylised 6 h 00 itself misses the real 6 h 12)', { tolerance: 15 }], ['tolerance 30 min', { tolerance: 30 }],
  ['care split 4/6/2 and fix 6', { care: { cook: 4, clean: 6, shop: 2, fix: 6 } }],
  ['a day of 12 hours', { T: 12 }]]) {
  withConfig(patch, () => {
    const Pc = M.paperCouple(), B0 = M.blank(), F = M.blank(); F.experience.fix = 2;
    const good = M.PAGES.every(p => M.judge(Pc, p).kept) && !M.judge(B0, 'A').kept && M.judge(F, 'A').kept && !M.judge(F, 'B').kept
      && M.PAGES.every(p => M.judge(M.twin(Pc), p).kept);
    ok(good, `${label}: paper's couple and twin keep all pages; blank fails page A; open kitchen keeps A and fails B`);
  });
}
{ // the tie rule is ours: any split of a tied chore is an equilibrium. Even the split kindest to the page fails it on "mostly" unless she does more than half by luck;
  const F = M.blank(); F.experience.fix = 2; const b = M.solve(F, 'B');
  ok(b.rows.filter(r => r.doer === 'split').length === 3, 'open kitchen at equal pay: three chores tied, so the model does not say who does them (the game says this on screen)'); }

console.log('== 8. Playing it in numbers: keys used by simple ways of playing (of ' + C.keys + ') ==');
function play(strategy) { const g = M.newGame(); let S = M.blank(), last = null;
  while (!g.over) { S = strategy(g, S, last); last = M.windUp(g, S); if (last.turned) M.turnPage(g); }
  return { keys: g.winds, kept: g.keptAll, page: g.page }; }
const fromRecord = how => (g, S, last) => { S = M.copy(S);     // reads the chore picture, closes one side at a time, strength as given
  const set = (k, v) => { if (how.layer === 'experience') S.experience[k] = v; else S.custom[k] = v; };
  if (g.page === 0) { if (!last) set('fix', how.first); else set('fix', 2); }
  if (g.page === 1) { if (how.kitchenAtOnce || (last && !last.turned)) C.daily.forEach(k => set(k, -how.kitchen)); else set('cook', -how.kitchen); }
  if (g.page === 2) { if (!last || last.turned) C.chores.forEach(k => S.baby[k] = how.babyAll); else { C.daily.forEach(k => S.baby[k] = true); S.baby.fix = false; } }
  return S; };
const table = [
  ['reads the chores, experience, strong at once', fromRecord({ layer: 'experience', first: 2, kitchen: 2, kitchenAtOnce: true, babyAll: false })],
  ['experience, gentle first (a bit), one chore at a time', fromRecord({ layer: 'experience', first: 1, kitchen: 1, kitchenAtOnce: false, babyAll: true })],
  ['custom, gentle first, baby adds to everything', fromRecord({ layer: 'custom', first: 1, kitchen: 1, kitchenAtOnce: true, babyAll: true })],
  ['never touches the kitchen (only his chore)', (g, S) => { S = M.copy(S); S.experience.fix = 2; return S; }],
  ['fairness first: nothing between them, ever', (g, S) => S],
  ['mirror: gives him the kitchen, her the repairs', (g, S) => { S = M.copy(S); C.daily.forEach(k => S.experience[k] = 2); S.experience.fix = -2; return S; }],
];
for (const [label, st] of table) { const r = play(st); console.log(`      ${label}: ${r.kept ? 'kept all three with ' + r.keys + ' keys' : 'out of keys on page ' + (r.page + 1)}`); }
{ let seed = 7, rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, wins = 0, N = 2000;
  for (let i = 0; i < N; i++) { const r = play((g, S) => { S = M.copy(S); const k = C.chores[Math.floor(rnd() * 4)];
      if (g.page === 2 && rnd() < 0.5) S.baby[k] = !S.baby[k]; else S.experience[k] = Math.floor(rnd() * 5) - 2; return S; }); if (r.kept) wins++; }
  console.log(`      random fiddler (one switch a key): keeps all three in ${wins} of ${N} games`);
  ok(wins < N * 0.05, 'the pages are not kept by fiddling'); }
ok(play(table[0][1]).kept && play(table[1][1]).kept && play(table[2][1]).kept, 'the three ways of reading the record all finish inside the keys');
ok(!play(table[3][1]).kept && !play(table[4][1]).kept && !play(table[5][1]).kept, 'the three ways the paper says are wrong all run out of keys');

console.log(`\n${n - fails} of ${n} checks passed` + (fails ? `, ${fails} FAILED` : ''));
process.exit(fails ? 1 : 0);
