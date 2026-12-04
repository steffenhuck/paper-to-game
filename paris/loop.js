// The play loop on placeholder graphics: prints, after each action, what changed and where the player stands. Read as the stranger.
var M = require('./mechanism.js'); var C = M.CONFIG;
var seed = 17, plan = [7, 5, 9], give = 'star';
var names = { cooks: 'THE GUIDE (the cooks\' restaurants)', star: 'THE GUIDE, with Madame Perrin\'s restaurants in it', club: 'THE STREET-WATCHERS\' BOOK' };
function bars(g) { return g.slice(1).map(function (e) { return e.v + ':' + (e.has ? e.lasted + '/' + e.n + (e.above ? '*' : ' ') : '--  '); }).join(' '); }
console.log('START: Open on the streets where a restaurant pays back its lease. Game #' + seed);
var game = M.newGame(seed);
plan.forEach(function (t, i) {
  var g = M.yearGuide(i);
  console.log('\nYEAR ' + (i + 1) + ' OF 3 — ' + names[C.SOURCES[i]] + '. Still open / listed, by street (* = above the line):');
  console.log('  ' + bars(g));
  console.log('  RULE: a restaurant lasts if street + chef + idea reach 22. You see the street. Chef and idea are luck, 1 to 10 each.');
  console.log('  LINE: a lasting restaurant pays back three leases and a bit, so a street pays if more than 3 in 10 last.');
  console.log('  TAP street ' + t + ': "You would open on streets ' + t + ' to 10: ' + (11 - t) * C.SITES_PER_STREET + ' restaurants, eight on each." Press SIGN THE LEASES.');
  var y = M.playYear(game, t);
  console.log('  WATCH THE FIRST: street ' + y.first.street + ' + chef ' + y.first.chef + ' + idea ' + y.first.concept + ' = ' + y.first.sum + ' -> ' + (y.first.lasted ? 'LASTS (22 or more)' : 'CLOSES (under 22)'));
  console.log('  THE YEAR RUNS: lasted/opened by street: ' + y.streets.filter(function (s) { return s.open; }).map(function (s) { return s.v + ':' + s.lasted + '/' + s.sites.length; }).join(' '));
  console.log('  RESULT: Lasted ' + y.lasted + ' of ' + y.opened + '. The guide said about ' + Math.round(y.promised) + ' would. Leases: ' + y.paid + ' paid, ' + Math.round(y.back) + ' back.');
  if (i === 0) console.log('  REVEAL: the guide\'s chefs: all 6 to 10. Your chefs: ' + y.chefs.join(',') + '. VOICE: the cooks opened those because they had found a good chef; that is why they lasted. Your chef was luck.');
  if (i === 1) console.log('  REVEAL: Madame Perrin\'s 40 restaurants marked with a star: every one still open, on every kind of street. VOICE: she only opens where all three scores add up; her winners made every street look safe.');
  if (i === 2) console.log('  REVEAL: the club\'s restaurants were picked by the street alone, like yours. Nothing was picked for the chef. VOICE: this book was the truth for you.');
});
var ng = ['cooks', 'star', 'club'].map(function (s) { return s + ': ' + bars(M.nieceGuide(s)); });
console.log('\nHANDOVER: your niece judges chefs, not streets. She will open wherever a guide\'s bar is above the line. Read through her eyes (by chef):');
ng.forEach(function (l) { console.log('  ' + l); });
console.log('  TAP: give her "' + give + '"');
var ny = M.playNiece(game, give);
console.log('  HER YEAR: opens at chef ' + ny.naiveT + ' and up: ' + ny.opened + ' restaurants; lasted ' + ny.lasted + '. Leases: ' + ny.paid + ' paid, ' + Math.round(ny.back) + ' back.');
var v = M.verdict(game);
console.log('\nVERDICT: years ' + v.codes.join(', ') + '; niece: ' + v.niece + '. Paid ' + v.paid + ', back ' + Math.round(v.back) + ' (' + (v.net >= 0 ? '+' : '') + Math.round(v.net) + '). A plan of 9 and up every year gets back about ' + Math.round(v.expectedBest) + ' more than it pays; yours about ' + Math.round(v.expectedMine) + '.');
console.log('  TRUTH: ' + v.truth.map(function (t) { return t.v + ':' + Math.round(t.rate * 10) + '/10' + (t.above ? '*' : ''); }).join(' '));
console.log('  PAPER: people shown year one\'s kind of guide opened on about ' + Math.round(C.STUDY.selected * 10) + ' streets in 10; with the star in it about ' + Math.round(C.STUDY.externality * 10) + '; with a book by their own kind about ' + Math.round(C.STUDY.correlated * 10) + '; the right plan is 2 in 10.');
