// The No-Thanks Box — mechanism. The single source of truth: every rule that moves a number in the game lives here.
// Built from Adena & Huck (2018), WZB Discussion Paper SP II 2016-306r2, "Online fundraising, self-image, and the long-term
// impact of ask avoidance". The paper is the authority where the two disagree.

var CONFIG = {
  // ---- the paper's points (EUR read as £ one to one) ----
  LADDER: [1, 2, 5, 10, 20, 50, 100, 200, 500], // the 1-2-5 ladder; a sign shows four consecutive rungs from its smallest amount
  RUNGS: 4,                 // amounts on a sign: Section 4, four price categories
  SIGN_T1: 10,              // the paper's lower grid starts at 10 (10/20/50/100), Section 4
  SIGN_T2: 20,              // the paper's higher grid starts at 20 (20/50/100/200), Section 4
  SIGNS: [10, 20, 50],      // the smallest amounts the player may paint: the paper's two, and a greedy one above (ours)
  // ---- the regulars: a reconstruction of the paper's two types (Section 3) ----
  // Every regular has a gift in mind (w): they give whenever the sign's smallest amount is within reach of it, box or no box (the altruist of Section 3).
  // Every regular also has a cost of saying no (a): the ego cost of ticking "No, thank you". For most it is nothing (they tick and go). For the rest,
  // when the box is forced and their gift in mind is below the sign, they give the smallest amount rather than tick, if that costs less than the admission
  // (the egoist's strategic donation of Section 3; Figure A3, T3: the extra gifts sit at the grid's minimum).
  N: 24,                    // regulars at the hut: ours, few enough to draw big on a phone
  W_MED: 5.0,               // median gift in mind, £: ours, set so that about one regular in five gives at the paper's lower sign (the paper: one in 125; the village is keener, the ratios between signs are the paper's)
  W_SIG: 0.9,               // spread of the gift in mind (log scale): set so that doubling the sign from 10 to 20 divides the givers by about 2.7 (Table A1: 0.8% against 0.3%)
  THETA: 0.7,               // a regular gives if the gift in mind is at least this fraction of the smallest amount, and gives the nearest amount on the sign (Table A1: median gift 20 at both signs)
  PFIRST: 0.55,             // a regular whose gift in mind lands on the sign's smallest amount gives with this probability, the rest skip: the paper's discussion ("grids set too high will deter small donors"); ours
  ALPHA: 0.35,              // anchoring below the paper's lower sign: the gift in mind shrinks by (s1/10)^ALPHA for signs under 10: the paper's discussion ("grids set too low will lower the perceived expectation"); ours
  P0: 0.60,                 // share of regulars who do not mind ticking the box at all: ours, set with A_MED so that the box multiplies the givers by about 4.3 at the paper's higher sign (Table A1: 1.3% against 0.3%)
  A_MED: 25,                // median cost of ticking, £, among those who mind: ours, see P0
  A_SIG: 0.5,               // spread of that cost (log scale): ours
  LIE_SHARE: 0.09,          // of those who tick a box, the share who tick "I've already given": Figure A4 Panel B, about 45 against 500 a day at the jump
  // ---- the long run ----
  LAMBDA: 0.30,             // each tick of the box is a fresh chance, of this size, that the regular has had enough and does not renew: Table 4, 0.43 to 1.1 fewer online tickets of about 2.7: a third of online buying moved; we take three in ten
  // ---- the game's world: invented ----
  TICKET: 40,               // £ a regular pays for a hut season ticket in August: ours
  SUNDAYS: 5,               // Sundays the player paints the sign: one to practise, one to meet the sign's effect, one for the box, two to use what was learned
  TARGET: 700,              // £ the tour costs: ours, set so that the plain sign alone falls short and the box on the last three Sundays can reach it
  SEED_MOD: 100000
};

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
function normal(r) { var u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function lognormal(r, med, sig) { return med * Math.exp(sig * normal(r)); }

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
    var reg = { id: i, w: lognormal(r, CONFIG.W_MED, CONFIG.W_SIG), a: minds ? lognormal(r, CONFIG.A_MED, CONFIG.A_SIG) : 0, lie: [], shy: r() < CONFIG.PFIRST,
      ticksBorne: 1 + Math.floor(Math.log(1 - r()) / Math.log(1 - CONFIG.LAMBDA)), ticks: 0 };
    // shy: gives even when the gift lands on the smallest amount (the rest skip then: PFIRST); ticksBorne: how many ticks of the box this regular bears before having had enough (geometric: each tick is a fresh LAMBDA chance)
    for (var t = 0; t < CONFIG.SUNDAYS; t++) reg.lie.push(r());
    regs.push(reg);
  }
  return regs;
}

function newGame(seed) { return { seed: seed, regs: makeRegulars(seed), sundays: [], jar: 0 }; }

