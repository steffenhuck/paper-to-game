// The Slow Wall — mechanism. The single source of truth: every number the game shows and every rule that
// decides an outcome lives in this file. It runs unchanged in Node (calibration.js, loop.js) and in the
// page, where build.py inlines it verbatim.
//
// Source: Alesina & Fuchs-Schündeln (2007), "Good-Bye Lenin (or Not?): The Effect of Communism on
// People's Preferences", American Economic Review 97(4):1507–1528, doi:10.1257/aer.97.4.1507.
//
// Mechanism kind: a TOY (two linear clocks and a linear fade, set by the player) judged against a
// RECONSTRUCTED record (the 1997 and 2002 survey shares, rebuilt from the paper's reported probit
// coefficients and raw shares; no microdata were available).
//
// Questions, in the paper's column order: 0 unemployed, 1 sick, 2 family, 3 old, 4 care.
// Generations (the paper's birth cohorts), youngest first: 0 born after 1975, 1 1961–75, 2 1946–60,
// 3 1931–45, 4 before 1931. Sides: 0 West, 1 East.

const CONFIG = {
  // ---- The paper's numbers ------------------------------------------------------------------------
  // Raw shares answering "only the state" or "mostly the state" (the dependent variable = 1).
  // Table A2 is in the web appendix, not in the published PDF; these are the values printed in NBER
  // Working Paper 11700, as carried by an earlier build in this repository. Not re-read for this build.
  westState97: [0.6324, 0.3450, 0.3278, 0.3846, 0.4077],  // Table A2, West 1997
  eastState97: [0.7885, 0.5276, 0.4906, 0.5609, 0.5644],  // Table A2, East 1997
  westState02: [0.6533, 0.4001, 0.3210, 0.3670, 0.4427],  // Table A2, West 2002
  eastState02: [0.7664, 0.5181, 0.4565, 0.4851, 0.5304],  // Table A2, East 2002

  t2Age:     [-0.000, -0.002, -0.003, -0.003, -0.005],    // Table 2, "Age": the West's slope, probit per year of age
  t2EastAge: [ 0.009,  0.011,  0.010,  0.015,  0.008],    // Table 2, "East * age" (calibration target only)

  t3East:    [ 0.318,  0.246,  0.147,  0.081,  0.205],    // Table 3, "East": the youngest generation's gap, probit
  t3GenXEast: [                                           // Table 3, "Born ... * east", rows = generations youngest first
    [ 0,      0,      0,      0,      0    ],             //   born after 1975 (omitted group)
    [-0.106, -0.007,  0.120,  0.128,  0.012],             //   born 1961–1975
    [ 0.169,  0.180,  0.286,  0.314,  0.152],             //   born 1946–1960
    [ 0.356,  0.392,  0.501,  0.643,  0.365],             //   born 1931–1945
    [ 0.303,  0.458,  0.454,  0.754,  0.391]],            //   born before 1931

  // Calibration targets only (never used to build what the player sees).
  t1East:    [ 0.432,  0.434,  0.420,  0.426,  0.371],    // Table 1, "East"
  t1EastX02: [-0.123, -0.161, -0.060, -0.143, -0.176],    // Table 1, "East * year02"
  t4EastX02: [-0.124, -0.109, -0.022, -0.067, -0.130],    // Table 4 (the same individuals in both years), "East * year02"
  fig1: [                                                 // read off Figure 1's printed bars: East minus West, points
    [11,   9.5,  5.5,  3,    8   ],                       //   (rows = generations youngest first; an eye reading)
    [ 6.5, 9.5, 18,   17,   10   ],
    [19.5, 19,  32.5, 31,   18   ],
    [24.5, 29.5, 43,  47.5, 26.5 ],
    [21,   32,  38.5, 49.5, 24   ]],
  textEastEffectPts: [14.5, 17],     // Section III: being from the East raises the probability by 14.5–17 points (1997)
  textChangePts: [2.3, 6.9],         // Section III: the East's probability falls by 2.3–6.9 points, 1997 to 2002
  textYearsAfterWall: [20, 40],      // Sections III and V: convergence 20 to 40 years after reunification (linear)
  textMindShare: 2 / 3,              // Section III B: about two-thirds of the convergence is people changing their minds
  regime: [1945, 1990],              // Introduction: "From 1945 to 1990 ... 45 years of Communism"
  surveyYears: [1997, 2002],         // Section II B: the two GSOEP waves that carry the question

  // ---- Our reconstruction choices -------------------------------------------------------------------
  gens: [                            // one representative birth year per generation; ages are in 1997
    { born: 1978, label: 'after 1975' },
    { born: 1968, label: '1961–75' },
    { born: 1953, label: '1946–60' },
    { born: 1938, label: '1931–45' },
    { born: 1922, label: 'before 1931' }],
  genWeights: [0.06, 0.29, 0.26, 0.23, 0.16],  // our choice: approximate adult population shares 1997; only anchors levels to the raw shares
  mfx: 0.39,                         // our choice: probit-to-points factor used in calibration checks only (normal density near a half)

  // ---- The player's model (ours: the toy) -------------------------------------------------------------
  startLevel: 43,                    // our choice: at twenty, with no years under the East German state, 43 in a hundred say "the state"
                                     //   (between the West's youngest, 45, and the West's average, 42, in the reconstruction)
  ageFrom: 20,                       // our choice: the age clock starts ticking at twenty
  leverSteps: [-5, -2, 0, 2, 5],     // our choice: what ten years on a clock can do, people in a hundred
  fitTolerance: 5,                   // our choice: a bar fits if it ends within 5 in a hundred of the survey's
  takesBlind: 1,                     // our choice: one take before the East's survey is shown
  takesFit: 3,                       // our choice: three takes to fit both sides with two clocks
  fitRule: { age: 0, state: 5 },     // the lever setting that fits the reconstructed record; calibration.js verifies it is the only one

  // ---- After the Wall (ours: the toy) -------------------------------------------------------------------
  fadeOptions: [0, 1 / 20, 1 / 10],  // our choice: each year a mind gives up none, a twentieth or a tenth of its 1997 extra
  fadeFit: 1,                        // index of the option that leaves the survey's 2002 gap; calibration.js verifies
  takesFade: 2,                      // our choice
  adultAge: 18,                      // our choice: the survey's respondents are adults
  ageFlatTo: 60,                     // our choice: equal numbers of adults at every age up to sixty ...
  ageMax: 80,                        // ... thinning in a straight line to nobody at this age (set so the 1997 gap matches Table A2)
  lampOut: 0.5,                      // our choice: the last lamp goes out when the gap is under half a person in a hundred
  flagRange: [2003, 2060],           // our choice: the years the flag can stand on
  horizon: 2100,                     // our choice: the film stops here if lamps are still lit
};

