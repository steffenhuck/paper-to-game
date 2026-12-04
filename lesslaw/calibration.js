// Calibration check: mechanism.js against the paper (Bohnet, Frey & Huck 2001, APSR 95:131–144).
// node calibration.js  → prints each check and exits non-zero if any fails.
var M = require('./mechanism.js');
var C = M.CONFIG;
var fails = 0, n = 0;
function check(name, ok, detail) { n++; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (detail ? '  [' + detail + ']' : '')); }
function near(x, y, tol) { return Math.abs(x - y) <= tol; }

console.log('Seed on Credit — calibration against the paper\n');

// 1. thresholds, eqs. 2 and 3, and Proposition 1 at the experiment's p
check('eq. 2: runner breaches if p < b/(b+c) = .769', near(M.breachThreshold(), 0.769, 0.001), M.breachThreshold().toFixed(4));
check('eq. 3: trusting an M pays if p > a/(1+a) = .231', near(M.trustThreshold(), 0.231, 0.001), M.trustThreshold().toFixed(4));
check('Prop. 1: at p = .9 runners pay', !M.runnerRuns('full'));
check('Prop. 1: at p = .5 runners run', M.runnerRuns('half'));
check('Prop. 1: at p = .1 runners run', M.runnerRuns('shut'));
check('regimes carry the experiment\'s p = .9, .5, .1 (p.137)', C.regimes.full.p === 0.9 && C.regimes.half.p === 0.5 && C.regimes.shut.p === 0.1);

// 2. payoffs: Figure 1 × coin, and Appendix C's cents less the 50-cent outside option, /10
var k = C.coin;
var paid = M.payoffs('paid'), caught = M.payoffs('caught'), ran = M.payoffs('ran'), none = M.payoffs('none');
check('Figure 1 (T,P): (1, 1) × coin', paid.merchant === 1 * k && paid.farm === 1 * k, paid.merchant + ',' + paid.farm);
check('Figure 1 (T,P̄,L): (1, 1−c) × coin', paid.merchant === 1 * k && near(caught.farm, (1 - C.c) * k, 1e-9), caught.merchant + ',' + caught.farm);
check('Figure 1 (T,P̄,L̄): (−a, 1+b) × coin', near(ran.merchant, -C.a * k, 1e-9) && near(ran.farm, (1 + C.b) * k, 1e-9), ran.merchant + ',' + ran.farm);
check('Figure 1 (T̄): (0, 0)', none.merchant === 0 && none.farm === 0);
// Appendix C cents: outside 50/50; TP 150/150; caught 150/120; not caught 20/250
check('Appendix C: TP 150/150 → (+100, +100)/10', paid.merchant === (150 - 50) / 10 && paid.farm === (150 - 50) / 10);
check('Appendix C: caught 150/120 → (+100, +70)/10', caught.merchant === (150 - 50) / 10 && near(caught.farm, (120 - 50) / 10, 1e-9));
check('Appendix C: not caught 20/250 → (−30, +200)/10', near(ran.merchant, (20 - 50) / 10, 1e-9) && near(ran.farm, (250 - 50) / 10, 1e-9));
check('experiment\'s a = .3, b = 1, c = .3 (p.137)', C.a === 0.3 && C.b === 1 && C.c === 0.3);

// 3. expected earnings per contract, by the mechanism's payoffs and the court's p
function expRunner(regime) { var p = C.regimes[regime].p; return M.runnerRuns(regime) ? { m: p * caught.merchant + (1 - p) * ran.merchant, f: p * caught.farm + (1 - p) * ran.farm } : { m: paid.merchant, f: paid.farm }; }
var eh = expRunner('half'), es = expRunner('shut'), ef = expRunner('full');
check('half court: a lent runner expects 13.5 (p(1−c)+(1−p)(1+b) = 1.35, p.135) vs keeper 10', near(eh.f, 13.5, 1e-9) && paid.farm === 10, eh.f.toFixed(2));
check('half court: lending to a runner expects +3.5 for the merchant (p − a(1−p) > 0)', near(eh.m, 3.5, 1e-9), eh.m.toFixed(2));
check('shut court: lending to a runner expects −1.7 for the merchant (< 0, eq. 3)', near(es.m, -1.7, 1e-9), es.m.toFixed(2));
check('full court: a lent runner pays, expects 10 = keeper (no crowding, Prop. 2)', ef.f === 10 && ef.m === 10);

