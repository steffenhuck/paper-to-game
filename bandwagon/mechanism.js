// The Louder the Band — mechanism. The single source of truth: build.py inlines this file
// verbatim into the game, and calibration.js runs against this same file.
//
// Paper: Schweighofer-Kodritsch, Huck & Humphreys (2025), "Political salience, endogenous
// bandwagoning, and regime resilience", Games and Economic Behavior 154: 79-96,
// doi:10.1016/j.geb.2025.08.011. Ported: the linear-uniform illustration of Section 2.5.

var CONFIG = {
  paper: {
    lowest: -1,       // Sec. 2: values lie on [-1, alpha]
    alpha: 0.5,       // Sec. 2.5: eps ~ U[-1, 0.5], so F(x) = (2/3)(x + 1) and m1 = 1/3
    // Sec. 2.5: success probability p(m) = m (linear), used in threshold() and in the wheel
  },
  game: {
    people: 15,       // our choice: fifteen townsfolk at the quantiles of U[-1, 0.5] (5 want the palace gone, 10 want it kept)
    maxBand: 15,      // our choice: a band no bigger than the town
    maxDays: 60,      // our choice: safety cap on the wagon's journey (never reached: journeys are monotone)
    monthsPerUnit: 5, // our choice: one month in the cells = 0.2 of the paper's sanction units
    // The band's loudness is the paper's salience sigma (eq. 1). Hushed and Deafening are Lemma 1's two
    // boundary cases (sigma = 0, sigma = 1); the three between are our choice, so that each notch lands in a
    // different region of Fig. 2 in at least one town.
    notches: [
      { key: 'hushed',    name: 'Hushed',    sigma: 0 },    // Lemma 1(i): sanctions only
      { key: 'soft',      name: 'Soft',      sigma: 0.25 }, // our choice
      { key: 'lively',    name: 'Lively',    sigma: 0.4 },  // our choice
      { key: 'loud',      name: 'Loud',      sigma: 0.6 },  // our choice
      { key: 'deafening', name: 'Deafening', sigma: 1 }     // Lemma 1(ii): values only
    ],
    // Courts. rhoD punishes marchers if the palace stands; rhoA punishes those who stood by a fallen palace.
    // Values are panels of the paper's Fig. 2 (rho in {0.2, 0.41, 0.8, 1.62}).
    towns: {
      easy:    { key: 'easy',    name: 'Easygoing', rhoD: 0.41, rhoA: 1.62 }, // Fig. 2, row rhoD = 0.41, column rhoA = 1.62: weak safeguards (rhoA > 2 rhoD)
      iron:    { key: 'iron',    name: 'Ironside',  rhoD: 0.8,  rhoA: 0.8  }, // Fig. 2, row rhoD = 0.8, column rhoA = 0.8: strong safeguards (rhoA < 2 rhoD)
      amnesty: { key: 'amnesty', name: 'Ironside',  rhoD: 0.2,  rhoA: 0.8, after: 'iron' } // Fig. 2, row rhoD = 0.2, column rhoA = 0.8: Ironside's courts after an amnesty for failed marchers
    },
    // The tour. Show 1 is practice: the band plays Soft and only its size is chosen.
    shows: [
      { town: 'easy',    fixedNotch: 'soft', label: 'Easygoing' },
      { town: 'easy',    fixedNotch: null,   label: 'Easygoing, next season' },
      { town: 'iron',    fixedNotch: null,   label: 'Ironside' },
      { town: 'amnesty', fixedNotch: null,   label: 'Ironside, after the amnesty' }
    ],
    seed: 1848        // our choice: default seed for the wheel (1848: Dan Rice's bandwagon); a visible, replayable #seed= overrides it
  }
};

// ---------- the paper's model ----------

// Values eps_i at the quantiles of U[lowest, alpha] (Sec. 2.5), ascending.
function values(N) {
  N = N || CONFIG.game.people;
  var lo = CONFIG.paper.lowest, hi = CONFIG.paper.alpha, out = [];
  for (var i = 0; i < N; i++) out.push(lo + (hi - lo) * (i + 0.5) / N);
  return out;
}

function sigmaTilde(sigma) { return sigma >= 1 ? Infinity : sigma / (1 - sigma); } // Sec. 2.2

// m0 = p^{-1}(rhoD / (rhoD + rhoA)) (eq. 2); with p(m) = m it is rhoD / (rhoD + rhoA).
function evenShare(town) { return town.rhoD / (town.rhoD + town.rhoA); }

// m1 = 1 - F(0): the share whose values favour attack. 1/3 for U[-1, 0.5].
function opponentShare() { var lo = CONFIG.paper.lowest, hi = CONFIG.paper.alpha; return hi / (hi - lo); }

