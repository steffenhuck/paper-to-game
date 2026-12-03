// The Folded Card — the mechanism. The single source of truth: every rule that affects an outcome, every random draw,
// and every sentence the game uses to say what a day or a week came to, lives here. Runs unchanged in Node
// (calibration.js, loop.js) and in the browser (inlined verbatim by build.py). The interface only passes the player's
// choices in and shows what comes back.
//
// Paper: Huck, Szech & Wenner (2025), "More effort with less pay: On information avoidance, optimistic beliefs, and
// performance", European Economic Review 174:104965, doi:10.1016/j.euroecorev.2025.104965 (open access, CC BY).
// Kind: RECONSTRUCTED. Each pay board the player can write is one of the paper's treatments, and each worker's hour is
// drawn from a distribution with that treatment's mean and spread (Table 1, Table 2, Sect. 4.2). Two boards the paper
// never ran as a whole room ("a euro for everyone", "ten cents for everyone") are calibrated to the half-rooms that
// knew that wage, which is how the paper itself reads those cells; they are tagged EXTRAPOLATED below. The client, the
// price per string, the crew of sixteen and the six days are this game's.

const CONFIG = {
  // ---- The room (ours) -------------------------------------------------------------------------------------------
  crew: 16,                    // our choice: sixteen desks, four rows of four, each big enough to watch on a phone (the lab sat 24-48 a session)
  days: 6,                     // our choice: Monday to Saturday; enough days to find the card and still not try every board
  dayNames: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  pricePerString: 3,           // our choice: what the client pays per correct string. Declared, not the paper's. The sealed
                               // card keeps the most for any price above about 1.50 (see calibration-result.txt, "price sweep");
                               // below that, the ten-cent room keeps more per euro because its wages are near zero.
  hourSeconds: 6,              // our choice: the lab's 60 minutes play in about six seconds
  maxStrings: 60,              // Fig. 1: the most anyone solved in an hour was just under 60; an hour cannot hold more
  openerChars: 8,              // our choice: the player types one 8-character string backwards; the lab's were 60 (Sect. 2)
  openerSeconds: 12,           // our choice: a taste of the task, not the hour

  // ---- Wages (Sect. 2) -------------------------------------------------------------------------------------------
  wageLow: 0.1,                // Sect. 2: the low piece rate, 0.1 EUR per correct string
  wageHigh: 1,                 // Sect. 2: the high piece rate, 1 EUR
  wageFixed: 0.55,             // Sect. 2, Fixed Wage: the expected piece rate paid for sure
  wageFixed80: 0.8,            // Sect. 4.2: the additional treatment, 0.8 EUR for sure

  // ---- Strings an hour per worker: mean and standard deviation, drawn as a rounded normal clipped to [0, maxStrings] --
  // Clipping shifts the ten-cent mean up by about 0.2; calibration.js checks the simulated means against the tables.
  out: {
    fixed10:  { mean: 18.90, sd: 11.03, median: 19 }, // EXTRAPOLATED: Table 2, pooled w = 0.1 (half-rooms told they had the low wage)
    fixed55:  { mean: 24.66, sd: 9.58,  median: 24 }, // Table 1, Fixed Wage 0.55, N = 47
    fixed80:  { mean: 27.87, sd: 8.57,  median: 28 }, // Sect. 4.2, Fixed Wage 0.8, N = 47
    fixed100: { mean: 25.83, sd: 8.56,  median: 25 }, // EXTRAPOLATED: Table 2, pooled w = 1 (half-rooms told they had the high wage)
    sealed:   { mean: 28.02, sd: 8.41,  median: 28 }, // Table 1, No Info, N = 48: nobody sees the card till the hour is up
    shownHigh:{ mean: 26.21, sd: 8.75,  median: 26 }, // Table 1, Full Info, w = 1, N = 24: told at the start they have the euro
    shownLow: { mean: 20.67, sd: 10.49, median: 22 }, // Table 1, Full Info, w = 0.1, N = 24: told at the start they have ten cents
    askAvoid: { mean: 30.00, sd: 9.35,  median: 29 }, // Table 1, Info Choice, unknown, N = 30: chose not to look
    askHigh:  { mean: 25.53, sd: 9.86,  median: 23 }, // Table 1, Info Choice, w = 1, N = 30: looked, and had the euro
    askLow:   { mean: 17.69, sd: 11.37, median: 17 }  // Table 1, Info Choice, w = 0.1, N = 35: looked, and had ten cents
  },
  avoidShare: 30 / 95,         // Sect. 3: 30 of 95 subjects in Info Choice chose not to see their piece rate (31.6%)
  aggregates: {                // Table 1, aggregate rows, used by calibration.js to check the mixtures
    fullInfo: 23.44, infoChoice: 24.05, infoChoiceReceivers: 21.31 // Sect. 3: receivers 21.31 vs avoiders 30, p = 0.0002
  },
  pValues: {                   // the paper's tests, kept so the verdict can say how sure the paper is
    sealedVsFixed55: 0.0015,   // Sect. 3: 28.78 (unknown, pooled) vs 24.66 (Fixed Wage 0.55)
    sealedVsKnownHigh: 0.0645, // Table 2: unknown vs w = 1, pooled
    noInfoVsFullInfo: 0.0274,  // Sect. 3: 28.02 vs 23.44
    knownHighVsLow: 0.043,     // Sect. 3: Full Info, 26.21 vs 20.67
    fixed80VsKnownHigh: 0.1953,// Sect. 4.2: 27.87 vs w = 1
    fixed100VsFixed55: 0.2073  // Table 2: w = 1 vs 0.55, pooled
  },
  // Reasons the lab's avoiders gave (footnote 17 and Sect. 4.1): 7 of 30 to keep their motivation up, 8 of 30 to keep
  // the pressure off. Quoted on screen as colour, after the game has said the result in its own voice.
  quotes: {
    avoidHope: 'I wanted to keep my motivation up with the hope of receiving the higher amount.',   // footnote 17
    avoidPressure: 'I didn’t look at the card to take the pressure off myself. That would have made my work even more incorrect.', // footnote 17
    look: 'I wanted to know whether putting in effort would be worthwhile. If the wage had been low, I would not have bothered.' // footnote 18
  },

  // ---- Words (ours) ----------------------------------------------------------------------------------------------
  sameBand: 1.5,               // our choice: two boards whose strings a head differ by under 1.5 are "about the same"
  fewBand: 4                   // our choice: under 4 is "a few more"; above, "a good deal more"
};

