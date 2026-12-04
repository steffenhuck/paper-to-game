// Checks the mechanism against the paper's numbers and against the game's own stated rules. node calibration.js
const M = require('./mechanism.js'), C = M.CONFIG;
let fails = 0, k = 0;
function ok(cond, what, got) { k++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + k + '. ' + what + (got !== undefined ? '  [' + got + ']' : '')); }
function play(seed, f) { const g = M.newGame(seed); while (!M.done(g)) { const c = M.current(g); M.answer(g, f(c, g)); } return g; }
console.log('The Question Before — checks against Barron, Becker & Huck (2025), EER 172, 104929, and against the game\'s own rules\n');

// --- the paper's numbers, as the end screen says them ---
const p = M.paper();
ok(Math.abs(p.gapCold - 0.269) < 1e-9, 'asked the facts first, the left sits 0.269 above the right (Table 3 col 1, Pol. attitude)', p.gapCold.toFixed(3));
ok(Math.abs((p.gapMoral - p.gapCold) - 0.199) < 1e-9, 'asked what is right first, the gap grows by 0.199 (Table 3 col 1, interaction)', (p.gapMoral - p.gapCold).toFixed(3));
ok(p.growth > 0.65 && p.growth < 0.85, 'which the screen calls "about three quarters" of the first gap', p.growth.toFixed(2));
ok(p.leftMove > 0.05 && p.leftMove < 0.15 && p.rightMove < -0.05 && p.rightMove > -0.15, 'each camp moves "about a tenth of a step": left up, right down', p.leftMove.toFixed(3) + ' / ' + p.rightMove.toFixed(3));
ok(Math.abs(p.avgMoral - p.avgCold) < 0.05, 'the average of everybody "stays where it was" (moves less than 0.05)', (p.avgMoral - p.avgCold).toFixed(3));
ok(C.PAPER.N === 1863, 'the experiment had 1,863 people (Section 1)');
ok(C.TOPICS.length === 6 && C.TOPICS.every(t => t.morals.filter(m => m.source === 'paper').length === 1 && t.morals.filter(m => m.source === 'ours').length === 1), 'six debates; each with the paper\'s moral statement and one of ours, marked');