// 4. Tables 1 and 2: each entry is the row type's payoff as player 1 vs the column type plus as player 2
//    offered a contract by the column type, with the paper's perfect-signal entry rule (enter iff partner is H
//    or p > a/(1+a)). Recomputed from the mechanism's payoffs and thresholds.
function enters(regime, partnerType) { return partnerType === 'K' || C.regimes[regime].p > M.trustThreshold(); }
function asFirst(regime, partner) { if (!enters(regime, partner)) return 0; return partner === 'K' ? paid.merchant : expRunner(regime).m; }
function asSecond(regime, self, partner) { if (!enters(regime, self)) return 0; return self === 'K' ? paid.farm : expRunner(regime).f; }
function entry(regime, row, col) { return (asFirst(regime, col) + asSecond(regime, row, col)) / C.coin; }
check('Table 1 (medium p): M vs M = 1.7', near(entry('half', 'R', 'R'), 1.7, 1e-9), entry('half', 'R', 'R').toFixed(3));
check('Table 1 (medium p): M vs H = 2.35', near(entry('half', 'R', 'K'), 2.35, 1e-9), entry('half', 'R', 'K').toFixed(3));
check('Table 1 (medium p): H vs M = 1.35', near(entry('half', 'K', 'R'), 1.35, 1e-9), entry('half', 'K', 'R').toFixed(3));
check('Table 1 (medium p): H vs H = 2', near(entry('half', 'K', 'K'), 2, 1e-9), entry('half', 'K', 'K').toFixed(3));
check('Table 1: M strictly dominates (ESS M)', entry('half', 'R', 'R') > entry('half', 'K', 'R') && entry('half', 'R', 'K') > entry('half', 'K', 'K'));
check('Table 2 (low p): M vs M = 0', near(entry('shut', 'R', 'R'), 0, 1e-9));
check('Table 2 (low p): M vs H = 1', near(entry('shut', 'R', 'K'), 1, 1e-9));
check('Table 2 (low p): H vs M = 1', near(entry('shut', 'K', 'R'), 1, 1e-9));
check('Table 2 (low p): H vs H = 2', near(entry('shut', 'K', 'K'), 2, 1e-9));
check('Table 2: H strictly dominates (ESS H)', entry('shut', 'K', 'R') > entry('shut', 'R', 'R') && entry('shut', 'K', 'K') > entry('shut', 'R', 'K'));

// 5. crowding direction (Prop. 2), Monte Carlo with the schedule replaced by one court for nine seasons
var savedSchedule = C.schedule.slice(), savedSd = C.refSd;
function meanKeepersEnd(regime, bar, seeds, sd) {
  C.schedule = [regime, regime, regime, regime, regime, regime, regime, regime, regime];
  C.refSd = sd === undefined ? savedSd : sd;
  var s = 0; for (var i = 0; i < seeds; i++) s += M.countKeepers(M.runPolicy(5000 + i, { full: bar, half: bar, shut: bar }).town);
  C.schedule = savedSchedule.slice(); C.refSd = savedSd;
  return s / seeds;
}
var kFull = meanKeepersEnd('full', 0, 300), kHalf = meanKeepersEnd('half', 0, 300), kShut = meanKeepersEnd('shut', 0.5, 300, 0);
check('Prop. 2, high p, lend to all: keepers unchanged at 6 after nine seasons', near(kFull, 6, 1e-9), kFull.toFixed(2));
check('Prop. 2, medium p, lend to all: honesty crowded out (keepers fall well below 6)', kHalf < 2, kHalf.toFixed(2));
check('Prop. 2, low p, perfect screening: honesty crowded in (keepers rise to 12)', kShut > 11.5, kShut.toFixed(2));

