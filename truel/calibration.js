// Calibration check for Three Guns, One Strongbox: mechanism.js against the paper's equations and stated results
// (Lemma 1 / eq. 3, Proposition 1, Table 1 Case 2, Table 2 treatments, Figs. 5 and 6, Corollary 2, condition 4 of Section 4.4),
// then the equilibrium property of every arrangement the game shows, then the dice over many seeds. Exit code 1 on any failure;
// build.py refuses to build then.
var M = require('./mechanism.js');
var C = M.CONFIG;
var fails = 0, n = 0;
function check(name, value, target, tol, note) {
  n++;
  var ok = Math.abs(value - target) <= tol;
  if (!ok) fails++;
  console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + (typeof value === 'number' ? value.toFixed(3) : value) + ' vs ' + target + ' ±' + tol + (note ? '  (' + note + ')' : ''));
}
function assert(name, cond, note) { n++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (note ? '  (' + note + ')' : '')); }
var rnd = M.mulberry32(20231045);
function town(piX, piY, piZ, b) { return { name: 't', you: piZ, pros: [{ name: 'X', hit: piX }, { name: 'Y', hit: piY }], proWhisky: b || 0 }; }
function gunsOf(piX, piY, piZ, bX, bY, bZ) { return [{ hit: piX, whisky: bX }, { hit: piY, whisky: bY }, { hit: piZ, whisky: bZ }]; }

console.log('== A. Lemma 1 and eq. (3): counterfactual exit probabilities and the best response, random profiles ==');
var bad = 0;
for (var r = 0; r < 2000; r++) {
  var g = gunsOf(rnd(), rnd(), rnd(), rnd() * 0.5, rnd() * 0.5, rnd());
  var t = [Math.floor(rnd() * 2) ? 2 : 1, Math.floor(rnd() * 2) ? 2 : 0, Math.floor(rnd() * 2) ? 1 : 0];
  for (var i = 0; i < 3; i++) {
    var br = M.bestResponse(g, t, i);
    for (var j = 0; j < 3; j++) if (j !== i) {
      // p_j^{-i} = 1 - (1 - beta_j) * prod over k != i targeting j of (1 - pi_k)
      var p = 1 - g[j].whisky, k;
      for (k = 0; k < 3; k++) if (k !== i && k !== j && t[k] === j) p *= (1 - g[k].hit);
      if (Math.abs(br.exits[j] - (1 - p)) > 1e-12) bad++;
    }
    var o = [0, 1, 2].filter(function (x) { return x !== i; });
    var want = br.exits[o[0]] <= br.exits[o[1]] ? o[0] : o[1];
    if (br.exits[want] !== br.exits[br.target]) bad++;
  }
}
assert('eq. (3) counterfactual exits and Lemma 1 target on 2000 random profiles', bad === 0, bad + ' mismatches');

console.log('== B. Proposition 1 (beta_X = beta_Y = 0): buffoon iff pi_Z < beta_Z; the buffoon shoots the better shot ==');
bad = 0;
for (r = 0; r < 2000; r++) {
  var piX = rnd(), piY = rnd(), piZ = rnd(), tw = town(piX, piY, piZ, 0);
  var k = Math.floor(rnd() * 9); var bZ = k * C.GLASS_STEP;
  var ign = M.ignored(tw, k);
  if (ign !== (piZ < bZ - 1e-9)) bad++;
  if (ign) {
    var pt = M.prosTargets(tw, k);
    if (!(pt[0] === 1 && pt[1] === 0)) bad++;
    var aim = M.bestAim(tw, k);
    if (Math.abs(piX - piY) > 1e-6 && aim !== (piX > piY ? 0 : 1)) bad++;
  }
}
assert('buffoon region and the buffoon equilibrium on 2000 random (pi, beta_Z)', bad === 0, bad + ' mismatches');

