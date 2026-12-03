// Headless calibration check for THE EMPTY BENCH. Runs mechanism.js unchanged against what the paper reports.
const M = require('./mechanism.js'), C = M.CONFIG;
let pass = 0, fail = 0; const out = [];
function chk(name, got, want, tol) { const ok = Math.abs(got - want) <= tol; ok ? pass++ : fail++;
  out.push((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + (+(+got).toFixed(4)) + ', paper ' + want + ' (tol ' + tol + ')'); }
function is(name, cond, note) { cond ? pass++ : fail++; out.push((cond ? 'ok   ' : 'FAIL ') + name + (note ? ': ' + note : '')); }

out.push('== The normalisation: the experiment\'s payoff table (App. C) gives a = .3, b = 1, c = .3 ==');
{ const K = C.cents, base = K.noTrust[0], s = 100;
  chk('performance, normalised', (K.perform[0] - base) / s, 1, 1e-9);
  chk('a: the first mover after an unpunished breach is at -a', -(K.notLiable[0] - base) / s, C.a, 1e-9);
  chk('1 + b: the breacher who is not held liable', (K.notLiable[1] - base) / s, 1 + C.b, 1e-9);
  chk('1 - c: the breacher who is held liable', (K.liable[1] - base) / s, 1 - C.c, 1e-9);
  chk('the first mover is made whole when the breacher is liable', (K.liable[0] - base) / s, 1, 1e-9);
  is('breach is never efficient: b < 1 + a', C.b < 1 + C.a);
  is('the paper\'s assumption a c < b', C.a * C.c < C.b);
  // App. C, medium p: "your expected earnings after a chance move are 85 cents" and "185 cents"
  chk('App. C: the first mover\'s expected earnings after a breach at p = .5', .5 * K.liable[0] + .5 * K.notLiable[0], 85, 1e-9);
  chk('App. C: the second mover\'s expected earnings after a breach at p = .5', .5 * K.liable[1] + .5 * K.notLiable[1], 185, 1e-9);
  const P = M.pay();
  is('the screen\'s payoffs are the normalised ones times 100', P.done[0] === 100 && P.done[1] === 100 && P.heard[0] === 100 && P.heard[1] === 70 && P.walked[0] === -30 && P.walked[1] === 200 && P.none[0] === 0,
    JSON.stringify(P)); }

out.push('== Proposition 1 on a bench of ten, by backward induction on Figure 1 (independent of the mechanism\'s formulas) ==');
{ const lo = C.a / (1 + C.a), hi = C.b / (C.b + C.c);
  chk('the low threshold a/(1+a)', lo, 0.2308, 0.0001); chk('the high threshold b/(b+c)', hi, 0.7692, 0.0001);
  for (let k = 0; k <= 10; k++) {
    const p = k / 10;
    // second mover of type M at his node: perform (1) or breach (chance: p -> 1-c, 1-p -> 1+b); type H never breaches
    const breachM = p * (1 - C.c) + (1 - p) * (1 + C.b) > 1;
    // first mover facing M: enter iff her payoff after M's move beats 0
    const enterM = breachM ? p * 1 + (1 - p) * (-C.a) > 0 : 1 > 0;
    const spe = !enterM ? 'low' : breachM ? 'medium' : 'high';
    is('k = ' + k + ' judges (p = ' + p.toFixed(1) + '): SPE with M is ' + (enterM ? '(T,' : '(not T,') + (breachM ? 'not P)' : 'P)'),
      M.regime(k) === spe && M.sharpRuns(k) === breachM && M.clientsHireSharp(k) === enterM, 'mechanism says ' + M.regime(k));
  }
  is('the experiment\'s p = .1, .5, .9 are low, medium and high (Table 3)', M.regime(1) === 'low' && M.regime(5) === 'medium' && M.regime(9) === 'high');
  is('every client sum and every run sum on screen is a whole number', [...Array(11).keys()].every(k => Number.isInteger(M.clientValue(k)) && Number.isInteger(M.runValue(k)))); }

out.push('== Tables 1 and 2: the evolutionary games (both roles, as the paper sums them) ==');
{ // the paper's Table 1 entries at medium p, and Table 2 at low p, against the mechanism's per-role payoffs
  const role = (p, me, them) => {   // the paper's normalised payoff of type `me` against `them`, as first mover plus as second mover
    const reg = p > C.b / (C.b + C.c) ? 'high' : p > C.a / (1 + C.a) ? 'medium' : 'low';
    const asFirst = them === 'H' ? 1 : reg === 'low' ? 0 : reg === 'medium' ? p - C.a * (1 - p) : 1;
    const asSecond = me === 'H' ? 1 : reg === 'low' ? 0 : reg === 'medium' ? p * (1 - C.c) + (1 - p) * (1 + C.b) : 1;
    return asFirst + asSecond; };
  const p = 0.5, a = C.a, b = C.b, c = C.c;
  chk('Table 1, M vs M: 1 + b - a + p(1 - b + a - c)', role(p, 'M', 'M'), 1 + b - a + p * (1 - b + a - c), 1e-9);
  chk('Table 1, M vs H: 2 + b - p(b + c)', role(p, 'M', 'H'), 2 + b - p * (b + c), 1e-9);
  chk('Table 1, H vs M: 1 - a + p(1 + a)', role(p, 'H', 'M'), 1 - a + p * (1 + a), 1e-9);
  chk('Table 1, H vs H: 2', role(p, 'H', 'H'), 2, 1e-9);
  is('Table 1: M strictly dominates, so M is the unique ESS', role(p, 'M', 'M') > role(p, 'H', 'M') && role(p, 'M', 'H') > role(p, 'H', 'H'));
  chk('Table 2, M vs M', role(0.1, 'M', 'M'), 0, 1e-9); chk('Table 2, M vs H', role(0.1, 'M', 'H'), 1, 1e-9);
  chk('Table 2, H vs M', role(0.1, 'H', 'M'), 1, 1e-9); chk('Table 2, H vs H', role(0.1, 'H', 'H'), 2, 1e-9);
  is('Table 2: H is the unique ESS', role(0.1, 'H', 'H') > role(0.1, 'M', 'H') && role(0.1, 'H', 'M') > role(0.1, 'M', 'M'));
  // the mechanism's second-mover earnings are the paper's second-mover payoffs times 100 (first-mover earnings are equal across types)
  for (const k of [1, 5, 9]) { const e = M.earnings(k), p2 = k / 10;
    chk('k = ' + k + ': the sharp one\'s earnings, times 100', e.S, 100 * (role(p2, 'M', 'H') - (role(p2, 'H', 'H') - 1)), 1e-6); } }

out.push('== Proposition 2: crowding under the mechanism\'s dynamics, from many starting towns ==');
{ let ok = { low: true, medium: true, high: true };
  for (let h0 = 0.05; h0 < 1; h0 += 0.05) for (let k = 0; k <= 10; k++) {
    const r = M.regime(k), h1 = M.nextShare(h0, k);
    if (r === 'low' && !(h1 > h0)) ok.low = false; if (r === 'medium' && !(h1 < h0)) ok.medium = false;
    if (r === 'high' && Math.abs(h1 - h0) > 1e-12) ok.high = false; }
  is('low p: honesty is crowded in every year, from every start', ok.low); is('medium p: honesty is crowded out every year', ok.medium);
  is('high p: no crowding', ok.high);
  const long = (k, h) => { for (let t = 0; t < 400; t++) h = M.nextShare(h, k); return h; };
  is('in the long run at p = .1 only H survives', long(1, 0.1) > 0.999); is('in the long run at p = .5 only M survives', long(5, 0.9) < 0.001);
  chk('at p = .9 the mix stays where it was', long(9, 0.37), 0.37, 1e-12);
  is('crowding in at low p is faster than crowding out at medium p (gap 100 against at most 70)', M.earnings(0).H - M.earnings(0).S > Math.max(...[3,4,5,6,7].map(k => M.earnings(k).S - M.earnings(k).H))); }

out.push('== Table 4 against Table 5, Figure 2 and Table 3 ==');
{ const T = C.table4, subj = { RLLB: 20, RMLB: 28, RHLB: 28, FMLB: 16, RLLH: 34, RMLH: 28 };
  for (const s in T) is('Table 3: ' + s + ' has ' + subj[s] + ' subjects, two per pair, in every round', T[s].rows.every(r => 2 * (r[0] + r[1] + r[2]) === subj[s]));
  const t5 = { noTrust: [40, 38, 29, 34, 27, 35], breach: [17, 12, 16, 11, 14, 8], perform: [12, 19, 24, 24, 28, 26], rate: [.41, .61, .6, .69, .67, .77] };
  const rnd = ['RLLB', 'RMLB', 'RHLB', 'RLLH', 'RMLH'];
  for (let r = 3; r < 9; r++) { const sum = i => rnd.reduce((a, s) => a + T[s].rows[r][i], 0);
    is('Table 5, round ' + (r + 1) + ': no trust, breach, performance', sum(0) === t5.noTrust[r - 3] && sum(1) === t5.breach[r - 3] && sum(2) === t5.perform[r - 3], [sum(0), sum(1), sum(2)].join(', '));
    chk('Table 5, round ' + (r + 1) + ': performance rate', sum(2) / (sum(1) + sum(2)), t5.rate[r - 3], 0.006); }
  // Figure 2, read off the figure (Berkeley efficiency rates); tolerance for reading a printed chart
  const fig2 = { RLLB: [.1, 0, 0, .2, .5, .6, .6, .7, .5], RMLB: [.3, .15, .15, 0, 0, .15, .2, .3, .15], RHLB: [.85, .85, .85, .15, .3, .3, .2, .43, .57] };
  for (const s in fig2) { const e = M.efficiency(s); let worst = 0; e.forEach((v, i) => worst = Math.max(worst, Math.abs(v - fig2[s][i])));
    is('Figure 2 (read off the figure), ' + s + ': every round within .05', worst <= 0.05, 'largest gap ' + worst.toFixed(3)); }
  const eL = M.efficiency('RLLB'), eM = M.efficiency('RMLB'), eH = M.efficiency('RHLB'), avg = (e, a, b) => e.slice(a, b).reduce((x, y) => x + y, 0) / (b - a);
  is('Result 2: in the short run (rounds 1-3) efficiency is highest under the strong court', avg(eH, 0, 3) > avg(eM, 0, 3) && avg(eH, 0, 3) > avg(eL, 0, 3));
  is('Result 2: in the medium term (rounds 4-7) it is highest in the room that had the weak court', avg(eL, 3, 7) > avg(eM, 3, 7) && avg(eL, 3, 7) > avg(eH, 3, 7));
  is('Exhibit A\'s sentence: under the same weak court, the half-court room is never above either other room (rounds 4-9)', [3, 4, 5, 6, 7, 8].every(r => eM[r] <= eL[r] && eM[r] <= eH[r]));
  is('Exhibit A\'s sentence: the strong-court room was robbed in round 4 (efficiency from 6 in 7 to 1 in 7)', eH[2] > 0.85 && eH[3] < 0.15);
  // Result 1: performance rate rises over rounds 4-9 in the aggregate (Table 5) and has no end-game drop
  is('Result 1: the aggregate performance rate peaks in the last round', t5.rate[5] === Math.max(...t5.rate));
  // the fixed-pairs control: cooperation collapses in the last round (end-game effect)
  is('the fixed-pairs session collapses to no performance in round 9', T.FMLB.rows[8][2] === 0 && T.FMLB.rows[7][2] === 8);
  // Table 7 totals
  const t7 = [[7, 0, 3, 10], [6, 1, 7, 14], [9, 0, 5, 14], [6, 3, 8, 17], [5, 0, 9, 14]];
  is('Table 7: rows add up; totals 33, 4, 32, 69', t7.every(r => r[0] + r[1] + r[2] === r[3]) && [0, 1, 2, 3].every((i, j) => t7.reduce((a, r) => a + r[i], 0) === [33, 4, 32, 69][j]));
  chk('Table 7: 53.6% of subjects changed their behaviour', 100 * 37 / 69, 53.6, 0.05); chk('Table 7: 89.2% of these in the predicted direction', 100 * 33 / 37, 89.2, 0.05); }

out.push('== The game: a year, a history, the dice ==');
{ const g = M.newGame('cal');
  is('the record year (one judge) leaves the town at six honest in ten', M.honestCount(g.record.hEnd) === 6 && Math.abs(g.record.hEnd - C.h0) < 1e-9);
  is('the record year: the honest hired, the sharp idle, some went straight', g.record.idle === 10 - g.record.honestStart && g.record.ran === 0 && g.record.honestEnd > g.record.honestStart, g.record.honestStart + ' -> ' + g.record.honestEnd);
  let okSum = true, okTurn = true;
  for (let t = 0; t < 4; t++) { const k = [5, 9, 0, 2][t]; const y = M.sit(g, M.bench(k));
    if (y.kept + y.ran + y.idle !== 10 || y.heard + y.walked !== y.ran) okSum = false;
    if (y.turned.length !== Math.abs(y.honestEnd - y.honestStart)) okTurn = false; }
  is('every year: kept + ran + not hired = 10, heard + walked = ran', okSum); is('the portraits that turn are exactly the change in the count', okTurn);
  let refused = false; try { M.sit(g, M.bench(3)); } catch (e) { refused = true; } is('the closing years refuse a bench other than one judge', refused);
  M.sit(g, M.bench(1)); M.sit(g, M.bench(1)); is('the game ends after six years', g.over && g.years.length === 6);
  let over = false; try { M.sit(g, M.bench(1)); } catch (e) { over = true; } is('no seventh year', over);
  const g2 = M.newGame('x'); let cap = false; try { M.sit(g2, M.bench(6)); } catch (e) { cap = true; } is('the ministry\'s number is a ceiling: six judges refused in year one', cap);
  // the dice: over many cases, the share heard is the share of seats filled
  const d = M.rng('dice'); let n = 0, h = 0; const seats = M.bench(3); for (let i = 0; i < 200000; i++) { n++; if (seats[Math.floor(d() * 10)]) h++; }
  chk('the dice: with 3 judges, the share of cases heard', h / n, 0.3, 0.005);
  const s1 = M.newGame('same'), s2 = M.newGame('same'); const y1 = M.sit(s1, M.bench(5)), y2 = M.sit(s2, M.bench(5));
  is('the same seed replays the same seats', JSON.stringify(y1.folk.map(p => p.seat)) === JSON.stringify(y2.folk.map(p => p.seat)));
  // which seats are filled does not change the odds
  const left = M.newGame('odds'), right = M.newGame('odds'); let hl = 0, hr = 0;
  for (let i = 0; i < 2000; i++) { const a = M.year(0.3, [true, true, true, true, true, false, false, false, false, false], left.draw, 1); const b = M.year(0.3, [false, true, false, true, false, true, false, true, false, true], right.draw, 1); hl += a.heard; hr += b.heard; }
  chk('which five seats are filled does not change how many cases are heard (ratio)', hl / hr, 1, 0.03); }

out.push('== The discovery survives the designer\'s choices ==');
{ const tail = [1, 1];
  const roads = (L, opts) => ({ all: M.path(L.concat(tail), opts), deter: M.path(L.map(c => M.sharpRuns(c) ? 0 : c).concat(tail), opts) });
  const variants = [];
  for (const beta of [0.004, 0.006, 0.01, 0.015, 0.02]) for (const h0 of [0.3, 0.5, 0.6, 0.7]) for (const L of [[5, 9, 6, 3], [9, 5, 6, 3], [3, 6, 9, 5], [5, 5, 5, 5]]) for (const form of ['exp', 'replicator'])
    variants.push({ beta: form === 'replicator' ? beta / 2 : beta, h0, L, form });
  let a = 0, b = 0, c = 0, n = 0;
  for (const v of variants) { const r = roads(v.L, v);
    n++; if (r.all.kept < r.deter.kept) a++;
    const before = (p) => p.h[v.L.length];   // the honest share when the ministry stops paying
    if (before(r.all) < before(r.deter)) b++;
    if (r.all.ran > 0 && r.deter.ran === 0) c++; }
  is('seating every judge offered keeps fewer promises than seating only enough to stop the running, or none', a === n, a + ' of ' + n + ' variants (beta, starting town, order of letters, exponential or replicator)');
  is('...and leaves a less honest town when the ministry stops paying', b === n, b + ' of ' + n);
  is('...and only the first road has promises broken', c === n, c + ' of ' + n);
  // the benchmark roads, for the memo and the verdict
  const R = M.roads();
  out.push('     benchmark roads: seat every judge offered ' + JSON.stringify(R.allJudges) + ': kept ' + R.all.kept + ', ran ' + R.all.ran + ', honest ' + R.all.honest.join(' ') + ' -> ' + R.all.end +
    ' | only enough to stop the running, or none ' + JSON.stringify(R.deterJudges) + ': kept ' + R.deter.kept + ', ran ' + R.deter.ran + ', honest ' + R.deter.honest.join(' ') + ' -> ' + R.deter.end);
  is('benchmark: the trap year (five judges) turns at least one portrait', M.path([5]).end < M.honestCount(C.h0));
  is('benchmark: an empty bench in year one turns at least one portrait back', M.path([0]).end > M.honestCount(C.h0)); }

out.push('', 'passed ' + pass + ', failed ' + fail);
console.log(out.join('\n'));
if (fail) process.exit(1);
