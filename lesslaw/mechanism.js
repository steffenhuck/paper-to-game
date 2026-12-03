/* Five Days in Ten — mechanism. The single source of truth.
   Built from Bohnet, Frey & Huck (2001), "More Order with Less Law: On Contract Enforcement, Trust, and Crowding",
   American Political Science Review 95(1): 131–144. Runs unchanged in Node (calibration.js) and in the browser
   (inlined verbatim by build.py). No DOM in here. All rules that move anything on screen live in this file. */

var CONFIG = {
  // --- Payoffs, in coins. coins = (lab cents - 50) / 10, which is the paper's normalisation x10 (Fig. 1; Appendix C payoff table).
  PAY_BUILD_OWNER: 10,      // (T,P): 1 for player 1           — lab: 150 cents
  PAY_BUILD_BUILDER: 10,    // (T,P): 1 for player 2           — lab: 150 cents
  PAY_CAUGHT_OWNER: 10,     // (T,P̄,L): 1 for player 1         — lab: 150 cents (perfect expectation damages)
  PAY_CAUGHT_BUILDER: 7,    // (T,P̄,L): 1 - c, c = .3          — lab: 120 cents
  PAY_FREE_OWNER: -3,       // (T,P̄,L̄): -a, a = .3            — lab: 20 cents
  PAY_FREE_BUILDER: 20,     // (T,P̄,L̄): 1 + b, b = 1          — lab: 250 cents
  PAY_IDLE: 0,              // (T̄): 0 for both                 — lab: 50 cents
  // --- The court.
  DAYS: 10,                 // p in tenths: the court sits `days` of 10; a runaway is caught iff the court sits that day.
                            // The lab drew a card from a pile of red and black cards (footnote 20); p in {.1, .5, .9}.
  COST_PER_DAY: 1,          // our choice: "increasing p costs resources; decreasing p saves resources" (Discussion), priced at a coin a day
  // --- The town.
  N_BUILDERS: 10,           // our choice: ten tiles fit a phone; types are visible, as the paper's first movers see them (perfect signal, fn. 15)
  H0: 4,                    // our choice: the lab's first-round performance among trusted was around 40% (Table 4, rounds 1-3)
  SEASONS: 6,               // our choice: the lab's long run was six rounds under low p (rounds 4-9, Table 3)
  PURSE0: 8,                // our choice: one full court is affordable at once
  INCOME: 4,                // our choice: 8 + 5x4 = 28 coins buys three full courts of eight days; four coins are left over and tempt a half-court
  SWITCH_PER_SEASON: 1,     // our discretisation of Proposition 2 / Appendix B: the type with the higher average earnings grows, one builder a season
  // --- The lab's record, for the end screen (typeset tables, not read off a figure).
  LAB_PERFORMANCE_ROUNDS_4_9: [0.41, 0.61, 0.63, 0.69, 0.67, 0.77],   // Table 5, performance rate, random matching, all low-p rounds
  LAB_SWITCHERS: { breachToPerform: 33, unpredicted: 4, fixed: 32, n: 69 }, // Table 7
  LAB_P: [0.1, 0.5, 0.9]    // Table 3
};

/* ---------- The paper's sums (Proposition 1) ---------- */

// What a hired knave expects from running, with the court sitting `days` of DAYS. Eq. (1) with delta = 0, in coins.
function runTake(days) {
  var p = days / CONFIG.DAYS;
  return p * CONFIG.PAY_CAUGHT_BUILDER + (1 - p) * CONFIG.PAY_FREE_BUILDER;
}
// A knave runs iff running beats building: p(1-c) + (1-p)(1+b) > 1, i.e. p < b/(b+c). Eq. (2).
function knaveRuns(days) { return runTake(days) > CONFIG.PAY_BUILD_BUILDER; }

// What an owner expects from hiring a knave who will run. Eq. (3): p - a(1-p) > 0, i.e. p > a/(1+a).
function hireGain(days) {
  var p = days / CONFIG.DAYS;
  return p * CONFIG.PAY_CAUGHT_OWNER + (1 - p) * CONFIG.PAY_FREE_OWNER;
}
// An owner hires a knave iff the knave would build (high p) or the gamble on a runaway pays on average.
function ownerHiresKnave(days) {
  if (!knaveRuns(days)) return CONFIG.PAY_BUILD_OWNER > CONFIG.PAY_IDLE;
  return hireGain(days) > CONFIG.PAY_IDLE;
}
// The three regimes of Proposition 1.
function regime(days) {
  if (!knaveRuns(days)) return 'high';
  if (ownerHiresKnave(days)) return 'medium';
  return 'low';
}
// The paper's thresholds in p, for the calibration check: a/(1+a) and b/(b+c).
function paperThresholds() {
  var a = -CONFIG.PAY_FREE_OWNER / 10, b = (CONFIG.PAY_FREE_BUILDER - 10) / 10, c = (10 - CONFIG.PAY_CAUGHT_BUILDER) / 10;
  return { a: a, b: b, c: c, low: a / (1 + a), high: b / (b + c) };
}

