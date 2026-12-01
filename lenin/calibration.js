// Calibration check for The Slow Wall. Runs mechanism.js (the file the page embeds) against the paper's
// reported numbers with explicit tolerances, then against alternatives to our own choices.
const M = require('./mechanism.js'), C = M.CONFIG;
let fails = 0;
function check(name, ok, detail) { console.log((ok ? 'PASS  ' : 'FAIL  ') + name + (detail ? '  [' + detail + ']' : '')); if (!ok) fails++; }
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

console.log('== A. The record (1997, by generation and side), against the paper ==');
const r = M.record();
console.log('West ' + r.west.map(f1).join(' ') + ' | East ' + r.east.map(f1).join(' ') + ' | gap ' + r.gap.map(f1).join(' ') + '  (youngest first)');
const avgGap = M.wavg(r.gap, C.genWeights);
check('A1 average East-West gap inside the text\'s 14.5-17 points (tolerance 1)', avgGap > C.textEastEffectPts[0] - 1 && avgGap < C.textEastEffectPts[1] + 1, f2(avgGap));
const rawGap = 100 * (M.mean(C.eastState97) - M.mean(C.westState97));
check('A2 average gap equals Table A2\'s raw gap (tolerance 1.5)', Math.abs(avgGap - rawGap) < 1.5, f2(avgGap) + ' vs ' + f2(rawGap));
check('A3 East average equals Table A2\'s raw East share (tolerance 1.5)', Math.abs(M.wavg(r.east, C.genWeights) - 100 * M.mean(C.eastState97)) < 1.5, f2(M.wavg(r.east, C.genWeights)) + ' vs ' + f2(100 * M.mean(C.eastState97)));
const t1 = M.mean(C.t1East) * C.mfx * 100;
check('A4 average gap equals Table 1\'s East coefficient in points (tolerance 2)', Math.abs(avgGap - t1) < 2, f2(avgGap) + ' vs ' + f2(t1));
check('A5 the gap climbs with the generations and levels off for the two oldest', r.gap[0] < r.gap[2] && r.gap[2] < r.gap[3] && Math.abs(r.gap[4] - r.gap[3]) < 3, r.gap.map(f1).join(' '));
check('A6 oldest gap at least three times the youngest (Section III A: "progressively more")', r.gap[4] > 3 * r.gap[0]);
check('A7 the West slopes gently down with age (Table 2, "Age" negative)', r.west[0] > r.west[4] && r.west[0] - r.west[4] < 8, f1(r.west[0] - r.west[4]) + ' points young to old');
// Table 2: East*age in points per year of age, from a line through the gaps.
const ages = C.gens.map(g => 1997 - g.born), mA = M.wavg(ages, C.genWeights);
const slope = ages.reduce((s, a, g) => s + C.genWeights[g] * (a - mA) * (r.gap[g] - avgGap), 0) / ages.reduce((s, a, g) => s + C.genWeights[g] * (a - mA) ** 2, 0);
const t2 = M.mean(C.t2EastAge) * C.mfx * 100;
check('A8 gap per year of age equals Table 2\'s "East * age" in points (tolerance 0.12)', Math.abs(slope - t2) < 0.12, f2(slope) + ' vs ' + f2(t2));
// The paper's text for the youngest and oldest, question by question (Section III A).
const young = M.QUESTIONS.map((_, a) => { const p = M.recordByQuestion(a); return p.east[0] - p.west[0]; });
const old = M.QUESTIONS.map((_, a) => { const p = M.recordByQuestion(a); return p.east[4] - p.west[4]; });
check('A9 youngest gap, per question, inside the text\'s 3-11 points (tolerance 2)', young.every(x => x > 1 && x < 13), young.map(f1).join(' '));
console.log('NOTE  oldest gap per question: ' + old.map(f1).join(' ') + '. Figure 1 prints ' + C.fig1[4].join(' ') + ' and the text says 21 to 49.');
console.log('      Table 3\'s printed coefficients cannot give more than about 32 points (a probit shift of 0.84); the record follows');
console.log('      Table 3, which agrees with Table 1 and Table A2. Figure 1 is tried as an alternative in section D.');
check('A10 oldest gap for the unemployment question equals the text\'s 21 points (tolerance 4)', Math.abs(old[0] - 21) < 4, f1(old[0]));