const SIDES = ['West', 'East'];
const QUESTIONS = ['out of work', 'sick', 'raising a family', 'old', 'in need of care'];

// ---- Statistics -----------------------------------------------------------------------------------------
function erf(x) { // Abramowitz–Stegun 7.1.26, |error| < 1.5e-7
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return x >= 0 ? y : -y;
}
function Phi(x) { return 0.5 * (1 + erf(x / Math.SQRT2)); }
function solveShift(f, target) { let lo = -4, hi = 4; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) < target) lo = m; else hi = m; } return (lo + hi) / 2; }
function wavg(xs, w) { return xs.reduce((s, x, i) => s + x * w[i], 0) / w.reduce((s, x) => s + x, 0); }
function mean(xs) { return xs.reduce((s, x) => s + x, 0) / xs.length; }

// ---- People ----------------------------------------------------------------------------------------------
function ageIn(born, year) { return year - born; }
// Years lived under the East German state up to `year` (childhood included).
function yearsUnder(born, year) {
  const [a, b] = CONFIG.regime;
  return Math.max(0, Math.min(year === undefined ? b : year, b) - Math.max(born, a));
}

// ---- The record: the 1997 survey, by generation and side ---------------------------------------------
// For each question: the West's probit index per generation is z0 + (Table 2 age slope) * (age - mean age),
// with z0 set so the West's average is its raw share (Table A2). The East's index adds Table 3's "East"
// and "Born ... * east". Shares are averaged over the five questions. opts lets calibration.js try
// alternatives: { gaps: 'fig1' } adds Figure 1's bars to the West instead; { westSlope: false } flattens the West.
function recordByQuestion(a, opts) {
  const C = CONFIG, o = opts || {};
  const ages = C.gens.map(g => ageIn(g.born, 1997));
  const meanAge = wavg(ages, C.genWeights);
  const slope = o.westSlope === false ? 0 : C.t2Age[a];
  const z0 = solveShift(z => wavg(ages.map(x => Phi(z + slope * (x - meanAge))), C.genWeights), C.westState97[a]);
  const wz = ages.map(x => z0 + slope * (x - meanAge));
  const west = wz.map(z => 100 * Phi(z));
  const east = o.gaps === 'fig1'
    ? west.map((w, g) => w + C.fig1[g][a])
    : wz.map((z, g) => 100 * Phi(z + C.t3East[a] + C.t3GenXEast[g][a]));
  return { west, east };
}
function record(opts) {
  const per = QUESTIONS.map((_, a) => recordByQuestion(a, opts));
  const west = CONFIG.gens.map((_, g) => mean(per.map(p => p.west[g])));
  const east = CONFIG.gens.map((_, g) => mean(per.map(p => p.east[g])));
  return { west, east, gap: east.map((e, g) => e - west[g]) };
}
const RECORD = (function () { const r = record(); return { west: r.west.map(Math.round), east: r.east.map(Math.round) }; })();

