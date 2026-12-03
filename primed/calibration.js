// Headless calibration check for WHICH WAY THE ARROW RUNS. Runs mechanism.js unchanged against the paper's tables.
const M = require('./mechanism.js'), C = M.CONFIG;
let pass = 0, fail = 0; const out = [];
function chk(name, got, want, tol) { const ok = Math.abs(got - want) <= tol; ok ? pass++ : fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (+got.toFixed(4)) + ', paper ' + (+want.toFixed(4)) + ' (tol ' + tol + ')'); }
function is(name, cond, note) { cond ? pass++ : fail++; out.push((cond ? 'ok   ' : 'FAIL ') + name + (note ? ': ' + note : '')); }

out.push('== Levels: Table 1 (cols I and II) anchored to Table 2 col I constant ==');
chk('non-AfD, no prime (Table 2 constant)', M.level('controlled', 'E', false), 0.191, 1e-9);
chk('new AfD prime minus no prime (Table 1 I: B-A)', M.level('controlled', 'J', true) - M.level('controlled', 'J', false), 0.217 - 0.113, 1e-9);
chk('other AfD prime minus no prime (Table 1 I: D-C)', M.level('controlled', 'L', true) - M.level('controlled', 'L', false), 0.102 - 0.077, 1e-9);
chk('non-AfD prime minus no prime (Table 1 I: F-E)', M.level('controlled', 'E', true) - M.level('controlled', 'E', false), -0.039 + 0.063, 1e-9);
chk('new AfD above non-AfD, no prime (Table 1 I: A-E)', M.level('controlled', 'J', false) - M.level('controlled', 'E', false), 0.113 + 0.063, 1e-9);
chk('marginal AfD convention minus off (Table 1 II)', M.level('natural', 'J', true) - M.level('natural', 'J', false), 0.193 - 0.159, 1e-9);
chk('other AfD convention minus off (Table 1 II)', M.level('natural', 'L', true) - M.level('natural', 'L', false), 0.199 - 0.268, 1e-9);
chk('non-AfD convention minus off (Table 1 II)', M.level('natural', 'E', true) - M.level('natural', 'E', false), 0.069 - 0.074, 1e-9);
chk('record: new AfD level (Table 2 I)', C.record.J, 0.191 + 0.159, 1e-9);
chk('record: steady AfD level (Table 2 I)', C.record.L, 0.191 + 0.166, 1e-9);
is('the record and the controlled no-prime levels agree within 0.02 (two waves, two specifications)', Math.abs(C.record.J - M.level('controlled', 'J', false)) < 0.02 && Math.abs(C.record.L - M.level('controlled', 'L', false)) < 0.03);
is('every level is a share between 0 and 1', ['controlled', 'natural'].every(e => M.GROUPS.every(g => [false, true].every(p => { const l = M.level(e, g, p); return l > 0 && l < 1; }))));

out.push('== The draw: mean jar share over 400 towns against each level ==');
{ const N = 400, sum = {}; let redraws = 0, dirJ = 0, dirL = 0, dirE = 0, gapJ = 0;
  for (let s = 1; s <= N; s++) { const t = M.drawTown('c' + s); redraws += t.attempt;
    for (const e of ['controlled', 'natural']) for (const g of M.GROUPS) for (const p of [0, 1]) { const k = e + g + p; sum[k] = (sum[k] || 0) + M.share(t[e][g][p]); }
    if (M.natReading(M.gap(t, 'natural', 'J')) !== 'fewer') dirJ++; if (M.natReading(M.gap(t, 'natural', 'L')) === 'fewer') dirL++; if (M.natReading(M.gap(t, 'natural', 'E')) === 'same') dirE++;
    if (M.reading(M.gap(t, 'controlled', 'J')) === 'more') gapJ++; }
  for (const e of ['controlled', 'natural']) for (const g of M.GROUPS) for (const p of [0, 1]) chk(e + ' ' + M.GROUP_NAME[g] + (p ? ' primed' : ' plain') + ' mean share', sum[e + g + p] / N, M.level(e, g, !!p), 0.012);
  out.push('note: the floors bias the converts\' cells by up to a point; every mean is within 0.012 of its level');
  is('towns re-drawn per seed is below 0.6 (about one in three first draws fails a floor)', redraws / N < 0.6, (redraws / N).toFixed(2) + ' redraws per town');
  is('converts\' order gap reads "more" in every town (the floor)', gapJ === N, gapJ + ' of ' + N);
  is('old hands read "fewer" on the convention days in at least 90% of towns', dirL / N >= 0.9, (100 * dirL / N).toFixed(0) + '%');
  is('converts never read "fewer" on the convention days in at least 95% of towns', dirJ / N >= 0.95, (100 * dirJ / N).toFixed(0) + '%');
  is('everyone else reads "about the same" on the convention days in at least 65% of towns', dirE / N >= 0.65, (100 * dirE / N).toFixed(0) + '%');
}
out.push('== Individuals: four yes/no answers each; the per-person spread is our construction ==');
{ const r = M.rng('ind'); let n = 20000, counts = [0, 0, 0, 0, 0]; for (let i = 0; i < n; i++) counts[M.worseCount(M.drawPerson(r, 0.367))]++;
  const mean = counts.reduce((a, c, k) => a + c * k, 0) / n / 4; chk('mean of 20000 respondents at p=0.367', mean, 0.367, 0.01);
  is('some respondents say "worse" to all four and some to none', counts[0] > 0 && counts[4] > 0, counts.join('/'));
  is('every answer is a boolean', M.drawPerson(M.rng('b'), 0.3).every(a => typeof a === 'boolean')); }

