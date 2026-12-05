# Sausage Diplomacy — design memo

## 0. Given

Mine; substance title. Added at the opening question: "go for something really out of the box. switch creativity to the max. the game should be real fun and playable for a smart teenager. the hardest part is that this contains an equilibrium in its core … we need something ingenious here." That binds the register (out of the box, fun for a teenager) and names the problem to solve (an equilibrium at the core, discovered by play, not told). It does not choose the seat or the device.

## 1. Paper

Ludwig Ensthaler, Steffen Huck & Johannes Leutgeb (2020), "Games played through agents in the laboratory — a test of Prat & Rustichini's model", *Games and Economic Behavior* 119:30–55. doi:10.1016/j.geb.2019.09.013. The published PDF (26 pages, typeset text, all tables readable; figures not needed for calibration). No code or data attached: the opponent's distribution of offers is reconstructed by running the paper's own QRE procedure (Appendix B) and checked against its Tables 9, 10 and 11. The paper can be read at https://doi.org/10.1016/j.geb.2019.09.013.

## 2. What the paper hands over

**Model, primary.** A Game Played Through Agents (Prat & Rustichini 2003): two principals promise action-contingent transfers to two agents who then play a 2×2 game with no payoffs of their own; each agent takes the action it was promised more for; a promise is paid only for the action taken. Three equilibrium conditions (agent indifference, incentive compatibility, cost minimisation) imply that the equilibrium outcome maximises the sum of everyone's payoffs. Explicit lowest-transfer equilibria for five payoff matrices (PD High (2,2), PD Low (1,1), COORD (0,0), DOM (1,1,1,1), BoS total 2).

**Estimate, secondary.** A lab experiment (264 Berlin students, computerised agents, 30 rounds, random rematching): implemented actions U and L (the efficient pair) 73–96% of the time; median offers (U/L, D/R) of (1.80, 1.02) in PD High, (1.01, 0.49) in PD Low, (0, 0) in COORD; the offer for the action one wins and pays is near theory, the offer for the action one loses is far too low. A logit QRE with λ = 1.91 / 2.27 / 5.23 / 3.07 / 1.62 reproduces the joint distribution of offers (Table 9: mean offers and outcome shares). Learning in the first fourteen periods follows Selten's learning direction theory in 86–95% of adjustments (Table 4).

