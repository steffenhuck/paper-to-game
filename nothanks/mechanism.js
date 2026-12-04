// The No-Thanks Box — mechanism. The single source of truth: every rule that moves a number in the game lives here.
// Runs unchanged in Node (calibration.js, numbers.js, loop.js) and in the browser (inlined verbatim by build.py).
// Built from Adena & Huck (2018), WZB Discussion Paper SP II 2016-306r2, "Online fundraising, self-image, and the long-term
// impact of ask avoidance". The paper is the authority where the two disagree.

var CONFIG = {
  // ---- the paper's points (EUR read as £ one to one) ----
  LADDER: [1, 2, 5, 10, 20, 50, 100, 200, 500], // the 1-2-5 ladder; a sign shows four consecutive rungs from its smallest amount
  RUNGS: 4,                 // amounts on a sign: Section 4, four price categories
  SIGN_T1: 10,              // the paper's lower grid starts at 10 (10/20/50/100), Section 4
  SIGN_T2: 20,              // the paper's higher grid starts at 20 (20/50/100/200), Section 4
  SIGNS: [1, 2, 5, 10, 20, 50], // the smallest amounts the player may paint: the paper's two, and four it never ran (ours)
  // ---- the regulars: a reconstruction of the paper's two types (Section 3), see the memo ----
  // Every regular has a gift in mind (w): they give whenever the sign's smallest amount is within reach of it, box or no box (the altruist of Section 3).
  // Every regular also has a cost of saying no (a): the ego cost of ticking "No, thank you". For most it is nothing (they tick and go). For the rest,
  // when the box is forced and their gift in mind is below the sign, they give the smallest amount rather than tick, if that costs less than the admission
  // (the egoist's strategic donation of Section 3: pooling at the cheapest gift; Figure A3, T3: the extra gifts sit at the grid's minimum).
  N: 24,                    // regulars at the hut: ours, few enough to draw big on a phone
  W_MED: 5.0,               // median gift in mind, £: ours, set so that about one regular in five gives at the paper's lower sign (the paper: one in 125; the village is keener, the ratios between signs are the paper's)
  W_SIG: 0.9,              // spread of the gift in mind (log scale): set so that doubling the sign from 10 to 20 divides the givers by about 2.7 (Table A1: 0.8% against 0.3%)
  THETA: 0.7,               // a regular gives if the gift in mind is at least this fraction of the smallest amount, and gives the nearest amount on the sign (Table A1: median gift 20 at both signs; Figure A3: at the 10 sign, 13 of 29 gave 10, the rest 20 or more)
  PFIRST: 0.55,              // a regular whose gift in mind lands on the sign's smallest amount gives with this probability, the rest skip: the paper's discussion ("grids set too high will deter small donors"); the value is ours, set so that the gift barely moves when the sign doubles (Table A1: 25 against 27)
  ALPHA: 0.35,               // anchoring below the paper's lower sign: the gift in mind shrinks by (s1/10)^ALPHA for signs under 10: the paper's discussion ("grids set too low will lower the perceived expectation and induce lower donations"); the strength is ours, the paper never ran a sign below 10
  P0: 0.60,                 // share of regulars who do not mind ticking the box at all: ours, set with A_MED so that the box multiplies the givers by about 4.3 at the paper's higher sign (Table A1: 1.3% against 0.3%)
  A_MED: 25,                // median cost of ticking, £, among those who mind: ours, see P0
  A_SIG: 0.5,               // spread of that cost (log scale): ours
  MOOD_SIG: 0,              // season-to-season wobble of the gift in mind (log scale): ours, set to none so that the same sign draws the same regulars every season and the best plan on these regulars is exact; the author may add wobble here
  LIE_SHARE: 0.09,          // of those who tick a box, the share who tick "I've already given": Figure A4 Panel B, about 45 against 500 a day at the jump
  // ---- the long run ----
  LAMBDA: 0.30,             // share of box-tickers who avoid the screen from the next season on: Table 4, 0.43 to 1.1 fewer online tickets of about 2.7 (Table A1, t1): a third of online buying moved; we take three in ten
  NU: 0.40,                 // of the avoiders, the share who leave the hut for the van (lost to the club): ours. At the opera nearly all of them bought at the box office instead (Tables 6 and 7: no significant loss in total); the paper warns that elsewhere "more severe consequences could have materialized"
  // ---- the game's world: invented, see the memo ----
  CARD: 150,                // £ a regular pays for a season card at the screen (or in cash at the hatch): ours, a season of Saturday teas for a family; still far kinder to the box than the paper's proportions (46 cents gained against 17 to 53 euros of ticket buying moved, per head)
  SEASONS: 5,               // seasons the player paints the sign: the number of things there are to find out, plus practice
  TARGET: 700,              // £ the tour costs: ours, set from the numbers table so that the plain sign alone falls short and one or two seasons with the box can reach it
  SEED_MOD: 100000
};