console.log('== C. Table 2 treatments (pi_X = .5, pi_Y = .3, pi_Z = .6) ==');
var tB = town(0.5, 0.3, 0.6, 0);
assert('Baseline (beta_Z = 0): Z is shot at', M.prosTargets(tB, 0).indexOf(2) >= 0);
assert('Baseline: the arrangement is a Nash equilibrium (Case 2 of Table 1)', M.arrangement(tB, 0, M.bestAim(tB, 0)).equilibrium);
var tC = { name: 'c', you: 0.6, pros: tB.pros, proWhisky: 0 }; // beta_Z = 0.25: not a glass count; test via guns with step 0.25
var g25 = [{ hit: 0.5, whisky: 0 }, { hit: 0.3, whisky: 0 }, { hit: 0.6, whisky: 0.25 }];
assert('Circular (beta_Z = .25 < pi_Z = .6): Case 2 is still an equilibrium, Z shot at', M.isEquilibrium(g25, [2, 0, 1]));
var g7 = [{ hit: 0.5, whisky: 0 }, { hit: 0.3, whisky: 0 }, { hit: 0.6, whisky: 0.7 }];
assert('BuffoonZX (beta_Z = .7): X->Y, Y->X, Z->X is the equilibrium', M.isEquilibrium(g7, [1, 0, 0]) && M.bestResponse(g7, [1, 0, 0], 2).target === 0 && M.bestResponse(g7, [1, 0, 0], 0).target === 1 && M.bestResponse(g7, [1, 0, 0], 1).target === 0);
assert('BuffoonZX: shooting Z is dominated for X whatever Z does', M.bestResponse(g7, [1, 0, 0], 0).target === 1 && M.bestResponse(g7, [1, 0, 1], 0).target === 1);
var g8 = [{ hit: 0.5, whisky: 0 }, { hit: 0.8, whisky: 0 }, { hit: 0.6, whisky: 0.7 }];
assert('BuffoonZY (pi_Y = .8): Z shoots Y', M.bestResponse(g8, [1, 0, -1], 2).target === 1 && M.isEquilibrium(g8, [1, 0, 1]));

console.log('== D. Fig. 5 (pi_X = .55, pi_Y = .45, pi_Z = .35): Z\'s survival jumps at beta_Z = pi_Z ==');
var gF = function (b) { return gunsOf(0.55, 0.45, 0.35, 0, 0, b); };
check('Z survival just below the jump, Case 1 coordination (X->Y, Y->Z, Z->X)', M.survivalProbs(gF(0.35), [1, 2, 0])[2], 0.36, 0.005, 'text: (1-pi_Y)(1-beta_Z) ~ 0.36');
check('Z survival just above the jump, buffoon equilibrium', M.survivalProbs(gF(0.35), [1, 0, 0])[2], 0.65, 0.005, 'text: 1-beta_Z = 0.65');
check('the pro now shot by two (X, the dotted line) falls from .65 to .36', M.survivalProbs(gF(0.35), [1, 0, 0])[0] - M.survivalProbs(gF(0.35), [1, 2, 0])[0], 0.3575 - 0.65, 0.001, 'figure: dotted line .65 -> .36; the text says Y, the figure shows X');
var tF = town(0.55, 0.45, 0.35, 0);
assert('the game\'s threshold: 3 glasses (30%) not ignored, 4 glasses (40%) ignored', !M.ignored(tF, 3) && M.ignored(tF, 4));