// ---- Random numbers (mulberry32; the seed is in the URL and replayable) -------------------------------------------
function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function normal(rng) {         // Box-Muller
  let u = 0, v = 0;
  while (u === 0) u = rng();
  while (v === 0) v = rng();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
// A normal clipped at 0 has a higher mean and a smaller spread than the normal it came from; for the low-wage cells
// (mean 18, sd 11) the difference is a few tenths. So the draw uses pre-clip parameters solved once per cell, such that
// the clipped draw's mean and sd are the table's. The upper clip at 60 is negligible and left as it is.
function phi(z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }
function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)); const d = phi(z) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - d : d; }
const _cellParams = new Map();
function cellParams(cell) {        // (mu, sigma) of the normal whose clip at 0 has cell.mean and cell.sd
  const key = cell.mean + '/' + cell.sd; if (_cellParams.has(key)) return _cellParams.get(key);
  let mu = cell.mean, sg = cell.sd;
  for (let i = 0; i < 60; i++) {
    const z = mu / sg, m = mu * Phi(z) + sg * phi(z), m2 = (mu * mu + sg * sg) * Phi(z) + mu * sg * phi(z);
    const sd = Math.sqrt(Math.max(1e-9, m2 - m * m));
    mu += cell.mean - m; sg *= cell.sd / sd;
  }
  const p = { mu, sg }; _cellParams.set(key, p); return p;
}
function drawStrings(rng, cell) {   // one worker's hour under one cell of the paper's tables
  const p = cellParams(cell);
  const x = Math.round(p.mu + p.sg * normal(rng));
  return Math.max(0, Math.min(CONFIG.maxStrings, x));
}
function shuffle(rng, arr) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}

