// Ring Twice in Leipzig — mechanism. The single source of truth: every number the game shows and every
// rule that decides an outcome lives in this file. It runs unchanged in Node (calibration.js, loop.js)
// and in the page, where build.py inlines it verbatim.
//
// Source: Alesina & Fuchs-Schündeln (2007), "Good-Bye Lenin (or Not?): The Effect of Communism on
// People's Preferences", American Economic Review 97(4):1507–1528, doi:10.1257/aer.97.4.1507.
// Mechanism kind: RECONSTRUCTED. Each floor's share is rebuilt from reported probit coefficients and
// raw shares; no microdata were available.
//
// Areas, in the paper's column order: 0 unemployed, 1 sick, 2 family, 3 old, 4 care.
// Cohorts, youngest first: 0 born after 1975, 1 1961–75, 2 1946–60, 3 1931–45, 4 before 1931.
// Sides: 0 West (Hanover), 1 East (Leipzig). Years: 0 = 1997, 1 = 2002.

const CONFIG = {
  // ---- The paper's numbers ---------------------------------------------------------------------
  // Raw shares answering "only" or "mostly the state" (the dependent variable = 1).
  westState97: [0.6324, 0.3450, 0.3278, 0.3846, 0.4077],  // Table A2 (web appendix; printed in NBER WP 11700), West 1997
  eastState97: [0.7885, 0.5276, 0.4906, 0.5609, 0.5644],  // Table A2, East 1997
  westState02: [0.6533, 0.4001, 0.3210, 0.3670, 0.4427],  // Table A2, West 2002
  eastState02: [0.7664, 0.5181, 0.4565, 0.4851, 0.5304],  // Table A2, East 2002

  t2Age:      [-0.000, -0.002, -0.003, -0.003, -0.005],   // Table 2, "Age" (the West's age slope, probit per year)
  t2EastAge:  [ 0.009,  0.011,  0.010,  0.015,  0.008],   // Table 2, "East * age" (robustness only)
  t2East:     [ 0.029, -0.034, -0.032, -0.226,  0.002],   // Table 2, "East" (robustness only)

  t3East:     [ 0.318,  0.246,  0.147,  0.081,  0.205],   // Table 3, "East" (the youngest cohort, born after 1975)
  t3Year02:   [ 0.066,  0.162, -0.045, -0.066,  0.105],   // Table 3, "Year02"
  t3EastX02:  [-0.111, -0.137, -0.033, -0.107, -0.156],   // Table 3, "East * year02"
  t3CohortXEast: [                                        // Table 3, "Born ... * east", rows = cohorts youngest first
    [ 0,      0,      0,      0,      0    ],             //   born after 1975 (omitted group)
    [-0.106, -0.007,  0.120,  0.128,  0.012],             //   born 1961–1975
    [ 0.169,  0.180,  0.286,  0.314,  0.152],             //   born 1946–1960
    [ 0.356,  0.392,  0.501,  0.643,  0.365],             //   born 1931–1945
    [ 0.303,  0.458,  0.454,  0.754,  0.391]],            //   born before 1931

  // Calibration targets only (not used to build the floors).
  t1East:     [ 0.432,  0.434,  0.420,  0.426,  0.371],   // Table 1, "East"
  t1EastX02:  [-0.123, -0.161, -0.060, -0.143, -0.176],   // Table 1, "East * year02"
  t4EastX02:  [-0.124, -0.109, -0.022, -0.067, -0.130],   // Table 4 (same individuals both years), "East * year02"
  fig1: [                                                 // read off Figure 1: East minus West, points, rows = cohorts youngest first
    [11, 9.5,  5.5,  3,   8  ],
    [ 6.5, 9.5, 18,  17,  10 ],
    [19.5, 19, 32.5, 31,  18 ],
    [24.5, 29.5, 43, 47.5, 26.5],
    [21,  32, 38.5, 49.5, 24 ]],
  textEastEffectPts: [14.5, 17],      // Section III text: East raises the probability by 14.5–17 points
  textChangePts: [-6.9, -2.3],        // Section III text: the East's probability falls 2.3–6.9 points, 1997–2002
  textYearsFrom1997: [11, 35],        // Section III text: full uniformity in 11 to 35 years (linear)

  // ---- Our reconstruction choices ----------------------------------------------------------------
  cohorts: [                          // the paper's five birth cohorts (Section III A); ages are ours, for the labels
    { born: 'after 1975', age97: 19, ages97: 'under 22', ages02: 'under 27', underGDR: 'their childhood only' },
    { born: '1961–75',    age97: 29, ages97: '22–36',    ages02: '27–41',    underGDR: '15 to 29 years' },
    { born: '1946–60',    age97: 44, ages97: '37–51',    ages02: '42–56',    underGDR: '30 to 44 years, all their lives' },
    { born: '1931–45',    age97: 59, ages97: '52–66',    ages02: '57–71',    underGDR: 'all 45 years' },
    { born: 'before 1931', age97: 74, ages97: 'over 66', ages02: 'over 71',  underGDR: 'all 45 years, after a youth before it' }],
  cohortWeights: [0.06, 0.29, 0.26, 0.23, 0.16],  // our choice: approximate adult population shares 1997, to anchor levels to the raw shares
  anchorEast: true,                    // our choice: shift the East's probit index uniformly so its average matches the raw East share

  // ---- Gameplay ------------------------------------------------------------------------------------
  householdsPerFloor: 10,              // our choice: ten windows a floor, legible at 380 px
  bells: [4, 3],                       // our choice: 4 bells in 1997 (both cities), 3 in 2002 (Leipzig only)
  sides2002: [1],                      // our choice: the second visit is to Leipzig only
  firstArea: 3,                        // our choice: old age first (largest gap, clearest age pattern: Table 2, Fig. 1)
  areaOrder: [3, 4, 1, 2, 0],          // our choice: the order the replays offer the other plans
  nearBest: 2,                         // our choice: within this many signatures of the best counts as "read the survey"
};

