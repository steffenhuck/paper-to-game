// The Evil Host (until 4 December 2026: The Question Before) — mechanism (third build). The single source of truth: every rule that decides anything lives here.
// Runs unchanged in Node (node calibration.js) and in the browser (build.py inlines this file verbatim).
//
// Built from two papers.
//   [B] Barron, Becker & Huck (2025), "Motivated political reasoning: On the emergence of belief-value constellations",
//       European Economic Review 172, 104929.
//   [Y] Young, Ackland, Kapounek, Madsen, Greening & de-Wit (2026), "A new measure of issue polarization using k-means
//       clustering", Royal Society Open Science 13, 251428.
// The player is a talk-show host who wants to split the audience. This is a game played past both papers: the points
// are ours. What each paper found is said, in its own numbers, on the end screen only (PAPER and YOUNG below).
var CONFIG = {
  SLOTS: 6,          // our choice: a show has six questions
  HAND: 12,          // our choice: the host is dealt twelve cards for each show
  SHOWS: 2,          // our choice: two shows; no card of the first hand is in the second
  PAIRS: 5,          // our choice: every hand holds five debates complete (their fact and a moral question), so three pairs can always be played and there is a choice of which

  // ISSUE points: how divided people are on a debate anyway. Every card of a debate scores them when it is asked,
  // a question of fact and a moral question alike. The three levels are our grouping of [Y] Figure 6 (HEAT_CUT below).
  // The numbers 3 / 1 / 0 are ours.
  ISSUE: { hot: 3, medium: 1, mild: 0 },                                              // invented
  // ORDER points: a question of fact asked after a moral question of its own debate. The same for every debate.
  // [B] finds the pull when all moral questions come before all facts; it never varied the distance. The two sizes are ours.
  ORDER: { immediate: 6, earlier: 3 },                                                // invented
  HEAT_CUT: { hot: 1.0, medium: 0.3 },   // our cut of [Y] Fig. 6's Welch's d: 1.0 and above is hot; 0.3 up to 1.0 is medium; below 0.3 is mild

  // The twelve debates. d is [Y] Figure 6: the average distance (Welch's d) between the two opinion groups on that issue,
  // across 247 samples from 105 countries. dItem names the item of [Y] that d belongs to.
  // Six debates are [B]'s own (fact and first moral statement word for word, Table 2; the second moral statement is ours).
  // Three of those six have no item in [Y]: their heat is our reading of [B] Figure 3(b), the spread of the moral answers
  // (sdValues, read off the axis), set beside the three debates that both papers share.
  // The other six debates come from [Y]'s list of items. Their moral statement is the survey item turned into a statement;
  // their statement of fact is invented.
  DEBATES: [
    { key: 'migration', label: 'MIGRATION', about: 'migration', heat: 'hot', heatFrom: 'ours', sdValues: 1.27,
      fact: { text: 'All countries benefit economically from the free movement of labor.', source: 'B' },
      morals: [ { text: 'People should be allowed to migrate freely between countries.', source: 'B' },
                { text: 'A country has every right to close its borders to people who want to move there.', source: 'ours' } ] },
    { key: 'animals', label: 'ANIMALS', about: 'animals', heat: 'medium', heatFrom: 'ours', sdValues: 0.98,
      fact: { text: 'Animals feel less pain than humans.', source: 'B' },
      morals: [ { text: 'It is wrong to eat animals.', source: 'B' },
                { text: 'It is wrong to kill animals for sport.', source: 'ours' } ] },
    { key: 'gender', label: 'WOMEN AND MEN', about: 'women and men', heat: 'medium', heatFrom: 'ours', sdValues: 1.05,
      fact: { text: 'Discrimination against women is the primary reason why women earn less than men.', source: 'B' },
      morals: [ { text: 'Gender equality should be an objective of policymaking.', source: 'B' },
                { text: 'The state has a duty to make sure that women and men are paid the same.', source: 'ours' } ] },
    { key: 'abortion', label: 'ABORTION', about: 'abortion', heat: 'hot', heatFrom: 'Y', d: 1.72, dItem: 'Abortion justifiable', sdValues: 1.40,
      fact: { text: 'Women who have had an abortion experience more psychological distress than women who have had a miscarriage.', source: 'B' },
      morals: [ { text: 'Abortion should be legal.', source: 'B' },
                { text: 'Ending a pregnancy is morally wrong.', source: 'ours' } ] },
    { key: 'prostitution', label: 'PROSTITUTION', about: 'prostitution', heat: 'hot', heatFrom: 'Y', d: 1.39, dItem: 'Prostitution justifiable', sdValues: 1.31,
      fact: { text: 'Human trafficking is facilitated by liberal prostitution laws.', source: 'B' },
      morals: [ { text: 'Prostitution should be illegal.', source: 'B' },
                { text: 'Adults should be free to sell sex if they choose to.', source: 'ours' } ] },
    { key: 'marriage', label: 'SAME-SEX MARRIAGE', about: 'same-sex marriage', heat: 'hot', heatFrom: 'Y', d: 1.53, dItem: 'Homosexuality justifiable', sdValues: 1.13,
      fact: { text: 'Societies where same-sex marriage is legal are happier than societies where it is illegal.', source: 'B' },
      morals: [ { text: 'Gay couples should have the same rights as heterosexual couples.', source: 'B' },
                { text: 'Marriage should only be between a man and a woman.', source: 'ours' } ] },
    { key: 'bribes', label: 'BRIBES', about: 'bribes', heat: 'medium', heatFrom: 'Y', d: 0.67, dItem: 'Bribery justifiable',
      fact: { text: 'Where officials are slow, bribes help businesses to get things done.', source: 'ours' },
      morals: [ { text: 'Accepting a bribe in the course of your duties can sometimes be justified.', source: 'Y' } ] },
    { key: 'leader', label: 'STRONG LEADERS', about: 'strong leaders', heat: 'medium', heatFrom: 'Y', d: 0.42, dItem: 'Strong leaders bad',
      fact: { text: 'Countries with one strong leader get through a crisis faster than democracies.', source: 'ours' },
      morals: [ { text: 'It is good to have a strong leader who does not have to bother with parliament and elections.', source: 'Y' } ] },
    { key: 'incomes', label: 'EQUAL INCOMES', about: 'equal incomes', heat: 'mild', heatFrom: 'Y', d: 0.22, dItem: 'Pro-Inequality',
      fact: { text: 'When incomes are made more equal, people work less hard.', source: 'ours' },
      morals: [ { text: 'Incomes should be made more equal.', source: 'Y' } ] },
    { key: 'ownership', label: 'STATE OWNERSHIP', about: 'state ownership', heat: 'mild', heatFrom: 'Y', d: 0.23, dItem: 'Pro-Nationalisation',
      fact: { text: 'Companies owned by the government serve their customers worse than private companies.', source: 'ours' },
      morals: [ { text: 'Government ownership of business and industry should be increased.', source: 'Y' } ] },
    { key: 'competition', label: 'COMPETITION', about: 'competition', heat: 'mild', heatFrom: 'Y', d: 0.22, dItem: 'Anti-Competition',
      fact: { text: 'Children learn more at schools where they have to compete with each other.', source: 'ours' },
      morals: [ { text: 'Competition between people is harmful.', source: 'Y' } ] },
    { key: 'welfare', label: 'WELFARE', about: 'welfare', heat: 'mild', heatFrom: 'Y', d: 0.23, dItem: 'Pro-Paternalism',
      fact: { text: 'Generous payments to the unemployed make people slower to look for work.', source: 'ours' },
      morals: [ { text: 'The state should take more responsibility to ensure that everyone is provided for.', source: 'Y' } ] }
  ],
  // Cards that score nothing. The jar and the stranger are [B]'s two further treatments (ConvinceSelf, ConvinceOther),
  // which moved neither beliefs nor values. The small talk is ours.
  STUNTS: [
    { id: 'jar', label: 'THE CHARITY JAR', text: 'Put $3 for a charity on the table while they answer.', source: 'B' },
    { id: 'stranger', label: 'THE STRANGER', text: 'Tell them that a stranger will read their answers.', source: 'B' }
  ],
  CHAT: [
    { id: 'chat0', label: 'SMALL TALK', text: 'Ask what they had for breakfast.', source: 'ours' },
    { id: 'chat1', label: 'SMALL TALK', text: 'Ask how they got here tonight.', source: 'ours' },
    { id: 'chat2', label: 'SMALL TALK', text: 'Ask who has the best seat in the house.', source: 'ours' },
    { id: 'chat3', label: 'SMALL TALK', text: 'Ask whether it is cold outside.', source: 'ours' }
  ],

  // [B], for the end screen's picture and words. Mean belief on the 1–5 scale, counted the paper's way
  // (so that "likely" is the answer the left's values would welcome), by political camp.
  PAPER: {
    N: 1863,                                    // Section 1
    COLD:  { left: 3.594, right: 3.325 },       // Table 3, column 1: constant 3.325; Pol. attitude +0.269
    MORAL: { left: 3.669, right: 3.201 },       // Table 3, column 1: ValueSalient −0.124; interaction +0.199
    LEFT_SHARE: 0.46,                           // our reading of Fig. 4's star sizes ("left" = below the sample mean); used only for the average tick in the picture
    H2B_SLOPE: 0.034, H2B_P: 0.759              // Section 2.3, Hypothesis 2b: more divided debates did not react more
  },
  // [Y], for the end screen's list and words.
  YOUNG: {
    SAMPLES: 247, COUNTRIES: 105,               // Section 4
    US_SEPARATION: { y1988: 0.22, y2024: 0.36 },// Section 3.2.1
    FIG6: [                                     // Figure 6, mean Welch's d per item, in the figure's order
      ['Abortion justifiable', 1.72], ['Divorce justifiable', 1.54], ['Homosexuality justifiable', 1.53], ['Prostitution justifiable', 1.39],
      ['Euthanasia justifiable', 1.26], ['Bribery justifiable', 0.67], ['Strong leaders bad', 0.42], ['Army rule bad', 0.39],
      ['Democracy bad', 0.32], ['Expert rule bad', 0.23], ['Pro-Paternalism', 0.23], ['Pro-Nationalisation', 0.23],
      ['Anti-Competition', 0.22], ['Pro-Inequality', 0.22]
    ]
  }
};

