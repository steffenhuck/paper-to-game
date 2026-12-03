# Half a Court — design memo

## 0. Given

SH. Mine (signed). The title names the substance, not the author. Nothing else added.

## 1. Paper

Iris Bohnet, Bruno S. Frey and Steffen Huck (2001), "More Order with Less Law: On Contract Enforcement, Trust, and Crowding", *American Political Science Review* 95(1): 131–144. DOI [10.1017/S0003055401000211](https://doi.org/10.1017/S0003055401000211); readable at that address (Cambridge Core).

Available for this build: the published PDF, 14 typeset pages. No code and no raw data beyond the printed tables; Table 4 prints every session's counts round by round, and Figure 2 is computed from it (performed contracts over pairs), so nothing here is read off a figure.

## 2. What the paper hands over

**Primary: a model.** The contract game of Figure 1. Player 1 trusts (enters) or not; player 2 performs or breaches; after a breach, chance holds player 2 liable with probability *p*. Payoffs (player 1, player 2): no trust (0, 0); performance (1, 1); breach and liable (1, 1 − c); breach and not liable (−a, 1 + b), with b < 1 + a, a ≥ c, ac < b. Two preference types: M cares only about money; H suffers a cost so high that he never breaches. Proposition 1: an M breaches iff p < b/(b + c); player 1 enters against a known M iff p > a/(1 + a); she always enters against an H. Proposition 2, with a type's share growing iff it earns more on average: high p, no crowding; medium p, honesty crowded out; low p, honesty crowded in. Appendix A: with a noisy signal of type the result survives when the signal is informative enough, and reverses when it is not. Appendix B: individual preference adaptation driven by economic success (and conformity) behaves like a growth-monotonic process.

**Secondary: an experiment.** 154 subjects, six sessions of nine rounds, random matching (one fixed-pair control). Enforcement p = .1, .5 or .9 in rounds 1–3, then .1 in rounds 4–9, unannounced (Table 3). a = .3, b = 1, c = .3, paid as 50¢ each for no trust, $1.50 each for performance, $1.50/$1.20 for breach and liable, 20¢/$2.50 for breach and not liable (Appendix C). Chance drawn by a subject from a pile of red and black cards. After each round the aggregate choices were announced. Results: performance rises over the low-p rounds with no end-game effect (Table 5: .41 → .77); efficiency is highest under high p in the short run and under low p in the medium run (Fig. 2); second movers' performance tracks the crowding history (Table 6); 33 of 69 second movers switched from breach to performance under low p and none switched back (Table 7).

## 3. The discovery, and its kind

**A counterintuitive result, with its mechanism made intelligible.** "More law" is supposed to buy more honest behaviour. The paper shows that enforcement has a non-monotonic effect on trustworthiness. A strong court makes everyone perform whatever their character, and character stops mattering. A middling court is the worst: it makes trusting anyone worthwhile, because even a breach pays back often enough, so first movers stop looking at whom they trust, cheats get as many contracts as honest people, cheats earn more, and honesty is crowded out. A weak court forces first movers to be choosy, so honest people get the contracts, honesty pays, and it is crowded in. In the lab, under the same weak court, behaviour depended on what court a room had before, and it moved towards performance round by round.

## 4. The core narrative

Merchants give crates to skippers to carry. An honest skipper always delivers. A crook runs off with the crate whenever running pays him. The town's court sometimes catches a runaway and makes him pay the merchant back. When the court catches almost every runaway, nobody runs, and nobody cares who is honest. When it catches only half, merchants still hand crates to anyone, because even a runaway pays them back half the time; so crooks get as much work as honest skippers and earn more, and more skippers turn crook. When the court hardly catches anyone, merchants only hand crates to skippers who look honest; so honest skippers get the work, and more skippers turn honest. The court got weaker, and the harbour got more honest.

## 5. Who lives in the paper

- **The first mover** (here a merchant). Controls whether to trust. Anticipates whether this partner will perform, from the court and from what she can see of him.
- **The second mover** (here a skipper). Controls performance. Moves last, so anticipates only the court. His type is what crowding acts on.
- **Chance** (here the court and its cards). No control.
- **The population of types.** Shares move with success. Nobody controls it; everybody's trust drives it.
- **The 1999 subjects.** Real choices, round by round, in Table 4.
- **The experimenters.** Chose each room's history of courts.

## 6. The aim and the verdict

**Aim** (start screen, top of play, first line of How to play): *Trade with the port's skippers for eight seasons. End with as many coins as you can.*

**Verdict**, in this order: the port's fate in words ("Under the half-strong court your port fell from 6 honest skippers to 3. Under the weak court it came back to 7"); the player's coins against the paper's merchant facing the same faces with the same cards; what the player trusted under each court against what the paper's merchant trusts; the port's line against two ghosts from the paper's own policy comparison (the court left half-strong; the court made strong again); the real 1999 Berkeley rooms; the paper's sentence.

## 7. Three concepts

**A. Half a Court.** *Agent: a first mover, one merchant of ten in a night harbour.* Format: challenge with strategic stakes (the skippers' kinds are hidden; nine other merchants trade in the same port). Each season three skippers ask for a crate; each shows a look (steady, unsure, shifty) that is a noisy sign of his kind. Controls: tap a face to trust him with a crate, or leave him and keep 5 coins; then Sail. Before pressing the player weighs this face, the court's deck of cards (red: a runaway is caught; black: he gets away) and the port's lamp board (one lamp per skipper, lit if honest; everyone knows the count, nobody knows who). After: each crate is delivered or run off with, a card is drawn for each runaway, coins move; then the season's port report: how all ten merchants trusted, what each kind earned, and one skipper switching to the kind that clearly earned more. The court weakens twice. Discovery moment: in the first seasons under the weakest court, lamps relight. Fun: anticipation (the card), agency (coins follow trust), discovery (the relighting), mastery (reading a look against the lamps and the court). Second play: a new port, and the question the first play raises: can one merchant who refuses the shifty faces stop the half-strong court's drain? (No; the report shows why.)

**B. Berkeley, Room 2.** *Subject: Person 1 in a real 1999 session.* Format: strategic, against the record. The player sits in session RMLB (half-strong court for three rounds, weak for six) with a decision sheet: A (both keep 50¢) or B (trust Person 2). Person 2's answer is drawn from what that room's trusted Person 2s actually did that round (Table 4); a card from the red and black pile settles a breach; the blackboard then shows the room's real counts, as it did for the subjects. Controls: A or B. Thinking: the pile and last round's blackboard. Discovery moment: replaying another room (RLLB, weak all along) and finding its strangers kept their word by round 5 while Room 2's did not. Fun: anticipation; the authenticity of real people. Second play: the other rooms.

**C. Going Straight (the reckless one).** *Agent: a second mover, a skipper whose character merchants can read.* Format: challenge. Each season the player chooses what kind of skipper to be (straight, or crooked) and merchants, who can tell, decide whether to hire; a crooked skipper who is hired can run, and the card decides. The court weakens as in A. Discovery moment: under the weak court nobody hires a crook, and the player goes straight, like the 33 of Table 7. Fun: being hired or not; the card. It casts the player as the thing being crowded rather than the one who crowds.

## 8. The first five minutes

**A, by its advocate.** I see a harbour cut from black paper against an indigo night, ten ships, a harbour master's board of ten lamps (six lit), and a judge with a deck of cards. Two lines: three skippers each season ask to carry your crate; tap the ones you trust. The aim. I press Play. *Season 1 of 8.* The court's deck is nine red cards and one black: it catches 9 runaways in 10. Three faces: steady, unsure, shifty. The key says what I get: keep the crate, 5; delivered, 15; runaway caught (red), 15; runaway gone (black), 0. I wonder about the shifty one, but with nine red cards I hand all three a crate. Sail. All three deliver; even the shifty one. +45. The report: every merchant trusted nearly everyone; honest skippers and crooks earned the same; nobody switched. *News: the court has lost judges. It now catches 1 runaway in 2.* Five red, five black. Season 2: steady, shifty, unsure. Now I hesitate: the shifty one will probably run, and then half the time I get 15 and half the time nothing; leaving him gets me 5. I trust him. He runs; the judge turns a black card; he's gone. Ouch: +30. Report: crooks earned 18 a meeting, honest skippers 15; crooks clearly did better, so one honest skipper turns crook. A lamp goes out. Season 3: five lamps. I trust everyone again (on average it pays) and watch another lamp go. Season 4: four lamps; I try leaving the shifty one, to starve the crooks. The report: the other nine merchants trusted 25 of 27 faces; crooks still did better; another lamp goes. *News: the court has lost more judges. It now catches 1 runaway in 10.* One red card. Three lamps, a toothless court: this is going to be a disaster. Season 5: shifty, no; steady, yes; unsure... three in ten are honest, and if he runs I get nothing nine times in ten. I take him, nervously; he delivers. The report: merchants trusted only the steady and unsure faces; crooks got few crates; honest skippers earned 14, crooks 9. One crook goes straight. A lamp relights. I grin: the court got weaker and the port got better. Seasons 6 to 8: four, five, six lamps; the unsure faces are now mostly honest and I trust them freely; my seasons get richer. The end screen opens with my port's fate in words and puts my coins next to the paper's merchant's on my own faces.

**B, by its advocate.** A seminar room, Berkeley, 1999. A brown envelope; a payoff table in cents; a pile of five red and five black cards. I am Person 1. I tick B. My Person 2, one of fourteen real students whose round-1 choices the paper prints, chose Z; a black card; I get 20¢. The blackboard: A 0, B 14; Y 4, Z 10. Everybody trusted; most were betrayed. Rounds 2 and 3: I keep trusting, because half the cards are red. Round 4: the pile is now one red and nine black. The board says 2 kept, 8 broke. I tick A. Rounds 5 and 6: A; the board shows the room shrinking into distrust. Round 7: the board says 2 of 4 kept; I risk B and get $1.50. Round 9: I have $6. The screen offers Room 1, weak all along: there, by round 5, five of seven trusted strangers kept their word. I grin at the card flips and at the thought that these are real people. I frown because nothing I do changes anything, and because my decision every round is one bit read off the board.

**A's dullest minute.** Season 4, the third under the half-strong court. I hand all three faces a crate without looking: I know a runaway pays me back half the time, and the reports have shown the other nine merchants trusting everyone. What I do not yet know is whether the court will change and whether the port can come back. The press is thoughtless; the result still moves (a lamp goes out, and I watched it happen while doing what paid). The numbers say the third season earns its place: with two, the port reaches the weak court at four or five lamps, where an unsure face is plainly worth trusting and the weak court's choosiness has nothing to bite on; with three, it arrives at three, where the unsure face is a real question.

## 9. Playing it in numbers

Rough mechanism, before any screen: ten skippers (six honest), ten merchants, three meetings per skipper per season, the schedule strong 1 / half 3 / weak 4, coins as below, looks honest .70/.25/.05 and crook .05/.25/.70, the other nine merchants following the paper's first-mover rule, one switch per season towards a kind that earned at least 2 coins a meeting more. 800 seeds per row; coins over the game (the player's 24 meetings); in brackets, the paper's merchant facing the same faces and cards; lamps (honest skippers) at the end of each season.

| Way of playing | Coins | Paper's merchant, same faces | Lamps by season |
|---|---|---|---|
| The paper's merchant (trust when it pays on average) | 255 | 255 | 6.0 5.2 4.3 3.5 4.3 5.2 6.0 6.8 |
| Follows the court only (all at strong and half; steady only at weak) | 246 | 255 | 6.0 5.2 4.3 3.5 4.4 5.2 6.1 6.9 |
| Never trusts a shifty face | 245 | 264 | 6.2 5.5 4.8 4.1 4.9 5.7 6.5 7.3 |
| Moralist (never shifty; unsure only while half the lamps are lit) | 242 | 264 | 6.2 5.5 4.8 4.1 4.9 5.7 6.5 7.3 |
| Trusts everyone | 239 | 252 | 6.0 5.2 4.3 3.5 4.2 4.8 5.5 6.1 |
| Follows the lamps only (trust all if half are honest) | 221 | 253 | 6.0 5.2 4.3 3.5 4.3 5.0 5.7 6.3 |
| Trusts only steady faces | 213 | 266 | 6.2 5.6 4.9 4.2 5.1 5.9 6.7 7.4 |
| Trusts nobody | 120 | 254 | 5.8 5.1 4.3 3.5 4.3 5.1 5.9 6.6 |
| Hindsight (sees every kind and card) | 282 | | |

(Final mechanism, 800 seeds without the floor; `numbers.js`, recorded in `numbers-result.txt`. The first rough run, before the build, gave the same ranking within 2 coins.) Ghosts with the paper's merchant in every seat: court left half-strong, lamps 6.0 5.2 4.3 3.5 2.6 1.7 0.8 0.3; court made strong again after season 4, flat at 3.5 (everyone delivers; 327 coins over the game); court weak from season 2, 6.8 7.6 8.3 8.2 8.4 8.3 8.4.

What the table says. Some ways of playing get it wrong for reasons the paper names: trusting everyone loses under the weak court (a crook who runs is rarely caught, so a choosy first mover does better), and trusting only steady faces, or nobody, loses under the strong and half-strong courts (entering pays even against a breacher). No simple rule wins; the paper's merchant is best on average and on the same faces. The spread within a single game is wide (sd about 30), so the verdict compares the player with the paper's merchant on the player's own faces and cards, which removes the luck. The far-sighted merchant who refuses shifty faces under the half-strong court to protect the port earns less (245) than the paper's merchant (255): one merchant in ten cannot save the port, as the paper's logic requires.

What it changed.

1. *The representative merchant was tried and dropped.* With the player as the only merchant (or all merchants doing as the player does), refusing shifty faces under the half-strong court keeps the port honest and beats the paper's merchant by a wide margin. That is a finding of the design (one merchant owns the market and pays for the future), not of the paper, whose first movers are many. So the player is one merchant of ten.
2. *Any gap moved the port.* With "the kind that earned more gains one", a single cautious merchant under the strong court (the steady-only player) crowded honesty in, which Proposition 2 rules out. The switch now needs a clear gap: 2 coins a meeting.
3. *The experiment's 20¢.* With a cheated merchant keeping 2 coins (a = .3), careless trust under the weak court costs little and the trust-everyone player nearly ties. The cheated merchant now keeps nothing (a = .5); the schedule's three courts still fall in the paper's three regimes.
4. *Twin ports, side by side*, were tried first: the half-strong port's decision died after its first season and was tapped through for five more. Replaced by one port whose court weakens, which also follows the experiment's design.
5. *Three faces a season*, not one: one meeting a season made the coins pure luck.

The reckless concept in numbers: under the half-strong court a crook earns about 18 coins a meeting against an honest skipper's 15, under the weak court about 11 against 14; "be what the court rewards" wins, and is read off after one season of each. The runner-up in numbers (expected cents in Room 2): trust every round 697¢, never 450¢, the best possible 731¢, the blackboard rule (trust under the weak pile when last round's board showed more than one kept deal in seven) 672¢; the room's record decides, and the player's decision after round 4 is a one-line rule.

