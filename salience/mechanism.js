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
  MIN_BETWEEN: 5,     // our choice: at least this many other cards between a fact and its return, so the return is not a memory test
  MAX_RUN: 2,         // our choice: never more than two cards in a row from the same debate, so the stream does not fall into rounds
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
// The six chains are woven into one stream at random. A weave is thrown away and redrawn if a fact returns too soon
// (MIN_BETWEEN) or if more than MAX_RUN cards in a row come from one debate.
function chainFor(t, reminded, rand) {
  var ms = rand() < 0.5 ? [0, 1] : [1, 0];
  var f1 = { kind: 'fact', topic: t, reminded: reminded }, f2 = { kind: 'again', topic: t, reminded: reminded };
  var m = ms.map(function (i) { return { kind: 'moral', topic: t, m: i, reminded: reminded }; });
  return reminded ? [f1, m[0], m[1], f2] : [f1, f2, m[0], m[1]];
}
function weave(chains, rand) {
  var pos = chains.map(function () { return 0; }), out = [], left = 0;
  chains.forEach(function (c) { left += c.length; });
  while (left > 0) {
    var r = rand() * left, k = 0;
    for (; k < chains.length; k++) { var rem = chains[k].length - pos[k]; if (r < rem) break; r -= rem; }
    out.push(chains[k][pos[k]++]); left--;
  }
  return out;
}
function streamOk(cards) {
  var first = {}, run = 1;
  for (var i = 0; i < cards.length; i++) {
    var c = cards[i];
    if (i > 0) { run = cards[i - 1].topic === c.topic ? run + 1 : 1; if (run > CONFIG.MAX_RUN) return false; }
    if (c.kind === 'fact') first[c.topic] = i;
    if (c.kind === 'again' && i - first[c.topic] - 1 < CONFIG.MIN_BETWEEN) return false;
  }
  return true;
}
function newGame(seed) {
  var rand = rng(seed), n = CONFIG.TOPICS.length;
  var order = shuffle(CONFIG.TOPICS.map(function (_, i) { return i; }), rand);
  var remindedSet = {}; order.slice(0, CONFIG.N_REMINDED).forEach(function (t) { remindedSet[t] = true; });
  var chains = [], cards = null;
  for (var t = 0; t < n; t++) chains.push(chainFor(t, !!remindedSet[t], rand));
  for (var tries = 0; tries < 5000 && !cards; tries++) { var w = weave(chains, rand); if (streamOk(w)) cards = w; }
  if (!cards) throw new Error('no stream found');
  return { seed: seed, cards: cards, at: 0, fact: {}, again: {}, moral: {} };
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
  lean: lean, direction: direction, readTopic: readTopic, result: result, paper: paper, streamOk: streamOk };
if (typeof module !== 'undefined' && module.exports) module.exports = M;
