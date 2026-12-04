// Calibration check for The Mind Reader. Run: node calibration.js  (writes calibration-result.txt)
// Checks the mechanism against the paper's printed numbers, then plays the obvious ways of playing against it.
var M = require('./mechanism.js'), C = M.CONFIG, fs = require('fs');
var out = [], fails = 0;
function line(s) { out.push(s); console.log(s); }
function check(name, ok, detail) { if (!ok) fails++; line((ok ? 'PASS ' : 'FAIL ') + name + (detail ? '  [' + detail + ']' : '')); }
function pct(x) { return (100 * x).toFixed(1); }

line('The Mind Reader: calibration against Hipp, Leshchenko & Sauermann (2026), Social Problems, doi:10.1093/socpro/spaf080');
line('Kind: reconstructed. Numbers read off the printed values in Figure 1 (only the PDF was available).');
line('');

// 1. Figure 1 rows are percentages that sum to about 100 (rounding) and every row has a printed N.
line('1. The record as transcribed');
C.tasks.forEach(function (t) {
  var sm = t.m[0] + t.m[1] + t.m[2], sw = t.w[0] + t.w[1] + t.w[2];
  check('Fig. 1 row sums to ~100: ' + t.id, Math.abs(sm - 100) <= 2 && Math.abs(sw - 100) <= 2, 'men ' + sm + ', women ' + sw);
});
check('21 tasks, as the paper\'s instrument (p. 6)', C.tasks.length === 21);
check('4 categories, as p. 6 (daily, leisure, irregular, children)', Object.keys(C.groups).length === 4);
line('');

// 2. Figure 2 reproduced from Figure 1: the average over the 14 non-children tasks, each respondent group.
line('2. Figure 2 from Figure 1 (average of the 14 tasks not about children, including the two kept out of the deck)');
var nonChild = C.tasks.filter(function (t) { return t.group !== 'children'; });
check('14 non-children tasks', nonChild.length === C.nonChildTasks, nonChild.length);
['m', 'w'].forEach(function (k, i) {
  var avg = [0, 1, 2].map(function (j) { return nonChild.reduce(function (s, t) { return s + t[k][j]; }, 0) / nonChild.length; });
  var target = i === 0 ? C.fig2.men : C.fig2.women;
  var name = i === 0 ? 'men' : 'women';
  avg.forEach(function (v, j) {
    check('Fig. 2 ' + name + ' ' + ['him', 'both', 'her'][j] + ' = ' + target[j] + '% (tolerance 1.5)', Math.abs(v - target[j]) <= 1.5, 'from Fig. 1 rows: ' + v.toFixed(1));
  });
});
line('');

// 3. The paper's sentences (p. 8-9).
line('3. The paper\'s own statements');
var menBothModal = C.tasks.filter(function (t) { return t.m[1] >= t.m[0] && t.m[1] >= t.m[2]; }).length;
var womenHerModal = C.tasks.filter(function (t) { return t.w[2] >= t.w[0] && t.w[2] >= t.w[1]; }).length;
// The paper counts 17 of 21 for each. The printed, rounded numbers give 15 (men) and 16 (women): repairs is a 44/44 tie for men and
// 41/41 for women, children's health is 46 her against 45 both for men, tradespeople 40 both against 39 him for women. Within rounding.
check('men: "both" is the commonest answer for 17 of 21 tasks (p. 8); from the rounded figure, 15 to 17', menBothModal >= 15 && menBothModal <= 17, menBothModal + ' from printed numbers; ties at repairs, health');
check('women: "her" is the commonest answer for 17 of 21 tasks (p. 8); from the rounded figure, 16 to 17', womenHerModal >= 16 && womenHerModal <= 17, womenHerModal + ' from printed numbers; tie at repairs');
['bills', 'repairs', 'purchases'].forEach(function (id) {
  var t = M.taskById(id), meM = M.dist(t, 'husband')[0], meW = M.dist(t, 'wife')[0];
  check('both sexes claim ' + id + ' themselves about equally (p. 9): "me" within 5 points', Math.abs(meM - meW) <= 0.05, 'husbands ' + pct(meM) + '%, wives ' + pct(meW) + '%');
});
check('repairs: only task where both sexes say mostly him among the visible-work mirrors (p. 10) - mental: men him 44, women him 18', M.taskById('repairs').m[0] === 44 && M.taskById('repairs').w[0] === 18);
check('men see partner primarily responsible for gifts and children\'s clothing/playdates/health (p. 8)', ['gifts', 'kidsclothes', 'playdates', 'health'].every(function (id) { var t = M.taskById(id); return t.m[2] >= t.m[1]; }));
line('');

