// Calibration check for Three Guns, Whiskey, and a Box of Gold: mechanism.js against the paper's equations and stated results
// (Lemma 1 / eq. 3, Table 1 case by case, Proposition 1, Table 2 treatments, Figs. 5 and 6, Corollary 2, condition 4 of Section 4.4),
// then the game's equilibrium selection (the stranger's aim picks among the equilibria that fit it), then the dice over many seeds. Exit code 1 on any failure;
// build.py refuses to build then.
var M = require('./mechanism.js');
var C = M.CONFIG;
function TW(name) { var x = M.townByName(name); if (!x) throw new Error('no town ' + name); return x; }
var fails = 0, n = 0;
function check(name, value, target, tol, note) {
  n++;
  var ok = Math.abs(value - target) <= tol;
  if (!ok) fails++;
  console.log((ok ? 'ok   ' : 'FAIL ') + name + ': ' + (typeof value === 'number' ? value.toFixed(3) : value) + ' vs ' + target + ' ±' + tol + (note ? '  (' + note + ')' : ''));
}
function assert(name, cond, note) { n++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + name + (note ? '  (' + note + ')' : '')); }
var rnd = M.mulberry32(20231045);
function gunsOf(piX, piY, piZ, bX, bY, bZ) { return [{ hit: piX, beta: bX }, { hit: piY, beta: bY }, { hit: piZ, beta: bZ }]; }

console.log('== A. Lemma 1 and eq. (3): counterfactual exit probabilities and the best response, random profiles ==');
var bad = 0;
for (var r = 0; r < 2000; r++) {
  var g = gunsOf(rnd(), rnd(), rnd(), rnd() * 0.5, rnd() * 0.5, rnd());
  var t = [Math.floor(rnd() * 2) ? 2 : 1, Math.floor(rnd() * 2) ? 2 : 0, Math.floor(rnd() * 2) ? 1 : 0];
  for (var i = 0; i < 3; i++) {
    var br = M.bestResponse(g, t, i);
    for (var j = 0; j < 3; j++) if (j !== i) {
      // p_j^{-i} = 1 - (1 - beta_j) * prod over k != i targeting j of (1 - pi_k)
      var p = 1 - g[j].beta, k;
      for (k = 0; k < 3; k++) if (k !== i && k !== j && t[k] === j) p *= (1 - g[k].hit);
      if (Math.abs(br.exits[j] - (1 - p)) > 1e-12) bad++;
    }
    var o = [0, 1, 2].filter(function (x) { return x !== i; });
    var want = br.exits[o[0]] <= br.exits[o[1]] ? o[0] : o[1];
    if (br.exits[want] !== br.exits[br.target]) bad++;
  }
}
assert('eq. (3) counterfactual exits and Lemma 1 target on 2000 random profiles', bad === 0, bad + ' mismatches');


function setEq(list) { return list.map(function (t) { return t.join(''); }).sort().join(','); }
var CASE = { 1: [1, 2, 0], 2: [2, 0, 1], 3: [1, 0, 0], 4: [1, 0, 1] };   // X->Y,Y->Z,Z->X; X->Z,Y->X,Z->Y; X->Y,Y->X,Z->X; X->Y,Y->X,Z->Y

