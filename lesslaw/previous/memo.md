# Court Days — design memo

A game built from Bohnet, Frey & Huck (2001), *More Order with Less Law: On Contract Enforcement, Trust, and Crowding*.

## 0. Given

Mine: Steffen's signature and counter in the footer. Substance title: the title names a thing from the game and no author. Nothing else added; every design choice left to the engine.

## 1. Paper

Iris Bohnet, Bruno S. Frey and Steffen Huck, "More Order with Less Law: On Contract Enforcement, Trust, and Crowding", *American Political Science Review* 95(1), March 2001, 131–144. DOI 10.1017/S0003055401000211. Read from the typeset PDF (14 pages: theory, crowding, discussion, experiment, three appendices). No code or data beyond the tables in the paper. Everything used is typeset text, not read off a figure, except Figure 2's efficiency lines, which are mentioned on the About screen only in words. Can be read at https://doi.org/10.1017/S0003055401000211.

## 2. What the paper hands over

**A model (primary, ported).** The contract game: a first mover trusts or not; a second mover performs or breaches; after a breach, chance holds the breacher liable with probability *p* (the enforcement level). Payoffs normalised: no contract 0/0; performed 1/1; breach held liable 1/(1−c); breach not held liable −a/(1+b), with a ≥ c, ac < b, b < 1+a. Two types of second mover: money types (M) who breach when it pays, and honest types (H) who never breach. First movers see the type. Proposition 1 gives three regimes: high p > b/(b+c), everyone enters and performs; medium a/(1+a) < p < b/(b+c), M breaches and first movers enter anyway; low p < a/(1+a), M breaches and first movers refuse M. Proposition 2 adds the crowding dynamic: the type whose average earnings are higher grows (Appendix B shows this follows from a stochastic model of preference adaptation). Medium p crowds honesty out; low p crowds it in; high p does nothing.

**An estimate (secondary, shown as a record).** Six lab sessions, 154 subjects, nine rounds; the first three under low, medium or high enforcement, the last six under low. Payoffs in cents: no trust 50/50; performed 150/150; breach caught 150/120; breach free 20/250; so a = .3, b = 1, c = .3; p = .1, .5, .9. Table 5: under low enforcement with random matching, the performance rate across rounds 4–9 was .41, .61, .63, .69, .67, .77. Table 7: of 69 second movers who met the low regime, 33 switched from breaching to performing and none switched back. Result 2: in the short run high enforcement is most efficient; in the medium term the low-p environment is; in the long run the differences fade.

## 3. The discovery, and its kind

**A counterintuitive result.** The folk belief: more law, more order. The paper: the relation is not monotone. A court that catches breachers *sometimes* is the worst of all, because first movers still find it worth hiring a cheat, cheats prosper, and honesty is bred out. A court that hardly ever catches anyone makes first movers refuse the cheats, so the cheats earn nothing and honesty is bred in — more order with less law. A strong court orders everything at once and changes nobody.

Secondary: a mechanism made intelligible (the crowding dynamic: who earns more becomes more common) and a trade-off the paper names but does not rank: more law is instant and costs resources; less law is free and takes time.

## 4. The core narrative

A town has ten builders. Some are honest and build the house they are paid for; some are knaves who take the money and run if they think they can get away with it. The town's magistrate decides how many days in ten the court sits. The more it sits, the more runaways get caught; every day costs a coin, and the purse is small. The magistrate expects: more court, more houses. What nobody expected: a court that sits half the days is worse than no court at all. With half a court, the house-owners still gamble on the knaves, the knaves run and come out ahead, and the honest builders start copying them. With no court, nobody hires a knave, the knaves earn nothing, and one by one they turn honest — for free.

## 5. Who lives in the paper, and who could stand outside it

