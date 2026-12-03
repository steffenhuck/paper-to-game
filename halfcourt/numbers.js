// Plays the obvious ways of playing against mechanism.js over many seeds (the memo's table, section 9).
const H = require('./mechanism.js');
const N = +process.argv[2] || 800, floor = process.argv[3] === 'floor';
const S = H.STRATEGIES;
const extra = {
  moralist: f => f.look === 0 || (f.look === 1 && f.lamps >= 5),
};
const rows = Object.assign({}, S, extra);
const seeds = []; for (let s = 1000; seeds.length < N; s++) if (!floor || H.acceptable(s)) seeds.push(s);
const out = [];
out.push(`${N} seeds${floor ? ' (dealt: only seeds that pass the floor)' : ' (every seed, no floor)'}; coins over the player's 24 meetings; in brackets the paper's merchant on the same faces and cards; mean honest skippers at the end of each season.`);
for (const k of Object.keys(rows)) {
  let c = 0, cp = 0, c2 = 0; const lamps = Array(8).fill(0);
  for (const s of seeds) {
    const g = H.simulate(s, rows[k]);
    c += g.coins; c2 += g.coins * g.coins; cp += H.replayFaces(g, S.paper).coins;
    g.log.forEach((r, t) => lamps[t] += r.lampsAfter);
  }
  const m = c / N, sd = Math.sqrt(c2 / N - m * m);
  out.push(`${k.padEnd(12)} ${m.toFixed(0).padStart(4)} (sd ${sd.toFixed(0)})  [paper ${(cp / N).toFixed(0)}]  lamps ${lamps.map(x => (x / N).toFixed(1)).join(' ')}`);
}
// hindsight: knows every kind (upper bound on the player's faces, port path as with the paper's merchant)
let hs = 0;
for (const s of seeds) { const g = H.simulate(s, S.paper); g.log.forEach(r => r.mine.forEach(m => { const best = Math.max(H.PAY.pass[0], m._kind === 'H' || !r.crooksRun ? H.PAY.kept[0] : (m._red ? H.PAY.caught[0] : H.PAY.escaped[0])); hs += best; })); }
out.push(`hindsight    ${(hs / N).toFixed(0)} (knows every kind and every card, paper's port)`);
for (const [name, sched] of Object.entries({ leftHalf: H.CONFIG.ghosts.leftHalf, madeStrong: H.CONFIG.ghosts.madeStrong, weakFrom2: ['strong','weak','weak','weak','weak','weak','weak','weak'] })) {
  const lamps = Array(8).fill(0); let c = 0;
  for (const s of seeds) { const g = H.simulate(s, S.paper, sched); c += g.coins; g.log.forEach((r, t) => lamps[t] += r.lampsAfter); }
  out.push(`ghost ${name.padEnd(10)} coins ${(c / N).toFixed(0)} lamps ${lamps.map(x => (x / N).toFixed(1)).join(' ')}`);
}
console.log(out.join('\n'));
