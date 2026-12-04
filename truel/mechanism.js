// Three Guns, One Strongbox — the mechanism. The single source of truth: every rule that moves an outcome lives here.
// Castanheira, Huck, Leutgeb & Schotter (2023), How Trump triumphed: multi-candidate primaries with buffoons, EER 157:104506.
// Runs unchanged in Node (require) and in the browser (inlined by build.py). No DOM.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.MECH = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIG = {
    POT: 600,                 // our choice: the strongbox; the paper's prize is 1, split equally among survivors (Section 4)
    GLASS_STEP: 0.10,         // our choice: one glass of whisky = +10 points of implosion probability beta_Z (the paper's beta is a parameter; here the player sets it)
    MAX_GLASSES: 8,           // our choice: beta_Z runs 0 .. 0.8, the range of Fig. 5
    TIE_AGAINST_STRANGER: true, // our choice: at beta_Z exactly equal to the pros' yardstick the pros still shoot the stranger (the paper's buffoon condition is strict: pi_Z < beta_Z, Prop. 1)
    // The five towns. pros[0] is the better shot (the paper's X), pros[1] the other (Y); the player is Z. proWhisky is beta_X = beta_Y.
    // Precisions are the game's own, chosen from the numbers table (memo section 9); none is a paper treatment (Table 2 uses 0.5/0.3/0.6).
    TOWNS: [
      { name: 'Dry Gulch',     you: 0.40, pros: [{ name: 'Hank',  hit: 0.70 }, { name: 'Doc',   hit: 0.60 }], proWhisky: 0,    blurb: 'Two pros, one stranger: you. Your hand is ordinary: you hit 40%.' },
      { name: 'Deadeye Flats', you: 0.30, pros: [{ name: 'Ike',   hit: 0.90 }, { name: 'Cole',  hit: 0.85 }], proWhisky: 0,    blurb: 'The two best shots in the territory. Your hand is shaky today.' },   // Corollary 2: pros better than the buffoon's implosion rate
      { name: 'Sleepy Creek',  you: 0.40, pros: [{ name: 'Pete',  hit: 0.20 }, { name: 'Lou',   hit: 0.15 }], proWhisky: 0,    blurb: 'The Sleepy Creek boys can’t hit a barn.' },                 // Corollary 2 fails: poor shots
      { name: 'Fort Grace',    you: 0.75, pros: [{ name: 'Vance', hit: 0.60 }, { name: 'Boone', hit: 0.50 }], proWhisky: 0,    blurb: 'Your hand is steady today.' },                                    // Prop. 1: the threshold is your own precision
      { name: 'Bottle Hill',   you: 0.40, pros: [{ name: 'Jesse', hit: 0.70 }, { name: 'Amos',  hit: 0.60 }], proWhisky: 0.30, blurb: 'The pros have been at the bottle too. Your hand is ordinary.' }                           // Section 4.4, condition (4): beta_X = beta_Y > 0
    ]
  };

  // ---- the truel (Section 4) -------------------------------------------------------------------------------------
  // guns: [{hit, whisky}], targets: [index or -1]. Shots and implosions are independent; an imploding gun's shot still counts.
  function survivalProbs(guns, targets) {
    var s = [];
    for (var i = 0; i < guns.length; i++) {
      var p = 1 - guns[i].whisky;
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
  var P = 2;
  function guns(town, glasses) {
    var w = Math.min(CONFIG.MAX_GLASSES, Math.max(0, glasses)) * CONFIG.GLASS_STEP;
    return [
      { hit: town.pros[0].hit, whisky: town.proWhisky },
      { hit: town.pros[1].hit, whisky: town.proWhisky },
      { hit: town.you, whisky: Math.round(w * 100) / 100 }
    ];
  }
  // The pros' yardstick: the most the other pro can be expected to go down without my bullet = his whisky, then the stranger's bullet if he is still up.
  // Condition (4) with beta_X = beta_Y: the stranger is left alone iff pi_Z < (beta_Z - beta_X)/(1 - beta_X)  <=>  beta_X + (1 - beta_X) pi_Z < beta_Z.
  function yardstick(town) { return town.proWhisky + (1 - town.proWhisky) * town.you; }
  function ignored(town, glasses) {
    var g = guns(town, glasses);
    var y = yardstick(town), w = g[P].whisky;
    return CONFIG.TIE_AGAINST_STRANGER ? w > y + 1e-9 : w >= y - 1e-9;
  }
  // The pros' targets. Buffoon region: the unique equilibrium, the pros shoot each other (Prop. 1). Otherwise one of the two circular
  // equilibria of Table 1; the game fixes Case 2 (X -> Z, Y -> X, Z -> Y). calibration.js checks it is an equilibrium everywhere it is used.
  function prosTargets(town, glasses) {
    return ignored(town, glasses) ? [1, 0] : [P, 0];
  }
  // The stranger's best aim, by Lemma 1, given the pros' targets (the rule the pros use, applied to your own bullet).
  function bestAim(town, glasses) {
    var g = guns(town, glasses), pt = prosTargets(town, glasses);
    var t = [pt[0], pt[1], -1];
    return bestResponse(g, t, P).target;
  }
  // Everything the reveal screen needs for one commitment. aim: 0 or 1 (which pro the stranger shoots).
  function arrangement(town, glasses, aim) {
    var g = guns(town, glasses), pt = prosTargets(town, glasses);
    var t = [pt[0], pt[1], aim];
    var s = survivalProbs(g, t);
    // The pros' reckoning (eq. 3) is made in equilibrium: each pro expects the stranger to aim by the rule, whatever the stranger does.
    var expectedAim = bestResponse(g, [pt[0], pt[1], -1], P).target;
    var te = [pt[0], pt[1], expectedAim];
    var lines = [];
    for (var i = 0; i < 2; i++) lines.push(bestResponse(g, te, i));
    var yourExits = bestResponse(g, t, P).exits;
    return {
      guns: g, targets: t, ignored: ignored(town, glasses), yardstick: yardstick(town), expectedAim: expectedAim,
      survival: s, prosReckoning: lines, yourExits: yourExits,
      walkAway: s[P], expectedGold: expectedShare(g, t, P) * CONFIG.POT,
      proGold: [expectedShare(g, t, 0) * CONFIG.POT, expectedShare(g, t, 1) * CONFIG.POT],
      favourite: s[P] > s[0] && s[P] > s[1],
      equilibrium: isEquilibrium(g, t)
    };
  }
  // The whole map of one town: expected gold for each glass count at the best aim (the verdict's picture), and the best choice.
  function townMap(town) {
    var rows = [], best = { glasses: 0, aim: 0, gold: -1 };
    for (var k = 0; k <= CONFIG.MAX_GLASSES; k++) {
      var a0 = arrangement(town, k, 0), a1 = arrangement(town, k, 1);
      var aim = a1.expectedGold > a0.expectedGold + 1e-9 ? 1 : 0;
      var a = aim ? a1 : a0;
      rows.push({ glasses: k, aim: aim, gold: a.expectedGold, walkAway: a.walkAway, ignored: a.ignored, goldByAim: [a0.expectedGold, a1.expectedGold] });
      if (a.expectedGold > best.gold + 1e-9) best = { glasses: k, aim: aim, gold: a.expectedGold };
    }
    return { rows: rows, best: best };
  }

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
  // One showdown: every gun fires at its target; then the whisky. Returns who hit, who fell, who stands, and the split.
  function resolve(town, glasses, aim, rng) {
    var a = arrangement(town, glasses, aim);
    var hits = [], falls = [], standing = [];
    for (var i = 0; i < 3; i++) hits.push(rng() < a.guns[i].hit);
    for (i = 0; i < 3; i++) falls.push(rng() < a.guns[i].whisky);
    for (i = 0; i < 3; i++) {
      var shot = false;
      for (var k = 0; k < 3; k++) if (k !== i && a.targets[k] === i && hits[k]) shot = true;
      standing.push(!shot && !falls[i]);
    }
    var n = standing.filter(function (x) { return x; }).length;
    var share = n ? CONFIG.POT / n : 0;
    return { arrangement: a, hits: hits, falls: falls, standing: standing, nStanding: n, share: share, yourGold: standing[P] ? share : 0 };
  }

  // ---- the verdict's arithmetic ----------------------------------------------------------------------------------
  // choices: [{glasses, aim}] per town. Returns worth of the choices on average vs the best, town by town.
  function ledger(choices) {
    var rows = [], worth = 0, best = 0;
    for (var t = 0; t < CONFIG.TOWNS.length && t < choices.length; t++) {
      var town = CONFIG.TOWNS[t], c = choices[t], a = arrangement(town, c.glasses, c.aim), m = townMap(town);
      rows.push({ town: town.name, glasses: c.glasses, aim: c.aim, gold: a.expectedGold, ignored: a.ignored, walkAway: a.walkAway,
        best: m.best, bestAimAtYourGlasses: m.rows[c.glasses].aim, goldAtYourGlassesBestAim: m.rows[c.glasses].gold, map: m.rows });
      worth += a.expectedGold; best += m.best.gold;
    }
    return { rows: rows, worth: worth, best: best };
  }

  return {
    CONFIG: CONFIG, P: P,
    survivalProbs: survivalProbs, counterfactualExit: counterfactualExit, bestResponse: bestResponse, isEquilibrium: isEquilibrium,
    expectedShare: expectedShare, guns: guns, yardstick: yardstick, ignored: ignored, prosTargets: prosTargets, bestAim: bestAim,
    arrangement: arrangement, townMap: townMap, mulberry32: mulberry32, townRng: townRng, resolve: resolve, ledger: ledger
  };
}));
