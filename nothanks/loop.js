// The play loop on placeholder graphics: prints, after each action, what changed and where the player stands. Read as the stranger.
var M = require('./mechanism.js'); var C = M.CONFIG;
var seed = M.fairSeed(parseInt(process.argv[2] || '7', 10));
var plan = [{ s1: 10, box: false }, { s1: 20, box: false }, { s1: 5, box: true }, { s1: 10, box: true }, { s1: 10, box: true }];
var g = M.newGame(seed);
console.log('START: Pay for the girls\' tour in five seasons without losing the hut\'s regulars. Village #' + seed + '. Last season: ' + C.N + ' regulars, £' + (C.N * C.CARD) + ' at the screen, no sign, no jar. The tour costs £' + C.TARGET + '.');
plan.forEach(function (p, i) {
  var t = i + 1;
  var before = { screen: g.where.filter(function (w) { return w === 'screen'; }).length, hatch: g.where.filter(function (w) { return w === 'hatch'; }).length, van: g.where.filter(function (w) { return w === 'van'; }).length };
  console.log('\nSEASON ' + t + ' OF ' + C.SEASONS + ' — PAINT THE SIGN, CHOOSE THE BUTTON. Regulars: ' + before.screen + ' come to the screen' + (before.hatch ? ', ' + before.hatch + ' pay cash at the hatch' : '') + (before.van ? ', ' + before.van + ' get their teas from the van' : '') + '. Jar so far £' + g.jar + ' of £' + C.TARGET + '.');
  console.log('  You paint: ' + M.rungs(p.s1).map(function (x) { return '£' + x; }).join(' / ') + '. Button: ' + (p.box ? 'two boxes they must tick to get past without giving' : 'Continue (they can press past without saying anything)') + '. Press OPEN THE HUT.');
  var s = M.playSeason(g, p.s1, p.box);
  var marks = s.people.map(function (q) { return q.kind === 'gave' ? '£' + q.gift : q.kind === 'ratherGave' ? '(£' + q.gift + ')' : q.kind === 'continued' ? '·' : q.kind === 'ticked' ? (q.lie ? 'LIE' : 'X') + (q.leaves ? '!' : '') : q.kind === 'hatch' ? 'h' : 'v'; });
  console.log('  THE SEASON RUNS: ' + marks.join(' ') + '   [£ gave; (£) gave rather than tick; · pressed past; X ticked No thanks; LIE ticked I\'ve already given; ! will not come back to the screen; h hatch; v van]');
  var sum = 'Season ' + t + ': ' + s.nGivers + ' of ' + s.atScreen + ' gave: £' + s.gifts + ' into the jar' + (s.nRather ? ', ' + s.nRather + ' of them the smallest amount rather than tick a box' : '') + '. ';
  sum += p.box ? s.nTick + ' ticked a box' + (s.nLie ? ' (' + s.nLie + ' of them "I\'ve already given", which was not true)' : '') + '.' : s.nCont + ' pressed Continue.';
  sum += ' The hut took £' + s.hut + '.';
  console.log('  AT REST: ' + sum + ' Jar: £' + g.jar + ' of £' + C.TARGET + '.');
  if (s.newHatch + s.newVan) console.log('  NEXT SEASON WILL SHOW: of the ' + s.nTick + ' who ticked, ' + (s.newHatch + s.newVan) + ' will not come to the screen again: ' + s.newHatch + ' to the hatch (cash, no sign), ' + s.newVan + ' to the van (lost).');
});
var ya = M.yearAfter(g), L = M.ledger(g), b = M.bestPlans(seed);
console.log('\nTHE YEAR AFTER YOU: no sign. The hut took £' + ya.hut + ': ' + ya.atScreen + ' at the screen, ' + ya.atHatch + ' at the hatch, ' + ya.atVan + ' at the van.');
console.log('\nVERDICT: ' + (L.tour ? 'THE GIRLS GO ON TOUR. Jar £' + L.jar + ' of £' + C.TARGET + '.' : 'THE GIRLS STAY HOME: the jar is £' + (C.TARGET - L.jar) + ' short.'));
console.log('  Regulars: ' + L.atScreen + ' still come to the screen, ' + L.atHatch + ' pay at the hatch where no sign reaches them, ' + L.atVan + ' go to the van: £' + (L.atVan * C.CARD) + ' a season the hut will not see again.');
console.log('  The club\'s money over the five seasons and the year after: £' + L.total + ' (jar £' + L.jar + ', hut £' + (L.hut + L.after) + ').');
console.log('  The cheapest way to send the girls with these regulars: ' + (b.tour ? M.planWords(b.tour.plan) + ' → jar £' + b.tour.ledger.jar + ', club £' + b.tour.ledger.total + ', ' + b.tour.ledger.atVan + ' to the van' : 'none'));
console.log('  THE PAPER: at the opera the box multiplied giving by six. The next season, the people who had been made to tick bought a third fewer tickets on the website. Nearly all of them bought at the box office instead.');
