// Calibration check for Ring Twice in Leipzig. Runs mechanism.js unchanged and compares it with the
// paper's reported numbers. Prints a report; exits non-zero if any check fails.
// Usage: node calibration.js > calibration-result.txt
const M = require('./mechanism.js');
const { CONFIG: C, AREAS, reconstruct, floors, wavg } = M;
let fails = 0, n = 0;
function check(name, ok, detail) { n++; if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); }
const pts = x => Math.round(100 * x);
const W = C.cohortWeights;
const A5 = [0, 1, 2, 3, 4];

console.log('Ring Twice in Leipzig — calibration against Alesina & Fuchs-Schündeln (2007), AER 97(4)\n');

// (a) Population averages reproduce the raw shares (Table A2), both sides, both years.
console.log('(a) Reconstructed averages vs raw shares saying "the state" (Table A2), points');
A5.forEach(a => {
  const R = reconstruct(a);
  const got = [wavg(R.state[0][0], W), wavg(R.state[0][1], W), wavg(R.state[1][0], W), wavg(R.state[1][1], W)];
  const want = [C.westState97[a], C.eastState97[a], C.westState02[a], C.eastState02[a]];
  const err = got.map((g, i) => Math.abs(g - want[i]));
  // 1997 values are anchored (tolerance 0.5 point); 2002 values are predicted by Table 3's year terms (tolerance 3 points).
  check(`${AREAS[a].short}: W97 ${pts(got[0])}/${pts(want[0])}, E97 ${pts(got[1])}/${pts(want[1])}, W02 ${pts(got[2])}/${pts(want[2])}, E02 ${pts(got[3])}/${pts(want[3])}`,
    err[0] < 0.005 && err[1] < 0.005 && err[2] < 0.03 && err[3] < 0.03);
});

// (b) The East effect before anchoring, at the West's levels, vs the text's 14.5–17 points (Table 1).
console.log('\n(b) East–West gap, 1997, points: Table 3 reconstruction (unanchored) and anchored, vs text 14.5–17 and raw');
A5.forEach(a => {
  const R0 = reconstruct(a, { anchorEast: false }), R = reconstruct(a);
  const g0 = 100 * (wavg(R0.state[0][1], W) - wavg(R0.state[0][0], W));
  const g = 100 * (wavg(R.state[0][1], W) - wavg(R.state[0][0], W));
  const raw = 100 * (C.eastState97[a] - C.westState97[a]);
  check(`${AREAS[a].short}: unanchored ${g0.toFixed(1)}, anchored ${g.toFixed(1)}, raw ${raw.toFixed(1)}`,
    g0 > C.textEastEffectPts[0] - 2.5 && g0 < C.textEastEffectPts[1] + 2.5 && Math.abs(g - raw) < 0.6);
});

// (c) The 1997→2002 change in the East relative to the West, vs the text's −2.3 to −6.9 points.
console.log('\n(c) Change in the East–West gap 1997→2002, points, vs text −2.3 to −6.9');
const change = [];
A5.forEach(a => {
  const R = reconstruct(a);
  const d = 100 * ((wavg(R.state[1][1], W) - wavg(R.state[1][0], W)) - (wavg(R.state[0][1], W) - wavg(R.state[0][0], W)));
  change.push(d);
  check(`${AREAS[a].short}: ${d.toFixed(1)}`, d <= C.textChangePts[1] + 1 && d >= C.textChangePts[0] - 1);
});