/* ---------- Random draws: one seeded generator, the only randomness in the game ---------- */

function makeRng(seed) {
  var s = (seed >>> 0) || 1;
  return function () { // mulberry32
    s = (s + 0x6D2B79F5) >>> 0;
    var t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- The game state ---------- */

function newGame(seed) {
  var kinds = [];
  for (var i = 0; i < CONFIG.N_BUILDERS; i++) kinds.push(i < CONFIG.H0 ? 'honest' : 'knave');
  // honest builders start in the middle of the two rows, knaves around them (layout only; counts are what matter)
  var order = [2, 3, 6, 7, 1, 4, 5, 8, 0, 9];
  var placed = new Array(CONFIG.N_BUILDERS);
  for (var j = 0; j < CONFIG.N_BUILDERS; j++) placed[order[j]] = kinds[j];
  return {
    seed: seed >>> 0,
    rand: makeRng(seed),
    season: 0,                 // seasons played so far
    kinds: placed,             // 'honest' | 'knave' per tile
    purse: CONFIG.PURSE0,
    houses: 0,                 // the aim's unit: contracts performed
    log: []                    // one entry per season played
  };
}

function honestCount(state) { var n = 0; for (var i = 0; i < state.kinds.length; i++) if (state.kinds[i] === 'honest') n++; return n; }
function isOver(state) { return state.season >= CONFIG.SEASONS; }

// What the control sets, before commitment: the cost and the odds. Nothing about how the town will answer.
function preview(state, days) {
  var cost = days * CONFIG.COST_PER_DAY;
  return { days: days, cost: cost, affordable: cost <= state.purse, catchIn10: days, purseAfter: state.purse - cost };
}

/* ---------- One season ---------- */

function playSeason(state, days) {
  if (isOver(state)) throw new Error('the game is over');
  days = Math.max(0, Math.min(CONFIG.DAYS, Math.floor(days)));
  var cost = days * CONFIG.COST_PER_DAY;
  if (cost > state.purse) throw new Error('cannot afford ' + days + ' days');
  var hires = ownerHiresKnave(days), runs = knaveRuns(days);
  var builders = [], houses = 0, runaways = 0, caught = 0, free = 0;
  var honestTotal = 0, knaveTotal = 0, nH = 0, nK = 0;
  for (var i = 0; i < state.kinds.length; i++) {
    var kind = state.kinds[i], b = { i: i, kind: kind, hired: false, built: false, ran: false, card: null, earned: 0, ownerGot: 0 };
    if (kind === 'honest') {
      b.hired = true; b.built = true; b.earned = CONFIG.PAY_BUILD_BUILDER; b.ownerGot = CONFIG.PAY_BUILD_OWNER; houses++;
      honestTotal += b.earned; nH++;
    } else {
      nK++;
      if (!hires) { b.earned = CONFIG.PAY_IDLE; b.ownerGot = CONFIG.PAY_IDLE; }
      else if (!runs) { b.hired = true; b.built = true; b.earned = CONFIG.PAY_BUILD_BUILDER; b.ownerGot = CONFIG.PAY_BUILD_OWNER; houses++; }
      else {
        b.hired = true; b.ran = true; runaways++;
        var r = state.rand();                       // the draw: a card from a deck of DAYS with `days` red cards
        if (r < days / CONFIG.DAYS) { b.card = 'red'; caught++; b.earned = CONFIG.PAY_CAUGHT_BUILDER; b.ownerGot = CONFIG.PAY_CAUGHT_OWNER; }
        else { b.card = 'black'; free++; b.earned = CONFIG.PAY_FREE_BUILDER; b.ownerGot = CONFIG.PAY_FREE_OWNER; }
      }
      knaveTotal += b.earned;
    }
    builders.push(b);
  }
  var honestAvg = nH ? honestTotal / nH : null, knaveAvg = nK ? knaveTotal / nK : null;
  // Crowding: one builder copies the kind that earned more per head (Proposition 2; no change if equal or a kind is absent).
  var switchFrom = null, switchTile = -1;
  if (nH && nK && honestAvg !== knaveAvg) {
    switchFrom = honestAvg > knaveAvg ? 'knave' : 'honest';
    var candidates = [];
    for (var k = 0; k < builders.length; k++) if (builders[k].kind === switchFrom) candidates.push(k);
    // the poorest of the losing kind; ties broken by the seeded draw (which tile changes is layout, not outcome)
    var minEarn = Infinity; for (var c1 = 0; c1 < candidates.length; c1++) minEarn = Math.min(minEarn, builders[candidates[c1]].earned);
    var poorest = []; for (var c2 = 0; c2 < candidates.length; c2++) if (builders[candidates[c2]].earned === minEarn) poorest.push(candidates[c2]);
    switchTile = poorest[Math.floor(state.rand() * poorest.length)];
  }
  var newKinds = state.kinds.slice();
  if (switchTile >= 0) newKinds[switchTile] = switchFrom === 'knave' ? 'honest' : 'knave';
  var entry = {
    season: state.season + 1, days: days, cost: cost, regime: regime(days),
    hires: hires, runs: runs, runTake: runTake(days), hireGain: hireGain(days),
    builders: builders, houses: houses, runaways: runaways, caught: caught, free: free,
    honestBefore: nH, knavesBefore: nK, honestAvg: honestAvg, knaveAvg: knaveAvg,
    switchFrom: switchFrom, switchTile: switchTile, honestAfter: honestCount({ kinds: newKinds }),
    purseBefore: state.purse, purseAfterCourt: state.purse - cost, purseAfterIncome: state.purse - cost + CONFIG.INCOME,
    housesBefore: state.houses, housesAfter: state.houses + houses
  };
  var next = {
    seed: state.seed, rand: state.rand, season: state.season + 1, kinds: newKinds,
    purse: state.purse - cost + CONFIG.INCOME, houses: state.houses + houses, log: state.log.concat([entry])
  };
  return { entry: entry, state: next };
}

/* ---------- The best possible, by search over every schedule (expected switching, no draws needed on the best road) ---------- */

function expectedSwitch(days, h) {
  var k = CONFIG.N_BUILDERS - h;
  if (!h || !k) return 0;
  var reg = regime(days);
  if (reg === 'high') return 0;
  if (reg === 'low') return +1;
  var kAvg = runTake(days);
  return kAvg > CONFIG.PAY_BUILD_BUILDER ? -1 : (kAvg < CONFIG.PAY_BUILD_BUILDER ? +1 : 0);
}
function expectedHouses(days, h) { return regime(days) === 'high' ? CONFIG.N_BUILDERS : h; }

function bestPossible() {
  var memo = {};
  function go(t, h, purse) {
    if (t === CONFIG.SEASONS) return { houses: 0, path: [] };
    var key = t + ',' + h + ',' + purse;
    if (memo[key]) return memo[key];
    var best = null;
    for (var d = 0; d <= Math.min(CONFIG.DAYS, Math.floor(purse / CONFIG.COST_PER_DAY)); d++) {
      var nh = Math.max(0, Math.min(CONFIG.N_BUILDERS, h + expectedSwitch(d, h)));
      var rest = go(t + 1, nh, purse - d * CONFIG.COST_PER_DAY + CONFIG.INCOME);
      var v = expectedHouses(d, h) + rest.houses;
      if (!best || v > best.houses) best = { houses: v, path: [d].concat(rest.path) };
    }
    memo[key] = best; return best;
  }
  return go(0, CONFIG.H0, CONFIG.PURSE0);
}

// The road with the court shut every season, for the verdict's comparison ("less law").
function darkRoad() {
  var h = CONFIG.H0, houses = 0;
  for (var t = 0; t < CONFIG.SEASONS; t++) { houses += h; h = Math.min(CONFIG.N_BUILDERS, h + expectedSwitch(0, h)); }
  return { houses: houses, honestEnd: h };
}

/* ---------- Facts for the verdict ---------- */

function verdictFacts(state) {
  var seasons = { high: 0, medium: 0, low: 0 }, lostToKnaves = 0, wonFromKnaves = 0, coinsOnMiddle = 0, coinsOnFull = 0, housesByRegime = { high: 0, medium: 0, low: 0 };
  var wastedOnTen = 0, idleLow = 0;
  for (var i = 0; i < state.log.length; i++) {
    var e = state.log[i];
    seasons[e.regime]++;
    housesByRegime[e.regime] += e.houses;
    if (e.switchFrom === 'honest') lostToKnaves++;
    if (e.switchFrom === 'knave') wonFromKnaves++;
    if (e.regime === 'medium') coinsOnMiddle += e.cost;
    if (e.regime === 'high') { coinsOnFull += e.cost; wastedOnTen += e.cost - 8 * CONFIG.COST_PER_DAY; }
    if (e.regime === 'low') idleLow += e.cost;
  }
  var best = bestPossible();
  return {
    houses: state.houses, best: best.houses, bestPath: best.path, dark: darkRoad(),
    honestEnd: honestCount(state), knavesEnd: CONFIG.N_BUILDERS - honestCount(state), purse: state.purse - CONFIG.INCOME,
    seasons: seasons, housesByRegime: housesByRegime, lostToKnaves: lostToKnaves, wonFromKnaves: wonFromKnaves,
    coinsOnMiddle: coinsOnMiddle, coinsOnFull: coinsOnFull, wastedOnTen: wastedOnTen, coinsOnShutDays: idleLow,
    seed: state.seed
  };
}

/* ---------- Exports ---------- */

var MECHANISM = {
  CONFIG: CONFIG, runTake: runTake, knaveRuns: knaveRuns, hireGain: hireGain, ownerHiresKnave: ownerHiresKnave, regime: regime,
  paperThresholds: paperThresholds, makeRng: makeRng, newGame: newGame, honestCount: honestCount, isOver: isOver, preview: preview,
  playSeason: playSeason, expectedSwitch: expectedSwitch, expectedHouses: expectedHouses, bestPossible: bestPossible, darkRoad: darkRoad,
  verdictFacts: verdictFacts
};
if (typeof module !== 'undefined' && module.exports) module.exports = MECHANISM;
