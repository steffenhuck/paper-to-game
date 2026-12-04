// The Question Before — mechanism. The single source of truth: every rule that decides anything lives here.
// Runs unchanged in Node (node calibration.js) and in the browser (build.py inlines this file verbatim).
// Built from Barron, Becker & Huck (2025), "Motivated political reasoning: On the emergence of belief-value
// constellations", European Economic Review 172, 104929. Only the PDF was available.
// This game is a self-experiment: the player is the only person in it. Nothing here simulates people.
// The paper's numbers are used in one place only, the picture of the experiment on the end screen (PAPER below).
var CONFIG = {
  // The six debates. Each has the paper's statement of fact and the paper's moral statement (Table 2), plus one moral
  // statement of our own (source: 'ours'), so that the player's view of what is right rests on two answers per debate.
  // w says which answer to the FACT a person who AGREES with the moral statement would welcome:
  //   w = +1: agreeing fits with the fact being likely;  w = −1: agreeing fits with the fact being unlikely.
  // The w of the paper's own pairs follows from how the two statements read; the w of our statements is our choice.
  TOPICS: [
    { key: 'migration', short: 'Free movement of workers makes every country richer',
      fact: 'All countries benefit economically from the free movement of labor.',
      morals: [
        { text: 'People should be allowed to migrate freely between countries.', w: +1, source: 'paper' },
        { text: 'A country has every right to close its borders to people who want to move there.', w: -1, source: 'ours' }
      ] },
    { key: 'animals', short: 'Animals feel less pain than humans',
      fact: 'Animals feel less pain than humans.',
      morals: [
        { text: 'It is wrong to eat animals.', w: -1, source: 'paper' },
        { text: 'It is wrong to kill animals for sport.', w: -1, source: 'ours' }
      ] },
    { key: 'gender', short: 'Discrimination is the main reason women earn less',
      fact: 'Discrimination against women is the primary reason why women earn less than men.',
      morals: [
        { text: 'Gender equality should be an objective of policymaking.', w: +1, source: 'paper' },
        { text: 'The state has a duty to make sure that women and men are paid the same.', w: +1, source: 'ours' }
      ] },
    { key: 'abortion', short: 'Abortion causes more distress than a miscarriage',
      fact: 'Women who have had an abortion experience more psychological distress than women who have had a miscarriage.',
      morals: [
        { text: 'Abortion should be legal.', w: -1, source: 'paper' },
        { text: 'Ending a pregnancy is morally wrong.', w: +1, source: 'ours' }
      ] },
    { key: 'prostitution', short: 'Liberal prostitution laws make human trafficking easier',
      fact: 'Human trafficking is facilitated by liberal prostitution laws.',
      morals: [
        { text: 'Prostitution should be illegal.', w: +1, source: 'paper' },
        { text: 'Adults should be free to sell sex if they choose to.', w: -1, source: 'ours' }
      ] },
    { key: 'marriage', short: 'Countries with same-sex marriage are happier',
      fact: 'Societies where same-sex marriage is legal are happier than societies where it is illegal.',
      morals: [
        { text: 'Gay couples should have the same rights as heterosexual couples.', w: +1, source: 'paper' },
        { text: 'Marriage should only be between a man and a woman.', w: -1, source: 'ours' }
      ] }
  ],
  FACT_SCALE: ['very unlikely', 'unlikely', 'could be either', 'likely', 'very likely'],   // the paper's five-point "how likely" scale; the middle label is ours
  MORAL_SCALE: ['strongly disagree', 'disagree', 'neither', 'agree', 'strongly agree'],    // the paper's five-point agreement scale; the middle label is ours

  N_REMINDED: 3,      // our choice: of the six facts, three come back with the player's moral answers shown; three come back plain
  // The pacing of the evening. All of it is our choice. The order of the 24 cards is not drawn freely: it is one of the
  // orders that keep every rule below (the list ORDERS further down; orders.js finds them all).
  PACE: {
    KIND_RUN: 2,      // never more than two questions of the same kind in a row ("what is true", first time or again, is one kind; "what is right" the other)
    DEBATE_RUN: 2,    // never more than two cards in a row from the same debate
    GAP_MIN: 5,       // at least this many other cards between a fact and its return, so the return is not a memory test
    GAP_MAX: 12,      // and at most this many, so no fact waits the whole evening
    GAP_DIFF: 1.5,    // the reminded returns and the plain returns wait about equally long: their average waits differ by at most this many cards
    REMIND_AFTER: 2,  // at least this many other cards between a debate's last moral statement and the return that shows the answers to it
    TAIL: 8, TAIL_RIGHT: 4   // of the last eight cards, at most four ask what is right
    // and: the first card asks what is true; the last card is a return with the reminder, so that no card comes after everything it could matter for
  },
  LEAN_MIN: 0.5,      // our choice: the player's two moral answers point a way only if their average leans at least half a step off the middle

  // The experiment, for the end screen's picture and words. Mean belief on the 1–5 scale, counted the paper's way
  // (so that "likely" is the answer the left's values would welcome), by political camp.
  PAPER: {
    N: 1863,                                    // Section 1
    COLD:  { left: 3.594, right: 3.325 },       // Table 3, column 1: constant 3.325; Pol. attitude +0.269
    MORAL: { left: 3.669, right: 3.201 },       // Table 3, column 1: ValueSalient −0.124; interaction +0.199
    LEFT_SHARE: 0.46                            // our reading of Fig. 4's star sizes ("left" = below the sample mean); used only for the average tick in the picture
  }
};

