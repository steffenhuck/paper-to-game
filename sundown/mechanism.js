// Pay at Sundown — mechanism. The single source of truth: every rule that moves a number in the game lives here.
// Runs unchanged in Node (calibration.js, loop.js) and in the browser (inlined verbatim by build.py).
// Built from Huck, Szech & Wenner (2025), European Economic Review 174, 104965. The paper is the authority where the two disagree.

var CONFIG = {
  // ---- the paper's quantities (EUR read as $ one to one) ----
  LOW: 0.10,            // the low piece rate, Section 2
  HIGH: 1.00,           // the high piece rate, Section 2
  // baskets a picker does when working to a felt rate w: e(w) = EMAX - (EMAX - E0) * exp(-w / TAU)
  E0: 16.85,            // fitted to the sure-rate means of Table 2: 0.1 -> 18.90, 0.55 -> 24.66, 0.8 -> 27.87 (fit error under 0.6 at each)
  EMAX: 34,             // our choice: the most a picker can do in a day; the fit is nearly linear over the paper's range, so the ceiling only matters above $1
  TAU: 0.83,            // fitted, see E0
  // choking (Appendix A.2): productivity f = 1 up to a picker's nerve, then falls KAPPA per dollar of felt rate above it, floor FMIN
  KAPPA: 2.6,           // ours: set so that the sure $1 crew lands at 25.83 (Table 2, pooled) with four nervous pickers of ten
  FMIN: 0.35,           // ours: floor of productivity under pressure
  // the crew: hope = how far past the average card a picker lets themselves picture the rate (a multiple of the average, capped at the top card:
  // Brunnermeier & Parker's first-order condition with a quadratic effort cost gives a belief proportional to the expected wage);
  // nerve = the felt rate above which their hands shake, null for a picker who never chokes.
  // Multiples 1 to 3 are ours, set so that the forced-sealed crew lands at the paper's No Info mean of 28.02; four nervous of ten is ours
  // (the paper: "a mixed population of chokers and standard agents"; 8 of the 30 who chose not to look gave pressure as their reason).
  CREW: [
    { hope: 1.00, nerve: null },
    { hope: 1.20, nerve: 0.88 },
    { hope: 1.40, nerve: null },
    { hope: 1.55, nerve: 0.96 },
    { hope: 1.70, nerve: null },
    { hope: 1.90, nerve: 0.84 },
    { hope: 2.10, nerve: null },
    { hope: 2.30, nerve: null },
    { hope: 2.60, nerve: 0.92 },
    { hope: 3.00, nerve: null }
  ],
  M_OPEN: 2.3,          // a picker with hope below this looks at their card at the gate when allowed: 7 of 10 look (paper: 65 of 95 looked, Section 3)
  // ---- the game's world: invented, see the memo ----
  N: 10,                // pickers; one card each
  DAYS: 7,              // our choice: the number of things there are to find out, plus practice
  REQUEST_DAY: 5,       // the day the pickers ask to be allowed to look; the answer binds to the end of the week
  ORDER: 255,           // baskets the cannery takes each day: ours, set just under what three dollar cards in ten pick
  FINE: 5,              // dollars per basket short, bought in from the neighbour: ours, set so that one card too few costs a visible $12
  SEED_MOD: 100000      // deal numbers run from 1 to this
};

// ---- the mechanism ----
function effort(w) { return CONFIG.EMAX - (CONFIG.EMAX - CONFIG.E0) * Math.exp(-w / CONFIG.TAU); }
function productivity(felt, nerve) {
  if (nerve == null) return 1;
  return Math.max(CONFIG.FMIN, 1 - CONFIG.KAPPA * Math.max(0, felt - nerve));
}
function basketsFor(felt, nerve) { return effort(felt) * productivity(felt, nerve); }

// what the jar holds with k dollar cards
function jar(k) {
  var N = CONFIG.N;
  var mean = (k * CONFIG.HIGH + (N - k) * CONFIG.LOW) / N;
  return { k: k, mean: mean, top: k > 0 ? CONFIG.HIGH : CONFIG.LOW, low: k < N ? CONFIG.LOW : CONFIG.HIGH };
}
// the rate a picker who has not looked works to
function feltRate(picker, j) {
  var w = Math.min(picker.hope * j.mean, j.top);
  if (picker.nerve != null) w = Math.min(w, Math.max(picker.nerve, j.mean)); // a nervous picker keeps hope at or under their nerve, where the average allows
  return Math.max(w, j.low);
}
function looksWhenAllowed(picker) { return picker.hope < CONFIG.M_OPEN; }

// seeded random: mulberry32
function rng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function dealCards(k, seed, day) {
  var cards = [];
  for (var i = 0; i < CONFIG.N; i++) cards.push(i < k ? CONFIG.HIGH : CONFIG.LOW);
  var r = rng(seed * 101 + day * 7919);
  for (var j = cards.length - 1; j > 0; j--) {
    var m = Math.floor(r() * (j + 1));
    var t = cards[j]; cards[j] = cards[m]; cards[m] = t;
  }
  return cards;
}

