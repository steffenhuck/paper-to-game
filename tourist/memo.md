# The Hungry Tourist — design memo

## 0. Given

SH; mine; the title *The Hungry Tourist* (a substance title, named by the author at the opening question); the player is "the hungry tourist who wanders the streets of a foreign town and peeks into restaurant windows". The author's note that "this one is tricky" is taken as a warning about the seat, not as an instruction. The Given binds the seat and the title; the look, the shape of play and the verdict are the engine's.

## 1. Paper

Guarino, A., Harmgart, H. & Huck, S. (2011). Aggregate information cascades. *Games and Economic Behavior* 73(1), 167–185. https://doi.org/10.1016/j.geb.2011.01.003. Only the PDF was available (typeset, not scanned): no code, no data. The paper is a model with proofs; every number the game uses is computed from its equations. Fig. 1 (thresholds for n = 3 to 50 at r = 1/2, q = 3/4) was used as a check, with its two anchor values quoted in the text (n = 50: 14 and 16; n = 3: 2).

## 2. What the paper hands over

**Primary: a model, ported.** n agents decide in a random order, once each, whether to take an action (invest; dine) whose payoff is 1 if the hidden state is good and 0 if bad, and whose alternative pays the reverse. The state is good with prior r. Each agent holds a private binary signal of precision q > 1/2. Agents do not know their position in the order. What they see is one number: how many before them took the action. They never see how many declined, because declining is invisible (nobody stands in the window of the restaurant they did not enter). Lemmas 1–4 and Proposition 1 give the symmetric equilibrium: a good signal always acts; a bad signal declines until the count reaches a threshold T^UP, from which point on everybody acts regardless of signal (an aggregate up cascade). The thresholds are given by two inequalities in Section 4.2 (two bounding equilibria, Fig. 1); for large n, T^UP/n → q(1−q) at r = 1/2 (Proposition 3). Proposition 4: for large n the ex ante mistake probability is 1−q, the same as acting on one's own signal alone. Proposition 5: with finite n the mistake probability under aggregate observation lies between the two tie-breaking versions of the canonical full-history model of Bikhchandani, Hirshleifer and Welch (1992).

**Secondary: an argument.** The headline is Lemma 3 and its gloss: no down cascade can exist, because if everyone declined on seeing nobody inside, nobody would ever be inside, so an empty room would carry no information, so an agent with a good signal would walk in. "A restaurant will not stay empty forever only because it is empty when it opens." The conclusion extends it to disclosure: an agency can rule out a cascade against a treatment by releasing only the number who adopted it.

What the game computes from the paper: the thresholds (the two inequalities of Section 4.2, in log space), the forward distribution of the observed count at each position under each state, and from those the posterior the paper's agent holds; the ways-of-playing table and the summer tallies of the verdict are exact expectations on that distribution.

## 3. The discovery, and its kind

**A counterintuitive result**, two-sided. The public belief: an empty restaurant is a warning and a full one is a recommendation. The paper: (a) the empty room can never be a reason to walk past a good tip, because somebody has to be first and nobody can know they are not; a good restaurant is never trapped empty. (b) A full room is a recommendation only up to a point, and the point depends on how many people walk the street: the heads in the window are the good tips, the bad tips walked past unseen, and on a busy street most of the story is on the pavement. Past the threshold the crowd has stopped reading its tips, and a crowd can be wrong. Secondary, a limit: in a very large town the window is worth nothing; you eat exactly as well as your tip.

## 4. The core narrative

You are hungry, in a town you do not know, standing outside a restaurant. Someone gave you a tip about it, and tips are right three times in four. Through the window you can count the people eating. What you cannot count is the people who looked in and walked on, or how long the place has been open. Go in, or walk on? Nobody expected this: an empty room should not scare you off a good tip, because the first person in always sees an empty room; and a full room means less than it looks on a busy street, because the people the room persuaded stopped reading their own tips.