## 10. The pick, and why

**A.** It is the only concept in which the player makes the paper's crucial decision (the first mover's trust, whose carelessness or choosiness is the crowding mechanism) with something to lose, against a partner whose kind is hidden, while the population the paper is about visibly moves. It shows both sides of each court: the half-strong court's refunds and its drain, the weak court's losses and its recovery. The discovery lands inside the play (the lamps relight under the weaker court) rather than on the verdict.

Runner-up: **B**. Switch condition: if a skipper's look could not be read at a glance at phone width, or the season's port report could not be made legible in a picture, B (one bit a round against real people) would be built instead.

Author test: Steffen can play his own first mover and watch Proposition 2 unfold around him, or try to beat it by starving the crooks under the half-strong court and see from the report why one merchant in ten cannot. The ghosts replay the discussion's "more law or less law" comparison; the last chart is his own 1999 rooms. The one thing he may not have seen: with noisy looks the weak port stops short of all-honest, because at nine lamps a shifty face becomes worth trusting and crooks creep back (Appendix A's caveat, made visible).

What the reckless concept would have given: the view from inside the crowd, the player's own character bending to the court, as Table 7's 33 did. Given up because the choice is one bit read off the screen, and because the paper's preferences adapt without being chosen.

## 11. The shape

One port, eight seasons, the court weakening twice: strong for one season, half-strong for three, weak for four. What asked for it: the experiment's design (a history under one court, then the weak court, unannounced; Table 3) and Proposition 2's three regimes in one life. The strong season teaches the loop safely and shows the first regime (everyone delivers, nobody switches); the half-strong seasons show crowding out; the weak seasons show crowding in. Three faces a season. Score: coins, the first mover's own payoff. No presets. The port number (the seed) is shown; a second game is a new port. The verdict is reached once.

