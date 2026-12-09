# Enough to Tip — design memo

## 0. Given

SH. Mine, substance title, nothing else added.

## 1. Paper

Schweighofer-Kodritsch, S., Huck, S. & Humphreys, M. (2025). *Political salience, endogenous bandwagoning, and regime resilience.* Games and Economic Behavior 154: 79–96. https://doi.org/10.1016/j.geb.2025.08.011. Open access (CC BY). Replication code for the figures at https://osf.io/jzstg/ (not fetched; the PDF alone was available). Received 7 June 2024, online 4 September 2025.

## 2. What the paper hands over

**Primary: a model**, ported. A unit mass of citizens, each with an idiosyncratic payoff from attacking the regime, ε_i on [−1, α], distributed by F. An attack of size m succeeds with probability p(m). Failed attackers are punished by the regime (ρ_D), and those who defended a regime that fell are punished by the winners (ρ_A). Political salience σ ∈ [0, 1] weights expressive motives against sanctioning concerns: citizen i attacks iff σε_i + (1 − σ)(p(m)ρ_A − (1 − p(m))ρ_D) ≥ 0 (eq. 1). The attack response function μ(m) = 1 − F(τ(m)) with the threshold τ(m) = (ρ_D + ρ_A)(p(m_0) − p(m))/σ̃, σ̃ = σ/(1 − σ) (eqs. 3 and 5); equilibria are its fixed points; stable where its slope is below one. Section 2.4 adds the dynamics: citizens respond to the previous period's attack size, so from a shock the attack grows where μ(m) > m and shrinks where μ(m) < m, and the resilience of "none attack" is the distance to its threat point, the nearest unstable equilibrium.

**Secondary: a fully solved illustration** (Section 2.5): p(m) = m, ε uniform on [−1, 0.5], so a third of citizens oppose the regime (m_1 = 1/3), the countervailing-coordination share is m_0 = ρ_D/(ρ_D + ρ_A), and the interior equilibrium is m* = (0.5σ̃ − ρ_D)/((0.5σ̃ − ρ_D) + (σ̃ − ρ_A)). Figure 3 fixes ρ_A = 1 and varies ρ_D. The game runs exactly this illustration, with ρ_A = 1, on a town of thirty people.

## 3. The discovery, and its kind

**A counterintuitive result, with a mechanism made intelligible underneath it.** The public and much of the field assume that a citizenry that cares more about politics is harder for an insurgent to tip. The paper shows it depends on the regime's safeguards. With weak safeguards (regime sanctions on failed attackers below what the winners would impose on defenders: m_0 < m_1), rising salience pulls the threat point of "none attack" towards zero: ever smaller shocks tip society into a full attack, and at a middling level of salience "none attack" ceases to be an equilibrium at all. With strong safeguards (m_0 > m_1), rising salience pushes the threat point away, until "none attack" is the unique equilibrium and no shock of any size holds. At very high salience, sanctions stop mattering on either side: everyone expresses their values, bandwagoning vanishes, and a third of citizens attack whatever happens around them.

The mechanism: bandwagoning. At low salience almost everything is fear, and fear is the same for everybody, so everyone jumps the same way together; which way depends only on whether the crowd is above or below m_0. Salience lets values back in, so the citizens who were only defending out of fear of the courts (weak opponents) are the first to leave the regime's side as salience rises, and those who were only attacking out of fear of the winners are the first to go home.

## 4. The core narrative

A plotter is sent from town to town to pay people to march against the government on day one. Every person in a town weighs three things: how much they want the government gone, the cells they face if they march and the march fails, and the cells they face if they stay home and the march wins. Pay enough people and the fear flips: others join, more join, the town is taken. Pay too few and the crowd melts away and the marchers go to the cells. The plotter expects a town that cares about politics to be harder, and finds that when the courts are soft, a town that cares is tipped by a handful, and when the courts are hard, a town that cares cannot be tipped at all, however many are paid. In a town where people care about nothing else, paying is pointless: a third march on their own and the rest never will.