- **The first mover** (the owner): decides whether to enter a contract, seeing the partner's type and the law. In the model the decision is a sum; under imperfect signals (Appendix A) it is a judgement.
- **The second mover** (the builder): performs or breaches; the M type by a sum, the H type never.
- **The law** (p): exogenous in the model, varied by the experimenter, and the thing the title is about. Whoever sets it is the controller.
- **The population**: types drift toward whichever earns more. Nobody chooses this (footnote 18).
- **The experimenter**: sets regime histories and reads performance rates.
- **Outside the paper**: anyone who sets how closely others are watched and pays for the watching — a headmaster, a kitchen's chef, a microfinance lender, a magistrate in a small town. The paper's own examples (Grameen, firms with low-enforcement cultures, the Sicilian mafia, Wintrobe's trust-based relationships in the former Soviet block) all have this shape.

## 6. The aim and the verdict

**Aim (the sentence the player reads):** *Get as many houses built as you can in six seasons.*

**Verdict:** houses built against the best possible in six seasons (found by search), in words; the town the player leaves (how many builders are honest, how many coins are left); then what the player did, named in the paper's terms (how many seasons of full court, of half-court, of no court, and what each did to the town), set against what the paper found; and the lab's own record in one line.

## 7. Three concepts

**A. The Magistrate** (Controller; Challenge). The player sets how many days in ten the court sits, each season, from a purse that refills a little. Ten builders are on screen with their kind visible (owners know who is who, as the paper's first movers do). Owners hire by the paper's first-mover sum; knaves run by the paper's second-mover sum; each runaway draws a card from a deck the player filled (the lab's own procedure, footnote 20); at season's end one builder copies the kind that earned more. *Deliberation:* how much court to buy this season, given the purse, the town, and what last season taught. *After:* owners hiring or refusing, builders building or running, cards turning, one tile changing colour. *Discovery moment:* the first half-court: the knaves get hired anyway, come out ahead, and an honest builder turns knave; or the first dark season: the knaves sit idle and one turns honest. *Fun:* anticipation (the cards), agency (the court setting is felt at once), discovery (the middle is poison), mastery (a second game alternates full and dark and never touches the middle). *Replay:* a different road: all-dark (the paper's "less law") against alternating (the paper's "more law" when it can be afforded).

**B. The Careful Owner** (Agent; Discovery) — runner-up. The player is the town's owners. Each season a builder comes with a reference (a noisy signal of type, Appendix A) and the player hires or refuses; the capital sets the law and changes it over the rounds as the experiment did. The player's own carefulness is the crowding mechanism: when the court is middling, hiring everyone pays, nobody looks at references, the knaves prosper; when the court is weak, only the well-referenced are hired, and honesty pays. *Deliberation:* is this reference good enough, given the law? *Discovery:* that the player stopped looking when the court got better, and the town went bad. *Fun:* perception and discovery. *Replay:* a different regime history.

**C. The Dial** (Controller; real time) — the reckless one. No seasons. The court is a dial from 0 to 10; the town runs continuously; the purse drains at the dial's rate and refills at a trickle; builders change colour as they copy; houses pile up. The player turns the dial while watching and finds the two thresholds by sweeping. *Deliberation:* when to turn up, when to let go. *Discovery:* sweeping through the middle and watching the town go brown. *Fun:* agency and discovery, strongly; anticipation weakly, since nothing is committed before it is seen.

## 8. The first five minutes

**A, The Magistrate (the pick), as its advocate.** Minute one: a white page of blue tiles. Ten builders, six in brown, four in blue; a line says the blue ones build and the brown ones run with the money if it pays. A purse of eight coins. A row of ten day-tiles with a court on each, all unlit, and a label: "the court is shut: 0 coins, catches nobody." I tap tiles: five light up, "5 days in 10: 5 coins, catches a runaway 5 times in 10." I think: half a court for half the money, sensible. I press Open the season. Minute two: the owners hire everyone (a line says why: with the court sitting half the days, gambling on a knave pays about +4 on average). The blue ones build; the brown ones run, and six cards turn one by one: red, caught, the owner gets paid, the knave keeps 7; black, got away, the owner loses 3, the knave keeps 20. Then the reckoning: blue earned 10 each, brown about 13 on average; one blue tile is refired brown. Four houses. I frown: the court made things worse? Minute three: season two, purse 3 + 4 = 7. I can't afford much. I try 0 to see. Owners refuse the brown ones ("hiring a knave would lose 3 every time"); they sit idle; blue earned 10, brown 0; a brown tile turns blue. Three houses, but the town is healing, for free. I grin. Minute four: purse 11. Eight days? "8 days: catches 8 in 10." Owners hire everyone; the brown ones *build* (running would pay about 10 on average, building pays 10 for sure... wait, 9.6: they build). Ten houses! Nobody changes colour. Minute five: purse 3 + 4 = 7. Seven days? I now suspect anything under eight is poison. I choose 0 and watch a knave turn honest, and plan to buy a full court next season. The thought before the last press: can I afford eight, and if not, is a smaller court worth anything? No: it is worse than nothing. That is the paper, found by hand.

**B, The Careful Owner, as its advocate.** Minute one: a builder stands at the door with a reference, a line of writing with a smudge on it. A line says the court sits 5 days in 10 this year. Hire him? I read the reference: so-so. I think: if he runs, I'll get my money back half the time. I hire. He runs; a card: black; I lose 3. Minute two: another, a better reference; I hire; he builds. Minute three: the capital announces the court will now sit 1 day in 10. A so-so reference. Now a runaway costs me nearly every time; I refuse. Over the next minutes I refuse the smudged references and hire the clean ones; the town's builders drift blue; by minute five the references are mostly clean. The discovery: my caution bred the honesty. But what did I think about before the middle press? Only "is this reference above my line", the same thought every time, and the line was set for me by the law. The crowding is produced by my hand, but the hand has one thing to do, and after the law changes once, nothing new.

**The pick's dullest minute.** Season six for a player who has learned "eight or nothing" and has eight coins: the press is made without a thought. Season five for the same player, with four coins: also without a thought (nothing). So the last two actions may be mechanical for the player who has fully learned the game, and that player has, by then, done what the paper did. For a first-time player the middle presses still carry the question "is a small court better than none" and the purse question "spend or save", and the cards are drawn live. Acceptable; a game six actions long with four decisions in it.

## 9. Playing it in numbers

Town of 10 builders, 4 honest at the start; 6 seasons; purse 8, income 4 a season; a court day costs 1 coin; payoffs in coins = (lab cents − 50)/10, so a house pays 10/10, a caught runaway 10/7, a free runaway −3/20, no job 0/0. Owners hire a knave iff the expected gain is positive (days ≥ 3); knaves run iff the expected take beats 10 (days ≤ 7); one builder a season copies the kind with the higher average. 300 seeds per row; houses over six seasons.

| Way of playing | Houses (mean) | min–max | Honest at the end |
|---|---|---|---|
| Never open the court | 39 | 39–39 | 10 |
| Spend everything every season | 21 | 20–36 | 0 |
| Spend the season's income (4 days) | 12 | 10–31 | 0 |
| A bit more (7 days when affordable) | 29 | 21–39 | 5 |
| Full court (8) when affordable, else nothing | **45** | 45–45 | 7 |
| Full court bought as 10, else nothing | 42 | 42–42 | 8 |
| Full court when affordable, else spend the rest | 21 | 20–36 | 0 |
| Save, then three full courts at the end | 45 | 45–45 | 7 |
| Full court only while knaves are the majority | 42 | 42–42 | 8 |

Best possible by exhaustive search: 45 (three full courts of eight days and three shut seasons, in any order the purse allows: 8,0,8,0,8,0 or 0,0,0,8,8,8, not 8,8,8,0,0,0). What the table changed: the first draft had a single purse and no income, and the player who bought the biggest court every season tied with the best; the dark seasons at the end were forced and dull. With a refilling purse every season is live, and "spend what you have" (the cautious, natural move) buys a half-court and fails for the paper's reason. The never-open road reaches 87% of the best with nothing spent: the paper's "less law" road stays open. The middle options (3–7 days) are taken by the spreader and the bit-more player and lose, so the choice is not a quiz with one answer. The sensible-looking compromise is exactly what the paper says is worst.

## 10. The pick, and why

**A. The Magistrate.** The player's move is the paper's variable (p), the owners and builders answer by the paper's own sums, and the deck is the lab's own instrument. The discovery lands inside the five minutes on every road: the spreader sees the half-court breed knaves; the law-and-order player hits it when the purse runs low; the thrifty player sees the knaves idle and turn honest. The author test: the author built this mechanism and would enjoy driving it, and would grin at the player who spends the leftover four coins.

**Runner-up: B, the Careful Owner.** Switch condition: if the magistrate's first move turns out to be a press without a decision (the numbers say otherwise). B holds the mechanism's heart, the first mover's caution, but its middle presses repeat the first; the hybrid (a magistrate who also sees the owners' refusals) is A as built: the owners' sums are shown every season.

