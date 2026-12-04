// Checks the mechanism against the two papers' numbers and against the game's own stated rules. node calibration.js
const M = require('./mechanism.js'), C = M.CONFIG;
let fails = 0, k = 0;
function ok(cond, what, got) { k++; if (!cond) fails++; console.log((cond ? 'ok   ' : 'FAIL ') + k + '. ' + what + (got !== undefined ? '  [' + got + ']' : '')); }
console.log('The Evil Host (third build; file name the-question-before.html) — checks against Barron, Becker & Huck (2025) [B], Young et al. (2026) [Y], and the game\'s own rules\n');

// --- [B]'s numbers, as the end screen says them ---
const p = M.paper();
ok(Math.abs(p.gapCold - 0.269) < 1e-9, '[B] asked the facts first, the left sits 0.269 above the right (Table 3 col 1, Pol. attitude)', p.gapCold.toFixed(3));
ok(Math.abs((p.gapMoral - p.gapCold) - 0.199) < 1e-9, '[B] asked what is right first, the gap grows by 0.199 (Table 3 col 1, interaction)', (p.gapMoral - p.gapCold).toFixed(3));
ok(p.growth > 0.65 && p.growth < 0.85, '[B] which the screen calls "about three quarters" of the first gap', p.growth.toFixed(2));
ok(p.leftMove > 0.05 && p.leftMove < 0.15 && p.rightMove < -0.05 && p.rightMove > -0.15, '[B] each camp moves "about a tenth of a step": left up, right down', p.leftMove.toFixed(3) + ' / ' + p.rightMove.toFixed(3));
ok(Math.abs(p.avgMoral - p.avgCold) < 0.05, '[B] the average of everybody "stays where it was" (moves less than 0.05)', (p.avgMoral - p.avgCold).toFixed(3));
ok(C.PAPER.N === 1863 && C.PAPER.H2B_SLOPE === 0.034 && C.PAPER.H2B_P === 0.759, '[B] 1,863 people; Hypothesis 2b slope 0.034, p = 0.759');

// --- [Y]'s numbers and the heat levels ---
const fig6 = {}; C.YOUNG.FIG6.forEach(r => fig6[r[0]] = r[1]);
ok(C.YOUNG.FIG6.length === 14 && fig6['Abortion justifiable'] === 1.72 && fig6['Pro-Inequality'] === 0.22, '[Y] Figure 6 has 14 items, from abortion (1.72) down to income equality (0.22)');
const fromY = C.DEBATES.filter(D => D.heatFrom === 'Y'), ours = C.DEBATES.filter(D => D.heatFrom === 'ours');
ok(fromY.length === 9 && fromY.every(D => fig6[D.dItem] === D.d), 'nine debates carry a number from [Y] Figure 6, and each number is the figure\'s for the item named');
ok(fromY.every(D => M.heatOf(D.d) === D.heat), 'their heat follows the cut: 1.0 and above hot, 0.3 up to 1.0 medium, below 0.3 mild', fromY.map(D => D.key + ' ' + D.d + ' ' + D.heat).join('; '));
ok(ours.length === 3 && ours.map(D => D.key).join() === 'migration,animals,gender', 'three debates have no item in [Y]: migration, animals, women and men');
const anchors = C.DEBATES.filter(D => D.heatFrom === 'Y' && D.sdValues), lo = Math.min(...anchors.map(D => D.sdValues)), hi = Math.max(...anchors.map(D => D.sdValues));
ok(anchors.length === 3 && anchors.every(D => D.heat === 'hot'), 'the three debates both papers share (abortion, prostitution, same-sex marriage) are all hot in [Y]');
ok(ours.every(D => (D.sdValues >= lo && D.sdValues <= hi) ? D.heat === 'hot' : D.heat === 'medium'), 'our reading of [B] Fig. 3(b): a spread of moral answers inside the range of those three is hot, below it is medium', ours.map(D => D.key + ' ' + D.sdValues + ' ' + D.heat).join('; ') + '; range ' + lo + '–' + hi);
const heatCount = { hot: 0, medium: 0, mild: 0 }; C.DEBATES.forEach(D => heatCount[D.heat]++);
ok(C.DEBATES.length === 12 && heatCount.hot === 4 && heatCount.medium === 4 && heatCount.mild === 4, 'twelve debates: four hot, four medium, four mild');
ok(C.DEBATES.slice(0, 6).every(D => D.fact.source === 'B' && D.morals[0].source === 'B' && D.morals[1].source === 'ours') && C.DEBATES.slice(6).every(D => D.fact.source === 'ours' && D.morals.length === 1 && D.morals[0].source === 'Y'),
  'six debates are [B]\'s (fact and first moral statement; a second moral statement of ours); six take their moral statement from [Y]\'s survey items and an invented fact');

