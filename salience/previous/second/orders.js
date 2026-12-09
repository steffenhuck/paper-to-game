// Finds every order of the 24 cards that keeps the pacing rules in mechanism.js (CONFIG.PACE), by exhaustive search,
// and prints them in the short form mechanism.js stores (ORDERS). node orders.js            prints the list
//                                                                 node orders.js --check    compares it with ORDERS
// Roles, not debates: roles 0-2 are the reminded debates, roles 3-5 the plain ones. Which debate plays which role is
// drawn afresh every evening (newGame). Two orders that differ only by swapping roles of the same kind are one order,
// so each kind's roles enter in order. A card is one letter: A-F a role's fact, a-f one of its moral statements,
// 1-6 its return.
// The search prunes with the rules that can be judged early (runs, waits); every finished order is then judged by
// mechanism.js itself (orderOk), which is the only judge that counts.
const M = require('./mechanism.js'), P = M.CONFIG.PACE;
const R = ['F', 'm', 'm', 'A'], PL = ['F', 'A', 'm', 'm'], chains = [R, R, R, PL, PL, PL], L = 24;
const pos = [0, 0, 0, 0, 0, 0], first = [], lastM = [], seq = [], role = [], out = [];
function rec(i, kindRun, wasRight, debRun) {
  if (i === L) { const s = seq.join(''); if (M.orderOk(s)) out.push(s); return; }
  for (let k = 0; k < 6; k++) {
    if (pos[k] >= 4) continue;
    if (pos[k] === 0 && k % 3 > 0 && pos[k - 1] === 0) continue;          // roles of one kind enter in order
    const kind = chains[k][pos[k]], right = kind === 'm';
    if (i === 0 && kind !== 'F') continue;
    const kr = i > 0 && right === wasRight ? kindRun + 1 : 1; if (kr > P.KIND_RUN) continue;
    const dr = i > 0 && role[i - 1] === k ? debRun + 1 : 1; if (dr > P.DEBATE_RUN) continue;
    if (kind === 'A') { const gap = i - first[k] - 1; if (gap < P.GAP_MIN || gap > P.GAP_MAX) continue; if (k < 3 && i - lastM[k] - 1 < P.REMIND_AFTER) continue; }
    const pf = first[k], pl = lastM[k];
    if (kind === 'F') first[k] = i; if (right) lastM[k] = i;
    seq.push(kind === 'F' ? 'ABCDEF'[k] : right ? 'abcdef'[k] : '123456'[k]); role[i] = k; pos[k]++;
    rec(i + 1, kr, right, dr);
    seq.pop(); pos[k]--; first[k] = pf; lastM[k] = pl;
  }
}
rec(0, 0, false, 0);
if (process.argv[2] === '--check') {
  const same = out.length === M.ORDERS.length && out.every((s, i) => s === M.ORDERS[i]);
  console.log(same ? 'ORDERS in mechanism.js is exactly the full list: ' + out.length + ' orders' : 'MISMATCH: search finds ' + out.length + ', mechanism.js has ' + M.ORDERS.length);
  process.exit(same ? 0 : 1);
}
console.log(out.length); console.log(JSON.stringify(out));