**What C, the Dial, would have given:** the two thresholds found by sweeping, and the sight of a town going brown under one's thumb. Given up: commitment before the outcome, the cards turning one by one, and a verdict against a best path. Not picked because the thresholds found by sweeping are read off the screen, not thought about.

## 11. The shape

Six seasons, each one commitment: the paper's discussion asks for it ("the total crowding history matters": history is a sequence of regimes, so the game is a sequence of settings with a town that remembers). Six because there are four things to find out (a full court works at once; a half-court is poison; no court heals for free; eight days is as good as ten) plus two to practise. Screens: start; six season screens, each with a set phase and a play-out phase; end; help; about. No presets: the paper's regimes are the player's settings. A score: houses built against the best possible, since the paper's efficiency measure is performed contracts.

## 12. Controls, mechanism, feedback, moment

**Control:** one, the court days, 0–10, set by tapping day-tiles or − and +, with a preview of the cost and the odds of a catch. Commitment: *Open the season*.

**Mechanism:** per season: owners hire honest builders always and knaves iff days/10·10 + (1−days/10)·(−3) > 0; hired knaves run iff days/10·7 + (1−days/10)·20 > 10; each runaway draws a card from a deck of ten with `days` red cards (seeded); earnings per kind are averaged; one builder copies the kind with the higher average (none if equal or if a kind is absent). Houses = contracts performed.

