// The play loop on placeholder graphics: boxes and numbers, no DOM. Prints, after each action, what changed and where
// the player now stands, so the loop can be read as the stranger before any skin exists. Run: node loop.js [seed]
const M = require('./mechanism.js'); const C = M.CONFIG;
const seed = parseInt(process.argv[2] || '2026', 10);
const g = M.newGame(seed);
const out = []; const say = s => { out.push(s); console.log(s); };
say('=== START ===  The Folded Card.  Tap a string backwards. Write a wage on the board. Fold a card, or unfold it.');
say('AIM: Write the room\'s pay each morning. Keep the most of what the client pays by Saturday.');
say('[Sit down first]');
say('');
say('=== SIT DOWN ===  Your chip: RED. The card (folded) names the colour that gets 1 euro a string; the other gets 10 cents.  [Look at the card] [Leave it folded]');
g.opener.looked = false; say('> Leave it folded');
const str = M.makeString(g.rng, C.openerChars);
say('Type this backwards, ' + C.openerSeconds + ' seconds:  ' + str + '   keys: ' + [...str].join(' '));
say('> (taps ' + [...str].reverse().join('') + ')  1 string.  > second string half done when the clock runs out.');
say('The card unfolds: ' + (g.opener.cardRed ? 'RED' : 'BLACK') + '.  You had red: ' + (g.opener.cardRed ? '1 euro' : '10 cents') + ' for your string.');
say('In Berlin, in 2013, 95 students sat here with an hour and a magazine. 30 of them chose not to look.  [Run the room]');
say('');
const plan = ['fixed100', 'fixed55', 'shown', 'sealed', 'sealed', 'ask'];
for (let d = 0; d < C.days; d++) {
  say('=== ' + C.dayNames[d].toUpperCase() + ', day ' + (d + 1) + ' of ' + C.days + ' ===  Write today\'s pay on the board.');
  say('boxes: [10c a string] [55c a string] [80c a string] [1 euro a string] [the card: 10c or 1 euro]   (nothing chosen)');
  const id = plan[d]; const b = M.board(id);
  if (b.kind === 'card') { say('> touch [the card]  -> under it: [unfold it now, for all] [folded; ask and you may see it] [folded till six]'); }
  say('> touch [' + b.title + ']  PREVIEW on the board: "' + b.title.toUpperCase() + '"  ' + M.costWords(id) + (b.kind === 'card' ? '  (chips appear on the desks: 8 red, 8 black)' : ''));
  say('> [Open the room]');
  const r = M.runDay(g, id);
  const typing = r.desks.filter(x => x.strings >= 22).length;
  say('  ...the hour runs (' + C.hourSeconds + ' s): ' + typing + ' desks mostly typing, ' + (C.crew - typing) + ' with the magazine out; green counter climbs to ' + Math.round(r.kept));
  say('  desks: ' + r.desks.map(x => (x.chip === 'red' ? 'R' : 'B') + (b.kind === 'card' ? (x.knows ? '!' : '?') : '') + x.strings).join(' '));
  if (b.kind === 'card') say('  SIX O\'CLOCK: the card unfolds: ' + (r.cardRed ? 'RED' : 'BLACK'));
  say('  RESULT: ' + r.words);
  const q = M.deskLine(r, g.rng); if (q) say('  a desk that did not ask: "' + q + '"');
  say('  JARS so far: ' + g.days.map(x => x.name.slice(0, 3) + ' ' + M.board(x.boardId).title.split(' ')[0] + (M.board(x.boardId).kind === 'card' ? '·' + M.board(x.boardId).info : '') + ' ' + Math.round(x.perHead) + '/desk, wages ' + Math.round(x.wages) + ', kept ' + Math.round(x.kept)).join(' | '));
  say('  [' + (d + 1 < C.days ? C.dayNames[d + 1] + ' next' : 'Saturday evening') + ']');
  say('');
}
const v = M.verdict(g);
say('=== VERDICT ===  YOU KEPT ' + v.total.toLocaleString('en-GB') + ' EUROS.');
say('The folded card, sealed every day, keeps about ' + v.bestWeek.toLocaleString('en-GB') + '. ' + (v.gap > 0 ? 'You were ' + v.gap.toLocaleString('en-GB') + ' short of it.' : 'You beat the expected best week.'));
say(v.did); say(v.fate);
say('RULER (strings a desk): yours: ' + v.perBoard.map(p => M.board(p.id).title + ' ' + Math.round(p.perHead)).join('; ') + '   lab: 10c 19 · 55c 25 · 80c 28 · 1 euro 26 · unfolded 23 · ask 24 (refusers 30) · sealed 28');
v.paper.forEach(p => say('  ' + p));
say('[Play again] [How to play] [About]');
require('fs').writeFileSync('loop-log.txt', out.join('\n') + '\n');
