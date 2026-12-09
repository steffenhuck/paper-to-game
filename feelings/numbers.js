// Ways of playing, run against mechanism.js (SKILL.md section 5). First written before the pick with the rough functions; re-run on the final file. Run: node numbers.js
const M = require('./mechanism.js'), C = M.CONFIG, towns = C.TOWNS;
const rev = (t, pitch, price) => M.knock(t, pitch, price).earned;
const best = (t, pitch) => { let b = { price: 0, rev: -1 }; for (let pr = C.PRICE_MIN; pr <= C.PRICE_MAX; pr++) { const r = rev(t, pitch, pr); if (r > b.rev) b = { price: pr, rev: r }; } return b; };
const H = t => M.head(t), G = t => M.gut(t.p, M.dreadOf(t), t.near);
console.log('town | cost | pays | fair | head (fair + safety) | gut | value under Ledger | under Picture | best Ledger (price,rev) | best Picture');
for (const t of towns) console.log(t.name.padEnd(18), String(t.cost).padStart(4), String(M.coverOf(t)).padStart(4), M.fair(t).toFixed(2).padStart(6), H(t).toFixed(1).padStart(5), G(t).toFixed(1).padStart(5), M.blend(H(t), G(t), 'ledger').toFixed(1).padStart(6), M.blend(H(t), G(t), 'picture').toFixed(1).padStart(6), ' ', JSON.stringify(best(t, 'ledger')), JSON.stringify(best(t, 'picture')));
const S = {
  'Best (right voice, best price)': t => Math.max(best(t, 'ledger').rev, best(t, 'picture').rev),
  'Always the Ledger, best price': t => best(t, 'ledger').rev,
  'Always the Picture, best price': t => best(t, 'picture').rev,
  'Economist: Ledger, price = head number': t => rev(t, 'ledger', Math.max(1, Math.round(H(t)))),
  'Showman: Picture at 7 always': t => rev(t, 'picture', 7),
  'Cautious: Picture at 1': t => rev(t, 'picture', 1),
  'Cautious: Ledger at 1': t => rev(t, 'ledger', 1),
  'Greedy: Picture at 12': t => rev(t, 'picture', 12),
  'Greedy: Ledger at 12': t => rev(t, 'ledger', 12),
  'Never moves the tag (10): Ledger': t => rev(t, 'ledger', C.PRICE_START),
  'Never moves the tag (10): Picture': t => rev(t, 'picture', C.PRICE_START),
  'Right voice, price = the voice number': t => H(t) > G(t) ? rev(t, 'ledger', Math.max(1, Math.round(H(t)))) : rev(t, 'picture', Math.max(1, Math.round(G(t)))),
  'Right voice, price = 4/5 of the voice': t => H(t) > G(t) ? rev(t, 'ledger', Math.max(1, Math.round(.8 * H(t)))) : rev(t, 'picture', Math.max(1, Math.round(.8 * G(t)))),
  'Odds-believer: Picture, price falls with odds (7,7,7,7,3,3)': (t, i) => rev(t, 'picture', [7, 7, 7, 7, 3, 3][i]),
};
console.log('\nway of playing | per town | total');
for (const [k, f] of Object.entries(S)) { const per = towns.map((t, i) => f(t, i)); console.log(k.padEnd(58), per.map(x => String(x).padStart(4)).join(''), ' =', per.reduce((a, b) => a + b)); }
console.log('\nhead for a fully covered 20-crown loss, by odds (fair → head):', [0.0001, 0.001, 0.01, 0.1, 0.5, 0.95, 0.99].map(p => { const t = { p, cost: 20, kind: 'policy' }; return p + ': ' + M.fair(t).toFixed(2) + ' → ' + M.head(t).toFixed(2); }).join('  '));