console.log('\n== B. The two clocks: which lever setting rebuilds the record ==');
const rules = M.allRules();
console.log(rules.slice(0, 5).map(x => 'age ' + x.age + ', state ' + x.state + ': ' + x.nFit + '/10 fit, error ' + f1(x.error)).join('\n'));
check('B1 exactly one setting fits all ten bars', rules.filter(x => x.nFit === 10).length === 1);
check('B2 it is the configured fitRule: age 0, state +5', rules[0].age === C.fitRule.age && rules[0].state === C.fitRule.state);
check('B3 the runner-up fits at most 7 bars (the eye can tell)', rules[1].nFit <= 7, rules[1].nFit + '/10');
const backlash = M.playTake({ age: 0, state: -5 }), ageOnly = M.playTake({ age: 5, state: 0 });
check('B4 backlash (state -5) puts the old East below the West and fits no East bar', backlash.oldEastVsWest < 0 && backlash.fits[1].every(x => !x));
check('B5 "it is just age" (age +5) breaks the West: its three older bars miss, the oldest by over 25', ageOnly.fits[0].slice(2).every(x => !x) && ageOnly.film[0][4] - M.RECORD.west[4] > 25, ageOnly.film[0].join(' ') + ' vs ' + M.RECORD.west.join(' '));
const g = M.playTake(C.fitRule);
check('B6 one number gives the plateau: the two oldest East bars are equal (both lived all 45 years)', g.film[1][3] === g.film[1][4] && M.yearsUnder(1938) === 45 && M.yearsUnder(1922) === 45);
check('B7 years under the state: 12, 22, 37, 45, 45', C.gens.map(x => M.yearsUnder(x.born)).join() === '12,22,37,45,45');

console.log('\n== C. After the Wall: 1997 to 2002, and the film run on ==');
const e97 = M.extra(1997, 0), turn = e97 - M.extra(2002, 0), fits = C.fadeOptions.map((_, i) => M.playFade(i));
check('C1 the model\'s 1997 gap equals Table A2\'s (tolerance 0.7)', Math.abs(e97 - rawGap) < 0.7, f2(e97) + ' vs ' + f2(rawGap));
const drop = e97 - M.extra(2002, C.fadeOptions[C.fadeFit]), rawDrop = rawGap - 100 * (M.mean(C.eastState02) - M.mean(C.westState02));
check('C2 the five-year fall equals Table A2\'s (tolerance 0.8) and lies in the text\'s 2.3-6.9', Math.abs(drop - rawDrop) < 0.8 && drop > C.textChangePts[0] && drop < C.textChangePts[1], f2(drop) + ' vs ' + f2(rawDrop));
check('C3 generations alone do about a third of the fall (Section III B; tolerance 0.10)', Math.abs(turn / drop - (1 - C.textMindShare)) < 0.10, f2(turn / drop));
const t4share = M.mean(C.t4EastX02) / M.mean(C.t1EastX02);
check('C4 ... and Table 4 over Table 1 gives the same split (tolerance 0.10)', Math.abs((1 - turn / drop) - t4share) < 0.10, f2(1 - turn / drop) + ' vs ' + f2(t4share));
const within = 5 * C.fadeOptions[C.fadeFit], t4within = -M.mean(C.t4EastX02) / M.mean(C.t1East);
check('C5 a mind gives up a quarter in five years; Table 4 over Table 1\'s East says 22% (tolerance 0.06)', Math.abs(within - t4within) < 0.06, f2(within) + ' vs ' + f2(t4within));
check('C6 lamps: 17 lit in 1997, the survey leaves 11 in 2002', fits[0].lit97 === 17 && M.RECORD_LAMPS.join() === '17,11');
check('C7 only the configured fade matches the survey; the three options leave different counts', fits.filter(x => x.match).length === 1 && fits[C.fadeFit].match && new Set(fits.map(x => x.lit02)).size === 3, fits.map(x => x.lit02).join(' / '));
check('C8 with minds frozen, lamps still go out (generations), but too few', fits[0].byGenerations >= 1 && fits[0].lit02 > M.RECORD_LAMPS[1], fits[0].lit97 + ' - ' + fits[0].byGenerations + ' = ' + fits[0].lit02);
check('C9 at the fitting pace: 17 - 2 (generations) - 4 (minds) = 11', fits[1].byGenerations === 2 && fits[1].byMinds === 4 && fits[1].lit02 === 11);
const run = M.runOn(C.fadeFit), band = M.paperBand();
check('C10 the last lamp goes out inside the paper\'s 20-40 years after reunification', run.lastYear >= band[0] && run.lastYear <= band[1], run.lastYear + ' in ' + band.join('-'));
const t1yrs = M.mean(C.t1East) / (-M.mean(C.t1EastX02) / 5);
check('C11 the paper\'s own straight line from Table 1 lands in the same band', 1997 + t1yrs >= band[0] && 1997 + t1yrs <= band[1], f1(1997 + t1yrs));
check('C12 frozen minds: lamps still lit after the paper\'s band', M.runOn(0).lastYear > band[1], String(M.runOn(0).lastYear));
check('C13 flag: before, inside and after the band are told apart', M.playFlag(2005).flagVsBand === -1 && M.playFlag(2020).flagVsBand === 0 && M.playFlag(2045).flagVsBand === 1);