// (d) Linear years to close, counted from 1997, vs the text's 11–35. The text's figure comes from Table 1
// (everyone); the floors move by Table 3's East*year02 (within a birth cohort), which is smaller for families.
// So: the paper's own method from Table 1 must land in 11–35; ours is reported, and must land there for old age.
console.log('\n(d) Years from 1997 for the gap to close at the 1997–2002 pace, vs text 11–35');
A5.forEach(a => {
  const R = reconstruct(a);
  const g = 100 * (wavg(R.state[0][1], W) - wavg(R.state[0][0], W));
  const yrs = g / -change[a] * 5;
  const z = M.Phi, inv = p => { let lo = -6, hi = 6; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (z(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  const b = inv(C.westState97[a]);
  const eff = z(b + C.t1East[a]) - z(b);
  const inter = z(b + C.t1East[a] + C.t1EastX02[a]) - z(b + C.t1East[a]) ; // at the West share, year terms aside
  const yrsT1 = eff / -inter * 5;
  const ok = yrsT1 >= C.textYearsFrom1997[0] - 1.5 && yrsT1 <= C.textYearsFrom1997[1] + 1.5 && (a !== C.firstArea || (yrs >= 11 && yrs <= 35));
  check(`${AREAS[a].short}: Table 1 method ${yrsT1.toFixed(0)} years; the floors ${yrs.toFixed(0)} years (reunification + ${(yrs + 7).toFixed(0)})`, ok);
});

// (e) The youngest cohort's gap vs Figure 1's first bar (read off the figure).
console.log('\n(e) Youngest cohort (born after 1975): gap in points vs Figure 1 (read off)');
A5.forEach(a => {
  const R = reconstruct(a, { anchorEast: false });
  const g = 100 * (R.state[0][1][0] - R.state[0][0][0]);
  check(`${AREAS[a].short}: ${g.toFixed(1)} vs ${C.fig1[0][a]}`, Math.abs(g - C.fig1[0][a]) < 2.5);
});

// (f) Older cohorts vs Figure 1: same direction (the gap grows with years under the regime), smaller size.
console.log('\n(f) All cohorts: reconstruction vs Figure 1 (points), youngest → oldest. Figure 1\'s older bars are larger than');
console.log('    the coefficients reproduce at the population level; the rise is checked, the size is reported.');
A5.forEach(a => {
  const R = reconstruct(a, { anchorEast: false });
  const g = R.state[0][1].map((p, k) => 100 * (p - R.state[0][0][k]));
  const f = C.fig1.map(r => r[a]);
  const rises = g[4] > g[0] + 5 && g[3] > g[0] + 5 && f[4] > f[0];
  check(`${AREAS[a].short}: ours ${g.map(x => x.toFixed(0)).join(' ')} | fig. ${f.join(' ')} | old/young ratio ours ${(Math.max(g[3], g[4]) / Math.max(1, g[0])).toFixed(1)}`, rises);
});

// (g) Age runs opposite ways: in the West, older wants the state less (or no more); in the East, more.
console.log('\n(g) Age: West oldest minus youngest, East oldest minus youngest ("the state", points, 1997)');
A5.forEach(a => {
  const R = reconstruct(a);
  const dW = 100 * (R.state[0][0][4] - R.state[0][0][0]), dE = 100 * (R.state[0][1][4] - R.state[0][1][0]);
  check(`${AREAS[a].short}: West ${dW.toFixed(1)}, East ${dE.toFixed(1)}`, dW <= 0.5 && dE > 2 && dE - dW > 8);
});

// (h) Panel: Table 4's within-person change is smaller than Table 1's (two thirds of the narrowing).
console.log('\n(h) Same individuals (Table 4) vs everyone (Table 1): East*year02, ratio');
const ratio = A5.map(a => C.t4EastX02[a] / C.t1EastX02[a]);
check(`mean ratio ${(wavg(ratio, [1, 1, 1, 1, 1])).toFixed(2)} (text: about 0.65, "two thirds")`, Math.abs(wavg(ratio, [1, 1, 1, 1, 1]) - 0.65) < 0.05);

// (i) Floors: whole households, within half a household of the share; windows agree with the count, any seed.
console.log('\n(i) Floors and windows');
let okRound = true, okWin = true, okPanel = true;
A5.forEach(a => {
  const R = reconstruct(a), F = floors(a);
  [0, 1].forEach(y => [0, 1].forEach(s => [0, 1, 2, 3, 4].forEach(k => {
    if (Math.abs(F[y][s][k] - 10 * R.priv[y][s][k]) > 0.5 + 1e-9) okRound = false;
    for (let seed = 1; seed <= 200; seed += 7) {
      const w = M.windows(seed, a, y, s, k);
      if (w.filter(Boolean).length !== F[y][s][k]) okWin = false;
      if (y === 1) { // the same households: 1997 signers still sign when the 2002 count is at least as large
        const w97 = M.windows(seed, a, 0, s, k);
        if (F[1][s][k] >= F[0][s][k] && w97.some((v, i) => v && !w[i])) okPanel = false;
      }
    }
  })));
});
check('every floor within half a household of its share', okRound);
check('windows show exactly the floor\'s count, 29 seeds × 100 floors', okWin);
check('2002 windows keep 1997\'s signers where the count did not fall', okPanel);

// (j) The game: rules, best path by exhaustive search, and the central discovery under alternatives.
console.log('\n(j) Game logic');
function playRoute(a, r97, r02) { const g = M.newGame(a, 5); r97.forEach(([s, k]) => M.ring(g, s, k)); M.advance(g); r02.forEach(([s, k]) => M.ring(g, s, k)); return g; }
const all97 = []; [0, 1].forEach(s => [0, 1, 2, 3, 4].forEach(k => all97.push([s, k])));
const all02 = [0, 1, 2, 3, 4].map(k => [1, k]);
function combos(arr, m) { const out = []; (function rec(i, cur) { if (cur.length === m) { out.push(cur.slice()); return; } for (let j = i; j < arr.length; j++) { cur.push(arr[j]); rec(j + 1, cur); cur.pop(); } })(0, []); return out; }
A5.forEach(a => {
  let bestT = -1;
  combos(all97, 4).forEach(c97 => combos(all02, 3).forEach(c02 => { const g = playRoute(a, c97, c02); bestT = Math.max(bestT, M.total(g)); }));
  check(`${AREAS[a].short}: exhaustive best ${bestT} = best() ${M.best(a).total}`, bestT === M.best(a).total);
});
{
  const g = M.newGame(3, 1); M.ring(g, 1, 4); const again = M.ring(g, 1, 4);
  check('a floor cannot be rung twice in one year', again === null);
  const g2 = M.newGame(3, 5); all97.slice(0, 4).forEach(([s, k]) => M.ring(g2, s, k));
  const waits = g2.phase === 'between' && g2.year === 0 && M.ring(g2, 1, 4) === null;
  M.advance(g2);
  check('after four bells the round waits for the sheet to be torn, then 2002 opens Leipzig only', waits && g2.year === 1 && M.ring(g2, 0, 0) === null && M.canRing(g2, 1, 0));
  const g3 = playRoute(3, all97.slice(0, 4), all02.slice(0, 3));
  check('after three 2002 bells the game ends; verdict in the aim\'s units', g3.phase === 'end' && typeof M.verdict(g3).total === 'number');
}

// The central discovery: in Leipzig the top floor signs clearly less than in Hanover (by 2+ households),
// the ground floors are within one household, and Leipzig's floors fall with age. Under alternatives.
console.log('\n(k) The discovery under alternative assumptions (old age, 1997 floors West | East, youngest → oldest)');
const alts = [
  ['as built (Table 3, Table 2 West slope, anchored)', {}],
  ['no West age slope', { westSlope: false }],
  ['Table 2 linear East × age instead of Table 3 cohorts', { gaps: 'table2' }],
  ['Figure 1 bars instead of Table 3', { gaps: 'fig1' }],
  ['equal cohort weights', { weights: [1, 1, 1, 1, 1] }],
  ['unanchored East', { anchorEast: false }],
];
alts.forEach(([name, o]) => {
  const F = floors(3, o);
  const ok = F[0][0][4] - F[0][1][4] >= 2 && Math.abs(F[0][0][0] - F[0][1][0]) <= 1 && F[0][1][4] < F[0][1][0] && F[1][1][4] < F[1][1][0];
  check(`${name}: W ${F[0][0].join(' ')} | E ${F[0][1].join(' ')} | E02 ${F[1][1].join(' ')}`, ok);
});
// And for the four replay plans, as built.
console.log('\n(l) The replay plans, as built (1997 West | East | Leipzig 2002, youngest → oldest)');
[4, 1, 2, 0].forEach(a => {
  const F = floors(a);
  const ok = F[0][0][4] > F[0][1][4] && wavg(F[0][1], W) < wavg(F[0][0], W);
  check(`${AREAS[a].short}: W ${F[0][0].join(' ')} | E ${F[0][1].join(' ')} | E02 ${F[1][1].join(' ')}`, ok);
});

console.log(`\n${n - fails} of ${n} checks pass.`);
process.exit(fails ? 1 : 0);
