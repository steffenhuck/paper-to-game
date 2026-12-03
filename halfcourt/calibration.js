// Calibration check for Half a Court. Runs mechanism.js (the same file the HTML embeds) against the paper.
// node calibration.js  -> prints the report and exits non-zero if any check fails. build.py writes it to calibration-result.txt.
'use strict';
const H = require('./mechanism.js');
const C = H.CONFIG;
const lines = []; let fails = 0;
function check(name, ok, detail) { lines.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '\n      ' + detail : ''}`); if (!ok) fails++; }
function head(s) { lines.push('\n## ' + s); }
const close = (x, y, tol) => Math.abs(x - y) <= tol;
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const f2 = x => x.toFixed(2);

// temporarily change CONFIG (and the payoff table) for a test, then restore
function withConfig(patch, fn) {
  const saved = {}, savedPay = JSON.parse(JSON.stringify(H.PAY));
  for (const k of Object.keys(patch)) { saved[k] = JSON.parse(JSON.stringify(C[k])); }
  for (const k of Object.keys(patch)) {
    if (typeof patch[k] === 'object' && !Array.isArray(patch[k])) Object.assign(C[k], patch[k]); else C[k] = patch[k];
  }
  Object.assign(H.PAY, H.payoffs(C.paper.a));
  try { return fn(); } finally {
    for (const k of Object.keys(saved)) { if (typeof saved[k] === 'object' && !Array.isArray(saved[k])) Object.assign(C[k], saved[k]); else C[k] = saved[k]; }
    Object.assign(H.PAY, savedPay);
  }
}
const seedsFrom = (start, n) => Array.from({ length: n }, (_, i) => start + i);

lines.push('Half a Court — calibration check against Bohnet, Frey & Huck (2001), APSR 95(1)');
lines.push(`mechanism: mechanism.js; tolerances stated per check; seeds stated per check`);

// ---------------------------------------------------------------
head('1. Payoffs: Figure 1 and Appendix C');
const P = C.paper;
check('Fig. 1 parameter conditions: b < 1 + a, a >= c, ac < b',
  P.b < 1 + P.a && P.a >= P.c && P.a * P.c < P.b, `b=${P.b} a=${P.a} c=${P.c}`);
check('Fig. 1 conditions also hold for the experiment\'s a = .3',
  P.b < 1 + P.aExperiment && P.aExperiment >= P.c && P.aExperiment * P.c < P.b);
const exp = H.payoffs(P.aExperiment);
const appC = { pass: [5, 5], kept: [15, 15], caught: [15, 12], escaped: [2, 25] }; // App. C in dimes: 50c, $1.50, $1.50/$1.20, 20c/$2.50
check('with a = .3 the coins are exactly App. C\'s cents / 10 (exact)',
  JSON.stringify(exp) === JSON.stringify(appC), `game ${JSON.stringify(exp)}  App. C ${JSON.stringify(appC)}`);
const u = C.coins.unit, o = C.coins.outside;
const fig1 = { pass: [0, 0], kept: [1, 1], caught: [1, 1 - P.c], escaped: [-P.a, 1 + P.b] };
const okMap = Object.keys(fig1).every(k => fig1[k].every((v, i) => close(o + u * v, H.PAY[k][i], 1e-9)));
check('game coins = 5 + 10 x Fig. 1 payoffs with a = .5 (exact)', okMap, `PAY ${JSON.stringify(H.PAY)}`);

// ---------------------------------------------------------------
head('2. Proposition 1: who breaches, who enters');
const tBreach = P.b / (P.b + P.c), tEnter = P.a / (1 + P.a);
let okBreach = true, okEnter = true, okH = true;
for (let i = 0; i <= 1000; i++) {
  const p = i / 1000;
  if (Math.abs(p - tBreach) > 0.0015 && H.crookRuns(p) !== (p < tBreach)) okBreach = false;
  if (Math.abs(p - tEnter) > 0.0015 && H.crookRuns(p) && H.paperTrusts(2, 0, p) !== (p > tEnter)) okEnter = false;
  for (let look = 0; look < 3; look++) if (!H.paperTrusts(look, C.skippers, p)) okH = false;
}
check(`an M (crook) breaches iff p < b/(b+c) = ${f2(tBreach)} (grid of 1001 p, +-.0015 at the boundary)`, okBreach);
check(`a first mover enters against a known M iff p > a/(1+a) = ${f2(tEnter)} (lamps 0: posterior 0)`, okEnter);
check('a first mover always enters against a known H (lamps 10: posterior 1)', okH);
const regime = name => { const p = H.courtP(name); return p > tBreach ? 'high' : p > tEnter ? 'medium' : 'low'; };
check('Table 3\'s courts fall in the paper\'s three regimes: strong .9 high, half .5 medium, weak .1 low',
  regime('strong') === 'high' && regime('half') === 'medium' && regime('weak') === 'low',
  `strong ${regime('strong')}, half ${regime('half')}, weak ${regime('weak')}`);
check('card deck shows p in tenths: 9, 5, 1 red cards of 10',
  H.redCards('strong') === 9 && H.redCards('half') === 5 && H.redCards('weak') === 1);

// ---------------------------------------------------------------
head('3. Proposition 2: expected earnings by type under perfect recognition (paper units)');
function earn(p) { // a first mover who knows the type: enters iff it pays; returns second movers' payoff per meeting in Fig. 1 units
  const runs = p < tBreach;
  const mEnter = runs ? (p > tEnter) : true;
  const M = !mEnter ? 0 : runs ? p * (1 - P.c) + (1 - p) * (1 + P.b) : 1;
  return { H: 1, M };
}
const eH = earn(.9), eM = earn(.5), eL = earn(.1);
check('high p (.9): H and M earn the same (1, 1): no crowding', close(eH.H, eH.M, 1e-9), `H ${eH.H} M ${eH.M}`);
check('medium p (.5): M earns 1 + b - p(b+c) = 1.35 > H 1: crowding out', close(eM.M, 1.35, 1e-9) && eM.M > eM.H, `H ${eM.H} M ${f2(eM.M)}`);
check('low p (.1): M earns 0 (not trusted) < H 1: crowding in', eL.M === 0 && eL.H === 1, `H ${eL.H} M ${eL.M}`);

function constantRun(court, seeds, start) {
  const sched = Array(8).fill(court), ends = [], mono = [];
  return withConfig(start !== undefined ? { startHonest: start } : {}, () => {
    for (const s of seeds) {
      const g = H.simulate(s, H.STRATEGIES.paper, sched);
      const path = [C.startHonest].concat(g.log.map(r => r.lampsAfter));
      ends.push(path[path.length - 1]);
      let up = true, down = true; for (let i = 1; i < path.length; i++) { if (path[i] < path[i - 1]) up = false; if (path[i] > path[i - 1]) down = false; }
      mono.push({ up, down, flat: up && down });
    }
    return { ends, mono, start: C.startHonest };
  });
}
const perfect = { looks: { names: C.looks.names, honest: [1, 0, 0], crook: [0, 0, 1] } };
const S200 = seedsFrom(5000, 200);
withConfig(perfect, () => {
  const hi = constantRun('strong', S200), md = constantRun('half', S200), lo = constantRun('weak', S200);
  check('mechanism, perfect looks, strong court x8: no skipper ever switches (200 seeds)', hi.mono.every(m => m.flat), `mean end ${f2(mean(hi.ends))} from ${hi.start}`);
  check('mechanism, perfect looks, half court x8: honest count never rises and falls (200 seeds)', md.mono.every(m => m.down) && mean(md.ends) < md.start - 3, `mean end ${f2(mean(md.ends))} from ${md.start}`);
  check('mechanism, perfect looks, weak court x8: honest count never falls and rises (200 seeds)', lo.mono.every(m => m.up) && mean(lo.ends) > lo.start + 3, `mean end ${f2(mean(lo.ends))} from ${lo.start}`);
});

// ---------------------------------------------------------------
head('4. Appendix A: noisy signals');
{
  const hi = constantRun('strong', S200), md = constantRun('half', S200), lo = constantRun('weak', S200);
  check('game looks (.70/.25/.05 vs .05/.25/.70), strong x8: no net crowding (|mean change| < .3)', Math.abs(mean(hi.ends) - hi.start) < 0.3, `mean end ${f2(mean(hi.ends))}`);
  check('game looks, half x8: crowding out (mean end < start - 3)', mean(md.ends) < md.start - 3, `mean end ${f2(mean(md.ends))}`);
  check('game looks, weak x8: crowding in (mean end > start + 1.5)', mean(lo.ends) > lo.start + 1.5, `mean end ${f2(mean(lo.ends))}`);
  const blind = { looks: { names: C.looks.names, honest: [1 / 3, 1 / 3, 1 / 3], crook: [1 / 3, 1 / 3, 1 / 3] } };
  withConfig(blind, () => {
    const lb = constantRun('weak', S200);
    check('uninformative looks, weak x8: the result reverses (honesty crowded out, as App. A says when the signal is too poor)', mean(lb.ends) < lb.start - 1, `mean end ${f2(mean(lb.ends))} from ${lb.start}`);
  });
  // where the weak port stops: at high honest counts a shifty face becomes worth trusting
  const shiftyAt = []; for (let k = 0; k <= 10; k++) if (H.paperTrusts(2, k, H.courtP('weak'))) shiftyAt.push(k);
  const unsureAt = []; for (let k = 0; k <= 10; k++) if (H.paperTrusts(1, k, H.courtP('weak'))) unsureAt.push(k);
  lines.push(`INFO  paper's merchant under the weak court trusts: steady from ${[...Array(11).keys()].find(k => H.paperTrusts(0, k, .1))} lamps, unsure from ${unsureAt[0]} lamps, shifty from ${shiftyAt[0]} lamps; under the half and strong courts every face`);
  check('half court: the paper\'s merchant trusts every look at every lamp count (a runaway pays back often enough)',
    [...Array(11).keys()].every(k => [0, 1, 2].every(l => H.paperTrusts(l, k, .5))));
}