## 5. Who lives in the paper, and who could stand outside it

- **The agent** (tourist, hiring committee, venture capitalist): controls one binary act; anticipates what the count means given that others reason as they do and that nobody knows their place in line. The Given's seat.
- **The crowd** (the other agents): the same seat, many times; in the game they are the model's equilibrium players and the player's partners in the reveal.
- **The restaurant / the thing adopted**: no choice; it is the hidden state.
- **The agency of the conclusion** (what the street can see): a controller outside the model, choosing what is disclosed; in the game's world, the lamplighter.
- **A tourist writing a rule for the fortnight**: the agent's variable made into a policy, a controller's seat the paper never names.

## 6. The aim and the verdict

Aim, as the player reads it: **Six nights, six restaurants. Get each night right: eat where the food is good, walk past where it is bad.**

Verdict, as the end screen carries it: first, large, how the six nights went, in words (feasts, disasters, sandwiches wise and unwise); then the paper's tourist on the same six nights, and every night where the two parted, with the paper's reason in one line; then the summer: what a whole summer of nights on the avenue gives a tourist who follows the crowd, one who only follows the tip, and the paper's; then the paper's finding, plainly: an empty room never means walk past a good tip; a crowd counts only against the street it is on; in a town of endless streets the window is worth nothing.

## 7. Three concepts

**A. The Hungry Tourist** (agent; strategic; the Given). Controls: GO IN / WALK ON, once a night, six nights. Before pressing the player weighs the tip (right 3 in 4), the heads in the window, and the size of the street against the one thing they cannot see: the people who walked past. After pressing, the lamps come on: the street before them is drawn (who went in, on what tip; who walked past), the kitchen's truth, their fate. Discovery: night 1's reveal (the empty room, and you were second); night 4's reveal (four heads on an avenue, and twenty walked past); night 6's reveal (the crowd that stopped reading its tips, and the place is bad). Fun: anticipation (the lamps), agency (the trap on night 4 is avoidable by reasoning), discovery, mastery (the avenue read by proportion). Replay: a new seed draws new streets and new truths at the same six windows; the summer table at the end is the map.

**B. The Tourist's Rule** (controller; challenge). Two dials set a rule for the fortnight: with a bad tip, go in once this many are inside (a dial per street); an empty room with a good tip: in or on (a toggle). Then fourteen nights run as a montage, the lamps coming on at the end of each. Deliberation: where to set the dial; discovery: the dial that wins is about a third of the street on both streets; replay: the city. Fun: anticipation, mastery. Weakness: the first press is a dial set before anything has been understood; the toggle is near-indifferent in payoff (section 9), so one of the two controls does nothing the player can feel.

**C. The Lamplighter** (outsider; controller; emergence) — **the reckless one.** The player lights the street for a whole evening of forty tourists and watches them decide one by one: lamps at the window (they see the count inside), lamps at the door too (they see who walked past: the canonical full-history model), or no lamps (everyone follows their tip). Aim: the most tourists eating right. The picture is the paper's whole mechanism in motion, the cascade forming before the eyes. Its walkthrough: minute 1, light the window, watch a dozen tourists; the empty room fills on the first good tip; minute 2, light the door too; two bad tips in a row and the place is dead for the night, a down cascade; minute 3, the player sees the thing the paper proves and the thing it contrasts with. Then minute 4: nothing left to decide. The control costs nothing and has one right setting for the town's dinners (door lamps, by Proposition 5a under the own-signal tie-break), so the player finds it and leaves it there. It fails section 3's "a control that costs nothing to turn has one right setting". What is given up by not building it: the whole street as a moving picture, and the no-down-cascade result seen as a system fact rather than met one night at a time. The pick keeps a piece of it: the reveal draws the rest of the night after the player's move, so the cascade forms on screen when the player's own entry tips it.

## 8. The first five minutes

