// Playing it in numbers: the planner's ways of playing, run against the mechanism with no screen (SKILL.md section 5).
// Act 1: Sandy Point, 600 days in 4 weeks, the Gazette set each week (16 patterns). Act 2: the Regatta weekend, 50 days, one
// setting. Act 3: Quiet Cove, 300 days from established quiet (x = 1), one setting. Score: coins both carts keep.
var M = require('./mechanism.js'), C = M.CONFIG, out = [];
function say(s) { out.push(s); console.log(s); }
var N = 1500, S = C.STRETCHES;
function stats(policy, seed, beach) {
  var rng = M.makeRng(seed), coins = 0, endX = 0, weekly = [], wins = 0, sq = 0;
  for (var k = 0; k < N; k++) {
    var logs = M.runBeach(beach || 'sandy', policy, rng), c = 0;
    for (var s = 0; s < logs.length; s++) { var su = M.summarise(logs[s]); c += su.coins; weekly[s] = (weekly[s] || 0) + su.perDayEach; }
    coins += c; sq += c * c; endX += M.summarise(logs[logs.length - 1]).endX;
  }
  var mean = coins / N;
  return { coins: mean, sd: Math.sqrt(sq / N - mean * mean), endX: endX / N, weekly: weekly.map(function (v) { return v / N; }) };
}
say('== Act 1: Sandy Point, four stretches of ' + S.join('/') + ' days; 1 = the chart printed in that stretch ==');
say('pattern  coins(both)   sd    end dial   coins a day each, by stretch');
var rows = [];
for (var m = 0; m < 16; m++) {
  var pol = [], pat = '';
  for (var w = 0; w < S.length; w++) { var on = !!(m & (1 << w)); pol.push({ tides: S[w], info: on }); pat += on ? '1' : '0'; }
  var st = stats(pol, 100 + m); rows.push({ pat: pat, st: st });
}
rows.sort(function (a, b) { return b.st.coins - a.st.coins; });
rows.forEach(function (r) { say(r.pat + '     ' + r.st.coins.toFixed(0).padStart(6) + '   ' + r.st.sd.toFixed(0).padStart(5) + '    ' + M.dialOf(r.st.endX).toFixed(1).padStart(4) + '      ' + r.st.weekly.map(function (v) { return v.toFixed(0); }).join('  ')); });
say('\nnamed ways of playing (Act 1):');
var named = { 'never (the paper\'s NoInfo arm)': '0000', 'always (the paper\'s Info arm)': '1111', 'rescue: off, then on after the poor first 25 days': '0111', 'brief chart: on for the first 25 days, then off': '1000', 'quiet summer, chart to finish': '0001', 'panic and recover: off, on, off, off': '0100' };
Object.keys(named).forEach(function (k) { var r = rows.filter(function (x) { return x.pat === named[k]; })[0]; say('  ' + k.padEnd(50) + r.st.coins.toFixed(0) + ' coins, rank ' + (rows.indexOf(r) + 1) + ' of 16'); });
say('\n== Act 2: the Regatta weekend, ' + C.TIDES_WEEKEND + ' days ==');
var w0 = stats([{ tides: C.TIDES_WEEKEND, info: false }], 201, 'pebble'), w1 = stats([{ tides: C.TIDES_WEEKEND, info: true }], 202, 'pebble');
say('no chart: ' + w0.coins.toFixed(0) + ' coins (' + w0.weekly[0].toFixed(0) + ' a day each, sd ' + w0.sd.toFixed(0) + ');  chart: ' + w1.coins.toFixed(0) + ' coins (' + w1.weekly[0].toFixed(0) + ' a day each, sd ' + w1.sd.toFixed(0) + ')');
say('\n== Act 3: Quiet Cove, ' + C.TIDES_COVE + ' days from dial ' + M.dialOf(C.COVE_START).toFixed(1) + ' ==');
var c0 = stats([{ tides: C.TIDES_COVE, info: false }], 301, 'cove'), c1 = stats([{ tides: C.TIDES_COVE, info: true }], 302, 'cove');
say('no chart: ' + c0.coins.toFixed(0) + ' coins (' + c0.weekly[0].toFixed(0) + ' a day each, end dial ' + M.dialOf(c0.endX).toFixed(1) + ');  chart: ' + c1.coins.toFixed(0) + ' coins (' + c1.weekly[0].toFixed(0) + ' a day each, end dial ' + M.dialOf(c1.endX).toFixed(1) + ')');
say('\n== the whole game, three heuristics a stranger might follow ==');
function whole(a1, a2, a3) { var r = rows.filter(function (x) { return x.pat === a1; })[0].st.coins + (a2 ? w1 : w0).coins + (a3 ? c1 : c0).coins; return r; }
say('  "information can only help" (chart everywhere):            ' + whole('1111', true, true).toFixed(0));
say('  "never give them the chart" (learned in act 1, applied everywhere): ' + whole('0000', false, false).toFixed(0));
say('  "the chart is for short stays and emergencies only":       ' + whole('0000', true, false).toFixed(0));
say('  "the chart for the first 25 days, then take it away" + weekend chart + cove no chart: ' + whole('1000', true, false).toFixed(0));
say('  best possible:                                              ' + whole(rows[0].pat, w1.coins > w0.coins, c1.coins > c0.coins).toFixed(0) + '  (act 1 pattern ' + rows[0].pat + ')');
require('fs').writeFileSync(__dirname + '/numbers-result.txt', out.join('\n') + '\n');
