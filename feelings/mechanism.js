// Knock, Knock, Loewenstein — the mechanism. The single source of truth: every rule that moves a number on screen lives here.
// Runs unchanged in Node (require) and in the browser (inlined by build.py). No DOM, no randomness.
// Built from Loewenstein, Weber, Hsee & Welch (2001), Risk as Feelings, Psychological Bulletin 127(2):267–286.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.MECH = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CONFIG = {
    // ---- The head: the cognitive evaluation (Figure 3; "probabilities and outcome values, weighed") ----
    COVER: 20,             // Rottenstreich & Hsee (1999), as cited p. 20 of the PDF: the loss at stake was $20; the policy pays the cost of the damage up to 20 crowns
    RISK_A: 0.14,          // reconstruction: the head is risk-averse with a constant-absolute-risk-aversion purse, u(x) = −exp(−a·x), a per crown; a chosen so that a 1-in-100 chance of a 20-crown loss is worth about 1 crown to insure (R&H: $1); the paper gives no curve
                           // the head's price = fair price (odds × what the policy pays) + safety money (what the curve adds); on screen the two are shown as a sum
    // ---- The gut: the feeling (Figure 3; "largely insensitive to changes in probability") ----
    GUT_BASE: 0.7,         // R&H: a 1-in-100 shock worth $7 to avoid; the gut's number = dread × (GUT_BASE + GUT_SLOPE × p); 10 × 0.7 = $7
    GUT_SLOPE: 0.3,        // R&H: a 99-in-100 shock worth $10; 10 × (0.7 + 0.3) = $10; the straight line between is ours
    DREAD_SHOCK: 10,       // R&H: dread of a shock in dollars at the top of the line; the game's fires, storms, floods and meteors are given this dread (our choice)
    DREAD_DULL: 2,         // our choice: a dull loss (a wet floor; R&H's $20 fine) has a little dread; small enough that the ledger condition reproduces R&H's $1 and ~$17
    DREAD_HOPE: 8,         // our choice: R&H replicated with positive outcomes (a Paris trip coupon vs a tuition coupon) but the paper gives no dollar figures; a little below a fear
    NEAR_MULT: 1.5,        // our choice: fear rises as the moment nears (Breznitz 1971, Monat 1976, Welch 1999, as cited); the paper gives no ratio
    // ---- The pitch: which voice is loud (Figure 3: behaviour from the interplay of the two; weights are ours) ----
    V_PICTURE: 1,          // our choice: under the Picture the gut alone talks (odds not stated; Hogarth & Kunreuther 1995: people do not think of odds unless given them); set below 1 to let the head whisper
    V_LEDGER: 0,           // our choice: under the Ledger the head alone talks (a typed sheet makes a pallid image: Nisbett & Ross's "Jack" descriptions); set above 0 to let the gut whisper
    // ---- The houses (ours: the paper reports means) ----
    HOUSES: 10,            // our choice: ten doors on a street
    SPREAD: 0.4,           // our choice: house i pays (1 − SPREAD) + 2·SPREAD·(i + ½)/HOUSES of the talking voice's price: 0.64 to 1.36; never more than the policy pays
    // ---- The tag ----
    PRICE_MIN: 1, PRICE_MAX: 20, PRICE_START: 10,   // our choice: 1 to 20 crowns; the tag starts at 10 every town (numbers.js: at 5 a seller who never touched it took 205 of 322)
    // ---- The towns, in play order (ours; each shows one determinant the paper names) ----
    TOWNS: [
      { key: 'lightning', cost: 20, name: 'Lightning Hollow', thing: 'Lightning fire', what: 'a bolt sets the roof alight',
        p: 1 / 100, oddsText: '1 in 100 houses a year', dread: 'DREAD_SHOCK', near: false, kind: 'policy',
        lesson: 'odds against dread' },                                                 // determinant: vividness (Effects of Vividness); R&H's shock at p = .01
        // our choice: the roof costs 20 crowns, the policy pays all of it (R&H's $20 loss)
      { key: 'pipe', cost: 10, name: 'Pipe Row', thing: 'Burst pipe', what: 'a pipe bursts and the floor gets wet',
        p: 1 / 2, oddsText: '1 in 2 houses a year', dread: 'DREAD_DULL', near: false, kind: 'policy',
        lesson: 'a dull loss' },                                                        // determinant: a pallid outcome (R&H's $20 loss); the head counts the odds
        // our choice: a dull, likely loss that the head can price: a wet floor costs 10 crowns, the policy pays all of it
      { key: 'storm', cost: 30, name: 'Storm Point', thing: 'Winter storm', what: 'the winter storm tears the roof off',
        p: 19 / 20, oddsText: '19 in 20 houses a year', dread: 'DREAD_SHOCK', near: false, kind: 'policy',
        lesson: 'the top of the odds' },                                                // determinant: insensitivity to probability (R&H's shock at p = .99: only $10)
        // our choice: the roof costs 30 crowns, the policy pays 20 of it: a loss the policy does not fully cover
      { key: 'river', cost: 20, name: 'Riverbend', thing: 'Flood', what: 'the river comes in at the door',
        p: 1 / 100, oddsText: '1 in 100 houses a year', dread: 'DREAD_SHOCK', near: true, kind: 'policy',
        lesson: 'nearness' },                                                           // determinant: time interval between decision and outcome (Breznitz, Monat)
        // our choice: as Lightning Hollow, so that only the nearness differs
      { key: 'meteor', cost: 20, name: 'Fallstone', thing: 'Meteor', what: 'a stone from the sky comes through the roof',
        p: 1 / 10000, oddsText: '1 in 10,000 houses a year', dread: 'DREAD_SHOCK', near: false, kind: 'policy',
        lesson: 'the bottom of the odds' },                                             // determinant: possibility, not probability (the lottery image "about the same at 1 in 10,000,000 or 1 in 10,000")
        // our choice: as Lightning Hollow, so that only the odds differ
      { key: 'paris', name: 'Lastgate', thing: 'Paris raffle', cost: 0, what: 'a ticket that may win 20 crowns towards a trip to Paris',
        p: 1 / 1000, oddsText: '1 in 1,000 tickets wins', dread: 'DREAD_HOPE', near: false, kind: 'ticket',
        lesson: 'hope' }                                                                // determinant: the same for positive outcomes (R&H's Paris-and-Rome coupon; "buy a dream")
    ]
  };

  // What the policy pays in a town: the cost of the damage, up to COVER; the ticket's prize is COVER.
  function coverOf(town) { return town.kind === 'ticket' ? CONFIG.COVER : Math.min(town.cost, CONFIG.COVER); }
  // The fair price: the odds times what the policy pays. The first line of the head's sum.
  function fair(town) { return town.p * coverOf(town); }
  // The head's price before the cap: what a CARA purse would pay to have the policy (for a ticket: to have the ticket). Fair price plus safety money.
  function headRaw(town) {
    var a = CONFIG.RISK_A, p = town.p;
    if (town.kind === 'ticket') return -Math.log(p * Math.exp(-a * CONFIG.COVER) + 1 - p) / a;
    var cov = coverOf(town), rest = town.cost - cov;
    return Math.log((p * Math.exp(a * town.cost) + 1 - p) / (p * Math.exp(a * rest) + 1 - p)) / a;
  }
  // The head's number: fair price + safety money, never more than the policy pays.
  function head(town) { return Math.min(headRaw(town), coverOf(town)); }
  // The safety money: what the head adds to the fair price (for a ticket it is nothing or less: a cautious head pays under fair for a gamble).
  function safety(town) { return head(town) - fair(town); }
  // The gut's number: dread × (0.7 + 0.3 p), nothing at p = 0 (arousal unmoved by probability "except for trials in which the probability is stated to be zero"), × 1.5 when the thing is this week.
  function gut(p, dread, near) { if (p <= 0) return 0; return dread * (CONFIG.GUT_BASE + CONFIG.GUT_SLOPE * p) * (near ? CONFIG.NEAR_MULT : 1); }
  function dreadOf(town) { return CONFIG[town.dread]; }
  // What a town's households would pay under a pitch: the voice the pitch lets talk (a blend only if the config lets the other whisper).
  function blend(h, g, pitch) { var v = pitch === 'picture' ? CONFIG.V_PICTURE : CONFIG.V_LEDGER; return (1 - v) * h + v * g; }
  // Each house's share of the talking voice's price, in door order (house 0 pays least).
  function shares() { var out = [], i; for (i = 0; i < CONFIG.HOUSES; i++) out.push((1 - CONFIG.SPREAD) + 2 * CONFIG.SPREAD * (i + 0.5) / CONFIG.HOUSES); return out; }
  // A knock: pitch and price in, the whole reveal out.
  function knock(town, pitch, price) {
    var h = head(town), g = gut(town.p, dreadOf(town), town.near), val = blend(h, g, pitch), sh = shares(), doors = [], sold = 0, i;
    for (i = 0; i < sh.length; i++) { var pays = familyPays(town, val, sh[i]), open = pays >= price - 1e-9; doors.push({ pays: pays, open: open }); if (open) sold++; }
    return { town: town, pitch: pitch, price: price, head: h, gut: g, fair: fair(town), safety: safety(town), cover: coverOf(town), value: val, doors: doors, sold: sold, earned: sold * price };
  }
  // What one family would pay: its share of the talking voice's price, never more than the policy pays.
  function familyPays(town, val, share) { return Math.min(val * share, coverOf(town)); }
  // The best any seller could do in a town, and over all towns, on the integer tag.
  function bestIn(town) {
    var best = null, pitches = ['ledger', 'picture'], i, pr;
    for (i = 0; i < 2; i++) for (pr = CONFIG.PRICE_MIN; pr <= CONFIG.PRICE_MAX; pr++) { var r = knock(town, pitches[i], pr); if (!best || r.earned > best.earned) best = r; }
    return best;
  }
  function bestTotal() { var t = 0, i; for (i = 0; i < CONFIG.TOWNS.length; i++) t += bestIn(CONFIG.TOWNS[i]).earned; return t; }
  // The louder voice in a town (which pitch the paper's two voices favour).
  function louder(town) { return head(town) >= gut(town.p, dreadOf(town), town.near) ? 'ledger' : 'picture'; }
  // The verdict's words for one town: what the player did against what the town showed.
  function townVerdict(result) {
    var t = result.town, loud = louder(t), right = result.pitch === loud, b = bestIn(t);
    return { key: t.key, name: t.name, pitch: result.pitch, louder: loud, right: right, earned: result.earned, best: b.earned, bestPitch: b.pitch, bestPrice: b.price, sold: result.sold, price: result.price, head: result.head, gut: result.gut };
  }

  return { CONFIG: CONFIG, familyPays: familyPays, coverOf: coverOf, fair: fair, headRaw: headRaw, head: head, safety: safety, gut: gut, dreadOf: dreadOf, blend: blend, shares: shares, knock: knock, bestIn: bestIn, bestTotal: bestTotal, louder: louder, townVerdict: townVerdict };
}));
