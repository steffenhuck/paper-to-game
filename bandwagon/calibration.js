// Calibration check for The Louder the Band. Runs the mechanism exactly as the game embeds it and
// checks it against the paper's equations, closed forms and results. `node calibration.js`; exit 1 on failure.
var M = require('./mechanism.js');
var C = M.CONFIG, G = C.game, T = G.towns;
var fails = 0, n = 0;
function check(name, ok, detail) {
  n++;
  if (!ok) fails++;
  console.log((ok ? 'ok   ' : 'FAIL ') + name + (detail ? '  [' + detail + ']' : ''));
}
function near(a, b, tol) { return Math.abs(a - b) <= tol; }
var PANEL = [0.2, 0.41, 0.8, 1.62]; // the sanction values on the panels of Fig. 2

// ---- 1. The individual rule: eq. (1) and the milestone agree exactly ----
(function () {
  var r = M.rng(7), bad = 0, tried = 0;
  for (var t = 0; t < 4000; t++) {
    var town = { rhoD: PANEL[Math.floor(r() * 4)], rhoA: PANEL[Math.floor(r() * 4)] };
    var sigma = [0, 0.25, 0.4, 0.6, 1, r()][Math.floor(r() * 6)];
    var N = [12, 15, 18, 24][Math.floor(r() * 4)];
    var sp = M.spots(town, sigma, N), v = M.values(N);
    for (var x = 0; x <= N; x++) for (var i = 0; i < N; i++) {
      tried++;
      if ((sp[i] <= x) !== M.attacks(v[i], x / N, sigma, town)) bad++;
    }
  }
  check('eq. (1) and each person\'s milestone give the same choice at every crowd size', bad === 0, tried + ' cases, ' + bad + ' disagree');
})();

// ---- 2. Values: quantiles of U[-1, 0.5]; m1 = 1/3 ----
(function () {
  var v = M.values(15);
  check('fifteen values at the quantiles of U[-1, 0.5] (Sec. 2.5)', near(v[0], -0.95, 1e-12) && near(v[14], 0.45, 1e-12));
  check('five of fifteen want the palace gone: m1 = 1 - F(0) = 1/3 (Sec. 2.5)', v.filter(function (e) { return e > 0; }).length === 5 && near(M.opponentShare(), 1 / 3, 1e-12));
})();

// ---- 3. The crowd's response is the paper's mu(m) = 1/3 - (2/(3 sigmaTilde))(rhoD + rhoA)(m0 - m), clipped ----
(function () {
  var worst = 0;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    [0.1, 0.25, 0.4, 0.6, 0.8].forEach(function (s) {
      var town = { rhoD: d, rhoA: a }, N = 300, sp = M.spots(town, s, N), m0 = M.evenShare(town), st = M.sigmaTilde(s);
      for (var x = 0; x <= N; x++) {
        var mu = Math.max(0, Math.min(1, 1 / 3 - (2 / (3 * st)) * (d + a) * (m0 - x / N)));
        worst = Math.max(worst, Math.abs(M.ridersAt(sp, x) / N - mu));
      }
    });
  }); });
  check('the discrete crowd response matches Sec. 2.5\'s mu(m) to within one person in 300', worst <= 1 / 300 + 1e-9, 'worst gap ' + worst.toFixed(4));
})();

// ---- 4. Existence of the extreme equilibria (Sec. 2.5, Prop. 1(i)) ----
(function () {
  var agree = 0, all = 0, N = 300;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    for (var s = 0.02; s < 0.98; s += 0.02) {
      var town = { rhoD: d, rhoA: a }, sp = M.spots(town, s, N), reg = M.paperRegime(town, s), st = M.sigmaTilde(s);
      if (Math.abs(st - 2 * d) < 0.02 || Math.abs(st - a) < 0.02) continue; // skip the knife edges
      all++;
      var none = M.ridersAt(sp, 0) === 0, allAtt = M.ridersAt(sp, N) === N;
      if (none === reg.none && allAtt === reg.all) agree++;
    }
  }); });
  check('"none attack" iff sigmaTilde <= 2 rhoD and "all attack" iff sigmaTilde <= rhoA, on all 16 panels of Fig. 2', agree === all, agree + ' of ' + all);
})();

