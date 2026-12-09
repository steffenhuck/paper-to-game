# The No-Thanks Box — design memo

## 0. Given

SH. "Try to translate this into a new setting. Perhaps somebody raising money for the local girls' soccer team." One of Steffen's; substance title. The translation binds the world; the player's seat, the look and everything else were the engine's to choose.

## 1. Paper

Maja Adena and Steffen Huck, *Online fundraising, self-image, and the long-term impact of ask avoidance*, WZB Discussion Paper SP II 2016-306r2, Berlin, April 2016, second revision October 2018. Handle: http://hdl.handle.net/10419/183146 (EconStor, open access). A later version appeared in *Management Science* 66(2), 2020, 722–743, doi 10.1287/mnsc.2018.3232; the game was built from the discussion paper, which is the version read, and that is the authority where the two disagree.

Available: the PDF, 47 pages, typeset text, seven tables in the body and ten in the appendix, five figures. No code or data. Every number in the config block is from a typeset table or the text; the "I've already given" share and the shape of the T3 gift distribution are read off Figures A4 and A3 and tagged as such.

## 2. What the paper hands over

**Primary: an estimate.** A quasi-experiment on an opera house's ticket website: 8,442 non-frequent buyers over three consecutive treatments at checkout. T1 (28 days): a donation grid of €10/20/50/100 for a youth project, with a "proceed" button that could be pressed without ticking anything. T2 (33 days): the grid doubled to €20/50/100/200. T3 (20 days): the high grid kept, but to proceed without giving the buyer had to tick one of two boxes, "I have donated already" or "No, thank you". Table A1: response 0.8% / 0.3% / 1.3%; return per buyer 21c / 9c / 57c; average positive gift €25 / €27 / €45; median €20 in all three. Tables 1 and 2 with controls: T1 +0.7 points and +11c against T2; T3 +1.0 point and +46c (49c in the discussion). Section 6: in the next season the T3 buyers bought 0.4 to 1.1 fewer tickets online (of about 2.7) and €17 to €53 less online; through all channels together the loss is not significant once the full controls are in: they bought at the box office or by phone instead. Figure A4 Panel B: "No, thank you" ticks jump from about 100 a day to 500 when the box is forced, "already donated" from about 10 to 45.

**Secondary: a model.** Section 3: two types, an altruist who gives c* and an egoist who gives nothing, each with ego utility from believing they are the good type. A "proceed" button lets the egoist overlook the ask and keep the prior. A forced tick makes the egoist admit it; if the admission costs more than a strategic gift, the egoist gives.

**The design, for playing past it.** Varied: the grid's level (two points) and whether the admission was forced (two points); held fixed: the project, the website, the lack of any audience. Explanation: self-image, not social image (nobody was watching in any treatment); and avoiding the ask, carried into the long run.

## 3. The discovery, and its kind

Two counterintuitive results and one trade-off. (i) Doubling the suggested amounts did not raise money: it halved the givers and left the gift where it was. (ii) Forcing non-givers to tick "No, thank you", a change with no audience and no consequence, multiplied giving several times: people would rather give than say it to themselves. (iii) The people made to say it avoided the website the next season. Fundraising that looks like a triumph on its own books disturbs the main business, which at the opera absorbed it through other channels and elsewhere might not.

## 4. The core narrative

You run the tea hut at the girls' Saturday games, and the girls need money for a summer tour. Everyone who comes to the hut pays on a screen that nobody watches. You can put a sign on that screen asking for money for the tour, and you can choose whether people who don't give have to tick a box that says "No, thank you" before they can get past. Making them tick it fills the jar much faster, because most people would rather give something than tick that. But some of the people you made tick it stop coming to your screen the next year. They pay at the hatch, where your sign never reaches them, or they get their tea from the van across the road.

## 5. Who lives in the paper, and who could stand outside it

