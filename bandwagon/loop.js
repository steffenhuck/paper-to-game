// Play the tour in numbers (build.md, section 3) and headlessly, as a stranger would read it.
// `node loop.js` prints the heuristics table and one narrated session.
var M = require('./mechanism.js');
var G = M.CONFIG.game;

function exact(showIndex, notch) { // the smallest sure band at this notch, or a fallback
  var p = M.priceAt(M.townOf(G.shows[showIndex]), M.notchByKey(G.shows[showIndex].fixedNotch || notch));
  return p.band === null ? 6 : p.band;
}
var strategies = {
  'never touch the dial (Hushed, exact band)': function (i) { return ['hushed', exact(i, 'hushed')]; },
  'a little louder (Soft, exact band)': function (i) { return ['soft', exact(i, 'soft')]; },
  'Lively, exact band': function (i) { return ['lively', exact(i, 'lively')]; },
  'Loud, exact band (or 8 where none works)': function (i) { return ['loud', exact(i, 'loud')]; },
  'copy what won the last show': function (i, prev) {
    if (i === 1) return ['loud', 0];
    var p = prev[i - 1];
    if (p && p.fell) return [p.notch, p.band + 1];
    return ['hushed', exact(i, 'hushed')];
  },
  'Deafening, no band (let the hearts decide)': function () { return ['deafening', 0]; },
  'big band, Hushed (15 every time)': function () { return ['hushed', 15]; },
  'best play (read each town)': function (i) { var b = M.cheapest(M.townOf(G.shows[i]), G.shows[i].fixedNotch ? [G.shows[i].fixedNotch] : null); return [b.notch, b.band]; }
};

function runStrategy(f, seeds) {
  var taken = 0, used = 0, jailed = 0, keys = {}, standoffs = 0;
  for (var s = 0; s < seeds; s++) {
    var tour = M.newTour(100 + s);
    for (var i = 0; i < G.shows.length; i++) {
      var mv = f(i, tour.shows);
      var r = M.playShow(tour, i, mv[0], mv[1]);
      if (r.fell) taken++;
      used += r.band; jailed += r.jailed;
      if (r.kind === 'standoff') standoffs++;
    }
    var k = M.tourSummary(tour).key; keys[k] = (keys[k] || 0) + 1;
  }
  return { taken: taken / seeds, used: used / seeds, jailed: jailed / seeds, standoffs: standoffs / seeds, keys: keys };
}

console.log('Heuristics, 400 tours each (palaces of 4 taken; musicians sent; musicians jailed; standoffs; verdict)');
console.log('least possible: 3 + 0 + 8 + 0 = 11 musicians for all four palaces, for sure\n');
Object.keys(strategies).forEach(function (name) {
  var r = runStrategy(strategies[name], 400);
  console.log(name.padEnd(46), 'palaces', r.taken.toFixed(2), ' sent', r.used.toFixed(1), ' jailed', r.jailed.toFixed(1), ' standoffs', r.standoffs.toFixed(2), ' ', JSON.stringify(r.keys));
});

// random players
(function () {
  var r = M.rng(9), n = 2000, taken = 0, used = 0, ironWon = 0, ironLoud = 0, ironLoudWon = 0;
  for (var s = 0; s < n; s++) {
    var tour = M.newTour(5000 + s);
    for (var i = 0; i < 4; i++) {
      var notch = G.notches[Math.floor(r() * 5)].key, band = Math.floor(r() * 16);
      var res = M.playShow(tour, i, notch, band);
      if (res.fell) taken++;
      used += res.band;
      if (i === 2) { if (res.fell) ironWon++; if (notch === 'loud' || notch === 'lively') { ironLoud++; if (res.fell) ironLoudWon++; } }
    }
  }
  console.log('\nrandom dial, random band (2000 tours): palaces', (taken / n).toFixed(2), ' sent', (used / n).toFixed(1),
    ' Ironside taken', (ironWon / n).toFixed(2), ' Ironside at Lively/Loud taken', (ironLoudWon / Math.max(1, ironLoud)).toFixed(2));
})();

// One narrated session, as the screens will tell it
console.log('\n--- a narrated session ---');
var tour = M.newTour(1848);
[['soft', 3], ['loud', 0], ['loud', 10], ['lively', 0]].forEach(function (mv, i) {
  var r = M.playShow(tour, i, mv[0], mv[1]);
  var show = G.shows[i], town = M.townOf(show);
  console.log('\nShow ' + (i + 1) + ' of 4: ' + show.label + '. Courts: failed marchers ' + M.months(town.rhoD) + ' months; defenders of a fallen palace ' + M.months(town.rhoA) + '.');
  console.log('  even point at ' + (15 * M.evenShare(town)).toFixed(2) + '; loudness ' + r.notch + '; milestones ' + r.spots.join(','));
  r.journey.days.forEach(function (d) { console.log('  day ' + d.day + ': wagon at ' + d.at + ', ' + d.next + ' climb on / stay on'); });
  console.log('  => ' + r.kind + (r.wheel ? ' (wheel slot ' + r.wheel.slot + ' of ' + r.wheel.slots + ', ' + r.wheel.orange + ' orange)' : '') + (r.fell ? ': PALACE DOWN' : ': palace stands') + (r.jailed ? '; ' + r.jailed + ' musicians jailed' : ''));
  console.log('  against hearts: ' + r.against.violetsOn.length + ' violets on, ' + r.against.orangesOff.length + ' oranges off');
  console.log('  yardstick: band ' + r.band + '; smallest sure band here ' + r.bestAny.band + ' at ' + r.bestAny.notch);
  console.log('  board: ' + r.board.map(function (p) { return p.notch + '=' + (p.band !== null ? p.band : p.kind); }).join(' '));
});
console.log('\nverdict key: ' + JSON.stringify(M.tourSummary(tour)));