// ---- 5. The interior equilibrium formula of Sec. 2.5 is a fixed point of mu ----
(function () {
  var worst = 0, k = 0;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    for (var s = 0.05; s < 0.96; s += 0.05) {
      var town = { rhoD: d, rhoA: a }, m = M.paperInterior(town, s);
      if (m === null) continue;
      k++;
      var st = M.sigmaTilde(s), mu = 1 / 3 - (2 / (3 * st)) * (d + a) * (M.evenShare(town) - m);
      worst = Math.max(worst, Math.abs(mu - m));
    }
  }); });
  check('m* = (0.5 sT - rhoD)/((0.5 sT - rhoD) + (sT - rhoA)) solves mu(m) = m', worst < 1e-12, k + ' interior equilibria');
})();

// ---- 6. Lemma 1: the two ends of the dial ----
(function () {
  var ok0 = true, ok1 = true;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    var town = { rhoD: d, rhoA: a }, sp0 = M.spots(town, 0), even = Math.ceil(15 * M.evenShare(town) - 1e-9);
    if (!sp0.every(function (s) { return s === even; })) ok0 = false;
    for (var b = 0; b <= 15; b++) {
      var j = M.journey(sp0, b);
      if ((b >= even) !== (j.kind === 'fall')) ok0 = false;
      if (j.kind === 'standoff') ok0 = false;
      if (M.journey(M.spots(town, 1), b).end !== 5) ok1 = false;
    }
  }); });
  check('Hushed (sigma = 0): everyone stands at the even point; a band that reaches it carries the town, any smaller one fails (Lemma 1(i))', ok0);
  check('Deafening (sigma = 1): every band ends with exactly the five oranges on the wagon, m1 = 1/3 (Lemma 1(ii))', ok1);
})();

// ---- 7. Corollary 1: the smallest band moves with salience, one way under weak safeguards, the other under strong ----
function threatShare(town, s) { // the paper's threat point of "none attack" (unstable interior), as a share
  var reg = M.paperRegime(town, s);
  if (!reg.none || !reg.all) return null;
  return M.paperInterior(town, s);
}
(function () {
  var N = 60, okW = true, okS = true, cnt = 0;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    var town = { rhoD: d, rhoA: a }, weak = M.evenShare(town) < 1 / 3, strong = M.evenShare(town) > 1 / 3;
    var last = null;
    for (var s = 0; s <= 0.9; s += 0.03) {
      if (threatShare(town, s) === null) break;
      var k = M.smallestBand(M.spots(town, s, N));
      if (k === null) break;
      if (last !== null) {
        cnt++;
        if (weak && k > last + 1) okW = false;   // allow one person of finite-crowd noise
        if (strong && k < last - 1) okS = false;
      }
      last = k;
    }
  }); });
  check('weak safeguards (m0 < m1): the smallest band never grows as the band gets louder (Corollary 1)', okW, cnt + ' steps over the panels');
  check('strong safeguards (m0 > m1): the smallest band never shrinks as the band gets louder (Corollary 1)', okS);
})();

// ---- 8. The smallest band sits just past the paper's threat point ----
(function () {
  var worst = 0, k = 0, edge = 0;
  PANEL.forEach(function (d) { PANEL.forEach(function (a) {
    [0, 0.1, 0.25, 0.4].forEach(function (s) {
      var town = { rhoD: d, rhoA: a }, th = threatShare(town, s);
      if (th === null) return;
      if (Math.abs(M.evenShare(town) - 1 / 3) < 0.05) { edge++; return; } // near m0 = m1 (Assumption 1's knife edge) a crowd of 15 is too coarse
      var b = M.smallestBand(M.spots(town, s, 15));
      if (b === null) return;
      k++;
      worst = Math.max(worst, b - 15 * th);
      if (b < 15 * th - 1e-9) worst = Infinity;
    });
  }); });
  check('the smallest band lies between the paper\'s threat point and two people past it (N = 15, panels with m0 at least 0.05 from m1)', worst <= 2, k + ' cases, largest gap ' + worst.toFixed(2) + '; ' + edge + ' cases near m0 = m1 left out');
  var game = 0;
  ['easy', 'iron', 'amnesty'].forEach(function (key) { [0, 0.25, 0.4].forEach(function (s) {
    var th = threatShare(T[key], s), b = M.smallestBand(M.spots(T[key], s, 15));
    if (th !== null && b !== null) game = Math.max(game, b - 15 * th);
  }); });
  check('in the game\'s three towns the smallest band is within one and a half people of the threat point', game <= 1.5, 'largest gap ' + game.toFixed(2));
})();