// ---- The boards the player can write ------------------------------------------------------------------------------
// id, what the board says, what it costs the player per string, and which of the paper's treatments it is.
const BOARDS = [
  { id: 'fixed10',  kind: 'fixed', wage: 0.1,  title: '10 cents a string', treatment: 'a low wage, told (extrapolated from Full Info and Info Choice, w = 0.1)' },
  { id: 'fixed55',  kind: 'fixed', wage: 0.55, title: '55 cents a string', treatment: 'Fixed Wage 0.55' },
  { id: 'fixed80',  kind: 'fixed', wage: 0.8,  title: '80 cents a string', treatment: 'Fixed Wage 0.8 (the additional treatment)' },
  { id: 'fixed100', kind: 'fixed', wage: 1,    title: '1 euro a string',   treatment: 'a high wage, told (extrapolated from Full Info and Info Choice, w = 1)' },
  { id: 'shown',    kind: 'card', info: 'shown', title: 'the card, unfolded for all', treatment: 'Full Info' },
  { id: 'ask',      kind: 'card', info: 'ask',   title: 'the card, folded; ask and you may see it', treatment: 'Info Choice' },
  { id: 'sealed',   kind: 'card', info: 'sealed', title: 'the card, folded till six', treatment: 'No Info' }
];
function board(id) { return BOARDS.find(b => b.id === id); }
function costWords(id) {          // what the board costs the player per string, as the morning screen says it
  const b = board(id);
  if (b.kind === 'fixed') return 'Costs you ' + euro(b.wage) + ' a string.';
  return 'Half the desks hold a red chip, half a black. The card names the colour that gets 1 euro a string; the other colour gets 10 cents. Costs you about 55 cents a string.';
}
function euro(x) {                // 0.1 -> "10 cents", 1 -> "1 euro", 2.5 -> "2.50 euros"
  if (x < 1) return Math.round(x * 100) + ' cents';
  if (x === 1) return '1 euro';
  return (Math.round(x * 100) / 100).toFixed(x % 1 ? 2 : 0) + ' euros';
}