// 4. The draw: over many decks, each task's answer shares match Figure 1 (sampling tolerance), for each sex.
line('4. The draw over 3000 decks (24000 cards): answer shares per task and sex against Figure 1');
var N = 3000, tally = {}, sexCount = { husband: 0, wife: 0 }, parentCount = 0, cards = 0;
C.tasks.forEach(function (t) { tally[t.id] = { husband: [0, 0, 0], wife: [0, 0, 0] }; });
for (var s = 1; s <= N; s++) {
  M.dealDeck(s).forEach(function (c) {
    cards++; sexCount[c.sex]++; if (c.parent) parentCount++;
    Object.keys(c.answers).forEach(function (id) { tally[id][c.sex][M.ANSWERS.indexOf(c.answers[id])]++; });
  });
}
var worst = 0, worstName = '';
C.tasks.forEach(function (t) {
  if (t.played === false) return;
  ['husband', 'wife'].forEach(function (sex) {
    var n = tally[t.id][sex].reduce(function (a, b) { return a + b; }, 0), p = M.dist(t, sex);
    for (var j = 0; j < 3; j++) { var d = Math.abs(tally[t.id][sex][j] / n - p[j]); if (d > worst) { worst = d; worstName = t.id + '/' + sex + '/' + M.ANSWERS[j]; } }
  });
});
check('largest gap between drawn share and Figure 1 share below 1.5 points', worst < 0.015, 'worst ' + pct(worst) + ' at ' + worstName);
check('each deck has 8 cards: 4 husbands and 4 wives', sexCount.husband === cards / 2 && cards === 8 * N, sexCount.husband + '/' + sexCount.wife);
check('parents: at least 1 per deck, overall share near the paper\'s 3 in 10 (between 30 and 45 percent)', parentCount / cards >= 0.3 && parentCount / cards <= 0.45, pct(parentCount / cards) + '% of cards');
check('children\'s questions only on parents\' cards', (function () { var ok = true; M.dealDeck(7).forEach(function (c) { if (!c.parent && 'kidsclothes' in c.answers) ok = false; if (c.parent && !('kidsclothes' in c.answers)) ok = false; }); return ok; })());
line('');

