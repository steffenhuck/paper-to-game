// Step 2 of the build: the play loop with no skin. Plays a season and prints, after each action, what changed and
// where the player stands, in the words the screen will use. node loop.js
var M = require('./mechanism.js'); var C = M.CONFIG;
var season = M.newSeason(4242);
var NAMES = { cold: 'NOTHING (the cold night)', moral: 'THE MORAL QUESTION', jar: 'MORAL + THE JAR', stranger: 'MORAL + A STRANGER' };
function pos(x) { // where on the 1–5 scale, in words
  if (x < 2.25) return 'unlikely'; if (x < 2.75) return 'between unlikely and neutral'; if (x < 3.1) return 'about neutral';
  if (x < 3.35) return 'a hair past neutral'; if (x < 3.6) return 'a notch past neutral, toward likely'; if (x < 3.85) return 'halfway to likely'; return 'close to likely';
}
function gapWords(cmp, refName) {
  var r = cmp.gap.d / Math.max(0.05, cmp.refGap);
  var size = Math.abs(r) < 0.15 ? 'about the same as' : Math.abs(r) < 0.35 ? 'about a quarter ' + (r > 0 ? 'wider' : 'narrower') + ' than' : Math.abs(r) < 0.6 ? 'about half ' + (r > 0 ? 'wider' : 'narrower') + ' than' : Math.abs(r) < 0.9 ? 'about three quarters ' + (r > 0 ? 'wider' : 'narrower') + ' than' : Math.abs(r) < 1.3 ? 'about twice as ' + (r > 0 ? 'wide' : 'narrow') + ' as' : 'more than twice as ' + (r > 0 ? 'wide' : 'narrow') + ' as';
  var sure = cmp.gap.clear ? 'outside the wobble' : 'inside the wobble: the halos overlap, so it could be luck';
  return 'the gap between the stands is ' + size + ' on ' + refName + ' (' + sure + ')';
}
function read(show) {
  var S = M.stats(season.pools[show.opener]);
  console.log('  BOARD · THE ROOM: ' + S.room.shares.map(function (s) { return Math.round(s * 100) + '%'; }).join(' / ') + ' from very unlikely to very likely; the room\'s average sits ' + pos(S.room.mean) + '.');
  var ref = show.opener !== 'cold' && season.pools.cold.length ? M.stats(season.pools.cold) : null;
  if (ref) { var cmp = M.compare(S, ref); cmp.refGap = ref.gap.mean; console.log('  vs the cold night: the room\'s average is ' + (cmp.avgWord === 'flat' ? 'flat (same as the cold night)' : cmp.avgWord + ' by about ' + Math.abs(cmp.avg.d).toFixed(2))); }
  console.log('  BOARD · BY SEAT: left stands ' + pos(S.left.mean) + '; right stands ' + pos(S.right.mean) + '. ten seats: ' + S.blocks.map(function (b) { return b.mean.toFixed(2); }).join(' '));
  if (ref) console.log('  vs the cold night: left stands ' + (cmp.left.d > 0 ? 'up' : 'down') + ' ' + Math.abs(cmp.left.d).toFixed(2) + ', right stands ' + (cmp.right.d > 0 ? 'up' : 'down') + ' ' + Math.abs(cmp.right.d).toFixed(2) + '; ' + gapWords(cmp, 'the cold night'));
  if (show.opener === 'jar' || show.opener === 'stranger') { if (season.pools.moral.length) { var cm = M.compare(S, M.stats(season.pools.moral)); cm.refGap = M.stats(season.pools.moral).gap.mean; console.log('  vs the moral night: room ' + cm.avgWord + '; ' + gapWords(cm, 'the moral night')); } else console.log('  (no moral-only night yet: this night asked the moral question too, so nothing says which part did what)'); }
  console.log('  BOARD · BY GIVING: gave nothing ' + pos(S.giving[0].mean) + ' / some ' + pos(S.giving[1].mean) + ' / most ' + pos(S.giving[2].mean));
  console.log('  BOARD · BY MORAL ANSWER: ' + (S.moral ? S.moral.map(function (g, i) { return ['str. disagree', 'disagree', 'neutral', 'agree', 'str. agree'][i] + ' ' + (isNaN(g.mean) ? '–' : g.mean.toFixed(2)); }).join(' / ') : 'the cold night never asked the moral question'));
}
function night(opener, room) {
  var n = season.shows.length + 1;
  console.log('\nNIGHT ' + n + ' · opener: ' + NAMES[opener] + ' · room: ' + room + ' (' + C.ROOMS[room] + ' seats) · ' + season.left + ' waiting outside');
  var show = M.runShow(season, opener, room);
  console.log('  ROLL TAPE → ' + show.n + ' came in; ' + season.left + ' still outside. ' + (show.pooled > show.n ? 'The board shows everyone asked this way so far: ' + show.pooled + '.' : ''));
  read(show);
}
night('cold', 'usual'); night('moral', 'usual'); night('jar', 'small'); night('stranger', 'usual'); night('jar', 'small'); night('jar', 'small');
var v = M.verdict(season);
console.log('\nWRAP THE SEASON · found=' + v.found + ' hint=' + v.hint + ' confounded=' + v.confounded + ' seats used ' + v.seatsUsed + ' in ' + v.shows + ' shows');
['moral', 'jar', 'stranger'].forEach(function (o) { var e = v.openers[o]; console.log('  ' + NAMES[o] + ': ' + (e.ran ? e.n + ' seats; vs cold: room ' + e.vsCold.avgWord + ', gap ' + e.vsCold.gapWord + (e.vsMoral ? '; vs moral: room ' + e.vsMoral.avgWord + ', gap ' + e.vsMoral.gapWord : '') : 'never run')); });