**Feedback:** the fill (houses on tiles) and the reveal (a tile refired in the other colour). The cards turning are the only random thing and the screen says so where it happens.

**Moment:** the first half-court's reckoning: "Brown earned about 13, blue 10. One blue builder turns brown."

## 13. The look

**Register: Delft tiles** (Worldly family). From the game's world: a small town of builders and burghers in the Dutch Golden Age, drawn the way Delftware drew them, a figure in a few brush strokes on a white tile. The paper's own picture is a tree and a payoff table; the setting of the data is a lab; the town supplies the picture.

**Palette:** tile white `#F4F1E8` (tin glaze, slightly warm), cobalt `#1F4E9A` for honest builders, houses, the court and all text, a lighter cobalt wash `#8FB0DC` for shading, **manganese** `#6B3A4E` (the other authentic Delft pigment) for knaves, and one accent, red `#B8322A`, used for one thing only: the red card that means caught. Background a pale greige mortar line between tiles.

**Type:** Alegreya (SIL OFL), variable weight, and Alegreya SC for the title, headings and buttons; embedded as data.

**Buttons:** a tile: square-cornered, white, a cobalt rule, text in small capitals; the primary button is cobalt with white text. No shadows.

**The one visual rule:** everything is a tile. Builders, houses, purse, court days, buttons, the verdict: square white cells with a thin cobalt border and a corner motif; nothing floats.

