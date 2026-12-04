// The Question Before — mechanism. The single source of truth: every rule that moves anything on screen lives here.
// Runs unchanged in Node (node calibration.js) and in the browser (build.py inlines this file verbatim).
// Reconstructed from Barron, Becker & Huck (2025), "Motivated political reasoning: On the emergence of belief-value
// constellations", European Economic Review 172, 104929. Only the PDF was available; numbers marked "read off" come
// from its figures, the rest from its tables and text. Numbers marked "our choice" are the game's.
var CONFIG = {
  POOL: 1863,                                   // Section 1: 1,863 participants, nationally representative US sample
  ROOMS: { small: 100, usual: 375, packed: 750 }, // our choice; "usual" ≈ the paper's cells (363–385 per treatment, Table 1)
  ITEMS: 6,                                     // Table 2: six debates, one factual and one moral statement each

  // Who sits where: share of the room at each left–right position 1..10 ("In political matters, people talk of the
  // left and the right", Section 2.3). Our choice, read off the star sizes in Fig. 4; the sample leans left.
  P_SHARE: [0.09, 0.11, 0.14, 0.12, 0.20, 0.12, 0.08, 0.07, 0.03, 0.04],
  LEFT_MAX: 4,                                  // Table 3 note (iv): "left" = below the sample mean of the 1–10 scale; Fig. 4 puts the mean near 4.5

  // Mean factual belief (1 very unlikely … 5 very likely, coded so that "likely" favours the left's values) by camp and
  // regime. Table 3, column 1: constant 3.325, Pol. attitude +0.269, ValueSalient −0.124, interaction +0.199.
  CAMP_MEAN: {
    cold:  { right: 3.325, left: 3.594 },       // ValueNotSalient: beliefs asked cold
    moral: { right: 3.201, left: 3.669 }        // ValueSalient: the moral statements asked first
  },
  // The shape along the ten seats, read off Fig. 4 (purple stars: ValueNotSalient; pink stars: ValueSalient). Each camp's
  // ten readings are shifted by one constant so that the camp mean lands exactly on Table 3 (see blockTargets).
  BLOCK_SHAPE: {
    cold:  [3.72, 3.63, 3.54, 3.50, 3.47, 3.43, 3.25, 3.15, 3.25, 3.15],
    moral: [3.80, 3.72, 3.65, 3.49, 3.40, 3.37, 3.02, 2.98, 3.00, 2.90]
  },
  // Noise around the means. A person's six answers share a person effect (PERSON_SD); each debate adds a shock shared by
  // that debate's belief and moral answer (TOPIC_SD, loaded by TOPIC_B on the belief and TOPIC_V on the value: a person
  // who feels strongly about abortion answers both abortion statements in step), and each answer adds its own (ITEM_SD).
  // Our choice, tuned so that (a) the room's five-bar histogram matches Fig. 3a, (b) the value–belief correlation
  // matches Fig. 1a and (c) the night-to-night wobble of the left–right difference-in-differences on 375 + 385 people
  // is close to Table 3's clustered SE of 0.067 (calibration.js).
  PERSON_SD: 0.22,
  TOPIC_SD: 1.0,
  TOPIC_B: 0.78,
  TOPIC_V: 0.9,
  ITEM_SD: 1.05,

  // What each opener does to beliefs. The jar and the stranger are added to the moral question (Table 1: ConvinceSelf
  // and ConvinceOther both elicit values and beliefs), and add nothing of their own:
  //   jar: Fig. 5a–c, CDFs of beliefs, values and donations in ConvinceSelf lie on ValueSalient's (Hypothesis 3A rejected)
  //   stranger: Table 4, ConvinceOther × Pol. attitude = 0.005 [0.074] (Hypothesis 3B rejected); main effect 0.089 [0.058], n.s.
  OPENERS: {
    cold:     { regime: 'cold',  asksValues: false, shift: 0 },
    moral:    { regime: 'moral', asksValues: true,  shift: 0 },
    jar:      { regime: 'moral', asksValues: true,  shift: 0 },
    stranger: { regime: 'moral', asksValues: true,  shift: 0 }
  },

  // Moral statements (1 strongly disagree … 5 strongly agree, coded so that "agree" is the left's usual position).
  // Mean 3.25 and the five shares read off Fig. 5b; Spearman R with left–right = −0.29 (Fig. 1b) and with beliefs
  // = 0.37 (Fig. 1a). VALUE_SLOPE and VALUE_RHO are our choice, tuned to those two correlations.
  VALUE_MEAN: 3.25,
  VALUE_SLOPE: -0.17,                           // per step on the 1–10 scale
  VALUE_PERSON_SD: 0.62,
  VALUE_ITEM_SD: 1.05,
  VALUE_RHO: 0.55,                              // correlation of the person effects behind beliefs and values

  // Donations: $3 per charity split between the charity and oneself (Section 2.1). Mean about $0.72 and about 45% giving
  // nothing read off Fig. 5c; Spearman R with beliefs 0.16–0.18 (Fig. 2a, b) and with values 0.19 (Fig. 2c).
  // The functional form is our choice, tuned to those readings.
  DON_BASE: 0.06,
  DON_SCALE: 1.7,
  DON_BELIEF: 0.12,
  DON_VALUE: 0.12,
  DON_PERSON_SD: 0.75,
  DON_ITEM_SD: 0.62,

  WOBBLE: 1.65,                                 // our choice: the halo on a bar is ± this many standard errors (one night in ten lands outside it by luck)
  FLAT: 0.1                                     // our choice: the room counts as moved only if its average shifts by more than this (a tenth of a point) and more than the wobble
};

