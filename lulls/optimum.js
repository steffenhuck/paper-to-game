// THE LAST LULL — the best possible play of the game's own menu, by backward induction.
// The value is the paper's objective (Sec. 3): expected discounted income net of the apparatus, with the safe haven v/rho
// once the opposition is gone. The menu is the game's, the same on every turn of half a year: wait; crack down (police who
// are out stay out, and only a crackdown that begins pays the call-out); crack down until the opposition is doomed; or let
// erosion take its course. Usage: node optimum.js [h] [nx] (grid step in periods, number of sizes). Writes optimum-result.txt.
const M = require('./mechanism.js'), C = M.CONFIG, G = C.game, fs = require('fs');
const h = +process.argv[2] || 0.25, NX = +process.argv[3] || 200, END = G.endT, T0 = 22, NT = Math.round((END - T0) / h), TQ = G.waitQuarters;
const xs = Array.from({ length: NX }, (_, i) => C.eps * Math.pow(0.5 / C.eps, i / (NX - 1))), lx = xs.map(Math.log);
const lean = (key, t, x, on) => { const S = M.newState(key); S.t = t; S.x = x; S.K = C.K0 - C.theta * t; S.on = !!on; if (on) S.spells.push({ t0: t, t1: null, x0: x, x1: null }); S.hist = []; S.nextSample = Infinity; return S; };
function solve(key) {
  // V0: police at home; V1: police out; VL: erosion takes its course; VF: police out and kept out to the end
  const mk = () => Array.from({ length: NT + 1 }, () => new Float64Array(NX)), V0 = mk(), V1 = mk(), VL = mk(), VF = mk();
  const at = (A, t, x) => { if (t >= END - 1e-9) return 0; const u = (t - T0) / h, j = Math.min(NT - 1, Math.floor(u + 1e-9)), a = u - j;
    const w = Math.min(NX - 1 - 1e-9, Math.max(0, (Math.log(Math.max(x, C.eps)) - lx[0]) / (lx[1] - lx[0]))), i = Math.floor(w), b = w - i;
    const f = jj => A[jj][i] * (1 - b) + A[jj][Math.min(NX - 1, i + 1)] * b; return f(j) * (1 - a) + f(j + 1) * a; };
  const run = (t, x, on) => { const S = lean(key, t, x, on), te = Math.min(END, t + TQ); let g = 0; while (!S.over && S.t < te - 1e-9 && g++ < 1e6) M.step(S, on); return S; };
  const val = (S, t, A) => Math.exp(C.rho * t) * (S.V + (S.over ? 0 : Math.exp(-C.rho * S.t - S.H) * at(A, S.t, S.x)));
  for (let j = NT - 1; j >= 0; j--) { const t = T0 + j * h;
    for (let i = 0; i < NX; i++) { const x = xs[i], W = run(t, x, false), K = run(t, x, true);   // K starts with the police out: no call-out in it
      VL[j][i] = val(W, t, VL); VF[j][i] = val(K, t, VF);
      const w = val(W, t, V0), k = val(K, t, V1);
      V1[j][i] = Math.max(w, k, VF[j][i], VL[j][i]); V0[j][i] = Math.max(w, -C.kappa + k, -C.kappa + VF[j][i], VL[j][i]); } }
  // the best play from the takeover itself, replayed with the game's own moves
  const T = M.takeover(key); let S = M.cloneState(T); S.hist = []; S.nextSample = Infinity; const path = []; let best = null, g = 0;
  const play = (R, mv) => { let q = 0; while (!R.over && R.t < END - 1e-9 && !mv.done(R) && q++ < 1e6) M.step(R, mv.on(R)); return R; };
  while (!S.over && S.t < END - 1e-9 && g++ < 300) { const k0 = Math.exp(C.rho * S.t + S.H);
    const cand = ['finish', 'letbe', 'wait', 'out'].map(n => { const R = play(M.cloneState(S), M.menuMove(S, n)), A = n === 'wait' ? V0 : n === 'out' ? V1 : null;
      return { n, R, v: (R.V - S.V) * k0 + (R.over || !A ? 0 : Math.exp(-C.rho * (R.t - S.t) - (R.H - S.H)) * at(A, R.t, R.x)) }; });
    let top = cand[0]; for (const c of cand) if (c.v > top.v + 1e-6) top = c;          // on a tie, the choice that runs to the end
    if (best === null) best = top.v; path.push(top.n); S = top.R; }
  const k0 = Math.exp(C.rho * T.t + T.H), plan = M.expect(T, st => M.planMode(st, key));
  return { key, best, played: (S.V - T.V) * k0, path, risk: 1 - Math.exp(-(S.H - T.H)), cost: C.coin * (S.bill - T.bill), plan: plan.pv / C.coin, t0: T.t };
}
const out = [], res = {};
for (const key of ['mid', 'sharp', 'dull']) { const r = solve(key); res[key] = r;
  out.push(key + ': takeover in period ' + r.t0.toFixed(1) + '; best expected value there ' + r.best.toFixed(3) + ' (the best path replayed: ' + r.played.toFixed(3) + '); the paper\'s fitted plan from there: ' + r.plan.toFixed(3) + '; risk of the best play ' + Math.round(100 * r.risk) + '%, police cost ' + r.cost.toFixed(0));
  out.push('  best play: ' + r.path.join(', ')); }
out.push('grid: step ' + h + ', sizes ' + NX);
out.push('for CONFIG.game.best: ' + JSON.stringify(Object.fromEntries(Object.entries(res).map(([k, r]) => [k, { risk: +r.risk.toFixed(3), value: +r.played.toFixed(3), path: r.path }]))));
fs.writeFileSync('optimum-result.txt', out.join('\n') + '\n'); console.log(out.join('\n'));
