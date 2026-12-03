// Headless play loop on placeholder text: what each screen would say, after each action.
// node loop.js [seed] > loop-log.txt
'use strict';
const H = require('./mechanism.js');
const C = H.CONFIG;
const seed = H.dealSeed(+process.argv[2] || 4821);
const g = H.newGame(seed);
const out = [];
const say = s => out.push(s);
const courtLine = c => `The court catches ${H.redCards(c)} runaway${H.redCards(c) > 1 ? 's' : ''} in 10.`;
const lampsBox = n => '[' + '*'.repeat(n) + '.'.repeat(C.skippers - n) + ']';

// a plausible stranger: trusts everyone under the strong court; under the half court refuses shifty faces at first,
// then trusts everyone after watching others do well; under the weak court trusts steady, and unsure while the lamps look decent
function stranger(f) {
  if (f.court === 'strong') return true;
  if (f.court === 'half') return f.season === 1 ? f.look < 2 : true;
  return f.look === 0 || (f.look === 1 && f.lamps >= 4);
}

say(`START  Half a Court   (port no. ${seed})`);
say('  Each season three skippers ask to carry your crate. Tap the ones you trust, then sail.');
say('  When one runs off, the judge turns a card: red, he is caught and pays you back; black, he is gone.');
say('  AIM: Trade with the port\'s skippers for eight seasons. End with as many coins as you can.');
let lastCourt = null;
while (!H.over(g)) {
  const t = g.season, court = H.courtNow(g), lamps = H.honestCount(g);
  if (lastCourt && court !== lastCourt) {
    say(`\nNEWS   The court has lost judges. ${courtLine(court)}`);
    say(`       Deck: ${'R'.repeat(H.redCards(court))}${'B'.repeat(10 - H.redCards(court))}`);
  }
  lastCourt = court;
  const faces = H.faces(g);
  say(`\nSEASON ${t + 1} of 8 — Tap the skippers you trust, then Sail.        coins ${g.coins}`);
  say(`  Court: ${courtLine(court)} deck ${'R'.repeat(H.redCards(court))}${'B'.repeat(10 - H.redCards(court))}`);
  say(`  Lamps: ${lampsBox(lamps)} ${lamps} of 10 skippers are honest (the harbour master won't say which)`);
  say(`  Faces: ${faces.map(f => f.name).join(' | ')}`);
  say(`  Key: keep the crate +5 | delivered +15 | ran, red card +15 | ran, black card +0`);
  const choice = faces.map((f, i) => stranger({ look: f.look, lamps, p: H.courtP(court), court, season: t, index: i }));
  say(`  > player trusts: ${faces.map((f, i) => choice[i] ? f.name : '-').join(' | ')}  (thinking: ${court === 'weak' ? 'a runaway is almost never caught' : court === 'half' ? 'a runaway pays me back half the time' : 'the court catches nearly all'})`);
  const rec = H.playSeason(g, choice);
  say(`RESULT season ${t + 1}`);
  rec.mine.forEach(m => {
    const what = !m.trusted ? 'kept the crate' : m.outcome === 'kept' ? 'delivered' : m.outcome === 'caught' ? 'ran off — RED card: caught, pays you back' : 'ran off — BLACK card: gone';
    say(`  ${m.name.padEnd(7)} ${what}  +${m.coins}`);
  });
  say(`  ${rec.mine.map(m => m.coins).join(' + ')} = ${rec.earned} this season. Purse ${rec.coins}.`);
  const P = rec.port;
  say(`REPORT season ${t + 1}: merchants handed out ${P.trusted} of ${P.offers} crates (the other nine: ${P.othersTrusted} of ${P.othersOffers}); delivered ${P.delivered}, ran ${P.ran} (caught ${P.caught}, gone ${P.escaped})`);
  say(`  Honest skippers earned ${rec.avgH ?? '-'} a meeting; crooks earned ${rec.avgM ?? '-'}.`);
  if (rec.switched) say(`  ${rec.switched.from === 'H' ? 'Crooks' : 'Honest skippers'} earned at least 2 more: one ${rec.switched.from === 'H' ? 'honest skipper turns crook. A lamp goes out' : 'crook goes straight. A lamp lights'}. Lamps ${rec.lampsBefore} -> ${rec.lampsAfter}`);
  else say(`  Neither kind earned 2 more: nobody changes. Lamps stay at ${rec.lampsAfter}.`);
}
const v = H.verdict(g);
say(`\nEND    port no. ${seed}`);
const half = v.lamps[4], fell = half < v.start, rose = v.end > half;
say(`  Under the half-strong court your port ${fell ? 'fell from ' + v.start + ' honest skippers to ' + half : 'held at ' + half}. Under the weak court it ${rose ? 'came back to ' + v.end : 'stayed at ' + v.end}.`);
say(`  You: ${v.coins} coins. The paper's merchant, meeting your faces and drawing your cards: ${v.paper.coins}.`);
for (const c of ['strong', 'half', 'weak']) if (v.yours[c]) say(`  ${c.padEnd(6)} court: you trusted ${v.yours[c].trusted} of ${v.yours[c].faces}; the paper's merchant ${v.paper.trustedBy[c].trusted} of ${v.paper.trustedBy[c].faces}`);
say(`  Lamps:            ${v.lamps.join(' ')}`);
say(`  Left half-strong: ${v.ghosts.leftHalf.lamps.join(' ')}`);
say(`  Made strong:      ${v.ghosts.madeStrong.lamps.join(' ')}`);
for (const k of Object.keys(v.real)) say(`  1999 ${k} (${v.real[k].label}): kept share ${v.real[k].kept.map(x => Math.round(x * 10)).join(' ')} (tenths)`);
console.log(out.join('\n'));