## 12. Controls, mechanism, feedback, moment

- **Controls.** Three face cards; tap to hand a crate (trust) or take it back. Sail.
- **Mechanism.** Ported contract game in coins (5 each if no deal; 15/15 delivered; 15/12 runaway caught; 0/25 runaway gone). Honest skippers always deliver; crooks run iff running pays them (iff the court catches fewer than about 77 in 100). Looks: honest 70% steady, 25% unsure, 5% shifty; crooks 5/25/70. The nine other merchants trust a face iff its expected value, with the port's honest count as prior, beats 5 coins. Each season every skipper meets three merchants. After the season each kind's average take per meeting (rounded) is compared; if one kind earned at least 2 coins more, one skipper of the other kind switches.
- **Feedback.** The card flip for each runaway (the court's instrument, watched one case at a time); the coin purse (the counter, in the aim's units); the port report as a picture: thirty crates in a grid coloured by fate, two bars for the kinds' earnings, one lamp lighting or going out.
- **Moment.** The first relit lamp under the weakest court (season 5 or 6), and the line after it: merchants turned choosy, crooks got few crates, honest skippers got the work.

## 13. The look

**Register: shadow theatre** (Drawn family): cut-paper silhouettes in the manner of a 1920s silhouette film, on a night harbour. The paper's world has no picture of its own; the setting is ours (merchants and carriers, after the paper's contract examples and the medieval trade it cites), and night because honesty is drawn as lamplight.

