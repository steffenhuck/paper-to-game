// Enough to Tip — mechanism. The single source of truth: every rule that moves anything on screen lives here.
// Runs unchanged in Node (calibration.js, loop.js) and in the browser (inlined verbatim by build.py).
// Paper: Schweighofer-Kodritsch, Huck & Humphreys (2025), Political salience, endogenous bandwagoning, and
// regime resilience, Games and Economic Behavior 154: 79–96. doi:10.1016/j.geb.2025.08.011
// The game runs the paper's fully solved illustration (Section 2.5) under its best-response dynamic (Section 2.4).

var CONFIG = {
  // --- the town ---
  N: 30,                 // our choice: a town of thirty people, drawn as thirty figures; the paper has a unit mass
  valueLo: -1,           // Section 2.5: ε uniform on [−1, 0.5]; the figures sit at the quantiles of that distribution
  valueHi: 0.5,          //   so exactly a third (10 of 30) have a positive wish: m_1 = 1 − F(0) = 1/3
  p: function (m) { return m; },   // Section 2.5: linear success function p(m) = m
  rhoA: 1,               // Fig. 3 fixes ρ_A = 1: what the winners do to a stay-at-home if the march wins
  dayUnit: 100,          // our choice: ρ_A = 1 is shown as 100 days in a cell; every other quantity scales with it

  // --- the towns, in the order played (the paper's regimes, ordered for the player) ---
  // sigma: political salience σ; rhoD: regime sanctions on failed attackers. Weak safeguards are 2ρ_D < ρ_A
  // (m_0 < m_1 in the illustration), strong are 2ρ_D > ρ_A. Fig. 2 varies σ for given sanctions; Lemma 1 gives the
  // boundary cases. σ values are our choice within the paper's ranges (low, middling, high).
  towns: [
    { sigma: 0.05, rhoD: 0.2 },  // 1 weak safeguards, low salience: three equilibria, threat point near m_0 = 1/6
    { sigma: 0.25, rhoD: 0.2 },  // 2 weak safeguards, middling salience: threat point near zero (Fig. 2 upper right)
    { sigma: 0.05, rhoD: 0.8 },  // 3 strong safeguards, low salience: threat point near m_0 = 4/9
    { sigma: 0.38, rhoD: 0.8 },  // 4 strong safeguards, middling salience: threat point pushed up (Fig. 2 lower left)
    { sigma: 0.60, rhoD: 0.8 },  // 5 strong safeguards, 1 ≤ σ̃ < 2ρ_D: "none attack" is the unique equilibrium
    { sigma: 0.85, rhoD: 0.2 },  // 6 σ̃ > max(2ρ_D, ρ_A): unique stable interior equilibrium near m_1 (Lemma 1 ii)
    { sigma: 0.30, rhoD: 0.4 }   // 7 the test town: weak safeguards (2ρ_D = 0.8 < 1), middling salience
  ],

  // --- the plotter's books (ours: the paper gives the shock no price and the plotter no fee) ---
  fee: 30,               // our choice: a taken town pays one coin a head
  price: 1,              // our choice: a marcher paid for day one costs one coin
  daysMax: 14            // our choice: cap on the cascade; the shipped towns all settle well before it
};

// ---------- the town ----------
function values(N) {               // the thirty wishes, at the quantiles of U[valueLo, valueHi]
  N = N || CONFIG.N;
  var v = [];
  for (var j = 0; j < N; j++) v.push(CONFIG.valueLo + (CONFIG.valueHi - CONFIG.valueLo) * (j + 0.5) / N);
  return v;
}
function F(x) {                    // Section 2.5: F(x) = (x + 1)/1.5 on the support
  var t = (x - CONFIG.valueLo) / (CONFIG.valueHi - CONFIG.valueLo);
  return t < 0 ? 0 : t > 1 ? 1 : t;
}

