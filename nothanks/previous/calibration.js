// Calibration check: runs mechanism.js headless against the paper's reported numbers and the shape of the draw. node calibration.js → exit 1 if any check fails.
var M = require('./mechanism.js'); var C = M.CONFIG;
var fails = 0, lines = [];
function check(name, ok, detail) { lines.push((ok ? 'ok   ' : 'FAIL ') + name + (detail ? ' — ' + detail : '')); if (!ok) fails++; }
function within(x, target, tol) { return x >= target * (1 - tol) && x <= target * (1 + tol); }
var SEEDS = 600;
function firstSeason(s1, box) {
  var giv = 0, gift = 0, tick = 0, lie = 0, gifts = [];
  for (var s = 0; s < SEEDS; s++) { var g = M.newGame(5000 + s); var r = M.playSeason(g, s1, box); giv += r.nGivers; gift += r.gifts; tick += r.nTick; lie += r.nLie; r.people.forEach(function (p) { if (p.gift) gifts.push(p.gift); }); }
  gifts.sort(function (a, b) { return a - b; });
  var n = SEEDS * C.N;
  return { resp: giv / n, per: gift / n, avg: giv ? gift / giv : 0, med: gifts.length ? gifts[gifts.length >> 1] : 0, tick: tick / n, lie: tick ? lie / tick : 0, jar: gift / SEEDS };
}
lines.push('The No-Thanks Box — calibration of mechanism.js against Adena & Huck (2018), WZB SP II 2016-306r2. ' + SEEDS + ' villages of ' + C.N + ' regulars per cell.');
lines.push('');
lines.push('1. The paper\'s three treatments (Table A1, non-frequent buyers): T1 grid 10/20/50/100 no box; T2 grid 20/50/100/200 no box; T3 grid 20/50/100/200 with the box forced.');
var t1 = firstSeason(C.SIGN_T1, false), t2 = firstSeason(C.SIGN_T2, false), t3 = firstSeason(C.SIGN_T2, true);
lines.push('   game: response ' + (100 * t1.resp).toFixed(1) + '% / ' + (100 * t2.resp).toFixed(1) + '% / ' + (100 * t3.resp).toFixed(1) + '%; return per head £' + t1.per.toFixed(2) + ' / £' + t2.per.toFixed(2) + ' / £' + t3.per.toFixed(2) + '; average gift £' + t1.avg.toFixed(1) + ' / £' + t2.avg.toFixed(1) + ' / £' + t3.avg.toFixed(1) + '; median ' + t1.med + ' / ' + t2.med + ' / ' + t3.med);
lines.push('   paper: response 0.8% / 0.3% / 1.3%; return 21c / 9c / 57c; average gift 25 / 27 / 45; median 20 / 20 / 20. The game\'s village is about thirty times keener (ours, so that a season of 24 regulars shows the pattern); the ratios are what is checked.');
check('response T1/T2 within 25% of 2.7 (0.8%/0.3%)', within(t1.resp / t2.resp, 2.7, 0.25), (t1.resp / t2.resp).toFixed(2));
check('response T3/T2 within 25% of 4.3 (1.3%/0.3%)', within(t3.resp / t2.resp, 4.3, 0.25), (t3.resp / t2.resp).toFixed(2));
check('return T1/T2 above 1.5 (paper 2.3: the lower grid earns more per head)', t1.per / t2.per > 1.5, (t1.per / t2.per).toFixed(2));
check('return T3/T2 above 3 (paper 6.3: the box multiplies the return)', t3.per / t2.per > 3, (t3.per / t2.per).toFixed(2));
check('median gift 20 in all three (Table A1)', t1.med === 20 && t2.med === 20 && t3.med === 20, t1.med + '/' + t2.med + '/' + t3.med);
check('average gift T1/T2 between 0.5 and 1.1 (paper 0.92: the gift barely moves when the grid doubles)', t1.avg / t2.avg > 0.5 && t1.avg / t2.avg < 1.1, (t1.avg / t2.avg).toFixed(2) + ' — known deviation: the game\'s lower sign draws smaller gifts than the paper\'s did');
check('the box\'s extra givers give the smallest amount (Figure A3, T3: the extra gifts sit at 20)', t3.med === C.SIGN_T2, 'median ' + t3.med);
check('"I\'ve already given" share of box-tickers within 40% of 9% (Figure A4 Panel B)', within(t3.lie, C.LIE_SHARE, 0.4), (100 * t3.lie).toFixed(1) + '%');
check('box-tickers at T3 above 95% of non-givers (paper: 98.7% of T3 customers did not give; nearly all ticked)', t3.tick / (1 - t3.resp) > 0.95, (100 * t3.tick / (1 - t3.resp)).toFixed(1) + '%');
lines.push('');
lines.push('2. The long run (Section 6): T3 customers bought 0.43 to 1.1 fewer tickets online next season of about 2.7; total tickets through all channels not significantly fewer (Tables 4 to 7).');
var leave = 0, van = 0, tick = 0;
for (var s = 0; s < SEEDS; s++) { var g = M.newGame(5000 + s); var r = M.playSeason(g, C.SIGN_T2, true); leave += r.newHatch + r.newVan; van += r.newVan; tick += r.nTick; }
check('share of box-tickers leaving the screen within 10% of LAMBDA ' + C.LAMBDA + ' (a third of online buying moved)', within(leave / tick, C.LAMBDA, 0.1), (leave / tick).toFixed(3));
check('share of leavers going to the van within 15% of NU ' + C.NU + ' (ours: the paper found near-complete substitution at the opera)', within(van / leave, C.NU, 0.15), (van / leave).toFixed(3));
check('a second box season drives more away than none (every tick a fresh chance)', (function () { var a = 0, b = 0; for (var s = 0; s < 200; s++) { var L1 = M.runPlan(5000 + s, [{ s1: 10, box: true }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }]).ledger; var L2 = M.runPlan(5000 + s, [{ s1: 10, box: true }, { s1: 10, box: true }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }]).ledger; a += L1.atHatch + L1.atVan; b += L2.atHatch + L2.atVan; } return b > a * 1.3; })());
lines.push('');
lines.push('3. The game\'s own world, checked for making sense (the sign hump below 10 and above 20, the box\'s sign, the shape of the draw).');
var jars = {}, ticks = {}; C.SIGNS.forEach(function (s1) { jars[s1] = firstSeason(s1, false).jar; ticks[s1] = firstSeason(s1, true).tick; });
check('plain jar: £5 and £10 beat £2, £2 beats £1 (the paper\'s discussion: too low lowers the gift)', jars[5] > jars[2] && jars[10] > jars[2] && jars[2] > jars[1], C.SIGNS.map(function (s) { return '£' + s + ':' + jars[s].toFixed(0); }).join(' '));
check('plain jar: £10 beats £20 beats £50 (T1 > T2; too high deters)', jars[10] > jars[20] && jars[20] > jars[50]);
check('box-tickers rise with the sign (the dearer the sign, the more must tick)', ticks[1] < ticks[5] && ticks[5] < ticks[20] && ticks[20] < ticks[50]);
var fairN = 0, tourBest = 0, plainTour = 0, allBoxTour = 0, laterCheaper = 0, SEEDS2 = 300, fairs = [];
for (var q = 1; q <= 1000; q++) if (M.isFair(q)) { fairN++; if (fairs.length < SEEDS2) fairs.push(q); }
for (var q2 = 1001; fairs.length < SEEDS2; q2++) if (M.isFair(q2)) fairs.push(q2);
fairs.forEach(function (f) {
  var b = M.bestPlans(f); if (b.tour) tourBest++;
  var plainOk = false; C.SIGNS.forEach(function (s1) { var p = []; for (var t = 0; t < C.SEASONS; t++) p.push({ s1: s1, box: false }); if (M.runPlan(f, p).ledger.tour) plainOk = true; }); if (plainOk) plainTour++;
  var all = []; for (var t = 0; t < C.SEASONS; t++) all.push({ s1: 20, box: true }); if (M.runPlan(f, all).ledger.tour) allBoxTour++;
  var early = M.runPlan(f, [{ s1: 10, box: true }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }]).ledger.total;
  var late = M.runPlan(f, [{ s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: true }]).ledger.total;
  if (late >= early) laterCheaper++;
});
check('fair villages among seeds 1 to 1000 above 30% (the floor steps past the rest; a fair village is found within a few steps)', fairN > 300, fairN + ' of 1000');
check('on every fair village some sensible plan sends the girls', tourBest === SEEDS2, tourBest + ' of ' + SEEDS2);
check('on no fair village does the sign alone send the girls', plainTour === 0, plainTour + ' of ' + SEEDS2);
check('the box every season at £20 sends the girls on at least 85% of fair villages', allBoxTour / SEEDS2 >= 0.85, (100 * allBoxTour / SEEDS2).toFixed(0) + '%');
check('one box season last costs the club no more than one box season first, on every fair village', laterCheaper === SEEDS2, laterCheaper + ' of ' + SEEDS2);
check('the same seed gives the same village', JSON.stringify(M.makeRegulars(77)) === JSON.stringify(M.makeRegulars(77)));
check('fairSeed returns a fair seed and is stable', M.isFair(M.fairSeed(1)) && M.fairSeed(M.fairSeed(1)) === M.fairSeed(1), 'fairSeed(1) = ' + M.fairSeed(1));
lines.push('');
lines.push(fails ? fails + ' CHECK(S) FAILED' : 'all checks passed');
console.log(lines.join('\n'));
process.exit(fails ? 1 : 0);
