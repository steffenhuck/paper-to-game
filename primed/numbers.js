// Ways of playing WHICH WAY THE ARROW RUNS, in numbers. Runs mechanism.js unchanged over 500 towns.
// The question the table answers: can a way of playing get it wrong, and for which reason?
const M = require('./mechanism.js'), C = M.CONFIG;
const N = 500;
const designs = [
  ['Coin throughout: converts, old hands, everyone else, converts again', [['J', 'C'], ['L', 'C'], ['E', 'C'], ['J', 'C']]],
  ['Coin, converts three times, then old hands', [['J', 'C'], ['J', 'C'], ['J', 'C'], ['L', 'C']]],
  ['Whole days: converts party / mood, old hands party / mood', [['J', 'P'], ['J', 'M'], ['L', 'P'], ['L', 'M']]],
  ['Whole days: converts party / mood, everyone else party / mood', [['J', 'P'], ['J', 'M'], ['E', 'P'], ['E', 'M']]],
  ['Whole days first, then the coin: converts party, mood, coin; everyone else coin', [['J', 'P'], ['J', 'M'], ['J', 'C'], ['E', 'C']]],
  ['No control: party first everywhere', [['J', 'P'], ['L', 'P'], ['E', 'P'], ['J', 'P']]],
  ['Mood first everywhere (never reminds)', [['J', 'M'], ['L', 'M'], ['E', 'M'], ['J', 'M']]],
  ['The big safe group only: everyone else, coin, four times', [['E', 'C'], ['E', 'C'], ['E', 'C'], ['E', 'C']]]
];
const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '-';
const lines = [];
lines.push('Ways of playing, over ' + N + ' towns (seeds 1..' + N + ').');
lines.push('"clean headline" = the converts were heard on a coin day and party first was clearly higher (the paper\'s H1).');
lines.push('"mixed" = the converts were heard party first on one day and mood first on another; the reading then carries the two days\' news.');
lines.push('');
lines.push('design | clean headline | converts mixed: reads more / little / fewer | mean |news part| of that gap | others: false "more" | old hands close (clean)');
for (const [name, plan] of designs) {
  let clean = 0, mixedN = 0, mm = 0, ms = 0, mf = 0, newsAbs = 0, falseMore = 0, falseN = 0, lClose = 0, lN = 0;
  for (let s = 1; s <= N; s++) { const G = M.newGame('n' + s); for (const [g, h] of plan) M.send(G, g, h);
    const c = M.claims(G); if (c.arrow === 'clean-more') clean++;
    const J = c.groups.J; if (!J.clean && J.mixed) { mixedN++; if (J.mixed.reading === 'more') mm++; else if (J.mixed.reading === 'same') ms++; else mf++; newsAbs += Math.abs(J.mixed.newsPart); }
    for (const g of ['L', 'E']) { const X = c.groups[g]; const r = X.clean ? X.clean.reading : X.mixed ? X.mixed.reading : null; if (r && !X.clean) { falseN++; if (r === 'more') falseMore++; } }
    if (c.groups.L.clean) { lN++; if (c.groups.L.clean.reading === 'same') lClose++; } }
  lines.push(name + ' | ' + pct(clean, N) + ' | ' + (mixedN ? pct(mm, mixedN) + ' / ' + pct(ms, mixedN) + ' / ' + pct(mf, mixedN) : '-') + ' | ' + (mixedN ? (100 * newsAbs / mixedN).toFixed(1) + ' in 100' : '-') + ' | ' + pct(falseMore, falseN) + ' | ' + pct(lClose, lN));
}
lines.push('');
// a single coin day, by kind: how often each reading comes
{ const tally = { J: {}, L: {}, E: {} }; let gapJ = 0, rep = 0, repN = 0;
  for (let s = 1; s <= N; s++) { for (const g of M.GROUPS) { const G = M.newGame('n' + s); const e = M.send(G, g, 'C'); const r = M.reading(e.gap); tally[g][r] = (tally[g][r] || 0) + 1; if (g === 'J') gapJ += e.gap; }
    const G = M.newGame('n' + s); const a = M.send(G, 'J', 'C'); M.send(G, 'L', 'C'); M.send(G, 'E', 'C'); const b = M.send(G, 'J', 'C'); repN++; if (Math.abs(a.gap - b.gap) < 0.05) rep++; }
  lines.push('One coin day, what the pair reads (paper: converts more, old hands little, everyone else little):');
  for (const g of M.GROUPS) lines.push('  ' + M.GROUP_NAME[g] + ': ' + JSON.stringify(tally[g]));
  lines.push('  mean coin gap for the converts: ' + (gapJ / N).toFixed(3) + ' (paper: ' + M.primeEffect('J').toFixed(3) + ')');
  lines.push('  a second coin day for the converts finds a gap within 5 in 100 of the first: ' + pct(rep, repN)); }
lines.push('');
{ const t = { J: {}, L: {}, E: {} }; let dd = 0;
  for (let s = 1; s <= N; s++) { const town = M.drawTown('n' + s); for (const g of M.GROUPS) { const r = M.natRead(town, g); t[g][r] = (t[g][r] || 0) + 1; } dd += M.natGap(town, 'J') - M.natGap(town, 'L'); }
  lines.push('The convention draws, over the same towns (the town is drawn whatever the design):');
  lines.push('  just decided: ' + JSON.stringify(t.J) + '  (paper: more)');
  lines.push('  long-time: ' + JSON.stringify(t.L) + '  (paper: fewer)');
  lines.push('  everyone else: ' + JSON.stringify(t.E) + '  (paper: same)');
  lines.push('  mean (converts\' change) - (old hands\' change): ' + (dd / N).toFixed(3) + ' (paper: 0.103)'); }
console.log(lines.join('\n'));