// ---- 9. Prop. 2: harsher punishment of failed marchers (rhoD up) never makes a smaller band enough ----
(function () {
  var ok = true, k = 0;
  PANEL.forEach(function (a) {
    [0, 0.25, 0.4].forEach(function (s) {
      var last = null;
      [0.2, 0.41, 0.8, 1.62].forEach(function (d) {
        var b = M.smallestBand(M.spots({ rhoD: d, rhoA: a }, s, 60));
        if (b === null || threatShare({ rhoD: d, rhoA: a }, s) === null) { last = null; return; }
        if (last !== null) { k++; if (b < last) ok = false; }
        last = b;
      });
    });
  });
  check('with "none attack" stable, raising rhoD never lowers the smallest band (Prop. 2: the threat point rises)', ok, k + ' steps');
})();

// ---- 10. High salience: a unique interior equilibrium, near m1 (Prop. 1, Fig. 2) ----
(function () {
  var ok = true;
  ['easy', 'iron', 'amnesty'].forEach(function (key) {
    var town = T[key], sp = M.spots(town, 0.95, 15);
    for (var b = 0; b <= 15; b++) { var j = M.journey(sp, b); if (j.kind !== 'standoff' || Math.abs(j.end - 5) > 1) ok = false; }
  });
  check('near Deafening every band ends in a standoff near the oranges\' share (unique interior equilibrium near m1)', ok);
})();

// ---- 11. The game's three towns are the paper's cases ----
check('Easygoing has weak safeguards: rhoA > 2 rhoD, m0 < m1 (Sec. 2.5)', T.easy.rhoA > 2 * T.easy.rhoD && M.evenShare(T.easy) < 1 / 3);
check('Ironside has strong safeguards: rhoA < 2 rhoD, m0 > m1', T.iron.rhoA < 2 * T.iron.rhoD && M.evenShare(T.iron) > 1 / 3);
check('the amnesty lowers only rhoD, and turns Ironside weak', T.amnesty.rhoA === T.iron.rhoA && T.amnesty.rhoD < T.iron.rhoD && M.evenShare(T.amnesty) < 1 / 3);

// ---- 12. The boards the game shows (regression: what the memo and the screens say) ----
function boardString(town) { return M.board(town).map(function (p) { return p.kind === 'band' ? String(p.band) : p.kind + (p.at ? p.at : ''); }).join(' '); }
check('Easygoing board: 4 3 2 itself split5', boardString(T.easy) === '4 3 2 itself split5', boardString(T.easy));
check('Ironside board: 8 9 13 never split5', boardString(T.iron) === '8 9 13 never split5', boardString(T.iron));
check('Ironside after the amnesty: 3 2 itself split6 split5', boardString(T.amnesty) === '3 2 itself split6 split5', boardString(T.amnesty));
check('each board agrees with the paper\'s regime at every notch', ['easy', 'iron', 'amnesty'].every(function (k) {
  var town = T[k];
  return M.board(town).every(function (p, i) {
    var reg = M.paperRegime(town, G.notches[i].sigma);
    if (p.kind === 'itself') return reg.all && !reg.none;
    if (p.kind === 'never') return reg.none && !reg.all;
    if (p.kind === 'split') return !reg.none && !reg.all || G.notches[i].sigma === 1;
    return reg.none && reg.all;
  });
}));