**The play screen:** ten builder tiles in two rows of five (the big thing; what are these? who is honest?); below, the row of ten court-day tiles (what am I setting?); the purse as a tile with coins (what can I afford?); and the houses-so-far strip (how am I doing, in the aim's units). After the move the builder tiles show what each did (a house, a running figure, a card), and the reckoning is written under the town in two short lines with the sums.

## 14. What is cut

- The first movers' earnings and their role in the dynamic: the paper's population plays both roles; first movers of both types earn the same, so the ranking of types is the second movers' ranking. The game's owners are not part of the population.
- Imperfect signals (Appendix A): owners see types, as in the main text.
- The stochastic adaptation model (Appendix B): replaced by a one-switch-a-season rule in the same (growth-monotone) direction.
- The fixed-pair session, the university dummy, the regressions of Table 6: on the About screen only.
- Efficiency rates of the lab over nine rounds (Figure 2): one line on the end screen from Table 5.

## 15. Divergences

- **Clock:** six seasons for the paper's long run (nine rounds; "we were surprised that the dynamics unfolded so quickly").
- **Units:** coins = (cents − 50)/10, so the no-contract outcome is 0 and the paper's normalisation is kept: a = .3, b = 1, c = .3 become −3, 20 and 7 coins.
- **The court costs a coin a day and the purse refills by four:** our choice; the paper says only that raising p costs resources and lowering it saves them. The best path is searched under these numbers and the verdict uses it.
- **Town of ten, four honest at the start:** our choice; the lab's first-round performance rates under trust were around 40%.
- **One switch a season:** our discretisation of Proposition 2; the lab saw half the second movers switch within six rounds.
- **Thresholds at 3 and 8 days:** these are the paper's a/(1+a) = .23 and b/(b+c) = .77 with p in tenths; the lab's .1, .5, .9 fall one in each regime.

---

## Appendix A. Mechanism kind and claim boundaries

**Kind: ported.** The owners' and knaves' rules are the paper's inequalities (1)–(3) with the lab's payoffs; the regimes are Proposition 1's; the crowding step is Proposition 2's direction, discretised to one builder a season; the card is the lab's own chance move.

- **Demonstrates:** how the model behaves when the enforcement level is chosen season by season by someone who pays for it: a half-court crowds honesty out, a shut court crowds it in, a full court orders at once and changes nobody.
- **Assumes:** the paper's forms and the lab's payoffs; ten builders with four honest; one switch a season; only second movers change kind; a coin a day and a purse that refills by four; six seasons.
- **The paper establishes:** Propositions 1 and 2; Results 1–3 of the experiment (performance rising under low p; short-run efficiency of high p and medium-term efficiency of low p; 33 of 69 switchers in the predicted direction). Not that any real court or purse behaves like the game's, and not which extreme is the better policy.

**The discovery comes from the paper, not from the rules.** The non-monotonicity (half-court worse than shut) follows from the paper's inequalities and the crowding direction, and holds under every switching rule and income the calibration tries. The best road (three full courts and three shut seasons) depends on the purse and the price of a day, which are ours; the verdict says so.

## Appendix B. Calibration plan and result

Checked in `calibration.js` against the typeset paper: the lab payoff table recovered in coins; a, b, c and the two thresholds; Proposition 1's regimes at every setting and the lab's three p; equations (2) and (3) at every setting; Tables 1 and 2 (second-mover earnings by type) in the three regimes; Proposition 2's crowding direction over 500 seeds per regime, including the weak boundary at seven days; houses as performed contracts; the card draw's shape (Binomial over 2000 seeds) and replayability by seed; the best path by search; the memo's table of ways of playing (300 seeds); Result 2's time pattern; robustness of the ordering under three switching rules and five incomes. Result: all checks pass (`calibration-result.txt`). The clock is reported, not checked: the lab turned 33 of 69 in six rounds, the game turns six of six.

## Appendix C. Build log

1. Mechanism headless (`mechanism.js`), calibration written and run; one check corrected (an ordering of full courts the purse cannot afford was listed as reaching the best; now only affordable orders are tested).
2. Loop on placeholders (`loop.js`, `loop-log.txt`): each season prints the owners' sum, the knaves' sum, the tiles, the cards, the earnings, the switch and where the player stands. Read as the stranger: every action changes something visible and says why.
3. Skin: Delft tiles, cobalt and manganese on tin white, red for the caught card only; Alegreya and Alegreya SC embedded. Figures drawn in SVG: flat cap and trowel for the honest, wide hat and sack for the knave; a house replaces a builder who built; a runaway runs half off the tile and a card turns on it; a builder who changes kind is refired.
4. Text: start screen carries the three acts and the aim; the play screen's top line says where the player is and what to do; every sum is written after the move in the rule's own words; the verdict comes first on the end screen, in words, with a six-tile strip of the player's seasons; How to play written last from the finished screens.
5. Screenshots at 380 px: lit day-tiles had lost their glyph (fixed); the Open button sat below the fold (the court's paragraph shortened, the rates moved under the button); the ledger appeared far from the town during play-out (the set-phase controls now hide while the season plays and the ledger sits under the town); runaways left an empty tile (they now stop half off it, with a bigger card); the house count now rises as houses appear.
6. Browser session (`shots.js`, `session-log.txt`): a full game with the strategy 5, 0, 8, 4, 0, 8 on seed 7; help opened mid-play and returned with the setting kept; the verdict; a retry; the tile-tapping and the two buttons. No page errors; no horizontal scroll on any screen. (The counter script's request is refused by the sandbox proxy and logs one console error; it is unrelated to play.)
7. Cold reads: see `cold-read.txt` and the end of this log.

**Cold read 1** (seed 79903, strategy 8, 0, 8, 4, 0, 8, verdict 43 of 45): found the discovery in the paper's sense and named the press it had to think about (season 2 with four coins: a four-day court against a shut one). Surprises about the rules, all fixed on their screens: the random draw was not announced before it happened; "owners" and "per head" undefined; the +4 unsourced; a caught runaway building nothing unstated; the lab section in the paper's words. See `cold-read.txt`.

**Cold read 2** (seed 83418, strategy 5, 7, 0, 8, 0, 8, verdict 32 of 45): found the discovery, named the press it had to think about (season 3 with four coins: a four-day court against a shut one) and traced every gain and loss to its rule. Fixes: the court paragraph says a caught runaway repays the owner and pays the court's fee, keeping 7; the court line says it starts shut each season; the verdict calls 0–2 days "shut or nearly shut" and the strip shows the days as a number. Left open, in the author-note: the density of the payoff key; whether one switch a season wants motivating on the play screen.

8. **Revision (3 December 2026), after the author read the two cold reads.** (a) Renamed *Court Days*: both cold readers had set five days in the first season because the old title named a number; nothing on screen suggests one now; the built file is `court-days.html`. (b) The chance draw is a day in court. The set screen says, in separate short sentences, that a runaway's case lands on one of the ten days by chance, caught if the court sits that day, got away if it is shut, and what each outcome pays. In the play-out a marker drops onto a day-tile for every case (red on a lit day: caught; brown on an unlit day: got away) and the result is written on the builder's tile. The outcome of each case is still the mechanism's own draw (`mechanism.js` untouched); which particular day shows it is fixed by the tile and the season, so a seed replays alike. The words card, red and black are gone from every screen, the verdict and the About page included, and the session script now checks for them. (c) The season plays out in two steps. Step one stops with the houses and the day markers on screen and the ledger's first lines under them, at *See who earned more*. Step two, on that press, writes the averages, refires the one tile after a second, says who turned which colour (or that nobody did), and closes the season; nothing of it starts before the press. Checked at 380 × 700 on seed 7: the set screen's Open button now sits one scroll below the fold (the court's rule in its longer wording pushes it there; the sentence cut at the fold shows there is more); the day markers were enlarged from 10 to 12 px after a first look; help, verdict and About re-read. Markers landed on the right kind of tile in every season; step two never started before the press; no page errors; no horizontal scroll. Entries 2, 3 and 5 above, and sections 12 and 13, describe the draw as first built, with cards.


## Revision, 3 Dec 2026: wording sweep

By hand, after the author's read ("10 each" does not say ten what). Screens rewritten against the understanding test; mechanism untouched; calibration passes unchanged. Details in `author-note.md`.