- Palette: indigo night `#161b38`, paper black `#09090f`, lamp gold `#ffc24b`, card red `#d8432e`, bone `#efe4cc`.
- Type: Limelight for display (a marquee face from the same decade), Alegreya Sans for text; both embedded.
- Buttons: black cut-paper tickets with a bone edge and a notched end; Sail is a wide ticket.
- **The one visual rule:** everything solid is a flat black cut-out; colour comes only from light and cards. Gold lamplight means honest; red and bone are the court's cards.
- Play screen: the top line (season, the one thing to do, coins); a strip with the judge's fanned deck (red cards and black cards, counted) beside the lamp board; three large face cards (eyes in bone: steady round eyes, unsure eyes glancing aside, shifty slits; the word under each); the four outcomes as a compact key; Sail. Each picture answers one question: how often does the court catch a runaway (the deck), how honest is this port (the lamps), who is asking (the face), what can happen to my crate (the key).

## 14. What is cut

The 1999 rooms as playable partners (they appear on the verdict); the Harvard sessions; the fixed-pair session and its end-game effect; the regression (Table 6); a long strong-court regime (one season shows it); the conformity term of Appendix B; perfect type recognition (three noisy looks instead); costs of enforcement; the player's own character; the post-Soviet discussion (About only).

## 15. Divergences