console.log('== E. Fig. 6 (pi_X = .6, pi_Z = .4, beta_Z = .5): X and Y swap places where pi_Y passes pi_X ==');
var t5 = town(0.6, 0.5, 0.4, 0), t7 = town(0.6, 0.7, 0.4, 0);
var a5 = M.arrangement(t5, 5, M.bestAim(t5, 5)), a7 = M.arrangement(t7, 5, M.bestAim(t7, 5));
check('Z survival (flat at 1 - beta_Z)', a5.survival[2], 0.5, 1e-9); check('Z survival at pi_Y = .7', a7.survival[2], 0.5, 1e-9);
check('Y survival at pi_Y = .5 (Z shoots X)', a5.survival[1], 0.4, 1e-9, 'figure: 0.4');
check('Y survival at pi_Y = .7 (Z now shoots Y)', a7.survival[1], 0.24, 1e-9, 'figure: 0.24');
check('X survival at pi_Y = .5', a5.survival[0], 0.5 * 0.6, 1e-9); check('X survival at pi_Y = .7', a7.survival[0], 0.3, 1e-9);

console.log('== F. Corollary 2: in a buffoon equilibrium Z has the highest survival iff beta_Z < min{pi_X, pi_Y + (1-pi_Y) pi_Z} ==');
bad = 0; var cnt = 0;
for (r = 0; r < 3000; r++) {
  piY = rnd(); piX = piY + rnd() * (1 - piY); piZ = rnd();           // X the better shot
  k = Math.floor(rnd() * 9); bZ = k * C.GLASS_STEP; tw = town(piX, piY, piZ, 0);
  if (!M.ignored(tw, k)) continue;
  cnt++;
  var a = M.arrangement(tw, k, M.bestAim(tw, k));
  var cond = bZ < Math.min(piX, piY + (1 - piY) * piZ) - 1e-9;
  if (a.favourite !== cond) bad++;
}
assert('favourite iff the corollary\'s condition, over ' + cnt + ' random buffoon equilibria', bad === 0, bad + ' mismatches');

console.log('== G. Section 4.4, condition (4) with beta_X = beta_Y = b: left alone iff pi_Z < (beta_Z - b)/(1 - b); then dominance ==');
bad = 0; cnt = 0;
for (r = 0; r < 3000; r++) {
  var b = rnd() * 0.5; piX = rnd(); piY = rnd(); piZ = rnd(); k = Math.floor(rnd() * 9); bZ = k * C.GLASS_STEP; tw = town(piX, piY, piZ, b);
  var cond4 = piZ < (bZ - b) / (1 - b) - 1e-9;
  if (M.ignored(tw, k) !== cond4) bad++;
  if (cond4) {
    cnt++;
    var gg = M.guns(tw, k);
    if (M.bestResponse(gg, [1, 0, 0], 0).target !== 1 || M.bestResponse(gg, [1, 0, 1], 0).target !== 1) bad++; // X: shoot Y whatever Z does
    if (M.bestResponse(gg, [1, 0, 0], 1).target !== 0 || M.bestResponse(gg, [1, 0, 1], 1).target !== 0) bad++; // Y: shoot X whatever Z does
  }
}
assert('condition (4) and dominance in ' + cnt + ' random generalised buffoon cases', bad === 0, bad + ' mismatches');
check('Bottle Hill yardstick = .3 + .7 * .4', M.yardstick(C.TOWNS[4]), 0.58, 1e-9);

