// Calibration check for The Folded Card. Run: node calibration.js  (writes calibration-result.txt)
// Verifies mechanism.js against the paper's reported numbers (Table 1, Table 2, Sect. 3, Sect. 4.2), with explicit
// tolerances; checks the draw's shape over many seeds; sweeps the one price that is ours; and records the ways of playing.
const M = require('./mechanism.js'); const C = M.CONFIG; const fs = require('fs');
const out = []; let fails = 0;
function log(s) { out.push(s); console.log(s); }
function check(name, ok, detail) { if (!ok) fails++; log((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  [' + detail + ']' : '')); }
function stats(xs) { const n = xs.length; const m = xs.reduce((a, b) => a + b, 0) / n; const sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)); const s = xs.slice().sort((a, b) => a - b); return { m, sd, med: s[Math.floor(n / 2)], min: s[0], max: s[n - 1] }; }

log('The Folded Card: calibration of mechanism.js against Huck, Szech & Wenner (2025), EER 174:104965');
log('Date: ' + new Date().toISOString().slice(0, 10) + '. Kind: RECONSTRUCTED (each board is a treatment; each desk an hour drawn from that cell).');
log('');
log('1. Each cell of the tables: 200,000 draws; mean within 0.3, sd within 0.3 (the draw is a normal clipped at 0, with pre-clip parameters solved so the clipped moments are the table\'s), median within 1 where the cell is not skewed');
for (const [k, cell] of Object.entries(C.out)) { const p = M.cellParams(cell); log('  ' + k.padEnd(10) + 'table ' + cell.mean + ' (' + cell.sd + ')  pre-clip normal ' + p.mu.toFixed(2) + ' (' + p.sg.toFixed(2) + ')'); }
const rng = M.makeRng(12345);
for (const [k, cell] of Object.entries(C.out)) {
  const xs = []; for (let i = 0; i < 200000; i++) xs.push(M.drawStrings(rng, cell));
  const s = stats(xs);
  check(k + ': mean ' + s.m.toFixed(2) + ' vs ' + cell.mean, Math.abs(s.m - cell.mean) < 0.3);
  check(k + ': sd ' + s.sd.toFixed(2) + ' vs ' + cell.sd, Math.abs(s.sd - cell.sd) < 0.3);
  const skew = Math.abs(cell.mean - cell.median) > 1.5; // a symmetric draw cannot put the median where a skewed small cell has it
  if (skew) log('NOTE ' + k + ': median ' + s.med + ' vs ' + cell.median + ' (the lab\'s cell is skewed: mean ' + cell.mean + ', median ' + cell.median + '; the draw is symmetric and keeps the mean and sd, so its median sits near the mean. Noted as a divergence.)');
  else check(k + ': median ' + s.med + ' vs ' + cell.median, Math.abs(s.med - cell.median) <= 1);
  check(k + ': all draws in [0, ' + C.maxStrings + ']', s.min >= 0 && s.max <= C.maxStrings, 'min ' + s.min + ' max ' + s.max);
}
log('');
log('2. The mixtures the game builds reproduce the paper\'s aggregate rows (Table 1) and Sect. 3');
const e = {}; for (const b of M.BOARDS) e[b.id] = M.expectedPerHead(b.id);
check('Full Info aggregate: ' + e.shown.strings.toFixed(2) + ' vs 23.44', Math.abs(e.shown.strings - C.aggregates.fullInfo) < 0.3);
check('Info Choice aggregate: ' + e.ask.strings.toFixed(2) + ' vs 24.05 (the game splits lookers half/half by chip where the lab had 35 low and 30 high; tolerance 0.4)', Math.abs(e.ask.strings - C.aggregates.infoChoice) < 0.4);
const recv = (C.out.askHigh.mean + C.out.askLow.mean) / 2;
check('Info Choice receivers: ' + recv.toFixed(2) + ' vs 21.31 (same half/half caveat; tolerance 0.5)', Math.abs(recv - C.aggregates.infoChoiceReceivers) < 0.5);
check('No Info (sealed) ' + e.sealed.strings.toFixed(2) + ' = Table 1, 28.02', Math.abs(e.sealed.strings - 28.02) < 0.01);
check('Fixed 0.55: ' + e.fixed55.strings.toFixed(2) + ' = 24.66', Math.abs(e.fixed55.strings - 24.66) < 0.01);
check('Fixed 0.8: ' + e.fixed80.strings.toFixed(2) + ' = 27.87', Math.abs(e.fixed80.strings - 27.87) < 0.01);
log('');
log('3. The paper\'s comparisons hold in the mechanism\'s expectations (direction and rough size)');
check('sealed beats fixed 55c by ' + (e.sealed.strings - e.fixed55.strings).toFixed(2) + ' strings a desk (paper: 28.02 vs 24.66, p = ' + C.pValues.sealedVsFixed55 + ')', e.sealed.strings - e.fixed55.strings > 3);
check('sealed at least matches a told euro: ' + e.sealed.strings.toFixed(2) + ' vs ' + e.fixed100.strings.toFixed(2) + ' (paper: p = ' + C.pValues.sealedVsKnownHigh + ')', e.sealed.strings >= e.fixed100.strings);
check('sealed beats unfolded card by ' + (e.sealed.strings - e.shown.strings).toFixed(2) + ' (paper: 28.02 vs 23.44, p = ' + C.pValues.noInfoVsFullInfo + ')', e.sealed.strings - e.shown.strings > 4);
check('told euro beats told ten cents by ' + (C.out.shownHigh.mean - C.out.shownLow.mean).toFixed(2) + ' (paper: 26.21 vs 20.67, p = ' + C.pValues.knownHighVsLow + ')', C.out.shownHigh.mean - C.out.shownLow.mean > 5);
check('fixed 80c within 1 of sealed: ' + e.fixed80.strings.toFixed(2) + ' vs ' + e.sealed.strings.toFixed(2) + ' (paper: 27.87 vs 28.78, p = 0.60)', Math.abs(e.fixed80.strings - e.sealed.strings) < 1);
check('refusers out-type lookers: ' + C.out.askAvoid.mean + ' vs ' + recv.toFixed(2) + ' (paper: 30 vs 21.31, p = 0.0002)', C.out.askAvoid.mean - recv > 8);
check('told euro about the same as fixed 55c: ' + e.fixed100.strings.toFixed(2) + ' vs ' + e.fixed55.strings.toFixed(2) + ' (paper: p = ' + C.pValues.fixed100VsFixed55 + ')', Math.abs(e.fixed100.strings - e.fixed55.strings) < 2);
log('');
log('4. Cost per string: sure boards exact; the card about 55 cents (half the room at 1 euro, half at 10 cents)');
for (const id of ['fixed10', 'fixed55', 'fixed80', 'fixed100']) check(id + ' costs ' + (e[id].wages / e[id].strings).toFixed(3), Math.abs(e[id].wages / e[id].strings - M.board(id).wage) < 1e-9);
check('sealed card costs ' + (e.sealed.wages / e.sealed.strings).toFixed(3) + ' a string in expectation', Math.abs(e.sealed.wages / e.sealed.strings - 0.55) < 1e-9);
{ let w = 0, s = 0; for (let i = 1; i <= 2000; i++) { const g = M.newGame(i); const r = M.runDay(g, 'sealed'); w += r.wages; s += r.strings; } check('sealed card over 2,000 days: ' + (w / s).toFixed(3) + ' a string (within 0.01 of 0.55)', Math.abs(w / s - 0.55) < 0.01); }
log('unfolded card costs ' + (e.shown.wages / e.shown.strings).toFixed(3) + '; ask costs ' + (e.ask.wages / e.ask.strings).toFixed(3) + ' (the told-euro half types more, so the card costs a little over 55 cents when seen)');
log('');
log('5. The one price that is ours: for which prices does the sealed card keep the most? (expected euros kept a week)');
let cross = null;
for (const p of [1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 6]) {
  const rows = M.BOARDS.map(b => [b.id, Math.round(M.expectedKept(b.id, p) * C.days)]).sort((a, b) => b[1] - a[1]);
  log('  price ' + p + ': ' + rows.map(r => r[0] + ' ' + r[1]).join(', '));
  if (rows[0][0] === 'sealed' && cross === null) cross = p;
}
check('at the game\'s price (' + C.pricePerString + ') the best board is the sealed card', M.bestBoard().id === 'sealed');
check('the sealed card is the best board from price ' + cross + ' upward; the ten-cent room wins below only because its wages are near zero', cross <= 2);
log('');
log('6. The discovery does not depend on the designer\'s choices: sealed beats every other board on both counts (strings and wages) except ten cents, for any crew and any number of days');
for (const id of ['fixed55', 'fixed80', 'fixed100', 'shown', 'ask']) check('sealed dominates ' + id + ': more strings (' + e.sealed.strings.toFixed(1) + ' vs ' + e[id].strings.toFixed(1) + ') and no dearer a string (0.550 vs ' + (e[id].wages / e[id].strings).toFixed(3) + ')', e.sealed.strings > e[id].strings && e.sealed.wages / e.sealed.strings <= e[id].wages / e[id].strings + 1e-9);
log('  (ten cents is cheaper a string and types less; which keeps more is the price\'s call, section 5)');
log('');
log('6b. Alternative cells the paper also reports: does the ordering survive them?');
{ const keep = JSON.parse(JSON.stringify(C.out));
  const alts = [['sealed = pooled unknown (Table 2: 28.78, sd 8.78)', () => { C.out.sealed = { mean: 28.78, sd: 8.78, median: 28 }; }],
                ['sealed = Info Choice refusers (30.00, sd 9.35)', () => { C.out.sealed = { mean: 30, sd: 9.35, median: 29 }; }],
                ['told euro = Full Info w=1 cell (26.21, sd 8.75)', () => { C.out.fixed100 = { mean: 26.21, sd: 8.75, median: 26 }; }],
                ['told ten cents = Full Info w=0.1 cell (20.67, sd 10.49)', () => { C.out.fixed10 = { mean: 20.67, sd: 10.49, median: 22 }; }]];
  for (const [name, apply] of alts) { apply();
    const ok = ['fixed55', 'fixed80', 'fixed100', 'shown', 'ask'].every(id => { const a = M.expectedPerHead('sealed'), b = M.expectedPerHead(id); return a.strings > b.strings && a.wages / a.strings <= b.wages / b.strings + 1e-9; });
    check(name + ': sealed still dominates the five boards; best board at price ' + C.pricePerString + ' is ' + M.bestBoard().id, ok && M.bestBoard().id === 'sealed');
    for (const k of Object.keys(keep)) C.out[k] = keep[k]; }
}
log('');
log('7. Noise the player sees: how often one sealed day keeps more than one day of another board, by crew size (3,000 seeds)');
for (const crew of [8, 12, 16, 24]) {
  const saved = C.crew; C.crew = crew; const n = 3000; const win = {};
  for (const id of ['fixed55', 'fixed80', 'fixed100', 'shown', 'ask']) win[id] = 0;
  for (let s = 1; s <= n; s++) { const g = M.newGame(s * 31); const r = M.runDay(g, 'sealed'); for (const id of Object.keys(win)) { const q = M.runDay(g, id); if (r.kept > q.kept) win[id]++; } }
  log('  crew ' + crew + ': ' + Object.entries(win).map(([k, v]) => k + ' ' + Math.round(v / n * 100) + '%').join(', '));
  C.crew = saved;
}
check('crew restored to ' + C.crew, C.crew === 16);
log('');
log('8. The draw\'s shape over 1,000 seeds');
{ let red = 0, refusers = [], chipsOk = true, bad = 0, openerRed = 0, sumOk = true;
  for (let s = 1; s <= 1000; s++) {
    const g = M.newGame(s); if (g.opener.cardRed) openerRed++;
    for (const id of ['sealed', 'ask', 'shown', 'fixed55']) {
      const r = M.runDay(g, id);
      if (r.cardRed) red++;
      const reds = r.desks.filter(d => d.chip === 'red').length; if (reds !== C.crew / 2) chipsOk = false;
      if (id === 'ask') refusers.push(C.crew - r.askers);
      for (const d of r.desks) if (!(d.strings >= 0 && d.strings <= C.maxStrings) || isNaN(d.pay)) bad++;
      if (Math.abs(r.revenue - r.wages - r.kept) > 0.011) sumOk = false;
      if (r.strings * C.pricePerString !== r.revenue) sumOk = false;
    }
  }
  check('the card comes up red about half the time: ' + (red / 3000 * 100).toFixed(1) + '%', Math.abs(red / 3000 - 0.5) < 0.03);
  check('the opener\'s card is red about half the time: ' + (openerRed / 10).toFixed(1) + '%', Math.abs(openerRed / 1000 - 0.5) < 0.05);
  check('chips always dealt half red, half black', chipsOk);
  const rs = stats(refusers); check('refusers under ask: mean ' + rs.m.toFixed(2) + ' of 16 (paper: 31.6% = 5.05), min ' + rs.min + ', max ' + rs.max, Math.abs(rs.m - C.crew * C.avoidShare) < 0.2);
  check('no desk outside [0, 60] and no NaN pay', bad === 0);
  check('the day\'s sum in words balances: client paid - you paid = kept, every day', sumOk);
}
log('');
log('9. The verdict and the words');
{ const g = M.newGame(7); for (const id of ['fixed100', 'fixed55', 'shown', 'sealed', 'sealed', 'ask']) M.runDay(g, id);
  const v = M.verdict(g);
  check('best week = sealed every day: ' + v.bestId + ', about ' + v.bestWeek + ' euros', v.bestId === 'sealed' && Math.abs(v.bestWeek - 6 * M.expectedKept('sealed')) < 1);
  check('total kept equals the sum of the days: ' + v.total, Math.abs(v.total - g.days.reduce((a, d) => a + d.kept, 0)) < 1);
  check('the verdict names the day the card was found: "' + v.did + '"', v.did.includes('Thursday'));
  log('  sample day: ' + g.days[3].words);
  log('  fate: ' + v.fate);
  const s = M.makeString(M.makeRng(3), C.openerChars); check('an opener string has ' + C.openerChars + ' characters from the task\'s alphabet: ' + s, s.length === C.openerChars && [...s].every(ch => M.alphabet().includes(ch)));
}
log('');
log('10. Ways of playing (3,000 seeds; the memo\'s table)');
{ const N = 3000; const bestSeen = days => { const by = {}; days.forEach(r => { (by[r.boardId] = by[r.boardId] || []).push(r.kept); }); return Object.entries(by).map(([id, ks]) => [id, ks.reduce((a, b) => a + b, 0) / ks.length]).sort((a, b) => b[1] - a[1])[0][0]; };
  const ways = { 'generous: 1 euro all week': () => 'fixed100', 'thrifty: 10 cents all week': () => 'fixed10', 'fair: 55 cents all week': () => 'fixed55', 'cautious: 80 cents all week': () => 'fixed80', 'transparent: card unfolded all week': () => 'shown', 'kind: card, ask, all week': () => 'ask', 'card player: sealed all week': () => 'sealed',
    'explorer: 55c, 1e, sealed, shown, ask, then best seen': (d, i) => ['fixed55', 'fixed100', 'sealed', 'shown', 'ask'][i] || bestSeen(d), 'bandit: 55c, 1e, sealed, then best seen': (d, i) => ['fixed55', 'fixed100', 'sealed'][i] || bestSeen(d), 'late finder: 1e, 55c, 80c, 10c, sealed, then best seen': (d, i) => ['fixed100', 'fixed55', 'fixed80', 'fixed10', 'sealed'][i] || bestSeen(d), 'sceptic: 1e, 55c, then best seen': (d, i) => ['fixed100', 'fixed55'][i] || bestSeen(d) };
  const res = {};
  for (const [name, ch] of Object.entries(ways)) { const ks = []; for (let s = 1; s <= N; s++) { const g = M.newGame(s * 7919); for (let i = 0; i < 6; i++) M.runDay(g, ch(g.days, i)); ks.push(g.days.reduce((a, r) => a + r.kept, 0)); } const st = stats(ks); res[name] = st; log('  ' + name.padEnd(58) + Math.round(st.m) + ' (sd ' + Math.round(st.sd) + ', ' + Math.round(st.min) + ' to ' + Math.round(st.max) + ')'); }
  check('the sealed-all-week player keeps the most on average', Object.entries(res).sort((a, b) => b[1].m - a[1].m)[0][0].startsWith('card player'));
  check('the generous boss keeps the least on average', Object.entries(res).sort((a, b) => a[1].m - b[1].m)[0][0].startsWith('generous'));
  check('the spread between the best and the worst way is over 1,000 euros a week', Math.max(...Object.values(res).map(r => r.m)) - Math.min(...Object.values(res).map(r => r.m)) > 1000);
}
log('');
log(fails === 0 ? 'ALL CHECKS PASSED' : fails + ' CHECK(S) FAILED');
fs.writeFileSync('calibration-result.txt', out.join('\n') + '\n');
process.exit(fails ? 1 : 0);
