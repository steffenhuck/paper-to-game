// Half a Court — the mechanism. Single source of truth: every rule that moves a number lives here.
// Runs unchanged in Node (module.exports) and in the browser (window.HalfCourt). The HTML embeds this file verbatim.
// Paper: Bohnet, Frey & Huck (2001), More Order with Less Law, APSR 95(1): 131-144.
(function (root) {
  'use strict';

  const CONFIG = {
    paper: {
      b: 1.0,             // Fig. 1 gain from unpunished breach; App. C: $2.50 vs $1.50 over a 50c outside option -> b = 1
      c: 0.3,             // Fig. 1 legal cost of the liable breacher; App. C: $1.50 -> $1.20 -> c = .3
      a: 0.5,             // our choice: a cheated merchant keeps nothing (App. C pays 20c, i.e. a = .3), so careless trust under the weak court costs
      aExperiment: 0.3,   // App. C; used only by the calibration check of the payoff map
    },
    coins: {
      outside: 5,         // App. C: 50c each when player 1 chooses A, divided by 10
      unit: 10,           // App. C: $1.00 of surplus per performed contract, divided by 10
    },
    courts: {             // probability that a runaway is held liable (red card)
      strong: 0.9,        // Table 3, High p = .9
      half: 0.5,          // Table 3, Medium p = .5
      weak: 0.1,          // Table 3, Low p = .1
    },
    deck: 10,             // App. C / fn. 20: chance drawn from a pile of red and black cards; ten cards show p in tenths
    schedule: ['strong', 'half', 'half', 'half', 'weak', 'weak', 'weak', 'weak'], // our choice, after Table 3 (a history, then the low court)
    skippers: 10,         // our choice: second movers in the port
    startHonest: 6,       // our choice: honest (type H) skippers at the start
    merchants: 10,        // our choice: first movers; the player is merchant 0, the other nine follow Prop. 1 / App. A
    meetings: 3,          // our choice: each skipper meets this many merchants a season; the player sees this many faces
    looks: {              // our choice: App. A's noisy signal of type, made discrete
      names: ['steady', 'unsure', 'shifty'],
      honest: [0.70, 0.25, 0.05],
      crook: [0.05, 0.25, 0.70],
    },
    switchGap: 2,         // our choice: a kind gains a member only if its average take per meeting (rounded) is at least this much higher
    switchesPerSeason: 1, // our choice: growth-monotonic crowding (Prop. 2, App. B), one skipper per season
    floor: {              // our choice: a seed is dealt only if the lesson can appear (a floor, not a ramp)
      shiftyIn: [[0], [1, 2, 3]], // the player meets a shifty face in season 1 (strong) and at least one under the half-strong court
      maxLampsAfterHalf: 4,      // with the paper's merchant in the seat, the half-strong seasons leave at most 4 honest
      minRecovery: 2,            // and the weak seasons win back at least 2
    },
    ghosts: {             // the paper's policy comparison for a medium regime (Discussion): less law vs. more law vs. no change
      from: 4,            // our choice: the ghosts branch from your own port where the court turned weak (after season 4)
      leftHalf: ['strong', 'half', 'half', 'half', 'half', 'half', 'half', 'half'],
      madeStrong: ['strong', 'half', 'half', 'half', 'strong', 'strong', 'strong', 'strong'],
    },
    data: {               // Table 4, Berkeley sessions (random matching); Fig. 2 = perform / pairs
      RLLB: { label: 'weak court all along', pairs: 10, courts: ['weak', 'weak', 'weak', 'weak', 'weak', 'weak', 'weak', 'weak', 'weak'],
        noTrust: [4, 8, 10, 8, 3, 2, 3, 1, 5], breach: [5, 2, 0, 0, 2, 2, 1, 2, 0], perform: [1, 0, 0, 2, 5, 6, 6, 7, 5] },
      RMLB: { label: 'half-strong court first', pairs: 14, courts: ['half', 'half', 'half', 'weak', 'weak', 'weak', 'weak', 'weak', 'weak'],
        noTrust: [0, 0, 4, 10, 10, 10, 8, 4, 8], breach: [10, 12, 8, 4, 4, 2, 3, 6, 4], perform: [4, 2, 2, 0, 0, 2, 3, 4, 2] },
      RHLB: { label: 'strong court first', pairs: 14, courts: ['strong', 'strong', 'strong', 'weak', 'weak', 'weak', 'weak', 'weak', 'weak'],
        noTrust: [0, 0, 0, 5, 8, 2, 7, 6, 4], breach: [2, 2, 2, 7, 2, 8, 4, 2, 2], perform: [12, 12, 12, 2, 4, 4, 3, 6, 8] },
      table5PerformanceRate: [0.41, 0.61, 0.63, 0.69, 0.67, 0.77], // Table 5, rounds 4-9, all random-matching sessions (as printed)
    },
  };

  // ---------- payoffs (Fig. 1 in coins) ----------
  function payoffs(a) {
    const o = CONFIG.coins.outside, u = CONFIG.coins.unit, P = CONFIG.paper;
    const A = (a === undefined) ? P.a : a;
    return {
      pass:    [o, o],                                  // no trust: (0, 0)
      kept:    [o + u, o + u],                          // trust, perform: (1, 1)
      caught:  [o + u, o + Math.round(u * (1 - P.c))], // breach, liable: (1, 1 - c)
      escaped: [o - Math.round(u * A), o + Math.round(u * (1 + P.b))], // breach, not liable: (-a, 1 + b)
    };
  }
  const PAY = payoffs();

  function courtP(name) { return CONFIG.courts[name]; }
  function redCards(name) { return Math.round(courtP(name) * CONFIG.deck); }

  // Prop. 1: a money-only skipper breaches iff running pays him more than delivering, i.e. p < b/(b+c)
  function crookRuns(p) { return p * PAY.caught[1] + (1 - p) * PAY.escaped[1] > PAY.kept[1]; }

  // App. A: posterior that a face with this look is honest, with the port's honest count as prior
  function posteriorHonest(look, honestCount) {
    const h = honestCount / CONFIG.skippers, Lh = CONFIG.looks.honest[look], Lm = CONFIG.looks.crook[look];
    const num = h * Lh, den = h * Lh + (1 - h) * Lm;
    return den > 0 ? num / den : 0;
  }
  // Expected coins for a merchant who trusts this face
  function trustValue(look, honestCount, p) {
    const q = posteriorHonest(look, honestCount);
    const crook = crookRuns(p) ? p * PAY.caught[0] + (1 - p) * PAY.escaped[0] : PAY.kept[0];
    return q * PAY.kept[0] + (1 - q) * crook;
  }
  // The paper's first mover: trust iff that beats keeping the crate (Prop. 1, App. A)
  function paperTrusts(look, honestCount, p) { return trustValue(look, honestCount, p) > PAY.pass[0]; }

  // ---------- randomness: every draw is fixed by (seed, season), never by what anyone chose ----------
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return function () { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function seasonDraws(seed, t) {
    const R = rng((seed * 1000003 + (t + 1) * 7919) >>> 0);
    const N = CONFIG.skippers, M = CONFIG.merchants, K = CONFIG.meetings, rounds = [];
    for (let r = 0; r < K; r++) {
      const perm = Array.from({ length: N }, (_, i) => i);
      for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const x = perm[i]; perm[i] = perm[j]; perm[j] = x; }
      const meet = [];
      for (let m = 0; m < M; m++) meet.push({ skipper: perm[m % N], u: R(), v: R() }); // u: look, v: card
      rounds.push(meet);
    }
    const order = Array.from({ length: N }, () => R()); // who switches first, among the poorer kind
    return { rounds, order };
  }
  function lookOf(kind, u) {
    const L = kind === 'H' ? CONFIG.looks.honest : CONFIG.looks.crook;
    return u < L[0] ? 0 : u < L[0] + L[1] ? 1 : 2;
  }

  // ---------- the game ----------
  function newGame(seed, schedule) {
    const kinds = Array.from({ length: CONFIG.skippers }, (_, i) => (i < CONFIG.startHonest ? 'H' : 'M'));
    return { seed: seed >>> 0, schedule: (schedule || CONFIG.schedule).slice(), season: 0, kinds, coins: 0, log: [] };
  }
  function honestCount(state) { return state.kinds.filter(k => k === 'H').length; }
  function courtNow(state) { return state.schedule[state.season]; }
  function over(state) { return state.season >= state.schedule.length; }

  // The faces the player meets this season (looks only; kinds stay hidden)
  function faces(state) {
    const d = seasonDraws(state.seed, state.season);
    return d.rounds.map(meet => { const s = meet[0].skipper; return { look: lookOf(state.kinds[s], meet[0].u), name: CONFIG.looks.names[lookOf(state.kinds[s], meet[0].u)] }; });
  }

  // Play one season. trust: array of booleans for the player's faces, or a function(face, info) -> boolean.
  function playSeason(state, trust) {
    const t = state.season, courtName = state.schedule[t], p = courtP(courtName);
    const runs = crookRuns(p), lamps = honestCount(state), d = seasonDraws(state.seed, t);
    const N = CONFIG.skippers, take = Array(N).fill(0), met = Array(N).fill(0);
    const mine = [], meetings = [], port = { offers: 0, trusted: 0, delivered: 0, ran: 0, caught: 0, escaped: 0, othersTrusted: 0, othersOffers: 0, othersRefused: [0, 0, 0] };
    d.rounds.forEach((meet, r) => meet.forEach((mm, m) => {
      const s = mm.skipper, kind = state.kinds[s], look = lookOf(kind, mm.u), red = mm.v < p;
      let tr;
      if (m === 0) tr = typeof trust === 'function' ? !!trust({ look, lamps, p, court: courtName, season: t, index: r }) : !!trust[r];
      else tr = paperTrusts(look, lamps, p);
      const outcome = !tr ? 'pass' : (kind === 'H' || !runs) ? 'kept' : red ? 'caught' : 'escaped';
      const pay = PAY[outcome];
      take[s] += pay[1]; met[s] += 1;
      meetings.push({ skipper: s, kind, outcome, take: pay[1], mine: m === 0 });
      port.offers++; if (tr) port.trusted++;
      if (outcome === 'kept') port.delivered++;
      if (outcome === 'caught' || outcome === 'escaped') { port.ran++; port[outcome]++; }
      if (m === 0) mine.push({ look, name: CONFIG.looks.names[look], trusted: tr, outcome, card: (outcome === 'caught' ? 'red' : outcome === 'escaped' ? 'black' : null), coins: pay[0], kind: (outcome === 'kept' && runs) ? 'H' : (outcome === 'caught' || outcome === 'escaped') ? 'M' : null, _kind: kind, _red: red });
      else { port.othersOffers++; if (tr) port.othersTrusted++; else port.othersRefused[look]++; }
    }));
    // each kind's average take per meeting, rounded to whole coins (what the port report shows, and what counts)
    const avg = k => { let sum = 0, n = 0; state.kinds.forEach((x, i) => { if (x === k) { sum += take[i]; n += met[i]; } }); return n ? Math.round(sum / n) : null; };
    const avgH = avg('H'), avgM = avg('M');
    let sw = null;
    if (avgH !== null && avgM !== null && Math.abs(avgH - avgM) >= CONFIG.switchGap) {
      const from = avgH > avgM ? 'M' : 'H', to = from === 'H' ? 'M' : 'H';
      const cands = state.kinds.map((x, i) => i).filter(i => state.kinds[i] === from).sort((i, j) => d.order[i] - d.order[j]);
      const n = Math.min(CONFIG.switchesPerSeason, cands.length);
      for (let k = 0; k < n; k++) state.kinds[cands[k]] = to;
      sw = { from, to, count: n };
    }
    const earned = mine.reduce((x, y) => x + y.coins, 0);
    state.coins += earned;
    const rec = { season: t, court: courtName, p, red: redCards(courtName), crooksRun: runs, lampsBefore: lamps, lampsAfter: honestCount(state), kindsAfter: state.kinds.slice(), mine, meetings, earned, coins: state.coins, port, avgH, avgM, switched: sw };
    state.log.push(rec); state.season++;
    return rec;
  }

  // ---------- strategies (for the numbers, the loop, the verdict's comparisons) ----------
  const STRATEGIES = {
    paper: f => paperTrusts(f.look, f.lamps, f.p),
    trustAll: () => true,
    trustNone: () => false,
    steadyOnly: f => f.look === 0,
    neverShifty: f => f.look < 2,
    courtOnly: f => (f.p >= 0.5 ? true : f.look === 0),
    lampsOnly: f => f.lamps >= CONFIG.skippers / 2,
  };

  function simulate(seed, strategy, schedule) {
    const g = newGame(seed, schedule);
    while (!over(g)) playSeason(g, strategy);
    return g;
  }

  // The same faces and cards the player met, answered by another rule (the port's path held as it was)
  function replayFaces(state, strategy) {
    let coins = 0; const trustedBy = {}, choices = [];
    state.log.forEach(rec => { const row = []; rec.mine.forEach((m, r) => {
      const tr = !!strategy({ look: m.look, lamps: rec.lampsBefore, p: rec.p, court: rec.court, season: rec.season, index: r });
      const outcome = !tr ? 'pass' : (m._kind === 'H' || !rec.crooksRun) ? 'kept' : m._red ? 'caught' : 'escaped';
      coins += PAY[outcome][0]; row.push(tr);
      trustedBy[rec.court] = trustedBy[rec.court] || { trusted: 0, faces: 0, coins: 0 };
      trustedBy[rec.court].faces++; trustedBy[rec.court].coins += PAY[outcome][0]; if (tr) trustedBy[rec.court].trusted++;
    }); choices.push(row); });
    return { coins, trustedBy, choices };
  }

  function keptShare(rec) { return rec.port.delivered / rec.port.offers; }

  // Your port as it stood after season `from`, played on under another schedule by the paper's merchants (your seat too).
  // Same port number, so the same draws; returns the whole lamp path and the paper's merchant's coins in those seasons.
  function branch(state, sched, from) {
    const g = { seed: state.seed, schedule: sched.slice(), season: from, kinds: state.log[from - 1].kindsAfter.slice(), coins: 0, log: [] };
    while (!over(g)) playSeason(g, STRATEGIES.paper);
    const lamps = [CONFIG.startHonest].concat(state.log.slice(0, from).map(r => r.lampsAfter), g.log.map(r => r.lampsAfter));
    return { lamps, coins: g.coins, from };
  }

  function verdict(state) {
    const lamps = [CONFIG.startHonest].concat(state.log.map(r => r.lampsAfter));
    const yours = {}; state.log.forEach(r => r.mine.forEach(m => { yours[r.court] = yours[r.court] || { trusted: 0, faces: 0, coins: 0 }; yours[r.court].faces++; yours[r.court].coins += m.coins; if (m.trusted) yours[r.court].trusted++; }));
    const paper = replayFaces(state, STRATEGIES.paper);
    const ghost = (sched) => branch(state, sched, CONFIG.ghosts.from);
    const lowest = Math.min.apply(null, lamps.slice(0, 5));
    const realFig2 = {};
    Object.keys(CONFIG.data).filter(k => CONFIG.data[k].pairs).forEach(k => { const D = CONFIG.data[k]; realFig2[k] = { label: D.label, courts: D.courts, kept: D.perform.map(x => x / D.pairs) }; });
    return {
      seed: state.seed, coins: state.coins, lamps, kept: state.log.map(keptShare),
      start: CONFIG.startHonest, lowest, end: lamps[lamps.length - 1],
      yours, paper: { coins: paper.coins, trustedBy: paper.trustedBy, choices: paper.choices },
      hindsight: state.log.reduce((x, rec) => x + rec.mine.reduce((y, m) => y + Math.max(PAY.pass[0], PAY[(m._kind === 'H' || !rec.crooksRun) ? 'kept' : m._red ? 'caught' : 'escaped'][0]), 0), 0), // sees every kind and every card
      trustAll: replayFaces(state, STRATEGIES.trustAll).coins,
      steadyOnly: replayFaces(state, STRATEGIES.steadyOnly).coins,
      ghosts: { leftHalf: ghost(CONFIG.ghosts.leftHalf), madeStrong: ghost(CONFIG.ghosts.madeStrong) },
      real: realFig2,
    };
  }

  // ---------- dealing a port ----------
  function acceptable(seed) {
    const g = simulate(seed, STRATEGIES.paper);
    const F = CONFIG.floor;
    for (const group of F.shiftyIn) if (!group.some(t => g.log[t].mine.some(m => m.look === 2))) return false;
    const afterHalf = g.log[3].lampsAfter, end = g.log[g.log.length - 1].lampsAfter;
    return afterHalf <= F.maxLampsAfterHalf && end - afterHalf >= F.minRecovery;
  }
  function dealSeed(start) {
    let s = start >>> 0; if (s < 1000 || s > 9999) s = s % 9000 + 1000; // a port number is a seed from 1000 to 9999
    for (let i = 0; i < 9000; i++) { if (acceptable(s)) return s; s = s >= 9999 ? 1000 : s + 1; }
    return s;
  }

  const API = { CONFIG, PAY, payoffs, courtP, redCards, crookRuns, posteriorHonest, trustValue, paperTrusts, rng, seasonDraws, lookOf,
    newGame, honestCount, courtNow, over, faces, playSeason, STRATEGIES, simulate, replayFaces, keptShare, branch, verdict, acceptable, dealSeed };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.HalfCourt = API;
})(this);