- **Clock.** Eight seasons; in each, every skipper meets three merchants. The experiment: nine rounds, one meeting each.
- **Payoffs.** Coins are the experiment's cents divided by ten, except that a cheated merchant keeps 0 instead of 2 (a = .5, not .3), so careless trust under the weak court visibly costs. With b = 1 and c = .3 the thresholds are .33 and .77, and the courts .9, .5, .1 (Table 3's values) fall in the paper's three regimes.
- **Signals.** Three looks with fixed odds instead of perfect recognition (Props. 1–2) or a normal signal (App. A).
- **Crowding.** One skipper a season switches to a kind that earned at least 2 coins a meeting more, on what happened. Growth-monotonic, as Prop. 2 and App. B require; the threshold and the size are ours.
- **Population.** Ten skippers, six honest at the start; ten merchants; the player is one of them; the other nine are the paper's first movers with the honest count as their prior (App. A). The lab's first movers were not exactly that (Table 6).
- **Schedule.** Strong 1, half-strong 3, weak 4: ours, after Table 3.
- **What the merchants know.** The port's honest count is public; individual kinds are not. The theory gives first movers full recognition; the lab gave them only last round's aggregate.

## Mechanism kind and claim boundaries

**Ported, with toy pieces.** The game runs the paper's contract game (Fig. 1) with the experiment's payoffs in tenths of a cent (a = .5 instead of .3), its two types and Proposition 1's thresholds; the other nine merchants are the paper's first mover with a noisy signal (App. A); the switching rule is growth-monotonic as Proposition 2 and Appendix B require. Toy: the three looks and their odds, ten skippers and ten merchants, three meetings a season, the schedule, the 2-coin threshold and one switch a season.

- **Demonstrates:** in this model, a half-strong court lets crooks out-earn honest skippers (everyone trusts, a runaway pays back half the time) and a weak court reverses it (first movers turn choosy); a single merchant in ten cannot stop the drain.
- **Assumes:** the paper's payoffs and types; our looks, informative enough to tell the kinds apart; our switching rule.
- **Establishes (the paper):** Propositions 1 and 2, their survival under informative noisy signals and their reversal under uninformative ones; what 154 subjects did in 1999. Not that real institutions work like the model; the game's outcomes are no evidence for the claim.