// ---- random numbers: mulberry32, one stream per use so a plan never changes another plan's draws ----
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
function normal(r) { // Box-Muller
  var u = 1 - r(), v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function lognormal(r, med, sig) { return med * Math.exp(sig * normal(r)); }

// the four amounts on a sign whose smallest amount is s1
function rungs(s1) {
  var i = CONFIG.LADDER.indexOf(s1);
  if (i < 0) throw new Error('not on the ladder: ' + s1);
  return CONFIG.LADDER.slice(i, i + CONFIG.RUNGS);
}

// the regulars of one game: every draw a regular will ever need is made here, so the same seed means the same people whatever the player does
function makeRegulars(seed) {
  var r = rng(seed * 7919 + 13);
  var regs = [];
  for (var i = 0; i < CONFIG.N; i++) {
    var minds = r() >= CONFIG.P0;
    var reg = { id: i, w: lognormal(r, CONFIG.W_MED, CONFIG.W_SIG), a: minds ? lognormal(r, CONFIG.A_MED, CONFIG.A_SIG) : 0, mood: [], lie: [], shy: r() < CONFIG.PFIRST, ticksBorne: 1 + Math.floor(Math.log(1 - r()) / Math.log(1 - CONFIG.LAMBDA)), goesTo: r() < CONFIG.NU ? 'van' : 'hatch', ticks: 0 };
    // shy: gives even when the gift lands on the smallest amount (the rest skip then: PFIRST); ticksBorne: how many ticks of the box this regular bears before leaving the screen (geometric: each tick is a fresh LAMBDA chance); goesTo: where they go then
    for (var t = 0; t < CONFIG.SEASONS; t++) { reg.mood.push(Math.exp(CONFIG.MOOD_SIG * normal(r))); reg.lie.push(r()); }
    regs.push(reg);
  }
  return regs;
}

// a fresh game: everyone comes to the screen
function newGame(seed) {
  return { seed: seed, regs: makeRegulars(seed), where: new Array(CONFIG.N).fill('screen'), seasons: [], jar: 0, hut: 0 };
}

// one regular at the screen in season t (0-based), facing a sign starting at s1, with the box forced or not
function nearestRung(rs, x) {
  var g = rs[0], d = Math.abs(Math.log(x / rs[0]));
  for (var i = 1; i < rs.length; i++) { var di = Math.abs(Math.log(x / rs[i])); if (di < d) { d = di; g = rs[i]; } }
  return g;
}
function decide(reg, t, s1, box) {
  var rs = rungs(s1);
  var w = reg.w * reg.mood[t] * Math.pow(Math.min(1, s1 / CONFIG.SIGN_T1), CONFIG.ALPHA); // a sign below the paper's lower one pulls the gift in mind down; above it, the sign deters instead (THETA, PFIRST)
  if (w >= CONFIG.THETA * s1) {
    var g = nearestRung(rs, w);
    if (g > s1 || reg.shy) return { kind: 'gave', gift: g }; // shy here means: not put off by being a smallest-amount giver
  }
  if (!box) return { kind: 'continued', gift: 0 };
  if (reg.a >= s1) return { kind: 'ratherGave', gift: s1 };
  return { kind: 'ticked', gift: 0, lie: reg.lie[t] < CONFIG.LIE_SHARE };
}

// play one season: the player's sign and box; returns what happened and advances the game
function playSeason(g, s1, box) {
  var t = g.seasons.length;
  if (t >= CONFIG.SEASONS) throw new Error('the seasons are over');
  var rs = rungs(s1);
  var people = [], gifts = 0, nGave = 0, nRather = 0, nCont = 0, nTick = 0, nLie = 0, atScreen = 0, atHatch = 0, atVan = 0, newAvoid = [];
  for (var i = 0; i < CONFIG.N; i++) {
    var reg = g.regs[i], wh = g.where[i];
    if (wh === 'hatch') { atHatch++; people.push({ id: i, where: wh, kind: 'hatch', gift: 0 }); continue; }
    if (wh === 'van') { atVan++; people.push({ id: i, where: wh, kind: 'van', gift: 0 }); continue; }
    atScreen++;
    var d = decide(reg, t, s1, box);
    gifts += d.gift;
    if (d.kind === 'gave') nGave++;
    else if (d.kind === 'ratherGave') nRather++;
    else if (d.kind === 'continued') nCont++;
    else { nTick++; if (d.lie) nLie++; }
    var p = { id: i, where: 'screen', kind: d.kind, gift: d.gift, lie: !!d.lie, leaves: null };
    if (d.kind === 'ticked') { reg.ticks++; if (reg.ticks >= reg.ticksBorne) { p.leaves = reg.goesTo; newAvoid.push(p); } } // every tick is a fresh chance to drive them off: the paper measured one season of the box; a second is ours
    people.push(p);
  }
  var hut = CONFIG.CARD * (CONFIG.N - atVan);
  var season = { t: t, s1: s1, rungs: rs, box: box, people: people, gifts: gifts, nGave: nGave, nRather: nRather, nGivers: nGave + nRather, nCont: nCont, nTick: nTick, nLie: nLie,
    atScreen: atScreen, atHatch: atHatch, atVan: atVan, hut: hut, newHatch: newAvoid.filter(function (p) { return p.leaves === 'hatch'; }).length, newVan: newAvoid.filter(function (p) { return p.leaves === 'van'; }).length };
  // the avoiders leave the screen from next season on
  for (var k = 0; k < newAvoid.length; k++) g.where[newAvoid[k].id] = newAvoid[k].leaves;
  g.jar += gifts; g.hut += hut; g.seasons.push(season);
  return season;
}

// the year after the player hands over: no sign, the hut as it was left
function yearAfter(g) {
  var atVan = 0, atHatch = 0;
  for (var i = 0; i < CONFIG.N; i++) { if (g.where[i] === 'van') atVan++; else if (g.where[i] === 'hatch') atHatch++; }
  return { hut: CONFIG.CARD * (CONFIG.N - atVan), atVan: atVan, atHatch: atHatch, atScreen: CONFIG.N - atVan - atHatch };
}

// the club's money over the five seasons and the year after
function ledger(g) {
  var ya = yearAfter(g);
  return { jar: g.jar, hut: g.hut, after: ya.hut, total: g.jar + g.hut + ya.hut, tour: g.jar >= CONFIG.TARGET, atScreen: ya.atScreen, atHatch: ya.atHatch, atVan: ya.atVan };
}

// run a whole plan on a seed: plan = [{s1, box}, ...] of length SEASONS
function runPlan(seed, plan) {
  var g = newGame(seed);
  for (var t = 0; t < CONFIG.SEASONS; t++) playSeason(g, plan[t].s1, plan[t].box);
  return { game: g, ledger: ledger(g) };
}

// the best plan on these regulars, among plans of the sensible shape: one sign while the box is off, then the box on for the last k seasons
// (0 to all of them) at one sign. Boxing later is never dearer (a leaver costs the hut every season after the tick), so this shape holds the best plans.
// Returns the plan with the most money that still sends the girls on tour (null if none does), and the most money regardless.
function bestPlans(seed) {
  var signs = CONFIG.SIGNS, S = CONFIG.SEASONS, bestTour = null, bestAny = null;
  for (var k = 0; k <= S; k++) {
    for (var pi = 0; pi < signs.length; pi++) {
      for (var bi = 0; bi < signs.length; bi++) {
        if (k === 0 && bi > 0) break;
        if (k === S && pi > 0) continue;
        var plan = [];
        for (var t = 0; t < S; t++) { var b = t >= S - k; plan.push({ s1: b ? signs[bi] : signs[pi], box: b }); }
        var L = runPlan(seed, plan).ledger;
        if (!bestAny || L.total > bestAny.ledger.total) bestAny = { plan: plan, ledger: L, k: k };
        if (L.tour && (!bestTour || L.total > bestTour.ledger.total)) bestTour = { plan: plan, ledger: L, k: k };
      }
    }
  }
  return { tour: bestTour, any: bestAny };
}

// a fair village: the sign alone cannot pay for the tour (else the box is never needed and its lesson never comes),
// and the box for the last three seasons at some sign can (else the aim cannot be met by sensible play). Steps the seed until both hold.
function fairSeed(seed) {
  for (var tries = 0; tries < 200; tries++) {
    var s = ((seed + tries - 1) % CONFIG.SEED_MOD) + 1;
    if (isFair(s)) return s;
  }
  return seed;
}
function isFair(seed) {
  var signs = CONFIG.SIGNS, S = CONFIG.SEASONS, plainBest = 0, lateBest = 0;
  for (var pi = 0; pi < signs.length; pi++) {
    var plain = []; for (var t = 0; t < S; t++) plain.push({ s1: signs[pi], box: false });
    plainBest = Math.max(plainBest, runPlan(seed, plain).ledger.jar);
    for (var bi = 0; bi < signs.length; bi++) {
      var late = []; for (var u = 0; u < S; u++) late.push(u >= S - 3 ? { s1: signs[bi], box: true } : { s1: signs[pi], box: false });
      lateBest = Math.max(lateBest, runPlan(seed, late).ledger.jar);
    }
  }
  return plainBest < CONFIG.TARGET && lateBest >= CONFIG.TARGET;
}

// words for a plan, for the verdict and the tables
function planWords(plan) {
  return plan.map(function (p) { return '£' + p.s1 + (p.box ? '+box' : ''); }).join(', ');
}

var MECH = { CONFIG: CONFIG, rng: rng, rungs: rungs, nearestRung: nearestRung, makeRegulars: makeRegulars, newGame: newGame, decide: decide, playSeason: playSeason, yearAfter: yearAfter, ledger: ledger, runPlan: runPlan, bestPlans: bestPlans, fairSeed: fairSeed, isFair: isFair, planWords: planWords };
if (typeof module !== 'undefined') module.exports = MECH;