## 5. Who lives in the paper, and who could stand outside it

- **The citizen** (agent): chooses attack or defend. Negligible on the outcome by construction (a unit mass); the paper says so. No agency for a player; dead as a seat.
- **The regime** (controller): sets ρ_D, "the policy tool in our model" (Proposition 2). The player would set the courts' harshness against a rising tide of salience. Needs a designer's cost on harshness or it has one right setting. The runner-up.
- **The shock** (the paper's section 2.4): a belief shock or an actual movement, "the rise of a small local anti-regime movement", of size δ. Whoever stages it is a seat the paper describes but does not name. The player as the one who stages the shock controls the paper's δ directly, counts it in people, and reads the paper's resilience, the threat point, as the number they need.
- **Salience** (the paper is agnostic about its source; names elites and the media): a dial a press baron or a feed could turn. The reckless concept.
- **The experimenter**: nobody measures anything; a model paper.

## 6. The aim and the verdict

**Aim**, as the player reads it: *Take each town for the Marshal, paying as few marchers as it takes.*

**Verdict**, as the end screen carries it: first line, large: how many of the seven towns fell and what the plotter cleared, against the best a plotter can do, and a fate in the Marshal's words. Then the turn: the paper's own sentence, from the other side: a town with soft courts is safest when nobody cares, and in danger the moment people start to; a town with hard courts gets safer the more people care; and when people care about nothing else, courts and crowds stop mattering and the town simply shows its colours. Then the map the player drew by playing: for every town, the crowd that was enough beside the crowd the player paid.

## 7. Three concepts

**A. The Plotter** (position: the shock, an agent the paper describes and does not name; format: discovery with a score). Control: one slider, how many of the thirty to pay to march on day one. Before pressing, the player weighs the town's mood and its courts against what the last town taught them, and the cost of each marcher against the fee. After pressing, they watch the crowd day by day: the fear line slides, people step into the square or go home, and the crowd grows to all, shrinks to nobody, or stands. Discovery: town two, where the same soft courts and a town that now cares some are tipped by two people where five were needed before; and town four, where the same rising care in a hard-courts town needs eighteen where fourteen were needed, then town five, where even thirty unwind to nobody. Fun: anticipation (will it catch?), agency (the number was mine), discovery (the reverse), mastery (the test town). Replay: play the towns the other way round, or pay nobody everywhere and watch what moves on its own.

**B. The Minister** (controller; challenge). Control: the harshness of the courts against failed marchers, at a price in legitimacy each season; the mood is weather and rises through the game; a shock of random size lands each season. Deliberation: how much harshness is enough for this mood. Discovery: a setting that held at low mood fails at middling mood (complacency, which the paper names as the danger), and at high mood no setting matters. Fun: anticipation, mastery. Replay: a second run with the mood sequence reversed. Weaker because the control is an abstract number (a sentence length) that is not in the picture of the town, and because the price of harshness is wholly the designer's.

**C. The Feed** (outsider; reckless). The player is the engineer tuning how much politics a town's feed pushes: salience is the dial, and revenue rises with it; the courts are a preset per country; a random shock lands each quarter. Discovery: the same dial that is pure profit in the hard-courts country tips the soft-courts country before it gets halfway. Fun: push-your-luck anticipation, discovery. Reckless because the player's lever is the one the paper is agnostic about, because the shock is drawn rather than chosen, and because "engagement" and a coup are an odd pair of units for one score. Its walkthrough: minute one, a dial and a revenue counter, a town below it; the player pushes the dial, revenue climbs, a small riot comes and goes; minute two, pushes further, revenue climbs, a riot comes and the town falls, game over for that country; the player did not see the threat point move and does not know what they did wrong except "too far"; minute three, the hard-courts country, the dial goes all the way and nothing falls; minute four, there is nothing left to decide. Fails the dullest-minute test by minute four, and the player never operates the mechanism; they operate a parameter of it. If it had been picked, it would have given the paper's headline comparative static to the player's own hand, which the Plotter gives only as weather.

## 8. The first five minutes

**The Plotter, by its advocate.** Minute one: a cream poster, a red wedge, the title, three lines saying what my hands will do and one line saying the aim. I press Begin. A town: a row of thirty small figures from black on the left to red on the right, a strip under them saying the left ones want the government kept and the right ones want it gone, a meter saying this town cares little about politics, and two cell-door marks: the courts give a failed marcher twenty days, the Marshal gives a stay-at-home a hundred if the march wins. A slider: "pay N to march on day one"; as I drag it, the rightmost figures light up red and the price shows. I am wondering how many it takes to make the rest follow. Nobody has told me. I think: the courts are soft, the Marshal is harsh, people will follow once the march looks like winning. I pay eight. Minute two: day two: a red line slides along the row to its far left; everyone to its right steps up into the square, which is everyone; the ledger says marching risked about fifteen days and staying about twenty-seven, fear pushed toward the square. Thirty in the square, the town is taken, the Marshal pays thirty, I spent eight. I grin. Town two: same soft courts, but the meter says the town cares some. I expect it to be harder and pay twelve. The line slides more slowly, the square fills over five days, taken; the sum says I cleared eighteen. Minute three: town three, hard courts, cares little. I pay twelve; the line barely moves, next day my twelve go home, the courts take them, I lose twelve. I frown and learn: hard courts need a crowd. Town four, hard courts, cares some. I think: last time caring made it easier, so pay about what town three needed, fourteen; the square thins to eleven, five, nobody. Minute four: town five, hard courts, cares a lot; I pay twenty-five and watch the crowd unwind day by day to nobody; the game says this is a town no crowd can take. Town six, soft courts, cares about nothing else: I pay nobody and eleven march on their own; the dice give it to me or not. Minute five: the test town, middling courts, cares some; I weigh it, pay ten, it takes. The verdict: five towns, what I cleared against the best, the Marshal's word, then the turn, then the map of the seven towns with the crowd that was enough beside mine.

**The Minister, by its advocate.** Minute one: a town, a mood meter at "cares little", a slider for the courts' sentence, a budget. I set a light sentence, a riot of four people comes, melts away. Minute two: the mood rises to "some"; I keep the light sentence, a riot of two people comes and the whole town is in the square; the government falls; I frown and restart. Minute three: I set a heavy sentence from the start, pay for it, the mood rises, riots come and go, the game says the town is now safe whatever comes. Minute four: the mood is "nothing else"; a third are in the square whatever I set; the game explains. Minute five: a second run with the budget tight. The deliberation is real in minute two and gone by minute three; the sentence is set and left.

**The Plotter's dullest minute.** The first press made without a thought is the slider in town seven, if the player has learned "courts × care" and simply interpolates. By then they know: soft courts, more care, fewer; hard courts, more care, more or impossible; nothing-else, pay nobody. The test town asks them to combine two things they have only seen separately (middling courts, caring some), which is a decision still. Nothing is read off the screen: the threat point is never shown before the press.

## 9. Playing it in numbers

A thirty-person town with the illustration's values (quantiles of uniform on [−1, 0.5]), p(m) = m, ρ_A = 1; a taken town pays 30, a marcher costs 1. The crowd the player pays marches on day one; from day two everyone, paid or not, follows eq. (1) against the previous day's crowd, until the crowd repeats itself. "Finals" are the crowd the cascade ends at, for every number paid from 0 to 30.

| Town | mood σ | courts ρ_D | paper's threat point | first n that tips | finals, n = 0..30 |
|---|---|---|---|---|---|
| 1 soft, cares little | 0.05 | 0.2 | 0.155 | 5 | 0 ×5, then 30 |
| 2 soft, cares some | 0.25 | 0.2 | 0.048 | 2 | 0 ×2, then 30 |
| 3 hard, cares little | 0.05 | 0.8 | 0.45 | 14 | 0 ×14, then 30 |
| 4 hard, cares some | 0.38 | 0.8 | 0.56 | 18 | 0 ×17, 17 stands, then 30 |
| 5 hard, cares a lot | 0.6 | 0.8 | none (unique "none attack") | never | 0 everywhere; from 30 it unwinds over 12 days |
| 6 soft, nothing else | 0.85 | 0.2 | — (unique interior, 0.36) | never | 11 everywhere (dice at 11/30) |
| 7 test: middling courts, cares some | 0.3 | 0.4 | 0.245 | 8 | 0 ×7, 7 stands, then 30 |

(A first draft ran on ρ_D = 0.25/0.45 and σ = 0.28/0.3/0.4 and gave the same shape; the moods were moved to the shipped values to reduce standstills. The table here is the shipped one, reproduced in `calibration-result.txt`.)

Ways of playing, coins cleared over the seven towns (shipped parameters; dice town counted at its expected value):

| Way of playing | total |
|---|---|
| Optimum (first crowd that tips; nobody where nothing tips) | 114 |
| Pay nobody, ever | 11 |
| Pay everyone, ever (the cautious plotter) | −49 |
| Pay half everywhere | 26 |
| Pay a third everywhere | 31 |
| The intuitive plotter: "caring is harder" (8 / 16 / 24 by mood) | −11 |
| The plotter who learned town two and over-generalised: "caring is easier" (8 / 3 / 1) | 44 |

What it changed: the spread is wide, every option on the slider is taken by some way of playing, and the two wrong branches the paper names (safeguards ignored in either direction) each lose in named towns. The cautious plotter loses most, so paying is scarce. The standstills near the threshold (17 in town 4, 7 in town 7) are the discrete town's version of the paper's unstable equilibrium; the game names them ("the crowd stood still") and lets the paper's own success rule decide by dice. The score ranks paths and the best path is the threshold in every town; it wins by no loophole, since the fee and the cost only scale the penalty for a miss and never move the threshold (checked in calibration under fee 60 and cost 2).

## 10. The pick, and why

**The Plotter.** It is the only concept in which the player's control is a thing in the picture (people), the mechanism runs in front of them day by day with its parts visible (the line, the bandwagoners), and the number they need is the paper's own measure of resilience. The author test: the authors would play it to see the threat point move with their own hands, from the side the paper writes about but never seats. The risk taken: the player is the villain for five minutes; the verdict turns them round.

**Runner-up:** The Minister. Switch if the cold reader cannot name a press they had to think about in the Plotter, which would mean the number reads as a guess; the Minister's sentence slider has a budget that forces deliberation every season.

**The reckless one** (The Feed) was not picked; it would have given the paper's headline comparative static to the player's hand, and loses because by minute four there is nothing to decide and the player never sees the mechanism's parts.

## 11. The shape

Seven towns, one press each, in the order the discovery needs, not the paper's: the paper asked for it by putting its whole story into two comparative statics (salience under weak safeguards, salience under strong) and one boundary case (pure expression), so the towns walk one factor at a time: soft courts with care rising, hard courts with care rising to the point where nothing tips, then care so high that fear is irrelevant, then one town the player has not seen. Screens: start, town (one per town, the same screen with the picture), end, how to play, about. Presets are the paper's regimes: weak safeguards (2ρ_D < ρ_A), strong (2ρ_D > ρ_A), low, middling and high salience (Fig. 2), the unique-interior case (Lemma 1 ii). Score: coins cleared, against the best. No retry past town seven; a restart from the end screen.

## 12. Controls, mechanism, feedback, moment

**Control:** one slider, 0 to 30, "pay N to march on day one"; the paid figures light up in the row and the price shows; a button "March" (or "Pay nobody, watch the town" at 0).

**Mechanism:** eq. (1) per person, with p(m) = m and the uniform values, against the previous day's crowd; days until the crowd repeats or fourteen days; success with probability equal to the final crowd's share (the paper's p); a seeded die, seed shown on the end screen.

**Feedback:** the line (τ, the paper's eq. 3) slides along the row; figures step up into the square or go home; a ledger under the picture gives the two fears for the crowd of the day as days in a cell and says which way fear pushes; the count of the day; then the outcome in the game's voice and the sum (fee minus pay).

**Moment:** town two, when two are enough where five were; town four and five, when the same rise in care makes eighteen necessary and then nothing enough.

## 13. The look

**Register:** Worldly, a Soviet constructivist poster: the subject supplied it (an agitator, a crowd, a square, a wedge). **Palette:** paper cream `#EFE4C8`, poster red `#C8201A`, ink black `#17150F`, a muted ochre `#B89A5A` for secondary text, and nothing else; the two sides of the town are black (want the government kept) and red (want it gone). **Type:** Oswald 700 for display, Barlow 400/600 for text, embedded. **Buttons:** solid black rectangles with cream capitals, a red one for the move that commits; no rounding, no shadow. **The one visual rule:** the red wedge. The line that slides along the row is a wedge, the marchers stand in a red field, the title carries the wedge, and the verdict's map is drawn with wedges. The play screen shows: the row of thirty figures (the town, who wants what), the square above it (who marches), the wedge (where fear sets the line today), the mood meter and the two cell doors (the town's conditions), the slider (what I pay), and the ledger (the sum of the day). Six things, the figures large enough to count by tens.

## 14. What is cut

The general F and p (the game runs the illustration only). Comparative statics in ρ_D (Fig. 3) beyond the two settings and the test town's third. The genericity assumption and the tangency cases (Appendix B). The multimodal example of Appendix D. The median-voter microfoundation (Appendix A); the game treats a citizen's wish as a quantity in days. Stability as a local property is shown only through what the cascade does.

## 15. Divergences

- **Clock:** the paper's dynamic is period-by-period best response to the previous period's attack; the game calls a period a day and caps the cascade at fourteen days (the illustration settles well before that at these parameters; a cap exists so that a standstill is declared).
- **Population:** thirty people at the quantiles of the uniform distribution instead of a continuum. Consequence: the threat point is a count, and the discrete map has standstills one or two people wide near the threshold, which the continuum does not; named on screen and resolved by the paper's p(m).
- **Units:** punishments and wishes are shown as days in a cell (ρ_A = 100 days, ρ_D = 20, 80 or 40 days; a wish from −100 to +50 days). The ratios are the paper's; the unit is ours.
- **Salience in words:** σ = 0.05, 0.25, 0.38, 0.6, 0.85 (0.3 in the test town) are shown as "cares little / some / some / a lot / about nothing else" with the share under the meter.
- **Payoffs:** the fee and the marcher's price are ours; the paper gives the shock no cost and the plotter no fee. The threshold does not depend on them.
- **The shock's composition:** the paid marchers are the keenest N; the paper's shock is a mass without identity. From day two identity is irrelevant in both.
- **Success:** p(m) = m is read as a die rolled once at the end of the cascade; the paper's p is the probability the attack of size m succeeds.

## 16. Mechanism kind and claim boundaries

**Ported.** The game runs the paper's illustration (Section 2.5) under the paper's best-response dynamic (Section 2.4).

- **The game demonstrates** the behaviour of that model: that the crowd needed to tip a town shrinks with salience when the courts are soft and grows when they are hard, that at high salience under hard courts no crowd holds, and that at very high salience a third march regardless.
- **The game assumes** the illustration's functional forms (linear success, uniform values with a third opposed), ρ_A = 1, the five salience levels, three court settings, thirty people, the fee and the marcher's price, and that a cascade's end is a single draw with the paper's success probability.
- **The paper establishes** Lemma 1, Propositions 1 and 2 and Corollary 1 for general F and p under its genericity assumption: the comparative statics of equilibria and threat points in salience and in sanctions. It does not establish that any real polity is like the model, and the game never implies it does.

The discovery staged in towns two, four and five follows from the paper's mechanism (Proposition 1 iii, Corollary 1, Fig. 2), not from the fee or the price: with finals of 0 or 1 the best crowd is the first that tips whatever the fee exceeds. The standstill in towns four and seven is a design consequence of discreteness and is presented as what it is.

## 17. Calibration plan

Against the paper's closed forms for the illustration, in `calibration.js`:

1. m_1 = 1 − F(0) = 1/3: ten of thirty figures have a positive wish.
2. m_0 = ρ_D/(ρ_D + ρ_A) for each court setting: the continuous crowd at which the two fears balance (tolerance 1e-9), and in the town the fear ledger balances at that crowd.
3. Threshold τ(m) of eq. (3) equals the line the game draws, for random m, σ, ρ_D (1e-9).
4. The continuous attack response μ(m) = 1 − F(τ(m)) of eq. (5) and the town's count agree within one person for random m, σ, ρ_D.
5. The interior equilibrium formula of Section 2.5 is a fixed point of μ wherever it lies in (0, 1) (1e-9), and the paper's existence conditions for "none attack" (σ̃ ≤ 2ρ_D) and "all attack" (σ̃ ≤ ρ_A) hold in μ.
6. Fig. 2 in words: for weak safeguards (2ρ_D < ρ_A) the threat point falls in σ and reaches 0 at σ̃ = 2ρ_D; for strong (2ρ_D > ρ_A) it rises in σ and "none attack" is unique for 1 ≤ σ̃ < 2ρ_D; above, a unique interior equilibrium decreasing in ρ_D (Proposition 2 for the stable case) and in σ, approaching m_1.
7. The town's first-tipping count equals ceil of the continuous threat point times thirty, within one person, for the shipped towns; the cascade from thirty in town five unwinds to zero; town six ends at the same count from every start.
8. The score: the best path is the first tipping count in every town and does not change under fee 60 or price 2; the die's long-run frequency equals the final share over a thousand seeds.

## 18. Calibration result

`node calibration.js`: all 50 checks pass (`calibration-result.txt`). The thirty-person town agrees with the paper's eq. (3) threshold exactly and with its eq. (5) attack response within one person on 2000 random draws; the illustration's interior equilibrium is a fixed point wherever it exists; the existence conditions for "none attack" and "all attack", the direction of the threat point in salience under weak and strong safeguards, the unique-equilibrium range, Proposition 2's sign and Lemma 1's limit all hold. The shipped towns' first tipping counts are 5, 2, 14, 18, none, none, 8, each within one person of thirty times the paper's threat point. The best play does not move under a doubled fee and price. Only the PDF was available; no number was read off a figure, since the illustration is solved in closed form.

## 19. Build log

- Mechanism written headless (`mechanism.js`), calibration passed at the second run: the first run's four failures were the memo's draft expectations for towns 1, 2, 4 and 7 at the draft court settings, not the mechanism; a scan of moods settled on the shipped values, which have at most one standstill per threshold town.
- Loop on placeholder graphics (`loop.js`, `loop-log.txt`): read as the stranger, every day changes something visible, the ledger says which way fear pushes, and the outcome is stated before the tally. One change from it: the confirming day on which nobody moves now says so.
- Skin: constructivist poster, Oswald 700 and Barlow, the wedge as the line, paper, red, ink and ochre only.
- Browser session (`session-test.js`, `session-log.txt`): a plausible stranger's run and an optimal run, help opened and returned from mid-play, a restart; no page errors, no horizontal scroll at 380 px; screenshots `screenshot-*.png`. The first session found a bug (the pay caption replaced the elements it then wrote to) and fixed it; the review of screenshots moved the poster title into the SVG with a paper stroke, spaced the end map, moved the fear-line label beside the line, shortened the slider caption and added a one-line discovery under the fate on the end screen.
- Cold reads (`cold-read.txt`): two fresh agents, each given the HTML and nothing else. Both named a press they had to think about (town 3 for both; town 5 for the second) and gave the paper's sentence as the finding. The first read's surprises about rules led to the Marshal and the books being introduced on the start screen, the paid crowd previewed in the picture, "one move per town" and the three kinds of outcome named before the first press, and clearer outcome lines; the second's led to the fear line being drawn before it first moves and the ledger saying by how much fear pushes and why anyone went home. Session length is an estimate, about five minutes, until a person has measured it.
- Revision after merge (3 December 2026), words and picture only, mechanism untouched: the legend of the row moved from a thin strip under it to a legend above it at label size, a black figure for "want the government kept" and a red one for "want it gone", with a plain sentence under it saying the row is the same thirty people in every town sorted from most loyal to most opposed; a sentence beside the fear line says what it does ("for yesterday's crowd, everyone to the right of it marches today; everyone to the left stays home") and, before the first move, why it sits parked at the far end; the verdict's "turn it round" paragraph rewritten as short plain sentences in a fixed order (what a tipping count means, soft courts, hard courts, politics-only, the paper's sentence, who tips a town). The "FEAR LINE" label now anchors right of the wedge whenever it would clip at the left edge, and the day-two screenshot in the session script waits for the figures to settle. Checked on all three screens at 380 × 700; the March button still sits inside the first screen.
- Reframing (3 December 2026), words and picture only, mechanism untouched: the Marshal is gone and the player organises a movement against the government in seven towns. The reframing is the author's choice, and the reason is that the paper takes no side between a regime and its attackers, so the game should not either: the two fears keep the mechanism's numbers and are named for what they do, the courts (jail for a marcher if the march fails) and the new order (days out in the cold for a stay-at-home if it wins), the movement's purse pays the first-day marchers and gains 30 coins when a government falls, and nobody is called good or bad. "Taken" became "the government fell", "take" became "bring down", "the Marshal pays" became "the movement gains", on the start screen (rewritten in full), the three cards, the ledger, the results, the reckoning, the map, the help page, the About page and row.md; the four fate lines of mechanism.js are shown through a word table in the template, since the mechanism is not touched. Every sentence written or changed passed a paraphrase check (in cold-read.txt): one ledger sentence was split for it. The square's caption moved under the figures so a full square no longer covers it, the mood card now reads "cares little about politics: wishes weigh 1, fears weigh 19", and the pay-nobody button is "Pay nobody · let it run" so it stays on one line. Checked on every changed screen at 380 × 700; the March button sits inside the first screen at 682 px. A third cold read (cold-read.txt) then led to: the purse dropping when you pay, day one naming who marched and what left the purse, the parked fear line defining itself, the die named on the pay screen, days at 1.4 seconds, labels drawn over figures in transit, a standstill at nobody or everybody named for what it is, "Government stands" for "it stands", the 11 in a standing crowd going to jail rather than the 15 paid, the one extra marcher named as the person nearest the middle, "or that no crowd did" in the verdict, and "Your seven towns" for "The map you drew".
- Language pass and a second file (9 December 2026), after a coauthor's reading. Every sentence in template.html, about.html and row.md was rewritten under one rule: state the fact, one subject, no antithesis on a semicolon, no "not X but Y" reversal, no paper or line or reckoning that does things, no cadenced closing line. Both files carry the pass. A second file, `enough-to-tip-new.html` from `template-new.html` (title "Enough to Tip NEW"), is for comparison and is not in the README: in it the row is split into two boxes at the fear line, home on the left and the square on the right, and people move sideways across the wall instead of up into a band; the wall is the fear line once it moves, ochre before; and while the player chooses, a pale mark shows where the fear line would stand tomorrow for that crowd, with a line of text saying how many would march on day two and how many would join or go home. The preview is what the house rule allows (a change shown in the picture, no judgement of it); the coauthor's other suggestion, a per-round line on what more or fewer marchers would have done, was not built because the map of what was enough belongs to the verdict. The big DAY label is gone in the new file since the header already names the day. build.py builds both files; `node session-test.js enough-to-tip-new.html new-` runs the session on the new one with screenshots prefixed `new-`.