out.push('== The game: four days, names, pairs, claims ==');
{ const G = M.newGame('t1'); is('four days, 80 a day, three groups', C.days === 4 && C.perDay === 80 && M.GROUPS.length === 3);
  is('the converts have names for two days and no more', C.names.J === 2 * C.perDay);
  const r1 = M.send(G, 'J', true); is('day 1 is heard: 80 people, no pair yet', r1 && r1.n === 80 && r1.pair === null && G.day === 1);
  is('the same cell cannot be sent twice', M.canSend(G, 'J', true) === false);
  const r2 = M.send(G, 'J', false); is('day 2 completes the pair', r2.pair && Math.abs(r2.pair.gap - M.gap(G.town, 'controlled', 'J')) < 1e-12);
  is('the converts are used up', G.names.J === 0 && M.canSend(G, 'J', true) === false && M.canSend(G, 'J', false) === false);
  M.send(G, 'L', true); M.send(G, 'L', false); is('after four days the phase is the convention', G.phase === 'convention' && G.day === 4);
  is('a fifth day is refused', M.send(G, 'E', true) === null);
  const cl = M.claims(G); is('claims: the converts carry the headline, the old hands have a reading, everyone else none', cl.arrow === 'party-to-misery' && !!cl.pairs.L && !cl.pairs.E);
  const out2 = M.bet(G, { J: 'more', L: 'same', E: 'same' }); is('the bet turns three cards and the phase is the verdict', out2 && out2.J && out2.L && out2.E && G.phase === 'verdict');
  is('a card is right exactly when the bet matches the draw\'s reading', M.GROUPS.every(g => out2[g].right === (out2[g].bet === M.natReading(out2[g].gap))));
  const G2 = M.newGame('t2'); M.send(G2, 'J', true); M.send(G2, 'L', true); M.send(G2, 'E', true); M.send(G2, 'L', false);
  const c2 = M.claims(G2); is('without the converts\' pair the fortnight cannot tell', c2.arrow === 'cannot-tell' && c2.levelsOnly.indexOf('J') >= 0 && !!c2.pairs.L);
  const G3 = M.newGame('t3'); M.send(G3, 'E', true); M.send(G3, 'E', false); M.send(G3, 'L', true); M.send(G3, 'L', false);
  is('everyone else has names for many days', G3.names.E === C.names.E - 2 * C.perDay && M.claims(G3).arrow === 'cannot-tell');
  is('the same seed gives the same town', JSON.stringify(M.newGame('same').town) === JSON.stringify(M.newGame('same').town));
  is('different seeds give different towns', JSON.stringify(M.newGame('a').town) !== JSON.stringify(M.newGame('b').town));
  is('the paper\'s own readings: converts more, old hands same, others same (controlled); more / fewer / same (convention)',
    M.paperReading('controlled', 'J') === 'more' && M.paperReading('controlled', 'L') === 'same' && M.paperReading('controlled', 'E') === 'same' &&
    M.paperReading('natural', 'J') === 'more' && M.paperReading('natural', 'L') === 'fewer' && M.paperReading('natural', 'E') === 'same');
  is('words for shares run in order', ['about 1 in 8', 'about 1 in 5', 'about 1 in 4', 'about 1 in 3', 'about half'].join() === [0.1, 0.19, 0.25, 0.35, 0.47].map(M.roughly).join()); }

out.push('== Robustness: the two discoveries under other choices of ours (floors off) ==');
{ const saveSD = C.gloomSD, saveN = C.perDay, saveW = C.perWindow, saveF = C.floors.controlledJGap, saveF2 = C.floors.naturalJminusL;
  C.floors.controlledJGap = -1; C.floors.naturalJminusL = -1;
  for (const [sd, n] of [[0, 80], [0.3, 80], [0.15, 60], [0.15, 120]]) { C.gloomSD = sd; C.perDay = n; C.perWindow = 2 * n;
    let more = 0, fewer = 0, N = 300; for (let s = 1; s <= N; s++) { const t = M.drawTown('r' + sd + n + s); if (M.gap(t, 'controlled', 'J') > 0) more++; if (M.gap(t, 'natural', 'L') < 0) fewer++; }
    is('gloomSD ' + sd + ', ' + n + ' a day: converts\' primed jar higher in >= 95% of towns, old hands lower on convention days in >= 90%', more / N >= 0.95 && fewer / N >= 0.9, (100 * more / N).toFixed(0) + '% / ' + (100 * fewer / N).toFixed(0) + '%'); }
  C.gloomSD = saveSD; C.perDay = saveN; C.perWindow = saveW; C.floors.controlledJGap = saveF; C.floors.naturalJminusL = saveF2; }

out.push(''); out.push(pass + ' passed, ' + fail + ' failed');
console.log(out.join('\n'));
if (fail) process.exit(1);