**A, as its advocate.** Minute 0: a dark street, one glowing window with no heads in it, a neon sign. "Night 1 of 6. A quiet lane. Go in, or walk on?" The tip card: "Wonderful," says the hotel clerk; tips are right three times in four. A line: about a dozen tourists walk this lane tonight; you can see who went in, not who walked past, nor how many came before you. Two doors: GO IN, WALK ON. The player thinks: empty. But the clerk. But empty. Presses GO IN, or does not. The lamps come on: on the pavement a figure with a bad-tip mark, walking; the player was second; the kitchen door opens: good. "Feast." Grin. Minute 1: two heads, the tip says avoid. "Two is not many," the player thinks, walks on; the lamps: two good tips inside, one bad tip past, you were fourth, the place is bad. Dodged. Minute 2: four heads on the same lane, bad tip. Four of a dozen. The player hesitates: that is a third of the street. GO IN. The lamps: four good tips inside, three bad past, you were eighth; and after you, four more came and all went in, whatever their tip said. The place is good. The player has just seen the crowd rule. Minute 3: four heads on a busy avenue, bad tip. The player who learned "four is a crowd" goes in; the lamps: four good tips inside, nineteen walked past on bad tips, you were 24th; the place is bad. Frown, then the grin of seeing it: four of forty is nothing. Minute 4: the empty room on the avenue, good tip. "Here, with all these people, surely someone would be inside if it were good." The player weighs it, and the reveal shows them 3rd, two bad tips past. Minute 5: sixteen heads on the avenue, bad tip. Sixteen of forty: more than a third. GO IN. The lamps: twelve on good tips, four who followed the crowd, twenty-three past; the place is bad; you were last but one. The crowd was a mirage. The verdict.

**B, as its advocate.** Minute 0: a dark street and two dials. "Set your rule for the fortnight." The player sets the lane's dial at 3 and the toggle at "walk past an empty room" and presses GO. Fourteen nights flash by, each window glowing then lamps coming on; a row of plates fills. Minute 2: eight of fourteen right. The player resets: dial at 5, empty room in. Minute 3: nine of fourteen. The player cannot tell whether the dial or the luck did it. Minute 4: the city; dial at 5 again; six of fourteen; the player sees the dial must scale. Minute 5: 13; ten of fourteen. The decision is real but it is one decision made three times on a noisy readout, and the toggle, which carries the paper's headline, changes nothing the player can see.

**The pick's dullest minute.** Night 2: two heads, bad tip, on the lane. Posterior 15 percent; a tip that says avoid and a window with hardly anyone in it; the player walks on without a thought. It is placed second so that the lamps can show, cheaply, what the heads are made of (good tips) and what the pavement is made of (bad tips) before the player needs that on night 3. By night 6 the player knows the rule's shape (a third of the street) and not the truth behind the sixteen heads; the last press still has something unknown in its way.

## 9. Playing it in numbers

`numbers.js`, exact expectations on the model (others in the second-type equilibrium of Section 4.2, the player at a uniformly random position, q = 3/4, r = 1/2). Share of nights with a correct decision:

| way of playing | lane, n = 12 | avenue, n = 40 | n = 400 |
|---|---|---|---|
| the paper's tourist (good tip in; bad tip in once K are inside) | 79.1% | 81.1% | 82.5% |
| never peeks, follows the tip | 75.0% | 75.0% | 75.0% |
| follows the crowd (in if anyone is inside) | 60.6% | 53.3% | 50.3% |
| trusts the tip, but never an empty room | 74.9% | 75.0% | 75.0% |
| joins once a few are in (half the threshold) | 69.8% | 69.8% | 67.3% |
| always in / never in | 50.0% | 50.0% | 50.0% |

Thresholds K: lane 4 of 12, avenue 12 of 40 (first-type equilibrium: 5 and 13). Posteriors at the six windows: empty room, good tip: 50.8% (lane), 50.0% (avenue); two heads, bad tip: 15%; four heads, bad tip: 54% on the lane, 10% on the avenue; sixteen heads, bad tip, avenue: 70%.