console.log('== B. Table 1: the equilibria of the truel are exactly the cases whose best-response conditions hold (beta_X <= beta_Y <= beta_Z) ==');
// Note: the conditions are re-derived from Lemma 1, not copied. Case 2's BR_X as typeset in the paper reads (beta_Y - beta_Z)/(1 - beta_Z) <= pi_Z, which is always true and would contradict Proposition 1;
// Lemma 1 gives (beta_Z - beta_Y)/(1 - beta_Y) <= pi_Z, which is what Proposition 1 needs. Every other entry of the table agrees with the derivation.
bad = 0; var cases = 0;
for (r = 0; r < 4000; r++) {
  var bX = rnd() * 0.6, bY = bX + rnd() * (0.7 - bX), bZ = bY + rnd() * (0.95 - bY);
  piX = rnd(); piY = rnd(); piZ = rnd();
  var gT = gunsOf(piX, piY, piZ, bX, bY, bZ), eps = 1e-9;
  var f1 = (bY - bZ) / (1 - bZ) <= piY + eps && (bZ - bX) / (1 - bX) <= piZ + eps && (bX - bY) / (1 - bY) <= piX + eps;
  var f2 = (bZ - bY) / (1 - bY) <= piZ + eps && (bX - bZ) / (1 - bZ) <= piX + eps && (bY - bX) / (1 - bX) <= piY + eps;
  var f3 = bY <= bZ && (bZ - bX) / (1 - bX) >= piZ - eps && (bY - bX) / (1 - bX) + (1 - bY) * piX / (1 - bX) >= piY - eps;
  var f4 = (bZ - bY) / (1 - bY) >= piZ - eps && bX <= bZ && (bY - bX) / (1 - bX) + (1 - bY) * piX / (1 - bX) <= piY + eps;
  // skip the knife-edge draws where a condition holds only within rounding
  var edge = [(bZ - bX) / (1 - bX) - piZ, (bZ - bY) / (1 - bY) - piZ, (bY - bX) / (1 - bX) - piY, (bY - bX) / (1 - bX) + (1 - bY) * piX / (1 - bX) - piY].some(function (d) { return Math.abs(d) < 1e-6; });
  if (edge) continue;
  cases++;
  var want = []; if (f1) want.push(CASE[1]); if (f2) want.push(CASE[2]); if (f3) want.push(CASE[3]); if (f4) want.push(CASE[4]);
  if (setEq(M.equilibria(gT)) !== setEq(want)) { bad++; if (bad < 4) console.log('  mismatch', JSON.stringify(gT), setEq(M.equilibria(gT)), setEq(want)); }
}
assert('the equilibria the mechanism finds equal the cases of Table 1 whose conditions hold, on ' + cases + ' random truels', bad === 0, bad + ' mismatches');
bad = 0;
for (r = 0; r < 4000; r++) { var gg0 = gunsOf(rnd(), rnd(), rnd(), rnd() * 0.9, rnd() * 0.9, rnd() * 0.9); if (M.equilibria(gg0).length === 0) bad++; }
assert('a pure-strategy equilibrium exists in every one of 4000 random truels (also with the stranger in any seat)', bad === 0, bad + ' without');

console.log('== C. Proposition 1 (beta_X = beta_Y = 0): buffoon iff pi_Z < beta_Z; then the equilibrium is unique and the buffoon shoots the better shot ==');
bad = 0;
for (r = 0; r < 3000; r++) {
  piX = rnd(); piY = rnd(); piZ = rnd(); bZ = rnd();
  if (Math.abs(piZ - bZ) < 1e-6 || Math.abs(piX - piY) < 1e-6) continue;
  var E = M.equilibria(gunsOf(piX, piY, piZ, 0, 0, bZ));
  if (piZ < bZ) { if (setEq(E) !== setEq([[1, 0, piX > piY ? 0 : 1]])) bad++; }
  else if (setEq(E) !== setEq([CASE[1], CASE[2]])) bad++;
}
assert('Proposition 1 on 3000 random (pi, beta_Z)', bad === 0, bad + ' mismatches');

console.log('== D. Table 2 treatments (pi_X = .5, pi_Y = .3, pi_Z = .6) ==');
var gB = gunsOf(0.5, 0.3, 0.6, 0, 0, 0), gC = gunsOf(0.5, 0.3, 0.6, 0, 0, 0.25), gZX = gunsOf(0.5, 0.3, 0.6, 0, 0, 0.7), gZY = gunsOf(0.5, 0.8, 0.6, 0, 0, 0.7);
assert('Baseline: the two circular equilibria and no others', setEq(M.equilibria(gB)) === setEq([CASE[1], CASE[2]]));
assert('Circular (beta_Z = .25): the same two circular equilibria', setEq(M.equilibria(gC)) === setEq([CASE[1], CASE[2]]));
assert('BuffoonZX (beta_Z = .7): the one equilibrium is X->Y, Y->X, Z->X', setEq(M.equilibria(gZX)) === setEq([[1, 0, 0]]));
assert('BuffoonZY (pi_Y = .8): the one equilibrium is X->Y, Y->X, Z->Y', setEq(M.equilibria(gZY)) === setEq([[1, 0, 1]]));
assert('BuffoonZX: shooting Z is dominated for X and for Y whatever the others do', [[1, 0, 0], [1, 0, 1], [2, 0, 0], [2, 0, 1]].every(function (t) { return M.bestResponse(gZX, t, 0).target === 1; }) && [[1, 0, 0], [1, 0, 1], [1, 2, 0], [1, 2, 1]].every(function (t) { return M.bestResponse(gZX, t, 1).target === 0; }));

