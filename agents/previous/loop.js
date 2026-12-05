// The play loop on placeholder text: plays one season as a plausible stranger and prints, after each action,
// what changed and where the player stands. Read as the stranger: did something change, did it say whether
// the move worked, was there a reason to think? Run: node loop.js [seed]
var M = require('./mechanism.js');
var seed = parseInt(process.argv[2] || '4821', 10);
var s = M.newSeason(seed);
// a plausible stranger: week 1 greedy, then learns from Marlow's revealed promises
var plan = [[5, 4], [0, 3], [3, 3], [3, 3], [0, 2], [0, 1], [0, 0], [9, 3]];
console.log('SEASON ' + seed + '. Aim: end the season with the fullest larder you can.');
while (!M.seasonOver(s)) {
  var w = M.currentWeek(s), t = M.weekTable(w), rw = M.raidWorth(w), P = M.pocketS(w);
  console.log('\n--- WEEK ' + (s.week + 1) + ' of 8: ' + w.name.toUpperCase() + ' --- pocket ' + P + ' sausages');
  console.log('If both dogs stay home: you ' + t.stayStay[0] + ', Marlow ' + t.stayStay[1] + '. If Biscuit raids: you ' + t.biscuitRaids[0] + ', Marlow ' + t.biscuitRaids[1] + '. If Gravy raids: you ' + t.gravyRaids[0] + ', Marlow ' + t.gravyRaids[1] + '. If both raid: you ' + t.bothRaid[0] + ', Marlow ' + t.bothRaid[1] + '.');
  console.log('(A raid gains you ' + rw.you + ' over staying and costs Marlow ' + rw.marlowLoss + '; a raid by Gravy gains Marlow ' + rw.marlow + ' and costs you ' + rw.yourLoss + '.)');
  var last = s.history.length ? s.history[s.history.length - 1] : null;
  if (last && last.key === w.key) console.log('Last week Marlow promised Biscuit ' + last.marlowS[0] + ' to stay and Gravy ' + last.marlowS[1] + ' to raid.');
  var bid = plan[s.week];
  console.log('YOU SET: Biscuit, to raid: ' + bid[0] + '. Gravy, to stay: ' + bid[1] + '. (' + (bid[0] + bid[1]) + ' of ' + P + ' promised)');
  console.log('>> WHISTLE');
  var r = M.whistle(s, bid);
  console.log('Marlow promised: Biscuit, to stay: ' + r.marlowS[0] + '. Gravy, to raid: ' + r.marlowS[1] + '.');
  console.log('Biscuit ' + (r.raid ? 'RAIDS (' + r.playerS[0] + ' beats ' + r.marlowS[0] + ')' : 'stays home (' + r.marlowS[0] + ' is at least ' + r.playerS[0] + ')') + '. Gravy ' + (r.keep ? 'stays home (' + r.playerS[1] + ' is at least ' + r.marlowS[1] + ')' : 'RAIDS (' + r.marlowS[1] + ' beats ' + r.playerS[1] + ')') + '.');
  console.log('Grass: ' + r.grassS + '. Paid: ' + r.paidS + (r.paidS ? ' (' + (r.raid ? r.playerS[0] + ' to Biscuit' : '') + (r.raid && r.keep ? ', ' : '') + (r.keep ? r.playerS[1] + ' to Gravy' : '') + ')' : '') + '. Back in your pocket: ' + r.returnedS + '. This week: ' + (r.netS >= 0 ? '+' : '') + r.netS + '. LARDER: ' + r.larderS + '.');
  console.log('Marlow: grass ' + r.marlowGrassS + ', paid ' + r.marlowPaidS + ', this week ' + (r.marlowNetS >= 0 ? '+' : '') + r.marlowNetS + '.');
}
console.log('\n=== SEASON OVER. Larder: ' + s.larder + ' sausages. Marlow: ' + s.marlowLarder + '.');
var th = M.benchmarkSeason(seed, 'theory'), be = M.benchmarkSeason(seed, 'berlin');
console.log('Theory farmer, same season start: ' + th.larder + '. Berlin farmer: ' + be.larder + '.');
var peace = s.history.filter(function (r) { return !r.raid && r.keep; }).length;
console.log('Both dogs home in ' + peace + ' of 8 weeks. Weeks Biscuit raided: ' + s.history.filter(function (r) { return r.raid; }).length + '. Weeks Gravy raided you: ' + s.history.filter(function (r) { return !r.keep; }).length + '.');
