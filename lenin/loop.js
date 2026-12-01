// Ring Twice in Leipzig — the loop played headlessly, and the obvious ways of playing it in numbers.
// Usage: node loop.js > loop-log.txt
const M = require('./mechanism.js');
const { AREAS, SIDES, CONFIG: C } = M;

function show(g) {
  const F = M.floors(g.area);
  const rows = [4, 3, 2, 1, 0].map(k => {
    const cell = (y, s) => { const r = g.rung[y].find(x => x.side === s && x.k === k); return r ? String(r.count).padStart(2) : ' ·'; };
    return `   ${C.cohorts[k].born.padEnd(12)} Hanover${cell(0, 0)}  Leipzig${cell(0, 1)}   | 2002 Leipzig${cell(1, 1)}`;
  });
  return rows.join('\n');
}

console.log('=== A stranger\'s session (old age), as in the memo\'s walkthrough ===');
const g = M.newGame(3, 1997);
const route = [[1, 2], [0, 2], [1, 4], [0, 4], [1, 0], [1, 1], [1, 2]];
route.forEach(([s, k]) => {
  if (g.phase === 'between') M.advance(g);
  const r = M.ring(g, s, k);
  console.log(`\n${r.year} · ring ${SIDES[s].city}, born ${C.cohorts[k].born}`);
  console.log(`   windows: ${r.windows.map(x => x ? 'S' : 'x').join('')}`);
  console.log(`   ${r.head} ${r.tail}`);
  console.log(`   ${r.resident}`);
  if (r.ghost) console.log(`   (1997, same floor: ${r.ghost.count97}${r.ghost.rungIn97 ? ', you rang it' : ', not rung'})`);
  console.log(`   day so far: ${r.dayTotal}${r.next ? '   → ' + r.next : ''}`);
});
console.log('\n' + show(g));
const v = M.verdict(g);
console.log(`\nVERDICT: You collected ${v.total} signatures. A rep who had read the survey would have collected about ${v.best}.`);
console.log(`FATE: ${v.fate}`);
v.lines.forEach(l => console.log('  ' + l));

// ---- Play it in numbers (build.md section 3) -----------------------------------------------------------
console.log('\n\n=== The obvious ways of playing, every plan (signatures: 1997 + 2002 = total; best) ===');
const E = 1, Wt = 0;
const strategies = {
  'backlash (Leipzig, old first; 2002 old)':  { r97: [[E, 4], [E, 3], [E, 2], [E, 1]], r02: [[E, 4], [E, 3], [E, 2]] },
  'backlash, young first (Leipzig; 2002 young)': { r97: [[E, 0], [E, 1], [E, 2], [E, 3]], r02: [[E, 0], [E, 1], [E, 2]] },
  'West only (Hanover; 2002 middle)':          { r97: [[Wt, 0], [Wt, 1], [Wt, 2], [Wt, 3]], r02: [[E, 1], [E, 2], [E, 3]] },
  'corners, then young (the explorer)':        { r97: [[E, 0], [Wt, 0], [E, 4], [Wt, 4]], r02: [[E, 0], [E, 1], [E, 2]] },
  'corners, then old (explores, learns nothing)': { r97: [[E, 0], [Wt, 0], [E, 4], [Wt, 4]], r02: [[E, 4], [E, 3], [E, 2]] },
  'old money (oldest both sides; 2002 old)':   { r97: [[Wt, 4], [E, 4], [Wt, 3], [E, 3]], r02: [[E, 4], [E, 3], [E, 2]] },
  'youth (youngest both sides; 2002 young)':   { r97: [[Wt, 0], [E, 0], [Wt, 1], [E, 1]], r02: [[E, 0], [E, 1], [E, 2]] },
};
function play(a, s) { const g = M.newGame(a, 3); s.r97.forEach(([x, k]) => M.ring(g, x, k)); M.advance(g); s.r02.forEach(([x, k]) => M.ring(g, x, k)); return g; }
function randomAvg(a, n) {
  let sum = 0; let seed = 12345; const r = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < n; i++) {
    const g = M.newGame(a, 3);
    while (g.phase !== 'end') { if (g.phase === 'between') M.advance(g); const s = g.year === 0 ? (r() < 0.5 ? 0 : 1) : 1, k = Math.floor(r() * 5); M.ring(g, s, k); }
    sum += M.total(g);
  }
  return sum / n;
}
C.areaOrder.forEach(a => {
  const b = M.best(a);
  console.log(`\n${AREAS[a].short.toUpperCase()}   best ${b.y97} + ${b.y02} = ${b.total}`);
  Object.entries(strategies).forEach(([name, s]) => {
    const g = play(a, s);
    const t97 = g.rung[0].reduce((x, r) => x + r.count, 0), t02 = g.rung[1].reduce((x, r) => x + r.count, 0);
    console.log(`   ${name.padEnd(46)} ${String(t97).padStart(2)} + ${String(t02).padStart(2)} = ${String(t97 + t02).padStart(2)}   ${M.verdict(g).fate.slice(0, 60)}…`);
  });
  console.log(`   ${'random bells (mean of 2000)'.padEnd(46)} ${randomAvg(a, 2000).toFixed(1)}`);
});

// Floors at a glance, every plan.
console.log('\n\n=== Floors (signers of 10), youngest → oldest ===');
C.areaOrder.forEach(a => {
  const F = M.floors(a);
  console.log(`${AREAS[a].short.padEnd(13)} 1997 Hanover ${F[0][0].join(' ')} | Leipzig ${F[0][1].join(' ')} || 2002 Leipzig ${F[1][1].join(' ')} | (Hanover ${F[1][0].join(' ')})`);
});
