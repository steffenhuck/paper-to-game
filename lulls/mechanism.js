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
  // ---- the game (ours): the player takes over a running regime and rules it in rounds ----
  game: {
    takeoverAfterWave: 5,        // the player takes over after the paper's regime's fifth stand-down, at the next whole half year
                                 //   (benchmark: period 26, shown as the winter of year 7)
    endT: 80,                    // the game ends when the decrees have taken the last of the base: period 80, shown as the end of year 20
    // The score is the paper's objective, made visible: the treasury earns interest at rho, a throne made safe is worth
    // v/rho (375 on screen), and a toppled regime keeps its treasury, which earns interest to the end of year 20. The
    // average final treasury of any way of ruling is then the paper's value function times exp(rho * (endT - takeover)).
    // best: the best possible play of the game's own menu from the takeover, found by backward induction (optimum.js);
    //   value is the paper's objective at the takeover in the paper's units, path the play that achieves it, risk its
    //   chance of being toppled before the end.
    best: {
      mid:   { risk: 0.570, value: 23.880, path: ['wait','wait','out','wait','wait','wait','out','wait','wait','wait','out','wait','wait','wait','wait','wait','wait','wait','wait','finish'] },
      sharp: { risk: 0.426, value: 24.587, path: ['wait','wait','out','wait','wait','wait','out','wait','wait','wait','finish'] },
      dull:  { risk: 0.639, value: 23.107, path: ['wait','out','wait','wait','out','wait','wait','wait','out','letbe'] }
    },
    waitQuarters: 2,             // the game's one unit of time: a turn is half a year, two of the paper's periods, whatever the choice
    growTo: [0.12, 0.18, 0.25],  // not a rule of the game any more: sizes calibration.js uses to describe the last quiet
    // the choices, the same on every turn: wait half a year; crack down for half a year (police who are out stay out,
    // and only a crackdown that begins pays the call-out); crack down until the opposition is doomed; let erosion take its course
    finalMargin: 0.013,          // "wait, then crack down": the last crackdown starts when the base is this far above the frontier K*
                                 //   (the paper's benchmark launches at 0.118 against K* = 0.105)
    quartersPerSecond: 3.5,      // how fast a move plays out on screen
    quartersPerSecondLast: 9     // the same after the last decision
  }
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
  if (S.x <= P.eps || S.K <= P.eps + 1e-9) {   // organisational collapse, absorbing (Sec. 3, "Opposition"); the margin makes the
    S.over = true; S.cause = (S.x <= P.eps) ? 'stock' : 'base';   // base collapse fall on the step that reaches eps, not one step later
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

// ---------- the game: a takeover, moves, honest dice, a treasury that is the paper's objective ----------
function cloneState(R) {
  var c = {}, k; for (k in R) c[k] = R[k];
  c.hist = R.hist.slice(); c.spells = R.spells.map(function (sp) { var o = {}, q; for (q in sp) o[q] = sp[q]; return o; });
  return c;
}
// The regime the player inherits: the paper's plan, run from birth to its k-th stand-down. Everything before is the record.
function takeover(key) {
  var S = newState(key), P0 = S.P, k = S.P.game.takeoverAfterWave, g = 0;
  while (!S.over && g++ < 1e6) { var on = planMode(S, key); if (!on && S.on && S.spells.length === k) { step(S, false); break; } step(S, on); }
  var w = P0.game.waitQuarters, tA = Math.ceil(S.t / w - 1e-9) * w; g = 0;      // wait, as the plan does, to the next whole half year
  while (!S.over && S.t < tA - 1e-9 && g++ < 1e6) step(S, false);
  delete S._final; delete S._holdToEnd;
  S.key = key; S.t0 = S.t; S.H0 = S.H; S.bill0 = S.bill; S.n0 = S.spells.length;
  return S;
}
// A move is a rule for the apparatus and a condition that ends it.
function moveGrow(level) { return { kind: 'grow', level: level, on: function () { return false; }, done: function (S) { return S.x >= level; } }; }
function movePress(level) { return { kind: 'press', level: level, on: function () { return true; }, done: function (S) { return S.x <= level; } }; }
function moveWait(tEnd) { return { kind: 'wait', tEnd: tEnd, on: function () { return false; }, done: function (S) { return S.t >= tEnd - 1e-9; } }; }
function moveOut(tEnd) { return { kind: 'out', tEnd: tEnd, on: function () { return true; }, done: function (S) { return S.t >= tEnd - 1e-9; } }; }
function moveLetBe() { return { kind: 'letbe', on: function () { return false; }, done: function () { return false; } }; }
function moveFinish(launchK) { return { kind: 'finish', launchK: launchK, on: function (S) { return S.on || S.K <= launchK; }, done: function () { return false; } }; }
// What a move would do if the regime is not toppled on the way: the same steps the game then takes.
function preview(S0, mv) {
  var S = cloneState(S0), P = S.P, end = P.game.endT, peak = S.x, tPeak = S.t, reached = false, prev = S.x, tOn = null, g = 0;
  while (!S.over && S.t < end - 1e-9 && g++ < 1e6) {
    step(S, mv.on(S));
    if (S.on && tOn === null) tOn = S.t;
    if (S.x > peak) { peak = S.x; tPeak = S.t; }
    if (mv.done(S)) { reached = true; break; }
    if (mv.kind === 'grow' && S.x < prev - 1e-12) break;      // it has peaked under the roof and will not come back
    prev = S.x;
  }
  return { reached: reached, dt: S.t - S0.t, tEnd: S.t, risk: 1 - Math.exp(-(S.H - S0.H)), cost: P.coin * (S.bill - S0.bill),
    income: P.coin * P.v * (S.t - S0.t), calls: S.launches - S0.launches, x1: S.x, over: S.over, cause: S.cause, peak: peak, tPeak: tPeak, tOn: tOn };
}
// The paper's objective for following `rule` from here to the end, valued at this moment for a regime still standing
// (in coins), with the risk and the cost on the way.
function expect(S0, rule) {
  var S = cloneState(S0), P = S.P, end = P.game.endT, g = 0;
  while (!S.over && S.t < end - 1e-9 && g++ < 1e6) step(S, rule(S));
  return { pv: P.coin * (S.V - S0.V) * Math.exp(P.rho * S0.t + S0.H), risk: 1 - Math.exp(-(S.H - S0.H)), cost: P.coin * (S.bill - S0.bill), tEnd: S.t, cause: S.cause, state: S };
}
// The treasury over one small step: interest at rho on what is there, the take, the apparatus, a call-out at the start.
function accrue(P, W, on, launched) { return (W - (launched ? P.coin * P.kappa : 0)) * Math.exp(P.rho * P.dt) + P.coin * (P.v - (on ? P.c : 0)) * P.dt; }
// What a treasury of W at time t is worth at the end of the game. toppled: it only earns interest. safe (the opposition
// is gone): the take comes in every quarter with interest, and the throne is worth v/rho on top.
function endWealth(P, W, t, safe) {
  var f = Math.exp(P.rho * Math.max(0, P.game.endT - t));
  return W * f + (safe ? P.coin * P.v / P.rho * f : 0);       // v (f - 1) / rho of income with interest, plus v / rho
}
// The best possible play's average final treasury, in coins: the yardstick of the score (100).
function bestWealth(key, P) { P = P || CONFIG; var T = takeover(key); return P.coin * P.game.best[key].value * Math.exp(P.rho * (P.game.endT - T.t0)); }
// A named choice of the menu as a move, from this state.
function menuMove(S, name) {
  var P = S.P, tw = Math.min(P.game.endT, S.t + P.game.waitQuarters);
  if (name === 'wait') return moveWait(tw); if (name === 'out') return moveOut(tw);
  if (name === 'finish') return moveFinish(1); if (name === 'letbe') return moveLetBe();
  return movePress(+name.split(':')[1]);
}
// The dice, once every half year: the roll u is against the regime if the hazard of that half year reaches this much.
// Rolling once for the half year and falling at the moment the hazard reaches the mark is the same chance, quarter by
// quarter and day by day, as the model's own.
function fallMark(u) { return -Math.log(1 - Math.min(u, 1 - 1e-12));
}
// The money of one move, in whole coins, as the screen shows it and as the treasury books it: what power paid over the
// stretch, the call-outs, the running cost of the time out, and what is left. Rounding each part once keeps the sums on
// screen exact; against the model's own figures a move is off by less than one and a half coins.
function moveMoney(P, dt, costCoin, calls) {
  var collect = Math.round(P.coin * P.v * dt), call = Math.round(P.coin * P.kappa) * calls, run = Math.max(0, Math.round(costCoin) - call);
  return { collect: collect, call: call, run: run, net: collect - call - run };
}
// One roll of the dice for a stretch of time in which the hazard added up to h: toppled if u falls under the chance.
function topples(h, u) { return u < 1 - Math.exp(-h); }

var API = { CONFIG: CONFIG, regrow: regrow, removal: removal, hazard: hazard, frontier: frontier, floorAt: floorAt,
  newState: newState, step: step, advance: advance, ordersMode: ordersMode, planMode: planMode, run: run,
  runPlan: runPlan, runNever: runNever, runAlways: runAlways, survival: survival, ceiling: ceiling, share: share,
  classify: classify, hundred: hundred, screenNumbers: screenNumbers, Hat: Hat,
  cloneState: cloneState, takeover: takeover, moveGrow: moveGrow, moveWait: moveWait, moveOut: moveOut, movePress: movePress, moveMoney: moveMoney, moveLetBe: moveLetBe, moveFinish: moveFinish,
  preview: preview, expect: expect, accrue: accrue, endWealth: endWealth, bestWealth: bestWealth, menuMove: menuMove, fallMark: fallMark, topples: topples };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.MECH = API;
})(typeof window !== 'undefined' ? window : this);