// ---------- a small seeded random number generator (mulberry32) ----------
function rng(seed) {
  var a = (seed >>> 0) || 1;
  return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function shuffle(arr, rand) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

// ---------- the stream of cards ----------
// Each debate is a chain of four cards whose order is fixed:
//   a reminded debate: the fact, its two moral statements, then the fact again with the two moral answers shown;
//   a plain debate:    the fact, the fact again with nothing shown, then its two moral statements.
// The six chains are woven into one stream. A free random weave keeps the chains but paces the evening badly (the moral
// statements of the plain debates pile up at the end, and the reminded returns wait twice as long as the plain ones).
// So the weave is one of ORDERS: every order of the 24 cards that keeps all of CONFIG.PACE. An order is written in
// roles: A-F is a role's fact, a-f one of its moral statements, 1-6 its return; roles A-C are reminded, D-F plain.
// Each evening draws one order, and draws which debate plays which role.
function parseOrder(s) {
  var out = [];
  for (var i = 0; i < s.length; i++) {
    var ch = s.charAt(i), r = 'ABCDEF'.indexOf(ch), kind = 'fact';
    if (r < 0) { r = 'abcdef'.indexOf(ch); kind = 'moral'; }
    if (r < 0) { r = '123456'.indexOf(ch); kind = 'again'; }
    if (r < 0) return null;
    out.push({ kind: kind, role: r, reminded: r < 3 });
  }
  return out;
}
// Does a list of cards keep the pacing rules? Cards need kind, reminded and a debate id (role or topic).
// With partial = true the list is the beginning of an evening, and only the rules that can already be judged are applied.
function paceOk(cards, id, partial) {
  var P = CONFIG.PACE, n = cards.length, first = {}, lastMoral = {}, nMoral = {}, seen = {}, kindRun = 0, debRun = 0, gaps = { r: [], p: [] };
  for (var i = 0; i < n; i++) {
    var c = cards[i], d = c[id], right = c.kind === 'moral';
    if (i === 0 && c.kind !== 'fact') return false;
    kindRun = i > 0 && (cards[i - 1].kind === 'moral') === right ? kindRun + 1 : 1; if (kindRun > P.KIND_RUN) return false;
    debRun = i > 0 && cards[i - 1][id] === d ? debRun + 1 : 1; if (debRun > P.DEBATE_RUN) return false;
    if (c.kind === 'fact') { if (first[d] != null) return false; first[d] = i; nMoral[d] = 0; }
    else if (first[d] == null) return false;
    else if (right) {
      if (c.reminded ? seen[d] : !seen[d]) return false;        // reminded: both moral statements before the return; plain: both after it
      lastMoral[d] = i; nMoral[d]++; if (nMoral[d] > 2) return false;
    } else {
      if (seen[d]) return false; seen[d] = true;
      if (c.reminded && nMoral[d] !== 2) return false;
      var gap = i - first[d] - 1; if (gap < P.GAP_MIN || gap > P.GAP_MAX) return false;
      if (c.reminded && i - lastMoral[d] - 1 < P.REMIND_AFTER) return false;
      gaps[c.reminded ? 'r' : 'p'].push(gap);
    }
  }
  if (partial) return true;
  if (n !== 4 * CONFIG.TOPICS.length || gaps.r.length !== CONFIG.N_REMINDED || gaps.p.length !== CONFIG.TOPICS.length - CONFIG.N_REMINDED) return false;
  for (var k in nMoral) if (nMoral[k] !== 2) return false;
  var last = cards[n - 1]; if (!(last.kind === 'again' && last.reminded)) return false;
  var mean = function (a) { var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; };
  if (Math.abs(mean(gaps.r) - mean(gaps.p)) > P.GAP_DIFF + 1e-9) return false;
  var tailRight = 0; for (var j = n - P.TAIL; j < n; j++) if (cards[j].kind === 'moral') tailRight++;
  return tailRight <= P.TAIL_RIGHT;
}
function orderOk(s, partial) { var cs = parseOrder(s); return !!cs && paceOk(cs, 'role', partial); }
function streamOk(cards) { return paceOk(cards, 'topic', false); }
var ORDERS = [
  'DAaEaF4dBbdCb1cc5e6e2ff3', 'DAaEaF4dBbdCb1cc5e6f2ef3', 'DAaEaF4dBbdCb1cc5e6f2fe3', 'DAaEaF4dBbdCc1bc5e6e2ff3',
  'DAaEaF4dBbdCc1bc5e6f2ef3', 'DAaEaF4dBbdCc1bc5e6f2fe3', 'DAaEaF4dBbdCc1cb5e6e2ff3', 'DAaEaF4dBbdCc1cb5e6f2ef3',
  'DAaEaF4dBbdCc1cb5e6f2fe3', 'DAaEaF4dBbd5b1eeCc6c2ff3', 'DAaEaF4dBbd5e1beCc6c2ff3', 'DAaEaF4dBbd5e1ebCc6c2ff3',
  'DAaEaF4dBdbCb1cc5e6e2ff3', 'DAaEaF4dBdbCb1cc5e6f2ef3', 'DAaEaF4dBdbCb1cc5e6f2fe3', 'DAaEaF4dBdbCc1bc5e6e2ff3',
  'DAaEaF4dBdbCc1bc5e6f2ef3', 'DAaEaF4dBdbCc1bc5e6f2fe3', 'DAaEaF4dBdbCc1cb5e6e2ff3', 'DAaEaF4dBdbCc1cb5e6f2ef3',
  'DAaEaF4dBdbCc1cb5e6f2fe3', 'DAaEaF4dBdb5b1eeCc6c2ff3', 'DAaEaF4dBdb5e1beCc6c2ff3', 'DAaEaF4dBdb5e1ebCc6c2ff3',
  'DAaEFa4dBbdCb1cc56ee2ff3', 'DAaEFa4dBbdCb1cc56ef2ef3', 'DAaEFa4dBbdCb1cc56ef2fe3', 'DAaEFa4dBbdCb1cc56fe2ef3',
  'DAaEFa4dBbdCb1cc56fe2fe3', 'DAaEFa4dBbdCc1bc56ee2ff3', 'DAaEFa4dBbdCc1bc56ef2ef3', 'DAaEFa4dBbdCc1bc56ef2fe3',
  'DAaEFa4dBbdCc1bc56fe2ef3', 'DAaEFa4dBbdCc1bc56fe2fe3', 'DAaEFa4dBbdCc1cb56ee2ff3', 'DAaEFa4dBbdCc1cb56ef2ef3',
  'DAaEFa4dBbdCc1cb56ef2fe3', 'DAaEFa4dBbdCc1cb56fe2ef3', 'DAaEFa4dBbdCc1cb56fe2fe3', 'DAaEFa4dBbd5b1eeC6cc2ff3',
  'DAaEFa4dBbd5e1beC6cc2ff3', 'DAaEFa4dBbd5e1ebC6cc2ff3', 'DAaEFa4dBdbCb1cc56ee2ff3', 'DAaEFa4dBdbCb1cc56ef2ef3',
  'DAaEFa4dBdbCb1cc56ef2fe3', 'DAaEFa4dBdbCb1cc56fe2ef3', 'DAaEFa4dBdbCb1cc56fe2fe3', 'DAaEFa4dBdbCc1bc56ee2ff3',
  'DAaEFa4dBdbCc1bc56ef2ef3', 'DAaEFa4dBdbCc1bc56ef2fe3', 'DAaEFa4dBdbCc1bc56fe2ef3', 'DAaEFa4dBdbCc1bc56fe2fe3',
  'DAaEFa4dBdbCc1cb56ee2ff3', 'DAaEFa4dBdbCc1cb56ef2ef3', 'DAaEFa4dBdbCc1cb56ef2fe3', 'DAaEFa4dBdbCc1cb56fe2ef3',
  'DAaEFa4dBdbCc1cb56fe2fe3', 'DAaEFa4dBdb5b1eeC6cc2ff3', 'DAaEFa4dBdb5e1beC6cc2ff3', 'DAaEFa4dBdb5e1ebC6cc2ff3'
];
function newGame(seed) {
  var rand = rng(seed), n = CONFIG.TOPICS.length;
  var cast = shuffle(CONFIG.TOPICS.map(function (_, i) { return i; }), rand);     // cast[role] = debate; roles 0..2 are the reminded ones
  var which = Math.floor(rand() * ORDERS.length), tmpl = parseOrder(ORDERS[which]);
  var ms = cast.map(function () { return rand() < 0.5 ? [0, 1] : [1, 0]; }), seenM = {};   // which of a debate's two moral statements comes first
  var cards = tmpl.map(function (c) {
    var card = { kind: c.kind, topic: cast[c.role], reminded: c.reminded };
    if (c.kind === 'moral') { card.m = ms[c.role][seenM[c.role] ? 1 : 0]; seenM[c.role] = true; }
    return card;
  });
  if (!streamOk(cards)) throw new Error('the order breaks the pacing rules');
  return { seed: seed, order: which, cards: cards, at: 0, fact: {}, again: {}, moral: {} };
}
function current(game) { return game.at < game.cards.length ? game.cards[game.at] : null; }
function done(game) { return game.at >= game.cards.length; }
// The player's answer to the current card, 1..5. Returns the card answered.
function answer(game, value) {
  var c = current(game); if (!c) return null;
  if (!(value >= 1 && value <= 5)) throw new Error('answer must be 1..5');
  if (c.kind === 'fact') game.fact[c.topic] = value;
  else if (c.kind === 'again') game.again[c.topic] = value;
  else { game.moral[c.topic] = game.moral[c.topic] || {}; game.moral[c.topic][c.m] = value; }
  game.at++;
  return c;
}
// What the return card shows above the fact: for a reminded debate, the player's own two moral answers, in the order
// they were asked; for a plain debate, nothing.
function reminder(game, topic) {
  var out = [];
  for (var i = 0; i < game.at; i++) { var c = game.cards[i]; if (c.kind === 'moral' && c.topic === topic && c.reminded) out.push({ text: CONFIG.TOPICS[topic].morals[c.m].text, answer: game.moral[topic][c.m] }); }
  return out;
}

// ---------- reading the answers ----------
// Which way the player's own moral answers point on a debate's fact: +1 toward "likely", −1 toward "unlikely",
// 0 if they point neither way (both in the middle, or the two pulling against each other).
function lean(game, topic) {
  var ms = CONFIG.TOPICS[topic].morals, got = game.moral[topic] || {}, sum = 0, k = 0;
  for (var i = 0; i < ms.length; i++) if (got[i] != null) { sum += ms[i].w * (got[i] - 3); k++; }
  return k ? sum / k : 0;
}
function direction(game, topic) { var l = lean(game, topic); return l >= CONFIG.LEAN_MIN ? 1 : l <= -CONFIG.LEAN_MIN ? -1 : 0; }
// One debate: the two answers to its fact, and how the second sits against the first and against the player's values.
//   'same'    the same answer twice
//   'toward'  moved, in the direction the player's moral answers point
//   'away'    moved, against that direction
//   'moved'   moved, and the moral answers point neither way
function readTopic(game, topic) {
  var a = game.fact[topic], b = game.again[topic], d = b - a, dir = direction(game, topic);
  var kind = d === 0 ? 'same' : dir === 0 ? 'moved' : (d > 0) === (dir > 0) ? 'toward' : 'away';
  return { topic: topic, reminded: game.cards.filter(function (c) { return c.topic === topic; })[0].reminded, first: a, second: b, steps: Math.abs(d), d: d, dir: dir, kind: kind };
}
function count(rows) {
  var c = { n: rows.length, same: 0, toward: 0, away: 0, moved: 0, changed: 0 };
  rows.forEach(function (r) { c[r.kind]++; if (r.kind !== 'same') c.changed++; });
  return c;
}
// The whole evening. The headline is one of five:
//   'still'    no fact got a different answer the second time
//   'pulled'   with the reminder, more answers moved toward the player's values than away, and more than moved that way without it
//   'against'  with the reminder, more answers moved away from the player's values than toward, and more than moved away without it
//   'both'     answers moved toward the player's values with the reminder, and at least as many did without it
//   'restless' answers changed, but the reminder made no difference to where they went
function result(game) {
  if (!done(game)) throw new Error('the stream is not finished');
  var rows = CONFIG.TOPICS.map(function (_, t) { return readTopic(game, t); });
  var R = rows.filter(function (r) { return r.reminded; }), P = rows.filter(function (r) { return !r.reminded; });
  var cR = count(R), cP = count(P), head;
  if (cR.changed + cP.changed === 0) head = 'still';
  else if (cR.away > cR.toward && cR.away > cP.away) head = 'against';
  else if (cR.toward >= 1 && cR.toward > cR.away && cR.toward > cP.toward) head = 'pulled';
  else if (cR.toward >= 1 && cR.toward > cR.away && cP.toward >= cR.toward) head = 'both';
  else head = 'restless';
  return { rows: rows, reminded: R, plain: P, countReminded: cR, countPlain: cP, head: head };
}
// The experiment in the numbers the end screen draws and says.
function paper() {
  var P = CONFIG.PAPER, s = P.LEFT_SHARE;
  var avg = function (c) { return s * c.left + (1 - s) * c.right; };
  var gapCold = P.COLD.left - P.COLD.right, gapMoral = P.MORAL.left - P.MORAL.right;
  return { cold: P.COLD, moral: P.MORAL, avgCold: avg(P.COLD), avgMoral: avg(P.MORAL), gapCold: gapCold, gapMoral: gapMoral,
    growth: (gapMoral - gapCold) / gapCold, leftMove: P.MORAL.left - P.COLD.left, rightMove: P.MORAL.right - P.COLD.right };
}

var M = { CONFIG: CONFIG, rng: rng, newGame: newGame, current: current, done: done, answer: answer, reminder: reminder,
  lean: lean, direction: direction, readTopic: readTopic, result: result, paper: paper, streamOk: streamOk, orderOk: orderOk, parseOrder: parseOrder, ORDERS: ORDERS };
if (typeof module !== 'undefined' && module.exports) module.exports = M;