// ---- 13. Robustness: the reversal does not depend on our crowd size or our notches ----
(function () {
  var ok = true, rows = [];
  [12, 15, 18, 24, 30, 60].forEach(function (N) {
    [[0, 0.2, 0.35], [0, 0.3, 0.42], [0.05, 0.25, 0.4]].forEach(function (S) {
      var e = S.map(function (s) { return M.smallestBand(M.spots(T.easy, s, N)); });
      var i = S.map(function (s) { return M.smallestBand(M.spots(T.iron, s, N)); });
      var easyDown = e[2] !== null && e[2] <= e[0] && (e[2] < e[0]);
      var ironUp = i[2] === null || (i[0] !== null && i[2] > i[0]);
      if (!easyDown || !ironUp) ok = false;
      rows.push(N + ':' + e.join('/') + '|' + i.join('/'));
    });
  });
  check('louder needs fewer in Easygoing and more in Ironside for every crowd size 12-60 and three notch sets (at 9 people Easygoing\'s steps vanish)', ok, rows.slice(0, 4).join('  '));
})();
(function () { // a different distribution of values: Corollary 1 holds for any F
  var ok = true;
  function skewValues(N) { var out = []; for (var i = 0; i < N; i++) { var u = (i + 0.5) / N; out.push(-1 + 1.5 * Math.pow(u, 0.7)); } return out; }
  function skewSpots(town, s, N) { var st = M.sigmaTilde(s), m0 = M.evenShare(town); return skewValues(N).map(function (e) { return Math.max(0, Math.min(N + 1, Math.ceil(N * (m0 - e * st / (town.rhoD + town.rhoA)) - 1e-9))); }); }
  var N = 60, m1 = skewValues(N).filter(function (e) { return e > 0; }).length / N;
  [['easy', -1], ['iron', 1]].forEach(function (pair) {
    var town = T[pair[0]], weak = M.evenShare(town) < m1;
    var a = M.smallestBand(skewSpots(town, 0.05, N)), b = M.smallestBand(skewSpots(town, 0.25, N));
    if (weak && !(b !== null && a !== null && b <= a)) ok = false;
    if (!weak && !(b === null || b >= a)) ok = false;
  });
  check('with a skewed distribution of values (more opponents, m1 = ' + m1.toFixed(2) + ') the direction still follows m0 against m1', ok);
})();

// ---- 14. The tour: the rules the screens report ----
(function () {
  var tour = M.newTour(5);
  var r1 = M.playShow(tour, 0, 'loud', 3);
  check('show 1 is played Soft whatever the dial says', r1.notch === 'soft' && r1.fell && r1.best.band === 3 && r1.best.notch === 'soft');
  check('show 1, Soft, band 3: ten violets ride against their hearts', r1.against.violetsOn.length === 10 && r1.against.orangesOff.length === 0);
  var r2 = M.playShow(tour, 1, 'loud', 0);
  check('show 2, Loud, no band: the town carries the wagon by itself', r2.fell && r2.journey.days.length > 2 && r2.bestAny.band === 0 && r2.bestAny.notch === 'loud');
  var r3 = M.playShow(tour, 2, 'loud', 15);
  check('show 3, Ironside at Loud: even fifteen musicians fail, and are jailed', !r3.fell && r3.kind === 'breakup' && r3.jailed === 15);
  check('Ironside\'s smallest sure band is 8, at Hushed', r3.bestAny.band === 8 && r3.bestAny.notch === 'hushed');
  var r4 = M.playShow(tour, 3, 'lively', 0);
  check('show 4, the amnesty, Lively, no band: the town carries the wagon by itself', r4.fell && r4.bestAny.band === 0 && r4.bestAny.notch === 'lively');
  check('the verdict reads "Ironside at Loud failed"', M.tourSummary(tour).key === 'ironLoudFailed');
  var J = M.journey(M.spots(T.easy, 0.25), 3);
  check('every day the wagon rolls to the number on it', J.days.every(function (d, i) { return i === 0 || d.at === J.days[i - 1].next; }));
  check('a journey ends where the number on the wagon equals its milestone', J.days[J.days.length - 1].next === J.days[J.days.length - 1].at);
})();

// ---- 15. The wheel: the palace falls with a chance equal to the share on the wagon (p(m) = m) ----
(function () {
  var falls = 0, runs = 6000;
  for (var s = 0; s < runs; s++) { var t = M.newTour(1000 + s); if (M.playShow(t, 2, 'deafening', 0).fell) falls++; }
  check('at Deafening the palace falls about 5 times in 15 (6000 seeds)', near(falls / runs, 1 / 3, 0.02), (falls / runs).toFixed(3));
  var a = M.newTour(42), b = M.newTour(42);
  check('a seed replays the same wheel', M.playShow(a, 2, 'deafening', 0).wheel.slot === M.playShow(b, 2, 'deafening', 0).wheel.slot);
})();

// ---- 16. Months on screen ----
check('sentences: Easygoing 2 and 8 months, Ironside 4 and 4, the amnesty 1 and 4',
  M.months(T.easy.rhoD) === 2 && M.months(T.easy.rhoA) === 8 && M.months(T.iron.rhoD) === 4 && M.months(T.iron.rhoA) === 4 && M.months(T.amnesty.rhoD) === 1 && M.months(T.amnesty.rhoA) === 4);

console.log('\n' + (n - fails) + ' of ' + n + ' checks passed');
process.exit(fails ? 1 : 0);
