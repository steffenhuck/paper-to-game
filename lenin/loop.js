// Plays the game in numbers, headless: the obvious ways of playing, action by action, with what the screen
// would say after each. Run: node loop.js > loop-log.txt
const M = require('./mechanism.js'), C = M.CONFIG;
const W = { '-5': '5 fewer', '-2': '2 fewer', '0': 'no change', '2': '2 more', '5': '5 more' };
const players = {
  'backlash believer, then follows the doubter': { blind: -5, fits: [[5, 0], [2, 2], [0, 5]], fades: [2, 1], flag: 2008 },
  'thinks nothing changed, careful after':       { blind: 0,  fits: [[0, 2], [0, 5]],         fades: [1],    flag: 2013 },
  'right from the start':                        { blind: 5,  fits: [[0, 5]],                 fades: [1],    flag: 2016 },
  'age all the way (never finds it)':            { blind: 2,  fits: [[5, 0], [5, 2], [2, 5]], fades: [0, 2], flag: 2045 },
  'lets time do it':                             { blind: -2, fits: [[-2, 5], [0, 5]],        fades: [0, 1], flag: 2030 },
};
const table = [];
for (const [name, p] of Object.entries(players)) {
  console.log('\n=== ' + name + ' ===');
  const h = { blind: null, fits: [], fades: [], flag: null };
  h.blind = M.playTake({ age: 0, state: p.blind });
  console.log('Reel 1  lever: the state, ' + W[p.blind] + '  ->  East film ' + h.blind.film[1].join(' ') + ' | survey ' + M.RECORD.east.join(' ') + '  (' + h.blind.nFit + '/10 fit)');
  for (const [age, state] of p.fits) {
    const t = M.playTake({ age, state }); h.fits.push(t);
    console.log('Reel 2  age ' + W[age] + ', state ' + W[state] + '  ->  West ' + t.film[0].join(' ') + ' | East ' + t.film[1].join(' ') + '  (' + t.nFit + '/10 fit)');
    if (t.allFit) break;
  }
  if (!h.fits.some(t => t.allFit)) console.log('        no take fitted: the game rolls the survey\'s rule (age no change, state 5 more)');
  for (const i of p.fades) {
    const f = M.playFade(i); h.fades.push(f);
    console.log('Reel 3  pace ' + ['never', 'a twentieth a year', 'a tenth a year'][i] + '  ->  17 - ' + f.byGenerations + ' - ' + f.byMinds + ' = ' + f.lit02 + ' lit (survey 11)' + (f.match ? '  fits' : ''));
    if (f.match) break;
  }
  if (!h.fades.some(f => f.match)) console.log('        no take fitted: the game rolls the fitting pace');
  h.flag = M.playFlag(p.flag);
  console.log('Reel 4  flag ' + p.flag + '  ->  last lamp ' + h.flag.filmYear + '; paper ' + h.flag.band.join('-'));
  const v = M.verdict(h);
  console.log('Verdict facts: ' + JSON.stringify(v));
  table.push([name, h.blind.nFit, h.fits.map(t => t.nFit).join(','), v.foundRule ? 'yes' : 'no', h.fades.map(f => f.lit02).join(','), v.foundFade ? 'yes' : 'no', p.flag + ' vs ' + h.flag.filmYear]);
}
console.log('\n=== Table (for the memo) ===');
console.log('| way of playing | reel 1 fit | reel 2 takes (bars fitting) | found the rule | reel 3 takes (lamps lit) | found the pace | flag vs film |');
console.log('|---|---|---|---|---|---|---|');
table.forEach(r => console.log('| ' + r.join(' | ') + ' |'));
console.log('\n=== Every lever pair in reel 2, bars fitting (rows: age; columns: state) ===');
console.log('        ' + C.leverSteps.map(s => String(s).padStart(4)).join(''));
for (const a of C.leverSteps) console.log(String(a).padStart(6) + '  ' + C.leverSteps.map(s => String(M.playTake({ age: a, state: s }).nFit).padStart(4)).join(''));
console.log('\n=== Reel 1, every stop: East bars fitting ===');
for (const s of C.leverSteps) { const t = M.playTake({ age: 0, state: s }); console.log(W[s].padEnd(10) + t.fits[1].filter(x => x).length + '/5'); }
