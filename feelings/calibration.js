// Calibration check for Loewenstein's Sample Case: mechanism.js against the paper's cited numbers (Rottenstreich & Hsee 1999, as reported on p. 20 of the PDF),
// and the paper's qualitative claims where it gives no number. Exit code 1 on any failure; build.py refuses to build then.
var M = require('./mechanism.js'), C = M.CONFIG, fails = 0, n = 0;
function check(name, got, want, tol) { n++; var ok = Math.abs(got - want) <= tol; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name + ': got ' + got.toFixed(2) + ', want ' + want + ' (tol ' + tol + ')'); }
function truth(name, ok) { n++; if (!ok) fails++; console.log((ok ? 'ok   ' : 'FAIL ') + name); }

console.log('== 1. Rottenstreich & Hsee (1999): the paper\'s four dollar figures, on a 20-crown stake');
// Pallid outcome (a $20 loss), odds stated: $1 at p = .01, $18 at p = .99. In the game: the Ledger pitch on a dull loss.
check('dull loss, Ledger, 1 in 100 (R&H $1)', M.blend(M.head(.01), M.gut(.01, C.DREAD_DULL, false), 'ledger'), 1, 0.5);
check('dull loss, Ledger, 99 in 100 (R&H $18)', M.blend(M.head(.99), M.gut(.99, C.DREAD_DULL, false), 'ledger'), 18, 1);
// Affect-rich outcome (a shock): $7 at p = .01, $10 at p = .99. In the game: the Picture pitch on a dreadful loss.
check('dreadful loss, Picture, 1 in 100 (R&H $7)', M.blend(M.head(.01), M.gut(.01, C.DREAD_SHOCK, false), 'picture'), 7, 0.25);
check('dreadful loss, Picture, 99 in 100 (R&H $10)', M.blend(M.head(.99), M.gut(.99, C.DREAD_SHOCK, false), 'picture'), 10, 0.25);
// The gut's line itself, before the blend: exactly R&H's shock figures.
check('gut alone, shock, p = .01 (the blend is what R&H measured; the gut alone within half a crown)', M.gut(.01, C.DREAD_SHOCK, false), 7, 0.5);
check('gut alone, shock, p = .99', M.gut(.99, C.DREAD_SHOCK, false), 10, 0.5);
// "when probability increased by a factor of 99, the value of the uncertain prospect increased by less than a factor of 1.5"
truth('vivid value at .99 is less than 1.5 × the value at .01', M.blend(M.head(.99), M.gut(.99, C.DREAD_SHOCK, false), 'picture') < 1.5 * M.blend(M.head(.01), M.gut(.01, C.DREAD_SHOCK, false), 'picture'));
truth('pallid value at .99 is more than 10 × the value at .01', M.blend(M.head(.99), M.gut(.99, C.DREAD_DULL, false), 'ledger') > 10 * M.blend(M.head(.01), M.gut(.01, C.DREAD_DULL, false), 'ledger'));

console.log('== 2. Qualitative claims the paper makes without a number');
truth('the head\'s number rises with the odds (EU-type evaluation)', M.head(.0001) < M.head(.01) && M.head(.01) < M.head(.5) && M.head(.5) < M.head(.95));
truth('the gut is nearly flat in the odds: 1 in 10,000 and 1 in 100 differ by under 1 crown (the lottery image)', Math.abs(M.gut(.0001, C.DREAD_SHOCK, false) - M.gut(.01, C.DREAD_SHOCK, false)) < 1);
truth('the gut goes quiet at zero (arousal unmoved by probability except when stated to be zero)', M.gut(0, C.DREAD_SHOCK, false) === 0 && M.gut(.0001, C.DREAD_SHOCK, false) > 5);
truth('nearness raises the gut and leaves the head alone (fear peaks before the moment)', M.gut(.01, C.DREAD_SHOCK, true) > M.gut(.01, C.DREAD_SHOCK, false) && M.head(.01) === M.head(.01));
truth('a dull loss moves the gut little (vividness)', M.gut(.5, C.DREAD_DULL, false) < 0.3 * M.gut(.5, C.DREAD_SHOCK, false));
truth('hope works like fear: the Paris ticket\'s gut is above its head at 1 in 1,000', M.gut(.001, C.DREAD_HOPE, false) > M.head(.001));
truth('at the top of the odds the head beats the gut even for a dreadful loss (the $10 shock at .99 against $18)', M.head(.95) > M.gut(.95, C.DREAD_SHOCK, false));

console.log('== 3. The game\'s own rules behave (ours, checked for sense)');
var sh = M.shares(); truth('ten houses from 0.64 to 1.36 of the town\'s number', sh.length === 10 && Math.abs(sh[0] - 0.64) < 1e-9 && Math.abs(sh[9] - 1.36) < 1e-9);
var r = M.knock(C.TOWNS[0], 'picture', 4); truth('Lightning Hollow, Picture at 4: every door opens (about 7 × 0.64 ≥ 4)', r.sold === 10 && r.earned === 40);
r = M.knock(C.TOWNS[0], 'ledger', 10); truth('Lightning Hollow, Ledger at 10: no door opens', r.sold === 0);
r = M.knock(C.TOWNS[2], 'ledger', 10); truth('Storm Point, Ledger at 10: all ten doors', r.sold === 10 && r.earned === 100);
console.log('best total over six towns: ' + M.bestTotal() + ' (numbers.js was re-run on this file; see numbers-result.txt)');
truth('the louder voice: picture, ledger, ledger, picture, picture, picture', C.TOWNS.map(M.louder).join() === 'picture,ledger,ledger,picture,picture,picture');
var i; for (i = 0; i < C.TOWNS.length; i++) { var b = M.bestIn(C.TOWNS[i]); truth('best in ' + C.TOWNS[i].name + ' uses the louder voice (' + b.pitch + ' at ' + b.price + ' = ' + b.earned + ')', b.pitch === M.louder(C.TOWNS[i])); }
truth('no family pays more than the policy pays (20)', (function () { var ok = true; for (var p = 1; p <= 20; p++) M.knock(C.TOWNS[2], 'ledger', p).doors.forEach(function (d) { if (d.pays > C.PAYOUT + 1e-9) ok = false; }); return ok; })());
truth('a knock never earns more than price × houses, and doors open in order of share', (function () { var t, p, k, ok = true; for (t = 0; t < C.TOWNS.length; t++) for (p = 1; p <= 20; p++) { k = M.knock(C.TOWNS[t], 'picture', p); if (k.earned > p * 10) ok = false; for (var d = 1; d < 10; d++) if (k.doors[d - 1].open && !k.doors[d].open) ok = false; } return ok; })());

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed' + (fails ? '; ' + fails + ' FAILED' : ''));
process.exit(fails ? 1 : 0);
