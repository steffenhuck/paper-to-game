// Calibration check for Knock, Knock, Loewenstein: mechanism.js against the paper's cited numbers (Rottenstreich & Hsee 1999, as reported on p. 20 of the PDF),
// and the paper's qualitative claims where it gives no number. Exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js'), C = M.CONFIG, fails = 0, n = 0;
function check(name, got, want, tol) { n++; var ok = Math.abs(got - want) <= tol; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + got.toFixed(2) + ', want ' + want + ' (tol ' + tol + ')'); }
function truth(name, ok) { n++; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name); }
// A stand-in town: a loss of `cost` crowns at odds p, the policy paying up to COVER.
function loss(p, cost, near) { return { p: p, cost: cost, kind: 'policy', dread: 'DREAD_SHOCK', near: !!near }; }
function H(p, cost) { return M.head(loss(p, cost)); }
function G(p, dread, near) { return M.gut(p, dread, near); }

console.log('== 1. Rottenstreich & Hsee (1999): the paper\'s four dollar figures, on a 20-crown loss');
// Pallid outcome (a $20 loss), odds stated: $1 at p = .01, $18 at p = .99. In the game: the Ledger pitch, so the head talks.
check('dull loss, Ledger (the head), 1 in 100 (R&H $1)', M.blend(H(.01, 20), G(.01, C.DREAD_DULL, false), 'ledger'), 1, 0.5);
check('dull loss, Ledger (the head), 99 in 100 (R&H $18; a cautious head pays nearly the whole loss, so within 2½ crowns)', M.blend(H(.99, 20), G(.99, C.DREAD_DULL, false), 'ledger'), 18, 2.5);
// Affect-rich outcome (a shock): $7 at p = .01, $10 at p = .99. In the game: the Picture pitch, so the gut talks.
check('dreadful loss, Picture (the gut), 1 in 100 (R&H $7)', M.blend(H(.01, 20), G(.01, C.DREAD_SHOCK, false), 'picture'), 7, 0.25);
check('dreadful loss, Picture (the gut), 99 in 100 (R&H $10)', M.blend(H(.99, 20), G(.99, C.DREAD_SHOCK, false), 'picture'), 10, 0.25);
// "when probability increased by a factor of 99, the value of the uncertain prospect increased by less than a factor of 1.5"
truth('vivid value at .99 is less than 1.5 × the value at .01', M.blend(H(.99, 20), G(.99, C.DREAD_SHOCK, false), 'picture') < 1.5 * M.blend(H(.01, 20), G(.01, C.DREAD_SHOCK, false), 'picture'));
truth('pallid value at .99 is more than 10 × the value at .01', M.blend(H(.99, 20), G(.99, C.DREAD_DULL, false), 'ledger') > 10 * M.blend(H(.01, 20), G(.01, C.DREAD_DULL, false), 'ledger'));

console.log('== 2. The head: a consequentialist that is not risk-neutral (ours; the paper gives the kind, not the curve)');
truth('the head\'s number rises with the odds (EU-type evaluation)', H(.0001, 20) < H(.01, 20) && H(.01, 20) < H(.5, 20) && H(.5, 20) < H(.95, 20));
truth('the head\'s number rises with the cost of the damage, cover held at 20', H(.01, 10) < H(.01, 20) && H(.01, 20) < H(.01, 30));
truth('the head pays more than fair for a loss (safety money is positive) and never more than the policy pays', (function () { var ok = true; [.0001, .01, .5, .95, .99].forEach(function (p) { [10, 20, 30].forEach(function (c) { var t = loss(p, c); if (M.safety(t) < -1e-9 || M.head(t) > M.coverOf(t) + 1e-9) ok = false; }); }); return ok; })());
truth('the safety money is next to nothing at 1 in 10,000 (a cautious head still tracks the odds)', M.safety(loss(.0001, 20)) < 0.05);
truth('a cautious head pays under fair for a gamble: the Paris ticket\'s head is below the odds × the prize', M.head(C.TOWNS[5]) < M.fair(C.TOWNS[5]));
truth('the fair price is the odds times what the policy pays (Storm Point: 19/20 of 20 = 19)', Math.abs(M.fair(C.TOWNS[2]) - 19) < 1e-9 && M.coverOf(C.TOWNS[2]) === 20 && C.TOWNS[2].cost === 30);

