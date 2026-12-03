// Headless calibration check for WHICH WAY THE ARROW RUNS. Runs mechanism.js unchanged against the paper's tables.
const M = require('./mechanism.js'), C = M.CONFIG;
let pass = 0, fail = 0; const out = [];
function chk(name, got, want, tol) { const ok = Math.abs(got - want) <= tol; ok ? pass++ : fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (+got.toFixed(4)) + ', want ' + (+want.toFixed(4)) + ' (tol ' + tol + ')'); }
function is(name, cond, note) { cond ? pass++ : fail++; out.push((cond ? 'ok   ' : 'FAIL ') + name + (note ? ': ' + note : '')); }

out.push('== Levels: Table 1 (cols I and II) anchored to Table 2 col I constant ==');
chk('non-AfD, mood first (Table 2 constant)', M.level('controlled', 'E', false), 0.191, 1e-9);
chk('new AfD, party first minus mood first (Table 1 I: B-A)', M.primeEffect('J'), 0.217 - 0.113, 1e-9);
chk('other AfD, party first minus mood first (Table 1 I: D-C)', M.primeEffect('L'), 0.102 - 0.077, 1e-9);
chk('non-AfD, party first minus mood first (Table 1 I: F-E)', M.primeEffect('E'), -0.039 + 0.063, 1e-9);
chk('new AfD above non-AfD, mood first (Table 1 I: A-E)', M.level('controlled', 'J', false) - M.level('controlled', 'E', false), 0.113 + 0.063, 1e-9);
chk('marginal AfD convention minus other days (Table 1 II)', M.level('natural', 'J', true) - M.level('natural', 'J', false), 0.193 - 0.159, 1e-9);
chk('other AfD convention minus other days (Table 1 II)', M.level('natural', 'L', true) - M.level('natural', 'L', false), 0.199 - 0.268, 1e-9);
chk('non-AfD convention minus other days (Table 1 II)', M.level('natural', 'E', true) - M.level('natural', 'E', false), 0.069 - 0.074, 1e-9);
chk('record: new AfD level (Table 2 I)', C.record.J, 0.191 + 0.159, 1e-9);
chk('record: steady AfD level (Table 2 I)', C.record.L, 0.191 + 0.166, 1e-9);
is('the record and the controlled mood-first levels agree within 0.03 (two waves, two specifications)', Math.abs(C.record.J - M.level('controlled', 'J', false)) < 0.03 && Math.abs(C.record.L - M.level('controlled', 'L', false)) < 0.03);
is('no chance of "worse" leaves [0,1]: lowest level - spread + best news >= 0, highest + spread + worst news <= 1',
  M.level('controlled', 'E', false) - C.spread + C.newsGood[0] >= 0 && M.level('controlled', 'J', true) + C.spread + C.newsBad[1] <= 1 &&
  M.level('natural', 'E', true) - C.spread >= 0 && M.level('natural', 'L', false) + C.spread <= 1);

out.push('== A respondent: the mean number of "worse" answers is 4 x the chance ==');
{ const r = M.rng('person'); let s = 0, n = 40000, mono = true;
  for (let i = 0; i < n; i++) { const p = M.drawPerson(r, 0.3); const a = M.answers(p, 0), b = M.answers(p, 0.104); s += M.worseCount(a) / 4;
    for (let q = 0; q < 4; q++) if (a[q] && !b[q]) mono = false; }
  chk('mean share of "worse" at a mean chance of 0.30', s / n, 0.30, 0.004);
  is('a reminder never turns a "worse" answer of the same person into "not worse"', mono); }

