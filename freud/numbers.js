// Ways of playing Freud's Waterworks, in numbers (memo §9). node numbers.js > numbers-result.txt
var M = require('./mechanism.js'), C = M.CONFIG;
function holdSoThat(valley, limit) { // hold each spring so that it arrives no wider than limit
  var holds = {};
  M.springsOf(valley).forEach(function (id) {
    var f = valley.flows[id], fading = M.isFading(valley, id);
    for (var h = 0; h <= f; h++) { var pass = f - h, arr = fading ? Math.ceil(pass / C.FADE_DIVISOR) : pass; if (arr <= limit) { holds[id] = h; break; } }
  });
  return holds;
}
function millsOnBiggestPonds(valley, holds) {
  var ids = M.springsOf(valley).filter(function (id) { return holds[id] >= 2; });
  ids.sort(function (a, b) { return (holds[b] - 1) - (holds[a] - 1); });
  return ids.slice(0, valley.mills);
}
var WAYS = {
  'Open':     function (v) { return { holds: {}, mills: [] }; },
  'Wall':     function (v) { var h = {}; M.springsOf(v).forEach(function (id) { h[id] = v.flows[id]; }); return { holds: h, mills: millsOnBiggestPonds(v, h) }; },
  'Safe':     function (v) { var h = holdSoThat(v, v.river[0]); return { holds: h, mills: millsOnBiggestPonds(v, h) }; },
  'Middle':   function (v) { var h = holdSoThat(v, Math.round((v.river[0] + v.river[1]) / 2)); return { holds: h, mills: millsOnBiggestPonds(v, h) }; },
  'Gambler':  function (v) { var h = holdSoThat(v, v.river[1]); return { holds: h, mills: millsOnBiggestPonds(v, h) }; },
  'Optimum':  function (v) { var b = M.bestSettlement(v); return { holds: b.holds, mills: b.mills }; },
  'Opt-risk': function (v) { // minimise expected (captures + swamp buckets): a coin on a taken river may beat a certain swamp
    var best = null; M.allSettlements(v).forEach(function (s) { var e = M.evaluate(v, s); var cost = e.captureRate * 3 + e.swamp; if (!best || cost < best.cost || (cost === best.cost && e.sea > best.sea)) best = Object.assign({ cost: cost }, e); });
    return { holds: best.holds, mills: best.mills }; }
};
function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
var lines = [];
lines.push('Ways of playing, over the five fixed valleys. Per valley: capture chance (over the river range) / swamp buckets / river to sea (mean) / works');
lines.push(pad('', 10) + C.VALLEYS.map(function (v) { return pad(v.name, 16); }).join('') + 'TOTAL captures  swamp  sea');
Object.keys(WAYS).forEach(function (w) {
  var row = pad(w, 10), tc = 0, ts = 0, tsea = 0;
  C.VALLEYS.forEach(function (v) { var e = M.evaluate(v, WAYS[w](v)); tc += e.captureRate; ts += e.swamp; tsea += e.sea; row += pad(e.captureRate.toFixed(2) + '/' + e.swamp + '/' + e.sea.toFixed(1) + '/' + e.work, 16); });
  row += '      ' + tc.toFixed(2) + '      ' + ts + '      ' + tsea.toFixed(1);
  lines.push(row);
});
lines.push('');
lines.push('Random sixth valleys, 300 seeds: mean capture chance / mean swamp buckets / mean river to sea / mean works');
Object.keys(WAYS).forEach(function (w) {
  var c = 0, s = 0, sea = 0, wk = 0, N = 300;
  for (var seed = 1; seed <= N; seed++) { var v = M.randomValley(seed); var e = M.evaluate(v, WAYS[w](v)); c += e.captureRate; s += e.swamp; sea += e.sea; wk += e.work; }
  lines.push(pad(w, 10) + (c / N).toFixed(2) + ' / ' + (s / N).toFixed(2) + ' / ' + (sea / N).toFixed(2) + ' / ' + (wk / N).toFixed(2));
});
lines.push('');
lines.push('Options taken by some way of playing, over the fixed valleys (hold = 0, 1..flow-1, flow; mill):');
var taken = { open: 0, partial: 0, wall: 0, mill: 0 };
C.VALLEYS.forEach(function (v) { Object.keys(WAYS).forEach(function (w) { var s = WAYS[w](v); M.springsOf(v).forEach(function (id) { var h = s.holds[id] || 0; if (h === 0) taken.open++; else if (h === v.flows[id]) taken.wall++; else taken.partial++; }); taken.mill += s.mills.length; }); });
lines.push(JSON.stringify(taken));
lines.push('');
lines.push('Clean settlements (never captured, no swamp) exist in: ' + C.VALLEYS.map(function (v) { var b = M.bestSettlement(v); return v.name + (b.captureRate === 0 && b.swamp === 0 ? ' yes' : ' no (best swamp ' + b.swamp + ')'); }).join('; '));
console.log(lines.join('\n'));