What it changed. (1) The spread is real and the losing branches are the ones the paper's introduction names: "join the crowd" is a coin flip on the avenue, because ten good tips in a bad world put ten heads in a window of forty. (2) The empty-room decision is a knife-edge in payoff (50.8%, 50.0%): walking past costs the player almost nothing in expectation. So the game cannot sell that lesson as dinners; it sells it as what the reveal shows (you were second) and as the system fact the verdict states (nobody is ever trapped). The nights that carry the dinners are 2, 3, 4 and 6. (3) The paper's tourist beats the tip alone by four to six points at these street sizes, not by zero: Proposition 4 is a limit, and the n = 400 column shows how slowly it is approached (the threshold reaches a quarter of the street at 400 against the limit 3/16). The verdict says "a town of endless streets" for the limit and "a little" for the avenue. (4) Night 6 was moved from twelve heads (57%) to sixteen (70%) so that the reveal shows four tourists who went in on bad tips, which is what a cascade looks like; the floor on the draw makes at least one of the two crowd nights a bad place, so the wrong cascade is seen once per game. (5) Concept B lost here: its toggle is the 50.8% decision.

The welfare check on the same footing (200,000 simulated nights, n = 12): mistakes 20.9% in the paper's model, 14.0% in the full-history model with the own-signal tie-break, 25.0% with the predecessor tie-break: Proposition 5 (a) and (b) in that order.

## 10. The pick, and why

**A, The Hungry Tourist.** The Given asks for it, and it survives its numbers and its walkthrough: six presses, each with something new to weigh, the trap on night 4 avoidable by reasoning the player could do from night 3's reveal, the discovery produced by the lamps and not announced. Runner-up: B; switch if a cold reader finds no press to think about in A (then the decisions are dials, and B's montage carries them). What C would have given: the whole street as one moving picture; kept in part as the after-you half of each reveal.

## 11. The shape

Shape of play in a sentence: six windows, each one decision, each followed by the lamps coming on, with the street growing busier so that the same count must be read again. What asked for it: the paper's agent decides once, on one number, and its result is about what that number is made of; the second street is Lemma 5 and Fig. 1 (the threshold grows with n) made playable. Rounds: six, each the number of distinct things to find out (the empty room; heads are good tips; the crowd rule; the crowd rule scales with the street; the empty room on a busy street; a crowd can be wrong) with night 2 as practice and night 5 as the repeat with more at stake. Screens: start; six play screens, each in two states (dark, then lit); end; How to play; About. Presets: none; two street sizes, lane and avenue, the paper's n at 12 and 40, points Fig. 1 covers (3 to 50). Order: lane first because its reveals are small enough to read whole; the trap (night 4) right after the crowd rule is learned (night 3). Score: nights got right, as a row of six plates during play; the verdict in words.

## 12. Controls, mechanism, feedback, moment

Controls: two doors, GO IN and WALK ON. Mechanism: the ported model; the other tourists play Proposition 1's equilibrium at the second-type threshold; the night is drawn from the model conditional on what the player sees (truth from the posterior, position and the hidden street by forward-filter backward-sample on the exact count distribution), so the street behind every window is exactly as likely as the paper makes it; after the player's move the rest of the night runs forward with the count the player left. Feedback: the reveal (the lamps come on and the hidden street is drawn), with the after-you half as the one-of-our-own device, and the drop (a plate per night). Moment: night 4's reveal, twenty figures on the pavement behind four heads in the window.

## 13. The look