function nearestRung(rs, x) {
  var g = rs[0], d = Math.abs(Math.log(x / rs[0]));
  for (var i = 1; i < rs.length; i++) { var di = Math.abs(Math.log(x / rs[i])); if (di < d) { d = di; g = rs[i]; } }
  return g;
}
// one regular at the till on Sunday t (0-based), facing a sign starting at s1, with the box forced or not
function decide(reg, t, s1, box) {
  var rs = rungs(s1);
  var w = reg.w * Math.pow(Math.min(1, s1 / CONFIG.SIGN_T1), CONFIG.ALPHA);
  if (w >= CONFIG.THETA * s1) {
    var g = nearestRung(rs, w);
    if (g > s1 || reg.shy) return { kind: 'gave', gift: g };
  }
  if (!box) return { kind: 'continued', gift: 0 };
  if (reg.a >= s1) return { kind: 'ratherGave', gift: s1 };
  return { kind: 'ticked', gift: 0, lie: reg.lie[t] < CONFIG.LIE_SHARE };
}

// play one Sunday: the player's sign and box; returns what happened and advances the game
function playSunday(g, s1, box) {
  var t = g.sundays.length;
  if (t >= CONFIG.SUNDAYS) throw new Error('the Sundays are over');
  var rs = rungs(s1);
  var people = [], gifts = 0, nGave = 0, nRather = 0, nCont = 0, nTick = 0, nLie = 0, nEnough = 0;
  for (var i = 0; i < CONFIG.N; i++) {
    var reg = g.regs[i];
    var d = decide(reg, t, s1, box);
    gifts += d.gift;
    if (d.kind === 'gave') nGave++;
    else if (d.kind === 'ratherGave') nRather++;
    else if (d.kind === 'continued') nCont++;
    else { nTick++; if (d.lie) nLie++; }
    var p = { id: i, kind: d.kind, gift: d.gift, lie: !!d.lie, enough: false };
    if (d.kind === 'ticked') { reg.ticks++; if (reg.ticks === reg.ticksBorne) { p.enough = true; nEnough++; } } // this tick was one too many: they will not renew
    people.push(p);
  }
  var sunday = { t: t, s1: s1, rungs: rs, box: box, people: people, gifts: gifts, nGave: nGave, nRather: nRather, nGivers: nGave + nRather, nCont: nCont, nTick: nTick, nLie: nLie, nEnough: nEnough };
  g.jar += gifts; g.sundays.push(sunday);
  return sunday;
}

// August: who renews, and what the five Sundays cost the hut
function ledger(g) {
  var lost = 0, everTicked = 0;
  for (var i = 0; i < CONFIG.N; i++) { if (g.regs[i].ticks > 0) everTicked++; if (g.regs[i].ticks >= g.regs[i].ticksBorne) lost++; }
  return { jar: g.jar, tour: g.jar >= CONFIG.TARGET, lost: lost, everTicked: everTicked, loss: lost * CONFIG.TICKET, renew: CONFIG.N - lost };
}

function runPlan(seed, plan) {
  var g = newGame(seed);
  for (var t = 0; t < CONFIG.SUNDAYS; t++) playSunday(g, plan[t].s1, plan[t].box);
  return { game: g, ledger: ledger(g) };
}

// the best plan on these regulars, among plans of the sensible shape: one sign while the box is off, then the box on for the last k Sundays at one sign.
// Best: fills the jar and loses the fewest regulars; among those, the fuller jar.
function bestPlans(seed) {
  var signs = CONFIG.SIGNS, S = CONFIG.SUNDAYS, best = null;
  for (var k = 0; k <= S; k++) {
    for (var pi = 0; pi < signs.length; pi++) {
      for (var bi = 0; bi < signs.length; bi++) {
        if (k === 0 && bi > 0) break;
        if (k === S && pi > 0) continue;
        var plan = [];
        for (var t = 0; t < S; t++) { var b = t >= S - k; plan.push({ s1: b ? signs[bi] : signs[pi], box: b }); }
        var L = runPlan(seed, plan).ledger;
        if (!L.tour) continue;
        if (!best || L.lost < best.ledger.lost || (L.lost === best.ledger.lost && L.jar > best.ledger.jar)) best = { plan: plan, ledger: L, k: k };
      }
    }
  }
  return best;
}

// a fair village: the sign alone cannot fill the jar (else the box is never needed and its lesson never comes),
// and the box on the last three Sundays at some sign can (else the aim cannot be met by sensible play). Steps the seed until both hold.
function fairSeed(seed) {
  for (var tries = 0; tries < 200; tries++) {
    var s = ((seed + tries - 1) % CONFIG.SEED_MOD) + 1;
    if (isFair(s)) return s;
  }
  return seed;
}
function isFair(seed) {
  var signs = CONFIG.SIGNS, S = CONFIG.SUNDAYS, plainBest = 0, lateBest = 0;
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

var MECH = { CONFIG: CONFIG, rng: rng, rungs: rungs, nearestRung: nearestRung, makeRegulars: makeRegulars, newGame: newGame, decide: decide, playSunday: playSunday, ledger: ledger, runPlan: runPlan, bestPlans: bestPlans, fairSeed: fairSeed, isFair: isFair };
if (typeof module !== 'undefined') module.exports = MECH;