// ---------------------------------------------------------------
head('5. The game\'s schedule (strong 1, half 3, weak 4): the central discovery and its robustness');
function vShape(seeds, patch) {
  return withConfig(patch || {}, () => {
    const aft = [], end = [], start = C.startHonest; let v = 0;
    for (const s of seeds) {
      const g = H.simulate(s, H.STRATEGIES.paper);
      const a = g.log[3].lampsAfter, e = g.log[7].lampsAfter; aft.push(a); end.push(e);
      if (a < start && e > a) v++;
    }
    return { start, aft: mean(aft), end: mean(end), share: v / seeds.length };
  });
}
const S500 = seedsFrom(20000, 500);
const base = vShape(S500);
check('default: half-strong seasons drain honesty, weak seasons restore it (means over 500 random seeds, no floor)',
  base.aft < base.start - 1.5 && base.end > base.aft + 2, `start ${base.start}, after half ${f2(base.aft)}, end ${f2(base.end)}; V in ${(100 * base.share).toFixed(0)}% of seeds`);
const variants = [
  ['switch gap 1 coin', { switchGap: 1 }],
  ['switch gap 3 coins', { switchGap: 3 }],
  ['two switches a season', { switchesPerSeason: 2 }],
  ['start with 4 honest', { startHonest: 4 }],
  ['start with 8 honest', { startHonest: 8 }],
  ['cheated merchant keeps 2 (a = .3, the experiment)', { paper: { a: 0.3 } }],
  ['two meetings a season', { meetings: 2 }],
  ['four meetings a season', { meetings: 4 }],
  ['sharper looks .80/.15/.05', { looks: { names: C.looks.names, honest: [.80, .15, .05], crook: [.05, .15, .80] } }],
];
for (const [name, patch] of variants) {
  const r = vShape(S500, patch);
  const ok = r.aft < r.start - 0.5 && r.end > r.aft + 0.5;
  check(`robust to designer's choice: ${name}`, ok, `start ${r.start}, after half ${f2(r.aft)}, end ${f2(r.end)}; V in ${(100 * r.share).toFixed(0)}% of seeds`);
}
// Appendix A: the recovery needs looks that tell the kinds apart. A ladder from sharp to blind.
const ladder = [[.80, .15, .05], [.70, .25, .05], [.65, .25, .10], [.60, .28, .12], [.55, .30, .15], [.45, .33, .22], [1 / 3, 1 / 3, 1 / 3]];
const rec = ladder.map(h => { const r = vShape(S500, { looks: { names: C.looks.names, honest: h, crook: h.slice().reverse() } }); return { h, gain: r.end - r.aft, r }; });
rec.forEach(x => lines.push(`INFO  looks honest ${x.h.map(f2).join('/')} (crooks the reverse): after half ${f2(x.r.aft)}, end ${f2(x.r.end)}, weak-court recovery ${x.gain >= 0 ? '+' : ''}${f2(x.gain)}`));
check('the weak court\'s recovery shrinks as the looks blur, and is gone when they tell nothing (App. A: the result needs an informative signal)',
  rec.every((x, i) => i === 0 || x.gain <= rec[i - 1].gain + 0.15) && rec[rec.length - 1].gain < 0.5 && rec[1].gain > 2,
  'the discovery depends on the looks being informative; the game says so on the screen where the first lamp relights, and on the verdict');