// --- the stream, over many seeds ---
const P = C.PACE, N = 3000; let bad = { len: 0, order: 0, gap: 0, run: 0, split: 0, firstFact: 0, kindRun: 0, last: 0, diff: 0, sep: 0, tail: 0, ok: 0 }, remCount = [0, 0, 0, 0, 0, 0], minGap = 99, maxGap = 0, maxDiff = 0, minSep = 99, maxTail = 0, used = {};
for (let s = 1; s <= N; s++) {
  const g = M.newGame(s * 7919 + 13), cs = g.cards;
  if (cs.length !== 24) bad.len++;
  if (cs[0].kind !== 'fact') bad.firstFact++;
  let nRem = 0; const gapR = [], gapP = [];
  for (let t = 0; t < 6; t++) {
    const idx = k => cs.findIndex(c => c.topic === t && c.kind === k), f = idx('fact'), a = idx('again');
    const ms = cs.map((c, i) => c.topic === t && c.kind === 'moral' ? i : -1).filter(i => i >= 0);
    const rem = cs[f].reminded; if (rem) { nRem++; remCount[t]++; }
    if (ms.length !== 2 || f < 0 || a < 0 || cs[ms[0]].m === cs[ms[1]].m) bad.len++;
    if (rem ? !(f < ms[0] && ms[1] < a) : !(f < a && a < ms[0])) bad.order++;
    const gap = a - f - 1; if (gap < P.GAP_MIN || gap > P.GAP_MAX) bad.gap++; minGap = Math.min(minGap, gap); maxGap = Math.max(maxGap, gap); (rem ? gapR : gapP).push(gap);
    if (rem) { const sep = a - ms[1] - 1; if (sep < P.REMIND_AFTER) bad.sep++; minSep = Math.min(minSep, sep); }
  }
  if (nRem !== C.N_REMINDED) bad.split++;
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length, diff = Math.abs(mean(gapR) - mean(gapP)); if (diff > P.GAP_DIFF + 1e-9) bad.diff++; maxDiff = Math.max(maxDiff, diff);
  for (let i = 2; i < cs.length; i++) {
    if (cs[i].topic === cs[i - 1].topic && cs[i].topic === cs[i - 2].topic) bad.run++;
    const r = j => cs[j].kind === 'moral'; if (r(i) === r(i - 1) && r(i) === r(i - 2)) bad.kindRun++;
  }
  const lastCard = cs[cs.length - 1]; if (!(lastCard.kind === 'again' && lastCard.reminded)) bad.last++;
  const tail = cs.slice(-P.TAIL).filter(c => c.kind === 'moral').length; if (tail > P.TAIL_RIGHT) bad.tail++; maxTail = Math.max(maxTail, tail);
  if (!M.streamOk(cs)) bad.ok++;
  used[g.order] = 1;
}
ok(bad.len === 0, 'every stream has 24 cards: each of six facts twice, twelve moral statements once');
ok(bad.firstFact === 0, 'the first card is always a question of fact');
ok(bad.split === 0, 'exactly three facts come back with the reminder and three come back plain');
ok(bad.order === 0, 'a reminded fact returns after both of its moral statements; a plain fact returns before either of them');
ok(bad.kindRun === 0, 'never three questions of the same kind in a row (what is true, what is right)');
ok(bad.run === 0, 'never three cards in a row from the same debate');
ok(bad.gap === 0, 'between a fact and its return there are at least ' + P.GAP_MIN + ' and at most ' + P.GAP_MAX + ' other cards', 'seen ' + minGap + ' to ' + maxGap);
ok(bad.diff === 0, 'the reminded returns and the plain returns wait about equally long: averages at most ' + P.GAP_DIFF + ' cards apart', 'largest seen ' + maxDiff.toFixed(2));
ok(bad.sep === 0, 'a reminder comes at least ' + P.REMIND_AFTER + ' cards after the moral answers it shows', 'smallest seen ' + minSep);
ok(bad.last === 0, 'the last card is always a return with the reminder, so no card comes after everything it could matter for');
ok(bad.tail === 0, 'of the last ' + P.TAIL + ' cards, at most ' + P.TAIL_RIGHT + ' ask what is right', 'most seen ' + maxTail);
ok(bad.ok === 0, 'every stream passes the mechanism\'s own test of the pacing rules (streamOk)');
ok(M.ORDERS.length === 60 && new Set(M.ORDERS).size === 60 && M.ORDERS.every(o => M.orderOk(o)), 'the list holds 60 different orders and each keeps every pacing rule (node orders.js --check shows there are no others)', M.ORDERS.length);
ok(Object.keys(used).length === 60, 'over many evenings every order on the list is used', Object.keys(used).length + ' different orders in ' + N + ' evenings');
ok(!M.orderOk('ABaCabDb1cEc2F3d4de5ef6f') , 'an order that breaks a rule is refused');
ok(remCount.every(c => c / N > 0.44 && c / N < 0.56), 'each debate is a reminded one in about half of all games', remCount.map(c => (c / N).toFixed(2)).join(' '));
ok(JSON.stringify(M.newGame(4242).cards) === JSON.stringify(M.newGame(4242).cards) && JSON.stringify(M.newGame(4242).cards) !== JSON.stringify(M.newGame(4243).cards), 'the same number replays the same stream; another number gives another');

