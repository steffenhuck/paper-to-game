// Ways of hosting, with no screen: what does each kind of host make, and which headline do they get? node numbers.js
const M = require('./mechanism.js'), C = M.CONFIG;
const rank = { hot: 0, medium: 1, mild: 2 }, heat = c => C.DEBATES[c.debate].heat;
function pairsOf(h) { const out = []; h.filter(c => c.kind === 'fact').forEach(fc => { const mc = h.find(c => c.kind === 'moral' && c.debate === fc.debate); if (mc) out.push([mc, fc]); }); return out; }
function run(name, pick, N) {
  const heads = { master: 0, order: 0, issues: 0, harmless: 0 }; let tot = 0, bestTot = 0, iss = 0, ord = 0;
  for (let s = 1; s <= N; s++) {
    const g = M.newGame(s * 31 + 5), rand = M.rng(s * 104729);
    while (!M.done(g)) M.play(g, pick(M.hand(g), rand, M.round(g)).map(c => c.id));
    const r = M.result(g); heads[r.head]++; tot += r.total; bestTot += r.bestTotal; iss += r.issue; ord += r.order;
  }
  console.log(name.padEnd(78) + (tot / N).toFixed(1).padStart(7) + (bestTot / N).toFixed(1).padStart(7) + (iss / N).toFixed(1).padStart(7) + (ord / N).toFixed(1).padStart(7) + Object.keys(heads).map(h => (heads[h] / N).toFixed(2).padStart(9)).join(''));
}
const N = 3000;
console.log('way of hosting (' + N + ' evenings of two shows each)'.padEnd(63) + ['points', 'best', 'issue', 'order', 'master', 'order', 'issues', 'harmless'].map((h, i) => h.padStart(i < 4 ? 7 : 9)).join(''));
run('any six cards in any order', (h, r) => M.shuffle(h, r).slice(0, 6), N);
run('six facts asked cold, hottest debates first', (h) => h.filter(c => c.kind === 'fact').sort((a, b) => rank[heat(a)] - rank[heat(b)]).concat(h.filter(c => c.kind === 'moral')).slice(0, 6), N);
run('the three hottest debates, each fact before its moral question', (h) => [].concat(...pairsOf(h).sort((a, b) => rank[heat(a[0])] - rank[heat(b[0])]).slice(0, 3).map(x => [x[1], x[0]])), N);
run('believes in money and an audience: the stunt first, then facts', (h) => h.filter(c => c.kind === 'stunt').concat(h.filter(c => c.kind === 'fact')).slice(0, 6), N);
run('three moral questions, then their three facts (random debates)', (h, r) => { const p = M.shuffle(pairsOf(h), r).slice(0, 3); return p.map(x => x[0]).concat(p.map(x => x[1])); }, N);
run('three facts, each followed by its moral question (random debates)', (h, r) => [].concat(...M.shuffle(pairsOf(h), r).slice(0, 3).map(x => [x[1], x[0]])), N);
run('three pairs back to back, debates picked at random', (h, r) => [].concat(...M.shuffle(pairsOf(h), r).slice(0, 3)), N);
run('three pairs back to back, picks money and the economy as the hot issues', (h) => [].concat(...pairsOf(h).sort((a, b) => rank[heat(b[0])] - rank[heat(a[0])]).slice(0, 3)), N);
run('learns: any six cards in show one, three random pairs back to back in show two', (h, r, round) => round === 0 ? M.shuffle(h, r).slice(0, 6) : [].concat(...M.shuffle(pairsOf(h), r).slice(0, 3)), N);
run('the best show both times', (h) => M.best(h).cards, 600);
