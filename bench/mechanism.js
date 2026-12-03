// THE EMPTY BENCH — mechanism. The only copy: calibration.js runs this file in Node, build.py inlines it verbatim.
// Ported from: Bohnet, Frey & Huck (2001), "More Order with Less Law: On Contract Enforcement, Trust, and Crowding",
// American Political Science Review 95(1): 131-144, doi:10.1017/S0003055401000211.
// No DOM in here. Every rule that changes an outcome, and every random draw, lives in this file.
(function (root) {
'use strict';

var CONFIG = {
  // ---- the paper: the contract game of Figure 1, normalised payoffs ----
  a: 0.3,   // the first mover's loss when a breach goes unpunished (Experiment, Design: "a = .3")
  b: 1,     // the second mover's gain from an unpunished breach   (Experiment, Design: "b = 1")
  c: 0.3,   // the trial cost the liable breacher bears              (Experiment, Design: "c = .3")
  // the experiment's payoff table in cents (App. C; Experiment, Design), [first mover, second mover]
  cents: { noTrust: [50, 50], perform: [150, 150], liable: [150, 120], notLiable: [20, 250] },
  // the enforcement probabilities of the experiment (Table 3)
  expP: { low: 0.1, medium: 0.5, high: 0.9 },

  // ---- the game's units and court (ours) ----
  unit: 100,     // our choice: payoffs times 100 so that every sum on screen is a whole number
                 //   (done 100 and 100; ran and heard 100 and 70; ran and walked -30 and 200; not hired 0 and 0)
  seats: 10,     // our choice: the bench has ten seats, so p moves in tenths; 1, 5 and 9 are the experiment's p

  // ---- the town (ours) ----
  // Ten portraits stand for a large town, as the paper's law of large numbers asks ("enough individuals to ensure
  // that the law of large numbers can be applied"). h is the honest share; the portraits show h rounded to tenths.
  h0: 0.6,       // our choice: the honest share when the player takes the bench (six portraits of ten)
  recordJudges: 1, // our choice: last year, before the player, one judge sat (the experiment's low p)
  // Payoff-monotone dynamics (Theorem 1, App. B): h' = h e^(beta pi_H) / (h e^(beta pi_H) + (1-h) e^(beta pi_S)),
  // with pi in screen units. The paper fixes no speed; beta is ours, chosen so the town turns in a few years,
  // as the lab rooms turned in a few rounds (Figure 2). Calibration checks the discovery for beta from 0.004 to 0.02
  // and under the plain replicator of the paper's Corollary 1.
  beta: 0.01,
  // the ministry's letters: the most it will pay for in years 1 to 4 (ours; 5 and 9 are the experiment's p = .5, .9)
  letters: [5, 9, 6, 3],
  // then one judge for two years: the experiment's p = .1 of rounds 4-9 (Table 3), shortened
  closing: { judges: 1, years: 2 },
  // the townsfolk, most honest first. Who turns is the person at the edge: the last honest one goes sharp first,
  // the first sharp one goes straight first. Names and trades are ours.
  people: [
    { name: 'Ada', trade: 'baker' }, { name: 'Omar', trade: 'mason' }, { name: 'Lena', trade: 'tailor' },
    { name: 'Tom', trade: 'smith' }, { name: 'Rosa', trade: 'weaver' }, { name: 'Ferris', trade: 'glazier' },
    { name: 'Hugo', trade: 'carter' }, { name: 'Mei', trade: 'cooper' }, { name: 'Dov', trade: 'chandler' },
    { name: 'Platt', trade: 'roofer' }
  ],

  // ---- the experiment's record (Table 4), Exhibit A ----
  // per session, per round 1-9: [no trust, trust and breach, trust and performance]
  table4: {
    RLLB: { pairs: 10, past: 'low',    rows: [[4,5,1],[8,2,0],[10,0,0],[8,0,2],[3,2,5],[2,2,6],[3,1,6],[1,2,7],[5,0,5]] },
    RMLB: { pairs: 14, past: 'medium', rows: [[0,10,4],[0,12,2],[4,8,2],[10,4,0],[10,4,0],[10,2,2],[8,3,3],[4,6,4],[8,4,2]] },
    RHLB: { pairs: 14, past: 'high',   rows: [[0,2,12],[0,2,12],[0,2,12],[5,7,2],[8,2,4],[2,8,4],[7,4,3],[6,2,6],[4,2,8]] },
    FMLB: { pairs: 8,  past: 'medium', fixed: true, rows: [[0,1,7],[1,0,7],[0,0,8],[2,0,6],[0,0,8],[0,2,6],[4,0,4],[0,0,8],[8,0,0]] },
    RLLH: { pairs: 17, past: 'low',    rows: [[6,5,6],[3,6,8],[9,2,6],[6,5,6],[7,3,7],[7,3,7],[8,3,6],[9,3,5],[10,2,5]] },
    RMLH: { pairs: 14, past: 'medium', rows: [[0,8,6],[1,7,6],[1,8,5],[11,1,2],[10,1,3],[8,1,5],[8,0,6],[7,1,6],[8,0,6]] }
  }
};

// ---------- the contract game on a bench of ten ----------
function pay() {   // the four outcomes in screen units, [client, tradesperson]
  var u = CONFIG.unit;
  return { done: [u, u], heard: [u, Math.round(u * (1 - CONFIG.c))], walked: [-Math.round(u * CONFIG.a), Math.round(u * (1 + CONFIG.b))], none: [0, 0] };
}
function prob(k) { return k / CONFIG.seats; }
// What a client can expect from hiring a sharp one who will run: k cases in ten heard (her money back), the rest not.
// Kept as a whole number: (k * 100 + (10 - k) * (-30)) / 10.
function clientValue(k) { var P = pay(), n = CONFIG.seats; return (k * P.heard[0] + (n - k) * P.walked[0]) / n; }
// What a sharp one can expect from running, against P.done[1] for doing the job.
function runValue(k) { var P = pay(), n = CONFIG.seats; return (k * P.heard[1] + (n - k) * P.walked[1]) / n; }
// Proposition 1: the money-minded second mover breaches iff p < b/(b+c); the first mover enters with him iff
// p - a(1-p) > 0, i.e. p > a/(1+a). With the sharp keeping their word, the client hires them (1 > 0).
function sharpRuns(k) { return runValue(k) > pay().done[1]; }
function clientsHireSharp(k) { return sharpRuns(k) ? clientValue(k) > 0 : true; }
function regime(k) { return !clientsHireSharp(k) ? 'low' : sharpRuns(k) ? 'medium' : 'high'; }
// Expected earnings per year in the tradesperson's role (both types earn the same as clients).
function earnings(k) {
  var P = pay(), H = P.done[1], S;
  if (!clientsHireSharp(k)) S = P.none[1]; else if (sharpRuns(k)) S = runValue(k); else S = P.done[1];
  return { H: H, S: S };
}
function nextShare(h, k, beta, form) {
  var e = earnings(k), g = e.H - e.S, B = beta == null ? CONFIG.beta : beta;
  if (form === 'replicator') { var x = h + B * h * (1 - h) * g; return Math.min(1, Math.max(0, x)); }
  return h / (h + (1 - h) * Math.exp(-B * g));
}
function prevShare(h, k, beta) {  // the inverse of the exponential rule, for last year's record
  var e = earnings(k), E = Math.exp(-(beta == null ? CONFIG.beta : beta) * (e.H - e.S));
  return h * E / (1 - h + h * E);
}
function honestCount(h) { return Math.floor(CONFIG.seats * h + 0.5); }

// ---------- the dice: where a case lands on the bench ----------
function rng(seed) { // mulberry32 on a hashed string seed
  var s = 0, str = String(seed); for (var i = 0; i < str.length; i++) s = (Math.imul(s ^ str.charCodeAt(i), 2654435761) + 0x9e3779b9) | 0;
  return function () { s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- a year in the town ----------
// seats: an array of ten booleans (true = a judge sits there). draw: a function returning a uniform number in [0, 1).
function year(h, seats, draw, n) {
  var k = 0, i; for (i = 0; i < seats.length; i++) if (seats[i]) k++;
  var P = pay(), nH = honestCount(h), hire = clientsHireSharp(k), run = sharpRuns(k), folk = [];
  var kept = 0, ran = 0, idle = 0, heard = 0, walked = 0, realised = [];
  for (i = 0; i < CONFIG.people.length; i++) {
    var p = { i: i, name: CONFIG.people[i].name, trade: CONFIG.people[i].trade, type: i < nH ? 'H' : 'S' };
    if (p.type === 'H') { p.hired = true; p.kept = true; p.earned = P.done[1]; kept++; }
    else if (!hire) { p.hired = false; p.earned = P.none[1]; idle++; }
    else if (!run) { p.hired = true; p.kept = true; p.earned = P.done[1]; kept++; }
    else {
      p.hired = true; p.kept = false; p.ran = true; ran++;
      p.seat = Math.floor(draw() * CONFIG.seats); p.heard = !!seats[p.seat];
      if (p.heard) { heard++; p.earned = P.heard[1]; } else { walked++; p.earned = P.walked[1]; }
      realised.push(p.earned);
    }
    folk.push(p);
  }
  var h2 = nextShare(h, k), nH2 = honestCount(h2), turned = [];
  for (i = Math.min(nH, nH2); i < Math.max(nH, nH2); i++) turned.push({ i: i, name: CONFIG.people[i].name, trade: CONFIG.people[i].trade, to: nH2 < nH ? 'S' : 'H' });
  if (nH2 < nH) turned.reverse();   // the last honest one turns first
  var e = earnings(k);
  return { year: n, judges: k, seats: seats.slice(), regime: regime(k), clientValue: clientValue(k), runValue: runValue(k),
    hires: hire, runs: run, hStart: h, honestStart: nH, folk: folk, kept: kept, ran: ran, idle: idle, heard: heard, walked: walked,
    earnH: e.H, earnS: e.S, realised: realised, hEnd: h2, honestEnd: nH2, turned: turned,
    shareMove: Math.round(100 * h2) - Math.round(100 * h) };
}
function bench(k) { var s = []; for (var i = 0; i < CONFIG.seats; i++) s.push(i < k); return s; }

// ---------- a game ----------
function newGame(seed) {
  var sd = seed == null ? String(Math.floor(Math.random() * 1e9)) : String(seed);
  var g = { seed: sd, draw: rng(sd), h: CONFIG.h0, years: [], over: false };
  var hPrev = prevShare(CONFIG.h0, CONFIG.recordJudges);
  g.record = year(hPrev, bench(CONFIG.recordJudges), g.draw, 0);
  return g;
}
function yearsTotal() { return CONFIG.letters.length + CONFIG.closing.years; }
function ceiling(g) { var n = g.years.length; return n < CONFIG.letters.length ? CONFIG.letters[n] : CONFIG.closing.judges; }
function closing(g) { return g.years.length >= CONFIG.letters.length; }
function sit(g, seats) {   // the player's act: sit a year with these seats filled
  if (g.over) throw new Error('the game is over');
  var k = 0; for (var i = 0; i < seats.length; i++) if (seats[i]) k++;
  if (seats.length !== CONFIG.seats) throw new Error('the bench has ten seats');
  if (k > ceiling(g)) throw new Error('the ministry pays for ' + ceiling(g) + ' judges, not ' + k);
  if (closing(g) && k !== CONFIG.closing.judges) throw new Error('the closing years sit with ' + CONFIG.closing.judges + ' judge');
  var y = year(g.h, seats, g.draw, g.years.length + 1);
  y.ceiling = ceiling(g); y.closing = closing(g);
  g.years.push(y); g.h = y.hEnd;
  if (g.years.length >= yearsTotal()) g.over = true;
  return y;
}
// A whole history from the start under a list of judge counts (for the verdict's other roads and for calibration).
function path(ks, opts) {
  opts = opts || {}; var h = opts.h0 == null ? CONFIG.h0 : opts.h0, out = { kept: 0, ran: 0, idle: 0, honest: [], h: [] };
  for (var t = 0; t < ks.length; t++) {
    var k = ks[t], n = honestCount(h), hire = clientsHireSharp(k), run = sharpRuns(k);
    out.honest.push(n); out.h.push(h);
    if (!hire) { out.kept += n; out.idle += CONFIG.seats - n; }
    else if (run) { out.kept += n; out.ran += CONFIG.seats - n; }
    else out.kept += CONFIG.seats;
    h = nextShare(h, k, opts.beta, opts.form);
  }
  out.end = honestCount(h); out.hEnd = h; return out;
}
function roads() {  // the two answers the paper's regimes suggest, on the same letters
  var L = CONFIG.letters, tail = []; for (var i = 0; i < CONFIG.closing.years; i++) tail.push(CONFIG.closing.judges);
  var all = L.concat(tail), deter = L.map(function (c) { return sharpRuns(c) ? 0 : c; }).concat(tail);
  return { all: path(all), deter: path(deter), allJudges: all, deterJudges: deter };
}
function summary(g) {
  var s = { kept: 0, ran: 0, idle: 0, heard: 0, walked: 0, medium: [], high: [], low: [], refused: [] };
  g.years.forEach(function (y) {
    s.kept += y.kept; s.ran += y.ran; s.idle += y.idle; s.heard += y.heard; s.walked += y.walked;
    s[y.regime].push(y.year);
    if (!y.closing && y.judges < y.ceiling) s.refused.push(y.year);
  });
  s.possible = CONFIG.seats * g.years.length;
  s.honestStart = honestCount(CONFIG.h0); s.honestEnd = honestCount(g.h);
  s.lowest = Math.min.apply(null, [s.honestStart].concat(g.years.map(function (y) { return y.honestEnd; })));
  return s;
}
// Exhibit A: the share of pairs who made a contract and kept it (the paper's efficiency rate, Figure 2), per round.
function efficiency(session) { var S = CONFIG.table4[session]; return S.rows.map(function (r) { return r[2] / S.pairs; }); }

var M = { CONFIG: CONFIG, pay: pay, prob: prob, clientValue: clientValue, runValue: runValue, sharpRuns: sharpRuns,
  clientsHireSharp: clientsHireSharp, regime: regime, earnings: earnings, nextShare: nextShare, prevShare: prevShare,
  honestCount: honestCount, rng: rng, year: year, bench: bench, newGame: newGame, yearsTotal: yearsTotal, ceiling: ceiling,
  closing: closing, sit: sit, path: path, roads: roads, summary: summary, efficiency: efficiency };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.Mech = M;
})(this);
