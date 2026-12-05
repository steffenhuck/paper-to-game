// Three Guns, Whiskey, and a Box of Gold: the mechanism. The single source of truth: every rule that moves an outcome lives here.
// Castanheira, Huck, Leutgeb & Schotter (2023), How Trump triumphed: multi-candidate primaries with buffoons, EER 157:104506.
// Runs unchanged in Node (require) and in the browser (inlined by build.py). No DOM.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.MECH = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIG = {
    POT: 600,                 // our choice: the box of gold; the paper's prize is 1, split equally among survivors (Section 4)
    GLASS_STEP: 0.10,         // our choice: one glass of whiskey = 10 points of a man's implosion probability beta (in the paper beta is a given parameter)
    MAX_BETA: 0.95,           // our choice: nobody is certain to keel over
    ORDERS: 5,                // our choice: the stranger can buy at most five orders in the saloon; an order is one glass for each of the men he names
    ACCEPT_BASE: 0.40,        // our choice: a pro offered a glass takes it with probability ACCEPT_BASE + ACCEPT_STEP per glass he already has in him
    ACCEPT_STEP: 0.10,
    ACCEPT_MAX: 0.95,
    // The pool of towns; each game draws five (drawTowns). pros[0] is the better shot (the paper's X), pros[1] the other (Y); the player is Z.
    // Every man arrives with some glasses in him: his implosion probability beta is GLASS_STEP per glass. dry: the pros will not drink before the
    // fight, so the stranger's only lever is his own glass (the paper's own setting: the pros' betas are given). kind: what the town is there to show;
    // calibration.js checks each town against its kind. Precisions are the game's own, chosen from numbers-result.txt; none is a paper treatment.
    TOWNS: [
      // the paper's case: sober pros, and becoming the buffoon yourself is the best you can do (Prop. 1, Corollaries 1 and 2)
      { name: 'Dry Gulch',         kind: 'paper', dry: true, you: 0.40, youGlasses: 1, pros: [{ name: 'Hank',  hit: 0.70, glasses: 1 }, { name: 'Doc',   hit: 0.60, glasses: 1 }] },
      { name: 'Cold Spring',       kind: 'paper', dry: true, you: 0.30, youGlasses: 1, pros: [{ name: 'Eli',   hit: 0.90, glasses: 0 }, { name: 'Jonah', hit: 0.80, glasses: 1 }] },
      { name: 'Red Mesa',          kind: 'paper', dry: true, you: 0.40, youGlasses: 1, pros: [{ name: 'Ward',  hit: 0.80, glasses: 1 }, { name: 'Cutter', hit: 0.80, glasses: 0 }] },
      // a pro is the buffoon: nobody shoots him, and when you stay sober he is the favourite
      { name: 'Rattlesnake Ridge', kind: 'probuffoon', you: 0.50, youGlasses: 1, pros: [{ name: 'Hank',  hit: 0.70, glasses: 1 }, { name: 'Doc',   hit: 0.30, glasses: 6 }] },
      { name: 'Fort Grace',        kind: 'probuffoon', you: 0.70, youGlasses: 1, pros: [{ name: 'Vance', hit: 0.60, glasses: 1 }, { name: 'Boone', hit: 0.15, glasses: 6 }] },
      // poor shots (Corollary 2 fails): being left alone is worth little, do not drink yourself
      { name: 'Sleepy Creek',      kind: 'poorshots', you: 0.40, youGlasses: 1, pros: [{ name: 'Pete',  hit: 0.20, glasses: 1 }, { name: 'Lou',   hit: 0.15, glasses: 1 }] },
      // a steady hand: you are the best shot in the room, and whiskey in you would only waste it
      { name: 'Eagle Pass',        kind: 'steady', you: 0.80, youGlasses: 1, pros: [{ name: 'Clay',  hit: 0.60, glasses: 1 }, { name: 'Wes',   hit: 0.50, glasses: 1 }] },
      // pros who drink: becoming the buffoon takes more glasses (Section 4.4), and the best morning also pours for a rival
      { name: 'Bottle Hill',       kind: 'drinkers', you: 0.40, youGlasses: 1, pros: [{ name: 'Jesse', hit: 0.70, glasses: 3 }, { name: 'Amos',  hit: 0.60, glasses: 3 }] },
      { name: 'Coyote Wells',      kind: 'drinkers', you: 0.50, youGlasses: 1, pros: [{ name: 'Brody', hit: 0.80, glasses: 1 }, { name: 'Finn',  hit: 0.60, glasses: 1 }] }
    ],
    DRAW: 5                   // towns per game: one 'paper' town first, at least one 'probuffoon' town, the rest from the pool, in random order
  };

  // ---- the truel (Section 4) -------------------------------------------------------------------------------------
  // guns: [{hit, beta}], targets: [index or -1]. Shots and implosions are independent; an imploding gun's shot still counts.
  function survivalProbs(guns, targets) {
    var s = [];
    for (var i = 0; i < guns.length; i++) {
      var p = 1 - guns[i].beta;
      for (var k = 0; k < guns.length; k++) if (k !== i && targets[k] === i) p *= (1 - guns[k].hit);
      s.push(p);
    }
    return s;
  }
  // eq. (3): j's exit probability were i not to shoot anybody (counterfactual exit probability p_j^{-i})
  function counterfactualExit(guns, targets, i, j) {
    var t = targets.slice(); t[i] = -1;
    return 1 - survivalProbs(guns, t)[j];
  }
  // Lemma 1: i's best response is to shoot the opponent with the lower counterfactual exit probability. Returns {target, exits:{j: p}}.
  function bestResponse(guns, targets, i) {
    var others = [], ex = {};
    for (var j = 0; j < guns.length; j++) if (j !== i) { others.push(j); ex[j] = counterfactualExit(guns, targets, i, j); }
    var best = others[0];
    for (var m = 1; m < others.length; m++) if (ex[others[m]] < ex[best] - 1e-12) best = others[m];
    return { target: best, exits: ex };
  }
  function isEquilibrium(guns, targets) {
    for (var i = 0; i < guns.length; i++) {
      var br = bestResponse(guns, targets, i);
      if (br.exits[targets[i]] > br.exits[br.target] + 1e-12) return false; // a strictly better target exists
    }
    return true;
  }
  // Expected share of the prize for gun i: P(i stands) * E[1 / (1 + number of other survivors)], survivals independent.
  function expectedShare(guns, targets, i) {
    var s = survivalProbs(guns, targets);
    var others = [];
    for (var j = 0; j < guns.length; j++) if (j !== i) others.push(s[j]);
    var e = 0, n = others.length, combos = 1 << n;
    for (var c = 0; c < combos; c++) {
      var p = 1, alive = 0;
      for (var b = 0; b < n; b++) { if (c & (1 << b)) { p *= others[b]; alive++; } else p *= (1 - others[b]); }
      e += p / (1 + alive);
    }
    return s[i] * e;
  }

  // ---- the game's three guns: index 0 = better pro (X), 1 = other pro (Y), 2 = the stranger (Z) -------------------
  // Every man has a hit chance and a chance of keeling over (beta), which is GLASS_STEP per glass in him. Any of the three can be the buffoon
  // (hit chance below keel-over chance); the paper's results are about whichever man that is.
  var P = 2;
  function betaOf(glasses) { return Math.min(CONFIG.MAX_BETA, Math.round(glasses * CONFIG.GLASS_STEP * 100) / 100); }
  function baseGlasses(town) { return [town.pros[0].glasses, town.pros[1].glasses, town.youGlasses]; }
  // glasses in each man after the stranger's drinks: add = [glasses added to X, to Y, to the stranger]
  function haveGlasses(town, add) { var b = baseGlasses(town), a = add || [0, 0, 0]; return [b[0] + a[0], b[1] + a[1], b[2] + a[2]]; }
  function guns(town, add) {
    var h = haveGlasses(town, add);
    return [
      { hit: town.pros[0].hit, beta: betaOf(h[0]) },
      { hit: town.pros[1].hit, beta: betaOf(h[1]) },
      { hit: town.you, beta: betaOf(h[2]) }
    ];
  }
  // All pure-strategy Nash equilibria of the truel (Section 4.2: eight profiles, each man picks one of the other two).
  var OPTS = [[1, 2], [0, 2], [0, 1]];
  function equilibria(g) {
    var r = [];
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) for (var c = 0; c < 2; c++) {
      var t = [OPTS[0][a], OPTS[1][b], OPTS[2][c]];
      if (isEquilibrium(g, t)) r.push(t);
    }
    return r;
  }
  // Equilibrium selection, the game's own (the paper names the equilibria and picks none): the three men move at the same moment, so
  // the pros play their part of some equilibrium. If the stranger's aim belongs to one or more of them, the pros play their part of one
  // of those (a die chooses when there are several). If it belongs to none, the pros play their part of one of all the equilibria.
  function settle(g, aim) {
    var all = equilibria(g), fit = all.filter(function (t) { return t[P] === aim; });
    return { all: all, options: fit.length ? fit : all, deviation: fit.length === 0 };
  }
  // Everything the reveal screen needs for one commitment. aim: 0 or 1 (which pro the stranger shoots).
  function arrangement(town, add, aim) {
    var g = guns(town, add), S = settle(g, aim), opts = [];
    S.options.forEach(function (eq) {
      var t = [eq[0], eq[1], aim];                       // what is actually fired
      var s = survivalProbs(g, t), lines = [];
      for (var i = 0; i < 2; i++) lines.push(bestResponse(g, eq, i)); // the pros' reckoning is made on the equilibrium they play
      opts.push({ targets: t, eq: eq, survival: s, prosReckoning: lines, yourExits: bestResponse(g, t, P).exits,
        walkAway: s[P], expectedGold: expectedShare(g, t, P) * CONFIG.POT, alone: t[0] !== P && t[1] !== P });
    });
    var n = opts.length, mean = function (f) { return opts.reduce(function (a, o) { return a + f(o) / n; }, 0); };
    return {
      guns: g, options: opts, n: n, deviation: S.deviation, nEquilibria: S.all.length,
      survival: [0, 1, 2].map(function (i) { return mean(function (o) { return o.survival[i]; }); }),
      expectedGold: mean(function (o) { return o.expectedGold; }),
      walkAway: mean(function (o) { return o.walkAway; }),
      aloneShare: mean(function (o) { return o.alone ? 1 : 0; }), alone: mean(function (o) { return o.alone ? 1 : 0; }) > 0.5
    };
  }
  function optionDetail(a, k) {  // one chosen option, in the shape the screens use
    var o = a.options[k];
    return { guns: a.guns, targets: o.targets, eq: o.eq, survival: o.survival, prosReckoning: o.prosReckoning, yourExits: o.yourExits,
      expectedGold: o.expectedGold, walkAway: o.walkAway, alone: o.alone, favourite: o.survival[P] > o.survival[0] && o.survival[P] > o.survival[1],
      deviation: a.deviation, n: a.n };
  }
  // The whole map of one town: every morning the stranger could have had at the bar, as glasses added to each man (0 .. ORDERS each; with ORDERS orders and no
  // refusals any such vector can be bought, since one order gives one glass to each man named). For each, the expected gold at the better aim.
  var cache = {};
  function landscape(town) {
    if (cache[town.name]) return cache[town.name];
    var N = CONFIG.ORDERS, rows = [], best = null;
    for (var a = 0; a <= N; a++) for (var b = 0; b <= N; b++) for (var c = 0; c <= N; c++) {
      var add = [a, b, c], a0 = arrangement(town, add, 0), a1 = arrangement(town, add, 1);
      var aim = a1.expectedGold > a0.expectedGold + 1e-9 ? 1 : 0, ar = aim ? a1 : a0;
      var row = { add: add, aim: aim, gold: ar.expectedGold, walkAway: ar.walkAway, alone: ar.alone, goldByAim: [a0.expectedGold, a1.expectedGold], drinks: a + b + c };
      row.possible = !(town.dry && (a || b));     // in a dry town only the stranger's own glasses can be added
      rows.push(row);
      // the best morning; on a tie the one with fewer drinks
      if (row.possible && (!best || row.gold > best.gold + 1e-9 || (Math.abs(row.gold - best.gold) <= 1e-9 && row.drinks < best.drinks))) best = row;
    }
    return (cache[town.name] = { rows: rows, best: best, sober: rows[0] });
  }
  function evening(town, add) { var N = CONFIG.ORDERS + 1; return landscape(town).rows[(add[0] * N + add[1]) * N + add[2]]; }

  // ---- the saloon --------------------------------------------------------------------------------------------------
  // The chance that a pro offered a glass takes it: the more he has in him, the likelier.
  function acceptChance(glasses) { return Math.min(CONFIG.ACCEPT_MAX, CONFIG.ACCEPT_BASE + CONFIG.ACCEPT_STEP * glasses); }
  // One order: a glass for each man named (men: indices, 0 and 1 the pros, 2 the stranger). The stranger always drinks his own. A round for the house
  // (all three named) is taken by everybody; a glass for one or two pros is taken with acceptChance. have: glasses in each man before the order.
  // Returns who drank; the dice are drawn only for pros who might refuse, in order of index.
  // In a dry town the pros take nothing, not even a round for the house; the stranger still drinks his own.
  function pour(have, men, rng, dry) {
    var house = men.length === 3, took = [];
    men.slice().sort().forEach(function (m) {
      var chance = m === P ? 1 : dry ? 0 : house ? 1 : acceptChance(have[m]);
      took.push({ man: m, chance: chance, took: chance >= 1 ? true : chance <= 0 ? false : rng() < chance });
    });
    return { house: house, took: took };
  }
  function saloonRng(seed, townIndex) { return mulberry32((seed * 6007 + townIndex * 15485863 + 29) >>> 0); }

  // ---- dice ------------------------------------------------------------------------------------------------------
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function townRng(seed, townIndex) { return mulberry32((seed * 7919 + townIndex * 104729 + 17) >>> 0); }
  // One showdown. First the dice settle how the pros aim (only when more than one equilibrium fits), then every gun fires, then the whiskey.
  function resolve(town, add, aim, rng) {
    var arr = arrangement(town, add, aim);
    var pick = arr.n > 1 ? Math.min(arr.n - 1, Math.floor(rng() * arr.n)) : 0;
    var a = optionDetail(arr, pick);
    var hits = [], falls = [], standing = [];
    for (var i = 0; i < 3; i++) hits.push(rng() < a.guns[i].hit);
    for (i = 0; i < 3; i++) falls.push(rng() < a.guns[i].beta);
    for (i = 0; i < 3; i++) {
      var shot = false;
      for (var k = 0; k < 3; k++) if (k !== i && a.targets[k] === i && hits[k]) shot = true;
      standing.push(!shot && !falls[i]);
    }
    var n = standing.filter(function (x) { return x; }).length;
    var share = n ? CONFIG.POT / n : 0;
    return { arrangement: a, pick: pick, hits: hits, falls: falls, standing: standing, nStanding: n, share: share, yourGold: standing[P] ? share : 0 };
  }

  // ---- the verdict's arithmetic ----------------------------------------------------------------------------------
  // choices: [{add: [glasses added to X, Y, you], aim}] per town. Returns what the evenings are worth on average (over the dice) vs the best, town by town.
  function ledger(choices, towns) {
    towns = towns || CONFIG.TOWNS;
    var rows = [], worth = 0, best = 0;
    for (var t = 0; t < towns.length && t < choices.length; t++) {
      var town = towns[t], c = choices[t], a = arrangement(town, c.add, c.aim), L = landscape(town), here = evening(town, c.add);
      rows.push({ town: town.name, add: c.add, aim: c.aim, gold: a.expectedGold, alone: a.alone, walkAway: a.walkAway, guns: a.guns,
        best: L.best, sober: L.sober, bestAimHere: here.aim, goldByAimHere: here.goldByAim, goldHereBestAim: here.gold });
      worth += a.expectedGold; best += L.best.gold;
    }
    return { rows: rows, best: best, worth: worth };
  }

  // ---- the five towns of one game ------------------------------------------------------------------------------
  // From the seed: a 'paper' town always first (the paper's own lesson lands before the twists), then at least one 'probuffoon' town, and the rest
  // drawn from what is left of the pool; towns 2..5 in random order.
  function drawTowns(seed) {
    var rng = mulberry32((seed * 2654435761 + 97) >>> 0), pool = CONFIG.TOWNS.slice();
    function take(list) { var x = list[Math.floor(rng() * list.length)]; pool.splice(pool.indexOf(x), 1); return x; }
    var first = take(pool.filter(function (t) { return t.kind === 'paper'; }));
    var rest = [take(pool.filter(function (t) { return t.kind === 'probuffoon'; }))];
    while (rest.length < CONFIG.DRAW - 1) rest.push(take(pool));
    for (var i = rest.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), s = rest[i]; rest[i] = rest[j]; rest[j] = s; }
    return [first].concat(rest);
  }
  function townByName(name) { return CONFIG.TOWNS.filter(function (t) { return t.name === name; })[0]; }

  return {
    CONFIG: CONFIG, P: P,
    survivalProbs: survivalProbs, counterfactualExit: counterfactualExit, bestResponse: bestResponse, isEquilibrium: isEquilibrium,
    expectedShare: expectedShare, guns: guns, betaOf: betaOf, baseGlasses: baseGlasses, haveGlasses: haveGlasses, equilibria: equilibria, settle: settle,
    arrangement: arrangement, optionDetail: optionDetail, landscape: landscape, evening: evening, acceptChance: acceptChance, pour: pour,
    mulberry32: mulberry32, townRng: townRng, saloonRng: saloonRng, resolve: resolve, ledger: ledger, drawTowns: drawTowns, townByName: townByName
  };
}));