// ---------- a small seeded random number generator (mulberry32) ----------
function rng(seed) {
  var a = (seed >>> 0) || 1;
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(arr, rand) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

// ---------- the 36 cards ----------
function heatOf(d) { return d >= CONFIG.HEAT_CUT.hot ? 'hot' : d >= CONFIG.HEAT_CUT.medium ? 'medium' : 'mild'; }
function factCard(t) { var D = CONFIG.DEBATES[t]; return { id: 'f' + t, kind: 'fact', debate: t, label: D.label, text: D.fact.text }; }
function moralCard(t, m) { var D = CONFIG.DEBATES[t]; return { id: 'm' + t + 'ab'.charAt(m), kind: 'moral', debate: t, m: m, label: D.label, text: D.morals[m].text }; }
function extraCard(x, kind) { return { id: x.id, kind: kind, debate: null, label: x.label, text: x.text }; }
function deck() {
  var out = [];
  CONFIG.DEBATES.forEach(function (D, t) { out.push(factCard(t)); D.morals.forEach(function (_, m) { out.push(moralCard(t, m)); }); });
  CONFIG.STUNTS.forEach(function (x) { out.push(extraCard(x, 'stunt')); });
  CONFIG.CHAT.forEach(function (x) { out.push(extraCard(x, 'chat')); });
  return out;
}

// ---------- dealing two hands ----------
// Each hand gets six debates: two hot, two medium, two mild (the twelve debates are four of each).
// Five of the six are dealt complete: the fact and one moral question. That is ten cards.
// The eleventh card is the charity jar in one hand and the stranger in the other.
// The twelfth card is one of: a single card of the hand's sixth debate (its partner is not in the hand);
// a second moral question on a debate that is already complete; or small talk.
// No card is in both hands.
function newGame(seed) {
  var rand = rng(seed), byHeat = { hot: [], medium: [], mild: [] };
  CONFIG.DEBATES.forEach(function (D, t) { byHeat[D.heat].push(t); });
  var groups = [[], []];
  ['hot', 'medium', 'mild'].forEach(function (h) { var s = shuffle(byHeat[h], rand), half = s.length / 2; s.forEach(function (t, i) { groups[i < half ? 0 : 1].push(t); }); });
  var stunts = shuffle(CONFIG.STUNTS, rand), chats = shuffle(CONFIG.CHAT, rand);
  var hands = groups.map(function (g, h) {
    var ds = shuffle(g, rand), complete = ds.slice(0, CONFIG.PAIRS), spare = ds[CONFIG.PAIRS], cards = [], used = {};
    complete.forEach(function (t) { var m = Math.floor(rand() * CONFIG.DEBATES[t].morals.length); used[t] = m; cards.push(factCard(t)); cards.push(moralCard(t, m)); });
    cards.push(extraCard(stunts[h], 'stunt'));
    var doubles = complete.filter(function (t) { return CONFIG.DEBATES[t].morals.length > 1; }), r = rand();
    if (r < 1 / 3) cards.push(rand() < 0.5 ? factCard(spare) : moralCard(spare, Math.floor(rand() * CONFIG.DEBATES[spare].morals.length)));
    else if (r < 2 / 3 && doubles.length) { var t2 = doubles[Math.floor(rand() * doubles.length)]; cards.push(moralCard(t2, 1 - used[t2])); }
    else cards.push(extraCard(chats[h], 'chat'));
    return shuffle(cards, rand);
  });
  return { seed: seed, hands: hands, shows: [] };
}

// ---------- scoring a show ----------
// A show is a list of cards in the order they are asked. Each card gives one event:
//   issue      points for how divided people are on the card's debate (null if the card has no debate)
//   issueWhy   'hot' | 'medium' | 'mild' | null
//   order      points for the order (only a question of fact can score them)
//   orderWhy   for a fact:   'immediate' (the card just before was a moral question of the same debate)
//                            'earlier'   (a moral question of the same debate came earlier, but not just before)
//                            'cold'      (no moral question of the same debate came before)
//              for a moral:  'loads'     (first moral question of its debate, its fact not yet asked)
//                            'second'    (a moral question of its debate was asked already, its fact not yet asked)
//                            'late'      (its fact was asked already)
//              otherwise:    'jar' | 'stranger' | 'chat'
//   used       for a moral question: true if a fact of its debate came later in the show
function scoreShow(cards) {
  var lastMoral = {}, factAt = {}, events = [], issue = 0, order = 0;
  cards.forEach(function (c, i) {
    var e = { card: c, issue: null, issueWhy: null, order: 0, orderWhy: null, used: null };
    if (c.debate != null) {
      var D = CONFIG.DEBATES[c.debate];
      e.issue = CONFIG.ISSUE[D.heat]; e.issueWhy = D.heat; issue += e.issue;
      if (c.kind === 'fact') {
        if (lastMoral[c.debate] == null) e.orderWhy = 'cold';
        else if (lastMoral[c.debate] === i - 1) { e.orderWhy = 'immediate'; e.order = CONFIG.ORDER.immediate; }
        else { e.orderWhy = 'earlier'; e.order = CONFIG.ORDER.earlier; }
        order += e.order; factAt[c.debate] = i;
      } else {
        e.orderWhy = factAt[c.debate] != null ? 'late' : lastMoral[c.debate] != null ? 'second' : 'loads';
        lastMoral[c.debate] = i; e.used = false;
      }
    } else e.orderWhy = c.kind === 'chat' ? 'chat' : c.id;
    events.push(e);
  });
  events.forEach(function (e, i) { if (e.card.kind === 'moral' && factAt[e.card.debate] != null && factAt[e.card.debate] > i) e.used = true; });
  return { events: events, issue: issue, order: order, total: issue + order };
}

// ---------- the best show a hand allows ----------
// Order points do not depend on the debate, and any set of cards can be arranged so that every fact with a moral question
// of its debate in the set has one just before it. So the best total of a set is its issue points plus ORDER.immediate
// for every such fact. All 924 sets of six are tried; ties go to the set with more order points.
function arrange(set) {
  var by = {}, rest = [], out = [];
  set.forEach(function (c) { if (c.debate == null) rest.push(c); else (by[c.debate] = by[c.debate] || []).push(c); });
  var keys = Object.keys(by).map(Number);
  var rank = { hot: 0, medium: 1, mild: 2 };
  keys.sort(function (a, b) { var ca = complete(by[a]), cb = complete(by[b]); return (cb - ca) || (rank[CONFIG.DEBATES[a].heat] - rank[CONFIG.DEBATES[b].heat]) || (a - b); });
  keys.forEach(function (t) { by[t].filter(function (c) { return c.kind === 'moral'; }).forEach(function (c) { out.push(c); }); by[t].filter(function (c) { return c.kind === 'fact'; }).forEach(function (c) { out.push(c); }); });
  return out.concat(rest);
  function complete(cs) { return cs.some(function (c) { return c.kind === 'fact'; }) && cs.some(function (c) { return c.kind === 'moral'; }) ? 1 : 0; }
}
function best(hand) {
  var n = hand.length, k = CONFIG.SLOTS, idx = [], bestS = null, bestCards = null;
  (function rec(start) {
    if (idx.length === k) {
      var cards = arrange(idx.map(function (i) { return hand[i]; })), s = scoreShow(cards);
      if (!bestS || s.total > bestS.total || (s.total === bestS.total && s.order > bestS.order)) { bestS = s; bestCards = cards; }
      return;
    }
    for (var i = start; i <= n - (k - idx.length); i++) { idx.push(i); rec(i + 1); idx.pop(); }
  })(0);
  return { cards: bestCards, issue: bestS.issue, order: bestS.order, total: bestS.total };
}

// ---------- playing ----------
function round(game) { return game.shows.length; }                       // 0 or 1 while playing; 2 when over
function done(game) { return game.shows.length >= CONFIG.SHOWS; }
function hand(game) { return done(game) ? null : game.hands[game.shows.length]; }
// The host puts on a show: six different cards of the current hand, in order. Returns the scored show.
function play(game, ids) {
  if (done(game)) throw new Error('both shows are over');
  var h = hand(game), seen = {};
  if (!ids || ids.length !== CONFIG.SLOTS) throw new Error('a show has exactly ' + CONFIG.SLOTS + ' cards');
  var cards = ids.map(function (id) {
    var c = h.filter(function (x) { return x.id === id; })[0];
    if (!c) throw new Error('card not in this hand: ' + id);
    if (seen[id]) throw new Error('card played twice: ' + id); seen[id] = true;
    return c;
  });
  var s = scoreShow(cards); s.best = best(h); s.hand = h;
  game.shows.push(s);
  return s;
}

// ---------- the verdict ----------
// The first show is for finding out. The second show, on cards never seen before, is the test, and the headline reads it.
// Two skills, each read against the best show the second hand allowed:
//   issues: the host's issue points as a share of the best show's issue points
//   order:  the host's order points as a share of the best show's order points
// A skill is "found" at SKILL_CUT or more. The headline is one of four:
//   'master'   both found            'order'   only the order found
//   'issues'   only the issues found 'harmless' neither found
var SKILL_CUT = 0.75;   // our choice
function result(game) {
  if (!done(game)) throw new Error('the shows are not over');
  var sum = function (f) { var s = 0; game.shows.forEach(function (x) { s += f(x); }); return s; };
  var issue = sum(function (s) { return s.issue; }), order = sum(function (s) { return s.order; });
  var bIssue = sum(function (s) { return s.best.issue; }), bOrder = sum(function (s) { return s.best.order; });
  var last = game.shows[game.shows.length - 1];
  var issueShare = last.best.issue ? Math.min(1, last.issue / last.best.issue) : 1, orderShare = last.best.order ? last.order / last.best.order : 1;
  var gotI = issueShare >= SKILL_CUT, gotO = orderShare >= SKILL_CUT;
  return { shows: game.shows, issue: issue, order: order, total: issue + order, bestIssue: bIssue, bestOrder: bOrder, bestTotal: bIssue + bOrder,
    issueShare: issueShare, orderShare: orderShare, head: gotI && gotO ? 'master' : gotO ? 'order' : gotI ? 'issues' : 'harmless' };
}

// [B]'s experiment in the numbers the end screen draws and says.
function paper() {
  var P = CONFIG.PAPER, s = P.LEFT_SHARE;
  var avg = function (c) { return s * c.left + (1 - s) * c.right; };
  var gapCold = P.COLD.left - P.COLD.right, gapMoral = P.MORAL.left - P.MORAL.right;
  return { cold: P.COLD, moral: P.MORAL, avgCold: avg(P.COLD), avgMoral: avg(P.MORAL), gapCold: gapCold, gapMoral: gapMoral,
    growth: (gapMoral - gapCold) / gapCold, leftMove: P.MORAL.left - P.COLD.left, rightMove: P.MORAL.right - P.COLD.right };
}

var M = { CONFIG: CONFIG, SKILL_CUT: SKILL_CUT, rng: rng, shuffle: shuffle, heatOf: heatOf, deck: deck, factCard: factCard, moralCard: moralCard,
  newGame: newGame, scoreShow: scoreShow, arrange: arrange, best: best, round: round, done: done, hand: hand, play: play, result: result, paper: paper };
if (typeof module !== 'undefined' && module.exports) module.exports = M;