Register: **Drawn — a children's picture book of a town at night**: flat shapes, thick soft outlines, a deep blue sky, warm windows. Where it came from: the Given's picture, a tourist peering into a lit window on a dark street. Palette: night blue `#13204a`, ink `#0b0d1f`, lamp amber `#ffc247`, window cream `#fff2cc`, neon pink `#ff5c8a` (the sign and the WALK ON door's cold cousin, pavement blue `#2b3f7a`); a good tip is amber with a star, a bad tip is pale slate `#9fb0d6` with a cross: colour and shape both. Type: Baloo 2 (heavy, rounded) for titles and the big line; Nunito for everything else; both embedded. Buttons: two doors, drawn: GO IN an amber arched doorway with a dark-ink frame; WALK ON a pavement slab with an arrow, pavement blue; both full width of half the screen, 64 px tall. The one visual rule: **light is what you can see**. Before the move only the window glows and the street is dark; after it, the lamps come on and the people on the pavement appear. What the player looks at on the play screen: one façade (the window with heads, up to sixteen as silhouettes in two rows, the sign), the tip card beneath it, and the two doors; the street line in one sentence. After the move, the same façade lit, the pavement row of figures before you, the kitchen hatch open with the truth, the fate line, and the after-you line.

## 14. What is cut

The first-type threshold (kept in config, not on screen); mixed-strategy equilibria (Proposition 1 ii); the general signal and action spaces of Section 6; the venture-capital and hiring examples; r ≠ 1/2; the welfare comparison with the full-history model (checked in calibration, stated on the About screen, not played); the player's position being told before the move (never: the paper's agent does not know it).

## 15. Divergences and inventions

- **The fates** (feast, disaster, a kiosk sandwich wise or unwise) are the game's words for the paper's payoff of 1 for a correct decision and 0 otherwise; the game's nights-right count is exactly the paper's payoff summed.
- **Curated nights.** The six windows (street, heads, tip) are chosen so that each night shows one thing; what is behind each window is drawn from the model given the window, so nothing the player sees is less likely than the paper makes it. A floor: at least one of the two crowd nights is a bad place (rejection on the seed, recorded as the seed's tail).
- **Two street sizes** (12 and 40) are the game's; the paper's Fig. 1 runs n from 3 to 50.
- **q = 3/4 and r = 1/2** are the paper's illustrative values (Fig. 1, Proposition 3's special case).
- **The second-type threshold** is the one the other tourists play; the paper gives two bounding equilibria and says others lie between; config switches to the first.
- **The after-you half of the reveal** runs the paper's model forward with the player's move counted; the paper's agent does not see this, but the reader of the paper does (Definition 1), and it is how the cascade becomes visible.
- **The tipsters** (hotel clerk, a note in the guidebook, a stranger at the bus stop) are colour; every tip is one signal of precision q.
- **The summer** on the end screen is an exact expectation over ninety nights, not a simulation; it is the game's way of showing the ways-of-playing table.

---

## Mechanism kind and claim boundaries

**Ported.** The game runs the paper's model: n tourists in random order, a binary signal of precision q = 3/4, prior r = 1/2, only the count of entries observable, position unknown; the other tourists play the pure-strategy equilibrium of Proposition 1 at the second-type threshold of Section 4.2 (the solid line of Fig. 1). The thresholds, the posteriors, the ghost line ("the tourist in the paper, here") and the summer tallies are computed from the model; no screen uses any other rule.