// 6. the draw's shape
(function () {
  var g = M.newGame(777), sk = [], sr = [], wrong = 0, tot = 0;
  for (var t = 0; t < 2000; t++) { var sp = M.drawSpring(g); sp.farms.forEach(function (f) { (f.type === 'K' ? sk : sr).push(f.ref); tot++; if ((f.type === 'K') !== (f.ref >= 0.5)) wrong++; }); }
  function mean(a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }
  function sd(a) { var m = mean(a); return Math.sqrt(a.reduce(function (x, y) { return x + (y - m) * (y - m); }, 0) / a.length); }
  check('references: keepers mean .68 ± .01', near(mean(sk), C.refKeeper, 0.01), mean(sk).toFixed(3));
  check('references: runners mean .32 ± .01', near(mean(sr), C.refRunner, 0.01), mean(sr).toFixed(3));
  check('references: sd about .16 (clamped, ±.01)', near(sd(sk), C.refSd, 0.01) && near(sd(sr), C.refSd, 0.01), sd(sk).toFixed(3) + ', ' + sd(sr).toFixed(3));
  check('about one farm in eight on the wrong side of the middle (10–16%)', wrong / tot > 0.10 && wrong / tot < 0.16, (100 * wrong / tot).toFixed(1) + '%');
  ['full', 'half', 'shut'].forEach(function (reg) {
    if (!M.runnerRuns(reg)) return;
    var g2 = M.newGame(99); C.schedule = [reg]; g2.spring = M.drawSpring(g2);
    var c = 0, N = 5000;
    for (var i = 0; i < N; i++) { g2.spring = { regime: reg, farms: [{ type: 'R', ref: 1 }] }; var h = M.harvest(g2, 0); if (h.results[0].outcome === 'caught') c++; }
    C.schedule = savedSchedule.slice();
    check('court catches at p = ' + C.regimes[reg].p + ' (± .02) over 5000 draws', near(c / N, C.regimes[reg].p, 0.02), (c / N).toFixed(3));
  });
})();

// 7. replay
(function () {
  var a = M.runPolicy(42, { full: 0, half: 0.5, shut: 0.4 }), b = M.runPolicy(42, { full: 0, half: 0.5, shut: 0.4 }), c = M.runPolicy(43, { full: 0, half: 0.5, shut: 0.4 });
  check('same seed, same bars: same history', JSON.stringify(a.history) === JSON.stringify(b.history));
  check('different seed: different history', JSON.stringify(a.history) !== JSON.stringify(c.history));
  check('nine seasons, full then half ×3 then shut ×5', M.seasons() === 9 && C.schedule.join() === 'full,half,half,half,shut,shut,shut,shut,shut');
})();

// 8. extended sense checks (the game's world, not the paper's numbers)
(function () {
  var S = 300, perf = new Array(9).fill(0), keep = new Array(9).fill(0);
  for (var i = 0; i < S; i++) {
    var g = M.runPolicy(2000 + i, { full: 0, half: 0, shut: 0.5 });
    g.history.forEach(function (r, j) { perf[j] += r.lent ? r.repaid / r.lent : 0; });
    var g2 = M.runPolicy(2000 + i, { full: 0, half: 0, shut: 0 });
    g2.history.forEach(function (r, j) { keep[j] += r.keepersAfter; });
  }
  var up = true; for (var j = 5; j < 9; j++) if (perf[j] <= perf[j - 1]) up = false;
  check('physics merchant: mean repaid share rises every shut-court season (paper Table 5: .41 → .77)', up, perf.slice(4).map(function (x) { return (x / S).toFixed(2); }).join(' '));
  var down = true; for (var j = 1; j < 4; j++) if (keep[j] >= keep[j - 1]) down = false;
  check('lazy merchant: mean keepers fall every half-court season', down, keep.slice(0, 4).map(function (x) { return (x / S).toFixed(2); }).join(' '));
  var best = M.bestPolicy(100, 0.1);
  check('yardstick: best fixed bars lend to all under the full court and screen under the others', best.bars.full === 0 && best.bars.half > 0 && best.bars.shut > 0, JSON.stringify(best.bars) + ' → ' + best.mean.toFixed(0));
})();

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