// ---- Areas: the paper's five questions, as products -------------------------------------------------
const AREAS = [
  { key: 'unemp',  ask: 'If you lose your job, who should pay: the state, or you (private cover)?',
    plan: 'private unemployment cover', plans: 'private unemployment cover', risk: 'losing your job', short: 'unemployment' },
  { key: 'sick',   ask: 'When you are ill, who should pay: the state, or you (private cover)?',
    plan: 'private sickness cover', plans: 'private sickness cover', risk: 'being ill', short: 'sickness' },
  { key: 'family', ask: 'Who should give families security: the state, or families themselves (private plans)?',
    plan: 'a family savings plan', plans: 'family savings plans', risk: 'raising a family', short: 'families' },
  { key: 'old',    ask: 'Who should pay for your old age: the state, or you (a private pension)?',
    plan: 'a private pension plan', plans: 'private pension plans', risk: 'old age', short: 'old age' },
  { key: 'care',   ask: 'If you ever need care, who should pay: the state, or you (private cover)?',
    plan: 'private care cover', plans: 'private care cover', risk: 'needing care', short: 'care' },
];
const SIDES = [{ city: 'Hanover', half: 'West' }, { city: 'Leipzig', half: 'East' }];
const YEARS = [1997, 2002];

// ---- Statistics -------------------------------------------------------------------------------------
function erf(x) { // Abramowitz–Stegun 7.1.26, |error| < 1.5e-7
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
}
function Phi(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
function solveShift(f, target) { let lo = -4, hi = 4; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) < target) lo = m; else hi = m; } return (lo + hi) / 2; }
function wavg(xs, w) { return xs.reduce((s, x, i) => s + x * w[i], 0) / w.reduce((s, x) => s + x, 0); }

