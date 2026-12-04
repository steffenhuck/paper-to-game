// The play loop on placeholder graphics: one session printed as text, screen by screen, so the loop
// can be read as the stranger before any skin exists.  node loop.js [seed] [barFull barHalf barShut]
var M = require('./mechanism.js');
global.CONFIG = M.CONFIG; global.countKeepers = M.countKeepers;
var S = require('./screens.js');
var seed = parseInt(process.argv[2] || '7', 10);
var bars = { full: parseFloat(process.argv[3] || '0'), half: parseFloat(process.argv[4] || '0'), shut: parseFloat(process.argv[5] || '0.5') };

function line(spring, bar) {
  // the seed line as ascii: 40 cells from bad name to good name; '|' is the bar; o = out, # = in
  var cells = new Array(41).fill(' ');
  spring.farms.forEach(function (f) { var i = Math.round(f.ref * 40); cells[i] = f.ref >= bar ? '#' : 'o'; });
  var b = Math.round(bar * 40); cells[b] = cells[b] === ' ' ? '|' : cells[b];
  return 'bad name [' + cells.join('') + '] good name';
}
function harvestLine(rec) {
  var cells = new Array(41).fill(' ');
  rec.results.forEach(function (r) { var i = Math.round(r.ref * 40); cells[i] = !r.lent ? 'o' : r.outcome === 'paid' ? 'G' : r.outcome === 'caught' ? 'C' : 'R'; });
  return 'bad name [' + cells.join('') + '] good name   (G paid, R ran, C caught, o turned away)';
}
function town(k) { var s = ''; for (var i = 0; i < M.CONFIG.farms; i++) s += i < k ? 'K' : 'r'; return s; }

var g = M.newGame(seed);
console.log('=== START ===');
console.log('SEED ON CREDIT');
console.log('Slide a bar along a line of farms. Every farm above it gets seed. At harvest, see who pays.');
console.log('AIM: End nine seasons with the fullest purse you can.');
console.log('[Begin]');
var lastRegime = null;
while (!M.isOver(g)) {
  var sp = g.spring, regime = sp.regime, bar = bars[regime];
  console.log('\n=== ' + S.springTop(g.season).toUpperCase() + ' · ' + S.springDo() + ' ===');
  if (regime !== lastRegime && lastRegime !== null) console.log('NEWS: ' + S.cutLine(regime));
  lastRegime = regime;
  console.log('COURT: ' + S.courtLine(regime) + '  [' + '■'.repeat(M.CONFIG.regimes[regime].days) + '□'.repeat(10 - M.CONFIG.regimes[regime].days) + ']');
  console.log('MONEY: ' + S.moneyRule());
  console.log('TOWN:  ' + S.townLine(M.countKeepers(g.town)) + '  [' + town(M.countKeepers(g.town)) + ']');
  console.log('LINE:  ' + S.barLine());
  console.log('       ' + line(sp, 0) + '   (bar at the bottom: ' + S.previewLine(M.lentAt(sp, 0).filter(Boolean).length) + ')');
  console.log('  you slide the bar to ' + bar);
  console.log('       ' + line(sp, bar) + '   ' + S.previewLine(M.lentAt(sp, bar).filter(Boolean).length));
  console.log('PURSE: ' + g.purse + '    [Give out seed]');
  var rec = M.playSeason(g, bar);
  console.log('\n--- ' + S.harvestTop(rec).toUpperCase());
  console.log('       ' + harvestLine(rec));
  console.log('       ' + S.harvestGreen(rec));
  console.log('SUM:   ' + S.harvestSum(rec));
  console.log('       [Winter]');
  console.log('\n--- ' + S.winterTop(rec).toUpperCase());
  console.log('RULE:  ' + S.winterRule());
  console.log('SUM:   ' + S.winterSum(rec));
  console.log('       ' + S.winterHeads());
  console.log('TOWN:  ' + S.townAfter(rec) + '  [' + town(rec.keepersAfter) + ']');
  console.log('       [' + (M.isOver(g) ? 'The books' : 'Spring ' + (g.season + 1)) + ']');
}
var yard = M.bestPolicy(100, 0.1);
var v = S.verdict(g, yard);
console.log('\n=== THE BOOKS ===');
console.log(v.headline + ' ' + v.yard);
console.log(v.fate);
v.story.forEach(function (s) { console.log('- ' + s); });
console.log('LESSON: ' + v.lesson);
console.log('PAPER:  ' + v.paper);
console.log('repaid share by season: ' + g.history.map(function (r) { return r.lent ? (r.repaid / r.lent).toFixed(2) : '—'; }).join(' '));
console.log('[Play again] [Replay seed ' + seed + '] [About]');
