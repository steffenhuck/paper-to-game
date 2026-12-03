// The play loop on placeholder graphics: drives mechanism.js through a session and prints, after each action,
// what changed and where the player stands. node loop.js [n1 n2 ... n7] — default: a plausible stranger.
var M = require('./mechanism.js');
var C = M.CONFIG;
var plan = process.argv.slice(2).map(Number);
if (plan.length !== 7) plan = [8, 12, 12, 14, 25, 0, 10];
var rng = M.makeRng(4242), coins = 0, fell = 0;
console.log('AIM: take each town for the Marshal, paying as few marchers as it takes. Fee ' + C.fee + ', price ' + C.price + ' a marcher.\n');
C.towns.forEach(function (t, i) {
  var fp = M.feelingsParts(t.sigma);
  console.log('TOWN ' + (i + 1) + ' of 7 · ' + M.moodWord(t.sigma) + ' (feelings ' + fp.feelings + ' : fear ' + fp.fear + ') · ' + M.courtsWord(t.rhoD) + ': a marcher who fails gets ' + M.days(t.rhoD) + ' days · the Marshal: ' + M.days(C.rhoA) + ' days for a stay-at-home if the march wins');
  var n = plan[i];
  console.log('  > pay ' + n + ' to march on day one (' + n * C.price + ' coins)');
  var cas = M.cascade(n, t);
  cas.days.forEach(function (d) {
    if (d.day === 0) { console.log('  day 1: ' + d.count + ' in the square (paid)'); return; }
    var fm = M.days(d.fearMarch), fs = M.days(d.fearStay);
    var line = d.tau <= C.valueLo ? 'off the left end' : d.tau > C.valueHi ? 'off the right end' : 'at wish ' + M.days(d.tau) + ' days';
    console.log('  day ' + (d.day + 1) + ': crowd yesterday ' + d.crowdBefore + ' → marching risks ' + fm + ' d, staying ' + fs + ' d → fear pushes ' + (fs > fm ? 'to the square' : fm > fs ? 'home' : 'neither way') + '; line ' + line + ' → ' + d.count + ' in the square');
  });
  var res = M.resolve(cas, rng), book = M.townResult(n, res.success);
  var face = Math.floor(res.roll * C.N) + 1;
  if (cas.status === 'taken') console.log('  RESULT: thirty in the square, the town is taken. +' + C.fee + ' − ' + book.paid + ' = ' + (book.net >= 0 ? '+' : '') + book.net + '. ' + cas.fearMarchers + ' marched against their wish out of fear of the Marshal.');
  else if (cas.status === 'melted') console.log('  RESULT: nobody in the square, the crowd melted. ' + (n ? n + ' go to the cells; −' + book.paid : 'nothing spent') + '. ' + cas.fearStayers + ' who want it gone stayed home out of fear of the courts.');
  else console.log('  RESULT: the crowd stood still at ' + cas.final + ' of 30; a 30-face die shows ' + face + ' → ' + (res.success ? 'taken' : 'held') + '; ' + (book.net >= 0 ? '+' : '') + book.net + '.');
  coins += book.net; if (res.success) fell++;
  console.log('  standing: ' + fell + ' towns fell, ' + coins + ' coins cleared\n');
});
var best = M.bestTotal();
console.log('RECKONING: ' + fell + ' towns fell; cleared ' + coins + ' against a best of about ' + Math.round(best) + '. ' + M.fate(coins, best));
C.towns.forEach(function (t, i) { var ft = M.firstTip(t); console.log('  town ' + (i + 1) + ': ' + (ft !== null ? ft + ' were enough' : M.ownCrowd(t) > 0 ? M.ownCrowd(t) + ' march on their own' : 'no crowd holds') + ' · you paid ' + plan[i]); });