// ---- The reconstruction --------------------------------------------------------------------------
// opts lets calibration.js try alternative assumptions: { westSlope: false, gaps: 'fig1' | 'table2' | 'table3',
// weights: [...], anchorEast: bool }. The game always calls it without opts.
function reconstruct(a, opts) {
  const C = CONFIG, o = opts || {};
  const w = o.weights || C.cohortWeights;
  const slope = o.westSlope === false ? 0 : C.t2Age[a];
  const ages = C.cohorts.map(c => c.age97);
  const meanAge = wavg(ages, w);
  // West 1997: one probit index per cohort, z0 + slope * (age - mean age), z0 set so the average is the raw share.
  const z0 = solveShift(z => wavg(ages.map(g => Phi(z + slope * (g - meanAge))), w), C.westState97[a]);
  const wz97 = ages.map(g => z0 + slope * (g - meanAge));
  const wz02 = ages.map(g => z0 + slope * (g + 5 - meanAge) + C.t3Year02[a]);
  let state;
  if (o.gaps === 'fig1') { // alternative: add Figure 1's bars directly, in points
    const w97 = wz97.map(Phi), w02 = wz02.map(Phi);
    const shift02 = C.t3EastX02[a];
    const e97 = w97.map((p, k) => Math.min(0.99, p + C.fig1[k][a] / 100));
    const e02 = e97.map((p, k) => Phi(invPhi(p) + C.t3Year02[a] + shift02 + slope * 5));
    state = [[w97, e97], [w02, e02]];
  } else {
    const eastShift = k => o.gaps === 'table2'
      ? C.t2East[a] + C.t2EastAge[a] * ages[k]
      : C.t3East[a] + C.t3CohortXEast[k][a];
    const ez97raw = wz97.map((z, k) => z + eastShift(k));
    const anchor = (o.anchorEast === undefined ? C.anchorEast : o.anchorEast)
      ? solveShift(s => wavg(ez97raw.map(z => Phi(z + s)), w), C.eastState97[a]) : 0;
    const ez97 = ez97raw.map(z => z + anchor);
    const ez02 = wz02.map((z, k) => z + eastShift(k) + anchor + C.t3EastX02[a]);
    state = [[wz97.map(Phi), ez97.map(Phi)], [wz02.map(Phi), ez02.map(Phi)]];
  }
  // private = 1 - state: the share who would sign. Indexed [year][side][cohort].
  const priv = state.map(y => y.map(s => s.map(p => 1 - p)));
  return { state, priv, anchorUsed: true };
}
function invPhi(p) { return solveShift(Phi, p); }

// Floors: whole households out of ten. Index [year][side][cohort].
function floors(a, opts) {
  const n = CONFIG.householdsPerFloor, r = reconstruct(a, opts);
  return r.priv.map(y => y.map(s => s.map(p => Math.round(n * p))));
}

// ---- Seeded randomness (cosmetic only: which windows sign; never how many) -------------------------
function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function shuffled(n, rand) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Which of the ten windows sign. The same households in 2002: whoever signed in 1997 keeps their window,
// and changes of mind are added (or taken away) from the rest, so a floor's two years agree household by household.
function windows(seed, a, year, side, k) {
  const F = floors(a), n = CONFIG.householdsPerFloor;
  const order = shuffled(n, rng(seed * 7919 + a * 1009 + side * 101 + k * 13 + 1));
  const take = c => { const w = Array(n).fill(false); for (let i = 0; i < c; i++) w[order[i]] = true; return w; };
  return take(F[year][side][k]); // order fixed per floor: the first c households in a fixed order sign
}

