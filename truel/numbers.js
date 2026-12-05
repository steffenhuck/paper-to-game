// Playing it in numbers (SKILL section 5): obvious ways of spending the five orders, expected gold per town (best aim, dice averaged, every drink taken).
var M = require('./mechanism.js'), C = M.CONFIG, T = C.TOWNS, N = C.ORDERS;
function ev(t, add) { return M.evening(t, add); }
var ways = [
  { name: 'no drinks at all, best aim', add: function () { return [0, 0, 0]; } },
  { name: 'five rounds for the house', add: function () { return [N, N, N]; } },
  { name: 'drink four yourself', add: function () { return [0, 0, 4]; } },
  { name: 'drink five yourself', add: function () { return [0, 0, 5]; } },
  { name: 'five drinks for each pro, none for you', add: function () { return [N, N, 0]; } },
  { name: 'five for the better shot, five for you', add: function () { return [N, 0, N]; } },
  { name: 'best possible evening', add: function (t) { return M.landscape(t).best.add; } }
];
var head = ['way of spending the orders'].concat(T.map(function (t) { return t.name; })).concat(['five towns']);
console.log('| ' + head.join(' | ') + ' |');
console.log('|' + head.map(function () { return '---'; }).join('|') + '|');
ways.forEach(function (w) {
  var cells = [], total = 0;
  T.forEach(function (t) { var a = w.add(t), r = ev(t, a); total += r.gold; cells.push(Math.round(r.gold) + ' (+' + a.join('/+') + ')'); });
  console.log('| ' + [w.name].concat(cells).concat([Math.round(total)]).join(' | ') + ' |');
});
console.log('\nBest evening per town (glasses added to the better pro / the other pro / you), whether no pro aims at you (*), and the dice cells among the 432 evenings x aims:');
T.forEach(function (t) {
  var L = M.landscape(t), b = L.best, dice = 0;
  L.rows.forEach(function (r) { [0, 1].forEach(function (a) { if (M.arrangement(t, r.add, a).n > 1) dice++; }); });
  console.log(t.name + ': sober ' + Math.round(L.sober.gold) + ', best ' + Math.round(b.gold) + ' at +' + b.add.join('/+') + (b.alone ? ' *' : '') + '; dice in ' + dice + ' of 432');
});
