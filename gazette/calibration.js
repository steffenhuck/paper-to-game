// Calibration check: the mechanism against the paper's reported numbers (Figure 2 caption, Results). Exits 1 on failure.
var M = require('./mechanism.js'), C = M.CONFIG, fails = 0, out = [];
function say(s) { out.push(s); console.log(s); }
function check(name, got, lo, hi) { var ok = got >= lo && got <= hi; if (!ok) fails++; say((ok ? 'ok   ' : 'FAIL ') + name + ': ' + (typeof got === 'number' ? got.toFixed(3) : got) + '  [' + lo + ', ' + hi + ']'); }
say('== payoff function (paper, Results: 10 + 120 x_i/(x_i+x_j) - 10 x_i) ==');
check('both at 6 (max competition) -> 10 points = 0.5 cents', M.pay(6, 6), 9.999, 10.001);
check('both at 0.1 (max cooperation) -> 69 points = 3.45 cents', M.pay(0.1, 0.1), 68.999, 69.001);
check('both at 3 (Nash) -> 40 points = 2 cents', M.pay(3, 3), 39.999, 40.001);
check('best reply to 3 is 3 (Nash fixed point)', M.br(3), 2.999, 3.001);
check('best reply never above 3 (max over rival actions)', Math.max.apply(null, [0.1, 0.5, 1, 2, 3, 4, 5, 6].map(M.br)), 0, 3.001);
check('higher action always earns more than the rival (imitate-the-best pushes up): pay(4,2)-pay(2,4)', M.pay(4, 2) - M.pay(2, 4), 0.001, 999);
say('\n== the two arms, ' + C.TIDES_SUMMER + ' periods, phases 1-' + C.PHASE_1 + ' / ' + (C.PHASE_1 + 1) + '-' + C.PHASE_2 + ' / ' + (C.PHASE_2 + 1) + '-' + C.TIDES_SUMMER + ' ==');
var N = 3000;
function arms(info, seed) {
  var rng = M.makeRng(seed), ph = [[0, 0], [0, 0], [0, 0]], coins = 0, late = 0, endBelow1 = 0, endAbove2 = 0;
  for (var k = 0; k < N; k++) {
    var log = M.runArm(info, rng);
    for (var t = 0; t < log.length; t++) {
      var f = t < C.PHASE_1 ? 0 : t < C.PHASE_2 ? 1 : 2, x = (log[t].x[0] + log[t].x[1]) / 2;
      ph[f][0] += x; ph[f][1]++; coins += log[t].pay[0] + log[t].pay[1]; if (f === 2) late += log[t].pay[0] + log[t].pay[1];
    }
    var ex = (log[599].x[0] + log[599].x[1]) / 2; if (ex < 1) endBelow1++; if (ex > 2) endAbove2++;
  }
  return { phase: ph.map(function (a) { return a[0] / a[1]; }), eurTotal: coins / 2 / N / 2000, eurLate: late / 2 / N / 2000, below1: endBelow1 / N, above2: endAbove2 / N };
}
var no = arms(false, 11), yes = arms(true, 12);
say('NoInfo phase means ' + no.phase.map(function (v) { return v.toFixed(2); }).join(' / ') + '   paper 3.65 / 2.22 / 1.23');
say('Info   phase means ' + yes.phase.map(function (v) { return v.toFixed(2); }).join(' / ') + '   paper 3.37 / 2.93 / 2.62');
check('NoInfo naive phase mean (paper 3.65)', no.phase[0], 3.25, 4.05);
check('NoInfo learning phase mean (paper 2.22)', no.phase[1], 1.82, 2.62);
check('NoInfo long-run phase mean (paper 1.23)', no.phase[2], 0.83, 1.63);
check('Info naive phase mean (paper 3.37)', yes.phase[0], 2.97, 3.77);
check('Info learning phase mean (paper 2.93)', yes.phase[1], 2.53, 3.33);
check('Info long-run phase mean (paper 2.62)', yes.phase[2], 2.22, 3.02);
check('Info below NoInfo in the naive phase (paper: Info converges on Nash, NoInfo above it)', no.phase[0] - yes.phase[0], 0.05, 2);
say('earnings per subject, euro (points/2000): NoInfo total ' + no.eurTotal.toFixed(2) + ' (paper 15.66), Info total ' + yes.eurTotal.toFixed(2) + ' (paper 12.63); long-run phase NoInfo ' + no.eurLate.toFixed(2) + ' (paper median 9.56), Info ' + yes.eurLate.toFixed(2) + ' (paper median 6.01)');
check('ratio of total earnings NoInfo/Info (paper 15.66/12.63 = 1.24)', no.eurTotal / yes.eurTotal, 1.10, 1.40);
check('ratio of long-run earnings NoInfo/Info (paper 9.56/6.01 = 1.59)', no.eurLate / yes.eurLate, 1.25, 1.95);
check('Info total earnings, euro (paper 12.63)', yes.eurTotal, 11.4, 13.9);
check('NoInfo total earnings, euro (paper 15.66)', no.eurTotal, 14.1, 17.2);
say('spread at the end: NoInfo pairs below 1: ' + (no.below1 * 100).toFixed(0) + '%, above 2: ' + (no.above2 * 100).toFixed(0) + '%; Info pairs below 1: ' + (yes.below1 * 100).toFixed(0) + '%, above 2: ' + (yes.above2 * 100).toFixed(0) + '%  (paper: s.d. 1.45 and 1.80, so both spread)');
check('NoInfo: some pairs still above 2 at the end (paper s.d. 1.45)', no.above2, 0.05, 0.5);
check('Info: some pairs below 1 at the end (paper s.d. 1.80, mean 2.62)', yes.below1, 0.05, 0.45);
say('\n== the game\'s own stretches (invented; checked for sense only; Sandy Point with its floor on starting habits) ==');
function policyStats(policy, seed, beach, n) { var rng = M.makeRng(seed), coins = 0, endX = 0; n = n || 1500; for (var k = 0; k < n; k++) { var logs = M.runBeach(beach || 'sandy', policy, rng); for (var s = 0; s < logs.length; s++) coins += M.summarise(logs[s]).coins; var L = logs[logs.length - 1]; endX += M.summarise(L).endX; } return { coins: coins / n, endX: endX / n }; }
var S = C.STRETCHES; function pol(bits) { return S.map(function (t, k) { return { tides: t, info: bits[k] === '1' }; }); }
var never = policyStats([{ tides: 600, info: false }], 21), always = policyStats([{ tides: 600, info: true }], 22);
var rescue = policyStats(pol('0111'), 23), thenOff = policyStats(pol('1000'), 24);
var lastOn = policyStats(pol('0001'), 25);
say('summer coins (both carts): never ' + never.coins.toFixed(0) + ', always ' + always.coins.toFixed(0) + ', rescue after the first 25 days ' + rescue.coins.toFixed(0) + ', chart for the first 25 days then off ' + thenOff.coins.toFixed(0) + ', chart in the last stretch only ' + lastOn.coins.toFixed(0));
check('never beats always (the paper\'s result)', never.coins / always.coins, 1.1, 1.5);
check('rescue after a crash ends near the middle (lock-in): end x', rescue.endX, 2.4, 3.3);
check('chart then off: the early chart costs the summer something (between always and never): coins', (thenOff.coins - always.coins) / (never.coins - always.coins), 0.15, 0.9);
check('chart then off: the carts stay louder at the end than carts that never had it: end x difference', thenOff.endX - never.endX, 0.05, 2);
check('chart in the last stretch pulls the carts back up: end x above never\'s', lastOn.endX - never.endX, 0.6, 3);
var wkNo = policyStats([{ tides: C.TIDES_WEEKEND, info: false }], 31, 'pebble'), wkYes = policyStats([{ tides: C.TIDES_WEEKEND, info: true }], 32, 'pebble');
say('weekend coins: no chart ' + wkNo.coins.toFixed(0) + ', chart ' + wkYes.coins.toFixed(0));
check('the weekend: chart beats no chart (the paper\'s short run)', wkYes.coins / wkNo.coins, 1.1, 2.5);
var cvNo = policyStats([{ tides: C.TIDES_COVE, info: false }], 41, 'cove'), cvYes = policyStats([{ tides: C.TIDES_COVE, info: true }], 42, 'cove');
say('cove coins: no chart ' + cvNo.coins.toFixed(0) + ' (end x ' + cvNo.endX.toFixed(2) + '), chart ' + cvYes.coins.toFixed(0) + ' (end x ' + cvYes.endX.toFixed(2) + ')');
check('the cove: the chart unravels established cooperation (end x near the middle)', cvYes.endX, 2.2, 3.2);
check('the cove: without the chart the carts stay quiet (end x)', cvNo.endX, 0.1, 1.3);
check('the cove: no chart beats chart', cvNo.coins / cvYes.coins, 1.1, 2);
say('\n== seeds: the shape of the draw over 500 seeds (one pair each, NoInfo) ==');
say('(the arms above start carts by the paper\'s rule; the game\'s first beach applies the floor, so every seed opens as the naive phase did)');
var crashes = 0, rich = 0, louder = 0, poorer = 0; for (var s = 1; s <= 500; s++) { var r = M.makeRng(s), log = M.runBeach('sandy', [{ tides: 600, info: false }], r)[0], s4 = M.summarise(log.slice(450)), s1 = M.summarise(log.slice(0, 25)); var worst = 99, first = (log[0].x[0] + log[0].x[1]) / 2, peak = 0; for (var t = 0; t < 60; t++) { worst = Math.min(worst, (log[t].pay[0] + log[t].pay[1]) / 2); peak = Math.max(peak, (log[t].x[0] + log[t].x[1]) / 2); } if (worst < 25) crashes++; if (peak > first + 0.5) louder++; if (s1.endPay < (log[0].pay[0] + log[0].pay[1]) / 2 - 3) poorer++; if (s4.perDayEach > 50) rich++; }
say('first 25 days: carts got louder than they started on ' + (louder / 5).toFixed(0) + '% of seeds, and ended the stretch poorer than they began on ' + (poorer / 5).toFixed(0) + '%; a spell with both under 25 coins a day in the first 60 days on ' + (crashes / 5).toFixed(0) + '%; last quarter above 50 coins a day each on ' + (rich / 5).toFixed(0) + '%');
check('most seeds end the first 25 days poorer than they began', poorer / 500, 0.7, 1);
check('nearly every seed shows the carts getting louder first', louder / 500, 0.9, 1);
check('most seeds end rich', rich / 500, 0.5, 1);
say('\n' + (fails ? fails + ' CHECK(S) FAILED' : 'ALL CHECKS PASSED'));
require('fs').writeFileSync(__dirname + '/calibration-result.txt', out.join('\n') + '\n');
process.exit(fails ? 1 : 0);