// ---- The player's film: two clocks ----------------------------------------------------------------------
// level = start + age lever * (decades of age past twenty) + state lever * (decades under the East German state, East only).
// `year` lets the page draw the film year by year; the take is judged at 1997.
function filmLevel(side, g, rule, year, start) {
  const C = CONFIG, born = C.gens[g].born, y = year === undefined ? 1997 : year;
  if (y < born) return null;                                   // not born yet
  const ageTerm = rule.age * Math.max(0, ageIn(born, y) - C.ageFrom) / 10;
  const stateTerm = side === 1 ? rule.state * yearsUnder(born, y) / 10 : 0;
  return (start === undefined ? C.startLevel : start) + ageTerm + stateTerm;
}
function clamp100(x) { return Math.max(0, Math.min(100, x)); }
// One take: the film's ten bars, which of them fit the survey, and the sum behind each bar.
function playTake(rule, opts) {
  const C = CONFIG, o = opts || {};
  const rec = o.record || RECORD, tol = o.tolerance === undefined ? C.fitTolerance : o.tolerance;
  const out = { rule: { age: rule.age, state: rule.state }, film: [[], []], fits: [[], []], sums: [[], []], nFit: 0, error: 0 };
  for (let side = 0; side < 2; side++) for (let g = 0; g < C.gens.length; g++) {
    const raw = filmLevel(side, g, rule, 1997, o.start), v = Math.round(clamp100(raw));
    const target = side ? rec.east[g] : rec.west[g];
    const fit = Math.abs(v - target) <= tol;
    out.film[side].push(v); out.fits[side].push(fit); out.nFit += fit ? 1 : 0; out.error += Math.abs(raw - target);
    out.sums[side].push({
      start: o.start === undefined ? C.startLevel : o.start,
      agePast: Math.max(0, ageIn(C.gens[g].born, 1997) - C.ageFrom),
      ageAdds: rule.age * Math.max(0, ageIn(C.gens[g].born, 1997) - C.ageFrom) / 10,
      yearsUnder: side ? yearsUnder(C.gens[g].born) : 0,
      stateAdds: side ? rule.state * yearsUnder(C.gens[g].born) / 10 : 0,
      total: v, survey: target });
  }
  out.allFit = out.nFit === 2 * C.gens.length;
  // Where the oldest East Germans stand against their West twins, in the film and in the survey.
  const top = C.gens.length - 1;
  out.oldEastVsWest = Math.sign(out.film[1][top] - out.film[0][top]);
  return out;
}
// Every lever pair, ranked: used by calibration.js and loop.js.
function allRules(opts) {
  const S = CONFIG.leverSteps, out = [];
  for (const age of S) for (const state of S) { const t = playTake({ age, state }, opts); out.push({ age, state, nFit: t.nFit, error: t.error }); }
  return out.sort((x, y) => y.nFit - x.nFit || x.error - y.error);
}

