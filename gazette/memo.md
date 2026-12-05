# The Clever Chart — design memo

## 0. Given

Steffen's own paper, so the game carries his signature. Title names the substance, no author. He added: "this one is tricky. maybe the player is in the role of a social planner who can decide which type of information is to be shown? we would need an interesting setup/narrative for this." The planner seat is written out below as concept A and tested like the others; it passed, and it is the pick. The setup and the narrative are the game's.

## 1. Paper

Huck, S., Leutgeb, J. & Oprea, R. (2017). Payoff information hampers the evolution of cooperation. *Nature Communications* 8:15147. DOI 10.1038/ncomms15147. Open access (CC BY 4.0) at https://www.nature.com/articles/ncomms15147. Available: the PDF of the article (5 pages, typeset text, Figure 1 the interface, Figure 2 median actions, Table 1 the regression). The Supplementary Information (instructions, the 1,200- and 2,400-period treatments) was not attached. No data or code; the payoff function and the phase averages are read from the text and the Figure 2 caption, which is typeset, not a scan.

## 2. What the paper hands over

**Primary: an estimate.** An experiment: 18 pairs per treatment play a two-player contest for 600 periods of 8 seconds. Action x in [0.1, 6]; payoff 10 + 120·x_i/(x_i+x_j) − 10·x_i per period (both at 6: 10 points; both at 3, the Nash equilibrium: 40; both at 0.1: 69). Treatment NoInfo: after each period both see both actions and both payoffs. Treatment Info: additionally a curve of the payoffs they could have earned last period at every alternative action. Reported: phase averages of the action (naive 1–25, learning 26–300, long run 301–600): NoInfo 3.65 / 2.22 / 1.23; Info 3.37 / 2.93 / 2.62. Earnings: 15.66 euro (NoInfo) against 12.63 (Info) over the session; final-phase medians 9.56 against 6.01. A linear probability model of the direction of change on four heuristics: imitate-the-best (copy the rival when the rival earned more), match (copy regardless), win-continue lose-reverse, and myopic best reply.

**Secondary: an argument.** The Discussion: people lean on heuristics; information decides which heuristic they first attach to and how hard it is to drop; a heuristic that pays passably (best reply at 40) is much harder to abandon than one that ruins you (imitation, down toward 10); so payoff information is an advantage only in the short run. The paper calls for a two-tier model (heuristics, and the switching between them) and does not build one. The game builds one.

**What the design varied and held fixed.** Varied: one thing, the curve. Held fixed: the contest, 600 periods, random starting sliders, fixed pairs, both players' last actions and payoffs always shown. Phases separated at 25 and 300. The larger world the game can play in: other horizons, the curve switched on or off along the way, carts that arrive already cooperating.

## 3. The discovery, and its kind

**A counterintuitive result.** Every model class in the field says knowing your payoff function cannot hurt cooperation. Here it does: pairs given the curve converge on the equilibrium in a few periods and stay there; pairs without it go through a worse spell and then learn to cooperate, and end with half again as much money. Second, a mechanism made intelligible: the habit that pays passably is the one you never drop.

## 4. The core narrative

Two ice-cream carts share one beach. Everyone on the beach buys one ice cream a day, whatever happens, so the only question is who sells to whom. Each cart can shout for custom: the louder cart sells more of the beach, but shouting costs money, and if both shout they split the beach anyway and have paid for nothing. Every evening the carts read the beach's little newspaper. You write it. You can add a clever chart that tells each cart exactly how much it would have made at every loudness. It looks like a kindness. Over a long summer, carts that get the chart settle into a middling, noisy habit and never leave it; carts without it go through a loud, poor spell, then slowly learn to go quiet and share, and end up far richer. The chart helps for a weekend and hurts for a summer.

## 5. Who lives in the paper, and who could stand outside it

- **The two subjects.** Each controls a slider every 8 seconds and could be asked to anticipate the rival's next move. On a phone, 600 periods is not a game; 30 is, and in 30 periods nothing the paper found has happened yet.
- **The experimenter.** Controls the treatment and the horizon. Choosing between the paper's two arms is the paper's experiment run again.
- **The heuristics themselves.** Imitate, match, nudge, best-reply: a rule of thumb could be the player, choosing when to let itself be dropped. Interesting and too abstract to picture.
- **Outside the paper: whoever decides what the players get to see.** The experimenter is the only one who does this in the paper, and does it once. A planner who does it along the way, for stakes, in a world where the two players are people with a trade and a beach, is the seat the Given asked for. The paper's variable (the curve) becomes the planner's move; the paper's outcome (the pair's earnings) becomes the planner's aim.