console.log('== E. Fig. 5 (pi_X = .55, pi_Y = .45, pi_Z = .35): Z\'s survival jumps at beta_Z = pi_Z ==');
var gF = function (b) { return gunsOf(0.55, 0.45, 0.35, 0, 0, b); };
check('Z survival just below the jump, Case 1 coordination', M.survivalProbs(gF(0.35), [1, 2, 0])[2], 0.36, 0.005, 'text: (1-pi_Y)(1-beta_Z) ~ 0.36');
check('Z survival just above the jump, buffoon equilibrium', M.survivalProbs(gF(0.35), [1, 0, 0])[2], 0.65, 0.005, 'text: 1-beta_Z = 0.65');
assert('at beta_Z = .34 the equilibria are circular, at .36 the buffoon equilibrium alone', setEq(M.equilibria(gF(0.34))) === setEq([CASE[1], CASE[2]]) && setEq(M.equilibria(gF(0.36))) === setEq([[1, 0, 0]]));

console.log('== F. Fig. 6 (pi_X = .6, pi_Z = .4, beta_Z = .5): X and Y swap places where pi_Y passes pi_X ==');
var g5 = gunsOf(0.6, 0.5, 0.4, 0, 0, 0.5), g7 = gunsOf(0.6, 0.7, 0.4, 0, 0, 0.5);
var e5 = M.equilibria(g5), e7 = M.equilibria(g7);
assert('one buffoon equilibrium each', e5.length === 1 && e7.length === 1);
var s5 = M.survivalProbs(g5, e5[0]), s7 = M.survivalProbs(g7, e7[0]);
check('Z survival (flat at 1 - beta_Z)', s5[2], 0.5, 1e-9); check('Z survival at pi_Y = .7', s7[2], 0.5, 1e-9);
check('Y survival at pi_Y = .5 (Z shoots X)', s5[1], 0.4, 1e-9, 'figure: 0.4');
check('Y survival at pi_Y = .7 (Z now shoots Y)', s7[1], 0.24, 1e-9, 'figure: 0.24');
check('X survival at pi_Y = .5', s5[0], 0.5 * 0.6, 1e-9); check('X survival at pi_Y = .7', s7[0], 0.3, 1e-9);

console.log('== G. Corollary 2: in a buffoon equilibrium Z has the highest survival iff beta_Z < min{pi_X, pi_Y + (1-pi_Y) pi_Z} ==');
bad = 0; cnt = 0;
for (r = 0; r < 4000; r++) {
  piY = rnd(); piX = piY + rnd() * (1 - piY); piZ = rnd(); bZ = rnd();
  if (!(piZ < bZ - 1e-6) || piX - piY < 1e-6) continue;
  var gE = gunsOf(piX, piY, piZ, 0, 0, bZ), eq1 = M.equilibria(gE);
  if (eq1.length !== 1) { bad++; continue; }
  cnt++;
  var sv = M.survivalProbs(gE, eq1[0]), cond = bZ < Math.min(piX, piY + (1 - piY) * piZ);
  if ((sv[2] > sv[0] && sv[2] > sv[1]) !== cond && Math.abs(bZ - Math.min(piX, piY + (1 - piY) * piZ)) > 1e-6) bad++;
}
assert('favourite iff the corollary\'s condition, over ' + cnt + ' random buffoon equilibria', bad === 0, bad + ' mismatches');

console.log('== H. Condition (4): if nobody shoots Z in an equilibrium, pi_Z < max{(beta_Z - beta_X)/(1 - beta_X), (beta_Z - beta_Y)/(1 - beta_Y)} ==');
bad = 0; cnt = 0;
for (r = 0; r < 6000; r++) {
  bX = rnd() * 0.6; bY = bX + rnd() * (0.7 - bX); bZ = bY + rnd() * (0.95 - bY); piX = rnd(); piY = rnd(); piZ = rnd();
  var lim = Math.max((bZ - bX) / (1 - bX), (bZ - bY) / (1 - bY));
  M.equilibria(gunsOf(piX, piY, piZ, bX, bY, bZ)).forEach(function (t) { if (t[0] !== 2 && t[1] !== 2) { cnt++; if (!(piZ < lim + 1e-9)) bad++; } });
}
assert('condition (4) holds in each of ' + cnt + ' equilibria where Z is left alone', bad === 0, bad + ' violations');