// ---- After the Wall: the East's extra, lamp by lamp ------------------------------------------------------
// Adults of every age; the same age pyramid every year, so each year the oldest thin out and eighteen-year-olds arrive.
function ageWeight(age, opts) {
  const C = CONFIG, max = (opts && opts.ageMax) || C.ageMax;
  if (age < C.adultAge || age >= max) return 0;
  return age <= C.ageFlatTo ? 1 : (max - age) / (max - C.ageFlatTo);
}
// A person's extra in `year`: what the state clock left by 1997, less what the mind has given up since.
// fade = share of the 1997 extra given up each year (straight line). opts.exponential: the same first-year
// pace, compounding instead (calibration.js's alternative).
function personExtra(born, year, fade, opts) {
  const base = CONFIG.fitRule.state * yearsUnder(born) / 10, t = Math.max(0, year - 1997);
  if (opts && opts.exponential) return base * Math.pow(1 - fade, t);
  return base * Math.max(0, 1 - fade * t);
}
// The East's extra over the West in `year`, people in a hundred (not rounded).
function extra(year, fade, opts) {
  let num = 0, den = 0;
  for (let age = CONFIG.adultAge; age < 110; age++) {
    const w = ageWeight(age, opts); if (!w) continue;
    num += w * personExtra(year - age, year, fade, opts); den += w;
  }
  return num / den;
}
const RECORD_LAMPS = [ // the survey's own gap, averaged over the five questions (Table A2), in whole people in a hundred
  Math.round(100 * (mean(CONFIG.eastState97) - mean(CONFIG.westState97))),
  Math.round(100 * (mean(CONFIG.eastState02) - mean(CONFIG.westState02)))];
// One take of the five years 1997–2002.
function playFade(i) {
  const fade = CONFIG.fadeOptions[i];
  const lit97 = Math.round(extra(1997, 0)), lit02 = Math.round(extra(2002, fade));
  const byGenerations = Math.min(lit97 - lit02, Math.round(extra(1997, 0) - extra(2002, 0)));   // lamps time puts out by itself
  const byMinds = lit97 - lit02 - byGenerations;
  return { option: i, fade, lit97, lit02, byGenerations, byMinds, survey97: RECORD_LAMPS[0], survey02: RECORD_LAMPS[1], match: lit02 === RECORD_LAMPS[1] };
}
// The film run on: the year each lamp goes out, and the year of the last one.
function runOn(i, opts) {
  const C = CONFIG, fade = C.fadeOptions[i], out = { lamps: [] };
  let lit = Math.round(extra(2002, fade, opts));
  out.lit02 = lit;
  for (let y = 2003; y <= C.horizon && lit > 0; y++) {
    const e = extra(y, fade, opts), now = e < C.lampOut ? 0 : Math.max(1, Math.round(e));
    while (lit > now) { out.lamps.push(y); lit--; }
  }
  out.lastYear = lit > 0 ? null : (out.lamps.length ? out.lamps[out.lamps.length - 1] : 2002);
  out.stillLit = lit;
  return out;
}
// The paper's own answer: 20 to 40 years after reunification.
function paperBand() { return [CONFIG.regime[1] + CONFIG.textYearsAfterWall[0], CONFIG.regime[1] + CONFIG.textYearsAfterWall[1]]; }
function playFlag(year) {
  const run = runOn(CONFIG.fadeFit), band = paperBand();
  return { flag: year, filmYear: run.lastYear, lamps: run.lamps, band,
    flagVsBand: year < band[0] ? -1 : year > band[1] ? 1 : 0,
    flagVsFilm: year - run.lastYear };
}

// ---- The verdict's facts (the page writes the words) ------------------------------------------------------
// history = { blind: take, fits: [take...], fades: [fadeTake...], flag: flagResult }
function verdict(h) {
  const b = h.blind.rule.state;
  return {
    firstBelief: b < 0 ? 'against' : b > 0 ? 'toward' : 'nothing',        // what the player's first rule said a year under the state does
    firstBeliefStrength: Math.abs(b),
    foundRule: h.fits.some(t => t.allFit),
    takesToFit: (function () { const k = h.fits.findIndex(t => t.allFit); return k < 0 ? null : k + 1; })(),
    triedAge: h.fits.some(t => t.rule.age !== 0),
    firstFade: h.fades.length ? h.fades[0].option : null,
    foundFade: h.fades.some(t => t.match),
    flag: h.flag.flag, filmYear: h.flag.filmYear, band: h.flag.band, flagVsBand: h.flag.flagVsBand,
    yearsBuilt: CONFIG.regime[1] - CONFIG.regime[0],
    yearsDown: h.flag.filmYear - 1989,
  };
}

if (typeof module !== 'undefined') module.exports = { CONFIG, SIDES, QUESTIONS, RECORD, RECORD_LAMPS, Phi, mean, wavg, ageIn, yearsUnder,
  record, recordByQuestion, filmLevel, playTake, allRules, ageWeight, personExtra, extra, playFade, runOn, paperBand, playFlag, verdict };
