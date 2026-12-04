# Seed on Credit — design memo

Second build of this paper. The first, *Court Days* (a magistrate setting how many days the court sits, a town of builders evolving under it), is in `previous/`. This build was designed from the paper, not from that memo, and sits in a different seat: the player is now the paper's first mover, the one who has to decide whom to trust, and the law is the weather.

## 0. Given

SH. Mine: the game carries Steffen's signature and the counter. Title: substance. Nothing else added; every other choice is the engine's.

## 1. Paper

Bohnet, Iris, Bruno S. Frey and Steffen Huck (2001). More Order with Less Law: On Contract Enforcement, Trust, and Crowding. *American Political Science Review* 95(1): 131–144. doi:10.1017/S0003055401000211. Read online at Cambridge Core: https://doi.org/10.1017/S0003055401000211. Available to the build: the PDF only (publisher's typeset text, legible throughout; no code, no data beyond the tables). Every number used is from typeset text or a table; nothing is read off a figure except the shape of Figure 2, which is not used.

## 2. What the paper hands over

A **model**, primary (pp. 133–136): the contract game. Player 1 trusts or not; if she trusts, player 2 performs or breaches; if he breaches, a chance move holds him liable with probability *p*. Payoffs relative to no contract: (1, 1) on performance; (1, 1−c) when a breach is punished; (−a, 1+b) when it is not. Two types of player 2: *M* (money only, breaches whenever p < b/(b+c)) and *H* (honest, never breaches). Three regimes of *p*: high (everyone performs), medium (M breaches, trusting still pays), low (M breaches, trusting an M does not pay). Then a crowding dynamic: the type whose average earnings are higher grows (Appendix B shows this behaves like replicator dynamics). Proposition 2: no crowding in the high regime, honesty crowded out in the medium one, crowded in in the low one. Appendix A extends the first mover to an imperfect signal of the partner's type: she enters iff the signal is good enough.

An **estimate**, secondary (pp. 137–141): a laboratory experiment with a = .3, b = 1, c = .3 and p ∈ {.1, .5, .9}, nine rounds, random matching, the first three rounds varied across sessions and the last six at p = .1. Performance under the weak court rose from .41 to .77 (Table 5); 33 of 69 second movers switched from breach to performance under the weak court and none switched back (Table 7); fixed pairs showed the usual end-game collapse (Table 4, session 4).

The design varied *p* at three points and the history before the low-p phase; it held the payoffs, the group size and the information fixed; and it explains its result by crowding: under the medium court first movers enter with anyone, so honesty does not pay and withers; under the weak court they enter only with partners who look honest, so honesty pays and spreads. That explanation is the map of the larger world the game plays in: what happens when the first mover is one person who can be as careful or as careless as she likes, under any court, with a town that answers.

## 3. The discovery, and its kind

**A counterintuitive result**: more law is not more order. A court that enforces half the time is the worst of the three, because it makes trusting cheap, and cheap trust makes honesty unprofitable. A court that hardly enforces at all forces people to be careful about whom they trust, and that care makes honesty pay, so it spreads. Behind it, **a mechanism made intelligible**: the first mover's carefulness is the channel; the law works on behaviour by working on preferences through it. And **history dependence**: the same court produces different towns depending on what came before.

## 4. The core narrative

A merchant gives out seed in spring and is paid at harvest, if the farmer pays. Some farmers always pay. Some run with the harvest money when running pays. The town has a court; when it sits, a runner is caught and made to pay. One year the court sits every day, and everybody pays, because running would be caught. Then the court is cut to half its days. Now the runners run, and are caught only half the time, but giving seed to anyone still pays the merchant more often than not, so the merchant stops looking at who she lends to. The runners do better than the honest farmers, and over the winters the town copies them: more farms run. Then the court is cut again, to almost nothing. Now the merchant has to look hard at every name before she lends. Only the farms with a good name get seed; running farms get nothing. The honest farms do better, and over the winters the town copies them. With almost no court, the town turns honest.

## 5. Who lives in the paper, and who could stand outside it