// --- random numbers ------------------------------------------------------------------------------------------------
function makeRng(seed) {
  var a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function normal(rng) {
  var u = 1 - rng(), v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
function clamp(x, lo, hi) { return x < lo ? lo : x > hi ? hi : x; }
function likert(x) { return clamp(Math.round(x), 1, 5); }

// --- the latent scale behind a 1–5 answer --------------------------------------------------------------------------
function erf(x) { // Abramowitz–Stegun 7.1.26
  var s = x < 0 ? -1 : 1; x = Math.abs(x);
  var t = 1 / (1 + 0.3275911 * x);
  var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return s * y;
}
function Phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
// expected 1–5 answer when the latent is N(mu, sd) and the answer is the nearest point of 1..5
function likertMean(mu, sd) {
  var m = 0;
  for (var k = 1; k <= 5; k++) {
    var lo = k === 1 ? -Infinity : (k - 0.5 - mu) / sd, hi = k === 5 ? Infinity : (k + 0.5 - mu) / sd;
    var p = (hi === Infinity ? 1 : Phi(hi)) - (lo === -Infinity ? 0 : Phi(lo));
    m += k * p;
  }
  return m;
}
// the latent mean that gives a target 1–5 mean
function solveMu(target, sd) {
  var lo = -2, hi = 8;
  for (var i = 0; i < 60; i++) { var mid = (lo + hi) / 2; if (likertMean(mid, sd) < target) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

// --- targets by seat -------------------------------------------------------------------------------------------------
function leftShare() { var s = 0; for (var p = 1; p <= CONFIG.LEFT_MAX; p++) s += CONFIG.P_SHARE[p - 1]; return s; }
function isLeft(p) { return p <= CONFIG.LEFT_MAX; }
// the ten seat means for a regime: Fig. 4's shape, each camp shifted by a constant onto Table 3's camp mean
function blockTargets(regime) {
  var shape = CONFIG.BLOCK_SHAPE[regime], out = [], camp = { left: [], right: [] };
  for (var p = 1; p <= 10; p++) camp[isLeft(p) ? 'left' : 'right'].push(p);
  ['left', 'right'].forEach(function (c) {
    var w = 0, m = 0;
    camp[c].forEach(function (p) { w += CONFIG.P_SHARE[p - 1]; m += CONFIG.P_SHARE[p - 1] * shape[p - 1]; });
    var off = CONFIG.CAMP_MEAN[regime][c] - m / w;
    camp[c].forEach(function (p) { out[p - 1] = shape[p - 1] + off; });
  });
  return out;
}
var _latent = null;
function latentTables() {
  if (_latent) return _latent;
  var sd = beliefNoiseSd(), vsd = valueNoiseSd();
  _latent = { belief: {}, value: [] };
  Object.keys(CONFIG.BLOCK_SHAPE).forEach(function (regime) {
    _latent.belief[regime] = blockTargets(regime).map(function (t) { return solveMu(t, sd); });
  });
  for (var p = 1; p <= 10; p++) {
    var t = CONFIG.VALUE_MEAN + CONFIG.VALUE_SLOPE * (p - weightedMeanP());
    _latent.value[p - 1] = solveMu(t, vsd);
  }
  return _latent;
}
function beliefNoiseSd() { var C = CONFIG; return Math.sqrt(C.PERSON_SD * C.PERSON_SD + C.TOPIC_B * C.TOPIC_B * C.TOPIC_SD * C.TOPIC_SD + C.ITEM_SD * C.ITEM_SD); }
function valueNoiseSd() { var C = CONFIG; return Math.sqrt(C.VALUE_PERSON_SD * C.VALUE_PERSON_SD + C.TOPIC_V * C.TOPIC_V * C.TOPIC_SD * C.TOPIC_SD + C.VALUE_ITEM_SD * C.VALUE_ITEM_SD); }
latentTables.reset = function () { _latent = null; }; // after a change to CONFIG (calibration's robustness rows)
function weightedMeanP() { var m = 0; for (var p = 1; p <= 10; p++) m += p * CONFIG.P_SHARE[p - 1]; return m; }

// --- one person in the room ------------------------------------------------------------------------------------------
function drawSeat(rng) {
  var r = rng(), c = 0;
  for (var p = 1; p <= 10; p++) { c += CONFIG.P_SHARE[p - 1]; if (r < c) return p; }
  return 10;
}
function drawPerson(rng, opener) {
  var op = CONFIG.OPENERS[opener], L = latentTables();
  var p = drawSeat(rng);
  var u = normal(rng) * CONFIG.PERSON_SD;                                   // person effect on beliefs
  var v = CONFIG.VALUE_RHO * (u / CONFIG.PERSON_SD) * CONFIG.VALUE_PERSON_SD +
          Math.sqrt(1 - CONFIG.VALUE_RHO * CONFIG.VALUE_RHO) * normal(rng) * CONFIG.VALUE_PERSON_SD; // person effect on values
  var w = normal(rng) * CONFIG.DON_PERSON_SD;                               // person effect on giving
  var beliefs = [], values = [], gives = [];
  for (var j = 0; j < CONFIG.ITEMS; j++) {
    var t = normal(rng) * CONFIG.TOPIC_SD;                                 // this debate's shared shock
    var b = likert(L.belief[op.regime][p - 1] + op.shift + u + CONFIG.TOPIC_B * t + normal(rng) * CONFIG.ITEM_SD);
    var val = likert(L.value[p - 1] + v + CONFIG.TOPIC_V * t + normal(rng) * CONFIG.VALUE_ITEM_SD);
    var z = CONFIG.DON_BELIEF * (b - 3) + CONFIG.DON_VALUE * (val - 3) + w + normal(rng) * CONFIG.DON_ITEM_SD;
    var d = clamp(CONFIG.DON_BASE + CONFIG.DON_SCALE * z, 0, 3);
    beliefs.push(b); values.push(val); gives.push(Math.round(d * 20) / 20);
  }
  var pm = 0; for (var k = 0; k < beliefs.length; k++) pm += beliefs[k]; pm /= beliefs.length;
  var vm = 0; for (k = 0; k < values.length; k++) vm += values[k]; vm /= values.length;
  var gm = 0; for (k = 0; k < gives.length; k++) gm += gives[k]; gm /= gives.length;
  return { p: p, left: isLeft(p), beliefs: beliefs, values: op.asksValues ? values : null, gives: gives,
           bMean: pm, vMean: op.asksValues ? vm : null, gMean: gm };
}

// --- a season ------------------------------------------------------------------------------------------------------------
function newSeason(seed) {
  return { seed: seed, rng: makeRng(seed), left: CONFIG.POOL, shows: [], pools: { cold: [], moral: [], jar: [], stranger: [] } };
}
function canRun(season, room) { return CONFIG.ROOMS[room] <= season.left; }
function smallestRoom() { var m = Infinity; Object.keys(CONFIG.ROOMS).forEach(function (k) { m = Math.min(m, CONFIG.ROOMS[k]); }); return m; }
function seasonOver(season) { return season.left < smallestRoom(); }
// run one show: n people from outside come in, answer, and join that opener's pool (a second night with the same
// opener pools with the first: the board always shows everyone who has been asked that way)
function runShow(season, opener, room) {
  var n = CONFIG.ROOMS[room];
  if (n > season.left) throw new Error('not enough people outside');
  var people = [];
  for (var i = 0; i < n; i++) people.push(drawPerson(season.rng, opener));
  season.left -= n;
  season.pools[opener] = season.pools[opener].concat(people);
  var show = { opener: opener, room: room, n: n, people: people, pooled: season.pools[opener].length, index: season.shows.length + 1 };
  season.shows.push(show);
  return show;
}

// --- reading the board --------------------------------------------------------------------------------------------------
function meanSe(xs) {
  var n = xs.length; if (!n) return { mean: NaN, se: NaN, n: 0 };
  var m = 0; for (var i = 0; i < n; i++) m += xs[i]; m /= n;
  var s = 0; for (i = 0; i < n; i++) s += (xs[i] - m) * (xs[i] - m);
  return { mean: m, se: n > 1 ? Math.sqrt(s / (n - 1) / n) : NaN, n: n };
}
// everything the board can show for one pool of people
function stats(people) {
  var shares = [0, 0, 0, 0, 0], total = 0;
  people.forEach(function (q) { q.beliefs.forEach(function (b) { shares[b - 1]++; total++; }); });
  for (var k = 0; k < 5; k++) shares[k] /= total || 1;
  var room = meanSe(people.map(function (q) { return q.bMean; }));
  room.shares = shares;
  var blocks = [];
  for (var p = 1; p <= 10; p++) blocks.push(meanSe(people.filter(function (q) { return q.p === p; }).map(function (q) { return q.bMean; })));
  var left = meanSe(people.filter(function (q) { return q.left; }).map(function (q) { return q.bMean; }));
  var right = meanSe(people.filter(function (q) { return !q.left; }).map(function (q) { return q.bMean; }));
  var gap = { mean: left.mean - right.mean, se: Math.sqrt(left.se * left.se + right.se * right.se) };
  var giving = ['nothing', 'some', 'most'].map(function (g) {
    return meanSe(people.filter(function (q) { return givingGroup(q) === g; }).map(function (q) { return q.bMean; }));
  });
  var moral = null;
  if (people.length && people[0].values) {
    moral = [1, 2, 3, 4, 5].map(function (k) {
      return meanSe(people.filter(function (q) { return likert(q.vMean) === k; }).map(function (q) { return q.bMean; }));
    });
  }
  return { n: people.length, room: room, blocks: blocks, left: left, right: right, gap: gap, giving: giving, moral: moral };
}
// how much of the $3 a person kept back, on average over the six jars: nothing given / some / most of it
function givingGroup(q) { return q.gMean < 0.05 ? 'nothing' : q.gMean < 1.5 ? 'some' : 'most'; }

// --- comparing two boards ------------------------------------------------------------------------------------------------
// a difference and whether it is outside the wobble (|d| > WOBBLE standard errors)
function diff(a, b) { var d = a.mean - b.mean, se = Math.sqrt(a.se * a.se + b.se * b.se); return { d: d, se: se, clear: Math.abs(d) > CONFIG.WOBBLE * se }; }
// tonight's pool against a reference pool: the room's average, and the left–right gap
function compare(now, ref) {
  var avg = diff(now.room, ref.room);
  var gap = diff(now.gap, ref.gap);
  var left = diff(now.left, ref.left), right = diff(now.right, ref.right);
  return {
    avg: avg, gap: gap, left: left, right: right,
    avgWord: (avg.clear && Math.abs(avg.d) > CONFIG.FLAT) ? (avg.d > 0 ? 'up' : 'down') : 'flat',
    gapWord: gap.clear ? (gap.d > 0 ? 'wider' : 'narrower') : (Math.abs(gap.d) > gap.se ? (gap.d > 0 ? 'wider-ish' : 'narrower-ish') : 'same')
  };
}

// --- the verdict -----------------------------------------------------------------------------------------------------------
// what the player's own season shows, opener by opener, judged against the cold night (and the jar and the stranger
// also against the moral night, since both of them asked the moral question too)
function verdict(season) {
  var S = {}, out = { openers: {}, lookedBySeat: season.lookedBySeat || {}, seatsUsed: CONFIG.POOL - season.left, shows: season.shows.length };
  ['cold', 'moral', 'jar', 'stranger'].forEach(function (o) { S[o] = season.pools[o].length ? stats(season.pools[o]) : null; });
  out.stats = S;
  ['moral', 'jar', 'stranger'].forEach(function (o) {
    var e = { ran: !!S[o], n: S[o] ? S[o].n : 0 };
    if (S[o] && S.cold) e.vsCold = compare(S[o], S.cold);
    if (S[o] && S.moral && o !== 'moral') e.vsMoral = compare(S[o], S.moral);
    out.openers[o] = e;
  });
  out.coldN = S.cold ? S.cold.n : 0;
  // the story the player's data tell
  var m = out.openers.moral;
  out.found = !!(m.ran && S.cold && m.vsCold.gapWord === 'wider');
  out.hint = !!(m.ran && S.cold && !out.found && m.vsCold.gap.d > 0);
  out.confounded = !m.ran && ['jar', 'stranger'].some(function (o) { var e = out.openers[o]; return e.ran && e.vsCold && e.vsCold.gapWord === 'wider'; });
  return out;
}

var M = { CONFIG: CONFIG, makeRng: makeRng, normal: normal, likert: likert, likertMean: likertMean, solveMu: solveMu, Phi: Phi,
  leftShare: leftShare, beliefNoiseSd: beliefNoiseSd, valueNoiseSd: valueNoiseSd, isLeft: isLeft, blockTargets: blockTargets, latentTables: latentTables, weightedMeanP: weightedMeanP,
  drawPerson: drawPerson, newSeason: newSeason, runShow: runShow, canRun: canRun, seasonOver: seasonOver, smallestRoom: smallestRoom,
  stats: stats, meanSe: meanSe, givingGroup: givingGroup, diff: diff, compare: compare, verdict: verdict };
if (typeof module !== 'undefined' && module.exports) module.exports = M;