**What the design varied and held fixed.** Varied: the principals' payoff matrix (five), i.e. the temptation to defect and the symmetry of interests. Fixed: two principals, two computerised agents with two actions each and zero intrinsic payoff, ties to U and L, a budget equal to the largest payoff, offers only for the action one prefers, full information, 28 paid rounds. The paper's explanation of its result: the equilibrium logic (whoever gains more from an action outbids whoever loses less; both end up paying to keep the *other's* agent in line), and errors where they are cheap (QRE).

## 3. The discovery, and its kind

**A counterintuitive result** with a mechanism behind it. Two rivals who would both love to cheat each other, and who can only act by bribing the people who actually decide, end up with the cooperative outcome, each paying to keep the other's agent honest and nobody paying for their own cheat, which never happens. A prisoners' dilemma, played through bribable intermediaries, is cooperative in equilibrium, and it was cooperative in the lab three times in four. Second, smaller: real bidders pay the right amount where a mistake is dear and skimp where it is free, so the symmetric offers of the theory turn into an asymmetric pair, and that asymmetry is predictable out of sample.

## 4. The core narrative

Two neighbours each have a dog, and each dog can either stay home or run over the fence and eat the other neighbour's grass. Both neighbours would love their own dog to raid. But dogs do what they are promised the most sausages for, and they take promises from either side; and a promise only has to be paid if the dog actually does the thing. So each neighbour promises the *other's* dog sausages to stay home. The surprising thing is where this ends up: both dogs stay home, each neighbour pays the other's dog, and the sausages each promises their own dog for raiding are never handed over, because the other neighbour always pays a little more to stop it. Peace, bought with sausages, between two people who both wanted war. And how many sausages it costs depends on how tempting the raid was.

## 5. Who lives in the paper, and who could stand outside it

- **A principal** (one of the two bidders). Controls two promises each round; must anticipate the rival's two promises and which agent will flip. The paper's own seat; a real seat, with something to want, something it costs, and a way to be wrong.
- **The rival principal.** The same seat, mirrored.
- **An agent.** Controls nothing: it takes the higher promise. Not a seat.
- **The experimenter.** Chooses the matrix; could predict offers. A reading seat.
- **Outside the paper:** anybody who wants a decision made by somebody they can only bribe, in competition with somebody who can bribe too. The paper names a lobbyist, a racing team, a child with no say in the holiday. The game can use anybody with two bribable deciders and a rival: two farmers whose dogs obey sausages; two queens whose generals march for gold; two cousins and their grandparents.

## 6. The aim and the verdict

**Aim (the sentence the player reads):** *End the season with the fullest larder you can.*

**Verdict (what the end screen leads with, in words):** how full the larder is; what the player paid for, week by week, in one line ("you paid Gravy to stay, most weeks; Biscuit's raid cost you nothing, because it never happened"); then the paper: in the lab, both dogs stayed home three weeks in four, nobody's own raid paid, and people promised about the right amount to the *other's* dog and far too little to their own, because that promise was almost never paid; then, in one line, where the player's promises sat against the theory's and the lab's; then the truffle week, named as the game's own, with what the paper's logic says about it.

## 7. Three concepts

### A. Sausage Diplomacy (Outsider world, agent seat, strategic) — the pick

You are a farmer on an island that runs on sausages. Your dog Biscuit and Marlow's dog Gravy each decide, every week, whether to stay home or raid the other meadow. Dogs obey whoever promised them more sausages, and a promise is paid only if the dog does the thing. Each week you set two promises (how many sausages to Biscuit for raiding, how many to Gravy for staying), then whistle. Marlow's promises are revealed, the dogs move, the grass is counted, the sausages are paid or come back to your pocket. Marlow is a reconstruction of the lab's subjects: his first promises on new grass are a draw from the paper's own fitted QRE, and between weeks he adjusts by the paper's learning direction theory. The grass changes over the season: four rich weeks (PD High), two dry weeks (PD Low: raiding pays less), one snow week (COORD: raiding pays nothing), and one truffle week the paper never ran, where a raid is worth so much to you that the raid is the outcome with the most grass in total.

- *Controls:* two steppers (0 to the week's pocket), one whistle.
- *What the player thinks before pressing:* which dog is worth sausages? how much does Marlow gain from a raid, so what is the least that stops him? is my own raid promise a threat, a lottery ticket or a waste?
- *What they see after:* Marlow's two promises beside theirs; the dogs walk or stay; four counts: grass, paid, returned, larder.
- *Moment of discovery:* week two or three, when the player reads the returned pile and the paid pile and sees that they have been paying Marlow's dog, and Marlow theirs, and both dogs are at home. Second moment: the truffle week, when the raid finally happens and Marlow cannot stop it.
- *Fun:* anticipation (the whistle), agency (the promises decide), discovery (the peace), mastery (re-pricing when the grass changes).
- *Replay:* another season, another Marlow draw; a different strategy (shave, overpay, raid) gives a different fate; the truffle week can be played timid or bold.

### B. The Mirror (reckless; agent seat against yourself; one long round)

Same island, but there is no Marlow: next door lives your reflection. Each week your rival's promises are your own promises from last week, reflected (what you promised your dog to raid, the mirror promises your dog to stay; what you promised his dog to stay, the mirror promises his dog to raid). The equilibrium is the only pair of promises you can repeat without regret. The game ends when you have repeated yourself twice in a row, and the verdict says whether you stopped where the theory stops.

- *Walkthrough:* Week 1: I promise Biscuit 6 to raid and Gravy 2 to stay (no rival, anything goes). Week 2: the mirror promises Biscuit 6 to stay and Gravy 2 to raid. I see I need more than 2 for Gravy, and 6 for Biscuit is matched, so I go 3 and 5. Week 3: the mirror goes 5 on Biscuit, 3 on Gravy. I wonder what I am supposed to feel: I am chasing my own tail. By week 5 I have found that raising my raid promise just raises my rival's block next week, and I lower it; lowering Gravy's promise gets me raided next week, and I raise it. I settle at 3 and 4. The verdict says: that is where theory settles. The understanding test fails at week 2: "the rival is your own promises reflected" needs a reread and a diagram, and the player cannot say what they did without the word "myself". Best-reply dynamics in this game also cycle (raise, match, drop, undercut) unless the player chooses to stand still, so the ending can take twelve weeks or never come.
- *What it would have given:* the purest picture of an equilibrium as a fixed point, with no rival to blame. Given up: the player's partner is a rule, not a bidder; the paper's lab result (the asymmetry) cannot appear, because the mirror makes everything symmetric by construction.

### C. The Whip (controller/experimenter; a ladder of bills)

You are the whip of a parliament of two bribable members and two lobbies. For each of ten bills you set the stakes (how much each lobby gains or loses from each clause) and then watch the two lobbies bid; before they bid, you say which way the bill will go and who will pay. Score: predictions right. The lobbies are QRE bidders.

- *Walkthrough:* Bill 1, stakes set to a PD: I predict the bill passes for the richer lobby; wrong, it passes the cooperative way. Bill 2: I try bigger stakes; predict again. By bill 4 I have found the rule: the clause goes to whoever gains more, and the loser's promises go unpaid. Bills 5–10 are predictions I now get right. *Dullest minute:* bill 5. The first action is a bet, the loop is a bet; the player sets conditions but has nothing at stake in them; this is the forecaster in a controller's chair, and the skill asks for it last.

## 8. The first five minutes

### The pick (A), as its advocate

**0:00.** A tapestry. Stitched title: *Sausage Diplomacy*. Three stitched lines: *Promise sausages to two dogs. Whistle. Count the grass.* Then on its own line: *End the season with the fullest larder you can.* A big stitched button: OPEN THE GATE. Nothing to read beyond that.

**0:20. Week 1 of 8, rich grass.** Two meadows side by side, a fence in the middle; a brown dog on the left (Biscuit, yours), a grey dog on the right (Gravy, Marlow's). Above them, four small stitched pictures with two numbers each: both dogs home, 8 and 8; Biscuit raids, 12 and 0; Gravy raids, 0 and 12; both raid, 2 and 2. Two lines under the dogs: *A dog does what it is promised more sausages for. Promise the same, it stays home. You pay only for what the dog does.* Two steppers: *Biscuit, to raid: 0* and *Gravy, to stay: 0*, pocket of 12 above. Player thinks: 12 if Biscuit raids, that is the one I want; but Marlow wants Gravy to raid, and he is promising my dog to stay. How much does Marlow care? He loses 8 if Biscuit raids, so he will pay up to … I don't know. They put 5 on Biscuit and 4 on Gravy. Tap the stepper: a row of sausages appears in front of each dog, nothing else moves. WHISTLE.

**1:00.** Marlow's promises unroll beside theirs: *Biscuit, to stay: 3. Gravy, to raid: 2.* Biscuit trots over the fence (5 > 3); Gravy stays (4 ≥ 2). Grass: 12. Paid: 5 to Biscuit, 4 to Gravy = 9. Returned: nothing. Larder: +3. Player: I won both and got 3? If I had promised nothing to Biscuit, both would have stayed and I'd have had 8 − 4 = 4. Raiding cost me more than it gave. Grin, then a frown. NEXT WEEK.

**1:40. Week 2.** Same meadows; Marlow's last promises shown small beside the dogs. Player: he stops my raid cheaply; and he only promised Gravy 2 to raid, so 4 for Gravy was more than needed. Promise Biscuit 0, Gravy 3. WHISTLE. Marlow: 4 to Biscuit (he moved up after being raided), 2 to Gravy. Both home. Grass 8, paid 3, larder +5. Marlow paid 4 to Biscuit for standing still. Player grins: *he paid my dog to do nothing.*

**2:30. Week 3.** Player: can I go lower on Gravy? Marlow gains 4 from a raid (12 against 8) and has to promise Gravy more than I do, so at 3 a raid gains him nothing. 3 again, and maybe 3 on Biscuit as a free lottery: if Marlow skimps, I raid for 12 − 3 = 9. WHISTLE. Marlow: 4 and 3. Both home. 8 − 3 = +5. Three sausages come back from Biscuit's untouched promise. The press they had to think about: the week-3 Gravy number.

**3:20. Week 4.** Player holds. Marlow: 4 and 2 (drifted). +5. The sting never came; the returned pile is a habit now. **Week 5, dry summer:** the four pictures change: a raid is worth 10, not 12. Player: now Marlow gains only 2 from a raid; 2 for Gravy should do; maybe 1. Puts 2. Marlow: new draw, 2 and 1. Both home, +6. **Week 6:** tries 1. Marlow 2 and 2: Gravy raids; grass 0, paid 0, larder +0. Frown: one sausage saved, eight lost. **Week 7, snow:** raiding is worth nothing to anybody (6 and 6 at home, 0 for any raid, 2 and 2 for both). Player: nobody needs paying. 0 and 0. Marlow: 0 and 0. +6. Grin: the first free week. **Week 8, truffles:** a raid is worth 20 to you, home is still 8, Marlow's loss still 8. Pocket 20. Player: Marlow will pay up to 8 to stop me; I gain 12, so I can go to 9 and still clear. 9 on Biscuit, 3 on Gravy. WHISTLE. Marlow: 7 and 2. Biscuit raids. 20 − 9 − 3 = +8. Marlow's dog stayed for 2 sausages while his meadow was eaten.

**5:00. The verdict.** *Larder: 38 sausages.* Then the lines in section 6, and the tapestry's last panel: two dogs asleep on two meadows, a pile of unpaid promises under each.

**First action presupposes:** nothing off-screen. The four pictures, the one-line dog rule and the two steppers are on the week-1 screen. The player does not need to know what Marlow will do; week 1 is the lesson about that.

**Thought before the first, middle and last action:** first: "which dog do I actually want to pay?"; middle (week 5, dry): "the raid is worth less now; how much less do I need to promise?"; last (truffles): "he can only pay 8 to stop me; can I afford 9 and still come out ahead?" Three different thoughts.

**Dullest minute:** week 4, when the player has settled at (0 or 3, 3 or 4) and Marlow has settled too; the press is a repeat. It is one week, and the grass changes on the next screen. Kept, because Marlow's reaction to week 3 (did he match the sting? did he drift?) is the thing week 4 shows.

### The runner-up (C, The Whip), as its advocate

**0:00.** A division lobby. *Set the stakes of ten bills, then say how each will go.* Bill 1: two sliders, how much the farm lobby gains if clause 1 passes, how much the mill lobby loses. Player sets 6 and 4, bets "farm wins clause 1", watches the lobbies bid: the farm bids 4, the mill 4, tie to the mill; wrong. **1:00.** Bill 2: sets 4 and 6, bets mill; right. **2:00.** Bill 3: a PD; bets both clauses to the aggressors; wrong, both go the quiet way. By **3:30** the rule is found and bills 5–10 are a quiz. The player has set conditions but never paid for anything; the five minutes are two minutes of fun and three of confirmation.

## 9. Playing it in numbers

`numbers.js`, 600 seasons per plan, Marlow as built (QRE draw on fresh grass, learning direction theory between weeks of the same grass). Larder = the season's net in sausages.

| Way of playing | Larder (sd) | Peace weeks | Raided | Own raid | Truffle raid came off |
|---|---|---|---|---|---|
| Watcher (best reply to Marlow's last promises) | 36.7 (9.0) | 58% | 20% | 24% | 97% |
| Timid in truffle week (theory, then 4+4) | 35.5 (7.6) | 66% | 12% | 24% | 31% |
| Theory farmer (paper's equilibrium each week) | 35.4 (7.3) | 59% | 12% | 33% | 97% |
| Gravy only, theory amount, no raid promise | 33.4 (6.1) | 88% | 12% | 0% | 0% |
| Berlin farmer (QRE draw for the player's side) | 32.6 (8.8) | 63% | 17% | 24% | 60% |
| Shaver (one under theory for Gravy) | 32.5 (11.8) | 62% | 29% | 12% | 97% |
| Safe (one over theory for Gravy, raid at 3 always) | 22.4 (3.6) | 54% | 4% | 42% | 97% |
| Sleeper (4+4 all season, grass ignored) | 19.2 (6.4) | 44% | 7% | 52% | 31% |
| Nothing | 16.8 (12.2) | 29% | 71% | 0% | 0% |
| Big spender (half the pocket on each) | −3.7 (3.4) | 14% | 1% | 86% | 98% |
| Raider (whole pocket on Biscuit's raid) | −65.8 (15.7) | 0% | 71% | 100% | 100% |

**What it says.** The spread is wide and every bad plan fails for a reason the paper names: the raider pays for a raid that cannot be worth its price (incentive compatibility: Marlow loses more than you gain, so he outbids you, and when he does not, you have overpaid); nothing gets raided (agent indifference violated the other way); the big spender wins everything and pays more than the grass is worth (cost minimisation); the sleeper keeps rich-week promises on dry and snow grass and pays for raids worth nothing (Hypothesis 2 reversed); the safe plan pays Biscuit to raid in the snow, where a raid earns nothing. Among the sensible plans the differences are inside one sd, as in the paper, where the cheap errors are cheap: the game's fine decision (3 or 4 for Gravy) is a real risk trade-off (shaver: 29% raided, highest variance) rather than a score gap. The watcher wins, so reading Marlow's revealed promises and replying to them is the mastery path, and it is not a row of the paper's tables: the best path re-prices three times and goes for the truffles. The truffle week separates bold from timid by about 2 sausages for a decision made once; it is the last week and carries its own thought. No plan wins by leaving the controls alone (nothing: 16.8). No option is dead: every raid promise from 0 to the pocket is taken by some plan, and the stepper is one control drawn twice, not a menu.

**What it changed.** Four rich weeks, not six: Marlow's adjustment is visible by week 3 and week 4 is the dullest minute. The truffle pocket is 20 (the paper's budget rule), not 12: the theory's bids (9 + 4) would not fit a 12 pocket. The verdict compares with the theory farmer and the Berlin farmer on the same seed, not with a "best plan", because Marlow reacts and the best plan depends on his draws.

## 10. The pick, and why

**A, Sausage Diplomacy.** It gives the stranger the five minutes above, with three different thoughts in them, and it passes the Given: out of the box (a sausage economy on a tapestry), fun for a teenager (dogs, raids, a pile of promises that comes back), and the equilibrium at its core is met by play: the player never sees the word, but by week 3 they have found the two things that make it, by feeling them: that the other's dog is the one to pay, and that the least that keeps him home is what a raid is worth to Marlow, not what it costs you. The ingenious part, if it is one, is Marlow: a reconstruction of the lab's bidders, so that the player's rival makes the paper's mistakes, and the player can be the theory against him, or better than the theory where he skimps. Risky: two numbers per week is the most this skill allows, and the four-picture table has to be read.

**Runner-up: C, The Whip.** Switch if the cold reader cannot name a press they thought about in A, or cannot say what the four pictures mean: then the agent seat is too dense for a phone and the controller seat, with one slider and a bet, is the fallback.

**The reckless one, B,** would have given the purest fixed-point experience; given up because the understanding test fails on its second screen and the lab's asymmetry cannot appear in a mirror.

## 11. The shape

**Shape of play in a sentence:** a season of eight weekly sealed promises against a neighbour who adjusts, with the grass changing under both of them. What in the paper asked for it: the equilibrium is a resting point two bidders settle into (Section 3.1), the lab's bidders settled near it by adjusting week on week (Section 3.3.2), and the comparative statics (Hypothesis 2) are three matrices in a row.

- Eight rounds, each one decision (two numbers) and one whistle: four rich weeks (PD High, Table 2), two dry (PD Low), one snow (COORD), one truffles (invented). Order: the discovery (peace, paid for by both) arrives in week 2; the cheaper peace in week 5; the free week in week 7; the raid that cannot be stopped in week 8.
- Screens per week: two steps at rest with a press between them. Step 1: the meadows, the four pictures, the steppers, WHISTLE. Step 2: Marlow's promises revealed and the dogs move; the week's count in four lines; NEXT WEEK.
- No presets beyond the season's weeks. Score: the larder, in sausages, counted after each week; the verdict in words with the larder first.
- Season seed shown small on the start screen ("Season 4821"); NEW SEASON redraws it.

## 12. Controls, mechanism, feedback, moment

- **Controls:** two steppers, `Biscuit, to raid` and `Gravy, to stay`, 0 to the pocket, the two together at most the pocket; one button, WHISTLE. Touching a stepper lays that many sausages in front of that dog; nothing else moves until the whistle.
- **Mechanism:** `mechanism.js`. Ported: the auction rule (higher promise wins, ties keep the dog home, pay only for what happens), the payoff matrices of PD High, PD Low and COORD in sausages (×2), the QRE of Appendix B (logit, fixed-point iteration, 0.5 grid) at the paper's λ for Marlow's fresh-grass promises, learning direction theory (Section 3.3.2) for his adjustments with the move frequencies of Table 4. Extended: the truffle matrix and its λ. Benchmarks: the theory farmer (Section 3.1 equilibria), the Berlin farmer (a QRE draw for the player's side).
- **Feedback:** the reveal (Marlow's promises beside yours, the dogs move) and the fill (the larder as a string of sausages). The returned pile is the picture of the agent-indifference logic: promises that came back unpaid.
- **Moment:** week 2's count, when the player sees `Paid: 3 (to Gravy)` and `Marlow paid: 4 (to Biscuit)` under two dogs lying at home.

## 13. The look

**Register: a tapestry** (Worldly), from the paper's subject: two neighbours and a raid is the oldest story in embroidery, and a stitched dog trotting over a stitched fence is a picture a stranger reads at once. Linen ground, wool outlines, everything flat and in profile, a stitched border of little sausages.

- **Palette:** linen `#EADFC4`; madder red `#9E3A2B` (Marlow, raids, warnings); woad blue `#3C5A86` (you, buttons); weld yellow `#C9A227` (sausages, grass counts); moss `#6E7B3A` (grass); wool brown `#3A2A1E` (outlines, text).
- **Type:** *Uncial Antiqua* for titles and the week line (stitched capitals of the tapestry); *Alegreya Sans* 400/700 for everything read; *Cinzel* 700 for numbers in the pictures. All three inlined as data.
- **Buttons:** linen rectangles with a running-stitch dashed outline in woad, text in Uncial; pressed, the stitch turns madder.
- **The one visual rule:** every picture is embroidery: thick wool-brown outlines with a visible running stitch, flat wool fills, no gradients, no shadows; the numbers sit on stitched tags.
- **Play screen at 380 × 700:** the week line at the top (large); the four pictures as four small stitched panels across the top (two numbers each, your number in woad, Marlow's in madder); the two meadows with the fence and two big dogs (the thing that moves); the two steppers with sausages laid in front of the dogs (what the control sets); the whistle. After the whistle: the same scene with Marlow's promises on tags beside yours, the dogs moved, and a four-line count on a stitched tag (grass, paid, returned, larder).

## 14. What is cut

The DOM and BoS treatments (an asymmetric week whose story needs a third kind of neighbour; the truffle week does the asymmetric job with a plainer story). Thirty rounds per matrix (eight weeks in all). The budget as a round-by-round endowment added to earnings (the larder may dip; a bad week shows as a bad week). The understanding test of the paper's Appendix D. Human agents (the dogs are the paper's computerised agents). Offers for the action one does not prefer (the paper also restricted them away).

## 15. Divergences and inventions

- **Sausages for euros, whole sausages for the 0.5 grid.** One unit for grass and promises, so that a week's count is a sum a teenager can check. `SCALE = 2`.
- **Weeks, dogs, meadows, Marlow.** The paper's principals, agents, actions and rival become two farmers, two dogs, raid or stay, and a neighbour. The dogs' rule is the paper's agents' rule exactly, ties included.
- **Marlow's learning.** The paper's subjects were rematched every round and learned against a changing population; Marlow is one rival who adjusts by learning direction theory with Table 4's move frequencies and a step of one sausage (our choice; the theory gives a direction, not a size). On fresh grass he starts from the paper's QRE for that matrix (its λ), which is where the lab's bidders were in the second half.
- **The truffle week (invented).** A matrix the paper never ran: a raid worth 10 (paper units) to you, Marlow's loss unchanged. The efficient outcome is now the raid, and Prat & Rustichini's conditions give a lowest-transfer equilibrium of 4 for the raid and 2 for Gravy (6 together, Marlow's gain from winning both). Because the game keeps the paper's tie rule (a tie keeps the dog home) while the efficient action is now the raid, the theory farmer bids half a step more on the raid (9 sausages). λ = 2 for Marlow's draw here is ours. The About screen and the verdict name the week as the game's.
- **One rival all season** instead of random rematching; **the larder** instead of two randomly paid rounds; **a season seed** so the author can replay a run.
- **Benchmarks on the verdict** (theory farmer, Berlin farmer) are replays on the same seed, so Marlow starts the same way but reacts to them, not to the player.

---

## Appendix A. Mechanism kind and claim boundaries

**Kind: ported and extended.** Ported: the auction rule (Section 2, with the experiment's tie rule), the PD High, PD Low and COORD matrices (Table 2) and budgets, the lowest-transfer equilibria (Section 3.1), the logit QRE of Appendix B at the paper's fitted λ (1.91, 2.27, 5.23) for Marlow's fresh-grass promises and for the Berlin farmer, and learning direction theory (Section 3.3.2) with the move frequencies of Table 4 for Marlow's week-to-week adjustments. Extended: the truffle matrix (UL 4,4 | UR 0,6 | DL 10,0 | DR 1,1, paper units) and its λ = 2; one rival who adjusts to the player with a one-sausage step, jumping to the lowest winning bid when the theory says "up" after a loss; the larder; a season of eight weeks.

- **The game demonstrates** how the auction-through-agents behaves against a rival who bids as the lab's players bid (including their asymmetry), what the equilibrium costs in each of the paper's three symmetric matrices, and what the same rule does in a matrix the paper never ran.
- **The game assumes or invents** the sausage unit (×2), the season, Marlow as a single adapting QRE-plus-LDT rival (the paper's subjects were rematched every round), the one-sausage step and the jump-up rule, the truffle matrix and its λ, the larder in place of two randomly paid rounds.
- **The paper establishes** the theory's predictions for its five matrices, the lab results on implemented actions and offers (Tables 3, 6, 8; Fig. 1), the fitted QREs (Tables 9–11) and the DOM out-of-sample test, and the fit of learning direction theory in periods 1–14 (Table 4). Nothing about truffles, and nothing about a single adapting rival.

**Whose discoveries.** Peace through promises, each paying the other's dog, cheaper when a raid pays less, and the asymmetry between the won and the lost auction: the paper's (Results 1–4). That the raid happens in the truffle week and cannot be stopped: the game's, derived from the paper's conditions (Section 2) but never tested there. That a shaver who promises one sausage under theory gets raided about one week in four: the game's, a property of the QRE-plus-LDT Marlow.

## Appendix B. Calibration plan and result

`calibration.js`, 76 checks, all passed (`calibration-result.txt`):
1. The auction rule against the worked example and comprehension test of Appendix D (outcomes, net earnings to the cent, the tie to L).
2. The lowest-transfer equilibria of PD High, PD Low, COORD (and the truffle equilibrium) are equilibria on the paper's 0.5 grid (no profitable deviation for either principal) with the efficient outcome.
3. QRE: mean offers and outcome shares against Table 9 (PD High within 0.01; PD Low within 0.07 on the means, within 0.01 on the shares; COORD exact), Table 11 (DOM, within 0.01) and Table 10 (BoS, within 0.01), with tolerance 0.03 on means (0.1 for PD Low) and 0.02 on shares.
4. Learning direction theory: the prescriptions on the cases the paper's text describes; Marlow's values for each auction; a simulation showing he moves with the prescription about as often as Table 4's players (55% against 47%, tolerance 0.1).
5. The draw: Marlow's fresh-grass promises over 20,000 seeds have the QRE's means; two lab-like farmers meet at the QRE's UL share (0.58 against 0.59).
6. Sausages: the screen's numbers are the paper's times two; the lab medians in sausages.
7. A whole season runs and the larder is the sum of the weeks.

PD Low's QRE means (1.35 and 0.75 against the paper's 1.42 and 0.81) are the one place the port is 0.07 off; the outcome shares match, and the paper's λ is printed to two decimals, which is enough to move the means by that much. Noted in the author-note.

## Appendix C. Build log

- Memo written; QRE port verified against Tables 9–11 before the pick was final; `numbers.js` run (600 seasons per plan); shape fixed at 4 + 2 + 1 + 1 weeks and the truffle budget at the paper's rule (20).
- `mechanism.js` headless; `calibration.js` 76 checks; `loop.js` played a season on placeholder text (`loop-log.txt`).
- Tapestry skin; dogs redrawn once (the first dog read as a thumb); promise tags under the meadows rebuilt as plain lines after the first screenshot; raiding dogs placed in the back row of the other meadow.
- `shots.js`: screenshots of every screen at 380 × 700, a full scripted season, the help page opened mid-play, a retry into a new season; no page errors (the only console error is the counter script, which cannot load offline); no horizontal scroll (`session-log.txt`).
- Cold read 1 (fresh agent, HTML only): the larder rule missing from the promise screen, "back in your pocket" promising something it did not deliver, the snow hints contradicting the cards, the last-week line vanishing on grass changes, overflow labels misread as animations, small type. All fixed on the screens (see `cold-read.txt`); Marlow given the jump-up rule after the reader's Marlow stayed a sausage short of blocking a raid for three weeks.
- Cold read 2 (second fresh agent): the week-1 problems gone; both presses it had to think about were the paper's (week-1 split, week-8 raid figure); its one-sentence finding is the paper's. Remaining wording items fixed without a third read; its open points (Marlow's moves within a grass unexplained on the week screen, the 2/2 corner in snow, the fate line without a scale) are in the author-note.
- Numbers table re-run after the jump-up rule: order unchanged (watcher 36.6, theory 35.4, Berlin 32.4, shaver 32.5, nothing 16.8, big spender 0.7, raider −65.8).