// 5. Ways of playing. Each strategy picks questions, then calls. Simple rule: me->wife, partner->husband, both->husband; ties -> wife.
line('5. Ways of playing, over 3000 decks: share of cards read right, Act 1 (any question) and Act 2 (everyday questions only)');
function simpleCall(qa, bothMeans) {
  var w = 0, h = 0;
  qa.forEach(function (x) { if (x.answer === 'me') w++; else if (x.answer === 'partner') h++; else if (bothMeans === 'wife') w++; else if (bothMeans === 'husband') h++; });
  return w >= h ? 'wife' : 'husband';
}
function play(name, pick, call) {
  var right = [0, 0], total = [0, 0];
  for (var s = 1; s <= N; s++) {
    var g = M.newGame(s);
    while (!g.over) {
      var rnd = M.makeRNG(s * 31 + g.current);
      var ids = pick(g, rnd);
      ids.forEach(function (id) { if (!M.ask(g, id)) throw new Error('bad ask ' + name + ' ' + id); });
      var r = M.declare(g, call(g.asked));
      total[r.act]++; if (r.right) right[r.act]++;
      M.next(g);
    }
  }
  var a1 = right[0] / total[0], a2 = right[1] / total[1];
  line('  ' + (name + '                                                  ').slice(0, 52) + ' Act 1 ' + pct(a1) + '%   Act 2 ' + pct(a2) + '%');
  return [a1, a2];
}
function firstAllowed(g, prefs) { var allowed = M.allowedTasks(g).map(function (t) { return t.id; }); return prefs.filter(function (id) { return allowed.indexOf(id) >= 0; }); }
function pickPref(prefs) { return function (g) { return firstAllowed(g, prefs).slice(0, M.act(g).questions); }; }
function pickRandom(g, rnd) { var allowed = M.allowedTasks(g).map(function (t) { return t.id; }); var out = []; while (out.length < M.act(g).questions) { var i = Math.floor(rnd() * allowed.length); out.push(allowed.splice(i, 1)[0]); } return out; }
function pickBest(g) { var a = M.act(g), c = M.card(g); return M.bestSet(M.idsIn(a.groups, c.parent), a.questions).tasks; }
var odds = function (qa) { return M.bayesCall(qa) || 'wife'; }, simple = function (qa) { return simpleCall(qa, 'husband'); };
var res = {};
res.oracle = play('oracle: sharpest questions, call by the odds', pickBest, odds);
res.folk = play('folk: gifts, birthdays, kids\' clothes, then meals; "we share" = husband', pickPref(['kidsclothes', 'gifts', 'birthdays', 'meals', 'groceries', 'housework', 'appointments']), simple);
res.folkIgnore = play('same questions; "we share" tells nothing', pickPref(['kidsclothes', 'gifts', 'birthdays', 'meals', 'groceries', 'housework', 'appointments']), function (qa) { return simpleCall(qa, null); });
res.folkWrong = play('same questions; "we share" = wife (the wrong belief)', pickPref(['kidsclothes', 'gifts', 'birthdays', 'meals', 'groceries', 'housework', 'appointments']), function (qa) { return simpleCall(qa, 'wife'); });
res.money = play('the money questions: bills, repairs, big purchases', pickPref(['bills', 'repairs', 'purchases', 'tradespeople', 'holidays', 'freetime']), simple);
res.manly = play('the manly questions: tradespeople, repairs, bills', pickPref(['tradespeople', 'repairs', 'bills', 'purchases', 'holidays']), simple);
res.spread = play('the spreader: one of each kind (appointments, holidays, repairs)', pickPref(['appointments', 'holidays', 'repairs', 'meals', 'groceries']), simple);
res.daily = play('the everyday three: meals, groceries, appointments', pickPref(['meals', 'groceries', 'appointments', 'housework']), simple);
res.random = play('random questions, simple rule', pickRandom, simple);
res.randomOdds = play('random questions, call by the odds', pickRandom, odds);
res.coin = play('random questions, call by a coin', pickRandom, function (qa) { return Math.random() < 0.5 ? 'wife' : 'husband'; });
line('');
check('the sharpest questions beat the money questions by more than 25 points in Act 1', res.oracle[0] - res.money[0] > 0.25, pct(res.oracle[0]) + ' vs ' + pct(res.money[0]));
check('the money questions read no better than a coin plus 10 (each side claims them)', res.money[0] < 0.6 && res.money[1] < 0.6, pct(res.money[0]) + ', ' + pct(res.money[1]));
check('the simple folk rule comes within 8 points of the oracle in Act 1', res.oracle[0] - res.folk[0] < 0.08, pct(res.oracle[0]) + ' vs ' + pct(res.folk[0]));
check('Act 2 is harder than Act 1 for the oracle, but still well above the coin', res.oracle[1] < res.oracle[0] && res.oracle[1] > 0.75, pct(res.oracle[1]));
check('reading "we share" as a wife\'s answer costs real points in Act 2 (the paper\'s gap: he says shared, she says me)', res.folk[1] - res.folkWrong[1] > 0.1, pct(res.folk[1]) + ' vs ' + pct(res.folkWrong[1]));
check('the everyday three with the simple rule is within 6 points of the Act 2 oracle', res.oracle[1] - res.daily[1] < 0.06, pct(res.oracle[1]) + ' vs ' + pct(res.daily[1]));
line('');