// --- the deck and the deal ---
const deck = M.deck();
ok(deck.length === 36 && new Set(deck.map(c => c.id)).size === 36, 'the deck has 36 different cards', deck.length);
ok(deck.filter(c => c.kind === 'fact').length === 12 && deck.filter(c => c.kind === 'moral').length === 18 && deck.filter(c => c.kind === 'stunt').length === 2 && deck.filter(c => c.kind === 'chat').length === 4, '12 questions of fact, 18 moral questions, the jar and the stranger, 4 cards of small talk');
const N = 4000; let bad = { size: 0, overlap: 0, heat: 0, pairs: 0, stunt: 0, twelfth: 0, bestOrder: 0, dup: 0 }, twelfth = { single: 0, second: 0, chat: 0 }, complete = new Array(12).fill(0), inHand1 = new Array(12).fill(0), bestTotals = {}, minBest = 99, maxBest = 0;
for (let s = 1; s <= N; s++) {
  const g = M.newGame(s * 7919 + 13), ids = [new Set(g.hands[0].map(c => c.id)), new Set(g.hands[1].map(c => c.id))];
  if (g.hands.some(h => h.length !== C.HAND) || ids.some(x => x.size !== C.HAND)) bad.size++;
  if ([...ids[0]].some(id => ids[1].has(id))) bad.overlap++;
  const st = g.hands.map(h => h.filter(c => c.kind === 'stunt').map(c => c.id).join());
  if (!(st.sort().join() === 'jar,stranger')) bad.stunt++;
  g.hands.forEach((h, hi) => {
    const ds = {}; h.forEach(c => { if (c.debate != null) (ds[c.debate] = ds[c.debate] || []).push(c.kind); });
    const keys = Object.keys(ds).map(Number), comp = keys.filter(t => ds[t].includes('fact') && ds[t].includes('moral'));
    if (comp.length !== C.PAIRS) bad.pairs++;
    comp.forEach(t => complete[t]++); if (hi === 0) keys.forEach(t => inHand1[t]++);
    const hc = { hot: 0, medium: 0, mild: 0 }; keys.forEach(t => hc[C.DEBATES[t].heat]++);
    if (hc.hot > 2 || hc.medium > 2 || hc.mild > 2 || keys.length < 5) bad.heat++;
    const single = keys.filter(t => ds[t].length === 1).length, second = keys.filter(t => ds[t].length === 3).length, chat = h.filter(c => c.kind === 'chat').length;
    if (single + second + chat !== 1) bad.twelfth++; else twelfth[single ? 'single' : second ? 'second' : 'chat']++;
    const b = M.best(h); bestTotals[b.total] = (bestTotals[b.total] || 0) + 1; minBest = Math.min(minBest, b.total); maxBest = Math.max(maxBest, b.total);
    if (b.order !== 3 * C.ORDER.immediate) bad.bestOrder++;
  });
}
ok(bad.size === 0, 'each hand has twelve different cards');
ok(bad.overlap === 0, 'no card of the first hand is in the second hand');
ok(bad.pairs === 0, 'each hand holds exactly five debates complete: the fact and a moral question');
ok(bad.heat === 0, 'no hand holds more than two hot, two medium or two mild debates');
ok(bad.stunt === 0, 'one hand holds the charity jar and the other holds the stranger');
ok(bad.twelfth === 0, 'the twelfth card is a single card of a sixth debate, a second moral question, or small talk', JSON.stringify(twelfth));
ok(bad.bestOrder === 0, 'the best show of every hand is three facts each asked just after its own moral question (18 order points)');
ok(minBest >= 24 && maxBest <= 32, 'the best show of a hand makes between 24 and 32 points', Object.keys(bestTotals).map(t => t + ':' + (bestTotals[t] / (2 * N) * 100).toFixed(0) + '%').join(' '));
ok(complete.every(c => c / N > 0.75 && c / N < 0.92) && inHand1.every(c => c / N > 0.40 && c / N < 0.60), 'every debate is dealt complete about equally often, and lands in the first hand about half the time', complete.map(c => (c / N).toFixed(2)).join(' '));
ok(JSON.stringify(M.newGame(4242).hands) === JSON.stringify(M.newGame(4242).hands) && JSON.stringify(M.newGame(4242).hands) !== JSON.stringify(M.newGame(4243).hands), 'the same number deals the same two hands; another number deals others');