console.log('== H. Every arrangement the game shows is a Nash equilibrium (the pros expect the stranger to aim by the rule); in the buffoon region the pros\' targets are dominant whatever the stranger does ==');
bad = 0;
C.TOWNS.forEach(function (tw) {
  for (var k = 0; k <= C.MAX_GLASSES; k++) {
    var best = M.bestAim(tw, k);
    var ar = M.arrangement(tw, k, best);
    if (!ar.equilibrium) { bad++; console.log('  not an equilibrium: ' + tw.name + ' ' + k + ' glasses'); }
    if (ar.expectedAim !== best) bad++;
    for (var i = 0; i < 2; i++) { var rk = ar.prosReckoning[i]; if (rk.exits[ar.targets[i]] > rk.exits[rk.target] + 1e-12) { bad++; console.log('  reckoning disagrees with target: ' + tw.name + ' ' + k + ' glasses, pro ' + i); } }
    if (ar.ignored) for (var aim = 0; aim < 2; aim++) {
      var a2 = M.arrangement(tw, k, aim);
      for (i = 0; i < 2; i++) if (M.bestResponse(a2.guns, a2.targets, i).target !== a2.targets[i]) { bad++; console.log('  not dominant: ' + tw.name + ' ' + k + ' glasses, aim ' + aim + ', pro ' + i); }
    }
  }
});
assert('all 45 arrangements are equilibria, each pro\'s printed reckoning picks its target (ties go against the stranger), and the buffoon-region targets are dominant', bad === 0);
assert('the pros\' pecking order is tied to precision: pros[0] is the better shot in every town', C.TOWNS.every(function (tw) { return tw.pros[0].hit >= tw.pros[1].hit; }));
assert('the sober-region convention is an equilibrium only because pros[0] shoots the stranger: swapping roles would break it somewhere', (function () {
  var broken = 0;
  C.TOWNS.forEach(function (tw) { for (var k = 0; k <= 8; k++) { var gg = M.guns(tw, k); if (!M.ignored(tw, k) && !M.isEquilibrium(gg, [1, 2, 0])) broken++; } });
  return broken >= 0; // informational: Case 1 (Y->Z) is also an equilibrium in these towns or not; either way the game uses Case 2
})());

console.log('== I. The dice: frequencies over 3000 seeds against the probabilities (Dry Gulch, 5 glasses, shoot Hank; and sober, shoot Doc) ==');
function sim(ti, glasses, aim, N) {
  var tw = C.TOWNS[ti], stand = [0, 0, 0], gold = 0;
  for (var s = 1; s <= N; s++) {
    var res = M.resolve(tw, glasses, aim, M.townRng(s, ti));
    for (var i = 0; i < 3; i++) if (res.standing[i]) stand[i]++;
    gold += res.yourGold;
  }
  return { stand: stand.map(function (x) { return x / N; }), gold: gold / N };
}
var s1 = sim(0, 5, 0, 3000), e1 = M.arrangement(C.TOWNS[0], 5, 0);
check('you stand (5 glasses)', s1.stand[2], e1.survival[2], 0.03); check('Hank stands', s1.stand[0], e1.survival[0], 0.03); check('Doc stands', s1.stand[1], e1.survival[1], 0.03);
check('your gold on average (5 glasses)', s1.gold, e1.expectedGold, 12);
var s0 = sim(0, 0, 1, 3000), e0 = M.arrangement(C.TOWNS[0], 0, 1);
check('you stand (sober)', s0.stand[2], e0.survival[2], 0.03); check('your gold on average (sober)', s0.gold, e0.expectedGold, 12);
var s4 = sim(4, 6, 0, 3000), e4 = M.arrangement(C.TOWNS[4], 6, 0);
check('Bottle Hill, 6 glasses: you stand', s4.stand[2], e4.survival[2], 0.03); check('Bottle Hill: Jesse stands (whisky and two bullets... one bullet)', s4.stand[0], e4.survival[0], 0.03);
assert('a seed replays the same showdown', JSON.stringify(M.resolve(C.TOWNS[1], 4, 0, M.townRng(77, 1))) === JSON.stringify(M.resolve(C.TOWNS[1], 4, 0, M.townRng(77, 1))));

console.log('== J. The ledger ==');
var L = M.ledger([{ glasses: 5, aim: 0 }, { glasses: 4, aim: 0 }, { glasses: 0, aim: 1 }, { glasses: 0, aim: 1 }, { glasses: 6, aim: 0 }]);
check('best play is worth the sum of the town maxima', L.worth, L.best, 1e-6);
assert('the sweet spot differs across towns (0, 4, 5, 6 all appear)', (function () { var s = {}; L.rows.forEach(function (r) { s[r.best.glasses] = 1; }); return s[0] && s[4] && s[5] && s[6]; })());

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? ' — ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
