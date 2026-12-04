// Seed on Credit — the words of the screens, as pure functions of the game's records.
// Used by loop.js (headless) and inlined into the HTML by build.py. No rule lives here: every number
// these functions print comes from mechanism.js records.

var SCREENS = (function () {
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function signed(n) { return (n < 0 ? '−' : '+') + Math.abs(n); }
  function perHead(x) { return x === null ? '—' : (Math.round(x * 10) / 10).toString().replace('.', '.'); }

  function courtLine(regime) {
    var d = CONFIG.regimes[regime].days;
    if (regime === 'full') return 'The court sits ' + d + ' days in 10. A runner who is caught has to pay. With the court sitting that often, running off does not pay, so every farm pays.';
    if (regime === 'half') return 'The court sits ' + d + ' days in 10. Runners run off; each is caught or not by a draw, ' + d + ' chances in 10.';
    return 'The court sits ' + d + ' day in 10. Runners run off; each is caught or not by a draw, ' + d + ' chance in 10.';
  }
  function cutLine(regime) {
    if (regime === 'half') return 'The court is cut: from 9 days in 10 to 5.';
    if (regime === 'shut') return 'The court is cut again: from 5 days in 10 to 1.';
    return '';
  }
  function moneyRule() { return 'A farm that pays: +10 coins to you, and it keeps 10. A runner that is caught: +10 to you, he keeps 7. A runner that gets away: −3 to you, he keeps 20.'; }
  function townLine(keepers) {
    var r = CONFIG.farms - keepers;
    if (r === 0) return 'In town: ' + keepers + ' keepers, no runners. Keepers always pay you.';
    if (keepers === 0) return 'In town: no keepers, ' + r + ' runners. Runners run off with the money whenever that is worth their while.';
    return 'In town: ' + plural(keepers, 'keeper', 'keepers') + ', ' + plural(r, 'runner', 'runners') + '. Keepers always pay you; runners run off with the money when that is worth their while. You know how many of each, not which. Over winter, farms copy the kind that earned more per head; a farm turned away earned nothing.';
  }
  function springTop(season) { return 'Spring ' + (season + 1) + ' of ' + CONFIG.schedule.length; }
  function springDo() { return 'Slide the bar, then give out seed.'; }
  function previewLine(count) { return count === CONFIG.farms ? 'Every farm gets seed.' : count === 0 ? 'No farm gets seed: all ' + CONFIG.farms + ' are turned away.' : count + ' of ' + CONFIG.farms + ' farms get seed: the ones to the right of the bar. The other ' + (CONFIG.farms - count) + ' are turned away.'; }
  function barLine() { return 'Each seed is a farm on a stem; its spot is its name this year, what the neighbours say of it, which is not always right.'; }

  function tally(rec) {
    var paid = 0, caught = 0, ran = 0, out = 0;
    rec.results.forEach(function (r) { if (!r.lent) out++; else if (r.outcome === 'paid') paid++; else if (r.outcome === 'caught') caught++; else ran++; });
    return { paid: paid, caught: caught, ran: ran, out: out };
  }
  function harvestTop(rec) {
    var t = tally(rec);
    var parts = [];
    if (t.paid) parts.push(plural(t.paid, 'farm paid', 'farms paid'));
    if (t.caught) parts.push(t.caught + ' ran and ' + (t.caught === 1 ? 'was' : 'were') + ' caught');
    if (t.ran) parts.push(t.ran + ' ran and got away');
    if (!parts.length) parts.push('no seed went out');
    return 'Harvest ' + (rec.season + 1) + ': ' + parts.join(', ') + '. ' + signed(rec.income) + ' coins.';
  }
  function harvestSum(rec) {
    var t = tally(rec), parts = [];
    if (t.paid) parts.push(t.paid + ' paid × 10 = +' + t.paid * 10);
    if (t.caught) parts.push(t.caught + ' caught × 10 = +' + t.caught * 10);
    if (t.ran) parts.push(t.ran + ' got away × −3 = −' + t.ran * 3);
    if (t.out) parts.push(t.out + ' turned away = 0');
    return parts.join(' · ') + ' → ' + signed(rec.income) + '. Purse: ' + rec.purse + '.';
  }
  function harvestGreen(rec) {
    return 'Green seeds paid. Red seeds ran off. A red seed with a black COURT tag ran off and was caught. Hollow seeds were turned away.';
  }

  function winterRule() { return 'Over winter one farm copies the kind that earned more per head this year. If that kind earned at least twice as much per head, two farms copy it.'; }
  function winterTop(rec) {
    var w = rec.winter;
    if (!w.winner || !w.switches) return 'Winter ' + (rec.season + 1) + ': nobody switches.';
    var from = w.winner === 'K' ? 'runner' : 'keeper', to = w.winner === 'K' ? 'keeper' : 'runner';
    return 'Winter ' + (rec.season + 1) + ': ' + (w.switches === 1 ? 'one ' + from + ' farm turns ' + to : w.switches + ' ' + from + ' farms turn ' + to) + '.';
  }
  function winterSum(rec) {
    var w = rec.winter, s = [];
    s.push('Keepers: ' + plural(w.nK, 'farm', 'farms') + (w.nK ? ', ' + perHead(w.avgK) + ' coins a head' : ''));
    s.push('Runners: ' + plural(w.nR, 'farm', 'farms') + (w.nR ? ', ' + perHead(w.avgR) + ' coins a head' : ''));
    var why;
    if (w.avgK === null || w.avgR === null) why = 'Only one kind is left, so there is nobody to copy.';
    else if (!w.winner) why = 'A tie: nobody copies anybody.';
    else why = (w.winner === 'K' ? 'Keepers' : 'Runners') + ' earned more per head, so ' + (w.switches === 1 ? 'one farm copies them' : w.switches + ' farms copy them') + '.';
    return s.join('. ') + '. ' + why;
  }
  function winterWhy(rec) {
    var w = rec.winter;
    if (w.avgK === null || w.avgR === null) return 'Only one kind is left, so there is nobody to copy.';
    if (!w.winner) return 'A tie: nobody copies anybody.';
    if (w.switches >= 2) return (w.winner === 'K' ? 'Keepers' : 'Runners') + ' earned at least twice as much per head, so two farms copy them.';
    return (w.winner === 'K' ? 'Keepers' : 'Runners') + ' earned more per head, so one farm copies them.';
  }
  function winterBreakdown(rec, type) {
    var n = { paid: 0, caught: 0, ran: 0, none: 0 }, c = 0;
    rec.results.forEach(function (r) { if (r.type !== type) return; c++; n[r.lent ? r.outcome : 'none']++; });
    if (!c) return '';
    var parts = [], total = 0;
    if (n.paid) { parts.push(n.paid + ' paid × 10'); total += n.paid * 10; }
    if (n.ran) { parts.push(n.ran + ' got away × 20'); total += n.ran * 20; }
    if (n.caught) { parts.push(n.caught + ' caught × 7'); total += n.caught * 7; }
    if (n.none) { parts.push(n.none + ' turned away × 0'); }
    return parts.join(' + ') + ' = ' + total + ', over ' + c + ' farms';
  }
  function winterHeads() { return 'A head is one farm, lent to or not. A farm that paid kept 10. A runner that got away kept 20: the seed money and the harvest. A runner that was caught kept 7: he paid and bore the court\'s costs. A farm turned away kept nothing.'; }
  function townAfter(rec) { return 'In town now: ' + plural(rec.keepersAfter, 'keeper', 'keepers') + ', ' + plural(CONFIG.farms - rec.keepersAfter, 'runner', 'runners') + '.'; }

  // ---------- the verdict
  function fraction(x, y) {
    if (y <= 0) return '';
    var r = x / y;
    if (r >= 1.02) return 'more than that';
    if (r >= 0.97) return 'as much as that';
    if (r >= 0.85) return 'nine coins in ten of that';
    if (r >= 0.75) return 'four coins in five of that';
    if (r >= 0.6) return 'two coins in three of that';
    if (r >= 0.45) return 'half of that';
    if (r >= 0.3) return 'a third of that';
    if (r > 0) return 'a small part of that';
    return 'nothing';
  }
  function phase(g, regime) { return g.history.filter(function (r) { return r.regime === regime; }); }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }

  function verdict(g, yard) {
    var end = countKeepers(g.town);
    var half = phase(g, 'half'), shut = phase(g, 'shut');
    var halfLent = mean(half.map(function (r) { return r.lent; }));
    var shutLent = mean(shut.map(function (r) { return r.lent; }));
    var keepersBeforeHalf = half.length ? half[0].keepersBefore : CONFIG.keepersAtStart;
    var keepersAfterHalf = half.length ? half[half.length - 1].keepersAfter : keepersBeforeHalf;
    var keepersAfterShut = shut.length ? shut[shut.length - 1].keepersAfter : keepersAfterHalf;
    var out = {};
    out.headline = 'Purse: ' + g.purse + ' coins.';
    out.yard = 'The best way of lending we found, one fixed bar for each court, takes about ' + Math.round(yard.mean / 10) * 10 + ' over nine seasons. You took ' + fraction(g.purse, yard.mean) + '.';
    out.fate = end === CONFIG.farms ? 'Your town ends with every farm a keeper.' : end === 0 ? 'Your town ends with every farm a runner.' : 'Your town ends with ' + plural(end, 'keeper', 'keepers') + ' of ' + CONFIG.farms + '.';
    var story = [];
    // the half court
    if (halfLent >= CONFIG.farms - 1.5) {
      story.push('When the court was cut to half, you kept lending to nearly everyone. Each loan still paid more often than not, so you had no reason to look at names. Runners kept 20 when they got away and the keepers kept 10, so the runners did better, and the town copied them: ' +
        (keepersBeforeHalf - keepersAfterHalf > 0 ? plural(keepersBeforeHalf - keepersAfterHalf, 'keeper farm', 'keeper farms') + ' turned runner.' : 'though this time, by the luck of the court, the keepers held.'));
    } else if (halfLent >= 7) {
      story.push('When the court was cut to half, you lent to most of the town and turned a few away. ' + (keepersAfterHalf > keepersBeforeHalf ? 'The keepers earned more per head and won ' + plural(keepersAfterHalf - keepersBeforeHalf, 'farm', 'farms') + '.' : keepersAfterHalf < keepersBeforeHalf ? 'The runners still did better per head, and the town lost ' + plural(keepersBeforeHalf - keepersAfterHalf, 'keeper', 'keepers') + '.' : 'The town held.'));
    } else {
      story.push('When the court was cut to half, you raised the bar and lent to fewer. That cost you coins at once, and it turned the town: a runner with no seed keeps nothing, so the keepers earned more per head and the town copied them. ' + (keepersAfterHalf > keepersBeforeHalf ? plural(keepersAfterHalf - keepersBeforeHalf, 'runner farm', 'runner farms') + ' turned keeper.' : 'This time the town held where it was.'));
    }
    // the shut court
    if (shut.length) {
      var gained = keepersAfterShut - keepersAfterHalf;
      if (keepersAfterHalf >= 8) {
        story.push('By the time the court was all but shut, your town was already mostly keepers, so there was little to turn away and the purse grew fast. ' + (gained > 0 ? (gained === 1 ? 'The last runner farm turned keeper too' : 'The last ' + gained + ' runner farms turned keeper too') + ', with no court to make them.' : keepersAfterHalf === CONFIG.farms ? 'Every farm paid, with no court to make them.' : 'The last runners held on.'));
      } else if (shutLent <= 2.5 && keepersAfterHalf >= 5) {
        story.push('With the court all but shut, you turned nearly everyone away. Keepers without seed earn nothing, so honesty paid less than it could, and your purse starved with it. ' + (gained > 0 ? 'The town still gained ' + plural(gained, 'keeper', 'keepers') + '.' : 'The town hardly moved.'));
      } else if (shutLent >= CONFIG.farms - 1.5) {
        story.push('With the court all but shut, you went on lending to nearly everyone. A runner who gets away costs you 3 and keeps 20, and almost all of them got away. ' + (gained < 0 ? 'The town lost ' + plural(-gained, 'more keeper', 'more keepers') + '.' : 'The town did not recover.'));
      } else {
        story.push('With the court all but shut, you had to look at every name before you lent. Runners were turned away and kept nothing; keepers got seed and kept 10. So honesty paid, and the town copied it: ' + (gained > 0 ? plural(gained, 'runner farm', 'runner farms') + ' turned keeper, with no court to make them.' : 'though this time the town did not gain.'));
      }
    }
    out.story = story;
    out.lesson = 'That is the paper\'s point. Of the three courts you lent under (9 days, 5 days, 1 day), the one that sits half its days is the worst: it makes lending to anyone pay, so nobody looks at names, so honesty does not pay, so it dies out. A court that hardly sits forces everyone to look at names, so honesty pays, so it spreads. More order with less law.';
    out.paper = 'In the paper\'s laboratory, with these same payoffs, people played nine rounds, and from round four the court sat one day in ten. Under that weak court the share of people who paid rose from about four in ten to nearly eight in ten by round nine. Of 69 people playing the farms\' part, 33 switched from running off to paying, and none switched back.';
    return out;
  }

  return {
    courtLine: courtLine, cutLine: cutLine, moneyRule: moneyRule, townLine: townLine, springTop: springTop, springDo: springDo,
    previewLine: previewLine, barLine: barLine, harvestTop: harvestTop, harvestSum: harvestSum, harvestGreen: harvestGreen,
    winterRule: winterRule, winterTop: winterTop, winterSum: winterSum, winterWhy: winterWhy, winterBreakdown: winterBreakdown, winterHeads: winterHeads, townAfter: townAfter, verdict: verdict, tally: tally,
  };
})();

if (typeof module !== 'undefined') module.exports = SCREENS;
