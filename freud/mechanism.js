// Freud's Waterworks — mechanism. The single source of truth: every rule that moves anything on screen is here.
// Runs unchanged in Node (calibration.js, numbers.js) and in the browser (inlined verbatim by build.py).
// Paper: Freud (1905), Three Contributions to the Theory of Sex, Brill's translation (1920), Gutenberg #14969.
// Section references ("I", "II", "III", "Summary") are to the essays; page numbers are the Gutenberg PDF's.
// The paper has no numbers. Every quantity below is the game's, tagged "invented"; the rules it encodes are the paper's, tagged to their place.

var CONFIG = {
  DAM_BUCKETS: 1,          // invented: the dam is built from one bucket of the water it stops (II, "Reaction Formation and Sublimation", p.24: the dams are built "at the cost of the infantile sexuality itself")
  FADE_DIVISOR: 2,         // invented: a fading spring arrives at half, rounded up (Summary, "Temporal Factors", p.48–49: "Harsh masters do not rule long")
  CAPTURE_STRICT: true,    // paper: a component wider than the genital river pools into a lake and takes the river; equal does not (III, p.37 primacy of the genital zone; Summary p.47: "the strongest of the other sexual components continues its activity as a perversion"). Strict ">" chosen from the numbers table (memo §9).
  SPRINGS: {               // the four partial impulses played; the paper's anal zone is left out (memo §14)
    // name/short/water: the valley's words, all the player sees until the reveal. stands/what/dam/trait/work/symptom/capture: the paper's, told at the reveal.
    mouth: { name: 'Lapping Spring', short: 'Lapping', water: 'a slow spring that laps at its banks',
             stands: 'the mouth', what: 'sucking, kissing, eating, drinking, smoking',                // II, "Thumbsucking", p.24–25
             dam: 'disgust', trait: 'fastidious',                                                       // I, p.11: loathing is the force that stands in the way of the lip-zone's aims
             work: 'songs',                                                                             // invented: the paper gives the mouth no sublimation
             symptom: 'a throat that closes and a stomach that turns',                                  // II, p.25: "hysterical globus, choking sensations, and vomiting" in former thumbsuckers
             capture: 'kissing, sucking and smoking are the whole of wanting' },                        // II, p.25: habitual kissers, drinkers, smokers
    eye:   { name: 'Glass Spring', short: 'Glass', water: 'a clear spring you can see the bottom of',
             stands: 'the eye', what: 'looking, and being looked at',                                   // I, "Touching and Looking", p.12–13
             dam: 'shame', trait: 'modest',                                                             // I, p.13: shame is the force opposed to the peeping mania
             work: 'pictures',                                                                          // I, p.12–13: looking turned to the form of the body is the artistic sublimation; "beauty"
             symptom: 'a tormenting itch to see what they must not look at',                            // II, p.29: the repressed curiosity "remains as a tormenting desire"
             capture: 'to look, and to be looked at, is the whole of wanting' },                        // I, p.13: voyeurs and exhibitionists
    grip:  { name: 'Rough Spring', short: 'Rough', water: 'a fast spring that tears at its banks',
             stands: 'the muscles', what: 'wrestling, grabbing, mastering, hurting',                     // II, p.29 cruelty and mastery; p.33 fighting and wrestling as a source of excitement
             dam: 'pity', trait: 'gentle',                                                              // II, p.29: the capacity for sympathy develops late and restrains the impulse to mastery
             work: 'a shelf of answers',                                                                // II, p.29: the desire for knowledge works with the energy of mastery and of looking
             symptom: 'a cruelty that turned inward and gnaws',                                         // I, p.13: masochism as sadism turned against one's own person
             capture: 'to overpower, or be overpowered, is the whole of wanting' },                     // I, p.13: sadism and masochism
    swing: { name: 'Rocking Spring', short: 'Rocking', water: 'a spring that comes in surges, rising and falling',
             stands: 'the love of being rocked, swung and thrown', what: 'rocking, swinging, being thrown, trains, thrills', // II, "Mechanical Excitation", p.32
             dam: 'fear', trait: 'steady',                                                              // I, p.14: fear listed with shame and loathing among the resistances
             work: "an engine driver's cap",                                                            // II, p.32: all boys want to become conductors and drivers
             symptom: 'sick and afraid on every train',                                                 // II, p.32: nausea, exhaustion and anxiety on railway journeys after repression
             capture: 'the thrill of being thrown is the whole of wanting' }                            // invented: the paper names no perversion of motion
  },
  ORDER: ['mouth', 'eye', 'grip', 'swing'],
  // The five fixed valleys. flows: buckets per spring (0 = dry, not drawn); river: [lo, hi] the river's width at puberty, drawn uniformly;
  // mills: how many mills this valley has; fading: springs that arrive at half. Each valley is one constitution or factor from the paper (memo §11).
  VALLEYS: [
    { name: 'Reedholm', child: 'Lotte', flows: { mouth: 3, eye: 1 },             river: [2, 3], mills: 0, fading: [],       // invented: a strong oral component; the rules
      note: 'This valley has no mill.' },
    { name: 'Hollowdale', child: 'Berti', flows: { eye: 4, grip: 3 },              river: [2, 3], mills: 1, fading: [],       // invented: a strong looking component and a gift (one mill)
      note: 'This valley has one mill.' },
    { name: 'Thinwater', child: 'Resi', flows: { mouth: 3, swing: 3 },           river: [1, 2], mills: 1, fading: [],       // Summary p.47: constitutional weakness of the genital zone; invented sizes
      note: 'The river will come thin. One mill for two springs.' },
    { name: 'Highcombe', child: 'Mitzi', flows: { grip: 4, swing: 3, eye: 1 },    river: [2, 3], mills: 1, fading: ['grip'], // Summary p.48–49: temporal factors; the fierce early stream fades
      note: 'One mill. The Rough Spring runs fierce and early: by the time the river comes it will have faded to half (rounded up). What it holds in a pond does not fade.' },
    { name: 'Twinwell', child: 'Poldi', flows: { mouth: 4, grip: 4 },            river: [1, 3], mills: 1, fading: [],       // invented: two strong components, a river nobody can guess; nothing clean
      note: 'Two wide springs and one mill.' }
  ],
  RANDOM: {                 // the sixth valley, drawn from the seed (invented throughout)
    name: 'Farholm', child: 'Fritzi',   // the sixth valley, drawn anew each game
    springs: [2, 4],        // how many springs run
    flow: [1, 5],           // buckets per running spring
    riverLo: [1, 2],        // the range's low end
    riverSpan: [1, 2],      // hi = lo + span
    mills: [0, 2],
    fadeChance: 0.35        // chance that the widest spring is a fading one
  },
  SEA_WORDS: [[0, 'nothing reached the sea'], [1, 'a thread reached the sea'], [3, 'a fair river reached the sea'], [6, 'a wide river reached the sea'], [9, 'a broad river reached the sea']] // invented: words for widths
};

