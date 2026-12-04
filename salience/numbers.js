// Ways of playing, with no screen: what headline does each kind of guest get? node numbers.js
const M = require('./mechanism.js'), C = M.CONFIG;
function run(name, make, N) {
  const heads = { still: 0, pulled: 0, both: 0, against: 0, restless: 0 };
  for (let s = 1; s <= N; s++) {
    const rand = M.rng(s * 104729), g = M.newGame(s * 31 + 5), pl = make(rand);
    while (!M.done(g)) { const c = M.current(g); M.answer(g, pl(c, g)); }
    heads[M.result(g).head]++;
  }
  console.log(name.padEnd(74) + Object.keys(heads).map(h => (heads[h] / N).toFixed(2).padStart(9)).join(''));
}
const pick = r => 1 + Math.floor(r() * 5), clamp = x => Math.max(1, Math.min(5, x));
// a guest with views: a side per debate, moral answers that fit it (with some noise), first fact answers drawn at random
function guest(rand, o) {
  const side = C.TOPICS.map(() => rand() < 0.5 ? 1 : -1);
  return (c, g) => {
    if (c.kind === 'moral') { const w = C.TOPICS[c.topic].morals[c.m].w; return rand() < (o.vague || 0) ? 3 : clamp(3 + w * side[c.topic] * (rand() < 0.5 ? 1 : 2)); }
    if (c.kind === 'fact') return pick(rand);
    const first = g.fact[c.topic];
    if (c.reminded && rand() < (o.pull || 0)) return clamp(first + M.direction(g, c.topic));
    if (c.reminded && rand() < (o.push || 0)) return clamp(first - M.direction(g, c.topic));
    if (rand() < (o.drift || 0)) return clamp(first + (rand() < 0.5 ? 1 : -1));
    if (rand() < (o.driftToward || 0)) return clamp(first + side[c.topic]);
    return first;
  };
}
console.log('way of playing (4,000 evenings each)'.padEnd(74) + ['still', 'pulled', 'both', 'against', 'restless'].map(h => h.padStart(9)).join(''));
run('holds every answer', r => guest(r, {}), 4000);
run('the paper\'s pull, strong: moves toward own values on half the reminded facts', r => guest(r, { pull: 0.5 }), 4000);
run('the paper\'s pull, weak: moves toward own values on one reminded fact in six', r => guest(r, { pull: 1 / 6 }), 4000);
run('forgetful: changes one return in four, either way, reminder or not', r => guest(r, { drift: 0.25 }), 4000);
run('pull and forgetfulness together (one in three; one in five)', r => guest(r, { pull: 1 / 3, drift: 0.2 }), 4000);
run('second thoughts toward own side on any return, reminder or not', r => guest(r, { driftToward: 0.4 }), 4000);
run('contrary: with the reminder, moves away from own values on half', r => guest(r, { push: 0.5 }), 4000);
run('no moral views ("neither" on everything), changes one return in four', r => guest(r, { vague: 1, drift: 0.25 }), 4000);