console.log('== I. The game\'s selection rule on every town, every morning (0..5 glasses added to each man) and aim ==');
bad = 0; var cellsN = 0, several = 0, deviationN = 0;
C.TOWNS.forEach(function (tw) {
  for (var a0 = 0; a0 <= C.ORDERS; a0++) for (var a1 = 0; a1 <= C.ORDERS; a1++) for (var a2 = 0; a2 <= C.ORDERS; a2++) for (var aim = 0; aim < 2; aim++) {
    cellsN++;
    var ar = M.arrangement(tw, [a0, a1, a2], aim), g9 = ar.guns, all = M.equilibria(g9), fit = all.filter(function (t) { return t[2] === aim; });
    if (all.length === 0) { bad++; continue; }
    if (fit.length) { if (setEq(ar.options.map(function (o) { return o.eq; })) !== setEq(fit)) bad++; if (ar.deviation) bad++; }
    else { deviationN++; if (setEq(ar.options.map(function (o) { return o.eq; })) !== setEq(all) || !ar.deviation) bad++; }
    if (ar.n > 1) several++;
    ar.options.forEach(function (o) {
      if (!M.isEquilibrium(g9, o.eq)) bad++;
      if (o.targets[2] !== aim || o.targets[0] !== o.eq[0] || o.targets[1] !== o.eq[1]) bad++;
      for (var i = 0; i < 2; i++) { var rk = o.prosReckoning[i]; if (rk.exits[o.eq[i]] > rk.exits[rk.target] + 1e-12) bad++; }
    });
    var mg = ar.options.reduce(function (a, o) { return a + o.expectedGold / ar.n; }, 0);
    if (Math.abs(mg - ar.expectedGold) > 1e-9) bad++;
  }
});
assert('every option is an equilibrium the stranger\'s aim fits (or any equilibrium if none fits); the pros\' printed reckoning picks their target; expected gold is the mean over options (' + cellsN + ' cells, ' + several + ' with the dice, ' + deviationN + ' off the equilibrium path)', bad === 0, bad + ' problems');
assert('in Rattlesnake Ridge the pros leave Doc alone and the stranger is shown the favourite (Corollary 2)', (function () { var a = M.arrangement(TW('Rattlesnake Ridge'), [0, 0, 0], 0), o = a.options[0]; return o.targets[0] !== 1 && o.targets[2] !== 1 && o.survival[1] > o.survival[0] && o.survival[1] > o.survival[2]; })());

console.log('== J. The dice: frequencies over 3000 seeds against the probabilities ==');
function sim(name, add, aim, N) {
  var tw = TW(name), ti = C.TOWNS.indexOf(tw), stand = [0, 0, 0], gold = 0, picks = {};
  for (var s = 1; s <= N; s++) {
    var res = M.resolve(tw, add, aim, M.townRng(s, ti));
    for (var i = 0; i < 3; i++) if (res.standing[i]) stand[i]++;
    gold += res.yourGold; picks[res.pick] = (picks[res.pick] || 0) + 1;
  }
  return { stand: stand.map(function (x) { return x / N; }), gold: gold / N, picks: picks };
}
var s1 = sim('Dry Gulch', [0, 0, 3], 0, 3000), e1 = M.arrangement(TW('Dry Gulch'), [0, 0, 3], 0);
check('Dry Gulch, you drink 3 more: you stand', s1.stand[2], e1.survival[2], 0.03); check('Hank stands', s1.stand[0], e1.survival[0], 0.03);
check('your gold on average', s1.gold, e1.expectedGold, 12);
var s2 = sim('Rattlesnake Ridge', [0, 0, 4], 0, 3000), e2 = M.arrangement(TW('Rattlesnake Ridge'), [0, 0, 4], 0);
assert('Rattlesnake Ridge, you drink 4 more, shoot Hank: the dice settle two ways', e2.n === 2, 'n = ' + e2.n);
check('  the dice choose the first way about half the time', (s2.picks[0] || 0) / 3000, 0.5, 0.03);
check('  you stand (mean over both ways)', s2.stand[2], e2.survival[2], 0.03); check('  Doc stands', s2.stand[1], e2.survival[1], 0.03); check('  your gold on average', s2.gold, e2.expectedGold, 12);
var s4 = sim('Bottle Hill', [0, 0, 4], 0, 3000), e4 = M.arrangement(TW('Bottle Hill'), [0, 0, 4], 0);
check('Bottle Hill, you drink 4 more: you stand', s4.stand[2], e4.survival[2], 0.03); check('Bottle Hill: Jesse stands', s4.stand[0], e4.survival[0], 0.03);
assert('a seed replays the same showdown', JSON.stringify(M.resolve(TW('Rattlesnake Ridge'), [0, 1, 3], 0, M.townRng(77, 1))) === JSON.stringify(M.resolve(TW('Rattlesnake Ridge'), [0, 1, 3], 0, M.townRng(77, 1))));