// ---- Residents' lines (ours; written to the paper's mechanisms: habit, and the belief that social ----
// ---- conditions, not luck or effort, decide a life, Section IV) --------------------------------------
const LINES = {
  'East-state-old':   ['"Forty years I worked. {Risk} was the state\'s job, and it still should be."',
                       '"We never needed a salesman for that. The state saw to it."'],
  'East-state-mid':   ['"Who ends up in trouble? Not the ones who chose it. How things are run decides it. So the state should pay."',
                       '"I grew up with the state doing this. Why would I pay a company?"'],
  'East-state-young': ['"My parents say that\'s the state\'s job. I suppose I do too."'],
  'East-split-old':   ['"Half of us here say the state. The other half have stopped waiting for it."'],
  'East-split-mid':   ['"Maybe. Leave me the leaflet. My husband says the state."',
                       '"Things are different now, I know. I\'m not sure yet."'],
  'East-split-young': ['"Sure, why not. My grandmother would have a fit."',
                       '"My parents say the state. I\'ll look after myself."'],
  'East-private-old': ['"I\'ve seen what the state promises. I\'ll sign."'],
  'East-private-mid': ['"Fine. Where do I sign?"'],
  'East-private-young': ['"Sure, I\'ll look after myself."'],
  'West-state-old':   ['"That\'s what I paid my contributions for all those years."'],
  'West-state-mid':   ['"That\'s the state\'s job, surely."'],
  'West-state-young': ['"Isn\'t that what the state is for?"'],
  'West-split-old':   ['"Some of us here have our own plans already. Some don\'t want one."'],
  'West-split-mid':   ['"The state should do more of it, really. But all right."'],
  'West-split-young': ['"The state should do more of it, really. But all right."'],
  'West-private-old': ['"I\'ve always put something aside myself. The state can\'t do everything."'],
  'West-private-mid': ['"Makes sense. The state won\'t be enough."'],
  'West-private-young': ['"Fine, where do I sign?"'],
};
function lean(count) { const n = CONFIG.householdsPerFloor; return count >= 0.6 * n ? 'private' : count >= 0.45 * n ? 'split' : 'state'; }
function ageGroup(k) { return k <= 1 ? 'young' : k === 2 ? 'mid' : 'old'; }
function residentLine(a, side, k, count, salt) {
  const pool = LINES[`${SIDES[side].half}-${lean(count)}-${ageGroup(k)}`];
  const risk = AREAS[a].risk; const Risk = risk[0].toUpperCase() + risk.slice(1);
  return pool[(salt || 0) % pool.length].replace('{Risk}', Risk).replace('{risk}', risk);
}

// ---- The game ---------------------------------------------------------------------------------------
function newGame(a, seed) {
  const area = a === undefined ? CONFIG.firstArea : a;
  return { area, seed: seed || 1997, year: 0, rung: [[], []], selected: null, log: [], phase: 'play' };
}
function sidesOpen(g) { return g.year === 0 ? [0, 1] : CONFIG.sides2002; }
function canRing(g, side, k) {
  return g.phase === 'play' && sidesOpen(g).includes(side) && !g.rung[g.year].some(r => r.side === side && r.k === k);
}
function bellsLeft(g) { return CONFIG.bells[g.year] - g.rung[g.year].length; }

// Ring a floor. Returns what the page shows; advances the year or ends the game when the bells run out.
function ring(g, side, k) {
  if (!canRing(g, side, k)) return null;
  const F = floors(g.area), n = CONFIG.householdsPerFloor, c = F[g.year][side][k];
  const w = windows(g.seed, g.area, g.year, side, k);
  const rec = { year: g.year, side, k, count: c };
  g.rung[g.year].push(rec); g.log.push(rec);
  const coh = CONFIG.cohorts[k];
  const ages = g.year === 0 ? coh.ages97 : coh.ages02;
  const res = {
    year: YEARS[g.year], side, k, count: c, of: n, windows: w,
    head: `${SIDES[side].city}, born ${coh.born} (aged ${ages}): ${c} of ${n} signed.`,
    tail: n - c === 0 ? 'Nobody said the state.' : `${n - c} said: that's the state's job.`,
    resident: residentLine(g.area, side, k, c, g.log.length),
    ghost: g.year === 1 ? { count97: F[0][side][k], rungIn97: g.rung[0].some(r => r.side === side && r.k === k) } : null,
  };
  let next = null;
  if (bellsLeft(g) === 0) {
    if (g.year === 0) { g.phase = 'between'; next = 'year2002'; } else { g.phase = 'end'; next = 'end'; }
  }
  res.next = next;
  res.dayTotal = g.rung[rec.year].reduce((s, r) => s + r.count, 0);
  return res;
}

// Tear off the 1997 sheet: the second visit begins.
function advance(g) { if (g.phase === 'between') { g.year = 1; g.phase = 'play'; } return g; }

