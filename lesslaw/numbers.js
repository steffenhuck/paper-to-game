// Play it in numbers: the obvious ways of lending, run against mechanism.js with no screen.
// node numbers.js  → prints the table the memo records (section 9).
var M = require('./mechanism.js');
var C = M.CONFIG;
var SEEDS = 400;

function stats(bars) {
  var purse = 0, keepersEnd = 0, perf = new Array(M.seasons()).fill(0), lent = new Array(M.seasons()).fill(0);
  var keepersBySeason = new Array(M.seasons() + 1).fill(0);
  for (var s = 0; s < SEEDS; s++) {
    var g = M.runPolicy(1000 + s, bars);
    purse += g.purse; keepersEnd += M.countKeepers(g.town);
    keepersBySeason[0] += C.keepersAtStart;
    for (var i = 0; i < g.history.length; i++) {
      var r = g.history[i];
      perf[i] += r.lent ? r.repaid / r.lent : 0; lent[i] += r.lent;
      keepersBySeason[i + 1] += r.keepersAfter;
    }
  }
  return {
    purse: purse / SEEDS, keepersEnd: keepersEnd / SEEDS,
    perf: perf.map(function (x) { return (x / SEEDS).toFixed(2); }),
    lent: lent.map(function (x) { return (x / SEEDS).toFixed(1); }),
    keepers: keepersBySeason.map(function (x) { return (x / SEEDS).toFixed(1); }),
  };
}

var ways = {
  'lazy: bar 0 all game (lend to everyone)':            { full: 0,   half: 0,   shut: 0 },
  'cautious: bar 0.7 all game (only the surest)':       { full: 0.7, half: 0.7, shut: 0.7 },
  'careful from day one: (0.3, 0.4, 0.3)':              { full: 0.3, half: 0.4, shut: 0.3 },
  'middle: bar 0.5 all game (never moves the bar)':     { full: 0.5, half: 0.5, shut: 0.5 },
  'physics: lend when a loan pays now (0, 0, 0.5)':     { full: 0,   half: 0,   shut: 0.5 },
  'careful under half: (0, 0.5, 0.5)':                  { full: 0,   half: 0.5, shut: 0.5 },
  'careful, strict when shut: (0, 0.5, 0.6)':           { full: 0,   half: 0.5, shut: 0.6 },
  'lazy then panic: (0, 0, 0.7)':                       { full: 0,   half: 0,   shut: 0.7 },
  'lazy then very strict: (0, 0, 0.9)':                 { full: 0,   half: 0,   shut: 0.9 },
  'nobody: bar 1 all game':                             { full: 1,   half: 1,   shut: 1 },
};
console.log('seeds per way:', SEEDS, '| schedule:', C.schedule.join(' '), '| town', C.farms, 'farms,', C.keepersAtStart, 'keepers at start');
console.log('thresholds: runner runs if p <', M.breachThreshold().toFixed(2), '; trusting a runner pays if p >', M.trustThreshold().toFixed(2));
console.log('');
for (var name in ways) {
  var st = stats(ways[name]);
  console.log(name);
  console.log('   purse ' + st.purse.toFixed(0) + ' coins | keepers at end ' + st.keepersEnd.toFixed(1) + ' of ' + C.farms);
  console.log('   keepers by season  ' + st.keepers.join(' '));
  console.log('   repaid share       ' + st.perf.join(' '));
  console.log('   loans made         ' + st.lent.join(' '));
}
console.log('');
var best = M.bestPolicy(150, 0.1);
console.log('best fixed bar per court (grid 0.1, 150 seeds): full ' + best.bars.full + ' half ' + best.bars.half + ' shut ' + best.bars.shut + ' → ' + best.mean.toFixed(0) + ' coins');
var bs = stats(best.bars);
console.log('   keepers by season  ' + bs.keepers.join(' '));
console.log('   repaid share       ' + bs.perf.join(' '));
// what the best path costs at each step: the per-season income of lazy vs best
function incomes(bars) {
  var inc = new Array(M.seasons()).fill(0);
  for (var s = 0; s < SEEDS; s++) { var g = M.runPolicy(1000 + s, bars); for (var i = 0; i < g.history.length; i++) inc[i] += g.history[i].income; }
  return inc.map(function (x) { return (x / SEEDS).toFixed(0); });
}
for (var nm in ways) console.log('income by season | ' + nm.padEnd(50) + ' ' + incomes(ways[nm]).join(' '));
console.log('income by season, lazy  ' + incomes(ways['lazy: bar 0 all game (lend to everyone)']).join(' '));
console.log('income by season, best  ' + incomes(best.bars).join(' '));
console.log('income by season, physics ' + incomes(ways['physics: lend when a loan pays now (0, 0, 0.5)']).join(' '));
