// The Clockwork Couple: mechanism. The only copy. Runs unchanged in Node and in the browser.
// Ported from Jessen, Schweighofer-Kodritsch, Weinhardt & Berkes, "Separate Housework Spheres"
// (version of 1 December 2026): the generalised household model of Appendix A.1, with the paper's
// two household goods split into four chores (three daily, one occasional).
(function (root) {
'use strict';

var CONFIG = {
  // ---- the model's parameters (the paper proves existence for a parameter region; these values are ours, inside it) ----
  T: 10,                 // our choice: hours a day each partner has for job plus housework (the paper normalises to 1 and leaves leisure out, A.5)
  payHim: 4,             // coins an hour; the paper's "high" wage, same for all men (Sec. 4.2). Units are ours
  payHerLow: 2,          // the paper's "low" wage (A-households). Half his, so that her housework halves when her pay matches his: Fig. 2, women, 372 -> 183 min (read off the figure)
  payHerHigh: 4,         // B-households: her wage equals his (Sec. 4.2)
  lawHours: 7,           // the labour-supply constraint K, in hours: the paper's own full-time threshold (>= 7 hours, Sec. 3.1), which also equals her chosen job hours at equal pay (the paper's K = l_f^B, p. 17)
  chores: ['cook', 'clean', 'shop', 'fix'],
  daily: ['cook', 'clean', 'shop'],   // the paper's routine sphere (Sec. 5); 'fix' stands for the non-routine sphere, repairs, building and garden together
  care: { cook: 5, clean: 5, shop: 2, fix: 6 },
                         // beta*gamma_k in coins. Daily sum 12: 12/2 = 6 h at low pay, 12/4 = 3 h at equal pay (Fig. 2 women, read off: 372 and 183 min).
                         // fix 6: 6/4 = 1.5 h for him (Fig. 2 men, read off: 68 to 112 min). Split of the daily 12 into 5/5/2 follows Table 2's minutes for cooking, cleaning, shopping
  babyFactor: 1.5,       // a child raises gamma_1 (fn. 18): daily care 12 -> 18, so +1.5 h at equal pay; Fig. 6 Panel C, women's routine housework about 1.5 -> 3 h (read off the figure)
  // ---- the two sources of specialisation (Sec. 4.1), as the player's switches ----
  loadHours: { plain: 3, some: 2, much: 1 },  // our choice: hours a load of a chore takes (1 / productivity c_ik). "A bit more experience" 3 -> 2, "much more" 3 -> 1
  mind: { some: 1, much: 4 },                 // our choice: custom's cost rho_ik in coins an hour, for the partner whose chore custom says it is not
  // ---- the record: real diaries, minutes of housework per weekday ----
  real: {                // Fig. 2 diamonds (means), read off the figure by eye; the pooled page is the plain mean of the two countries
    west: { A: { her: 375, him: 68 }, B: { her: 185, him: 90 } },   // West Germany 1991/92
    east: { A: { her: 370, him: 95 }, B: { her: 180, him: 112 } }   // GDR 1985/90
  },
  realBaby: { her: 90, him: 0 },   // change after the first child, minutes a day: Fig. 6 Panel C (SOEP), read off: routine +1.5 h for women, flat for men; non-routine flat for both
  realChoresAll: {       // Table 2 (typeset), minutes per weekday, ALL couples, mean of the GDR and West German columns; "fix" is the non-routine total (fixing, building, gardening, livestock)
    cook: { her: 83, him: 15 }, clean: { her: 99, him: 10 }, shop: { her: 35, him: 16 }, fix: { her: 34, him: 63 }
  },
  realMostly: { cook: 'her', clean: 'her', shop: 'her', fix: 'him' },  // Table 2, all couples: who spends more minutes on it, in both countries
  realChoresA: {         // CONSTRUCTED for the page-1 chart (revision 2, asked for by the authors): male-breadwinner homes only, both countries averaged,
                         // so that the chores add up to the page's bars (her 375, him 80 after rounding). The paper does not report chores by household type.
                         // Routine vs non-routine by type: Fig. A.4 diamonds, read off by eye (women routine 305 GDR / 335 West, non-routine 60 / 35;
                         // men routine 35 / 30, non-routine 60 / 35). The routine total is split into cook / clean / shop in Table 2's proportions
                         // ("other" routine folded in), rounded to 5 minutes.
    cook: { her: 125, him: 10 }, clean: { her: 150, him: 10 }, shop: { her: 50, him: 15 }, fix: { her: 50, him: 45 }
  },
  // ---- the game ----
  tolerance: 20,         // our choice: a page is kept when her and his housework are each within 20 minutes of the real page
  keys: 8                // our choice: wind-ups in a game (tuned in memo section 18)
};

var EPS = 1e-9;
function round5(m) { return Math.round(m / 5) * 5; }

function blank() {
  var s = { experience: {}, custom: {}, baby: {} };
  CONFIG.chores.forEach(function (k) { s.experience[k] = 0; s.custom[k] = 0; s.baby[k] = false; });
  return s;
}
function copy(s) { return JSON.parse(JSON.stringify(s)); }

// A switch leans from -2 (far towards her) to +2 (far towards him).
function loadHoursOf(lean) {            // experience: the one it leans to needs fewer hours a load
  var L = CONFIG.loadHours, q = Math.abs(lean) === 2 ? L.much : Math.abs(lean) === 1 ? L.some : L.plain;
  return { her: lean < 0 ? q : L.plain, him: lean > 0 ? q : L.plain };
}
function mindOf(lean) {                 // custom: the one it leans away from minds doing it
  var q = Math.abs(lean) === 2 ? CONFIG.mind.much : Math.abs(lean) === 1 ? CONFIG.mind.some : 0;
  return { her: lean > 0 ? q : 0, him: lean < 0 ? q : 0 };
}

var REGIMES = {
  A:   { payHer: CONFIG.payHerLow,  law: 0, baby: false },   // he does most of the paid work: her pay is half his, no rule about hours (the paper sorts homes by paid work, not earnings; in the model low pay is what makes her paid hours few)
  B:   { payHer: CONFIG.payHerHigh, law: 0, baby: false },   // both full-time: her pay equals his
  C:   { payHer: CONFIG.payHerHigh, law: 0, baby: true  },   // the same home after the first child
  LAW: { payHer: CONFIG.payHerLow,  law: CONFIG.lawHours, baby: false }  // the GDR: low pay for her, and a law that everyone works full-time
};

// The household's day. Each partner picks own hours given the other's (Appendix A.1); with a common
// payoff the Nash equilibrium is where no hour can be moved for a gain. Solved exactly:
// a chore goes to whoever gets a load done cheaper (hours a load x what that hour costs: pay + custom + the squeeze of a full day);
// the doer's hours are care / (what the hour costs). Equal cost: any split is an equilibrium; ours is half the loads each.
function solve(setting, regimeName) {
  var R = REGIMES[regimeName], C = CONFIG;
  var capHer = C.T - R.law, capHim = C.T - R.law;
  var rows = C.chores.map(function (k) {
    var lh = loadHoursOf(setting.experience[k]), mi = mindOf(setting.custom[k]);
    var care = C.care[k] * (R.baby && setting.baby[k] ? C.babyFactor : 1);
    return { chore: k, care: care, loadHer: lh.her, loadHim: lh.him, mindHer: mi.her, mindHim: mi.him,
             hourHer: R.payHer + mi.her, hourHim: C.payHim + mi.him };
  });
  function herHours(mu, tiesToHer) {
    var h = 0;
    rows.forEach(function (r) {
      var cf = r.loadHer * (r.hourHer + mu), cm = r.loadHim * r.hourHim;
      if (cf < cm - EPS || (Math.abs(cf - cm) <= EPS && tiesToHer)) h += r.care / (r.hourHer + mu);
    });
    return h;
  }
  var mu = 0;
  if (herHours(0, false) > capHer + EPS) {       // her day is full even after handing over every tie: find the squeeze mu
    var lo = 0, hi = 1000;
    for (var i = 0; i < 200; i++) { var mid = (lo + hi) / 2; if (herHours(mid, false) > capHer) lo = mid; else hi = mid; }
    mu = hi;
    // snap to an exact switch point if one is within reach, so ties are seen as ties
    rows.forEach(function (r) { var m = r.loadHim * r.hourHim / r.loadHer - r.hourHer; if (Math.abs(m - mu) < 1e-7) mu = m; });
  }
  var hLo = herHours(mu, false), hHi = herHours(mu, true);
  var theta = 0.5;                                // her share of the loads of a tied chore
  if (hHi - hLo > EPS) {
    if (hLo + 0.5 * (hHi - hLo) > capHer + EPS || mu > 0) theta = Math.max(0, Math.min(1, (capHer - hLo) / (hHi - hLo)));
  }
  var her = 0, him = 0;
  rows.forEach(function (r) {
    var cf = r.loadHer * (r.hourHer + mu), cm = r.loadHim * r.hourHim;
    r.costHer = r.loadHer * r.hourHer; r.costHim = cm;       // coins a load, as the screen shows them (without the squeeze)
    if (cf < cm - EPS) { r.doer = 'her'; r.her = r.care / (r.hourHer + mu); r.him = 0; }
    else if (cm < cf - EPS) { r.doer = 'him'; r.her = 0; r.him = r.care / r.hourHim; }
    else { r.doer = 'split'; r.her = theta * r.care / (r.hourHer + mu); r.him = (1 - theta) * r.care / r.hourHim; }
    r.loads = r.her / r.loadHer + r.him / r.loadHim;
    r.mostly = r.her / r.loadHer > r.loads / 2 + EPS ? 'her' : r.him / r.loadHim > r.loads / 2 + EPS ? 'him' : 'none';
    her += r.her; him += r.him;
  });
  // Under the law his day can over-fill only in couples far from the paper's (he would have to take most chores); the solver
  // squeezes her day only, as in the paper's region where his constraint is slack (Prop. 1 (iii)), and flags the rest.
  return { regime: regimeName, outside: him > capHim + EPS, rows: rows, herMin: her * 60, himMin: him * 60, squeeze: mu,
           herJobMin: (C.T - her) * 60, himJobMin: (C.T - him) * 60, payHer: R.payHer, payHim: C.payHim };
}

// The real page each clockwork page is held against, in minutes.
function realPage(name) {
  var w = CONFIG.real.west, e = CONFIG.real.east;
  var A = { her: (w.A.her + e.A.her) / 2, him: (w.A.him + e.A.him) / 2 };
  var B = { her: (w.B.her + e.B.her) / 2, him: (w.B.him + e.B.him) / 2 };
  if (name === 'A') return A;
  if (name === 'B' || name === 'LAW') return B;
  return { her: B.her + CONFIG.realBaby.her, him: B.him + CONFIG.realBaby.him };   // C: the both-full-time page plus the child's change
}

// Is the page kept? Hours within the tolerance, and each chore done mostly by whoever does it in real homes.
function judge(setting, name) {
  var s = solve(setting, name), real = realPage(name), tol = CONFIG.tolerance;
  var herOk = Math.abs(s.herMin - real.her) <= tol, himOk = Math.abs(s.himMin - real.him) <= tol;
  var wrong = s.rows.filter(function (r) { return r.mostly !== CONFIG.realMostly[r.chore]; }).map(function (r) { return r.chore; });
  s.real = real; s.herOk = herOk; s.himOk = himOk; s.wrongChores = wrong; s.kept = herOk && himOk && wrong.length === 0;
  return s;
}

var PAGES = ['A', 'B', 'C'];

function newGame() { return { page: 0, keysLeft: CONFIG.keys, winds: 0, over: false, keptAll: false, history: [] }; }

// One wind-up: costs a key, runs every page revealed so far, and turns the page if all of them are kept.
function windUp(game, setting) {
  if (game.over) throw new Error('the game is over');
  var known = PAGES.slice(0, game.page + 1);
  var pages = known.map(function (n) { return judge(setting, n); });
  var allKept = pages.every(function (p) { return p.kept; });
  game.keysLeft -= 1; game.winds += 1;
  game.history.push({ page: game.page, setting: copy(setting), kept: pages.map(function (p) { return p.kept; }) });
  var turned = false;
  if (allKept && game.page === PAGES.length - 1) { game.over = true; game.keptAll = true; }
  else if (allKept) { turned = true; }
  if (!game.over && game.keysLeft <= 0) { game.over = true; }
  return { pages: pages, allKept: allKept, turned: turned, over: game.over };
}
function turnPage(game) { game.page += 1; }

// The free first run: the couple with nothing between them but pay. Costs no key.
function firstRun() { return judge(blank(), 'A'); }

// The paper's couple: daily chores hers, the occasional one his, by experience (comparative advantage, A.3.1).
function paperCouple() {
  var s = blank();
  CONFIG.daily.forEach(function (k) { s.experience[k] = -2; s.baby[k] = true; });
  s.experience.fix = 2;
  return s;
}
// The twin: every experience switch moved to custom and every custom switch to experience (the paper's two sources, A.3.1 and A.3.2).
function twin(setting) {
  var t = copy(setting);
  CONFIG.chores.forEach(function (k) { t.experience[k] = setting.custom[k]; t.custom[k] = setting.experience[k]; });
  return t;
}
// Everything the end screen shows about a couple.
function report(setting) {
  var out = { pages: {}, kept: 0 };
  PAGES.concat(['LAW']).forEach(function (n) { out.pages[n] = judge(setting, n); });
  out.lawOutside = out.pages.LAW.outside;
  PAGES.forEach(function (n) { if (out.pages[n].kept) out.kept += 1; });
  out.heMoves = out.pages.B.himMin - out.pages.A.himMin;       // how much more he does when her pay matches his
  out.sheMoves = out.pages.A.herMin - out.pages.B.herMin;
  out.babyHer = out.pages.C.herMin - out.pages.B.herMin; out.babyHim = out.pages.C.himMin - out.pages.B.himMin;
  out.usesExperience = CONFIG.chores.some(function (k) { return setting.experience[k] !== 0; });
  out.usesCustom = CONFIG.chores.some(function (k) { return setting.custom[k] !== 0; });
  var tw = twin(setting); out.twin = { pages: {}, same: true };
  PAGES.forEach(function (n) {
    out.twin.pages[n] = judge(tw, n);
    if (Math.abs(out.twin.pages[n].herMin - out.pages[n].herMin) > 0.5 || Math.abs(out.twin.pages[n].himMin - out.pages[n].himMin) > 0.5) out.twin.same = false;
  });
  return out;
}

var API = { CONFIG: CONFIG, REGIMES: REGIMES, PAGES: PAGES, blank: blank, copy: copy, loadHoursOf: loadHoursOf, mindOf: mindOf,
  solve: solve, realPage: realPage, judge: judge, newGame: newGame, windUp: windUp, turnPage: turnPage, firstRun: firstRun,
  paperCouple: paperCouple, twin: twin, report: report, round5: round5 };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.MECH = API;
})(typeof window !== 'undefined' ? window : this);
