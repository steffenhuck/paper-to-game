// The Clever Chart: mechanism. The single source of truth: every rule that moves an outcome lives here, and the HTML embeds this
// file verbatim (build.py checks it byte for byte). Runs unchanged in Node (calibration.js, numbers.js) and in the browser.
//
// Paper: Huck, Leutgeb & Oprea (2017), "Payoff information hampers the evolution of cooperation", Nature Communications 8:15147.
// Two players choose actions x in [0.1, 6] for 600 periods; pi_i = 10 + 120 x_i/(x_i+x_j) - 10 x_i. Treatment Info adds a curve
// of the payoffs the player could have earned last period for every alternative action. Mechanism kind: EXTENDED. The contest and
// the two information regimes are the paper's; the carts' learning is a two-tier model (heuristics, and switching between them) of
// the kind the paper calls for but does not build; the planner's acts beyond the paper's two arms are the game's own.
var CONFIG = {
  // --- the contest: paper, Results, "The experiment" (the payoff function and the action space)
  FIXED: 10,            // the constant 10: here, 10 coins a day from the deckchair regulars, whatever happens
  PRIZE: 120,           // the 120: here, the beach buys 120 ice creams a day, whatever happens
  COST: 10,             // the 10 x_i: here, each unit of loudness costs 10 coins a day
  X_MIN: 0.1,           // the quietest setting (max cooperation: 69 points each)
  X_MAX: 6,             // the loudest (max competition: 10 points each); Nash is 3 (40 points each)
  DIAL_MAX: 10,         // our choice: the screen shows loudness as a dial 0..10, dial = 10 * x / 6
  // --- time: paper, 600 periods of 8 s; phases separated at 25 and 300
  TIDES_SUMMER: 600,    // the paper's 600 periods: here, one summer at Sandy Point
  STRETCHES: [25, 125, 150, 300], // our choice: the planner decides four times, on days 1, 26, 151 and 301; the breaks at 25 and 300 are the paper's phase boundaries, 150 is midsummer
  TIDES_WEEKEND: 30,    // invented: the Regatta weekend, a short stay the paper never ran (its short run is periods 1-25)
  TIDES_COVE: 300,      // invented: Quiet Cove, a long stretch that starts from established cooperation
  COVE_START: 1.0,      // invented: Quiet Cove's carts arrive at x = 1 (the paper's NoInfo long-run mean is 1.23)
  COVE_SPREAD: 0.1,     // invented: how far apart the two Cove carts' dials start
  SANDY_FIXED_HABITS: true, // floor, not ramp: on the first beach the carts start on the habit the paper's naive phase is dominated by (copying without the chart, best reply with it), so the opening 25 days show that phase on every seed
  PHASE_1: 25,          // paper: naive phase ends at period 25
  PHASE_2: 300,         // paper: learning phase ends at period 300
  // --- tier one: the heuristics, named in the paper (Results, "Individual behaviour"); their step sizes and noise are ours
  BR_SPEED: 0.7,        // our choice: a best-replier moves 70% of the way to the chart's peak each day
  BR_NOISE: 0.08,       // our choice: slider jitter of a best-replier
  IM_NOISE: 0.15,        // our choice: an imitator's experimentation around the copied action (what ratchets imitation up)
  MATCH_PROB: 0.15,      // our choice: a learner copies the rival outright on 15% of days (the paper's Match), else WCLR
  WCLR_STEP: 0.2,      // our choice: the size of a win-continue-lose-reverse step
  WCLR_NOISE: 0.4,      // our choice: relative noise on that step
  START_BR_INFO: 0.85,  // our choice: with the chart, 85% of carts start as best-repliers (paper: Info converges on Nash in the naive phase)
  START_LEARN_NOINFO: 0.25, // our choice: without the chart, 25% start as learners, the rest imitate (paper: COPY UP dominates the naive phase; WCLR weakly present)
  ADOPT_ON_CHART: 0.8,  // invented: when the chart first appears mid-way, 80% of carts take up best reply at once (paper: BR:INFO is large)
  // --- tier two: when a cart drops its habit (the paper's Discussion: hard to drop a habit that pays; easy to drop one that ruins you)
  ASP_RATE: 0.05,       // our choice: aspiration is a running average of past days' coins, weight 5% on the newest day
  SWITCH_BASE: 0.004,  // our choice: a content cart still tries another habit on 0.4% of days
  SWITCH_GAIN: 0.3,    // our choice: plus 30% per 40 coins of shortfall below aspiration
  STUBBORN_SD: 0.6,     // our choice: carts differ in how quickly they drop habits (log-normal, sd 0.6); spreads the learning phase
  PICK_BR_INFO: 0.5,    // our choice: with the chart, a cart changing habits picks best reply half the time, else learning
  PICK_IMITATE_NOINFO: 0.08 // our choice: without the chart, a cart changing habits falls back to imitation 8% of the time, else learning
};