// ---------------------------------------------------------------
head('6. The 1999 data (directions only; the game is a port, not a reconstruction)');
{
  const D = C.data;
  const shareOf = k => { const d = D[k]; return mean(d.perform.slice(3).map(x => x / d.pairs)); };
  const real = { RLLB: shareOf('RLLB'), RHLB: shareOf('RHLB'), RMLB: shareOf('RMLB') };
  const model = {};
  for (const k of ['RLLB', 'RHLB', 'RMLB']) {
    const sched = D[k].courts, sh = [];
    for (const s of S500) { const g = H.simulate(s, H.STRATEGIES.paper, sched); sh.push(mean(g.log.slice(3).map(H.keptShare))); }
    model[k] = mean(sh);
  }
  const order = o => Object.keys(o).sort((x, y) => o[y] - o[x]).join(' > ');
  lines.push(`INFO  share of pairs with a kept deal, rounds 4-9 (Fig. 2 from Table 4): real ${Object.entries(real).map(([k, v]) => k + ' ' + f2(v)).join(', ')}`);
  lines.push(`INFO  same, mechanism on the rooms' schedules (9 seasons, 500 seeds): ${Object.entries(model).map(([k, v]) => k + ' ' + f2(v)).join(', ')}`);
  check('history matters the same way: weak-all-along > strong-first > half-first under the same weak court (Fig. 2)', order(real) === order(model), `real ${order(real)}; model ${order(model)}`);
  // performance rate (kept / trusted) over the weak seasons rises, as Table 5
  const rates = [];
  for (const s of S500) { const g = H.simulate(s, H.STRATEGIES.paper, D.RMLB.courts); rates.push(g.log.slice(3).map(r => r.port.trusted ? r.port.delivered / r.port.trusted : NaN)); }
  const byRound = [0, 1, 2, 3, 4, 5].map(i => mean(rates.map(r => r[i]).filter(x => !isNaN(x))));
  const t5 = D.table5PerformanceRate;
  check('performance rate (kept / trusted) rises over the weak rounds, as Table 5 (.41 -> .77)', byRound[5] > byRound[0] + 0.05 && t5[5] > t5[0],
    `model (half-first room, rounds 4-9): ${byRound.map(f2).join(' ')}; Table 5: ${t5.map(f2).join(' ')}`);
  lines.push('INFO  the model starts higher and rises less than the lab: its first movers are choosy from the first weak round, the lab\'s learned over several (Table 6); the game shows the real rooms as they were');
  // Table 4 transcription sanity
  const ok4 = ['RLLB', 'RMLB', 'RHLB'].every(k => { const d = D[k]; return d.noTrust.every((x, i) => x + d.breach[i] + d.perform[i] === d.pairs); });
  check('Table 4 transcription: no trust + breach + perform = pairs in every round of RLLB, RMLB, RHLB', ok4);
}