console.log('== K. The saloon: glasses, refusals, orders ==');
assert('every town\'s glass counts give beta in tenths, as the posters show', C.TOWNS.every(function (tw) { return M.baseGlasses(tw).every(function (g) { return Number.isInteger(g) && g >= 0 && Math.abs(M.betaOf(g) - g / 10) < 1e-9; }); }));
assert('no man is ever certain to keel over', M.betaOf(30) === C.MAX_BETA && M.betaOf(10) === C.MAX_BETA);
assert('with nothing added, the guns are the posters\' guns', C.TOWNS.every(function (tw) { var g = M.guns(tw, [0, 0, 0]), b = M.baseGlasses(tw); return [0, 1, 2].every(function (i) { return Math.abs(g[i].beta - b[i] / 10) < 1e-9; }); }));
assert('the chance a pro takes a glass rises with what he has had, never reaches 1, and Doc at six glasses nearly always drinks', M.acceptChance(0) < M.acceptChance(1) && M.acceptChance(1) < M.acceptChance(6) && M.acceptChance(20) < 1 && M.acceptChance(6) >= 0.9);
var rr = M.mulberry32(5), houseAll = true, youAlways = true, orders = 3000, tookHank = 0, tookDoc = 0, offered = 0;
for (var o = 0; o < orders; o++) {
  var ph = M.pour([1, 6, 1], [0, 1, 2], rr); if (!ph.house || !ph.took.every(function (x) { return x.took; })) houseAll = false;
  var p1 = M.pour([1, 6, 1], [0, 1, 2].slice(0, 2), rr); tookHank += p1.took[0].took ? 1 : 0; tookDoc += p1.took[1].took ? 1 : 0;
  var p2 = M.pour([1, 6, 1], [2], rr); if (!p2.took[0].took) youAlways = false;
}
assert('a round for the house is taken by all three, every time; a glass for yourself is always drunk', houseAll && youAlways);
check('Hank (1 glass in him) takes a glass for himself about half the time', tookHank / orders, M.acceptChance(1), 0.03);
check('Doc (6 glasses in him) takes it about 95% of the time', tookDoc / orders, M.acceptChance(6), 0.02);
assert('a pour is replayable from its seed', JSON.stringify(M.pour([1, 6, 1], [0, 1], M.saloonRng(9, 1))) === JSON.stringify(M.pour([1, 6, 1], [0, 1], M.saloonRng(9, 1))));
assert('landscape covers (ORDERS+1)^3 evenings; the sober evening is the first; evening() finds the same row', C.TOWNS.every(function (tw) { var L = M.landscape(tw); return L.rows.length === Math.pow(C.ORDERS + 1, 3) && L.sober.drinks === 0 && M.evening(tw, [2, 4, 1]) === L.rows[(2 * 6 + 4) * 6 + 1]; }));
assert('the best morning is the maximum over every morning the stranger can buy (only his own glasses in a dry town) and every aim, checked against arrangement()', C.TOWNS.every(function (tw) {
  var L = M.landscape(tw), m = -1; L.rows.forEach(function (r) { if (tw.dry && (r.add[0] || r.add[1])) return; [0, 1].forEach(function (aim) { m = Math.max(m, M.arrangement(tw, r.add, aim).expectedGold); }); });
  return Math.abs(m - L.best.gold) < 1e-9;
}));
check('Dry Gulch sober, best aim (the old game\'s sober figure)', M.landscape(TW('Dry Gulch')).sober.gold, 139, 1);
check('Dry Gulch, drink 4 yourself and nothing else', M.evening(TW('Dry Gulch'), [0, 0, 4]).gold, 233, 1);
assert('a round for the house never pays: adding one glass to all three does not beat the same evening without it, in any town, from sober', C.TOWNS.every(function (tw) { return M.evening(tw, [1, 1, 1]).gold <= M.landscape(tw).sober.gold + 1e-9; }));
assert('the best evening differs across towns, and in at least two towns it involves getting a pro drunk', (function () { var s = {}, pros = 0; C.TOWNS.forEach(function (tw) { var b = M.landscape(tw).best; s[b.add.join()] = 1; if (b.add[0] + b.add[1] > 0) pros++; }); return Object.keys(s).length >= 3 && pros >= 2; })());
assert('a pro who has been drinking is the favourite in Rattlesnake Ridge and Fort Grace when nothing is added', ['Rattlesnake Ridge', 'Fort Grace'].every(function (nm) { var tw = TW(nm), a = M.arrangement(tw, [0, 0, 0], M.landscape(tw).sober.aim); return a.survival[1] > a.survival[0] && a.survival[1] > a.survival[2]; }));

