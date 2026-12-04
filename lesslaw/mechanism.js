// Seed on Credit — the mechanism. The only copy: build.py inlines this file verbatim into the HTML
// and refuses to build if the embedded copy differs. Runs unchanged in Node and in the browser.
//
// Paper: Bohnet, Frey & Huck (2001), "More Order with Less Law: On Contract Enforcement, Trust, and
// Crowding", American Political Science Review 95(1): 131–144. doi:10.1017/S0003055401000211.
//
// The merchant is the paper's first mover (trust T / not T̄); each farm is a second mover (perform P /
// breach P̄); the court is the enforcement probability p. Keepers are the paper's H types (a preference
// for honesty, never breach); runners are M types (money only, breach whenever p < b/(b+c)).

var CONFIG = {
  // --- the contract game (paper p.133–134, Figure 1; experimental normalization p.137: a=.3, b=1, c=.3)
  a: 0.3,              // first mover's loss when breach goes unpunished (payoff −a)          // p.137
  b: 1.0,              // second mover's gain from an unpunished breach (payoff 1+b)         // p.137
  c: 0.3,              // legal costs the loser pays when held liable (payoffs 1, 1−c)        // p.137
  coin: 10,            // our choice: screen coins per unit of normalized payoff (1 = 10 coins)
  // --- the three courts (paper p.137: p = .9, .5, .1)
  regimes: {
    full: { p: 0.9, days: 9 },   // high-probability regime: p > b/(b+c), everyone performs   // Prop. 1
    half: { p: 0.5, days: 5 },   // medium: a/(1+a) < p < b/(b+c), M breaches, entering pays  // Prop. 1
    shut: { p: 0.1, days: 1 },   // low: p < a/(1+a), M breaches, entering vs M does not pay  // Prop. 1
  },
  // --- the schedule: nine seasons like the paper's nine rounds (p.137); the court is cut twice.
  // Our choice of order: the paper varied rounds 1–3 and ran low p in rounds 4–9; we run high, then
  // medium, then low, so the player meets the three regimes and the history they leave behind.
  schedule: ['full', 'half', 'half', 'half', 'shut', 'shut', 'shut', 'shut', 'shut'],
  // --- the town (invented: the paper's population is large and anonymous; ours is twelve farms)
  farms: 12,           // our choice: few enough to draw large on a phone
  keepersAtStart: 6,   // our choice: half the town keeps its word to begin with
  // --- references (Appendix A: a signal s = type + noise; perfect signals in the main model).
  // A farm's reference this spring is drawn fresh from its kind's distribution, on a 0–1 ruler.
  refKeeper: 0.68,     // invented: where keepers' references sit on the ruler
  refRunner: 0.32,     // invented: where runners' references sit on the ruler
  refSd: 0.16,         // invented: the noise; 0.16 puts about 1 farm in 8 on the wrong side of the middle
  // --- winter copying (Appendix B / p.135: shares grow with relative economic success; our discrete rule)
  copyOne: 1,          // the kind that earned more per head this season wins one farm over winter
  copyTwoRatio: 2.0,   // ...two farms if it earned at least this many times as much per head
  minGap: 0.5,         // in coins: a gap smaller than this is a tie, nobody switches
  // --- the paper's own numbers, carried for the end screen (Table 5, rounds 4–9, random matching, low p)
  paperPerformance: [0.41, 0.61, 0.63, 0.69, 0.67, 0.77],  // Table 5, last row
  paperSwitchers: { toPerform: 33, back: 0, of: 69 },        // Table 7, totals
};

// ---------- thresholds (eqs. 2 and 3)
function breachThreshold() { return CONFIG.b / (CONFIG.b + CONFIG.c); }   // runner breaches if p < this
function trustThreshold() { return CONFIG.a / (1 + CONFIG.a); }           // trusting an M pays if p > this
function runnerRuns(regime) { return CONFIG.regimes[regime].p < breachThreshold(); }