Discoveries and where they come from. The V (drain under half, recovery under weak) follows from the paper's mechanism and survives every designer's choice tried (switch gap 1 to 3, two switches a season, start 4 or 8 honest, a = .3, two or four meetings, sharper looks). It does not survive blurry looks: the recovery shrinks as the looks blur and reverses when they say nothing. That is the paper's own Appendix A condition, and the game says it in play, on the report where the first lamp relights, and again on the verdict. "One merchant cannot save the port" follows from many first movers, the paper's setting; the representative-merchant version, where it could, was dropped (section 9). The coin comparison against the paper's merchant on the same faces is a design choice to remove luck from the verdict; the paper's merchant is the paper's first mover.

## Calibration plan and result

Plan (`calibration.js`, run by `build.py`, which refuses to build on a failure; result in `calibration-result.txt`):

1. Payoffs: Fig. 1's conditions (b < 1 + a, a ≥ c, ac < b) for a = .5 and for the experiment's .3; with a = .3 the coins equal Appendix C's cents / 10 exactly; the game's coins equal 5 + 10 × Fig. 1.
2. Proposition 1 on a grid of 1001 values of p: an M breaches iff p < b/(b + c) = .77; a first mover enters against a known M iff p > a/(1 + a) = .33 and always against a known H; Table 3's courts fall in the three regimes.
3. Proposition 2: expected earnings by type under perfect recognition (high: equal; medium: M 1.35 > H 1; low: M 0 < H 1), exact; and the mechanism with perfect looks under each court held for eight seasons: never a switch, monotone decline, monotone rise (200 seeds each).
4. Appendix A: the game's looks under each constant court (none, out, in); uninformative looks under the weak court reverse the result.
5. The game's schedule: the V over 500 random seeds, and its robustness to ten designer's alternatives; a ladder of seven looks from sharp to blind.
6. The 1999 data, directions only: the ordering of kept deals in rounds 4–9 across the three Berkeley rooms (Fig. 2 from Table 4) and a rising performance rate under the weak court (Table 5); Table 4's transcription sums.
7. The deal: share of seeds passing the floor; dealt seeds keep the average path within half a skipper of all seeds; obvious mistakes still cost on dealt seeds.
8. Determinism; faces shown equal faces played; replay of the player's rule gives the player's coins; the verdict's paper's merchant equals the player's coins when the player plays his rule; the ghosts branch lamp for lamp from the player's port; under the made-strong ghost nobody switches; ghosts order weak > strong > half.

Result: all 46 checks pass. Numbers worth knowing: the V appears in 98% of random seeds; 59% of seeds pass the floor; the paper's merchant under the weak court trusts steady faces from 1 lamp, unsure from 3, shifty from 9 (which is why the weak port stops short of all-honest); the model's port recovers faster than the lab's rooms did (kept-deal share in rounds 4–9: model .81 / .72 / .53 against the rooms' .52 / .32 / .13, same order), because its first movers are choosy from the first weak round. The game shows the real rooms as they were and says so.

## Build log

1. `mechanism.js` ported from the rough simulation (sim5), with every parameter in `CONFIG` tagged; per-season draws fixed by port number and season so the verdict's comparisons hold faces and cards constant.
2. Calibration, first run: two failures. Blurry looks (.55/.30/.15) killed the recovery: kept as the paper's App. A condition, replaced by a ladder check, and said in play. The floor (a shifty face in seasons 1 and 2, the V with the paper's merchant) rejected 59% of seeds: relaxed to a shifty face in season 1 and one anywhere under the half-strong court, and the check now asks that the floor does not reshape the average path (it doesn't: within .2 of a skipper).
3. Headless loop (`loop.js`, `loop-log.txt`) read as a stranger: the report as a sentence of counts could not be checked against the switching rule. It became a picture: every meeting as a square grouped by kind, with what it paid the skipper, and the two averages.
4. Skin, first screenshots: Sail fell below the fold on season 1 (captions cut, cards shorter); the display face's zero reads as a half moon (numbers moved to the text face); one hat drawing could read as national costume beside the shifty eyes (replaced by a bowler; shifty became heavy lids and a side glance); the crate read as an envelope; the "your meeting" marker was lamp gold (made bone: gold means honest only); a typed port number was shifted by the deal (fixed).
5. Full session (`session-test.js`): no errors, no horizontal scroll, Sail never below 619 px of 700, How to play opened mid-season and returned with the choices kept. It showed the verdict's ghost lines starting from a different path than the player's own port; the ghosts now branch from the player's port at the season the court turned weak, with a calibration check.
6. Session length: about 40 s of animations and taps per game in the machine session; with reading, an estimate of 5 to 8 minutes, not yet measured on a person.