// one day: k dollar cards in the jar, whether pickers may look, the deal number and the day. Everything the screen shows comes from here.
function playDay(k, lookingAllowed, seed, day) {
  var j = jar(k);
  var cards = dealCards(k, seed, day);
  var pickers = CONFIG.CREW.map(function (p, i) {
    var looks = lookingAllowed && looksWhenAllowed(p);
    var felt = looks ? cards[i] : feltRate(p, j);
    var raw = basketsFor(felt, p.nerve);
    var baskets = Math.round(raw);
    return {
      i: i, hope: p.hope, nerve: p.nerve, looks: looks, card: cards[i], felt: felt,
      feltCents: Math.round(felt * 100),
      shakes: p.nerve != null && felt > p.nerve + 1e-9,
      baskets: baskets,
      pay: Math.round(cards[i] * baskets * 100) / 100
    };
  });
  var baskets = 0, wages = 0;
  pickers.forEach(function (p) { baskets += p.baskets; wages += p.pay; });
  wages = Math.round(wages * 100) / 100;
  var short = Math.max(0, CONFIG.ORDER - baskets);
  var fine = short * CONFIG.FINE;
  var nLook = pickers.filter(function (p) { return p.looks; }).length;
  var nShake = pickers.filter(function (p) { return p.shakes; }).length;
  var nHope = pickers.filter(function (p) { return !p.looks && p.felt > j.mean + 1e-9; }).length;
  return {
    day: day, k: k, mean: j.mean, meanCents: Math.round(j.mean * 100), lookingAllowed: lookingAllowed,
    pickers: pickers, baskets: baskets, wages: wages, short: short, fine: fine,
    cost: Math.round((wages + fine) * 100) / 100, filled: short === 0,
    nLook: nLook, nShake: nShake, nHope: nHope
  };
}

// the expected day (over deals), for the calibration check and the verdict's map; whole baskets per picker as on screen
function expectedDay(k, lookingAllowed) {
  var j = jar(k), N = CONFIG.N, pH = k / N;
  var baskets = 0, wages = 0;
  CONFIG.CREW.forEach(function (p) {
    if (lookingAllowed && looksWhenAllowed(p)) {
      var yH = Math.round(basketsFor(CONFIG.HIGH, p.nerve)), yL = Math.round(basketsFor(CONFIG.LOW, p.nerve));
      baskets += pH * yH + (1 - pH) * yL;
      wages += pH * CONFIG.HIGH * yH + (1 - pH) * CONFIG.LOW * yL;
    } else {
      var y = Math.round(basketsFor(feltRate(p, j), p.nerve));
      baskets += y;
      wages += j.mean * y;
    }
  });
  var short = Math.max(0, CONFIG.ORDER - baskets);
  return { k: k, mean: j.mean, baskets: baskets, wages: wages, short: short, fine: short * CONFIG.FINE, cost: wages + short * CONFIG.FINE };
}
function landscape(lookingAllowed) {
  var out = [];
  for (var k = 0; k <= CONFIG.N; k++) out.push(expectedDay(k, lookingAllowed));
  return out;
}
function bestDay() {
  return landscape(false).reduce(function (b, d) { return d.cost < b.cost ? d : b; });
}
function bestWeek() { var b = bestDay(); return { k: b.k, cost: b.cost * CONFIG.DAYS, perDay: b.cost }; }

// the crew under a sure rate, for the calibration check against the paper's sure-rate rows (not on the dial)
function sureCrewMean(w) {
  var s = 0;
  CONFIG.CREW.forEach(function (p) { s += basketsFor(w, p.nerve); });
  return s / CONFIG.N;
}

// the week's reckoning
function reckon(days) {
  var total = 0, filledDays = 0, cheapest = null;
  days.forEach(function (d) { total += d.cost; if (d.filled) filledDays++; if (!cheapest || d.cost < cheapest.cost) cheapest = d; });
  total = Math.round(total * 100) / 100;
  var best = bestWeek();
  var ratio = total / best.cost;
  var tier = ratio <= 1.12 ? 'sharp' : ratio <= 1.5 ? 'sound' : ratio <= 2.2 ? 'dear' : 'ruinous';
  return { total: total, best: best, ratio: ratio, tier: tier, filledDays: filledDays, cheapest: cheapest };
}

if (typeof module !== 'undefined') {
  module.exports = { CONFIG: CONFIG, effort: effort, productivity: productivity, basketsFor: basketsFor, jar: jar, feltRate: feltRate,
    looksWhenAllowed: looksWhenAllowed, rng: rng, dealCards: dealCards, playDay: playDay, expectedDay: expectedDay, landscape: landscape,
    bestDay: bestDay, bestWeek: bestWeek, sureCrewMean: sureCrewMean, reckon: reckon };
}