// ---------- payoffs in coins, relative to no contract (Figure 1 × coin)
function payoffs(outcome) {
  var k = CONFIG.coin;
  if (outcome === 'paid')   return { merchant: 1 * k,            farm: 1 * k };
  if (outcome === 'caught') return { merchant: 1 * k,            farm: (1 - CONFIG.c) * k };
  if (outcome === 'ran')    return { merchant: -CONFIG.a * k,    farm: (1 + CONFIG.b) * k };
  return { merchant: 0, farm: 0 };                                // not lent to
}

// ---------- seeded randomness (mulberry32), so a seed replays the same game
function makeRng(seed) {
  var s = seed >>> 0;
  var rng = function () {
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.state = function () { return s; };
  return rng;
}
function normal(rng) {
  var u = 0, v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

// ---------- a game
function newGame(seed) {
  var rng = makeRng(seed);
  var town = [];
  for (var i = 0; i < CONFIG.farms; i++) town.push(i < CONFIG.keepersAtStart ? 'K' : 'R');
  var g = { seed: seed, rng: rng, season: 0, town: town, purse: 0, history: [], spring: null };
  g.spring = drawSpring(g);
  return g;
}
function regimeFor(season) { return CONFIG.schedule[season]; }
function seasons() { return CONFIG.schedule.length; }
function countKeepers(town) { var n = 0; for (var i = 0; i < town.length; i++) if (town[i] === 'K') n++; return n; }

// Spring: every farm comes to the desk with this year's reference. Order is shuffled so nothing is tracked.
function drawSpring(g) {
  var farms = [];
  for (var i = 0; i < g.town.length; i++) {
    var type = g.town[i];
    var mean = type === 'K' ? CONFIG.refKeeper : CONFIG.refRunner;
    farms.push({ type: type, ref: clamp01(mean + CONFIG.refSd * normal(g.rng)) });
  }
  for (var j = farms.length - 1; j > 0; j--) {          // shuffle
    var k = Math.floor(g.rng() * (j + 1));
    var t = farms[j]; farms[j] = farms[k]; farms[k] = t;
  }
  return { regime: regimeFor(g.season), farms: farms };
}

// Which farms get seed at a given bar: everyone whose reference is at or above it.
function lentAt(spring, bar) {
  return spring.farms.map(function (f) { return f.ref >= bar; });
}

// Harvest: lent keepers pay; lent runners run if the court is weak enough, and the court catches them p of the time.
function harvest(g, bar) {
  var spring = g.spring, regime = spring.regime, p = CONFIG.regimes[regime].p;
  var runs = runnerRuns(regime);
  var results = [], income = 0;
  for (var i = 0; i < spring.farms.length; i++) {
    var f = spring.farms[i], lent = f.ref >= bar, outcome = 'none', courtDraw = null;
    if (lent) {
      if (f.type === 'K' || !runs) outcome = 'paid';
      else { courtDraw = g.rng(); outcome = courtDraw < p ? 'caught' : 'ran'; }
    }
    var pay = payoffs(outcome);
    income += pay.merchant;
    results.push({ type: f.type, ref: f.ref, lent: lent, outcome: outcome, merchant: pay.merchant, farm: pay.farm });
  }
  return { regime: regime, bar: bar, results: results, income: income };
}

// Winter: per-head earnings of each kind over the whole town (farms turned away earned nothing);
// the kind that earned more per head wins one farm, two if it earned at least twice as much.
function winter(g, h) {
  var sumK = 0, nK = 0, sumR = 0, nR = 0;
  for (var i = 0; i < h.results.length; i++) {
    var r = h.results[i];
    if (r.type === 'K') { sumK += r.farm; nK++; } else { sumR += r.farm; nR++; }
  }
  var avgK = nK ? sumK / nK : null, avgR = nR ? sumR / nR : null;
  var w = { nK: nK, nR: nR, avgK: avgK, avgR: avgR, winner: null, switches: 0 };
  if (avgK === null || avgR === null) return w;      // one kind is gone: nothing to copy
  var hi = Math.max(avgK, avgR), lo = Math.min(avgK, avgR);
  if (hi - lo < CONFIG.minGap) return w;             // a tie: nobody switches
  w.winner = avgK > avgR ? 'K' : 'R';
  var n = CONFIG.copyOne;
  if (lo <= 0 ? hi > 0 : hi / lo >= CONFIG.copyTwoRatio) n = CONFIG.copyOne + 1;
  var loserCount = w.winner === 'K' ? nR : nK;
  w.switches = Math.min(n, loserCount);
  return w;
}

// Apply the winter: switch that many farms of the losing kind, then draw next spring.
function applyWinter(g, w) {
  var loser = w.winner === 'K' ? 'R' : 'K';
  var left = w.switches;
  for (var i = 0; i < g.town.length && left > 0; i++) if (g.town[i] === loser) { g.town[i] = w.winner; left--; }
}

// One whole season from a bar: harvest, winter, next spring. Returns the season's record.
function playSeason(g, bar) {
  if (g.season >= seasons()) return null;
  var h = harvest(g, bar);
  var w = winter(g, h);
  var keepersBefore = countKeepers(g.town);
  applyWinter(g, w);
  g.purse += h.income;
  var lentN = 0, paidN = 0;
  for (var i = 0; i < h.results.length; i++) { if (h.results[i].lent) lentN++; if (h.results[i].outcome !== 'ran') { if (h.results[i].lent) paidN++; } }
  var rec = {
    season: g.season, regime: h.regime, bar: bar, results: h.results, income: h.income,
    lent: lentN, repaid: paidN, keepersBefore: keepersBefore, keepersAfter: countKeepers(g.town),
    winter: w, purse: g.purse,
  };
  g.history.push(rec);
  g.season++;
  g.spring = g.season < seasons() ? drawSpring(g) : null;
  return rec;
}
function isOver(g) { return g.season >= seasons(); }

// ---------- a whole game by a policy (bar per regime), for the numbers table and the verdict's yardstick
function runPolicy(seed, bars) {
  var g = newGame(seed);
  while (!isOver(g)) playSeason(g, bars[regimeFor(g.season)]);
  return g;
}
function meanPurse(bars, seeds) {
  var s = 0;
  for (var i = 0; i < seeds; i++) s += runPolicy(1000 + i, bars).purse;
  return s / seeds;
}
// The best fixed bar per regime, found by grid search; the verdict's "most a merchant could expect".
// Under the full court the yardstick lends to everyone, as the paper's first movers do (Prop. 1: every
// farm pays, so nobody is turned away); the search is over the half and shut bars.
function bestPolicy(seeds, step) {
  seeds = seeds || 200; step = step || 0.1;
  var grid = []; for (var x = 0; x <= 1.0001; x += step) grid.push(Math.round(x * 100) / 100);
  var best = null;
  for (var j = 0; j < grid.length; j++) for (var k = 0; k < grid.length; k++) {
    var bars = { full: 0, half: grid[j], shut: grid[k] };
    var m = meanPurse(bars, seeds);
    if (!best || m > best.mean) best = { bars: bars, mean: m };
  }
  return best;
}

if (typeof module !== 'undefined') module.exports = {
  CONFIG: CONFIG, breachThreshold: breachThreshold, trustThreshold: trustThreshold, runnerRuns: runnerRuns,
  payoffs: payoffs, makeRng: makeRng, newGame: newGame, regimeFor: regimeFor, seasons: seasons, countKeepers: countKeepers,
  drawSpring: drawSpring, lentAt: lentAt, harvest: harvest, winter: winter, applyWinter: applyWinter,
  playSeason: playSeason, isOver: isOver, runPolicy: runPolicy, meanPurse: meanPurse, bestPolicy: bestPolicy,
};
