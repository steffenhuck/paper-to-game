// The Mind Reader: the mechanism. The only copy; build.py inlines this file verbatim into the game.
// Paper: Hipp, L., Leshchenko, O. & Sauermann, A. (2026), "Who shoulders the mental work? Evidence on the distribution
//        of mental work in different-sex couples in Germany", Social Problems 00: 1-19. https://doi.org/10.1093/socpro/spaf080
// Kind: RECONSTRUCTED. Each card is one survey respondent; each answer is drawn from the paper's weighted answer
// distribution for that task and that respondent's sex (Figure 1), independently across tasks (our assumption:
// the paper reports marginals per task, not the joint distribution within a person). Only the PDF was available;
// every percentage below is read off the printed numbers in Figure 1 and tagged so.
(function (root) {
  'use strict';

  var CONFIG = {
    // ---------- the paper's record: Figure 1 ----------
    // For each task: m = answers of male respondents, w = answers of female respondents, each as [him, both, her] in
    // weighted percent (Figure 1, printed numbers; rows may not sum to 100 because of rounding); nm, nw = respondents.
    // The survey question (p. 6): "When it comes to planning and organizing, who handles the following in your partnership?"
    // with five answers (entirely me / predominantly me / equal sharing / predominantly partner / entirely partner), which
    // the paper collapses to three; the game asks the same question and offers the three.
    tasks: [
      { id: 'appointments', group: 'daily', label: 'Appointments', q: 'Who keeps track of the appointments?', m: [12, 59, 29], w: [4, 42, 54], nm: 1301, nw: 1356 },  // Fig. 1, "Keeping track of appointments"
      { id: 'cleaner', group: 'daily', label: 'The cleaner', q: 'Who schedules the cleaner?', m: [14, 49, 37], w: [6, 30, 64], nm: 462, nw: 448, played: false },  // Fig. 1, "Scheduling housekeeper"; asked only of households with one, so not in the deck (our choice); used by the calibration check
      { id: 'meals', group: 'daily', label: 'Meals', q: 'Who plans the meals?', m: [14, 43, 42], w: [9, 33, 58], nm: 1298, nw: 1352 },  // Fig. 1, "Planning meals"
      { id: 'groceries', group: 'daily', label: 'Groceries', q: 'Who plans the groceries?', m: [19, 46, 35], w: [6, 31, 62], nm: 1306, nw: 1366 },  // Fig. 1, "Planning groceries"
      { id: 'bills', group: 'daily', label: 'Bills', q: 'Who keeps track of the bills?', m: [47, 40, 13], w: [15, 39, 46], nm: 1310, nw: 1352 },  // Fig. 1, "Keeping track of bills"
      { id: 'gifts', group: 'leisure', label: 'Gifts', q: 'Who picks the gifts?', m: [7, 36, 57], w: [2, 28, 70], nm: 1294, nw: 1341 },  // Fig. 1, "Selecting gifts"
      { id: 'birthdays', group: 'leisure', label: 'Birthdays', q: 'Who remembers the birthdays?', m: [10, 47, 43], w: [4, 31, 66], nm: 1296, nw: 1353 },  // Fig. 1, "Remembering birthdays"
      { id: 'friends', group: 'leisure', label: 'Seeing friends', q: 'Who organizes seeing friends?', m: [14, 58, 29], w: [4, 45, 51], nm: 1296, nw: 1335 },  // Fig. 1, "Organizing social life"
      { id: 'freetime', group: 'leisure', label: 'Days out', q: 'Who plans the days out?', m: [18, 63, 19], w: [7, 56, 38], nm: 1303, nw: 1340 },  // Fig. 1, "Planning leisure"
      { id: 'holidays', group: 'leisure', label: 'Holidays', q: 'Who organizes the holidays?', m: [26, 54, 20], w: [12, 48, 40], nm: 1290, nw: 1315 },  // Fig. 1, "Organizing holidays"
      { id: 'housework', group: 'irregular', label: 'Housework', q: 'Who plans the housework?', m: [17, 51, 32], w: [6, 34, 60], nm: 1296, nw: 1347 },  // Fig. 1, "Planning housework"
      { id: 'purchases', group: 'irregular', label: 'Big purchases', q: 'Who plans the big purchases?', m: [20, 73, 7], w: [9, 72, 19], nm: 1307, nw: 1358 },  // Fig. 1, "Planning purchases"
      { id: 'repairs', group: 'irregular', label: 'Repairs', q: 'Who keeps track of the repairs?', m: [44, 44, 12], w: [18, 41, 41], nm: 1295, nw: 1346 },  // Fig. 1, "Keeping track of repairs"
      { id: 'tradespeople', group: 'irregular', label: 'Tradespeople', q: 'Who finds the tradespeople?', m: [56, 39, 5], w: [39, 40, 21], nm: 1229, nw: 1247 },  // Fig. 1, "Selecting tradespersons"
      { id: 'kidsclothes', group: 'children', label: "Kids' clothes", q: "Who picks the children's clothes?", m: [6, 18, 77], w: [2, 10, 89], nm: 381, nw: 367 },  // Fig. 1, children: "Selecting clothing"
      { id: 'playdates', group: 'children', label: 'Playdates', q: "Who organizes the children's playdates?", m: [6, 29, 65], w: [3, 19, 78], nm: 344, nw: 339 },  // Fig. 1, children: "Organizing social life"
      { id: 'kidsfriends', group: 'children', label: "Kids' friends", q: "Who keeps track of the children's friendships?", m: [7, 51, 42], w: [1, 30, 68], nm: 397, nw: 393 },  // Fig. 1, children: "Keeping track of soc. relationsh."
      { id: 'parenting', group: 'children', label: 'How to parent', q: 'Who thinks about how to parent?', m: [7, 78, 15], w: [2, 55, 43], nm: 397, nw: 397 },  // Fig. 1, children: "Thinking about parenting"
      { id: 'foodsleep', group: 'children', label: 'Food & sleep', q: "Who keeps track of the children's food and sleep?", m: [8, 74, 18], w: [3, 44, 53], nm: 400, nw: 390 },  // Fig. 1, children: "Keeping track of food/sleep"
      { id: 'health', group: 'children', label: "Kids' health", q: "Who watches the children's health?", m: [9, 45, 46], w: [3, 22, 75], nm: 407, nw: 396 },  // Fig. 1, children: "Monitoring health"
      { id: 'babysitter', group: 'children', label: 'Babysitter', q: 'Who books the babysitter?', m: [15, 47, 38], w: [3, 16, 81], nm: 117, nw: 154, played: false }   // Fig. 1, children: "Scheduling babysitter"; asked only of households that use one, so not in the deck (our choice); used by the calibration check
    ],
    groups: { daily: 'Every day', leisure: 'Leisure', irregular: 'Now and then', children: 'The children' },  // the paper's four categories (p. 6), renamed for the screen
    nonChildTasks: 14,                       // Figure 2 averages the tasks that are not about children (its note); 14 of the 21
    fig2: { men: [23, 50, 27], women: [10, 41, 49] },  // Figure 2, printed heights: [him, both, her] in percent, men's and women's answers; used by the calibration check only
    sample: { men: 1312, women: 1363, parents: 817, total: 2675 },  // p. 7: analytic sample; 817 of 2675 have a child under 18 at home

    // ---------- the game (our choices) ----------
    acts: [
      { cards: 4, questions: 3, groups: ['daily', 'leisure', 'irregular', 'children'] },  // Act 1: any question; the children's questions only where the card says the household has children
      { cards: 4, questions: 3, groups: ['daily', 'irregular'] }                           // Act 2: the heckler bans gifts, birthdays, free time and the children: "the everyday stuff only"
    ],
    balanceSexes: true,                       // our choice: each act deals two husbands and two wives, shuffled (a floor so that a four-card act can show both)
    parentsPerAct: [1, 0],                    // our choice: at least one card in Act 1 is a parent, so the children's questions can be met; every other card is a parent at the paper's share (817/2675, about 3 in 10)
    coin: 50                                  // percent: what a coin would read right; shown on the verdict beside the best act and the player's
  };

  // ---------- random numbers: seeded, so a deck can be replayed ----------
  function makeRNG(seed) {
    var s = (seed >>> 0) || 1;
    return function () {   // mulberry32
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // ---------- the record, in the respondent's own words ----------
  // The paper's [him, both, her] becomes, for the respondent, [me, both, partner]: a husband's "him" is "me"; a wife's "her" is "me".
  var ANSWERS = ['me', 'both', 'partner'];
  function taskById(id) { for (var i = 0; i < CONFIG.tasks.length; i++) if (CONFIG.tasks[i].id === id) return CONFIG.tasks[i]; return null; }
  function dist(task, sex) {   // probabilities of [me, both, partner] for a respondent of this sex, normalised
    var r = sex === 'husband' ? task.m : task.w;
    var p = sex === 'husband' ? [r[0], r[1], r[2]] : [r[2], r[1], r[0]];
    var s = p[0] + p[1] + p[2];
    return [p[0] / s, p[1] / s, p[2] / s];
  }
  function drawAnswer(task, sex, rnd) {
    var p = dist(task, sex), u = rnd();
    return u < p[0] ? 'me' : u < p[0] + p[1] ? 'both' : 'partner';
  }
  // Likelihood ratio of an answer: how many times more often a wife gives it than a husband (above 1 points to a wife).
  function ratio(task, answer) {
    var k = ANSWERS.indexOf(answer);
    return dist(task, 'wife')[k] / dist(task, 'husband')[k];
  }
  // Posterior odds of "wife" after a list of {task, answer}, from even odds (the sample is about half and half, p. 7).
  function oddsWife(qa) { var o = 1; qa.forEach(function (x) { o *= ratio(taskById(x.task), x.answer); }); return o; }
  function bayesCall(qa) { var o = oddsWife(qa); return o > 1 ? 'wife' : o < 1 ? 'husband' : null; }

  // ---------- the deck ----------
  function dealDeck(seed) {
    var rnd = makeRNG(seed), cards = [], n = 0;
    CONFIG.acts.forEach(function (act, a) {
      var sexes = [];
      if (CONFIG.balanceSexes) { for (var i = 0; i < act.cards; i++) sexes.push(i % 2 === 0 ? 'husband' : 'wife'); sexes = shuffle(sexes, rnd); }
      else for (var j = 0; j < act.cards; j++) sexes.push(rnd() < CONFIG.sample.women / CONFIG.sample.total ? 'wife' : 'husband');
      var parentFlags = [];
      for (var k = 0; k < act.cards; k++) parentFlags.push(k < CONFIG.parentsPerAct[a] ? true : rnd() < CONFIG.sample.parents / CONFIG.sample.total);
      parentFlags = shuffle(parentFlags, rnd);
      for (var c = 0; c < act.cards; c++) {
        var card = { index: n++, act: a, sex: sexes[c], parent: parentFlags[c], answers: {} };
        // Every answer is drawn when the card is dealt, so asking in a different order cannot change what the card says.
        CONFIG.tasks.forEach(function (t) { if (t.played !== false && (t.group !== 'children' || card.parent)) card.answers[t.id] = drawAnswer(t, card.sex, rnd); });
        cards.push(card);
      }
    });
    return cards;
  }

  // ---------- one game ----------
  function newGame(seed) {
    seed = (seed >>> 0) || Math.floor(Math.random() * 4294967295) || 1;
    return { seed: seed, cards: dealDeck(seed), current: 0, asked: [], declared: null, history: [], over: false };
  }
  function card(g) { return g.cards[g.current]; }
  function act(g) { return CONFIG.acts[card(g).act]; }
  function questionsLeft(g) { return act(g).questions - g.asked.length; }
  function allowedTasks(g) {
    var c = card(g), a = act(g);
    return CONFIG.tasks.filter(function (t) {
      if (t.played === false) return false;
      if (a.groups.indexOf(t.group) < 0) return false;
      if (t.group === 'children' && !c.parent) return false;
      for (var i = 0; i < g.asked.length; i++) if (g.asked[i].task === t.id) return false;
      return true;
    });
  }
  // The player asks one question of the current card. Returns {task, answer} or null where the ask is not allowed.
  function ask(g, taskId) {
    if (g.over || g.declared || questionsLeft(g) <= 0) return null;
    var ok = allowedTasks(g).some(function (t) { return t.id === taskId; });
    if (!ok) return null;
    var qa = { task: taskId, answer: card(g).answers[taskId] };
    g.asked.push(qa);
    return qa;
  }
  // The player declares. Allowed only once every question of the card has been asked. Returns the turned card.
  function declare(g, call) {
    if (g.over || g.declared || questionsLeft(g) > 0) return null;
    if (call !== 'husband' && call !== 'wife') return null;
    var c = card(g);
    var result = { index: c.index, act: c.act, parent: c.parent, call: call, truth: c.sex, right: call === c.sex, asked: g.asked.slice(), odds: oddsWife(g.asked) };
    g.declared = result;
    g.history.push(result);
    return result;
  }
  function next(g) {
    if (!g.declared) return false;
    g.declared = null; g.asked = [];
    g.current++;
    if (g.current >= g.cards.length) { g.over = true; g.current = g.cards.length - 1; }
    return true;
  }
  function rightSoFar(g, actIndex) { var n = 0; g.history.forEach(function (h) { if (actIndex == null || h.act === actIndex) n += h.right ? 1 : 0; }); return n; }

  // ---------- the best act possible: exhaustive search over question sets, decided by the odds ----------
  // Expected share of cards read right when asking these tasks and calling by the posterior odds, over every answer combination.
  function accuracyOf(taskIds, k) {
    var ts = taskIds.map(taskById), combos = Math.pow(3, ts.length), acc = 0;
    for (var i = 0; i < combos; i++) {
      var pw = 0.5, ph = 0.5, x = i;
      for (var j = 0; j < ts.length; j++) { var a = x % 3; x = Math.floor(x / 3); pw *= dist(ts[j], 'wife')[a]; ph *= dist(ts[j], 'husband')[a]; }
      acc += Math.max(pw, ph);
    }
    return acc;
  }
  function bestSet(allowedIds, k) {
    var best = { tasks: null, accuracy: -1 };
    (function rec(start, chosen) {
      if (chosen.length === k) { var a = accuracyOf(chosen, k); if (a > best.accuracy) best = { tasks: chosen.slice(), accuracy: a }; return; }
      for (var i = start; i < allowedIds.length; i++) { chosen.push(allowedIds[i]); rec(i + 1, chosen); chosen.pop(); }
    })(0, []);
    return best;
  }
  function idsIn(groups, parent) { return CONFIG.tasks.filter(function (t) { return t.played !== false && groups.indexOf(t.group) >= 0 && (t.group !== 'children' || parent); }).map(function (t) { return t.id; }); }
  // Each task alone: how well one question reads a card (its sharpness), for the deck and the verdict.
  function sharpness(taskId) { return accuracyOf([taskId], 1); }

  // ---------- the verdict ----------
  function verdict(g) {
    var acts = CONFIG.acts.map(function (a, i) {
      var bestP = bestSet(idsIn(a.groups, true), a.questions), bestNP = bestSet(idsIn(a.groups, false), a.questions);
      return { index: i, cards: a.cards, right: rightSoFar(g, i), bestParent: bestP, bestNoParent: bestNP };
    });
    // The questions the player leaned on: counted over the whole deck, with each one's sharpness.
    var counts = {};
    g.history.forEach(function (h) { h.asked.forEach(function (qa) { counts[qa.task] = (counts[qa.task] || 0) + 1; }); });
    var leaned = Object.keys(counts).map(function (id) { return { task: id, times: counts[id], sharpness: sharpness(id) }; })
      .sort(function (a, b) { return b.times - a.times || b.sharpness - a.sharpness; });
    return { right: rightSoFar(g, null), total: g.cards.length, acts: acts, leaned: leaned, coin: CONFIG.coin };
  }

  var API = { CONFIG: CONFIG, ANSWERS: ANSWERS, makeRNG: makeRNG, taskById: taskById, dist: dist, ratio: ratio, oddsWife: oddsWife, bayesCall: bayesCall,
    dealDeck: dealDeck, newGame: newGame, card: card, act: act, questionsLeft: questionsLeft, allowedTasks: allowedTasks, ask: ask, declare: declare, next: next,
    rightSoFar: rightSoFar, accuracyOf: accuracyOf, bestSet: bestSet, idsIn: idsIn, sharpness: sharpness, verdict: verdict };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.MindReader = API;
})(typeof window !== 'undefined' ? window : this);