// ---------------------------------------------------------------
head('7. The deal: seed floor (a floor, not a ramp)');
{
  let acc = 0; const N = 2000;
  for (let s = 1000; s < 1000 + N; s++) if (H.acceptable(s)) acc++;
  lines.push(`INFO  ${acc} of ${N} seeds pass the floor (${(100 * acc / N).toFixed(0)}%)`);
  const path = seeds => { const L = Array(8).fill(0); seeds.forEach(s => H.simulate(s, H.STRATEGIES.paper).log.forEach((r, t) => L[t] += r.lampsAfter / seeds.length)); return L; };
  const all = seedsFrom(1000, 600), ok = all.filter(H.acceptable);
  const pa = path(all), pf = path(ok), dmax = Math.max.apply(null, pa.map((x, i) => Math.abs(x - pf[i])));
  check('the floor does not reshape the port\'s average path (every season within half a skipper of all seeds)', dmax < 0.5,
    `all seeds ${pa.map(x => x.toFixed(1)).join(' ')}; dealt seeds ${pf.map(x => x.toFixed(1)).join(' ')}`);
  let dealtOk = true; const dealt = [];
  for (let i = 0; i < 300; i++) { const s = H.dealSeed(1000 + i * 29); dealt.push(s); if (!H.acceptable(s)) dealtOk = false; }
  check('dealSeed always returns an acceptable seed (300 starts)', dealtOk);
  // the floor does not decide the player's game: other strategies on dealt seeds still differ
  const pc = mean(dealt.map(s => H.simulate(s, H.STRATEGIES.paper).coins));
  const ta = mean(dealt.map(s => H.simulate(s, H.STRATEGIES.trustAll).coins));
  const so = mean(dealt.map(s => H.simulate(s, H.STRATEGIES.steadyOnly).coins));
  check('on dealt seeds the obvious mistakes still cost (trust everyone, steady only < paper\'s merchant)', ta < pc && so < pc, `paper ${pc.toFixed(0)}, trust everyone ${ta.toFixed(0)}, steady only ${so.toFixed(0)}`);
  const vTA = mean(dealt.map(s => { const g = H.simulate(s, H.STRATEGIES.trustAll); return g.log[7].lampsAfter > g.log[3].lampsAfter ? 1 : 0; }));
  lines.push(`INFO  on dealt seeds with a trust-everyone player in the seat the port still recovers in ${(100 * vTA).toFixed(0)}% of games: one merchant of ten does not decide the port`);
}

