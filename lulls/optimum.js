// THE LAST LULL — the best possible play of the game's own menu, by backward induction.
// The value is the paper's objective (Sec. 3): expected discounted income net of the apparatus, with the safe haven v/rho
// once the opposition is gone. The menu is the game's: every half year wait or crack down (until 10, until 5, or for half
// a year); in the last quiet wait, crack down for half a year, crack down until they are finished, or let it be.
// Usage: node optimum.js [h] [nx]   (grid step in periods, number of sizes). Writes optimum-result.txt.
const M = require('./mechanism.js'), C = M.CONFIG, G = C.game, fs = require('fs');
const h = +process.argv[2] || 0.25, NX = +process.argv[3] || 90, END = G.endT, T0 = 22, NT = Math.round((END - T0) / h);
const xs = Array.from({ length: NX }, (_, i) => C.eps * Math.pow(0.5 / C.eps, i / (NX - 1))), lx = xs.map(Math.log);
const lean = (key, t, x, on) => { const S = M.newState(key); S.t = t; S.x = x; S.K = C.K0 - C.theta * t; S.on = !!on; if (on) S.spells.push({ t0: t, t1: null, x0: x, x1: null }); S.hist = []; S.nextSample = Infinity; return S; };
function solve(key) {
  const tOf = j => T0 + j * h;                                  // layer j is time tOf(j); layer NT is the end
  const mk = () => Array.from({ length: NT + 1 }, () => new Float64Array(NX));
  const V = mk(), VL = mk(), VF = mk(), LAST = Array.from({ length: NT + 1 }, () => new Uint8Array(NX)), ACT = Array.from({ length: NT + 1 }, () => new Array(NX));
  const at = (A, t, x) => {                                      // bilinear in time and log size; beyond the end nothing is left
    if (t >= END - 1e-9) return 0; const u = (t - T0) / h, j = Math.min(NT - 1, Math.floor(u + 1e-9)), a = u - j;
    const w = Math.min(NX - 1 - 1e-9, Math.max(0, (Math.log(Math.max(x, C.eps)) - lx[0]) / (lx[1] - lx[0]))), i = Math.floor(w), b = w - i;
    const f = (jj) => A[jj][i] * (1 - b) + A[jj][Math.min(NX - 1, i + 1)] * b; return f(j) * (1 - a) + f(j + 1) * a; };
  // one move from (t, x) with the police at home: returns what it pays (valued at t) and where it leaves the regime
  const run = (t, x, on, done, startOn) => { const S = lean(key, t, x, startOn); let g = 0; while (!S.over && S.t < END - 1e-9 && !done(S) && g++ < 1e6) M.step(S, on); return S; };
  const val = (S, t, A) => Math.exp(C.rho * t) * (S.V + (S.over ? 0 : Math.exp(-C.rho * S.t - S.H) * at(A, S.t, S.x)));
  const home = S => { if (!S.over && S.on) M.step(S, false); return S; };
  for (let j = NT - 1; j >= 0; j--) { const t = tOf(j);
    for (let i = 0; i < NX; i++) { const x = xs[i];
      const tw = Math.min(END, t + G.waitQuarters);
      const W = run(t, x, false, S => S.t >= tw - 1e-9), O = run(t, x, true, S => S.t >= tw - 1e-9), Oon = run(t, x, true, S => S.t >= tw - 1e-9, true);
      VL[j][i] = val(W, t, VL);                                  // let it be: wait, and wait again
      VF[j][i] = val(Oon, t, VF);                                // police already out, kept out until the opposition is finished
      { const R = lean(key, t, x, false); let prev = x, ok = false, g = 0; while (!R.over && g++ < 1e6) { M.step(R, false); if (R.x >= G.growTo[1]) { ok = true; break; } if (R.x < prev - 1e-12) break; prev = R.x; } LAST[j][i] = ok ? 0 : 1; }
      const c = [['wait', val(W, t, V)], ['out', val(home(O), t, V)]];
      if (LAST[j][i]) { c.push(['finish', -C.kappa + VF[j][i]]); c.push(['letbe', VL[j][i]]); }
      c.sort((a, b) => b[1] - a[1]); V[j][i] = c[0][1]; ACT[j][i] = c[0][0]; }
    // second pass on this layer: "crack down until", which may end within the layer's own time step
    for (let i = 0; i < NX; i++) { const x = xs[i]; if (LAST[j][i]) continue;
      for (const l of G.pressTo) if (x > l + 0.005) { const P = home(run(t, x, true, S => S.x <= l)), v = val(P, t, V); if (v > V[j][i]) { V[j][i] = v; ACT[j][i] = 'press:' + l; } } } }
  // the value and the best play from the takeover itself
  const T = M.takeover(key), opts = (S) => { const t = S.t, x = S.x, tw = Math.min(END, t + G.waitQuarters), last = !M.preview(S, M.moveGrow(G.growTo[1])).reached;
    const c = [['wait', M.moveWait(tw)], ['out', M.moveOut(tw)]]; if (last) { c.push(['finish', M.moveFinish(1)]); c.push(['letbe', M.moveLetBe()]); } else for (const l of G.pressTo) if (x > l + 0.005) c.push(['press:' + l, M.movePress(l)]);
    return c.map(([n, mv]) => { const R = M.cloneState(S); R.hist = []; R.nextSample = Infinity; let g = 0; while (!R.over && R.t < END - 1e-9 && !mv.done(R) && g++ < 1e6) M.step(R, mv.on(R)); if (!R.over && R.on && mv.kind === 'press') M.step(R, false);
      const k = Math.exp(C.rho * S.t + S.H), pay = (R.V - S.V) * k, cont = R.over ? 0 : Math.exp(-C.rho * (R.t - S.t) - (R.H - S.H)) * at(V, R.t, R.x); return { n, R, v: pay + cont, terminal: n === 'finish' || n === 'letbe' }; }).sort((a, b) => b.v - a.v); };
  const path = []; let S = M.cloneState(T), best = null, g = 0;
  while (!S.over && S.t < END - 1e-9 && g++ < 200) { const o = opts(S); if (best === null) best = o[0].v; path.push(o[0].n); S = o[0].R; if (o[0].terminal) break; }
  const k0 = Math.exp(C.rho * T.t + T.H), played = (S.V - T.V) * k0, risk = 1 - Math.exp(-(S.H - T.H));
  const plan = M.expect(T, st => M.planMode(st, key));
  return { key, best, played, path, risk, cost: C.coin * (S.bill - T.bill), plan: (plan.state.V - T.V) * k0, t0: T.t };
}
const out = [], res = {};
for (const key of ['mid', 'sharp', 'dull']) { const r = solve(key); res[key] = r;
  out.push(key + ': best expected value at the takeover ' + r.best.toFixed(3) + ' (the best path replayed: ' + r.played.toFixed(3) + '); the paper\'s fitted plan from there: ' + r.plan.toFixed(3) + '; risk of the best play ' + Math.round(100 * r.risk) + '%, police cost ' + r.cost.toFixed(0));
  out.push('  best play: ' + r.path.join(', ')); }
out.push('grid: step ' + h + ', sizes ' + NX);
out.push('for CONFIG.game.best: ' + JSON.stringify(Object.fromEntries(Object.entries(res).map(([k, r]) => [k, { value: +r.played.toFixed(3), path: r.path }]))));
fs.writeFileSync('optimum-result.txt', out.join('\n') + '\n'); console.log(out.join('\n'));