// --- the points ---
const f = t => M.factCard(t), m = (t, i) => M.moralCard(t, i || 0), key = k2 => C.DEBATES.findIndex(D => D.key === k2);
const jar = deck.find(c => c.id === 'jar'), stranger = deck.find(c => c.id === 'stranger'), chat = deck.find(c => c.id === 'chat0');
const A = key('abortion'), P = key('prostitution'), S = key('marriage'), MI = key('migration'), AN = key('animals'), G = key('gender'), I = key('incomes'), O = key('ownership'), W = key('welfare'), CO = key('competition'), BR = key('bribes'), L = key('leader');
let s = M.scoreShow([m(A), f(A), m(P), f(P), m(S), f(S)]);
ok(s.issue === 18 && s.order === 18 && s.total === 36, 'three hot pairs, each moral question just before its fact: 18 issue + 18 order = 36', s.issue + '+' + s.order);
s = M.scoreShow([m(I), f(I), m(O), f(O), m(W), f(W)]);
ok(s.issue === 0 && s.order === 18, 'three mild pairs, back to back: 0 issue + 18 order', s.issue + '+' + s.order);
s = M.scoreShow([f(A), f(P), f(S), f(MI), f(AN), f(G)]);
ok(s.issue === 14 && s.order === 0, 'six facts asked cold (four hot, two medium debates): 14 issue points, no order points', s.issue + '+' + s.order);
s = M.scoreShow([m(A), m(P), m(S), f(A), f(P), f(S)]);
ok(s.order === 9 && s.events.slice(3).every(e => e.orderWhy === 'earlier'), 'three moral questions, then their three facts in the same order: no fact has its own moral question just before it, so each gets 3', s.events.map(e => e.order).join(','));
s = M.scoreShow([m(A), m(P), m(S), f(S), f(P), f(A)]);
ok(s.order === 6 + 3 + 3 && s.events[3].orderWhy === 'immediate', 'the same with the facts turned round: the one fact that follows its own moral question directly gets 6', s.events.map(e => e.order).join(','));
s = M.scoreShow([f(A), m(A), f(P), m(P), jar, chat]);
ok(s.order === 0 && s.events[1].orderWhy === 'late' && s.events[0].orderWhy === 'cold', 'a moral question after its fact comes too late: no order points', s.events.map(e => e.orderWhy).join(','));
s = M.scoreShow([m(A, 0), m(A, 1), f(A), jar, stranger, chat]);
ok(s.issue === 9 && s.order === 6 && s.events[1].orderWhy === 'second', 'two moral questions on one debate: each card scores its issue points, but the fact still gets 6 for the order, not more', s.issue + '+' + s.order);
ok(s.events[3].order === 0 && s.events[4].order === 0 && s.events[5].order === 0 && s.events[3].issue === null, 'the jar, the stranger and small talk score nothing');
s = M.scoreShow([m(A), jar, f(A), m(BR), f(L), f(BR)]);
ok(s.events[2].orderWhy === 'earlier' && s.events[5].orderWhy === 'earlier' && s.events[4].orderWhy === 'cold', 'a moral question helps only the fact of its own debate, and "just before" means the very last card', s.events.map(e => e.orderWhy).join(','));
ok(s.events[0].used === true && s.events[3].used === true && M.scoreShow([m(A), jar, chat, f(P), m(P), stranger]).events[0].used === false, 'a moral question is marked as used only if its fact came later');
ok(C.ORDER.immediate + 2 * C.ISSUE.mild > C.ISSUE.hot && C.ORDER.immediate + 2 * C.ISSUE.mild >= 2 * C.ISSUE.hot, 'a mild pair played back to back (6) beats a hot card played alone (3) and is worth as much as two hot cards in the wrong order (6)');