// seeded random numbers (mulberry32), so a game can be replayed with ?seed=
function makeRng(seed) {
  var s = (seed >>> 0) || 1;
  var rng = function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  rng.normal = function () { var u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  return rng;
}
function clamp(x) { return Math.max(CONFIG.X_MIN, Math.min(CONFIG.X_MAX, x)); }
// the paper's payoff function: coins a cart keeps on a day
function pay(xi, xj) { return CONFIG.FIXED + CONFIG.PRIZE * xi / (xi + xj) - CONFIG.COST * xi; }
// the three parts the screen shows as a sum
function payParts(xi, xj) { return { regulars: CONFIG.FIXED, beach: CONFIG.PRIZE * xi / (xi + xj), shouting: CONFIG.COST * xi, kept: pay(xi, xj) }; }
// the chart's peak: the myopic best reply to the rival's last action (d pi/d x = 0 gives x = sqrt(12 x_j) - x_j)
function br(xj) { return clamp(Math.sqrt(12 * xj) - xj); }
function dialOf(x) { return CONFIG.DIAL_MAX * x / CONFIG.X_MAX; }
function xOfDial(d) { return clamp(CONFIG.X_MAX * d / CONFIG.DIAL_MAX); }

// heuristics: 'BR' best reply (needs the chart), 'IMITATE' copy the rival when the rival took more, 'LEARN' match + win-continue
// lose-reverse, 'HOLD' leave the dial where it is (a best-replier whose chart has gone)
function newPair(rng, opts) {
  opts = opts || {};
  var info = !!opts.info, p = { x: [], h: [], dir: [], pay: [0, 0], prevPay: [0, 0], asp: [0, 0], stubborn: [], matched: [false, false], info: info, tide: 0, started: false };
  for (var i = 0; i < 2; i++) {
    p.x[i] = opts.start != null ? clamp(opts.start + (opts.spread || 0) * rng.normal()) : CONFIG.X_MIN + rng() * (CONFIG.X_MAX - CONFIG.X_MIN);
    p.h[i] = opts.habit || startHabit(info, rng);
    p.dir[i] = rng() < 0.5 ? -1 : 1;
    p.stubborn[i] = Math.exp(CONFIG.STUBBORN_SD * rng.normal());
  }
  return p;
}
function startHabit(info, rng) {
  if (info) return rng() < CONFIG.START_BR_INFO ? 'BR' : 'IMITATE';
  return rng() < CONFIG.START_LEARN_NOINFO ? 'LEARN' : 'IMITATE';
}
function pickHabit(info, rng) {
  if (info) return rng() < CONFIG.PICK_BR_INFO ? 'BR' : 'LEARN';
  return rng() < CONFIG.PICK_IMITATE_NOINFO ? 'IMITATE' : 'LEARN';
}
// the planner changes what the Gazette prints: carts react to the chart appearing or going
function setInfo(p, info, rng) {
  if (info === p.info) return;
  for (var i = 0; i < 2; i++) {
    if (info && p.h[i] !== 'BR' && rng() < CONFIG.ADOPT_ON_CHART) p.h[i] = 'BR';
    if (!info && p.h[i] === 'BR') p.h[i] = 'HOLD';
  }
  p.info = info;
}
// one day: carts set their dials from yesterday's Gazette, the beach buys, the carts count their coins and maybe change habits
function stepPair(p, rng) {
  var nx = [0, 0], i, j;
  if (p.started) {
    for (i = 0; i < 2; i++) {
      j = 1 - i;
      var h = p.h[i], x = p.x[i];
      if (h === 'BR') nx[i] = x + CONFIG.BR_SPEED * (br(p.x[j]) - x) + CONFIG.BR_NOISE * rng.normal();
      else if (h === 'IMITATE') nx[i] = (p.pay[j] > p.pay[i] ? p.x[j] : x) + CONFIG.IM_NOISE * rng.normal();
      else if (h === 'LEARN') {
        // Match: copy the rival's dial; the day after a copy is not judged a win or a loss (a copy is not a step of one's own)
        if (rng() < CONFIG.MATCH_PROB) { nx[i] = p.x[j] + 0.02 * rng.normal(); p.matched[i] = true; }
        else { if (!p.matched[i] && p.pay[i] < p.prevPay[i]) p.dir[i] = -p.dir[i]; p.matched[i] = false; nx[i] = x + p.dir[i] * CONFIG.WCLR_STEP * (1 + CONFIG.WCLR_NOISE * (rng() - 0.5) * 2); }
      }
      else nx[i] = x; // HOLD
      nx[i] = clamp(nx[i]);
    }
    for (i = 0; i < 2; i++) p.x[i] = nx[i];
  }
  for (i = 0; i < 2; i++) { p.prevPay[i] = p.pay[i]; p.pay[i] = pay(p.x[i], p.x[1 - i]); }
  if (!p.started) { p.started = true; p.asp = [p.pay[0], p.pay[1]]; p.prevPay = [p.pay[0], p.pay[1]]; }
  for (i = 0; i < 2; i++) {
    var short = Math.max(0, (p.asp[i] - p.pay[i]) / 40);
    var prob = p.stubborn[i] * (CONFIG.SWITCH_BASE + CONFIG.SWITCH_GAIN * short);
    if (rng() < prob) p.h[i] = pickHabit(p.info, rng);
    p.asp[i] += CONFIG.ASP_RATE * (p.pay[i] - p.asp[i]);
  }
  p.tide++;
  return { x: [p.x[0], p.x[1]], pay: [p.pay[0], p.pay[1]], h: [p.h[0], p.h[1]] };
}
// a stretch of days under one Gazette setting; returns the day-by-day record
function runStretch(p, tides, info, rng) {
  setInfo(p, info, rng);
  var log = [];
  for (var t = 0; t < tides; t++) log.push(stepPair(p, rng));
  return log;
}
function summarise(log) {
  var n = log.length, sx = 0, coins = 0, habits = {};
  for (var t = 0; t < n; t++) { sx += (log[t].x[0] + log[t].x[1]) / 2; coins += log[t].pay[0] + log[t].pay[1]; habits[log[t].h[0]] = (habits[log[t].h[0]] || 0) + 1; habits[log[t].h[1]] = (habits[log[t].h[1]] || 0) + 1; }
  var last = log[n - 1];
  return { days: n, meanX: sx / n, coins: coins, perDayEach: coins / (2 * n), endX: (last.x[0] + last.x[1]) / 2, endPay: (last.pay[0] + last.pay[1]) / 2, habits: habits };
}
// the paper's two arms, for the calibration check: one pair, 600 periods, one setting throughout
function runArm(info, rng, tides) { var p = newPair(rng, { info: info }); return runStretch(p, tides || CONFIG.TIDES_SUMMER, info, rng); }
// the game's three beaches: how their carts start. 'sandy' (600 days, random dials, the paper's arms with the floor above);
// 'pebble' (the Regatta weekend, random dials, the paper's starting rule); 'cove' (old carts already sharing, created without the
// chart so that printing it is a change they react to)
function startPair(beach, info, rng) {
  if (beach === 'sandy') return newPair(rng, { info: info, habit: CONFIG.SANDY_FIXED_HABITS ? (info ? 'BR' : 'IMITATE') : null });
  if (beach === 'cove') return newPair(rng, { info: false, start: CONFIG.COVE_START, spread: CONFIG.COVE_SPREAD, habit: 'LEARN' });
  return newPair(rng, { info: info });
}
// a planner's policy on one beach: an array of {tides, info}
function runBeach(beach, policy, rng) {
  var p = startPair(beach, policy[0].info, rng), logs = [];
  for (var k = 0; k < policy.length; k++) logs.push(runStretch(p, policy[k].tides, policy[k].info, rng));
  return logs;
}
var MECH = { CONFIG: CONFIG, makeRng: makeRng, pay: pay, payParts: payParts, br: br, dialOf: dialOf, xOfDial: xOfDial, clamp: clamp, newPair: newPair, setInfo: setInfo, stepPair: stepPair, runStretch: runStretch, summarise: summarise, runArm: runArm, startPair: startPair, runBeach: runBeach };
if (typeof module !== 'undefined') module.exports = MECH;