- **The game demonstrates** how the model behaves at six windows on two streets (12 and 40 tourists): what the heads are made of, what the pavement hides, where the crowd rule starts, that a crowd can be wrong, and the ways-of-playing table.
- **The game assumes or invents** the six windows (street, heads, tip), chosen one lesson each, with everything behind them drawn from the model conditional on the window; the floor (a bad place behind at least one crowded window); the street sizes; the fates as words for the 0/1 payoff; the after-you half of the reveal (the paper's reader sees it, its agent does not); the tipsters and names; the summer as an exact expectation.
- **The paper establishes** the equilibrium and its thresholds, the impossibility of a cascade towards the unobservable action, Lemma 5 (thresholds rise with n), Proposition 2 (beliefs rise during a cascade) and Proposition 5 (the finite-n welfare comparison). It does not say real people behave this way; the game does not either. The limit statements (Propositions 3 and 4) are attributed to the paper on the end screen and not shown, for the reason below.

Discoveries staged, and whose: the empty room (Lemma 3: the paper's); the crowd rule and its scaling with the street (Proposition 1, Lemma 5: the paper's); the wrong crowd (Definition 1 and Proposition 1: the paper's; made certain once per game by the game's floor); the summer table (the game's computation on the paper's model; the ordering crowd < tip < paper is the paper's Propositions 1 and 4 in spirit, the sizes are the game's streets).

## Calibration plan and result

`calibration.js`, 17 checks, all passing (`calibration-result.txt`): Section 4.1's n = 3 threshold (2); Fig. 1's n = 50 thresholds (16 and 14, first and second type); the n = 10 text values within {4, 5} with the second type weakly lower (the text says 4 and 5; the inequalities give 4 and 4); Lemma 5 monotonicity to n = 60; Lemma 3 at n = 3, 12, 40 and 400 (the margin vanishes like (1−q)^n); Lemma 4 and Proposition 2 monotonicity through the cascade; Proposition 1's crossing of 1/2 exactly at K; Proposition 4's accounting under the paper's own limit threshold (24.4% at n = 2000 against 25%); Proposition 5 (a) and (b) at n = 5 and 12 against a simulation of the canonical full-history model under both tie-breaks; the DP against simulation; the equilibrium beating every listed way of playing; the draw's shape over 3000 seeds per window (truth frequency within 3 points of the posterior, position distribution within 3 points of the model, every street consistent); the floor over 60 seeds.

**A note recorded for the authors (not a failure of the game):** the Section 4.2 inequalities do not approach Proposition 3's limit q(1−q) = 0.1875. Computed to n = 5000 the ratio falls monotonically toward 1−q = 0.25, and an exact posterior shows that a bad-signal agent seeing the stated limit threshold, with everyone else cascading from it, holds a belief of 1/4, so the stated threshold is not an equilibrium of the finite model. The heuristic in A.5 conditions on T ≥ T^UP where the marginal agent sees T = T^UP, the lowest belief in the cascade by Proposition 2. The exact finite-n mistake rate is 20.9% (n = 12), 18.9% (40), 17.5% (400), 17.1% (2000), heading to about 1/6 rather than 1−q. The game is built on the finite equilibrium, which matches Fig. 1, and the end screen attributes the limit to the paper.

## Build log

1. `mechanism.js`: thresholds in log space from the two inequalities; forward DP of the count distribution by position and state; posteriors; forward-filter backward-sample of the hidden street given the window; the rest of the night run forward with the player's move; policies; exact expectations; a simulation of the canonical model for Proposition 5.
2. `numbers.js`: the ways-of-playing table (section 9). Night 6 moved from twelve heads to sixteen; the floor added; concept B's toggle found to be the 50.8% decision.
3. `calibration.js`: 17 checks; two early failures were a float margin (Lemma 3 at n = 400) and the Proposition 3 limit, resolved as recorded above.
4. `loop.js`: a headless session on placeholder text; read as the stranger; the after-you line was given the threshold number so that the cascade is stated in the player's units.
5. Skin: picture-book night; the lamps as the reveal; marks on heads (star, cross); passers on the pavement; the GOOD FOOD / BAD FOOD badge over the door; two doors as buttons. First screenshots found the marks and the badge drawn only when the scene was built already lit, the night title wrapping, the "you" label clipped, and a third row of heads spilling under the window; all fixed in the template and rebuilt.
6. `shots.js`: two full sessions at 380 × 700 (crowd-follower and the paper's tourist), help opened mid-play and closed, a retry; no horizontal scroll; the only console error is the counter script, unreachable from the sandbox.
7. Cold read: see `cold-read.txt`.
