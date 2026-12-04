// Playing it in numbers (SKILL section 5): the obvious ways of playing against mechanism.js, expected gold per town.
var M = require('./mechanism.js');
var C = M.CONFIG, T = C.TOWNS;
function thr(town) { // the first glass count that is ignored
  for (var k = 0; k <= C.MAX_GLASSES; k++) if (M.ignored(town, k)) return k;
  return null;
}
var ways = [
  { name: 'always sober, aim by the rule', pick: function (t) { return { glasses: 0, aim: M.bestAim(t, 0) }; } },
  { name: 'always the max (8 glasses)', pick: function (t) { return { glasses: 8, aim: M.bestAim(t, 8) }; } },
  { name: 'just past the yardstick (or max)', pick: function (t) { var k = thr(t); k = k === null ? 8 : k; return { glasses: k, aim: M.bestAim(t, k) }; } },
  { name: 'one glass past that (or max)', pick: function (t) { var k = thr(t); k = k === null ? 8 : Math.min(8, k + 1); return { glasses: k, aim: M.bestAim(t, k) }; } },
  { name: 'always 5 glasses', pick: function (t) { return { glasses: 5, aim: M.bestAim(t, 5) }; } },
  { name: 'sober, always shoot the best shot', pick: function (t) { return { glasses: 0, aim: 0 }; } },
  { name: 'just past the yardstick, shoot the worse shot', pick: function (t) { var k = thr(t); k = k === null ? 8 : k; return { glasses: k, aim: 1 }; } },
  { name: 'best possible', pick: function (t) { var b = M.townMap(t).best; return { glasses: b.glasses, aim: b.aim }; } }
];
var head = ['way of playing'].concat(T.map(function (t) { return t.name; })).concat(['five towns']);
console.log('| ' + head.join(' | ') + ' |');
console.log('|' + head.map(function () { return '---'; }).join('|') + '|');
ways.forEach(function (w) {
  var cells = [], total = 0;
  T.forEach(function (t) {
    var c = w.pick(t), a = M.arrangement(t, c.glasses, c.aim);
    total += a.expectedGold;
    cells.push(Math.round(a.expectedGold) + ' (' + c.glasses + 'g, ' + t.pros[c.aim].name + ')');
  });
  console.log('| ' + [w.name].concat(cells).concat([Math.round(total)]).join(' | ') + ' |');
});
console.log('\nThe whole map (expected gold at the best aim, by glasses 0..8; * = pros ignore you):');
T.forEach(function (t) {
  var m = M.townMap(t);
  console.log(t.name.padEnd(14) + m.rows.map(function (r) { return (r.ignored ? '*' : ' ') + String(Math.round(r.gold)).padStart(3); }).join(' ') + '   best: ' + m.best.glasses + ' glasses, shoot ' + t.pros[m.best.aim].name + ', $' + Math.round(m.best.gold) + '; yardstick ' + Math.round(M.yardstick(t) * 100) + '%');
});
console.log('\nWalk-away chance at the best glass count vs the pros (Corollary 2: is the stranger the favourite?):');
T.forEach(function (t) {
  var b = M.townMap(t).best, a = M.arrangement(t, b.glasses, b.aim);
  console.log(t.name.padEnd(14) + 'you ' + Math.round(a.survival[2] * 100) + '%  ' + t.pros[0].name + ' ' + Math.round(a.survival[0] * 100) + '%  ' + t.pros[1].name + ' ' + Math.round(a.survival[1] * 100) + '%' + (a.favourite ? '  <- favourite' : ''));
});