// Eq. (1): does a citizen with value eps attack, expecting an attack of size m? (ties attack: ">= 0")
function attacks(eps, m, sigma, town) {
  var p = m; // Sec. 2.5
  return sigma * eps + (1 - sigma) * (town.rhoD + town.rhoA) * (p - town.rhoD / (town.rhoD + town.rhoA)) >= -1e-12;
}

// The same rule solved for m (eq. 3 with p(m) = m): attack iff m >= m0 - eps * sigmaTilde / (rhoD + rhoA).
// Returned as a share; -Infinity / +Infinity at sigma = 1.
function thresholdShare(eps, sigma, town) {
  if (sigma >= 1) return eps > 0 ? -Infinity : (eps < 0 ? Infinity : evenShare(town));
  return evenShare(town) - eps * sigmaTilde(sigma) / (town.rhoD + town.rhoA);
}

// Each person's milestone: the smallest crowd (of N) on the wagon at which they climb on.
// Clamped to [0, N + 1]: 0 means "rides even with nobody else", N + 1 means "never rides".
function spots(town, sigma, N) {
  N = N || CONFIG.game.people;
  return values(N).map(function (e) {
    var t = thresholdShare(e, sigma, town);
    var s = t === -Infinity ? 0 : t === Infinity ? N + 1 : Math.ceil(N * t - 1e-9);
    return Math.max(0, Math.min(N + 1, s));
  });
}

// Attack response for the crowd: how many climb on when the wagon stands at x (the discrete mu(m), eq. 5).
function ridersAt(sp, x) { var c = 0; for (var i = 0; i < sp.length; i++) if (sp[i] <= x) c++; return c; }

// The wagon's journey. Day 1: the wagon stands at the band's size; everyone it has reached climbs on and the
// band steps down. Every later day it rolls to the number of townsfolk on it (best response to yesterday's
// crowd, the paper's stability dynamics). It stops when the number on it equals the milestone it stands at.
function journey(sp, band) {
  var N = sp.length, x = band, days = [];
  for (var d = 1; d <= CONFIG.game.maxDays; d++) {
    var on = [];
    for (var i = 0; i < N; i++) if (sp[i] <= x) on.push(i);
    days.push({ day: d, at: x, riders: on, next: on.length });
    if (on.length === x) break;
    x = on.length;
  }
  var end = days[days.length - 1].next;
  var kind = end === N ? 'fall' : end === 0 ? 'breakup' : 'standoff';
  return { band: band, days: days, end: end, kind: kind, chance: end / N };
}

// The smallest band that brings the palace down for sure, or null.
function smallestBand(sp) {
  for (var k = 0; k <= Math.min(CONFIG.game.maxBand, sp.length); k++) if (journey(sp, k).kind === 'fall') return k;
  return null;
}

// What one loudness needs in one town: a band size, "itself" (no band needed), "split" (every band ends in a
// standoff or worse, and the town alone stands split), or "never" (no band can, the town alone stays put).
function priceAt(town, notch, N) {
  var sp = spots(town, notch.sigma, N);
  var k = smallestBand(sp);
  if (k === 0) return { kind: 'itself', band: 0, notch: notch.key };
  if (k !== null) return { kind: 'band', band: k, notch: notch.key };
  var alone = journey(sp, 0);
  if (alone.kind === 'standoff') return { kind: 'split', band: null, at: alone.end, notch: notch.key };
  return { kind: 'never', band: null, notch: notch.key };
}

function board(town, N) { return CONFIG.game.notches.map(function (n) { return priceAt(town, n, N); }); }

// The cheapest sure way into a town, over the notches a show allows.
function cheapest(town, allowed) {
  var best = null;
  board(town).forEach(function (p) {
    if (allowed && allowed.indexOf(p.notch) < 0) return;
    if (p.band === null) return;
    if (!best || p.band < best.band) best = p;
  });
  return best;
}

// Who acted against their heart: violets on the wagon, oranges off it.
function againstHearts(riders, N) {
  N = N || CONFIG.game.people;
  var v = values(N), on = {}, out = { violetsOn: [], orangesOff: [] };
  riders.forEach(function (i) { on[i] = true; });
  for (var i = 0; i < N; i++) {
    if (v[i] < 0 && on[i]) out.violetsOn.push(i);
    if (v[i] > 0 && !on[i]) out.orangesOff.push(i);
  }
  return out;
}

// ---------- the paper's closed forms (for calibration and the About screen) ----------

function paperRegime(town, sigma) {
  var st = sigmaTilde(sigma);
  return {
    none: st <= 2 * town.rhoD,  // Sec. 2.5: "none attack" iff sigmaTilde <= rhoD / alpha
    all: st <= town.rhoA,       // Sec. 2.5: "all attack" iff sigmaTilde <= rhoA
    interior: paperInterior(town, sigma)
  };
}