// ---- random numbers: mulberry32, seeded, so every draw is replayable from the seed shown on screen ----
function rng(seed) {
  var a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    var t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function intBetween(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }

// ---- valleys ----
function springsOf(valley) {
  return CONFIG.ORDER.filter(function (id) { return (valley.flows[id] || 0) > 0; });
}
function isFading(valley, id) { return valley.fading.indexOf(id) >= 0; }

function randomValley(seed) {
  var r = rng(seed * 7919 + 17), R = CONFIG.RANDOM;
  var n = intBetween(r, R.springs[0], R.springs[1]);
  var ids = CONFIG.ORDER.slice();
  for (var i = ids.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = ids[i]; ids[i] = ids[j]; ids[j] = t; }
  var flows = {};
  for (i = 0; i < n; i++) flows[ids[i]] = intBetween(r, R.flow[0], R.flow[1]);
  var lo = intBetween(r, R.riverLo[0], R.riverLo[1]);
  var hi = lo + intBetween(r, R.riverSpan[0], R.riverSpan[1]);
  var mills = intBetween(r, R.mills[0], R.mills[1]);
  // at least one spring must be a real decision: wider than the narrowest river it could meet
  var run = CONFIG.ORDER.filter(function (id) { return flows[id] > 0; });
  var widest = run.reduce(function (a, b) { return flows[a] >= flows[b] ? a : b; });
  if (flows[widest] <= lo) flows[widest] = lo + 1 + intBetween(r, 0, 1);
  var fading = [];
  if (r() < R.fadeChance && flows[widest] >= 2) fading = [widest];
  var note = 'This valley is drawn anew each game. ' + (mills === 0 ? 'It has no mill.' : mills === 1 ? 'One mill.' : 'Two mills.');
  if (fading.length) note += ' The ' + CONFIG.SPRINGS[fading[0]].name + ' runs fierce and early: by the time the river comes it will have faded to half (rounded up). What it holds in a pond does not fade.';
  return { name: R.name, child: R.child, flows: flows, river: [lo, hi], mills: mills, fading: fading, note: note, random: true };
}

function valleyAt(index, seed) {
  if (index < CONFIG.VALLEYS.length) return CONFIG.VALLEYS[index];
  return randomValley(seed);
}
function valleyCount() { return CONFIG.VALLEYS.length + 1; }

// ---- the settlement: what each spring's water does, given the holds and the mills ----
// holds: {id: buckets held}, mills: [ids with a mill]. Returns per spring: flow, hold, dam, pond, pass, arrives, work, swamp, trait.
function settle(valley, holds, mills) {
  var out = {};
  springsOf(valley).forEach(function (id) {
    var flow = valley.flows[id];
    var hold = Math.max(0, Math.min(flow, holds[id] || 0));
    var dam = hold >= 1 ? CONFIG.DAM_BUCKETS : 0;               // the dam is made of the water it stops
    var pond = hold - dam;                                        // the rest waits behind it
    var pass = flow - hold;                                       // what runs on to the river
    var milled = mills.indexOf(id) >= 0 && hold >= 1;             // a mill needs a dam to stand on
    var work = milled ? pond : 0;                                 // sublimation: held water put to another use
    var swamp = milled ? 0 : pond;                                // repression is not suspension: it comes up again lower down
    var arrives = isFading(valley, id) ? Math.ceil(pass / CONFIG.FADE_DIVISOR) : pass;
    out[id] = { flow: flow, hold: hold, dam: dam, pond: pond, pass: pass, arrives: arrives, milled: milled, work: work, swamp: swamp, trait: dam > 0 };
  });
  return out;
}

// the river's width at puberty: drawn from the range, replayable from the seed and the valley's index
function riverDraw(valley, seed, index) {
  var r = rng(seed * 104729 + index * 7 + 3);
  return intBetween(r, valley.river[0], valley.river[1]);
}

// puberty: the river comes R wide; a spring that arrives wider takes it
function growUp(valley, settled, R) {
  var ids = springsOf(valley);
  var taker = null;
  ids.forEach(function (id) {
    var a = settled[id].arrives;
    var wider = CONFIG.CAPTURE_STRICT ? a > R : a >= R;
    if (wider && (taker === null || a > settled[taker].arrives)) taker = id;
  });
  var sum = R;
  ids.forEach(function (id) { sum += settled[id].arrives; });
  var toSea = taker ? 0 : sum;
  var swamps = ids.filter(function (id) { return settled[id].swamp > 0; });
  var works = ids.filter(function (id) { return settled[id].work > 0; });
  var traits = ids.filter(function (id) { return settled[id].trait; });
  return { R: R, captured: taker, toSea: toSea, swamps: swamps, works: works, traits: traits,
           swampBuckets: swamps.reduce(function (s, id) { return s + settled[id].swamp; }, 0) };
}

function seaWords(width) {
  var w = CONFIG.SEA_WORDS[0][1];
  CONFIG.SEA_WORDS.forEach(function (p) { if (width >= p[0]) w = p[1]; });
  return w;
}

// ---- search: every settlement of a valley (used by calibration and numbers, and by the verdict's "could have done" only in the memo, never on screen) ----
function allSettlements(valley) {
  var ids = springsOf(valley), list = [];
  function rec(i, holds) {
    if (i === ids.length) {
      // mills: every subset of size <= valley.mills among dammed springs
      var dammed = ids.filter(function (id) { return holds[id] >= 1; });
      var subsets = [[]];
      dammed.forEach(function (id) { var more = []; subsets.forEach(function (s) { if (s.length < valley.mills) more.push(s.concat([id])); }); subsets = subsets.concat(more); });
      subsets.forEach(function (m) { list.push({ holds: Object.assign({}, holds), mills: m }); });
      return;
    }
    for (var h = 0; h <= valley.flows[ids[i]]; h++) { holds[ids[i]] = h; rec(i + 1, holds); }
  }
  rec(0, {});
  return list;
}

// outcome of a settlement over every river the range allows: captures (count of draws), swamp buckets, expected river to sea
function evaluate(valley, s) {
  var settled = settle(valley, s.holds, s.mills);
  var lo = valley.river[0], hi = valley.river[1], captures = 0, sea = 0, n = hi - lo + 1, swamp = 0, work = 0;
  for (var R = lo; R <= hi; R++) { var g = growUp(valley, settled, R); if (g.captured) captures++; sea += g.toSea; swamp = g.swampBuckets; }
  springsOf(valley).forEach(function (id) { work += settled[id].work; });
  return { captureRate: captures / n, swamp: swamp, sea: sea / n, work: work, holds: s.holds, mills: s.mills };
}

// the cleanest settlement: never captured first, then fewest swamp buckets, then widest river
function bestSettlement(valley) {
  var best = null;
  allSettlements(valley).forEach(function (s) {
    var e = evaluate(valley, s);
    if (!best || e.captureRate < best.captureRate || (e.captureRate === best.captureRate && (e.swamp < best.swamp || (e.swamp === best.swamp && e.sea > best.sea)))) best = e;
  });
  return best;
}

// ---- the verdict's words (end screen) ----
function engineerKind(history) {
  // history: [{valley, settled, grown}] ; classify by what the player did with springs that could have taken the river
  // for each spring that could have taken the river: a wall (all held), open (nothing held), just enough (arrives at the narrowest river), more than enough, or less than enough
  var walls = 0, opens = 0, justEnough = 0, more = 0, less = 0, milled = 0, n = 0;
  history.forEach(function (h) {
    springsOf(h.valley).forEach(function (id) {
      var s = h.settled[id], fading = isFading(h.valley, id), lo = h.valley.river[0];
      var openArrives = fading ? Math.ceil(s.flow / CONFIG.FADE_DIVISOR) : s.flow;
      if (openArrives <= lo) return; // a trickle the river carries: no decision there
      n++;
      var minimal = 0; for (var k = 0; k <= s.flow; k++) { var arr = fading ? Math.ceil((s.flow - k) / CONFIG.FADE_DIVISOR) : s.flow - k; if (arr <= lo) { minimal = k; break; } }
      if (s.hold === s.flow) walls++;
      else if (s.hold === 0) opens++;
      else if (s.hold === minimal) justEnough++;
      else if (s.hold > minimal) more++;
      else less++;
      if (s.milled) milled++;
    });
  });
  if (n === 0) return { kind: 'quiet', line: 'There was nothing to decide.', freud: '' };
  if (walls / n >= 0.5) return { kind: 'walls', line: 'You built walls more than anything: the keeper who holds everything back.', freud: 'Freud expected swamps from the harsh master, and said harsh masters do not rule long.' };
  if (opens / n >= 0.5) return { kind: 'open', line: 'You mostly let the springs run: the keeper who holds nothing back.', freud: 'Freud expected one spring to take the river, and said the strongest component does, when the river cannot carry it.' };
  if (milled / n >= 0.5) return { kind: 'mills', line: 'You put the water to work wherever you could: the mill-builder.', freud: 'Freud called that sublimation, the source of art and character, and said it costs the river what it takes.' };
  if ((justEnough + less) / n >= 0.5 && less > justEnough) return { kind: 'gambler', line: 'You held back less than the narrowest river asked, and let the river decide: the gambler.', freud: 'Freud said the strongest spring takes the river when the river cannot carry it, and that nobody can know the river\u2019s width in advance.' };
  if (more > justEnough) return { kind: 'cautious', line: 'You held back more than the narrowest river asked, and some of it had nowhere to go: the cautious keeper.', freud: 'Freud said what is held back without an outlet comes up again as an ailment.' };
  return { kind: 'weirs', line: 'You held each spring about as much as the river needed and no more: the weir-builder (a weir is a low dam that lets most of the water through).', freud: 'That is the settlement Freud called normal, and he thought it the hardest to come by.' };
}

function verdictCounts(history) {
  var taken = 0, swamps = 0, seas = 0, works = 0, buckets = 0;
  history.forEach(function (h) {
    if (h.grown.captured) taken++; else seas++;
    swamps += h.grown.swamps.length; buckets += h.grown.swampBuckets; works += h.grown.works.length;
  });
  return { valleys: history.length, taken: taken, seas: seas, swamps: swamps, swampBuckets: buckets, works: works };
}

var Mechanism = { CONFIG: CONFIG, rng: rng, randomValley: randomValley, valleyAt: valleyAt, valleyCount: valleyCount, springsOf: springsOf, isFading: isFading,
  settle: settle, riverDraw: riverDraw, growUp: growUp, seaWords: seaWords, allSettlements: allSettlements, evaluate: evaluate, bestSettlement: bestSettlement,
  engineerKind: engineerKind, verdictCounts: verdictCounts };
if (typeof module !== 'undefined' && module.exports) module.exports = Mechanism;