console.log('== M. The pool: every town shows what it is there to show ==');
function kindOK(tw) {
  var L = M.landscape(tw), b = L.best, ab = M.arrangement(tw, b.add, b.aim), s = ab.survival;
  var so = M.arrangement(tw, [0, 0, 0], L.sober.aim), s0 = so.survival;
  var selfBest = 0; for (var k = 0; k <= C.ORDERS; k++) selfBest = Math.max(selfBest, M.evening(tw, [0, 0, k]).gold);
  if (tw.kind === 'paper') return tw.dry && b.add[0] === 0 && b.add[1] === 0 && b.add[2] > 0 && b.alone && s[2] > s[0] && s[2] > s[1] && b.gold > L.sober.gold * 1.4;
  if (tw.kind === 'probuffoon') { var drunk = tw.pros[1]; return drunk.glasses / 10 > drunk.hit && so.options.every(function (o) { return o.targets.indexOf(1) < 0; }) && s0[1] > s0[0] && s0[1] > s0[2]; }
  if (tw.kind === 'poorshots' || tw.kind === 'steady') return b.add[2] === 0 && selfBest <= L.sober.gold + 1e-9;
  if (tw.kind === 'drinkers') return b.add[2] > 0 && b.alone && s[2] > s[0] && s[2] > s[1] && b.add[0] + b.add[1] > 0 && b.gold > selfBest + 5;
  return false;
}
C.TOWNS.forEach(function (tw) { assert(tw.name + ' (' + tw.kind + ') shows its lesson', kindOK(tw)); });
assert('in a dry town the pros never drink, not even a round for the house; the stranger still drinks his own', (function () {
  var r = M.mulberry32(3); for (var i = 0; i < 500; i++) { var p = M.pour([1, 1, 1], [0, 1, 2], r, true); if (p.took[0].took || p.took[1].took || !p.took[2].took) return false; } return true; })());
assert('in a dry town the best morning adds nothing to the pros', C.TOWNS.filter(function (t) { return t.dry; }).every(function (t) { var b = M.landscape(t).best; return b.add[0] === 0 && b.add[1] === 0; }));
var drawOK = true, seen = {}, firstPaper = true, hasBuff = true, distinct = true;
for (var sd = 1; sd <= 3000; sd++) {
  var d = M.drawTowns(sd);
  if (d.length !== C.DRAW) drawOK = false;
  if (d[0].kind !== 'paper') firstPaper = false;
  if (!d.some(function (t) { return t.kind === 'probuffoon'; })) hasBuff = false;
  if (new Set(d.map(function (t) { return t.name; })).size !== d.length) distinct = false;
  d.forEach(function (t) { seen[t.name] = 1; });
}
assert('every draw has five different towns, a paper\'s-case town first and a pro-buffoon town among them, and every town of the pool turns up', drawOK && firstPaper && hasBuff && distinct && Object.keys(seen).length === C.TOWNS.length);
assert('a seed always draws the same towns', JSON.stringify(M.drawTowns(4242).map(function (t) { return t.name; })) === JSON.stringify(M.drawTowns(4242).map(function (t) { return t.name; })));

console.log('== L. The ledger ==');
var L = M.ledger(C.TOWNS.map(function (tw) { var b = M.landscape(tw).best; return { add: b.add, aim: b.aim }; }));
check('best play is worth the sum of the town maxima', L.worth, L.best, 1e-6);
var L0 = M.ledger(C.TOWNS.map(function (tw) { var s = M.landscape(tw).sober; return { add: [0, 0, 0], aim: s.aim }; }));
assert('staying out of the drinking (best aim) is worth less than the best evenings, by a clear margin', L0.worth < L.best - 100, L0.worth.toFixed(0) + ' vs ' + L.best.toFixed(0));

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? ' — ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
