/* Headless play loop on placeholder graphics: prints, after each action, what changed and where the player stands. node loop.js [seed] [days...] */
var M = require('./mechanism.js'), C = M.CONFIG;
var seed = parseInt(process.argv[2] || '7', 10), plan = process.argv.slice(3).map(Number);
if (!plan.length) plan = [5, 0, 8, 4, 0, 8];
var st = M.newGame(seed);
function town(kinds) { return kinds.map(function (k) { return k === 'honest' ? 'B' : 'k'; }).join(''); }
console.log('START  seed ' + seed + '  town ' + town(st.kinds) + '  (' + M.honestCount(st) + ' blue of ' + C.N_BUILDERS + ')  purse ' + st.purse + '  houses 0  aim: most houses in ' + C.SEASONS + ' seasons');
for (var i = 0; i < plan.length && !M.isOver(st); i++) {
  var d = Math.min(plan[i], st.purse), pv = M.preview(st, d);
  console.log('\nSEASON ' + (st.season + 1) + '/' + C.SEASONS + '  set court ' + d + ' days in 10  cost ' + pv.cost + '  purse after ' + pv.purseAfter + '  (catches ' + d + ' runaways in 10)');
  var r = M.playSeason(st, d), e = r.entry; st = r.state;
  console.log('  owners: ' + (e.hires ? 'hire everyone' + (e.runs ? ' (gamble on a knave pays ' + e.hireGain.toFixed(1) + ' on average)' : ' (knaves will build)') : 'hire blue only (gamble on a knave pays ' + e.hireGain.toFixed(1) + ' on average: no)'));
  console.log('  knaves: ' + (!e.hires ? 'idle, earn 0' : (e.runs ? 'run (running pays ' + e.runTake.toFixed(1) + ' on average vs 10 for building)' : 'build (running pays ' + e.runTake.toFixed(1) + ' on average vs 10 for building)')));
  console.log('  tiles:  ' + e.builders.map(function (b) { return (b.kind === 'honest' ? 'B' : 'k') + (b.built ? '#' : b.ran ? (b.card === 'red' ? 'R' : 'x') : '.'); }).join(' '));
  if (e.runaways) console.log('  cards:  ' + e.runaways + ' ran, ' + e.caught + ' caught (red), ' + e.free + ' got away (black)');
  console.log('  earned: blue ' + (e.honestAvg === null ? '-' : e.honestAvg) + ' each, brown ' + (e.knaveAvg === null ? '-' : e.knaveAvg.toFixed(1)) + ' each -> ' + (e.switchFrom ? 'one ' + (e.switchFrom === 'honest' ? 'blue turns brown' : 'brown turns blue') + ' (tile ' + e.switchTile + ')' : 'nobody changes'));
  console.log('  STAND:  houses this season ' + e.houses + '  total ' + e.housesAfter + '  town now ' + town(st.kinds) + ' (' + e.honestAfter + ' blue)  purse ' + st.purse + ' (+' + C.INCOME + ' income)');
}
var f = M.verdictFacts(st);
console.log('\nEND  houses ' + f.houses + ' of best ' + f.best + ' (best path ' + f.bestPath.join(',') + ')  dark road ' + f.dark.houses + '  town ' + f.honestEnd + ' blue / ' + f.knavesEnd + ' brown  purse ' + f.purse);
console.log('     seasons by regime ' + JSON.stringify(f.seasons) + '  lost to knaves ' + f.lostToKnaves + '  won from knaves ' + f.wonFromKnaves + '  coins on half-courts ' + f.coinsOnMiddle);
