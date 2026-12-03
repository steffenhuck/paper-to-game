// Plays the mechanism in numbers: the obvious ways of running the fortnight, over many towns, and what each can say.
// Usage: node numbers.js   (writes to stdout; build.py keeps the result in numbers-result.txt)
const M = require('./mechanism.js'), C = M.CONFIG;
const N = 500;
// a design is the four days in order; a bettor is what the player bets on the convention from what they saw
const designs = {
  'Textbook: converts both orders, old hands both orders': [['J', true], ['J', false], ['L', true], ['L', false]],
  'Converts both, everyone else both': [['J', true], ['J', false], ['E', true], ['E', false]],
  'Spreader: one order per group, then the converts again': [['J', true], ['L', true], ['E', true], ['J', false]],
  'Maximiser: go where the gloom is, party first for AfD people': [['J', true], ['J', true], ['L', true], ['L', true]],
  'No control: party first everywhere': [['J', true], ['L', true], ['E', true], ['L', true]],
  'Cautious: the big safe group, both orders': [['E', true], ['E', false], ['E', true], ['E', false]],
  'Old hands only, both orders, twice': [['L', true], ['L', false], ['L', true], ['L', false]],
  'Mood first everywhere (never primes)': [['J', false], ['L', false], ['E', false], ['L', false]]
};
// bets: what a player who reads their own board would bet on the convention
function betFrom(cl) {
  const b = {};
  for (const g of M.GROUPS) {
    const seen = cl.pairs[g];
    if (seen) b[g] = seen;                                   // bet what the prime did to this group in the survey
    else if (cl.pairs.J === 'more' && g === 'L') b[g] = 'more'; // never tested the old hands but saw the converts hit: guess the same
    else b[g] = 'same';
  }
  return b;
}
const lines = [];
lines.push('Ways of playing, over ' + N + ' towns (seeds 1..' + N + '). "Carries the headline" = the converts were heard in both orders and the primed jar was clearly higher (the paper\'s H1).');
lines.push('');
lines.push('design | days used | carries headline | sees old hands shrug | sees others unmoved | mean J gap seen | bets right J/L/E | redraws per town');
for (const name in designs) {
  let carry = 0, shrug = 0, others = 0, used = 0, jg = 0, jgN = 0, rJ = 0, rL = 0, rE = 0, redraw = 0;
  for (let s = 1; s <= N; s++) {
    const G = M.newGame('n' + s); redraw += G.town.attempt;
    for (const [g, p] of designs[name]) { if (M.canSend(G, g, p)) M.send(G, g, p); }
    used += G.day;
    while (G.day < C.days) { // a design that runs out of names fills the day with everyone else, as a real pollster would
      const alt = [['E', true], ['E', false], ['L', true], ['L', false]].find(([g, p]) => M.canSend(G, g, p)); M.send(G, alt[0], alt[1]);
    }
    const cl = M.claims(G);
    if (cl.arrow === 'party-to-misery') carry++;
    if (cl.pairs.L === 'same') shrug++;
    if (cl.pairs.E === 'same') others++;
    if (cl.pairs.J) { jg += M.gap(G.town, 'controlled', 'J'); jgN++; }
    const out = M.bet(G, betFrom(cl));
    if (out.J.right) rJ++; if (out.L.right) rL++; if (out.E.right) rE++;
  }
  const pc = x => (100 * x / N).toFixed(0) + '%';
  lines.push(name + ' | ' + (used / N).toFixed(1) + ' | ' + pc(carry) + ' | ' + pc(shrug) + ' | ' + pc(others) + ' | ' + (jgN ? (jg / jgN).toFixed(3) : '-') + ' | ' + pc(rJ) + '/' + pc(rL) + '/' + pc(rE) + ' | ' + (redraw / N).toFixed(2));
}
lines.push('');
lines.push('What the convention draws show, over the same towns (the town is drawn whatever the design):');
{ const cnt = { J: {}, L: {}, E: {} }; let diff = 0;
  for (let s = 1; s <= N; s++) { const t = M.drawTown('n' + s); for (const g of M.GROUPS) { const r = M.natReading(M.gap(t, 'natural', g)); cnt[g][r] = (cnt[g][r] || 0) + 1; } diff += M.gap(t, 'natural', 'J') - M.gap(t, 'natural', 'L'); }
  for (const g of M.GROUPS) lines.push('  ' + M.GROUP_NAME[g] + ': ' + JSON.stringify(cnt[g]) + '  (paper: ' + M.paperReading('natural', g) + ')');
  lines.push('  mean (converts\' change) - (old hands\' change) on the convention days: ' + (diff / N).toFixed(3) + ' (paper: ' + ((C.natural.J[1] - C.natural.J[0]) - (C.natural.L[1] - C.natural.L[0])).toFixed(3) + ')');
}
lines.push('');
lines.push('Controlled cells, mean share over the towns (paper level in brackets):');
{ const sum = {}; for (let s = 1; s <= N; s++) { const t = M.drawTown('n' + s); for (const g of M.GROUPS) for (const p of [0, 1]) { const k = g + p; sum[k] = (sum[k] || 0) + M.share(t.controlled[g][p]); } }
  for (const g of M.GROUPS) lines.push('  ' + M.GROUP_NAME[g] + ': mood first ' + (sum[g + 0] / N).toFixed(3) + ' (' + M.level('controlled', g, false).toFixed(3) + '), party first ' + (sum[g + 1] / N).toFixed(3) + ' (' + M.level('controlled', g, true).toFixed(3) + ')'); }
console.log(lines.join('\n'));
