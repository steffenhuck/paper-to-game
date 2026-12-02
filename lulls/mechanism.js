// THE LAST LULL — mechanism. The only copy: calibration.js runs this file in Node, build.py inlines it verbatim.
// Ported from: Huck, "Why Crackdowns Come in Waves — A Model of Authoritarian Repression" (draft of 17 October 2026).
// No DOM in here. Every rule that changes an outcome lives in this file.
(function (root) {
'use strict';

var CONFIG = {
  // ---- the paper's benchmark (Appendix B, "Benchmark parameters") ----
  v: 1.5,          // flow payoff of holding power, per period            (App. B)
  g: 0.5,          // regrowth rate of the opposition, eq. (1)            (App. B)
  mbar: 0.9,       // removal at saturation, eq. (3)                      (App. B)
  rho: 0.04,       // time preference plus exogenous hazard               (App. B; 0.02 + 0.02, illustrative)
  c: 0.5,          // flow cost while the apparatus is mobilised          (App. B)
  kappa: 0.4,      // fixed cost each time the apparatus is switched on   (App. B)
  chi: 0.015,      // residual hazard while any organised opposition survives (App. B)
  dCoef: 0.3,      // D(x) = 0.3 x^2, the hazard from the opposition's strength (App. B)
  eps: 0.02,       // collapse threshold, stock and base alike            (App. B)
  K0: 0.5,         // the base at birth                                   (App. B)
  x0: 0.10,        // the opposition at birth                             (App. B)
  theta: 0.006,    // pace of consolidation, eq. (2)                      (Sec. 4.3)
  q: 2,            // detection exponent in eq. (3); 1.5 and 3 are App. B's robustness runs

  // ---- the three apparatuses of Figure 1: identical except for surveillance strength s ----
  eyes: {
    dull:  { s: 3.70, name: 'dull eyes',  paper: 'silent' },    // Fig. 1(c)
    mid:   { s: 4.76, name: 'plain eyes', paper: 'surprise' },  // Fig. 1(b), the benchmark
    sharp: { s: 5.00, name: 'sharp eyes', paper: 'sudden' }     // Fig. 1(a)
  },

  // ---- the paper's computed plan, as band rules. The paper prints the plan's dates and levels, not its
  //      trigger functions; these lines are OUR fit, found by search over this family (search.js) and then
  //      checked in calibration.js against every number the paper reports for the three histories. ----
  // strike when x >= hi0 - hiSlope*(K0 - K); stand down when x <= lo; ordinary launches only while K > wavesUntilK;
  // final: launch-and-hold once K <= finalK (null: never); finalAtTrigger: the final launch is an ordinary trigger hit.
  plan: {
    mid:   { hi0: 0.200, hiSlope: 0.080, lo: 0.044, wavesUntilK: 0.20, finalK: 0.118, finalAtTrigger: false },
    sharp: { hi0: 0.190, hiSlope: 0.040, lo: 0.044, wavesUntilK: 0.230, finalK: null, finalAtTrigger: true, finalHi: 0.174 },
    dull:  { hi0: 0.220, hiSlope: 0.060, lo: 0.060, wavesUntilK: 0.20, finalK: null, finalAtTrigger: false }
  },

  // ---- numerics and presentation (ours) ----
  dt: 0.005,       // our choice: Euler-midpoint step, in model periods
  sample: 0.1,     // our choice: the history keeps one point every tenth of a period
  coin: 10,        // our choice: the screen counts in tenths of a model unit, so the take is 15 a quarter,
                   //   the apparatus 5 a quarter while out, and a call-out 4. Ratios are the paper's v : c : kappa.
  surpriseFactor: 2,  // the paper's labelling convention: a final lull over twice the ordinary average (Sec. 4.3)
  quartersPerSecondHand: 1.0,   // our choice: clock speed while the player holds a button (one model period = one quarter on screen)
  quartersPerSecondLast: 0.8,   // our choice: the same clock in the last quiet, a little slower
  quartersPerSecondZoom: 7,     // our choice: clock speed while the staff zooms forward, and while the player lets it be
  zoomAfterWaves: 3,            // our choice: zoom forward is offered once the player has finished three crackdowns
  handWavesMax: 6               // our choice: after six crackdowns by hand the game offers the zoom in a card of its own
};

// ---------- the model ----------
function regrow(x, K, P) { return P.g * x * (1 - x / K); }                       // eq. (1)
function removal(x, s, P) { var z = Math.pow(s * x, P.q); return P.mbar * z / (1 + z); }  // eq. (3)
function hazard(x, P) { return P.chi + P.dCoef * x * x; }                          // lambda_1(x), Sec. 3
function drift(x, K, on, s, P) { return regrow(x, K, P) - (on ? removal(x, s, P) : 0); }

// The frontier K* of Proposition 3, eq. (4) (quadratic detection). Infinity when elimination is feasible at any base.
function frontier(s, P) {
  P = P || CONFIG;
  var e = P.eps, d = 1 - P.mbar * s * s * e / (P.g * (1 + s * s * e * e));
  return d <= 0 ? Infinity : e / d;
}
// The floor x_s(K): where removal and regrowth balance; a crackdown cannot press the opposition below it (Sec. 4.2).
function floorAt(K, s, P) {
  P = P || CONFIG;
  var f = function (x) { return removal(x, s, P) - regrow(x, K, P); };
  var a = 1e-6, b = Math.min(K, 0.6), n = 400, prev = a, i, x;
  if (f(a) >= 0) return 0;
  for (i = 1; i <= n; i++) {
    x = a + (b - a) * i / n;
    if (f(x) >= 0) { var lo = prev, hi = x, k; for (k = 0; k < 50; k++) { var m = (lo + hi) / 2; if (f(m) >= 0) hi = m; else lo = m; } return (lo + hi) / 2; }
    prev = x;
  }
  return b;
}

function newState(eyes, P) {
  P = P || CONFIG;
  var s = (typeof eyes === 'number') ? eyes : P.eyes[eyes || 'mid'].s;
  return { P: P, s: s, t: 0, x: P.x0, K: P.K0, on: false, over: false, cause: null,
    H: 0,            // accumulated opposition-channel hazard; exp(-H) is the chance the regime is still standing
    V: 0,            // the paper's objective accrued so far (Sec. 3, "The problem")
    billD: 0,        // the discounted bill (Sec. 4.6)
    bill: 0,         // the plain, undiscounted bill the screen shows
    launches: 0, onTime: 0,
    spells: [],      // crackdowns: {t0, t1, x0, x1}
    hist: [{ t: 0, x: P.x0, K: P.K0, on: false, H: 0 }], nextSample: P.sample };
}

// Advance by one small step with the apparatus on or off. This is the whole game: the player only chooses `on`.
function step(S, on) {
  if (S.over) return S;
  var P = S.P, dt = P.dt, L = Math.exp(-P.rho * S.t - S.H);
  if (on && !S.on) {                       // switching on costs kappa; switching off is free (Sec. 3, "Crackdowns")
    S.V -= L * P.kappa; S.billD += L * P.kappa; S.bill += P.kappa; S.launches++;
    S.spells.push({ t0: S.t, t1: null, x0: S.x, x1: null });
  }
  if (!on && S.on) { var sp = S.spells[S.spells.length - 1]; sp.t1 = S.t; sp.x1 = S.x; }
  S.on = !!on;
  var k1 = drift(S.x, S.K, on, S.s, P);
  var xm = Math.max(1e-9, S.x + 0.5 * dt * k1), Km = S.K - 0.5 * dt * P.theta;
  var k2 = drift(xm, Km, on, S.s, P);
  var lam = hazard(xm, P);
  S.V += L * (P.v - (on ? P.c : 0)) * dt;
  if (on) { S.billD += L * P.c * dt; S.bill += P.c * dt; S.onTime += dt; }
  S.H += lam * dt;
  S.x = Math.max(1e-9, S.x + dt * k2); S.K -= dt * P.theta; S.t += dt;   // eq. (2): the base erodes in every mode
  if (S.x <= P.eps || S.K <= P.eps) {      // organisational collapse, absorbing (Sec. 3, "Opposition")
    S.over = true; S.cause = (S.x <= P.eps) ? 'stock' : 'base';
    S.V += Math.exp(-P.rho * S.t - S.H) * P.v / P.rho;      // the safe haven v/rho
    if (S.on) { var s2 = S.spells[S.spells.length - 1]; s2.t1 = S.t; s2.x1 = S.x; s2.final = true; }
    S.hist.push({ t: S.t, x: S.x, K: S.K, on: S.on, H: S.H });
    return S;
  }
  if (S.t >= S.nextSample - 1e-9) { S.hist.push({ t: S.t, x: S.x, K: S.K, on: S.on, H: S.H }); S.nextSample += P.sample; }
  return S;
}
function advance(S, on, years) { var n = Math.round(years / S.P.dt), i; for (i = 0; i < n && !S.over; i++) step(S, on); return S; }

// ---------- rules that decide the mode ----------
// Standing orders: the staff repeats the player's own last strike and stand-down levels.
function ordersMode(S, orders) {
  if (S.on) return S.x > orders.low;
  return S.x >= orders.high;
}
// The paper's computed plan for one apparatus, in the band family described in CONFIG.plan.
function planMode(S, key) {
  var p = S.P.plan[key], hi = p.hi0 - p.hiSlope * (S.P.K0 - S.K);
  if (S._final) return true;
  if (p.finalK !== null && S.K <= p.finalK) { S._final = true; return true; }
  if (S.on) {
    if (S._holdToEnd) return true;
    return S.x > p.lo;
  }
  if (S.K > p.wavesUntilK) return S.x >= hi;
  if (p.finalAtTrigger && S.x >= p.finalHi) { S._final = true; return true; }
  return false;
}
function run(eyes, rule) {
  var S = newState(eyes), guard = 0;
  while (!S.over && guard++ < 1e6) step(S, rule(S));
  return S;
}
function runPlan(key) { return run(key, function (S) { return planMode(S, key); }); }
function runNever(key) { return run(key, function () { return false; }); }
function runAlways(key) { return run(key, function () { return true; }); }

// ---------- reading a finished history ----------
function survival(S) { return Math.exp(-S.H); }                 // Fig. 3's quantity: outliving the opposition
function ceiling(P) { P = P || CONFIG; return P.v / P.rho; }    // the safe haven
function share(S) { return S.V / ceiling(S.P); }                // Fig. 4's quantity
function Hat(S, t) {                                            // accumulated hazard at time t, from the history
  var h = S.hist, i; if (t <= 0) return 0;
  for (i = 1; i < h.length; i++) if (h[i].t >= t) { var a = h[i - 1], b = h[i]; return a.H + (b.H - a.H) * (t - a.t) / Math.max(1e-9, b.t - a.t); }
  return S.H;
}
// The paper's classification of a history (Sec. 4.3): 0(10)^n 1 or 0(10)^n, and the labelling convention.
function classify(S) {
  var sp = S.spells, n = sp.length, fin = n > 0 && sp[n - 1].final && S.cause === 'stock';
  var ordinary = fin ? n - 1 : n, lulls = [], i, tEnd = S.t;
  for (i = 1; i < ordinary; i++) lulls.push(sp[i].t0 - sp[i - 1].t1);       // lulls between ordinary crackdowns
  var avg = lulls.length ? lulls.reduce(function (a, b) { return a + b; }, 0) / lulls.length : null;
  var lastDown = ordinary > 0 ? sp[ordinary - 1].t1 : 0;
  var lastLull = (fin ? sp[n - 1].t0 : tEnd) - lastDown;
  var ending;
  if (!fin) ending = (n === 0) ? 'never' : 'silent';
  else if (ordinary >= 1 && avg !== null && lastLull > S.P.surpriseFactor * avg) ending = 'surprise';
  else if (ordinary >= 1 && avg === null && lastLull > S.P.surpriseFactor * (sp[0].t0)) ending = 'surprise';
  else ending = 'sudden';
  var tFinal = fin ? sp[n - 1].t0 : null;
  // where the risk was run (Sec. 4.7): the waves, the last lull, the final crackdown
  var Hw = Hat(S, lastDown), Hl = Hat(S, fin ? tFinal : tEnd) - Hw, Hf = S.H - Hw - Hl;
  return { ending: ending, ordinary: ordinary, final: fin, avgLull: avg, lastLull: lastLull, lastDown: lastDown,
    tFinal: tFinal, grind: fin ? tEnd - tFinal : 0, collapse: tEnd, cause: S.cause,
    riskShare: { waves: Hw / S.H, lull: Hl / S.H, final: Hf / S.H } };
}
// A hundred histories on the same orders: the year by which the i-th of them has fallen (deterministic quantiles,
// no dice). Those still standing when the opposition collapses are returned as null.
function hundred(S) {
  var out = [], i, j = 1, h = S.hist;
  for (i = 0; i < 100; i++) {
    var target = -Math.log(1 - (i + 0.5) / 100);
    while (j < h.length && h[j].H < target) j++;
    out.push(j < h.length ? h[j].t : null);
  }
  return out;
}
// What the screen shows: plain counts, no discounting.
function screenNumbers(S) {
  var P = S.P;
  return { year: Math.floor(S.t), standing: Math.round(100 * Math.exp(-S.H)), bill: Math.round(P.coin * S.bill),
    size: Math.round(100 * S.x), base: Math.round(100 * S.K), dangerPerThousand: Math.round(1000 * hazard(S.x, P)),
    floor: Math.round(100 * floorAt(S.K, S.s, P)) };
}

var API = { CONFIG: CONFIG, regrow: regrow, removal: removal, hazard: hazard, frontier: frontier, floorAt: floorAt,
  newState: newState, step: step, advance: advance, ordersMode: ordersMode, planMode: planMode, run: run,
  runPlan: runPlan, runNever: runNever, runAlways: runAlways, survival: survival, ceiling: ceiling, share: share,
  classify: classify, hundred: hundred, screenNumbers: screenNumbers, Hat: Hat };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.MECH = API;
})(typeof window !== 'undefined' ? window : this);