out.push('== Coin days over 400 towns: the bars against the paper\'s levels plus the day\'s news ==');
{ const N = 400; const sums = {}, gaps = { J: 0, L: 0, E: 0 }; let arms = 0, lop = 0, n = 0, newsOK = 0, effOK = true, distinct = true;
  for (let s = 1; s <= N; s++) { const town = M.drawTown('c' + s);
    if (town.news.some(x => x.kind === 'bad') && town.news.some(x => x.kind === 'good')) newsOK++;
    if (new Set(town.news.map(x => x.t)).size !== C.days) distinct = false;
    for (const x of town.news) { const rg = x.kind === 'bad' ? C.newsBad : x.kind === 'good' ? C.newsGood : C.newsQuiet; if (x.effect < rg[0] || x.effect > rg[1]) effOK = false; }
    for (const g of M.GROUPS) { const G = M.newGame('c' + s); const e = M.send(G, g, 'C'); const eff = G.town.news[0].effect;
      sums[g + 'P'] = (sums[g + 'P'] || 0) + e.P.share - eff; sums[g + 'M'] = (sums[g + 'M'] || 0) + e.M.share - eff; gaps[g] += e.gap; arms++; if (e.nP < 28 || e.nM < 28) lop++; n++; } }
  for (const g of M.GROUPS) { chk(M.GROUP_NAME[g] + ', coin day, party-first bar less the news', sums[g + 'P'] / N, M.level('controlled', g, true), 0.008);
    chk(M.GROUP_NAME[g] + ', coin day, mood-first bar less the news', sums[g + 'M'] / N, M.level('controlled', g, false), 0.008);
    chk(M.GROUP_NAME[g] + ', mean coin gap (the news cancels)', gaps[g] / N, M.primeEffect(g), 0.006); }
  is('every town has a bad-news day and a good-news day', newsOK === N);
  is('the four days carry four different headlines', distinct);
  is('every day\'s news effect lies in its kind\'s range', effOK);
  is('a coin day rarely leaves fewer than 28 doors on one side', lop / arms < 0.02, (100 * lop / arms).toFixed(1) + '% of coin days'); }

out.push('== Whole days: the bar is the level plus the news; a pair of days carries the difference in news ==');
{ const N = 400; let sP = 0, sM = 0, err = 0, k = 0;
  for (let s = 1; s <= N; s++) { const G = M.newGame('w' + s); const a = M.send(G, 'J', 'P'), b = M.send(G, 'J', 'M'); const n0 = G.town.news[0].effect, n1 = G.town.news[1].effect;
    sP += a.P.share - n0; sM += b.M.share - n1; const R = M.readGroup(G, 'J'); err += Math.abs(R.mixed.newsPart - (n0 - n1)); k += Math.abs(R.mixed.withoutNews - M.primeEffect('J')); }
  chk('just decided, party first at all doors, less the news', sP / N, M.level('controlled', 'J', true), 0.006);
  chk('just decided, mood first at all doors, less the news', sM / N, M.level('controlled', 'J', false), 0.006);
  chk('the news part of a two-day gap is the difference of the two days\' news', err / N, 0, 1e-12);
  chk('a two-day gap less its news part is near the paper\'s effect (mean distance)', k / N, 0, 0.03); }

out.push('== The convention: bars against Table 1 col II ==');
{ const N = 400, sum = {}; const t = { J: {}, L: {}, E: {} };
  for (let s = 1; s <= N; s++) { const town = M.drawTown('c' + s); for (const g of M.GROUPS) { for (const w of [0, 1]) sum[g + w] = (sum[g + w] || 0) + M.count(town.natural[g][w]).share; const r = M.natRead(town, g); t[g][r] = (t[g][r] || 0) + 1; } }
  for (const g of M.GROUPS) for (const w of [0, 1]) chk('natural ' + M.GROUP_NAME[g] + (w ? ' convention days' : ' other days'), sum[g + w] / N, M.level('natural', g, !!w), 0.004);
  is('the old hands say "worse" less often on the convention days in >= 95% of towns', (t.L.fewer || 0) / N >= 0.95, JSON.stringify(t.L));
  is('everyone else stays about the same in >= 90% of towns', (t.E.same || 0) / N >= 0.90, JSON.stringify(t.E));
  is('the converts never read "fewer" in more than 2% of towns', (t.J.fewer || 0) / N <= 0.02, JSON.stringify(t.J)); }