// ---- A game ------------------------------------------------------------------------------------------------------
function newGame(seed) {
  const rng = makeRng(seed);
  // the opener: the player's own chip and the card's colour, drawn now so they are fixed for this seed
  const openerCardRed = rng() < 0.5;
  return { seed, rng, day: 0, days: [], opener: { chip: 'red', cardRed: openerCardRed, looked: null, typed: 0 }, board: null };
}
function alphabet() { return 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'; } // Sect. 2: numbers, upper and lower case; look-alikes dropped (ours)
function makeString(rng, n) {      // a string of the task's kind, n characters (the lab's were 60)
  const a = alphabet(); let s = '';
  for (let i = 0; i < n; i++) s += a[Math.floor(rng() * a.length)];
  return s;
}

// The day: the player has written a board; the hour runs. Everything random about the day is drawn here, in order:
// chips, the card's colour, who asks to see it, each desk's strings. Returns the day's record.
function runDay(game, boardId) {
  const b = board(boardId); const rng = game.rng; const n = CONFIG.crew;
  const chips = shuffle(rng, Array.from({ length: n }, (_, i) => (i < n / 2 ? 'red' : 'black')));
  const cardRed = b.kind === 'card' ? rng() < 0.5 : null;     // Sect. 2: one folded card a session, drawn at random
  const desks = [];
  for (let i = 0; i < n; i++) {
    const d = { seat: i + 1, chip: chips[i], wage: null, knows: false, asked: null, strings: 0, cell: null };
    if (b.kind === 'fixed') { d.wage = b.wage; d.knows = true; d.cell = b.id; }
    else {
      const high = (chips[i] === 'red') === cardRed; d.wage = high ? CONFIG.wageHigh : CONFIG.wageLow;
      if (b.info === 'shown') { d.knows = true; d.cell = high ? 'shownHigh' : 'shownLow'; }
      else if (b.info === 'ask') { d.asked = rng() < CONFIG.avoidShare ? false : true; d.knows = d.asked; d.cell = d.asked ? (high ? 'askHigh' : 'askLow') : 'askAvoid'; }
      else { d.knows = false; d.cell = 'sealed'; }
    }
    d.strings = drawStrings(rng, CONFIG.out[d.cell]);
    d.pay = Math.round(d.strings * d.wage * 100) / 100;
    desks.push(d);
  }
  const strings = desks.reduce((s, d) => s + d.strings, 0);
  const wages = Math.round(desks.reduce((s, d) => s + d.pay, 0) * 100) / 100;
  const revenue = strings * CONFIG.pricePerString;
  const kept = Math.round((revenue - wages) * 100) / 100;
  const rec = { day: game.day, name: CONFIG.dayNames[game.day], boardId, cardRed, desks, strings, perHead: strings / n, wages, revenue, kept,
    askers: b.info === 'ask' ? desks.filter(d => d.asked).length : null, costPerString: strings ? wages / strings : 0 };
  if (b.kind === 'card') {
    const hi = desks.filter(d => d.wage === CONFIG.wageHigh), lo = desks.filter(d => d.wage === CONFIG.wageLow);
    rec.split = { hiStrings: hi.reduce((s, d) => s + d.strings, 0), loStrings: lo.reduce((s, d) => s + d.strings, 0) };
    rec.splitWords = 'The ' + (CONFIG.crew / 2) + ' desks on 1 euro typed ' + rec.split.hiStrings + ' strings, the ' + (CONFIG.crew / 2) + ' on 10 cents typed ' + rec.split.loStrings + ': ' + centsPerString(rec.costPerString) + ' a string, ' + (rec.costPerString > 0.56 ? 'over' : rec.costPerString < 0.54 ? 'under' : 'about') + ' the 55 cents an even split would cost.';
  }
  rec.words = dayWords(rec, game.days);
  game.days.push(rec); game.day++;
  return rec;
}

// ---- Words the game says after a day, in its own voice, before anyone else speaks --------------------------------
function n0(x) { return Math.round(x).toLocaleString('en-GB'); }
function dayWords(rec, earlier) {
  const b = board(rec.boardId); const per = Math.round(rec.perHead);
  let s = rec.name + '. ' + cap(b.title) + '. The room typed ' + n0(rec.strings) + ' strings, about ' + per + ' a desk. ';
  if (b.kind === 'card') {
    const col = rec.cardRed ? 'RED' : 'BLACK';
    if (b.info === 'ask') s += rec.askers + ' of ' + CONFIG.crew + ' asked to see the card; ' + (CONFIG.crew - rec.askers) + ' did not. ';
    s += 'At six the card said ' + col + ': the ' + (CONFIG.crew / 2) + ' ' + col.toLowerCase() + ' chips get 1 euro a string, the other ' + (CONFIG.crew / 2) + ' get 10 cents. ';
  }
  s += 'The client paid ' + n0(rec.revenue) + ' euros, you paid the room ' + n0(rec.wages) + ' euros, so you kept ' + n0(rec.kept) + ' euros.';
  const prev = earlier.length ? earlier[earlier.length - 1] : null;
  if (prev) {
    const diff = rec.perHead - prev.perHead; const ad = Math.abs(diff);
    if (ad < CONFIG.sameBand) s += ' About as many strings a desk as ' + prev.name + '.';
    else s += ' ' + (ad < CONFIG.fewBand ? 'A few' : 'A good deal') + ' ' + (diff > 0 ? 'more' : 'fewer') + ' strings a desk than ' + prev.name + '.';
  }
  return s;
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
const ROOM_RULE = 'Every desk\u2019s hour is its own draw: two days under the same board come out different, by luck.'; // said on the play screen, where the draw happens

// ---- The desks' own lines (footnotes 17-18), colour after the result --------------------------------------------
function deskLine(rec, rng) {
  const b = board(rec.boardId);
  if (b.info === 'ask') {
    const r = rng ? rng() : 0.5;
    return (r < 7 / 15 ? CONFIG.quotes.avoidHope : CONFIG.quotes.avoidPressure); // Sect. 4.1: 7 of 30 said motivation, 8 of 30 pressure
  }
  return null;
}

// ---- Expected values, for the verdict's "best week" and for calibration -----------------------------------------
function expectedPerHead(boardId) {   // expected strings a desk and expected wage a desk under a board, from the tables
  const o = CONFIG.out; const b = board(boardId);
  if (b.kind === 'fixed') return { strings: o[b.id].mean, wages: o[b.id].mean * b.wage };
  if (b.info === 'sealed') return { strings: o.sealed.mean, wages: o.sealed.mean * (CONFIG.wageHigh + CONFIG.wageLow) / 2 };
  if (b.info === 'shown') return { strings: (o.shownHigh.mean + o.shownLow.mean) / 2, wages: (o.shownHigh.mean * CONFIG.wageHigh + o.shownLow.mean * CONFIG.wageLow) / 2 };
  const a = CONFIG.avoidShare, l = (1 - a) / 2;
  return { strings: a * o.askAvoid.mean + l * o.askHigh.mean + l * o.askLow.mean,
           wages: a * o.askAvoid.mean * (CONFIG.wageHigh + CONFIG.wageLow) / 2 + l * o.askHigh.mean * CONFIG.wageHigh + l * o.askLow.mean * CONFIG.wageLow };
}
function expectedKept(boardId, price) {
  const e = expectedPerHead(boardId); return (e.strings * (price == null ? CONFIG.pricePerString : price) - e.wages) * CONFIG.crew;
}
function bestBoard(price) {
  return BOARDS.map(b => ({ id: b.id, kept: expectedKept(b.id, price) })).sort((x, y) => y.kept - x.kept)[0];
}

// ---- The verdict ----------------------------------------------------------------------------------------------------
function verdict(game) {
  const days = game.days; const total = days.reduce((s, d) => s + Math.round(d.kept), 0); // the sum of the days' figures as the player saw them
  const best = bestBoard(); const bestWeek = Math.round(best.kept * CONFIG.days);
  const used = {}; days.forEach(d => { (used[d.boardId] = used[d.boardId] || []).push(d); });
  const ids = Object.keys(used);
  const perBoard = ids.map(id => { const ds = used[id]; return { id, days: ds.length, perHead: ds.reduce((s, d) => s + d.perHead, 0) / ds.length, cost: ds.reduce((s, d) => s + d.wages, 0) / ds.reduce((s, d) => s + d.strings, 0), kept: ds.reduce((s, d) => s + d.kept, 0) }; });
  perBoard.sort((x, y) => y.perHead - x.perHead);
  const sealedDays = (used.sealed || []).length; const cardDays = sealedDays + (used.ask || []).length + (used.shown || []).length;
  const firstSealed = days.findIndex(d => d.boardId === 'sealed');
  // what the player did, in one line
  let did;
  if (sealedDays === CONFIG.days) did = 'You kept the card folded every day and never showed it.';
  else if (sealedDays > 0) did = 'You found the folded card on ' + days[firstSealed].name + ' and kept it sealed on ' + sealedDays + ' day' + (sealedDays > 1 ? 's' : '') + '.';
  else if (cardDays > 0) did = 'You wrote the card up ' + cardDays + ' day' + (cardDays > 1 ? 's' : '') + ', but you let the room see it.';
  else did = 'You wrote a sure wage on the board all ' + CONFIG.days + ' days and never tried the card.';
  // the fate, in words, from what the player's own room did
  const bestOwn = perBoard[0];
  let fate = 'Your room typed the most under ' + board(bestOwn.id).title + ': about ' + Math.round(bestOwn.perHead) + ' strings a desk, at ' + centsPerString(bestOwn.cost) + ' each' + (bestOwn.days > 1 ? ', over ' + bestOwn.days + ' days' : '') + '.';
  const ownSealed = perBoard.find(p => p.id === 'sealed');
  if (ownSealed && bestOwn.id !== 'sealed') fate += ' Your sealed-card day' + (ownSealed.days > 1 ? 's' : '') + ' came out at about ' + Math.round(ownSealed.perHead) + ' a desk where the lab\u2019s came out at 28: luck, in a room of sixteen.';
  else if (ownSealed && ownSealed.perHead > CONFIG.out.sealed.mean + 2) fate += ' That is a little above the lab\u2019s 28: a lucky room.';
  // the comparison with the paper, in words
  const paper = [
    'In the lab, the desks that never saw their wage typed the most of all: about 28 strings an hour, for 55 cents a string on average.',
    'The desks paid 55 cents for sure typed about 25. Same price a string; a good deal less typing. The desks paid a full euro typed about 26: a euro a string for about the same typing as 55 cents bought.',
    'Unfold the card and the gain goes: the half told they had the euro typed about 26, the half told they had ten cents about 21.',
    'Given the choice, about one desk in three refused to look, and those typed the most of anyone, about 30. The ones who looked typed like the ones who were shown.',
    'Paid 80 cents for sure, the desks typed about 28, as many as under the sealed card, for 80 cents a string instead of 55.'
  ];
  return { total, bestWeek, bestId: best.id, did, fate, perBoard, paper, sealedDays, cardDays, gap: bestWeek - total };
}
function centsPerString(c) { return c < 0.995 ? Math.round(c * 100) + ' cents' : euro(Math.round(c * 100) / 100); }

// ---- Exports (Node) / globals (browser) ------------------------------------------------------------------------
const MECH = { CONFIG, BOARDS, ROOM_RULE, board, costWords, euro, makeRng, normal, drawStrings, cellParams, newGame, runDay, dayWords, deskLine, expectedPerHead, expectedKept, bestBoard, verdict, makeString, alphabet, centsPerString };
if (typeof module !== 'undefined' && module.exports) module.exports = MECH;
else if (typeof window !== 'undefined') window.MECH = MECH;