- **The first mover** (house owner, lender, voter, principal): decides whether to trust, knowing the partner's type or a noisy signal of it. Controls: enter or not; with signals, a threshold (Appendix A's s̄). Could anticipate: who will perform, and what her own trust habit does to the town.
- **The second mover** (contractor, borrower, politician): performs or breaches. Controls: that. A type, not a choice, in the long run.
- **The court / the state**: sets *p*. Controls: enforcement and its cost ("increasing p costs resources"). Anticipates: how trust and trustworthiness answer.
- **The population**: nobody's seat; it copies success.
- **The experimenter**: chose the schedule of regimes to create histories.
- **Outside the paper**: a seed merchant in a farming town (the paper's own examples are microfinance, house owners and contractors, voters and politicians); a mafia boss selling protection where the court does not (p. 133); a quartermaster; a bazaar trader selling on credit.

## 6. The aim and the verdict

Aim, as the player reads it: **End nine seasons with the fullest purse you can.**

Verdict, as the end screen carries it: the purse against the most a merchant could expect from the best fixed bar for each court; then what became of the town in words (how many farms keep their word at the end, and when it turned); then, side by side, what the player did and what the paper found: when the court was cut to half, did the player keep lending to everyone, and did the town rot; when it was cut to nothing, did the town turn honest; and the paper's own sentence: in the lab, under the weakest court, performance rose from about four in ten to nearly eight in ten, and a third of the second movers switched from breach to performance with none switching back.

## 7. Three concepts

**A. The merchant (agent, first mover; strategic).** You give seed on credit to twelve farms. Each spring every farm comes with a reference, a position on a line from bad name to good name, which is noisy. You slide one bar along that line: every farm above it gets seed. At harvest keepers pay, runners run if the court is weak enough, and the court catches runners on the days it sits. Over winter the kind that earned more per head wins a farm or two. The court is cut twice during the game and you are told when. Deliberation: where to put the bar this spring, given this court and this town; whether to take easy money under the half court and feed the runners, or turn farms away now and keep the town honest; and under the shut court, how strict is too strict. Discovery: the town turns on your own carefulness; the half court made you careless and the town rotted; the shut court made you careful and the town turned honest. Fun: anticipation (harvest), agency (the bar decides), discovery (the winter line), mastery (a second game screens earlier). Replay: screen from the first spring, or play the lazy merchant to the end and watch the purse go negative; a different history each time.

**B. The treasurer (controller; challenge).** You set how many days the court sits each season, from a purse, and the town plays the paper's game under it and evolves. This is the seat of the previous build, and the obvious one: the player's lever is the paper's *p*. Deliberation: pay for days or not. Discovery: the middle setting is the worst. Its weakness: the control that matters (whether lenders screen) is not in the player's hand; the player buys a regime and watches a table; the nonmonotonicity is found by trying all three settings, which is the paper's comparison as a menu.

**C. The runner (agent, second mover; strategic) — the reckless one.** You are one farm that will run whenever running pays. Each season a merchant offers seed or not, by the town's trust habit, which depends on the court; you run or pay; the court catches or not; honest neighbours get the work you lose. The finding from the villain's seat: your best world is the half court, and the shut court starves you. Written out in full below (section 8); it loses because after the second season there is nothing left to decide: under the half court you run, under the shut court you are never offered seed, and the game becomes a watching.

## 8. The first five minutes

**A, the merchant, by its advocate.** Minute one: a seed packet. "Give seed in spring. Be paid at harvest, or not." Three lines of what the hands do; the aim on its own line; Begin. Spring 1: a card says the court sits nine days in ten, so running does not pay and every farm pays. Twelve seeds on a line from bad name to good name; a bar at the bottom end; "everyone above the bar gets seed". I slide the bar to see seeds fade out and back; I leave it at the bottom. Give out seed. Harvest: every seed turns green, +120, and I grin: easy. Winter: keepers earned 10 a head, runners 10 a head, nobody switches. Minute two: Spring 2, a red card: the court is cut, five days in ten; runners will run and be caught half the time. I look at the line: six seeds on the right, four on the left, two in the middle. I wonder what a runner costs me (the card says: caught, I get my 10; not caught, I lose 3). I think: lend to everyone, it still pays. Harvest: four red seeds, two with a court stamp; +84. Winter: runners earned 13 a head, keepers 10; one keeper farm turns runner. I frown at that line. Minute three: Spring 3. Five keepers, seven runners. Now the decision: everyone again (more coins now, more runners next year), or the bar at the middle (fewer coins now, the keepers win the winter). I put the bar just under the middle. Harvest +70; winter: keepers 9 a head, runners 6, one runner turns keeper. Minute four: Spring 5, a black card: the court is shut, one day in ten; a runner now costs me money. The town is five and seven. I have to turn away most of the line, and I agonise over the two seeds in the middle. Harvest: +28, one red seed; winter: keepers 8 a head, runners 2, two runner farms turn keeper. Minute five: the town is turning in front of me, with no court at all, and my purse is growing again. Spring 8: nine keepers; I lend to almost everyone and almost everyone pays.

**B, the treasurer, by its advocate.** Minute one: a purse of coins and a court with ten day-boxes; tap days on. "Builders who got work are copied." I buy five days, the paper's middle, a sensible compromise. The season runs: contracts, breaches, a few caught; the town shifts. Minute two: I buy five again; it shifts again, the wrong way; I buy nine, it stops shifting but the purse is empty. Minute three: I try zero days, expecting ruin, and the town recovers. The discovery lands at minute three, but only because I tried all three; a player who buys nine every season learns nothing and ends rich. And at every press I am thinking "which of three settings", never "whom do I trust".

**The pick's dullest minute.** Spring 1 under the full court: the card says everyone pays, and the bar stays at the bottom; a press without a thought. That is why there is one such season, not two: it teaches the loop and the control at no risk and sets the belief (more court, more order) that the rest of the game tests. By Spring 2 every press has a question in it, and the question changes with the court and the town.

**The hybrid.** B's decision (how much law) is not the player's in the paper's story; A's hands (the bar) carry A's own decision (how careful). No hybrid needed.

## 9. Playing it in numbers

Mechanism written as plain functions (`mechanism.js`), run headless with `numbers.js` over 400 seeds per way of playing; full log in `numbers-log.txt`. Town of twelve, six keepers at start; schedule full, half ×3, shut ×5; references at .68 (keepers) and .32 (runners) with noise .16; the kind that earns more per head over the whole town wins one farm, two if it earned twice as much.

| Way of lending (bar under full, half, shut court) | Purse | Keepers at end | Income by season |
|---|---|---|---|
| Lazy: bar at bottom all game (0, 0, 0) | 321 | 0 of 12 | 120 81 76 70 20 3 −11 −19 −19 |
| Physics: lend whenever a loan pays now (0, 0, .5) | 635 | 11.1 | 120 81 76 70 28 43 58 72 86 |
| Lazy, then panic (0, 0, .7) | 503 | 11.5 | 120 81 76 70 16 23 31 38 48 |
| Lazy, then very strict (0, 0, .9) | 368 | 6.7 | 120 81 76 70 4 3 4 4 5 |
| Careful under the half court (0, .5, .5) | 840 | 12 | 120 56 70 84 98 101 103 104 103 |
| Careful, strict when shut (0, .5, .6) | 736 | 12 | 120 56 70 84 78 80 82 83 82 |
| Cautious: only the surest, all game (.7, .7, .7) | 430 | 12 | 28 35 44 53 54 54 54 54 53 |
| Middle bar never moved (.5, .5, .5) | 835 | 12 | 61 72 86 98 103 103 104 105 103 |
| Nobody (1, 1, 1) | 15 | 8.6 | — |
| **Best fixed bars, lend to all under the full court (0, .5, .3)** | **891** | 11.2 | 120 56 70 84 111 110 110 110 110 |

What it says. The lazy merchant, the paper's medium-court first mover, earns most in the first two half-court seasons (81 and 76 against 56 and 70) and loses the town: by the time the court is shut every farm runs and the purse shrinks every season. So laziness is tempting for exactly two seasons and the cost arrives inside the half-court phase (season 4: 70 against 84) and then crushingly. The strict merchant under the shut court (bar .7 or .9) turns away keepers, so honesty pays less and the purse starves: the paper's Appendix A point, that the signal has to be good enough and the bar not too high. Between them, the careful merchant screens under both weaker courts and ends with an honest town and a purse near the best. The ways of playing spread over a factor of sixty, and each wrong way is wrong for a reason the paper names.

What it changed. (1) A constant middle bar scored near the best, so the bar does not keep its setting: it starts at the bottom every spring, where leaving it alone is the lazy merchant. (2) The best fixed policy with a free bar under the full court screened even there (bar .3, 910 coins): turning away bad names while every farm pays still breeds keepers for later. The paper's first movers never do that (Proposition 1: everyone enters), and lending to all under a full court is the sensible press, so the yardstick fixes the full-court bar at the bottom and searches the other two; a player who screens from the first spring can beat the yardstick by about twenty coins, and the verdict says so if they do. (3) The full court was two seasons; the second taught nothing, so it is one.

Robustness, from the second half of the log. The order lazy < strict < physics < careful < best holds at noise .12, .16, .20 and .24, with eight or four keepers at the start instead of six, and with a one-farm copying rule. The town rots under lazy lending at the half court and turns under careful lending at the shut court in all of them; only the size of the purse moves. The direction of crowding under each court is the paper's (checked in `calibration.js`); its speed, the references and the twelve-farm town are the game's.

## 10. The pick, and why

**A, the merchant.** It puts the player in the seat where the paper's mechanism actually runs: the first mover's carefulness is what crowds honesty in or out, and the game makes the player be careful or careless with their own hand and shows the town answer. Every spring after the first has a decision whose two branches the paper describes (lend to all and feed the runners; screen and feed the keepers; screen too hard and starve the keepers). The nonmonotonicity is produced, not announced: the player sees the town rot under the half court and turn honest under the shut one, both from their own bar.

Runner-up: B, the treasurer. Switch condition: if the cold reader cannot name a press they had to think about at the bar (if the bar reads as "obviously the middle" every season), the decision is not alive and the lever should be the law.

What the reckless concept would have given: the finding from the villain's seat, and a play screen with almost no words (offer, run, caught). It was given up because its walkthrough has no third decision: after one season under each court, the runner's move is read off the court card.

## 11. The shape

Shape of play in a sentence: nine springs, one bar each, with the court cut twice between them, so that the player lends under all three courts in turn and carries each court's town into the next. What in the paper asked for it: the experiment's design (a regime history, then the low court for the rest; nine rounds), and the discussion's claim that the total crowding history matters.

Nine seasons (the paper's nine rounds). Season 1 under the full court: the loop and the control, no risk. Seasons 2–4 under the half court: the temptation and the rot. Seasons 5–9 under the shut court: the forced care and the turn. Order chosen so the belief "more court, more order" is confirmed first and then undone twice. No presets; one path per game; the seed is shown and replayable. Three steps per season (set the bar and give out seed; harvest; winter), each at rest, with a press between, because the harvest is the merchant's outcome and the winter is the paper's, and run together the player misses the second. Score: the purse, in coins, which is the aim's unit.

## 12. Controls, mechanism, feedback, moment

**Control:** one bar on the reference line, a slider from bad name to good name, starting at the bottom every spring. Touching it previews, on the line, which seeds are in (solid) and out (hollow), and the count: "9 of 12 get seed". Nothing about how they will behave. Then one button: Give out seed.

**Mechanism:** the paper's contract game at a = .3, b = 1, c = .3, in coins ×10: a farm that pays gives +10 to the merchant and keeps +10; a runner caught gives the merchant +10 and keeps +7 (he pays the costs); a runner not caught costs the merchant 3 and keeps 20. Runners run when the court sits fewer than eight days in ten (p < b/(b+c) = .77), so under nine days they pay. The court catches a runner on the days it sits (p = .9, .5, .1). Over winter, per-head earnings of each kind across all twelve farms (a farm turned away earned nothing) are compared; the kind that earned more wins one farm, two if it earned at least twice as much per head.

**Feedback:** the fill and the reveal. At harvest the seeds the player included turn, one by one: green (paid), red (ran), red with a court stamp (caught); the income sum is shown in the rule's words. At winter, two per-head sums and the farms that switch, drawn as the town line changing colour. The purse is the counter.

**Moment:** winter after the first half-court season: "runners earned 13 a head, keepers 10; one keeper farm turns runner", with the town line changing under the player's eye, from the player's own lend-to-all. And its mirror in the first shut-court winter: "keepers 8 a head, runners 2; two runner farms turn keeper".

## 13. The look

**Register:** Clean, a seed packet. Where from: the game's world; a seed merchant's packet is cream paper printed in two inks, with a condensed capital for the variety name, a ruled line, a stamp, a tear line. The paper's own object (a game tree) has no picture; the data have a lab; the translated world supplies the picture.

**Palette:** packet cream (#F2E8CF), ink (a brown-black, #2B211A), seed green (#2E6B3B), poppy red (#C9412B), coin ochre (#D9A441). Nothing else.

**Type:** Oswald 500 and 700 (variety name, headings, buttons, the court card), Spectral 400, 400 italic and 600 (text, sums, the signature). Both embedded as data from the repository's font folders.

**Buttons:** a packet label: cream, a 2 px ink border, condensed capitals, a hard ink underline when pressed; the main button of each screen is ink-filled with cream capitals. No shadow, no rounding beyond 2 px.

**The one visual rule:** one printed line. Every farm is a seed on a single ruled line from bad name to good name, and the bar is the only thing on that line the player can move; everything the game says about a farm (included, paid, ran, caught, turned away) is said by what its seed looks like on that line, and nothing is said about a farm anywhere else.

**What the player looks at on the play screen:** the court card (ten day-boxes, the sitting ones filled; answers "how strong is the law now?"); the line with twelve seeds and the bar (answers "who gets seed?"; then "who paid?"); the town line, twelve small farm marks in green and red (answers "which way is the town going?"); the purse (answers "how am I doing?"). Four things, large.

## 14. What is cut

The fixed-pair session and its end-game effect (Table 4, session 4). The regressions (Table 6). Appendix B's stochastic preference model beyond its direction. The cost of running a court (p. 137): the court is not the player's to pay for. The paper's many first movers: here there is one, the player, whose bar is the town's whole trust habit. Perfect type recognition: the player sees references, Appendix A's imperfect signal, because a perfect signal leaves nothing to decide.

## 15. Divergences and inventions

- **Clock.** Nine seasons = nine rounds; one full-court season (the paper's sessions ran three varied rounds) because a second taught nothing.
- **The town of twelve** and its **copying rule** (one farm, or two) are invented: the paper's population is large and its dynamic is a growth-monotone process; the direction is the paper's, the pace and the discreteness are ours.
- **References** on a 0–1 line, keepers at .68 and runners at .32 with noise .16, are invented in the shape of Appendix A's signal (type + normal noise).
- **The merchant as the only first mover.** In the paper many first movers each decide; here one bar is the whole trust habit of the town. This is what makes the player's carefulness the crowding channel.
- **Per-head earnings over the whole town**, realised rather than expected, decide the winter: one set of books, what the player watched is what counts; the paper compares expected averages.
- **The yardstick** (best fixed bar per court, lending to all under the full court) is ours.
- **The schedule** of cuts is ours; the paper's subjects were not told the regime would change, and the player is told only when it happens.
- **Coins ×10** so that −3 and +7 are whole numbers.
- **Names:** keepers and runners for H and M types; the court's days in ten for p; seed on credit for the contract.

## 16. Mechanism kind and claim boundaries

**Extended, on a ported core.** The contract game, its payoffs, the two types and their thresholds, the three courts and the direction of crowding under each are ported from the paper (Figure 1, equations 2–3, Propositions 1–2). The town of twelve, the references, the winter rule, the schedule, the single merchant and the yardstick are the game's.

- The game **demonstrates** that under the paper's payoffs a lender who lends to everyone when the court is middling feeds the runners and a lender who screens when the court is weak feeds the keepers, and that the town answers either way.
- The game **assumes or invents** the pace of copying, the noise of references, twelve farms, nine seasons in this order, and one lender whose bar is the whole town's trust habit.
- The paper **establishes** Propositions 1 and 2 for its model, and in the laboratory, at p = .1 after varied histories, a rise in performance from .41 to .77 over six rounds and 33 of 69 second movers switching from breach to performance with none switching back. It does not establish how fast a real town turns, nor what a single lender's screening does.

Discoveries the game stages: the rot under the half court and the turn under the shut court are the paper's (direction); that screening even under the full court breeds keepers is the game's, and the About screen says so; that too strict a bar starves the purse is the paper's Appendix A in the game's numbers.

## 17. Calibration plan

`calibration.js` checks, in Node, against the paper:

1. Thresholds: b/(b+c) = .769 and a/(1+a) = .231 (equations 2 and 3) to ±.001; runners run at p = .5 and .1 and pay at p = .9 (Proposition 1).
2. Payoffs: paid (10, 10), caught (10, 7), ran (−3, 20) equal Figure 1 × 10, and equal the experimental cents of Appendix C less the 50-cent outside option, divided by 10 (150/150, 150/120, 20/250 against 50/50).
3. Expected earnings per contract: a lent runner under the half court earns 13.5 against a keeper's 10 (Table 1's column-2 logic); the merchant's expected gain from lending to a runner is +3.5 under the half court and −1.7 under the shut one (equation 3's sign).
4. Tables 1 and 2 recomputed from the mechanism's payoffs and thresholds with the paper's perfect-signal entry rule: 1.7, 2.35, 1.35, 2 and 0, 1, 1, 2, to ±.001.
5. Crowding direction (Proposition 2), Monte Carlo over 300 seeds with the schedule replaced by nine seasons of one court: full court, lend to all, keepers unchanged; half court, lend to all, keepers fall; shut court, perfect screening (noise set to 0, bar at .5), keepers rise to twelve.
6. The draw's shape over 2,000 springs: keeper references mean .68 ± .01 and runner .32 ± .01, sd .155 ± .01 (clamping shrinks it a little); about one farm in eight on the wrong side of the middle; the court catches at p ± .02 over 5,000 draws per court.
7. Replay: the same seed and bars give the same history; different seeds differ.
8. Extended sense checks, not against the paper: under the physics policy the mean repaid share rises every season of the shut court; under lazy lending the mean keepers fall every season of the half court; the paper's Table 5 rise (.41 to .77) has the same sign.

## 18. Calibration result

43 of 43 checks passed (`calibration-result.txt`):

```
Seed on Credit — calibration against the paper

ok   eq. 2: runner breaches if p < b/(b+c) = .769  [0.7692]
ok   eq. 3: trusting an M pays if p > a/(1+a) = .231  [0.2308]
ok   Prop. 1: at p = .9 runners pay
ok   Prop. 1: at p = .5 runners run
ok   Prop. 1: at p = .1 runners run
ok   regimes carry the experiment's p = .9, .5, .1 (p.137)
ok   Figure 1 (T,P): (1, 1) × coin  [10,10]
ok   Figure 1 (T,P̄,L): (1, 1−c) × coin  [10,7]
ok   Figure 1 (T,P̄,L̄): (−a, 1+b) × coin  [-3,20]
ok   Figure 1 (T̄): (0, 0)
ok   Appendix C: TP 150/150 → (+100, +100)/10
ok   Appendix C: caught 150/120 → (+100, +70)/10
ok   Appendix C: not caught 20/250 → (−30, +200)/10
ok   experiment's a = .3, b = 1, c = .3 (p.137)
ok   half court: a lent runner expects 13.5 (p(1−c)+(1−p)(1+b) = 1.35, p.135) vs keeper 10  [13.50]
ok   half court: lending to a runner expects +3.5 for the merchant (p − a(1−p) > 0)  [3.50]
ok   shut court: lending to a runner expects −1.7 for the merchant (< 0, eq. 3)  [-1.70]
ok   full court: a lent runner pays, expects 10 = keeper (no crowding, Prop. 2)
ok   Table 1 (medium p): M vs M = 1.7  [1.700]
ok   Table 1 (medium p): M vs H = 2.35  [2.350]
ok   Table 1 (medium p): H vs M = 1.35  [1.350]
ok   Table 1 (medium p): H vs H = 2  [2.000]
ok   Table 1: M strictly dominates (ESS M)
ok   Table 2 (low p): M vs M = 0
ok   Table 2 (low p): M vs H = 1
ok   Table 2 (low p): H vs M = 1
ok   Table 2 (low p): H vs H = 2
ok   Table 2: H strictly dominates (ESS H)
ok   Prop. 2, high p, lend to all: keepers unchanged at 6 after nine seasons  [6.00]
ok   Prop. 2, medium p, lend to all: honesty crowded out (keepers fall well below 6)  [0.07]
ok   Prop. 2, low p, perfect screening: honesty crowded in (keepers rise to 12)  [12.00]
ok   references: keepers mean .68 ± .01  [0.681]
ok   references: runners mean .32 ± .01  [0.321]
ok   references: sd about .16 (clamped, ±.01)  [0.156, 0.156]
ok   about one farm in eight on the wrong side of the middle (10–16%)  [12.9%]
ok   court catches at p = 0.5 (± .02) over 5000 draws  [0.496]
ok   court catches at p = 0.1 (± .02) over 5000 draws  [0.103]
ok   same seed, same bars: same history
ok   different seed: different history
ok   nine seasons, full then half ×3 then shut ×5
ok   physics merchant: mean repaid share rises every shut-court season (paper Table 5: .41 → .77)  [0.77 0.87 0.92 0.95 0.98]
ok   lazy merchant: mean keepers fall every half-court season  [6.00 5.21 4.31 3.48]
ok   yardstick: best fixed bars lend to all under the full court and screen under the others  [{"full":0,"half":0.5,"shut":0.3} → 888]

43 of 43 checks passed
```

## 19. Build log

- **Mechanism, headless.** `mechanism.js` written as plain functions; `numbers.js` run over 400 seeds per way of playing (section 9). Two changes from the table: the bar starts at the bottom every spring (a constant middle bar had scored near the best), and the yardstick lends to all under the full court (a free bar there screened, which the paper's first movers never do). The full court cut from two seasons to one.
- **Calibration.** 43 checks: equations 2 and 3, Proposition 1 at the experiment's p, Figure 1 and Appendix C payoffs, the expected earnings per contract, Tables 1 and 2 recomputed from the mechanism's payoffs with the paper's entry rule, Proposition 2 by Monte Carlo under each court, the draw's shape over 2,000 springs, the court's catch rate over 5,000 draws per court, replay by seed, and the extended sense checks. All pass.
- **Loop on placeholder graphics.** `loop.js` prints a session screen by screen (`loop-log.txt`). Read as the stranger: the court's draw needed naming as chance on the court card (season 2 of seed 7 saw six runners and none caught); the verdict misjudged a merchant whose town was already honest when the court shut; both fixed in `screens.js`, the pure-text file of the screens' words that the page and the loop share.
- **Skin.** Seed packet: cream, ink, green, red, ochre; Oswald and Spectral embedded; packet-label buttons; one printed line with every farm a seed on a stem and the bar the only thing that moves. Screenshots at 380 px (`shots.js`, `session-log.txt`): the BAR label collided with "bad name" (moved to a flag at the top), the COURT tag was clipped (widened), the town row wrapped (marks shrunk), the paper's chart was empty (a duplicate id), the spring screen ran past 700 px (cards merged and tightened until the button sits on screen without a banner).
- **Text.** Every rule that moves a number is shown as a sum: the harvest line, and after the first cold read, each kind's winter sum. No decimals except the per-head coins, which are the rule's own quantity. How to play written last from the finished screens.
- **Self-review from screenshots.** The aim is one line on the start screen; the end screen opens with the purse, the yardstick and the town's fate; every play screen's top line says what to do and, after a move, what happened and its sum.
- **Full session in a browser.** `shots.js` drives a nine-season game through the built page at 380 × 700 with the help page opened and closed mid-play and a replay of the same town: no errors, no horizontal scroll, the discovery reached.
- **Cold reads.** Two fresh agents, each with the HTML only (`cold-read.txt`). Reader 1 named springs 2 and 4 as presses to think about and the paper's finding correctly; its screen defects (above/right, the split stack, unexplained averages, the runner's 20 and 7, "stamp", "the second seat", "contracts") were fixed on the screens. Reader 2 named the winter press after the first shut-court harvest and spring 2, and the finding; three small defects fixed (word order of runner and head, the turned-away rule said on the spring screen, a larger tag); what remains is in the author-note. No third read.