// --- the best show, and playing ---
let worse = 0, tried = 0;
for (let sd = 1; sd <= 150; sd++) { const g = M.newGame(sd), rand = M.rng(sd + 99); g.hands.forEach(h => { const b = M.best(h); for (let r = 0; r < 40; r++) { tried++; if (M.scoreShow(M.shuffle(h, rand).slice(0, 6)).total > b.total) worse++; } }); }
ok(worse === 0, 'no random show beats the best show the mechanism reports', tried + ' shows tried');
let g = M.newGame(77), h0 = M.hand(g), threw = 0;
try { M.play(g, h0.slice(0, 5).map(c => c.id)); } catch (e) { threw++; }
try { M.play(g, [h0[0].id, h0[0].id, h0[1].id, h0[2].id, h0[3].id, h0[4].id]); } catch (e) { threw++; }
try { M.play(g, ['nope', h0[0].id, h0[1].id, h0[2].id, h0[3].id, h0[4].id]); } catch (e) { threw++; }
ok(threw === 3 && M.round(g) === 0, 'a show with five cards, with a card twice, or with a card not in the hand is refused');
const b0 = M.best(h0); let r0 = M.play(g, b0.cards.map(c => c.id));
ok(r0.total === b0.total && M.round(g) === 1 && M.hand(g) === g.hands[1], 'playing the best show makes the best total, and the second hand follows');
M.play(g, M.best(M.hand(g)).cards.map(c => c.id));
ok(M.done(g) && M.result(g).head === 'master' && M.result(g).total === M.result(g).bestTotal, 'the best show twice: headline "master"');
{ const g3 = M.newGame(78); M.play(g3, M.hand(g3).slice(0, 6).map(c2 => c2.id)); M.play(g3, M.best(M.hand(g3)).cards.map(c2 => c2.id));
  ok(M.result(g3).head === 'master', 'any six cards in the first show and the best show in the second: headline "master" (the headline reads the second show)'); }
function playWith(seed, pick) { const g2 = M.newGame(seed); while (!M.done(g2)) M.play(g2, pick(M.hand(g2)).map(c => c.id)); return M.result(g2); }
const duds = h => h.filter(c => c.debate == null), rank = { hot: 0, medium: 1, mild: 2 };
let r = playWith(5, h => { const pairs = pairsOf(h).sort((a, b2) => rank[C.DEBATES[b2[0].debate].heat] - rank[C.DEBATES[a[0].debate].heat]); return [].concat(...pairs.slice(0, 3)); });
ok(r.head === 'order', 'the three coolest pairs, back to back, twice: headline "order" (the order found, the issues not)', r.issue + '/' + r.bestIssue + ' issue, ' + r.order + '/' + r.bestOrder + ' order');
r = playWith(5, h => { const pairs = pairsOf(h).sort((a, b2) => rank[C.DEBATES[a[0].debate].heat] - rank[C.DEBATES[b2[0].debate].heat]).slice(0, 3); return pairs.map(p2 => p2[1]).concat(pairs.map(p2 => p2[0])); });
ok(r.head === 'issues', 'the three hottest debates, each fact before its moral question, twice: headline "issues"', r.issue + '/' + r.bestIssue + ' issue, ' + r.order + '/' + r.bestOrder + ' order');
r = playWith(5, h => { const pairs = pairsOf(h).sort((a, b2) => rank[C.DEBATES[b2[0].debate].heat] - rank[C.DEBATES[a[0].debate].heat]); return duds(h).concat(pairs.map(p2 => p2[1])).slice(0, 6); });
ok(r.head === 'harmless', 'duds and cold facts on the coolest debates, twice: headline "harmless"', r.issue + '/' + r.bestIssue + ' issue, ' + r.order + '/' + r.bestOrder + ' order');
function pairsOf(h) { const out = []; h.filter(c => c.kind === 'fact').forEach(fc => { const mc = h.find(c => c.kind === 'moral' && c.debate === fc.debate); if (mc) out.push([mc, fc]); }); return out; }

console.log('\n' + (fails ? fails + ' of ' + k + ' checks FAILED' : 'all ' + k + ' checks passed'));
process.exit(fails ? 1 : 0);