## 6. The aim and the verdict

**Aim, as the player reads it:** *Help two ice-cream carts keep as many coins as they can, by choosing what their evening paper tells them.*

**Verdict, as the end screen carries it:** one line in words for the path taken, e.g. *You let Sandy Point learn the hard way, and it paid.* / *You gave them the chart, and they never left the middle.* / *You stopped a poor spell on day 26, and bought a middling summer.* Then, for each of the three beaches, what the carts did and what they kept, in rough words, against the other Gazette (the twin beach). Then the paper's own finding, stated plainly every time: in the paper, pairs who saw the curve settled on the middle and stayed; pairs who did not were worse off for a while and then learned to share, ending with about half again as much; more information made people worse off in the long run and better off in the short run.

## 7. Three concepts

**A. The editor of the Evening Gazette (Controller, in a world of the game's own; strategic flavour because the carts react). The Given's seat. PICK.**
Format: challenge with a discovery inside it. Controls: one, binary, the paper's own variable: print the chart or not, decided at four points of the summer (day 1, 26, 151, 301) and once each on two further beaches. Thinking before the press: "will the chart help them or make them fight? they are loud and poor, should I stop the bleeding? they are quiet and rich, will the chart only help them fine-tune?" Seen after: the beach runs; dials turn, bathers flow, coins count, two lines draw over the days. Moment of discovery: the chart's carts settle on the middle and never move while half their takings go on shouting; the chart-less carts shout themselves poor and then, slowly, both go quiet and the coins climb past anything the chart ever gave. Fun: anticipation (decide, then watch), discovery, mastery (the weekend and the cove test whether the player understood *why*). Second playthrough: the other first move; a brief chart then off, the game's own best-but-one path.

**B. The slider, live (Agent, the paper's own instrument in the player's hands). The reckless one.**
Format: real-time strategic. The player is one cart: the paper's slider and dots, periods compressed to 2 seconds, a learning rival from the model, two beaches, one with the curve. No words on the play screen. Deliberation: timing and perception. Discovery: with the curve the player best-replies and sits at the middle; without it they flail, then find that matching the rival and nudging down pays. Fun: agency, mastery. Walkthrough (written as its advocate): minute one is gripping, the slider moves, the dots jump, the rival answers. Minute two: with the curve the player has found the peak and sits on it; without the curve they are fiddling. Minute three: the player who knows any game theory goes quiet on purpose to see whether the rival follows, and it does, and the player has cooperated by reasoning, which is exactly what the paper says people do not do; the discovery is about what *populations of learners* do over 600 periods, and no player lives 600 periods on a phone. What it would have given: the feel of the paper's interface, the physical sense of why the curve is so tempting. Given up: that feel. Kept: the curve is drawn and shown to the player, as the thing the planner can print.

**C. The habit shop (Subject at one remove).**
Format: challenge. The player is a cart but sets *habits*, not dials: copy the rival when they take more; match the rival; nudge the dial in whichever direction paid last; do what the chart says (only on a beach with the chart). The habit runs for a stretch; the player may change it when unhappy; the rival is from the model. Discovery: the chart habit pays 40 forever and feels fine; the nudge habit, with a rival who matches, climbs to 60; the copy habit ruins both. Fun: discovery, mastery. Walkthrough: the first press is a read of four labelled rules, which is reading, not deciding; after one stretch the best habit is plain and the game is one round long; and the player can see the rival's habit, so the paper's point (that people cannot see past the habit that pays) is told rather than met. Fails.

## 8. The first five minutes

**A, the pick, as its advocate.** 0:00 A bright beach, two carts, a slab headline. "Read what the carts read. Tick the chart in or out. Watch the beach." The aim on its own line. I press Start. 0:15 Sandy Point: the beach picture, 12 fat bathers, a pink cart and a mint cart, each with a dial and a jar. Three lines: the beach buys 120 ice creams a day whatever happens; the louder cart sells more of them; each notch of loudness costs coins. I see the dials sit at odd places ("they start where last year's carts left them"). 0:40 The Gazette, a cream newspaper panel: tonight's edition shows both dials and both jars. Two buttons: *Print the chart* / *No chart*. I touch *Print the chart* and the panel grows a curve for each cart: coins kept at every loudness, given the other's dial, with a peak marked. "Oh, that tells them exactly what to do." I think: that will help them; or: that will make them fight. I am wondering which. Day 1 of 600, the next 25 days. I press Print. 1:00 The beach runs, slowly at first: dials swing to the middle within a few days, the bathers settle six and six, both jars show 40, the lines flatten. Day 25. The screen says: both carts went to the middle and stayed; 40 coins a day each; 30 of their 70 went on shouting. The carts say: "We did what the chart said." I frown at the 30. 1:30 Day 26: same Gazette? I keep it, to see. 125 days flash by in five seconds; nothing moves; the lines are flat. 2:00 Day 151. I am bored of 40 and curious: I take the chart away. The carts hold their dials ("We left the dial where it was"); the coins stay at 40 for a long time, then one pair of lines starts to drift down and the coins up, slowly. 2:45 Day 301: I keep it away; by day 600 the carts are at 3 on the dial and 54 a day. "Huh. Without the chart they got richer." 3:15 Pebble Bay, the Regatta weekend, 30 days, fresh carts, one Gazette for the whole weekend. I think: no chart, it worked. I withhold it. The carts shout each other poor for thirty days and never recover; 28 a day. Frown. 3:45 Quiet Cove, next summer: two old carts at 2 on the dial, 58 a day, sharing nicely. The Gazette offers the chart. I think: they are already good, and the chart only tells them the truth. Or: the truth will tell each of them to shout a bit more. I have to think here. 4:15 The verdict, in words, then the twin beaches, then what the paper found. I can say the sentence.

**A, the other first move.** 0:40 I withhold the chart. 1:00 The beach runs slowly: the quieter cart sees the louder one taking more and turns its dial up; the louder one turns up again; by day 25 both are at 8, the bathers are six and six as they always were, and the jars show 18. The carts: "We copied whoever took more." 1:30 Day 26: they are loud and poor. I touch *Print the chart*: the curve for each cart peaks well to the left of where they are. It would tell them to quieten down. This is the hardest press in the game: stop the bleeding now, or trust them to work it out. If I print: dials drop to the middle in days, 40 a day, and there they stay, all summer; the verdict tells me the twin beach ended at 57. If I hold: over the next 125 days the carts begin to match each other and nudge down together; 46 a day on average, 50 by day 150; by day 300, 55; by day 600, 57, both dials near 2.

**C, the runner-up, as its advocate.** 0:30 Four habit cards. I read all four, pick "do what the chart says" because it sounds cleverest. 1:00 The stretch runs: 40 a day, flat. I pick "nudge": the coins climb to 55. 1:45 I have found the best habit and pick it everywhere. The rest is confirmation. The first press was a read and the second finished the game.

**The pick's dullest minute.** A player who withholds the chart on day 1 and holds their nerve on day 26 faces two more presses, on day 151 and day 301, while the line climbs. What they know by then: no chart is working. The press is made without a thought unless the chart tempts in a new way, and it does: the Gazette says what the chart would show now (a peak a little to the right of each quiet cart), and a player who prints it to "fine-tune" loses eight thousand coins. The option is live (the numbers table: 0001 ranks sixth of sixteen) and it is the paper's mechanism. Then the weekend and the cove ask two questions the summer did not.

## 9. Playing it in numbers

Mechanism written as plain functions (mechanism.js), no screen; 1,500 pairs per cell; coins both carts keep. Full table in numbers-result.txt.

Act 1, Sandy Point, four stretches of 25/125/150/300 days, 1 = chart printed:

| pattern | coins | end dial | coins a day each, by stretch |
|---|---|---|---|
| 0000 never (the paper's NoInfo arm) | 63,800 | 2.1 | 30 · 46 · 55 · 57 |
| 1000 chart for 25 days, then off | 61,500 | 2.2 | 39 · 43 · 51 · 56 |
| 1100 | 58,600 | 2.3 | 39 · 41 · 47 · 54 |
| 0100 panic, then recover | 57,800 | 2.4 | 30 · 41 · 46 · 54 |
| 0001 quiet summer, chart to finish | 55,800 | 4.3 | 30 · 45 · 55 · 44 |
| 1111 always (the paper's Info arm) | 51,200 | 4.4 | 39 · 41 · 43 · 44 |
| 0111 rescue after the poor first 25 days | 50,800 | 4.3 | 30 · 41 · 43 · 44 |

Act 2, the Regatta weekend, 30 days: no chart 30 a day each (sd of the total 720); chart 39 a day (sd 239). Act 3, Quiet Cove, 300 days from an established dial near 2: no chart 58 a day, end dial 2.0; chart 46 a day, end dial 4.3.

What the table changed. (i) Four equal weeks of 150 days hid the crash inside the first week's average (43 a day without the chart against 40 with it), so the day-26 dilemma had no bite; the decisions moved to the paper's own phase boundaries (25, 150, 300) and the first stretch now shows 30 against 39. (ii) The weekend went from 50 to 30 days so the short run is the paper's short run and the chart's advantage is a third, not a sixth. (iii) The spread is real: the sensible first move (print) loses a fifth of the summer; the sensible rescue on day 26 is the worst of sixteen paths; the cautious player (chart everywhere) loses on every beach but the weekend; the player who learns "never" in Act 1 loses the weekend. Each wrong branch is one the paper names: information helps in the short run, hampers learning in the long run, and the habit that pays passably is the one nobody drops. (iv) The best path is not one of the paper's rows for the whole game: 0000 on the long beach is the paper's arm, but the weekend and the cove are places the paper never went, and a second-best summer path (1000) is the game's own. (v) Noise is not the decision: sd of a summer is 4,000–8,000 against gaps of 2,000–13,000 between paths; the day-26 rescue loses by 13,000.

## 10. The pick, and why

A. It is what the Given asked for and it survived its walkthrough and its numbers: real deliberation at day 1, day 26 and the cove, and the discovery lands inside the summer for one first move and at the cove and the verdict for the other. Runner-up: C, the habit shop; switch if a cold reader reports that the planner never has to think, because then the lever has to be the habit itself. The reckless B gave up the feel of the slider; what it keeps is the curve, drawn on the Gazette and previewed before every press.

## 11. The shape

**In a sentence:** a planner decides, watches, and decides again at the moments the paper's data say the carts change their minds. What in the paper asked for it: three phases with breaks at 25 and 300, and a Discussion that says the thing to understand is when a habit gets dropped.

Three beaches, six decisions, each with something new to weigh: Sandy Point (600 days, decisions on days 1, 26, 151, 301); Pebble Bay, the Regatta weekend (30 days, one decision: the short run); Quiet Cove, next summer (300 days from established quiet, one decision: can information hurt a cooperation that already exists). Order: the long beach first so the discovery comes early; the weekend second to turn the lesson over; the cove last as the sharpest form of the title. No presets to pick from: the paper's conditions are places in this world, not a menu. Score: coins the carts keep, shown as coins a day on the beach; the verdict says it in words and against the twin beach. No retry inside a beach. One verdict screen.

## 12. Controls, mechanism, feedback, moment

**Control:** the Gazette toggle, two large buttons inside the newspaper panel, *Print the chart* / *No chart*; touching one redraws the Gazette with or without the chart (the curve for each cart, coins kept against loudness given the rival's dial, peak marked); a *Run the next N days* button commits.
**Mechanism:** the paper's contest; carts that follow one of four habits (copy the rival when the rival took more; match the rival; nudge the dial in whichever direction paid last, reversing when it did not; do what the chart says) and drop a habit with a probability that rises with the shortfall of today's coins below their running average. With the chart, most carts start on best reply and most habit changes go back to it; without it, most start by copying and move to matching and nudging. When the chart appears mid-way most carts take it up; when it goes, best-repliers hold their dial until they are unhappy.
**Feedback:** the beach picture (dials, sound arcs, bathers flowing, jars counting) animated day by day, slowly for the first 25 days and fast after; two strips drawn as the days pass, loudness and coins a day, both carts; at rest, a plain statement of what happened and the sum for one cart's last day; the carts' own words for their habit.
**Moment:** day 25 of a chart-less summer (loud and poor, with the chart offering a way out) and the climb that follows if the player holds; or the cove, where the chart unravels a cooperation the player was handed.

## 13. The look

**Register:** Loud, seaside: a 1950s British seaside postcard and the deckchair stripes of a promenade, because the game's world is a beach, and the paper's own world (a grey lab interface with a slider) has no picture to lend.
**Palette:** sand (#F6E3B4), sea (#2BA3C9), candy pink (#F26B8A), mint (#7FD8BE), postbox red (#E2402F), ink (#1E1A2B), cream newsprint (#FFF6E5).
**Type:** Alfa Slab One for titles, numbers on the beach and buttons (a seaside poster slab, embedded); Nunito for everything else (embedded); the Gazette panel in Georgia/serif with a slab masthead, so it reads as a newspaper inside the game.
**Buttons:** cream tabs with a red-and-white striped awning along their top edge; the chosen one turns red.
**The one visual rule:** deckchair stripes. Every panel hangs under a striped awning, and the Gazette is the one cream, un-striped thing on the screen, so the eye goes to it.
**What the player looks at on the play screen:** the beach (two carts with dials and jars, 12 fat bathers) at about 40% of the height; the two strips under it; one line of instruction above. Three things, large. The beach answers "what are they doing?"; the strips answer "how is it going?"; the Gazette answers "what will they read?".

## 14. What is cut

- The 1,200- and 2,400-period treatments and the Supplementary material (not attached; same pattern per the text).
- The regression table: its heuristics are the carts' habits; its coefficients are not shown.
- Points and euro: the paper's points are coins; the exchange rate is gone.
- A third Gazette with each cart's own takings only (the zero-knowledge world of the authors' earlier work): in the model it reaches cooperation without the crash and so dominates the paper's own baseline at every long horizon, which would make the paper's NoInfo arm a dead option; it stays in the author-note as a thing to try.
- Rematching, more than two carts, information from other beaches: the paper lists them as future work; so does the About screen.

## 15. Divergences and inventions

- **The world** (beach, carts, loudness, Gazette, editor): invented; the structure is the paper's contest and its two information treatments. Loudness is the paper's action, coins are points, the chart is the Info curve, the Gazette's standing table (both dials, both jars) is what both treatments always showed.
- **The dial 0–10** for an action in [0.1, 6]: presentation. Each notch costs 6 coins (the paper's 10 per unit, rescaled). The "10 coins from the deckchair regulars" is the payoff function's constant 10.
- **The planner's four decisions** at days 1/26/151/301: the paper's experimenter decided once; the breaks are the paper's phase boundaries plus midsummer.
- **The two-tier model**: the four habits are the paper's regressors; their step sizes, noise, starting shares, the aspiration-based switching rule and its rates are ours, calibrated to the Figure 2 phase averages and the earnings of both arms (calibration.js).
- **Carts' reactions to the chart appearing or going** (80% take it up at once; best-repliers hold their dial when it goes): invented; the paper never changed the treatment mid-way. Its Discussion ("long-run affinity to that heuristic") is the reason best-repliers hold.
- **Pebble Bay (30 days) and Quiet Cove (300 days from dial 2)**: invented stretches; the paper's short run is its first 25 periods and its long run begins from random starts. Both are labelled as the game's own on screen.
- **The clock**: 600 eight-second periods become 600 days shown in about 25 seconds, slowly for the first 25 and fast after, as Figure 2 bins them.
- **Random starting dials**: the paper's.
- **Payoff of the planner**: the carts' coins. The paper has no planner; the aim is ours.

---

## Mechanism kind and claim boundaries

**Extended** (section 8 of the skill). The contest, its numbers and the two information regimes are the paper's; the carts' learning is a two-tier model the paper calls for and does not build; the planner's mid-summer switches, the weekend and the cove are the game's own.

- **The game demonstrates:** in this game's world, carts that follow simple habits and drop the ones that pay badly end up sharing the beach when they never see the chart, settle in the middle and stay there when they do, and can be pulled back to the middle by a chart arriving late.
- **The game assumes or invents:** the habits' step sizes and noise, the aspiration-based rule for dropping a habit and its rates, the carts' reactions to the chart appearing or going, the first beach's floor on starting habits, the weekend, the cove, the planner and the planner's aim.
- **The paper establishes:** with 18 pairs per treatment over 600 periods, Info pairs settled near the equilibrium throughout (phase means 3.37 / 2.93 / 2.62); NoInfo pairs chose above it at first and well below it in the long run (3.65 / 2.22 / 1.23), with final-phase median earnings 9.56 against 6.01 euro and session earnings 15.66 against 12.63; and adjustment directions consistent with imitation and best reply early, matching and win-continue lose-reverse later, best reply persisting under Info. It does not establish what happens when information changes mid-way, over 30 periods, or from established cooperation.

Which discoveries are whose: the long summer's lesson (chart → middle for good; no chart → poor spell, then sharing, then more money) is the paper's, reproduced by the calibrated model. The weekend's lesson (the chart wins a short stay) is the paper's short-run claim carried into a place it did not run. The cove's lesson (a late chart unravels sharing), the lock-in after a rescue, and the "brief chart then off" second-best path are the game's, and the About screen and the verdict say so.

## Calibration plan and result

Plan: against the Figure 2 caption's phase means for both arms (tolerance ±0.4 on an action scale of 0.1–6), the sign of the naive-phase difference, the session earnings of both arms (±10%) and their ratio, the final-phase earnings ratio (the paper's medians 9.56/6.01; tolerance 1.25–1.95 around 1.59), the spread at the end of the session (some NoInfo pairs still above 2, some Info pairs below 1, as the reported standard deviations imply), the payoff function at the three points the paper states, and the best-reply fixed point. The game's own stretches are checked for sense only (ordering of paths, lock-in, the cove unravelling, the weekend's direction). The draw's shape is checked over 500 seeds separately.

Result: all checks pass (calibration-result.txt). Phase means NoInfo 3.96 / 1.89 / 1.27 against 3.65 / 2.22 / 1.23; Info 3.13 / 2.80 / 2.63 against 3.37 / 2.93 / 2.62; session earnings 16.00 / 12.81 euro against 15.66 / 12.63; final-phase ratio 1.31 against 1.59 (inside tolerance; the model's Info carts earn a little more than the paper's in the long run). Least faithful point: the NoInfo learning-phase mean, 1.89 against 2.22, at the edge of tolerance: the model's carts drop imitation a little faster than the subjects did.

## Build log

1. Mechanism written headless (mechanism.js). First calibration run failed: the learning habit drifted to the middle because a cart that copied a louder rival registered the copy as a win and kept climbing. Fixed by not judging the day after a copy as a win or a loss; then win-continue lose-reverse alone converges to about 1, as in the paper's long run. Parameters swept to the phase means; six settings tried, the sixth kept.
2. Numbers table run (numbers.js). Four equal weeks hid the crash inside the first week's average; the planner's decisions moved to the paper's phase boundaries (25/150/300). The weekend shortened from 50 to 30 days. Two sense checks re-expressed (a brief chart then off drifts down later rather than locking, which is kept as a middle outcome; the crash is a 25-day event, so the check reads the first 25 days).
3. Loop on placeholder text (Node printout of three ways of playing). Found that on some seeds both chart-less carts start as learners and the opening stretch shows no crash; added the floor on the first beach's starting habits (SANDY_FIXED_HABITS). Found that the Cove's carts, created with the chart in hand, never reacted to it; now created without it so that printing it is a change.
4. Skin: seaside register, Alfa Slab One and Nunito embedded. Screenshots at 380 px: beach labels overlapped the carts, fixed by re-laying out the picture; the Gazette's buttons fell below the fold, fixed by moving the Gazette above the strips; the end screen's strips were empty (duplicate ids), fixed; the dial number sat on the needle hub, moved; the coins strip was unreadable day to day, now a trailing 7-day average with the jars showing the day itself.
5. Three full browser sessions (seeds 17 and 5; never / rescue / brief chart), help opened mid-play and returned, play again; no page errors; no horizontal scroll. Session length by the animation's clock about 35 seconds of watching plus reading; estimated 4–6 minutes for a stranger, not measured on a person.
6. Cold read, round 1 (a fresh agent, seed 23; report in cold-read.txt). The reader found the decision (day 301) and stated the finding in its own words. Fixed from its lists: "chart", "jars", "stretch", "drew", "the paper", "the curve", "twin beach" and "beach 1 of 3" were undefined where met; the end-of-days summary quoted numbers no screen had shown, because it ran from the first day the carts played rather than from the Gazette the player had just read, and its "both got louder" and the carts' quotes were computed from the whole stretch rather than from the carts' actual habits; the dial at 0 costs a coin without the words saying so. The summary now runs from the Gazette's own numbers to the last day, the quotes list the habits actually held, the weekend is a month, small grey type is a size larger and in ink. One overlap introduced by the larger type (dial and jar labels) fixed by setting both on two lines.
7. Cold read, round 2 (a fresh agent, seed 41, after the round-1 fixes). The round-1 words did not recur; the decision was found (the cove's choice, with day 26 and day 301 as real choices); the finding came back in the reader's words. Fixed: the sum line charged the exact loudness while the dial showed a rounded notch, so "6 a notch" did not add up (now one decimal on the dial and "sold N of the beach's 120 ice creams"); the verdict mixed last-day loudness with last-quarter coins (now both averaged over the named last days); the chart preview gained a coins axis and a line for the case where the cart is already at its best; a few sentences. Three full sessions (seeds 17 and 5) pass on the final build with no page errors. Left for the author: thin strips on a phone, and the cause of a cart's late movement not being stated on screen. Loop closed; two rounds were the budget.