console.log('\n== D. Do the discoveries survive our own choices? ==');
let ok = true, lines = [];
for (const tol of [4, 5, 6]) for (const start of [42, 43, 44, 45]) {
  const best = M.allRules({ tolerance: tol, start })[0];
  lines.push('tol ' + tol + ' start ' + start + ': age ' + best.age + ', state ' + best.state + ' (' + best.nFit + '/10)');
  if (best.state !== 5 || best.age > 0) ok = false;
}
console.log(lines.join('; '));
check('D1 tolerance 4-6 and start 42-45: the best rule always has state +5 and never a positive age lever', ok);
const fig = M.record({ gaps: 'fig1' }), figRec = { west: fig.west.map(Math.round), east: fig.east.map(Math.round) };
const bestFig = M.allRules({ record: figRec }).sort((x, y) => x.error - y.error)[0];
check('D2 record built from Figure 1 instead of Table 3: least-error rule is still state +5, age 0', bestFig.state === 5 && bestFig.age === 0, 'error ' + f1(bestFig.error) + '; East would be ' + figRec.east.join(' '));
const flat = M.record({ westSlope: false }), flatRec = { west: flat.west.map(Math.round), east: flat.east.map(Math.round) };
const bestFlat = M.allRules({ record: flatRec })[0];
check('D3 West drawn flat (no Table 2 slope): same rule', bestFlat.state === 5 && bestFlat.age === 0);
let okAge = true, la = [];
for (const am of [76, 80, 84, 88]) { const o = { ageMax: am }; const t = M.extra(1997, 0, o) - M.extra(2002, 0, o), d = M.extra(1997, 0, o) - M.extra(2002, 0.05, o); la.push(am + ': ' + f2(t / d)); if (t / d < 0.2 || t / d > 0.45) okAge = false; }
check('D4 oldest age 76-88: generations still do between a fifth and under a half of the fall', okAge, la.join(', '));
const expo = M.runOn(C.fadeFit, { exponential: true });
console.log('NOTE  D5 if minds fade by a twentieth of what is LEFT each year (compounding) instead of a straight line, the last lamp');
console.log('      goes out in ' + expo.lastYear + ', after the paper\'s band. The 20-40 years rest on the straight line, which is the paper\'s own');
console.log('      stated assumption ("under the strict assumption of linearity"); the game says so on the screen where the flag is planted.');

console.log('\n' + (fails ? fails + ' CHECK(S) FAILED' : 'ALL CHECKS PASSED'));
process.exit(fails ? 1 : 0);