// The best possible from the same record: the four best floors of 1997, the three best of Leipzig 2002.
function best(a) {
  const F = floors(a);
  const top = (vals, m) => vals.slice().sort((x, y) => y - x).slice(0, m).reduce((s, v) => s + v, 0);
  const y97 = []; [0, 1].forEach(s => F[0][s].forEach(v => y97.push(v)));
  const y02 = []; CONFIG.sides2002.forEach(s => F[1][s].forEach(v => y02.push(v)));
  return { y97: top(y97, CONFIG.bells[0]), y02: top(y02, CONFIG.bells[1]), total: top(y97, CONFIG.bells[0]) + top(y02, CONFIG.bells[1]) };
}
function total(g) { return g.log.reduce((s, r) => s + r.count, 0); }

// ---- The verdict ------------------------------------------------------------------------------------
function verdict(g) {
  const a = g.area, F = floors(a), R = reconstruct(a), B = best(a), T = total(g), A = AREAS[a];
  const w = CONFIG.cohortWeights;
  const gap97 = Math.round(100 * (wavg(R.state[0][1], w) - wavg(R.state[0][0], w)));
  const gap02 = Math.round(100 * (wavg(R.state[1][1], w) - wavg(R.state[1][0], w)));
  const r97 = g.rung[0], r02 = g.rung[1];
  const first = r97[0];
  const east97 = r97.filter(r => r.side === 1).length;
  const oldIn02 = r02.filter(r => r.k >= 3).length;
  const youngIn02 = r02.filter(r => r.k <= 1).length;
  const near = T >= B.total - CONFIG.nearBest;

  // The fate: from where the bells went. Ours.
  let fate;
  if (near && east97 >= 1) fate = 'Head office makes you area manager, East and West. You rang as if you had read the survey.';
  else if (near) fate = 'Head office makes you area manager. You never tested Leipzig in 1997, and it never cost you.';
  else if (east97 >= 3 && oldIn02 >= 2) fate = 'Head office moves you to the Hanover round. In Leipzig you kept climbing to the top floors, and the top floors kept saying the state.';
  else if (east97 >= 3) fate = 'Head office moves you to Hanover for a while. Leipzig was a harder round than you thought.';
  else if (oldIn02 >= 2) fate = 'Head office keeps you on in Hanover and sends a younger rep to Leipzig\'s lower floors.';
  else if (youngIn02 >= 2) fate = 'Head office gives you Leipzig, lower floors first. That is where the new customers were.';
  else fate = 'Head office keeps you on. Next year, they say, start with the map.';

  const firstLine = (first.side === 1
    ? 'Your first bell was in Leipzig. You expected East Germans, rid of a state that ran everything, to want to look after themselves. Many people expect that.'
    : 'Your first bell was in Hanover: you played safe with the West, or you suspected the East would want the state.')
    + (east97 === 0 ? ' You never rang in Leipzig in 1997, so you met it only in 2002.' : '');
  const oldE = F[0][1][4], oldW = F[0][0][4], youngE = F[0][1][0], youngW = F[0][0][0];
  const survey = `In the survey, East Germans wanted the state to pay for ${A.risk} more than West Germans did: about ${gap97} more in every 100. ` +
    `The difference grew floor by floor: on the top floor ${oldE} of 10 would sign in Leipzig and ${oldW} in Hanover; on the ground floor, ${youngE} and ${youngW}.`;
  const means = `Leipzig's top floors had lived all 45 years under the East German state; its ground floor, only a childhood. The paper reads the climb as the mark of those years: the longer people had lived under that state, the more they wanted the state. ` +
    `By 2002 the gap had shrunk to about ${gap02} in 100, mostly because the same people changed their minds. At that pace, the paper reckons, one to two generations.`;
  const headline = `The survey's answer: East Germans wanted the state to pay for ${A.risk} more than West Germans did, and the older they were, the more.`;
  return { total: T, best: B.total, best97: B.y97, best02: B.y02, near, fate, headline, lines: [firstLine, survey, means], gap97, gap02, floors: F, rung: g.rung, area: a };
}

// ---- Exports (Node) ------------------------------------------------------------------------------------
if (typeof module !== 'undefined') module.exports = {
  CONFIG, AREAS, SIDES, YEARS, Phi, reconstruct, floors, windows, residentLine, lean,
  newGame, canRing, ring, advance, bellsLeft, sidesOpen, best, total, verdict, wavg,
};
