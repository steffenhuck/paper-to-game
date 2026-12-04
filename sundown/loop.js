// The play loop on placeholder graphics: prints, after each action, what changed and where the player stands. Read as the stranger.
var M = require('./mechanism.js'); var C = M.CONFIG;
var seed = 4242, plan = [10, 5, 3, 2, 3, 3, 3], yes = false, days = [];
console.log('START: Fill the day\'s order of ' + C.ORDER + ' baskets for the least money. Deal #' + seed);
plan.forEach(function (k, i) {
  var day = i + 1, allowed = yes && day >= C.REQUEST_DAY;
  if (day === C.REQUEST_DAY) console.log('\nDAY ' + day + ' MORNING: the pickers ask to look at their card at the gate. Answer: ' + (yes ? 'yes' : 'no'));
  var j = M.jar(k);
  console.log('\nDAY ' + day + ' OF ' + C.DAYS + ' — FILL THE JAR. You flip ' + k + ' cards to $1. Line: "' + k + ' of 10 say $1, ' + (10 - k) + ' say 10c. Average: ' + Math.round(j.mean * 100) + 'c a basket." Press OPEN THE GATE.');
  var d = M.playDay(k, allowed, seed, day);
  console.log('  THE DAY RUNS: bubbles: ' + d.pickers.map(function (p) { return (p.looks ? '[looked ' : '[') + p.feltCents + 'c' + (p.shakes ? ' shakes' : '') + ']'; }).join(' '));
  console.log('  crates: ' + d.pickers.map(function (p) { return p.baskets; }).join(' ') + '  -> meter ' + d.baskets + ' of ' + C.ORDER + (d.filled ? ' FILLED' : ' SHORT by ' + d.short));
  console.log('  SUNDOWN: cards: ' + d.pickers.map(function (p) { return p.card === 1 ? '$1' : '10c'; }).join(' ') + ' -> wages $' + d.wages.toFixed(2) + (d.fine ? ' + fine $' + d.fine : '') + ' = TODAY COST $' + d.cost.toFixed(2));
  console.log('  VOICE: ' + d.nHope + ' picked as if for more than the average card; ' + d.nShake + ' got the shakes; ' + d.nLook + ' looked.');
  days.push(d);
  console.log('  So far this week: $' + days.reduce(function (s, x) { return s + x.cost; }, 0).toFixed(2));
});
var r = M.reckon(days);
console.log('\nRECKONING: you spent $' + r.total.toFixed(0) + '. Cheapest week in this game: $' + r.best.cost.toFixed(0) + ' (' + r.best.k + ' dollar cards every day). Tier: ' + r.tier + '. Days filled: ' + r.filledDays + ' of ' + C.DAYS + '. Your cheapest day: ' + r.cheapest.k + ' cards, $' + r.cheapest.cost.toFixed(0));