- **The fundraising manager** (the opera house): sets the grid and the button; sees the donation sums and, a season later, the ticket sales. The natural controller.
- **The customer**: at a screen, nobody watching, decides to give, to press past, or to tick; the next season, which channel to buy through. The subject; the model's egoist.
- **The box**: the instrument; it has no decision.
- **Outside the paper, as given**: the parent who runs the tea hut at the girls' games and wants the tour fund filled. Their problem has the paper's exact structure: a main business (the hut's season cards), a side ask on the same screen, a sign whose amounts they paint, a button they choose, and regulars who come back next season or do not.

## 6. The aim and the verdict

Aim, as the player reads it: **Pay for the girls' tour in five seasons without losing the hut's regulars.**

Verdict: first line, the fate: "The girls go on tour" or "The girls stay home: the jar is £… short." Then the regulars at the end: how many still come to the screen, how many pay at the hatch where no sign reaches them, how many go to the van and what that costs the hut every season. Then the player's path against the cheapest way to send the girls with these regulars (found by search on the same village), in words: when the box went on, at which sign, and how many regulars it cost. Then the paper's finding, plainly: at the opera the box multiplied giving by six; the next season the people made to tick bought a third fewer tickets on the website; nearly all of them bought at the box office instead, so the opera lost little; the paper's warning is that elsewhere the loss could be real.

## 7. Three concepts

**A. The Sign-Painter** (controller; challenge). The player is the hut's fundraiser. Controls: the smallest amount on the sign (six notches, the other three amounts follow) and the button (Continue, or two boxes that must be ticked). Thinking before pressing: "will more people give at £5 or £10? will a higher sign bring more or fewer? do I dare the box this season, and what will it cost me next?" Sees after: twenty-four regulars file past the screen one by one; each gives, presses past, or ticks; the jar fills; the next season some of the tickers are at the hatch or the van. Discovery moment: the first box season, when the givers triple and the jar jumps, and the next season's first screen, when the terrace has gaps. Fun: agency, discovery, mastery (the right sign, the right season for the box), anticipation (the box is a gamble on next year). Second playthrough: a new village, a different timing, a different sign under the box; the same village (seed shown) to beat one's own plan.

**B. The Regular** (subject; dilemma) — the reckless one. The player is one parent at the screen over five seasons, with a wallet and a self-image jar. Each season the hut's fundraiser (the game) changes the screen: a sign, then a dearer sign, then the box. The player chooses: give, press past, tick, or next season pay at the hatch. The self-image jar drops when the player ticks, stays when they press past, rises when they give; the wallet drops when they give. Discovery: the moment the box appears and "press past" is gone. Fun: discovery, a little anticipation. Replay: none worth having. Walkthrough: minute one, the player presses past and nothing happens, which is the mechanism but feels like nothing; minute two, the box, and the player who ticks feels the jar drop and the player who gives feels the wallet drop, and either way they have been told what to feel by a meter the game invented. There is no second decision with a stake. Given up by not picking it: the mechanism felt from inside, which the pick shows from outside through the figures that hesitate at the box.

**C. The Two Huts** (strategic). The player runs the girls' hut; a rival parent runs the boys' hut on the next pitch, sharing the same regulars; whoever forces the box wins the jar and loses regulars to the other hut, and the rival copies whatever filled the jar last season. Thinking before pressing: what the rival will do. Discovery: both forcing drains both. Fun: anticipation, agency. Replay: yes. Dropped because the paper has no rival and the competition would be the game's whole mechanism, with the self-image finding reduced to a number in it.

Hybrid considered: A with B's inside view, by letting the player tap one regular to see their thought bubble at the screen. Kept as colour in the run, not as a control.

## 8. The first five minutes

**The pick, A, as its advocate.** 0:00 a cardboard poster: THE NO-THANKS BOX, "Paint the sign. Choose the button. Open the hut." and the aim in one line. Tap. 0:15 Season 1 of 5. A drawn tablet on a hut counter shows the sign with four amounts, a Continue button and two unticked boxes. Six marker-chips for the smallest amount; two for the button. The regulars, twenty-four round-headed figures in bobble hats on the terrace, all grey. A jar drawn as a fundraising thermometer, empty, £700 at the top. The stranger reads: "Nobody watches what a regular presses." They pick £10 because it looks ordinary and leave the button on Continue because the other one sounds rude. Open the hut. 0:40 figures step up one by one; a finger on the drawn screen taps £20, a coin drops, the jar rises; mostly it taps Continue and the figure walks on grey. Eight gold. "8 of 24 gave: £130. 16 pressed Continue." The stranger wonders whether a bigger sign brings more. 1:10 Season 2: they paint £20. Two gold. "2 of 24 gave: £40." Frown, then the thought: the sign put people off. 1:50 Season 3: back to £10, and now the box, because the jar is a long way from £700. The run: figures pause at the boxes; some tick, red; some, after the pause, tap the smallest amount instead, gold with a wobble. "13 of 24 gave: £170, 5 of them the smallest amount rather than tick. 11 ticked a box." Grin. 2:40 Season 4 opens with a gap on the terrace: "Of the 11 who ticked, 4 don't come to the screen now: 3 at the hatch, 1 at the van." The frown that matters. The stranger weighs the jar (£340 of £700, two seasons left) against the terrace. Box again, at £10 or dearer? They box. 3:30 Season 5, more gaps, the last box. 4:10 The year after: the hut as they left it. 4:20 The verdict: the girls go, or are £55 short; 15 at the screen, 6 at the hatch, 3 at the van; the cheapest way with these regulars was the box in the last two seasons only. Then what the opera found.

**The runner-up, C, as its advocate.** 0:00 two huts on two pitches. 0:20 the rival's sign is visible; the player paints theirs. 0:50 regulars drift to whichever hut asked less. 1:30 the player forces the box and the jar jumps; 2:10 the rival copies; 2:40 both terraces thin and the van is full. The player anticipates the rival from season 2 on, which is real deliberation, but the self-image finding has become "the box works", one line, and the rest is a duel the paper never ran.

**The pick's dullest minute.** Season 5 for a player who has already seen the gaps and has the jar within reach: they box at the sign that worked, without a thought. What is still unknown then: whether the jar makes it (the givers are known, the rather-givers are not until they pause) and what the year after will cost. The cold reader's report decides whether that is enough; the numbers say the sign under the box is a second decision (the £10 box costs fewer regulars per pound than the £20 box, and the £5 box converts more people for less money), so a thinking player still has one.

**What the first action needs:** nothing beyond the screen: a sign with amounts and a button. The first idea (a higher sign brings fewer) is produced by play in season 2; the box's cost is produced in season 4's first screen; nothing is borrowed.

## 9. Playing it in numbers

`node numbers.js 300` → `numbers-result.txt`. First-season table at every sign, box on and off; whole plans over 300 fair villages; the best plans by search.

| plan (five seasons) | jar £ | tour | hut over six years £ | regulars at end: screen / hatch / van |
|---|---|---|---|---|
| plain £10 all five (the paper's T1) | 496 | 0% | 21,600 | 24 / 0 / 0 |
| plain £5 all five | 505 | 0% | 21,600 | 24 / 0 / 0 |
| plain £20 all five (the paper's T2) | 239 | 0% | 21,600 | 24 / 0 / 0 |
| plain £50 all five (greedy) | 30 | 0% | 21,600 | 24 / 0 / 0 |
| raise the sign each year (the paper's own move) | 260 | 0% | 21,600 | 24 / 0 / 0 |
| box every season at £10 | 882 | 97% | 19,687 | 15.5 / 5.0 / 3.5 |
| box every season at £20 (the paper's T3) | 915 | 90% | 18,745 | 11.3 / 7.5 / 5.3 |
| box every season at £50 | 254 | 9% | 17,388 | 5.0 / 11.3 / 7.7 |
| box first season only, then plain £10 | 573 | 12% | 20,683 | 21 / 1.8 / 1.2 |
| box last season only, plain £10 before | 573 | 12% | 21,417 | 21 / 1.8 / 1.2 |
| plain £5, then box £10 for the last two | 656 | 28% | 21,101 | 18.8 / 3.0 / 2.1 |
| plain £5, then box £10 for the last three | 731 | 71% | 20,692 | 17.3 / 4.0 / 2.7 |
| plain £5, then box £20 for the last three | 751 | 70% | 20,255 | 13.9 / 6.0 / 4.1 |

What it showed and changed:

- **A first draft had no cost that bit.** With the hut at £40 a card and the village's giving scaled up thirty-fold, the box earned more than it ever lost, so "box every season" won everything. The scaling had broken the paper's proportion between the ask and the business (46c gained against €17–53 of ticket buying moved, per head). The card went to £150, the leavers to three in ten of the tickers, and four in ten of those to the van. The game is still far kinder to the box than the paper's proportions; the memo says so and the About screen too.
- **A first draft had a loophole:** with a £1 sign and the box, nearly everyone paid a pound rather than tick, so the box cost nothing. That came from an ego-cost distribution with no mass at zero. The paper's own model has egoists with and without ego concern; now most regulars don't mind ticking at all (P0), and the box's tickers are roughly the same people whatever the sign, so the box's cost cannot be dodged by asking for less.
- **A first draft let the best-plan search exploit luck:** per-season draws of mood and avoidance let it find seasons where ticks happened to drive nobody off. Every draw is now a trait of a regular (gift in mind, ego cost, how many ticks they bear, where they go), so the same sign draws the same people every season and the yardstick is the regulars, not the dice.
- **Later is cheaper, and the search is restricted to that shape** (one sign with the box off, then the box for the last k seasons at one sign), so the verdict's "cheapest way" reads as a plan a person could have made.
- **The sign alone cannot send the girls, and the box for the last three seasons can:** the village is re-drawn (the seed stepped) until both hold, a floor and not a ramp; 38% of seeds pass as drawn. Without it, in a third of villages the box's lesson never came or the aim could not be met.
- **Both sides of the trade-off are inside the stretch of play:** the box's gain is seen the season it is on; its cost is seen the season after, and the year after the last season is counted in the verdict so that the last box is not free.
- **Spread:** never boxing reaches the tour on no fair village; boxing late at the right sign on about two-thirds; boxing every season on nine in ten but at the cost of a third of the regulars. A player can get it wrong in three ways the paper names: raise the sign (fewer givers), box early (the loss compounds), box dearly (more tickers, more leavers).

## 10. The pick, and why

**A, The Sign-Painter.** It is the only concept where every one of the paper's three findings is something the player does and then meets: raise the sign and lose givers, force the box and triple them, and pay for it on the terrace next season. The deliberation is real from season 2 (the sign) and sharp from season 4 (the box against the gaps); the numbers show a losing road for each of the paper's reasons. Runner-up: C, The Two Huts. Switch condition: a cold reader who cannot name a press they had to think about after season 3, which would mean the sign-and-box decisions collapse into "box at the end", and a rival would be the way to keep the player anticipating. The reckless concept, B, would have given the mechanism from inside, a self-image meter the player feels drop; it was not picked because its one real moment is a demonstration and its payoff is entirely ours.

## 11. The shape

One sentence: five seasons of paint-the-sign, open-the-hut, read-the-terrace, then the year after and the verdict; the paper asked for it because its finding is a short-run gain and a next-season cost, so the unit of play has to be a season and there have to be enough of them for the cost to arrive while the player can still act.

Five seasons: one to practise, one to meet the sign's effect, one for the box, one to meet its cost, one to use what was learned; the year after the last is shown and counted, not played. Screens: start; per season a decide screen and a run that ends at rest with a summary; the year after; the verdict; How to play; About. Presets: none; the paper's conditions are places on the sign (£10 and £20) and a state of the button, not a menu. Order: the player's, with the box's cost arriving the season after it is used. Score: the club's money over the six years, against the cheapest plan that still sends the girls, with the tour as the fate; the regulars at the end stated in words.

## 12. Controls, mechanism, feedback, moment

Controls: the smallest amount on the sign, six marker chips (£1 £2 £5 £10 £20 £50; the other three amounts follow on the 1-2-5 ladder, the paper's own grids being the £10 and £20 notches); the button, two chips (Continue; two boxes). Each season starts unpainted. Mechanism: extended reconstruction, `mechanism.js`. Feedback: the drop (each regular takes a colour as they pass the screen: gold gave, grey pressed past, red ticked) and the fill (the jar as a fundraising thermometer). The moment: the first box season's run, and the next season's first screen with gaps on the terrace.

## 13. The look

Register: **Drawn**, felt-tip marker on brown cardboard: the fundraising poster taped to the hut, with the jar drawn as a thermometer. From the setting: a village tea hut on a Saturday. Palette: cardboard (#C8A96E), marker black (#1F1A14), marker red (#D7263D), pitch green (#2E8B57), highlighter yellow (#FFD93D), marker blue (#2457A6), paper white (#FAF6EC). Type: Permanent Marker for the title, the sign and the big lines; Patrick Hand for everything else; both embedded. Buttons: white paper labels with a hand-drawn wobbly marker outline. The one visual rule: everything on screen is drawn in marker on cardboard, the numbers included (the jar's thermometer, the hut's till), and nothing is typed into a card. On the play screen: the drawn tablet (the sign, the button, as the regular sees it: what will they see?), the terrace of twenty-four regulars (who gave, who ticked, who is missing?), the jar (how far to the tour?), the hut's till (what the hut took). Four things, big.

## 14. What is cut

Frequent buyers (Appendix A4), festival-ticket buyers, the donor-loyalty correlation (Tables 4–7's donor dummy: a correlation the paper does not claim as causal, so the game's givers are not made more loyal), the time-window and placebo robustness (Figure 1, A5), the post-study probability (Table A9), the regressions' controls. The paper's two boxes are kept as colour: tickers of "I've already given" are counted with the tickers and named in the summary.

## 15. Divergences and inventions

- **The world:** a village tea hut, season cards at £150, a hatch, a van, a tour costing £700: all ours; each stands for the opera's ticket website, its box office and phone (the hatch: the club keeps the money, the sign never reaches them again), the loss the paper warns of elsewhere (the van), and the fundraiser's own objective.
- **Scale:** the village gives about thirty times as readily as opera-goers, so that a season of 24 regulars shows the pattern; the ratios between signs and between box and no box are the paper's.
- **The sign below £10 and above £20:** the paper ran two grids; the hump below (a low sign shrinks the gift in mind) and the cliff above (a high sign deters, and smallest-amount givers often skip) are the paper's discussion made into rules with strengths of ours.
- **The box's extra givers give the smallest amount** (Figure A3: the extra T3 gifts sit at the minimum); the paper's higher T3 average came from a few large gifts the game's version does not reproduce.
- **Avoidance:** three in ten tickers leave the screen for good; the paper measured one next season. Every tick is a fresh chance to leave; the paper ran the box once. Four in ten leavers go to the van: at the opera nearly all substituted.
- **The year after** is counted in the verdict so that the last season's box has a cost.
- **A fair village:** the seed is stepped until the sign alone cannot pay for the tour and the box for the last three seasons can.
- **No season-to-season wobble:** the same sign draws the same regulars; the author can add wobble in the config block.
- **The clock:** a season is one visit per regular; really they come every Saturday.

## Mechanism kind and claim boundaries

**Extended** (a reconstruction of the paper's three points, run past them). The game demonstrates what the paper's explanation produces in a world the paper never visited: six signs, a box on or off for five seasons, a hut with a hatch and a van. It invents every rule the paper does not give: the shape of giving across signs, the ego-cost distribution, the hut's economics, the shares who leave and where they go, the tour's price. Wherever play passes through something the paper measured (the £10 and £20 signs, the box at £20, the next season's avoidance), the game gives roughly what the paper found, checked in `calibration.js`. The paper establishes: at one opera house, doubling the grid halved response; forcing the admission multiplied it; the box's customers bought a third fewer tickets online the next season and nearly all of that moved to other channels. The paper does not establish what a village hut would do, that any van exists, or that a second box season costs more than the first.

What is the paper's and what is the game's: the three findings above are the paper's. That boxing late is cheaper than boxing early, that the £10 box costs fewer regulars per pound than the £20 box, and that the tour is bought at the hut's expense are the game's, and the About screen says so.

## Calibration plan and result

Plan: `calibration.js` runs `mechanism.js` headless on 600 villages per cell and checks (1) the paper's three treatments: response ratios T1/T2 and T3/T2 within 25% of 2.7 and 4.3; return ratios above 1.5 and 3 (paper 2.3 and 6.3); medians 20/20/20; the T3 extra gifts at the minimum; the "already given" share within 40% of 9%; (2) the long run: leavers within 10% of LAMBDA, van share within 15% of NU, a second box season drives more away; (3) the game's world for making sense: the sign hump, tickers rising with the sign, the fair-village floor (over 30% of seeds, every fair village has a sensible plan that sends the girls, none where the sign alone does, the box every season sends them on at least 85%), later boxing never dearer than earlier, determinism of the seed.

Result: see `calibration-result.txt`: all 22 checks pass. Known deviation recorded there: the game's £10 sign draws smaller gifts relative to the £20 sign (ratio 0.62) than the paper's (0.92).

## Build log

- **Mechanism first.** `mechanism.js` written before any HTML; `numbers.js` ran the whole-plan table over 300 fair villages and `calibration.js` the 22 checks. Four rounds of tuning are in section 5 and the calibration section: the "£1 and box" loophole (fixed by putting mass at zero in the admission cost and letting rather-givers pay the smallest amount), symmetric anchoring that reversed the £10 > £20 ordering (fixed by anchoring only below £10), a best-plan search that exploited per-season luck (fixed by drawing everything per person, once, and restricting the search to plain-then-box-last-k), and a card price that let the hut's takings swamp the jar (card £150).
- **Placeholder loop** (`loop.js`, `loop-log.txt`): one village played by hand in numbers. The trade-off bites: plain signs never reach £700 on a fair village, the box reaches it, the box costs regulars, and when to start boxing is the press that needs thought.
- **Skin.** Felt-tip on cardboard; Permanent Marker for headings and buttons, Patrick Hand for prose, both embedded. The tablet in the middle of the season screen shows what the regular will see, before and during the run. Twenty-four SVG figures on the terrace; the jar beside them with the £700 line drawn across it.
- **Screenshots** (`shots.js`): first pass showed every figure wearing every mark at once, because class selectors do not reach inside an SVG `<use>`; fixed with inherited CSS variables. The jar's "£700" label collided with the amount; the tour line now sits at 72% of the jar with the label above it. "1 pay cash" made singular. "Pressed past" became "pressed Continue" everywhere.
- **Session test** (`session-test.js`, `session-log.txt`): three games in one page load, help opened mid-play and returned, "Same regulars" keeps the village, "Play again" draws a new one, every season's jar and the verdict's regulars match `runPlan` on the same seed, no console errors, no horizontal scroll.
- **Cold reads** (`cold-read.txt`): two rounds. The first reader found the paper's discovery and three presses that needed thought, and listed defects: "the opera" used on seven screens before it was introduced; the gift breakdown "£10 (3), £20 (5), £50" forcing rereads; figures with no legend; "press Next season" on the screen whose button says "The year after"; "Two boxes to tick" when one is ticked; "the club" and "£150 a season" without a source; the action button below the fold on season-over screens. All fixed on the screens where they happened: every opera line now opens "In the paper behind this game, an opera house…", gifts are listed as "3 gave £10, 5 gave £20", a legend sits under the terrace, the season-over box scrolls into view, the button is "Must tick a box", money is "the jar and the season cards", the card price is named where it is used. The second reader reread nothing, named the season-4 choice as the press it had to think about, and stated the finding. Its remaining notes are in the author-note.