// Sec. 2.5: the unique interior equilibrium of the linear-uniform model, as a share, or null.
function paperInterior(town, sigma) {
  if (sigma >= 1) return opponentShare();
  if (sigma <= 0) return evenShare(town);
  var st = sigmaTilde(sigma), a = 0.5 * st - town.rhoD, b = st - town.rhoA;
  var m = a / (a + b);
  return (m > 0 && m < 1 && isFinite(m)) ? m : null;
}

// ---------- the tour ----------

function rng(seed) { // mulberry32
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function notchByKey(k) { return CONFIG.game.notches.filter(function (n) { return n.key === k; })[0]; }
function townOf(show) { return CONFIG.game.towns[show.town]; }
function months(units) { return Math.round(units * CONFIG.game.monthsPerUnit); }

function newTour(seed) {
  return { seed: seed == null ? CONFIG.game.seed : seed, draw: rng(seed == null ? CONFIG.game.seed : seed), shows: [] };
}

// Play one show: the player's loudness and band go in, everything that happens comes out.
function playShow(tour, showIndex, notchKey, band) {
  var show = CONFIG.game.shows[showIndex], town = townOf(show);
  if (show.fixedNotch) notchKey = show.fixedNotch;
  var notch = notchByKey(notchKey);
  band = Math.max(0, Math.min(CONFIG.game.maxBand, Math.round(band)));
  var sp = spots(town, notch.sigma);
  var j = journey(sp, band);
  var wheel = null, fell = j.kind === 'fall';
  if (j.kind === 'standoff') {
    var r = tour.draw();
    var slot = Math.floor(r * sp.length);     // the wheel has N slots, j.end of them orange: p(m) = m
    wheel = { roll: r, slot: slot, slots: sp.length, orange: j.end };
    fell = slot < j.end;
  }
  var last = j.days[j.days.length - 1];
  var finalRiders = j.kind === 'fall' ? sp.map(function (_, i) { return i; }) : (j.kind === 'breakup' ? [] : last.riders);
  var allowed = show.fixedNotch ? [show.fixedNotch] : null;
  var res = {
    show: showIndex, town: town.key, notch: notch.key, band: band, spots: sp, journey: j, wheel: wheel,
    fell: fell, kind: j.kind,
    jailed: (!fell && band > 0) ? band : 0,           // a failed band goes to the cells (our rule)
    against: againstHearts(finalRiders),
    best: cheapest(town, allowed),                     // the yardstick: the smallest sure band here
    bestAny: cheapest(town, null),
    board: board(town)
  };
  tour.shows[showIndex] = res;
  return res;
}

// What loudness did in the player's tour, for the verdict headline.
function tourSummary(tour) {
  var s = tour.shows;
  function n(i) { return s[i] ? CONFIG.game.notches.map(function (x) { return x.key; }).indexOf(s[i].notch) : -1; }
  var easyLoud = s[1] && (s[1].notch === 'lively' || s[1].notch === 'loud');
  var ironLoud = s[2] && (s[2].notch === 'lively' || s[2].notch === 'loud' || s[2].notch === 'deafening');
  var ironQuiet = s[2] && (s[2].notch === 'hushed' || s[2].notch === 'soft');
  var key;
  if (s[2] && ironLoud && !s[2].fell && s[2].kind !== 'standoff') key = 'ironLoudFailed';
  else if (s[2] && ironQuiet && s[2].fell) key = 'ironQuietWon';
  else if (s[2] && s[2].kind === 'standoff') key = 'ironGamble';
  else if (s[2] && ironQuiet && !s[2].fell) key = 'ironQuietShort';
  else key = 'other';
  var taken = s.filter(function (x) { return x && x.fell; }).length;
  var used = s.reduce(function (a, x) { return a + (x ? x.band : 0); }, 0);
  var least = s.reduce(function (a, x) { return a + (x && x.best ? x.best.band : 0); }, 0);
  return { key: key, easyLoud: !!easyLoud, notches: [n(0), n(1), n(2), n(3)], taken: taken, used: used, least: least };
}

var MECH = {
  CONFIG: CONFIG, values: values, sigmaTilde: sigmaTilde, evenShare: evenShare, opponentShare: opponentShare,
  attacks: attacks, thresholdShare: thresholdShare, spots: spots, ridersAt: ridersAt, journey: journey,
  smallestBand: smallestBand, priceAt: priceAt, board: board, cheapest: cheapest, againstHearts: againstHearts,
  paperRegime: paperRegime, paperInterior: paperInterior, rng: rng, notchByKey: notchByKey, townOf: townOf,
  months: months, newTour: newTour, playShow: playShow, tourSummary: tourSummary
};
if (typeof module !== 'undefined' && module.exports) module.exports = MECH;