// ---------- eq. (1): one person's decision given yesterday's crowd m ----------
function fearMarch(m, rhoD) { return (1 - CONFIG.p(m)) * rhoD; }          // expected sanction for attacking
function fearStay(m, rhoA) { return CONFIG.p(m) * (rhoA == null ? CONFIG.rhoA : rhoA); } // expected sanction for defending
function marches(e, m, sigma, rhoD) {
  return sigma * e + (1 - sigma) * (fearStay(m) - fearMarch(m, rhoD)) >= 0;
}
// eq. (3): the threshold τ(m); everyone with a wish above it attacks. The line the game draws.
function threshold(m, sigma, rhoD) {
  if (sigma <= 0) return (fearStay(m) - fearMarch(m, rhoD)) >= 0 ? -Infinity : Infinity;
  return -((1 - sigma) / sigma) * (fearStay(m) - fearMarch(m, rhoD));
}
// eq. (5): the continuous attack response μ(m) = 1 − F(τ(m))
function mu(m, sigma, rhoD) { return 1 - F(threshold(m, sigma, rhoD)); }
// eq. (2): m_0 and m_1
function m0(rhoD) { return rhoD / (rhoD + CONFIG.rhoA); }   // p(m_0) = ρ_D/(ρ_D + ρ_A) with p(m) = m
function m1() { return 1 - F(0); }
// Section 2.5: the interior equilibrium of the illustration, where it exists
function interiorStar(sigma, rhoD) {
  var s = sigma / (1 - sigma);
  var a = 0.5 * s - rhoD, b = s - CONFIG.rhoA;
  if (a * b <= 0) return null;    // existence needs both of the same (non-zero) sign
  return a / (a + b);
}
// The threat point of "none attack" in the illustration: the unstable interior equilibrium, 0 if "none attack" is not
// an equilibrium, Infinity if it is the unique one (no shock of any size holds). Proposition 1 and Corollary 1.
function threatCont(sigma, rhoD) {
  var s = sigma / (1 - sigma);
  if (s >= 2 * rhoD) return 0;
  if (s >= CONFIG.rhoA) return Infinity;
  return interiorStar(sigma, rhoD);
}
function safeguards(rhoD) { return 2 * rhoD < CONFIG.rhoA ? 'weak' : 2 * rhoD > CONFIG.rhoA ? 'strong' : 'knife-edge'; }

// ---------- the cascade: Section 2.4, period by period ----------
// nPaid people (the keenest) march on day 0; from day 1 everyone follows eq. (1) against the previous day's crowd.
function dayDecision(m, town, vals) {
  var out = [];
  for (var j = 0; j < vals.length; j++) out.push(marches(vals[j], m, town.sigma, town.rhoD));
  return out;
}
function cascade(nPaid, town) {
  var N = CONFIG.N, vals = values(N);
  var who = [];
  for (var j = 0; j < N; j++) who.push(j >= N - nPaid);
  var days = [{ day: 0, count: nPaid, who: who, tau: null, fearMarch: null, fearStay: null }];
  var prev = nPaid, status = 'stood';
  for (var d = 1; d <= CONFIG.daysMax; d++) {
    var m = prev / N;
    var w = dayDecision(m, town, vals), c = 0;
    for (var k = 0; k < N; k++) if (w[k]) c++;
    days.push({ day: d, count: c, who: w, tau: threshold(m, town.sigma, town.rhoD),
                fearMarch: fearMarch(m, town.rhoD), fearStay: fearStay(m), crowdBefore: prev });
    if (c === prev) { status = c === N ? 'taken' : c === 0 ? 'melted' : 'stood'; break; }
    prev = c;
  }
  var last = days[days.length - 1];
  if (last.count === N) status = 'taken'; else if (last.count === 0) status = 'melted';
  // bandwagoners on the last day: marching against a negative wish, or staying home with a positive one (Section 2.3)
  var fearMarchers = 0, fearStayers = 0;
  for (var q = 0; q < N; q++) {
    if (last.who[q] && vals[q] < 0) fearMarchers++;
    if (!last.who[q] && vals[q] > 0) fearStayers++;
  }
  return { nPaid: nPaid, days: days, final: last.count, status: status, fearMarchers: fearMarchers, fearStayers: fearStayers };
}
// the paper's p: a crowd of m succeeds with probability p(m). One draw, at the end of the cascade.
function successChance(finalCount) { return CONFIG.p(finalCount / CONFIG.N); }
function resolve(cas, rng) {
  var chance = successChance(cas.final);
  var roll = cas.status === 'taken' ? 0 : cas.status === 'melted' ? 1 : rng();
  return { chance: chance, roll: roll, success: roll < chance };
}
function townResult(nPaid, success) {
  return { paid: nPaid * CONFIG.price, earned: success ? CONFIG.fee : 0, net: (success ? CONFIG.fee : 0) - nPaid * CONFIG.price };
}