// 6. The best act possible, by exhaustive search, for the verdict.
line('6. The best three questions by exhaustive search (expected share read right, calling by the odds)');
[true, false].forEach(function (parent) {
  C.acts.forEach(function (a, i) {
    var b = M.bestSet(M.idsIn(a.groups, parent), a.questions);
    line('  Act ' + (i + 1) + (parent ? ', a parent:     ' : ', no children: ') + b.tasks.join(', ') + '  ' + pct(b.accuracy) + '%');
  });
});
var sharp = C.tasks.filter(function (t) { return t.played !== false; }).map(function (t) { return { id: t.id, s: M.sharpness(t.id) }; }).sort(function (a, b) { return b.s - a.s; });
line('  Each question alone, sharpest first: ' + sharp.map(function (x) { return x.id + ' ' + pct(x.s); }).join('; '));
check('the three dullest questions alone are bills, big purchases, repairs (each side claims them)', sharp.slice(-3).map(function (x) { return x.id; }).sort().join() === 'bills,purchases,repairs', sharp.slice(-3).map(function (x) { return x.id; }).join());
check('the sharpest question is the children\'s clothes', sharp[0].id === 'kidsclothes');
line('');

// 7. Robustness: answers correlated within a respondent (the paper gives marginals only). Comonotonic draw: one hidden number per card.
line('7. Robustness: if a respondent\'s answers hang together (one hidden number per card instead of a fresh draw per task)');
function corrDeal(seed) {
  var rnd = M.makeRNG(seed), out = [];
  M.dealDeck(seed).forEach(function (c) {
    var u = rnd();
    Object.keys(c.answers).forEach(function (id) { var p = M.dist(M.taskById(id), c.sex); c.answers[id] = u < p[0] ? 'me' : u < p[0] + p[1] ? 'both' : 'partner'; });
    out.push(c);
  });
  return out;
}
function playCorr(name, pick, call) {
  var right = [0, 0], total = [0, 0];
  for (var s = 1; s <= N; s++) {
    var g = M.newGame(s); g.cards = corrDeal(s);
    while (!g.over) { var ids = pick(g, M.makeRNG(s)); ids.forEach(function (id) { M.ask(g, id); }); var r = M.declare(g, call(g.asked)); total[r.act]++; if (r.right) right[r.act]++; M.next(g); }
  }
  line('  ' + (name + '                                                  ').slice(0, 52) + ' Act 1 ' + pct(right[0] / total[0]) + '%   Act 2 ' + pct(right[1] / total[1]) + '%');
  return [right[0] / total[0], right[1] / total[1]];
}
var co = playCorr('oracle questions, call by the odds (correlated)', pickBest, odds);
var cm = playCorr('the money questions (correlated)', pickPref(['bills', 'repairs', 'purchases', 'tradespeople', 'holidays', 'freetime']), simple);
var cd = playCorr('the everyday three (correlated)', pickPref(['meals', 'groceries', 'appointments', 'housework']), simple);
check('under correlated answers the sharp questions still beat the money questions by more than 20 points', co[0] - cm[0] > 0.2, pct(co[0]) + ' vs ' + pct(cm[0]));
check('under correlated answers the everyday three still read more than 7 in 10 in Act 2', cd[1] > 0.7, pct(cd[1]));
line('');
line(fails === 0 ? 'ALL CHECKS PASSED' : fails + ' CHECK(S) FAILED');
fs.writeFileSync('calibration-result.txt', out.join('\n') + '\n');
process.exit(fails ? 1 : 0);