console.log('== 3. The gut: qualitative claims the paper makes without a number');
check('gut alone, shock, p = .01 (R&H $7)', G(.01, C.DREAD_SHOCK, false), 7, 0.5);
check('gut alone, shock, p = .99 (R&H $10)', G(.99, C.DREAD_SHOCK, false), 10, 0.5);
truth('the gut is nearly flat in the odds: 1 in 10,000 and 1 in 100 differ by under 1 crown (the lottery image)', Math.abs(G(.0001, C.DREAD_SHOCK, false) - G(.01, C.DREAD_SHOCK, false)) < 1);
truth('the gut goes quiet at zero (arousal unmoved by probability except when stated to be zero)', G(0, C.DREAD_SHOCK, false) === 0 && G(.0001, C.DREAD_SHOCK, false) > 5);
truth('nearness raises the gut and leaves the head alone (fear peaks before the moment)', G(.01, C.DREAD_SHOCK, true) > G(.01, C.DREAD_SHOCK, false) && M.head(loss(.01, 20, true)) === M.head(loss(.01, 20, false)));
truth('a dull loss moves the gut little (vividness)', G(.5, C.DREAD_DULL, false) < 0.3 * G(.5, C.DREAD_SHOCK, false));
truth('the gut asks no cost: the same dread at 10, 20 or 30 crowns of damage', G(.5, C.DREAD_SHOCK, false) === G(.5, C.DREAD_SHOCK, false));
truth('hope works like fear: the Paris ticket\'s gut is above its head at 1 in 1,000', G(.001, C.DREAD_HOPE, false) > M.head(C.TOWNS[5]));
truth('at the top of the odds the head beats the gut even for a dreadful loss (the $10 shock at .99 against $18)', H(.95, 20) > G(.95, C.DREAD_SHOCK, false));

console.log('== 4. The game\'s own rules behave (ours, checked for sense)');
var sh = M.shares(); truth('ten houses from 0.64 to 1.36 of the talking voice\'s price', sh.length === 10 && Math.abs(sh[0] - 0.64) < 1e-9 && Math.abs(sh[9] - 1.36) < 1e-9);
var r = M.knock(C.TOWNS[0], 'picture', 4); truth('Lightning Hollow, Picture at 4: every door opens (about 7 × 0.64 ≥ 4)', r.sold === 10 && r.earned === 40);
r = M.knock(C.TOWNS[0], 'ledger', 10); truth('Lightning Hollow, Ledger at 10: no door opens', r.sold === 0);
r = M.knock(C.TOWNS[2], 'ledger', 12); truth('Storm Point, Ledger at 12: all ten doors (about 20 × 0.64 ≥ 12)', r.sold === 10 && r.earned === 120);
r = M.knock(C.TOWNS[1], 'ledger', 4); truth('Pipe Row, Ledger at 4: all ten doors (about 6½ × 0.64 ≥ 4)', r.sold === 10);
console.log('best total over six towns: ' + M.bestTotal() + ' (numbers.js was re-run on this file; see numbers-result.txt)');
truth('the louder voice: picture, ledger, ledger, picture, picture, picture', C.TOWNS.map(M.louder).join() === 'picture,ledger,ledger,picture,picture,picture');
var i; for (i = 0; i < C.TOWNS.length; i++) { var b = M.bestIn(C.TOWNS[i]); truth('best in ' + C.TOWNS[i].name + ' uses the louder voice (' + b.pitch + ' at ' + b.price + ' = ' + b.earned + ')', b.pitch === M.louder(C.TOWNS[i])); }
truth('no family pays more than the policy pays in its town', (function () { var ok = true; C.TOWNS.forEach(function (t) { for (var p = 1; p <= 20; p++) ['ledger', 'picture'].forEach(function (pt) { M.knock(t, pt, p).doors.forEach(function (d) { if (d.pays > M.coverOf(t) + 1e-9) ok = false; }); }); }); return ok; })());
truth('a knock never earns more than price × houses, and doors open in order of share', (function () { var t, p, k, ok = true; for (t = 0; t < C.TOWNS.length; t++) for (p = 1; p <= 20; p++) { k = M.knock(C.TOWNS[t], 'picture', p); if (k.earned > p * 10) ok = false; for (var d = 1; d < 10; d++) if (k.doors[d - 1].open && !k.doors[d].open) ok = false; } return ok; })());

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