// ---------- what the author and the verdict need ----------
function firstTip(town) {          // the smallest paid crowd whose cascade takes the whole town, or null
  for (var n = 0; n <= CONFIG.N; n++) if (cascade(n, town).status === 'taken') return n;
  return null;
}
function expectedNet(n, town) {    // fee × chance of success − price × n
  var c = cascade(n, town);
  return CONFIG.fee * successChance(c.final) - CONFIG.price * n;
}
function bestPlay(town) {          // the crowd with the highest expected net; ties go to the smaller crowd
  var best = 0, bv = expectedNet(0, town);
  for (var n = 1; n <= CONFIG.N; n++) { var v = expectedNet(n, town); if (v > bv + 1e-12) { bv = v; best = n; } }
  return { n: best, net: bv };
}
function bestTotal() {
  var t = 0;
  for (var i = 0; i < CONFIG.towns.length; i++) t += bestPlay(CONFIG.towns[i]).net;
  return t;
}
function ownCrowd(town) {          // what marches with nobody paid: the crowd a town shows on its own
  return cascade(0, town).final;
}

// ---------- words for the screen (the only place words are decided) ----------
function moodWord(sigma) {
  return sigma <= 0.1 ? 'cares little about politics' : sigma < 0.5 ? 'cares some about politics'
       : sigma < 0.7 ? 'cares a lot about politics' : 'cares about nothing but politics';
}
function courtsWord(rhoD) { return rhoD <= 0.25 ? 'soft courts' : rhoD >= 0.75 ? 'hard courts' : 'middling courts'; }
function days(x) { return Math.round(x * CONFIG.dayUnit); }        // a sanction or a wish, in days in a cell
function feelingsParts(sigma) {                                       // "feelings 1 : fear 19"
  var f = Math.round(sigma * 20), r = 20 - f; return { feelings: f, fear: r };
}
function fate(total, best) {
  var r = best > 0 ? total / best : 0;
  if (r >= 0.9) return 'The Marshal sends champagne.';
  if (r >= 0.5) return 'The Marshal pays you and forgets your name.';
  if (total >= 0) return 'The Marshal keeps most of what you cleared for his own cells.';
  return "The Marshal's own courts find a cell for you.";
}

// ---------- a seeded die, so a session can be replayed ----------
function makeRng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

if (typeof module !== 'undefined') module.exports = {
  CONFIG: CONFIG, values: values, F: F, fearMarch: fearMarch, fearStay: fearStay, marches: marches, threshold: threshold,
  mu: mu, m0: m0, m1: m1, interiorStar: interiorStar, threatCont: threatCont, safeguards: safeguards, cascade: cascade,
  successChance: successChance, resolve: resolve, townResult: townResult, firstTip: firstTip, expectedNet: expectedNet,
  bestPlay: bestPlay, bestTotal: bestTotal, ownCrowd: ownCrowd, moodWord: moodWord, courtsWord: courtsWord, days: days,
  feelingsParts: feelingsParts, fate: fate, makeRng: makeRng
};
