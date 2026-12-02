// Playing it in numbers (build.md section 3): the obvious ways of seating the bench, run against mechanism.js.
const M = require('./mechanism.js'), C = M.CONFIG, L = C.letters, tail = Array(C.closing.years).fill(C.closing.judges);
const ways = {
  'seat every judge offered (more law is better)': L.map(c => c),
  'seat none, ever (the empty bench)': L.map(() => 0),
  'seat enough to stop the running, or none': L.map(c => M.sharpRuns(c) ? 0 : c),
  'seat half of what is offered': L.map(c => Math.floor(c / 2)),
  'seat one or two, never more (a token court)': L.map(c => Math.min(c, 2)),
  'seat three when you can (the lightest court that still gets the sharp hired)': L.map(c => Math.min(c, 3)),
  'seat all, but none after a year that turned the town sharp (learn once)': [5, 9, 0, 0],
  'seat none, but take the nine (deterrence when it is on offer)': [0, 9, 0, 0],
  'seat all of the first two letters, then none': [5, 9, 0, 0],
};
const rows = [];
for (const [n, ks] of Object.entries(ways)) { const r = M.path(ks.concat(tail));
  rows.push(n.padEnd(80) + ' judges ' + JSON.stringify(ks.concat(tail)).padEnd(16) + ' kept ' + String(r.kept).padStart(2) + ' of 60, ran ' + String(r.ran).padStart(2) + ', not hired ' + String(r.idle).padStart(2) + ', honest by year ' + r.honest.join(' ') + ' -> ' + r.end); }
// every option on every letter: what one deviation from the best road costs
const best = M.path([0, 9, 0, 0].concat(tail)).kept, dev = [];
L.forEach((c, t) => { const opts = []; for (let k = 0; k <= c; k++) { const ks = [0, 9, 0, 0]; ks[t] = k; opts.push(k + ':' + M.path(ks.concat(tail)).kept); } dev.push('year ' + (t + 1) + ' (up to ' + c + '): ' + opts.join('  ')); });
console.log(rows.join('\n') + '\n\nOne letter changed from the road [0, 9, 0, 0] (kept ' + best + '), kept over six years for each choice:\n' + dev.join('\n'));