out.push('== The game: rules ==');
{ const G = M.newGame('rules');
  is('a way that is not P, M or C is refused', M.send(G, 'J', 'X') === null);
  const a = M.send(G, 'J', 'P'); is('a party-first day fills one bar from 80 doors', a.P && !a.M && a.nP === 80 && a.P.total === 320);
  let c = M.claims(G); is('one bar: the week cannot say', c.arrow === 'one-order');
  const b = M.send(G, 'J', 'M'); c = M.claims(G); is('two whole days: a mixed reading', c.arrow === 'mixed' && c.groups.J.mixed.pDays[0] === 0 && c.groups.J.mixed.mDays[0] === 1);
  const d = M.send(G, 'J', 'C'); is('a coin day fills two bars from 80 doors', d.P && d.M && d.nP + d.nM === 80 && d.P.total + d.M.total === 320);
  c = M.claims(G); is('with a coin day the headline rests on the coin day', c.arrow === 'clean-more' || c.arrow === 'clean-little');
  is('the just-decided have names for three days', G.names.J === 0 && !M.canSend(G, 'J', 'C'));
  is('everyone else has names to spare', M.canSend(G, 'E', 'C'));
  M.send(G, 'E', 'C'); is('after four days the phase is the convention', G.phase === 'convention' && M.send(G, 'E', 'C') === null);
  const o = M.bet(G, { J: 'more', L: 'same', E: 'same' }); is('the bet turns three cards and the phase is the verdict', o && G.phase === 'verdict' && M.GROUPS.every(g => typeof o[g].right === 'boolean'));
  is('a card is right exactly when the bet matches the reading', M.GROUPS.every(g => o[g].right === (o[g].came === o[g].bet)));
  const G2 = M.newGame('rules'), G3 = M.newGame('rules2'); const x = M.send(G2, 'J', 'P');
  is('the same seed gives the same town', x.P.worse === a.P.worse && G2.town.news[0].t === G.town.news[0].t);
  is('different seeds give different towns', JSON.stringify(G3.town.news) !== JSON.stringify(G.town.news) || M.send(G3, 'J', 'P').P.worse !== a.P.worse);
  const G4 = M.newGame('never'); for (let i = 0; i < 4; i++) M.send(G4, 'E', 'C'); is('without the just-decided the week cannot say', M.claims(G4).arrow === 'never');
  is('the paper\'s own readings: converts more, old hands same, others same (controlled); more / fewer / same (convention)',
    M.paperReading('controlled', 'J') === 'more' && M.paperReading('controlled', 'L') === 'same' && M.paperReading('controlled', 'E') === 'same' &&
    M.paperReading('natural', 'J') === 'more' && M.paperReading('natural', 'L') === 'fewer' && M.paperReading('natural', 'E') === 'same'); }

out.push('== Robustness: the discovery under other choices of ours ==');
{ function run(mut, label) { const keep = {}; for (const k in mut) { keep[k] = C[k]; C[k] = mut[k]; }
    let more = 0, lfew = 0; const N = 300; for (let s = 1; s <= N; s++) { const G = M.newGame('r' + s); const e = M.send(G, 'J', 'C'); if (e.gap > 0.03) more++; if (M.natGap(G.town, 'L') < 0) lfew++; }
    for (const k in keep) C[k] = keep[k];
    is(label + ': a coin day puts the converts\' party-first bar higher in >= 90% of towns, the old hands lower on convention days in >= 95%', more / N >= 0.90 && lfew / N >= 0.95, Math.round(100 * more / N) + '% / ' + Math.round(100 * lfew / N) + '%'); }
  run({ spread: 0 }, 'no spread between respondents');
  run({ spread: 0.11, newsBad: [0.06, 0.08], newsGood: [-0.08, -0.06] }, 'stronger news');
  run({ newsBad: [0, 0], newsGood: [0, 0], newsQuiet: [0, 0] }, 'no news at all');
  run({ perDay: 60 }, '60 doors a day'); run({ perDay: 120 }, '120 doors a day'); }

out.push(''); out.push(pass + ' passed, ' + fail + ' failed');
console.log(out.join('\n'));
process.exit(fail ? 1 : 0);
