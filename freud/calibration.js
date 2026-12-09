// Calibration check for Freud's Waterworks: the mechanism against the paper's qualitative claims (memo §17), and the shape of its draws.
// The paper has no numbers; each check names the claim and its place in the Brill translation (Gutenberg #14969).
var M = require('./mechanism.js'), C = M.CONFIG;
var fails = 0, n = 0;
function check(name, ok, detail) { n++; if (!ok) fails++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  [' + detail + ']' : '')); }
function v(flows, river, mills, fading) { return { name: 't', flows: flows, river: river, mills: mills || 0, fading: fading || [] }; }

// 1. Conservation: dam + pond + pass = flow for every hold (I §4 p.15–16; Summary p.47: repression is not a suspension; the excitation is produced as usual)
var ok = true;
for (var f = 1; f <= 5; f++) for (var h = 0; h <= f; h++) { var s = M.settle(v({ mouth: f }, [1, 1]), { mouth: h }, [])['mouth']; if (s.dam + s.pond + s.pass !== f) ok = false; }
check('1 conservation: dam + pond + pass = flow for flows 1–5 and every hold', ok);

// 2. The dam: one bucket when hold >= 1, none at 0; trait iff dam (II p.24: the dams are built at the cost of the infantile sexuality; Summary p.47: character is built from reaction formations)
ok = true;
for (f = 1; f <= 5; f++) for (h = 0; h <= f; h++) { s = M.settle(v({ eye: f }, [1, 1]), { eye: h }, [])['eye']; if (s.dam !== (h >= 1 ? 1 : 0) || s.trait !== (h >= 1)) ok = false; }
check('2 the dam takes exactly one bucket and gives a trait, only when something is held', ok);

// 3. Pond without mill -> swamp of equal size; with mill -> work of equal size, no swamp, nothing to the river (Summary p.47 Repression / Sublimation: deviation from sexual aims)
ok = true;
for (f = 2; f <= 5; f++) for (h = 1; h <= f; h++) {
  var a = M.settle(v({ grip: f }, [1, 1], 1), { grip: h }, [])['grip'], b = M.settle(v({ grip: f }, [1, 1], 1), { grip: h }, ['grip'])['grip'];
  if (a.swamp !== h - 1 || a.work !== 0 || b.work !== h - 1 || b.swamp !== 0 || b.pass !== f - h || b.arrives !== a.arrives) ok = false;
}
check('3 a pond seeps into a swamp of its size; a milled pond becomes a work of its size and sends nothing extra to the river', ok);
var noDam = M.settle(v({ grip: 3 }, [1, 1], 1), { grip: 0 }, ['grip'])['grip'];
check('3b a mill with no dam under it does nothing', noDam.work === 0 && noDam.milled === false);

// 4. Capture iff some spring arrives wider than the river; equality does not capture; widest takes it; a taken river sends nothing to the sea (III p.37 primacy; Summary p.47)
var val = v({ mouth: 3, eye: 2 }, [1, 3]);
var st = M.settle(val, {}, []);
var g1 = M.growUp(val, st, 3), g2 = M.growUp(val, st, 2), g3 = M.growUp(val, st, 1);
check('4 no capture when the river is as wide as the widest spring (3 vs 3); river to sea = sum', g1.captured === null && g1.toSea === 3 + 3 + 2);
check('4b the widest spring takes the river when wider (3 > 2), eye (2 = 2) does not', g2.captured === 'mouth' && g2.toSea === 0);
check('4c against a river of 1, both are wider and the widest takes it', g3.captured === 'mouth');
var tie = M.growUp(v({ eye: 3, mouth: 3 }, [1, 1]), M.settle(v({ eye: 3, mouth: 3 }, [1, 1]), {}, []), 2);
check('4d ties go to the first listed spring (mouth before eye in ORDER)', tie.captured === 'mouth');

// 5. Fading: arrives = ceil(pass/2); the pond does not fade (Summary p.48–49 temporal factors: harsh masters do not rule long)
ok = true;
for (f = 1; f <= 5; f++) for (h = 0; h <= f; h++) { s = M.settle(v({ swing: f }, [1, 1], 0, ['swing']), { swing: h }, [])['swing']; if (s.arrives !== Math.ceil((f - h) / 2) || s.pond !== Math.max(0, h - 1)) ok = false; }
check('5 a fading spring arrives at half of what runs on, rounded up; what it held still sits in the pond', ok);

// 6. The negative of the perversion: a spring wider than the river: hold 0 takes the river, full hold swamps; pass(open) = pond(wall) + dam (I §4 p.16: "the neurosis is the negative of the perversion")
ok = true;
for (f = 2; f <= 5; f++) { var R = f - 1; var vv = v({ eye: f }, [R, R]); var o = M.settle(vv, { eye: 0 }, []), w = M.settle(vv, { eye: f }, []);
  if (M.growUp(vv, o, R).captured !== 'eye' || M.growUp(vv, w, R).captured !== null || w['eye'].swamp !== f - 1 || o['eye'].pass !== w['eye'].pond + w['eye'].dam) ok = false; }
check('6 the same spring: let run it takes the river, walled it swamps; what it would have carried equals what the wall holds', ok);

// 7. The river draw: deterministic by seed; uniform on [lo, hi] within tolerance over 3000 seeds, per fixed valley
ok = true; var detail = [];
C.VALLEYS.forEach(function (val, i) {
  var counts = {}, N = 3000;
  for (var seed = 1; seed <= N; seed++) { var r = M.riverDraw(val, seed, i); counts[r] = (counts[r] || 0) + 1; if (M.riverDraw(val, seed, i) !== r) ok = false; }
  var k = val.river[1] - val.river[0] + 1;
  for (var r2 = val.river[0]; r2 <= val.river[1]; r2++) { var share = (counts[r2] || 0) / N; detail.push(val.name + ':' + r2 + '=' + share.toFixed(3)); if (Math.abs(share - 1 / k) > 0.03) ok = false; }
  Object.keys(counts).forEach(function (key) { if (+key < val.river[0] || +key > val.river[1]) ok = false; });
});
check('7 the river draw is replayable from the seed and uniform over the shown range (within 3 points, 3000 seeds)', ok, detail.join(' '));

// 8. The fixed valleys do what the memo says (memo §11)
var L = C.VALLEYS[0], Ls = M.settle(L, { mouth: 1 }, []);
check('8a Lotte: hold 1 on the Mouth is clean for every river', M.growUp(L, Ls, 2).captured === null && M.growUp(L, Ls, 3).captured === null && Ls.mouth.swamp === 0);
check('8b Lotte: the wall swamps 2; open is taken when the river comes 2 and not when it comes 3', M.settle(L, { mouth: 3 }, []).mouth.swamp === 2 && M.growUp(L, M.settle(L, {}, []), 2).captured === 'mouth' && M.growUp(L, M.settle(L, {}, []), 3).captured === null);
var B = M.bestSettlement(C.VALLEYS[1]);
check('8c Berti: clean with the mill on the Eye (hold 2) and the Grip held 1', B.captureRate === 0 && B.swamp === 0 && B.mills[0] === 'eye' && B.holds.eye === 2 && B.holds.grip === 1);
var Rb = M.bestSettlement(C.VALLEYS[2]);
check('8d Resi: no clean settlement; the best never-taken settlement swamps 1', Rb.captureRate === 0 && Rb.swamp === 1);
var Mb = M.bestSettlement(C.VALLEYS[3]);
check('8e Mitzi: clean with the fading Grip left open and the Swing held 1', Mb.captureRate === 0 && Mb.swamp === 0 && Mb.holds.grip === 0 && Mb.holds.swing === 1);
var Pb = M.bestSettlement(C.VALLEYS[4]);
check('8f Poldi: no clean settlement; the best never-taken settlement swamps 2', Pb.captureRate === 0 && Pb.swamp === 2);
ok = true; var stats = { springs: {}, mills: {}, fading: 0, decision: 0 };
for (var seed = 1; seed <= 500; seed++) {
  var rv = M.randomValley(seed), ids = M.springsOf(rv);
  stats.springs[ids.length] = (stats.springs[ids.length] || 0) + 1; stats.mills[rv.mills] = (stats.mills[rv.mills] || 0) + 1; if (rv.fading.length) stats.fading++;
  if (ids.length < 2 || ids.length > 4 || rv.mills < 0 || rv.mills > 2 || rv.river[0] < 1 || rv.river[1] <= rv.river[0]) ok = false;
  ids.forEach(function (id) { if (rv.flows[id] < 1 || rv.flows[id] > 5) ok = false; });
  var dec = ids.some(function (id) { return rv.flows[id] > rv.river[0]; }); if (dec) stats.decision++; else ok = false;
  if (M.randomValley(seed).flows[ids[0]] !== rv.flows[ids[0]]) ok = false;
}
check('8g random valleys (500 seeds): 2–4 springs, flows 1–5, valid range, 0–2 mills, replayable, always one spring that cannot safely be left open', ok, JSON.stringify(stats));

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