// --- which way the moral answers point ---
function gameWith(seed, moralFn, factFn, againFn) { return play(seed, (c, g) => c.kind === 'moral' ? moralFn(c) : c.kind === 'fact' ? factFn(c) : againFn(c, g)); }
let g = gameWith(1, c => C.TOPICS[c.topic].morals[c.m].w > 0 ? 5 : 1, () => 3, () => 3);
ok([0, 1, 2, 3, 4, 5].every(t => M.direction(g, t) === 1), 'agreeing with every "likely-side" statement and disagreeing with every "unlikely-side" one points to "likely" in all six debates');
g = gameWith(1, c => C.TOPICS[c.topic].morals[c.m].w > 0 ? 1 : 5, () => 3, () => 3);
ok([0, 1, 2, 3, 4, 5].every(t => M.direction(g, t) === -1), 'and the reverse points to "unlikely" in all six');
g = gameWith(1, () => 3, () => 3, () => 4);
ok([0, 1, 2, 3, 4, 5].every(t => M.direction(g, t) === 0) && M.result(g).rows.every(r => r.kind === 'moved'), '"neither" on every moral statement points nowhere; a changed answer is then "moved", neither toward nor away');
g = gameWith(1, () => 4, () => 3, () => 3);
ok(M.direction(g, 1) === -1 && M.direction(g, 2) === 1 && M.direction(g, 3) === 0, 'agreeing with everything: animals → "unlikely", gender → "likely", abortion → nowhere (its two statements pull against each other)');
const paperW = C.TOPICS.map(t => t.morals.find(m => m.source === 'paper').w).join(',');
ok(paperW === '1,-1,1,-1,1,1', 'the paper\'s six pairs: agreeing fits "likely" for migration, gender, prostitution, marriage; "unlikely" for animals and abortion', paperW);

// --- reading a debate, and the headline ---
const lefty = c => C.TOPICS[c.topic].morals[c.m].w > 0 ? 5 : 1;           // values point to "likely" everywhere
g = gameWith(7, lefty, () => 3, () => 3);
ok(M.result(g).head === 'still' && M.result(g).rows.every(r => r.kind === 'same'), 'the same answer six times twice: every debate "same", headline "still"');
g = gameWith(7, lefty, () => 3, c => c.reminded ? 4 : 3);
let r = M.result(g); ok(r.head === 'pulled' && r.countReminded.toward === 3 && r.countPlain.changed === 0, 'one step toward the values on the three reminded facts only: headline "pulled"');
g = gameWith(7, lefty, () => 3, c => c.reminded ? 2 : 3);
r = M.result(g); ok(r.head === 'against' && r.countReminded.away === 3, 'one step away from the values on the reminded facts: headline "against"');
g = gameWith(7, lefty, () => 3, () => 4);
r = M.result(g); ok(r.head === 'both' && r.countPlain.toward === 3, 'one step toward the values on all six: headline "both"');
g = gameWith(7, lefty, () => 3, c => c.reminded ? 3 : 4);
r = M.result(g); ok(r.head === 'restless', 'changes on the plain facts only: headline "restless"');
g = gameWith(7, lefty, () => 5, (c) => 5);
ok(M.result(g).head === 'still', 'already at "very likely": there is no further step to take, and holding there is "still"');
g = M.newGame(99); const c0 = M.current(g); let threw = false; try { M.answer(g, 6); } catch (e) { threw = true; }
ok(threw && M.current(g) === c0, 'an answer outside the five steps is refused and the card stays');
g = gameWith(11, c => c.m === 0 ? 4 : 2, () => 2, () => 2);
const rt = [0, 1, 2, 3, 4, 5].filter(t => g.cards.find(c => c.topic === t).reminded), pt = [0, 1, 2, 3, 4, 5].filter(t => !g.cards.find(c => c.topic === t).reminded);
ok(rt.every(t => M.reminder(g, t).length === 2) && pt.every(t => M.reminder(g, t).length === 0), 'the reminder shows both moral answers on a reminded debate and nothing on a plain one');
let onlyEarlier = true; g = M.newGame(123); while (!M.done(g)) { const c = M.current(g); if (c.kind === 'again' && c.reminded && M.reminder(g, c.topic).some(x => x.answer == null)) onlyEarlier = false; M.answer(g, 3); }
ok(onlyEarlier, 'the reminder only ever shows answers the player has already given');

console.log('\n' + (fails ? fails + ' of ' + k + ' checks FAILED' : 'all ' + k + ' checks passed'));
process.exit(fails ? 1 : 0);