// ---------------------------------------------------------------
head('8. Determinism and the verdict\'s comparisons');
{
  let det = true, facesOk = true, replayOk = true, paperOk = true;
  for (const s of seedsFrom(3000, 150)) {
    const a = H.simulate(s, H.STRATEGIES.neverShifty), b = H.simulate(s, H.STRATEGIES.neverShifty);
    if (JSON.stringify(a.log) !== JSON.stringify(b.log)) det = false;
    const g = H.newGame(s);
    while (!H.over(g)) { const f = H.faces(g); const rec = H.playSeason(g, H.STRATEGIES.courtOnly); if (f.some((x, i) => x.look !== rec.mine[i].look)) facesOk = false; }
    if (H.replayFaces(g, H.STRATEGIES.courtOnly).coins !== g.coins) replayOk = false;
    const gp = H.simulate(s, H.STRATEGIES.paper);
    if (H.verdict(gp).paper.coins !== gp.coins) paperOk = false;
  }
  check('same port number and same choices give the same game (150 seeds)', det);
  check('the faces shown before Sail are the faces played (150 seeds)', facesOk);
  check('replaying the player\'s own rule on their faces gives their coins (150 seeds)', replayOk);
  check('when the player plays the paper\'s rule, the verdict\'s "paper\'s merchant" equals their coins (150 seeds)', paperOk);
  const d1 = JSON.stringify(H.seasonDraws(4242, 3)), g = H.newGame(4242);
  H.playSeason(g, () => true); H.playSeason(g, () => false); H.playSeason(g, () => true);
  check('a season\'s draws are fixed by port number and season, not by earlier choices', d1 === JSON.stringify(H.seasonDraws(4242, 3)));
  // the ghosts on the verdict branch from the player's own port where the court turned weak
  let branchOk = true, strongFlat = true; const endWeak = [], endHalf = [], endStrong = [];
  for (const s of seedsFrom(7000, 300)) {
    const gg = H.simulate(s, H.STRATEGIES.trustAll), v = H.verdict(gg), f = C.ghosts.from;
    for (const gh of [v.ghosts.leftHalf, v.ghosts.madeStrong]) if (gh.lamps.slice(0, f + 1).join() !== v.lamps.slice(0, f + 1).join()) branchOk = false;
    if (v.ghosts.madeStrong.lamps.slice(f).some(k => k !== v.lamps[f])) strongFlat = false;
    endWeak.push(v.end); endHalf.push(v.ghosts.leftHalf.lamps[8]); endStrong.push(v.ghosts.madeStrong.lamps[8]);
  }
  check('the verdict\'s ghosts start from the player\'s own port, lamp for lamp, up to the season the court turned weak (300 seeds)', branchOk);
  check('ghost "made strong again": nobody changes sides under the strong court (Prop. 2, high p), the port stays where it was (300 seeds)', strongFlat);
  check('ghosts order as the paper\'s policy discussion: weak court ends most honest, strong holds, half-strong drains (means, 300 seeds)',
    mean(endWeak) > mean(endStrong) && mean(endStrong) > mean(endHalf), `weak ${f2(mean(endWeak))}, made strong ${f2(mean(endStrong))}, left half-strong ${f2(mean(endHalf))}`);
}

lines.push(`\n${fails === 0 ? 'ALL CHECKS PASS' : fails + ' CHECK(S) FAIL'}`);
console.log(lines.join('\n'));
process.exit(fails ? 1 : 0);
