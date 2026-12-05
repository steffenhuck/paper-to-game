# Three Guns, One Strongbox — design memo

## 0. Given

Mine, substance title. Added at the opening question: focus on the theory, with the experiment only in the debrief; a western setting; a real truel with guns.

## 1. Paper

Castanheira, M., Huck, S., Leutgeb, J. & Schotter, A. (2023). How Trump triumphed: Multi-candidate primaries with buffoons. *European Economic Review* 157, 104506. https://doi.org/10.1016/j.euroecorev.2023.104506. Only the PDF was available: no data, no code (the paper's code and data are on Zenodo, doi 10.5281/zenodo.7851915, not fetched). All numbers used are typeset text: Lemma 1, equations (1)–(3), condition (4), Proposition 1, Corollaries 1 and 2, Table 1 (best-response conditions), Table 2 (treatment parameters), the Fig. 5 and Fig. 6 captions (which state their parameters), Table 4 (lab attack rates, debrief only). Nothing was read off a figure except the two jump heights in Figs. 5 and 6, which the text also states.

## 2. What the paper hands over

**Primary: a model, ported.** A static truel. Three candidates, each with one shot, a precision π (the chance the shot hits) and an implosion probability β (the chance of being knocked out on one's own). Each picks a target at the same moment. A candidate is out if hit or if they implode; the two are independent, and an imploding candidate's shot still counts. Survivors split a prize of 1 equally. Lemma 1: shoot whichever opponent is less likely to be out without your shot (their counterfactual exit probability, eq. 3). With βX = βY = 0 and βZ > 0 (Proposition 1): if πZ > βZ there are two circular equilibria, in each of which everyone is shot at; if πZ < βZ there is a unique equilibrium in which X and Y shoot each other and nobody shoots Z, who shoots the better of the two. Corollary 1: Z's survival jumps up at βZ = πZ. Corollary 2: in that equilibrium Z has the highest survival iff βZ < min{πX, πY + (1−πY)πZ}; a sufficient condition is πZ < βZ < min{πX, πY}. Section 4.4 generalises: with all three able to implode, Z is left alone iff πZ ≤ (βZ − βX)/(1 − βX) (condition 4, for X = Y), and the game is then dominance solvable. Also in 4.4: mixed equilibria, a two-period version (the same lesson, early), N players (Proposition 2), social preferences and a "Teflon" alternative.

**Secondary: an estimate, debrief only.** A lab experiment (129 subjects, Berlin, 2020) with four parameter sets (Table 2) and a best-response part. Table 4: the chance that Z is attacked by nobody rises from 11% (Baseline) to 32–42% when Z is a buffoon; the above-median best-responders reach 58–66% (Table 6). The Given keeps this out of play.

What the design varied: βZ (0, 0.25, 0.7) and πY (0.3, 0.8), one at a time. What it held fixed: πX = 0.5, πZ = 0.6, βX = βY = 0. The paper's explanation of its result is the model itself, so the larger world is the model's own parameter space: other precisions, other implosion rates, the player's own precision, pros who can implode too. That is where the game is played.

## 3. The discovery, and its kind

**A counterintuitive result.** The belief: the candidate everyone expects to self-destruct is the weakest in the field, and strength is what wins. The paper: being likely to self-destruct is exactly what gets you left alone, and once the professionals are shooting at each other, the self-destructor is often the likeliest to be left standing. Trump, on the paper's reading, triumphed *because* he was a buffoon playing against real pros. Secondary, a mechanism made intelligible: nobody wastes their one shot on a man who is going down anyway (Lemma 1), and that simple rule, applied by everyone, produces the jump.

## 4. The core narrative

Three men face each other on a street with a strongbox of gold between them. Each has one bullet. Whoever is still standing when the smoke clears shares the gold. You are the stranger, and you are not a great shot. The two others are professionals, and they never waste a bullet on a man who is going to fall over anyway. So before you walk out there, you can drink: every glass of whisky makes it likelier you keel over after the shooting. Nobody expects this: the more likely you are to keel over, the less either pro bothers to shoot you. Drink just enough and they shoot each other instead, and the drunk walks off with the gold. Drink too much and you are on the ground with the rest of them.

## 5. Who lives in the paper, and who could stand outside it

- **The buffoon, Z** — controls whom to shoot; in the paper β is given, but the paper's own reading of 2016 is that a candidate's *perceived* implosion probability is what matters, so a Z who can set how buffoonish they look has the paper's structure. Candidate player: how much to drink, whom to shoot.
- **A professional, X or Y** — controls whom to shoot; must anticipate the other pro and the buffoon. Candidate player: the lesson is Lemma 1 only; one bit per round.
- **The campaign adviser** — the paper's own suggestion of who reasons this well. Same decision as the pro.
- **The experimenter** — picks parameter sets. Not this game (the Given).
- **Outside the paper**: three gunfighters in a western (the Given); three firms deciding whom to undercut; three fencers; three boxers in a last-man-standing bout. The western is the paper's own word: the model *is* a truel, the field's word for a three-way duel, so the translation costs nothing and the guns are literal.

## 6. The aim and the verdict

**Aim**, as the player reads it: *Walk out of five towns with as much of the gold as you can.*

**Verdict**, as the end screen carries it: first the fate in words and the gold (you ride out with $N; or the undertaker has your measurements and $N goes to the bank). Then what the player's choices were worth on average, town by town, against the best glass count for each town, in dollars, with the map (the paper's Fig. 5 shape: gold on average against glasses poured, the jump where the pros stop aiming at you, your glass marked). Then the paper, in words: a man likelier to fall on his own gets left alone; against real pros that makes him the favourite; the authors read 2016 that way, and in their lab people did spare the buffoon, the better reasoners most of all.

## 7. Three concepts

**A. The Stranger pours (controller + agent; the pick).** Position: Z, the stranger, as the player; whisky sets β, and the player also aims their one shot. Format: challenge over five towns. Controls: glasses of whisky (0–8, +10% keel-over each), and a tap on the pro to shoot. Deliberation: *will they count me as a threat at this much whisky, and is being ignored worth the keel-over risk against these two?* and *which pro will nobody else be shooting?* After the press: the aiming arrows appear, with each pro's reckoning in a line; then the shots and the whisky resolve; then the split. Discovery moment: the first time the arrows show both pros aiming at each other and the stranger left out, and the odds line says the stranger is the favourite. Fun: anticipation (the arrows, then the shots), agency (one glass more or less moves the arrows), discovery (the jump), mastery (a town where the trick is wrong, and the player who stays sober for a reason). Second playthrough: the same five towns with new dice, and a different plan in the towns that were marginal.

**B. The pro's bullet (agent; strategic).** Position: X, a professional. Each round a different third man, with a posted hit chance and a posted keel-over chance; the player chooses whom to shoot; the other pro follows Lemma 1. Deliberation: *is the stranger more likely to be standing than Doc if I hold fire?* Discovery: the drunk nobody shot walks off with the gold, and shooting him would have been worse for you anyway. Fun: discovery, a little anticipation. Weakness: the decision is binary, the rule is learned in the first round, and the paper's punchline is suffered, not produced. Replay: none.

**C. Silent street (reckless: no words on the play screen, real time).** Position: Z. The three men stand on a street; a bottle at the player's feet; the player drags the bottle to their own mouth to drink and drags their gun hand to aim; a clock runs to noon and the shots fire when it strikes, with no text until the verdict. The pros' aim is shown live as a gun barrel turning as the player drinks. Deliberation: timing and the barrel's turn. Discovery: the barrels swing away from you at the glass that crosses your hit chance. Fun: anticipation, agency, a strong discovery image. Weakness: showing the barrels turn as the player drinks is a preview of the world's answer, which the method forbids before commitment; without it the player drinks blind in real time, and the rule that moves the barrels is never stated. Replay: little.

## 8. The first five minutes

**A, as its advocate.** Minute one: a wanted-poster wall. "Three guns, one strongbox of $600. Pour whisky. Pick a man to shoot. Draw." The stranger reads the posters: Hank hits 70%, Doc hits 60%, you hit 40%. A row of eight empty glasses and a line, "A pro never wastes his one bullet on a man who is going to fall over anyway." The stranger thinks: whisky before a gunfight is stupid, and taps nothing; taps Hank, the best shot, to shoot; presses DRAW. The arrows: Hank is aiming at *you*; Doc at Hank; you at Hank. Hank's line: "Doc's going down without my help; the stranger isn't." The odds line: 30% to walk away. Frown. FIRE: Hank hits; you are down; $600 to Hank. Minute two, Deadeye Flats: Ike 90%, Cole 85%, you 30%. The stranger reads the pro's rule again and thinks: if I'm likely to keel over, I'm the man who's "going down anyway." Pours four glasses: keel over 40%, which beats 30%. Taps Ike. DRAW: Ike aims at Cole, Cole at Ike, nobody at you. Grin. Odds: 60% to walk away, the best on the street. FIRE: both pros hit; you stay up; $600. Minute three, Sleepy Creek: Pete 20%, Lou 15%, you 40%. The stranger reaches for five glasses, then stops: these two can't hit a barn, so sober I face a 20% bullet, and if I drink they'll both still be standing and I'd share three ways. Stays sober, shoots Lou (nobody else is). Minute four, Fort Grace: your hand is steady today, 75%; Vance 60%, Boone 50%. To be ignored you would need eight glasses, 80% on the floor. Sober it is, and the stranger knows why. Minute five, Bottle Hill: the pros have been drinking, 30% each. The stranger reasons: the pros compare my keel-over with the other pro's chance of going down without them, which is now his whisky plus my bullet, so more than 30, maybe 50 or 60; pours six to be safe, or five and is shot. Verdict: the map per town with the jump, the paper's finding, Trump, the lab.

**B, as its advocate.** Minute one: you are Hank. Doc 60%, the stranger hits 40% and keels over 0%. Shoot the stranger or Doc? The rule on screen: shoot the man less likely to go down without you. Doc is shooting the stranger... the player picks Doc; the stranger shoots Doc; Doc shoots the stranger; the player walks away with $300. Minute two: a stranger who keels over 50%. The player, now, reasons: the stranger is going down anyway, shoot Doc; and so does Doc; the drunk walks off with $600 and the player with nothing. Minute three: the same with a 70% drunk; the player, annoyed, shoots the drunk; the drunk keels over anyway and Doc, unshot, takes everything. Minute four: the player has understood that ignoring the drunk is right and hates it. Minute five: a fourth round that teaches nothing new. The advocate concedes the game is two rounds long.

**The pick's dullest minute.** Town three, for a player who has learned "pour past your hit chance" in town two and pours five without a thought. What they know by then: the pros' rule and where the threshold is. What they do not know: that being ignored is worth less than a 20% bullet when the pros will both be standing to share. The town's numbers put that in their way; a player who pours five learns it at the verdict's map, and a player who thinks first does not pour. Town four puts the price of the trick in their way (their own precision), and town five moves the threshold. No town repeats the one before it.

## 9. Playing it in numbers

Expected gold per town ($600 pot), from `numbers.js` against `mechanism.js` (the full output, with the whole map of every town, is `numbers-result.txt`). Each cell: dollars on average (glasses poured, whom the bullet went to); "aim by the rule" is Lemma 1 applied to the stranger's own bullet.

| way of playing | Dry Gulch | Deadeye Flats | Sleepy Creek | Fort Grace | Bottle Hill | five towns |
|---|---|---|---|---|---|---|
| always sober, aim by the rule | 104 (0g, Doc) | 37 (0g, Cole) | 214 (0g, Lou) | 160 (0g, Boone) | 124 (0g, Amos) | 639 |
| always the max (8 glasses) | 90 (8g, Hank) | 108 (8g, Ike) | 58 (8g, Pete) | 90 (8g, Vance) | 99 (8g, Jesse) | 446 |
| just past the yardstick (or max) | 226 (5g, Hank) | 324 (4g, Ike) | 144 (5g, Pete) | 90 (8g, Vance) | 197 (6g, Jesse) | 983 |
| one glass past that (or max) | 181 (6g, Hank) | 270 (5g, Ike) | 115 (6g, Pete) | 90 (8g, Vance) | 148 (7g, Jesse) | 805 |
| always 5 glasses | 226 (5g, Hank) | 270 (5g, Ike) | 144 (5g, Pete) | 80 (5g, Boone) | 62 (5g, Amos) | 783 |
| sober, always shoot the best shot | 83 (0g, Hank) | 29 (0g, Ike) | 199 (0g, Pete) | 115 (0g, Vance) | 109 (0g, Jesse) | 535 |
| just past the yardstick, shoot the worse shot | 220 (5g, Doc) | 322 (4g, Cole) | 141 (5g, Lou) | 86 (8g, Boone) | 194 (6g, Amos) | 963 |
| best possible | 226 (5g, Hank) | 324 (4g, Ike) | 214 (0g, Lou) | 160 (0g, Boone) | 197 (6g, Jesse) | 1122 |

The spread is real. The two simple rules each win somewhere and lose by a third or more elsewhere: "just past the yardstick" takes 983 of a possible 1122 but is the worst thing to do in Sleepy Creek and Fort Grace; "always sober" takes 639 and is the worst thing to do in Deadeye Flats. The sweet spot differs in every town (5, 4, 0, 0, 6 glasses) for a reason the paper names: the threshold is your own precision (Proposition 1), being left alone only pays when the pros are dangerous (Corollary 2), and with drinking pros you have to out-drink them by a margin (condition 4). The cautious player does not win everywhere and neither does the bold one; the max-whisky player loses everywhere. The best path in no town is one of the paper's four lab treatments. The whole map shows no dead option: 0 is best in two towns, 4, 5 and 6 in one each, 7 is the margin-of-safety play in Bottle Hill, 8 the only way to be left alone in Fort Grace (and not worth it). The aim decision is small: a few dollars when the pros ignore you, about a fifth of the average when they do not (104 against 83 in Dry Gulch). It stays because it is the paper's own variable and the same rule the pros use, applied by the player's own hand. What the table changed: Sleepy Creek's pros were lowered from 30/25 to 20/15 and Fort Grace's from 70/60 to 60/50 so that the sober choice wins there by a margin a player can feel ($70, not $30).

## 10. The pick, and why

**A.** It is the only concept in which the player produces the paper's discovery rather than suffering it, and its five minutes have a thought before every press. Runner-up: B, which is honest and short; switch to B if the whisky lever proved to be a menu with one setting, which the numbers say it is not. The reckless concept C would have given a wordless, physical image of the barrels swinging away; what was given up is that image, because it previews the world's answer before the commitment, and because its rule cannot be stated on a screen with no words.

## 11. The shape

The shape: five showdowns, each a commitment (pour, aim), a reveal at rest (who is aiming at whom, and why), then the luck (shots, whisky, split). The paper asked for it: its round has a reasoning stage (Lemma 1, the targets) and a chance stage (hits, implosions), and the targets are the finding, so they are shown at rest before any dice. Five towns, one new thing each, in the order the discovery needs:

1. **Dry Gulch** — you 40%, Hank 70%, Doc 60%, pros sober. The rule, met.
2. **Deadeye Flats** — you 30%, Ike 90%, Cole 85%. Corollary 2: the drunk is the favourite.
3. **Sleepy Creek** — you 40%, Pete 20%, Lou 15%. Being ignored is not worth it against poor shots.
4. **Fort Grace** — you 75% (a steady hand today), Vance 60%, Boone 50%. Your own precision sets the price (Proposition 1's threshold).
5. **Bottle Hill** — you 40%, Jesse 70%, Amos 60%, each keels over 30%. Condition (4): out-drink them by a margin.

No presets beyond the towns. Score: gold, with the choices' worth on average at the verdict. A seed in the URL replays the same dice.

## 12. Controls, mechanism, feedback, moment

- **Controls:** eight whisky glasses (tap the k-th to pour k; tap the first again for none), each +10% keel-over, previewed on your poster as "keel over: N%"; a tap on a pro's poster to aim; DRAW; FIRE; NEXT TOWN.
- **Mechanism:** the paper's truel, ported. Each pro's target by Lemma 1 (eq. 3) given the other pro's target; where the stranger is not a buffoon the two circular equilibria coexist and the game fixes the paper's Case 2 (the better shot takes the stranger, the other pro takes the better shot), which `calibration.js` verifies is a best response for all three at every glass count in every town; where the stranger is a buffoon (condition 4) the unique equilibrium: the pros shoot each other.
- **Feedback:** the reveal (arrows on the posters, each pro's reckoning in a line with its two numbers), then the race (each poster takes a bullet hole or a MISSED stamp, then wobbles and falls or stands), then the fill (coins into the saddlebag). Odds line after the reveal: your chance of walking away, and what the arrangement brings on average.
- **Moment:** the reveal in Deadeye Flats: both arrows between the pros, none at you, "60% to walk away, the best on the street."

## 13. The look

**Register: Loud — a Victorian playbill / wanted-poster wall** (from the Given's western, which is also the paper's own word: truel). Palette: parchment #F1E2BC, ink #1C1410, blood red #A8231A, whisky amber #D9921F, plank brown #4A2E1A. Type: Smokum (wood-type display, Apache 2.0) for titles, town names and buttons; Bitter (slab, OFL) for everything read. Buttons: black slab with a double hairline frame inside, parchment type, like a poster's ruled border. The one visual rule: everything on screen is a poster nailed to a plank wall; the three guns are three posters, and what happens to a man happens to his poster (a bullet hole, a MISSED stamp, a tilt and fall).

What the player looks at on the play screen: three posters (two pros at the top, you below, each with name, HITS N%, KEELS OVER N%), the glasses row inside your poster, the strongbox line, the aim crosshair on one pro. Each answers one question: the posters, "who are they and how dangerous"; the glasses, "how drunk am I"; the crosshair, "whom do I shoot". On the reveal screen the arrows answer "who is aiming at whom".

## 14. What is cut

Mixed-strategy equilibria (Section 4.4); the two-period dynamics; N players (Proposition 2); social preferences and the Teflon opponent; the experiment's design and Part 2 (debrief only, per the Given); implosion rates that differ between the two pros; the equilibrium-selection question in the sober region (the game fixes one of the paper's two circular equilibria and says so).

## 15. Divergences and inventions

- **Whisky as a chosen implosion probability.** In the paper β is a parameter; here the player sets their own, in steps of 10%. Reason: it is the buffoon's seat, and the paper's own reading of 2016 is about how likely to implode a candidate *looked*. The game's.
- **Order of events on screen:** shots, then the whisky. The paper's two are simultaneous and independent, and so are the game's draws; only the animation orders them.
- **The pros' convention in the sober region:** Case 2 of Table 1 (X→Z, Y→X, Z→Y). The paper shows both circular equilibria exist and chooses neither; Fig. 5 illustrates with Case 1. Chosen so that the stranger's own best aim differs between the two regions (Doc when you are the threat, Hank when you are not), which makes the aim a decision. Verified as an equilibrium in every town at every glass count.
- **Names, towns, the strongbox of $600, the undertaker:** colour. The pot is 1 in the paper; $600 splits by 2 and 3.
- **Your hit chance changing between towns:** the paper's πZ is a parameter; the game varies it (30, 40, 75) to show that the threshold is your own precision. The game's.
- **Pros who drink (Bottle Hill):** Section 4.4's generalised implosion with βX = βY, the paper's condition (4). The paper's.
- **The odds line** (chance of walking away, and dollars on average) after the reveal: the paper's survival probability and expected payoff, ported; the dollars are the game's.

## 16. Mechanism kind and claim boundaries

**Ported.** The truel of Section 4, with eq. (3) for every target, the survival arithmetic, and the equal split. The game demonstrates the model's behaviour in a parameter space the paper describes but did not run in the lab. It assumes: whisky as a chosen β_Z in steps of 0.1; Case 2 of Table 1 as the pros' convention where the two circular equilibria coexist; the towns' precisions; a tie against the stranger; the $600 prize. The paper establishes Lemma 1, Proposition 1, the corollaries and condition (4) as results about the model, and the lab's attack rates; not that primaries are truels. Which findings are whose: the jump, the favourite against good shots and the out-drinking margin are the paper's; that being ignored is not worth it against poor shots and that a steady hand makes the trick too dear follow from the model with the game's numbers, and Corollary 2 states the condition. The aim's worth is the paper's rule applied to the player's bullet.

## 17. Calibration plan and result

`calibration.js`, run by `build.py` before every build; the build is refused if a check fails. Checks: (A) eq. (3) and Lemma 1 on 2000 random profiles; (B) Proposition 1 on 2000 random parameter sets: buffoon iff π_Z < β_Z, the pros shoot each other, the buffoon shoots the better shot; (C) the four Table 2 treatments: Baseline and Circular are equilibria with Z shot at, BuffoonZX gives X→Y, Y→X, Z→X with X's choice dominant, BuffoonZY gives Z→Y; (D) Fig. 5 (π = .55/.45/.35): Z's survival .36 just below the jump under Case 1 coordination and .65 above, the pro now shot by two falling from .65 to .36 (the text says Y, the figure's dotted line is X), and the game's glass threshold at 4; (E) Fig. 6 (π_X = .6, π_Z = .4, β_Z = .5): Z flat at .5, Y from .4 to .24 and X from .3 to .3 as π_Y passes π_X; (F) Corollary 2's condition against the mechanism's "favourite" on 1223 random buffoon equilibria; (G) condition (4) with β_X = β_Y and dominance in 809 random generalised cases, and Bottle Hill's yardstick .58; (H) all 45 arrangements the game can show are Nash equilibria, each pro's printed reckoning picks its target, and the buffoon-region targets are dominant whatever the stranger aims at; (I) the dice over 3000 seeds against the survival probabilities and expected gold (tolerance .03 and $12), and seed replay; (J) the ledger. **Result: 35 of 35 passed** (`calibration-result.txt`).

## 18. Build log

- Memo written; mechanism and numbers table first; the table moved two towns' precisions (section 9).
- Calibration found one wrong check of mine (Fig. 5's falling line is X's, not Y's as the text says) and one real design point: the pros' on-screen reckoning must be computed under the equilibrium aim (the stranger shooting by the rule), or in the sober region a pro's printed numbers would contradict his choice when the stranger aims elsewhere. `arrangement()` now carries `expectedAim` and reckons on it; ties go against the stranger.
- Loop, then skin (wanted-poster wall, Smokum and Bitter embedded), then screenshots at 380 px: the help button covered the saddlebag; the overlay arrows between two adjacent posters collided and were replaced by a "who is aiming at whom" diagram in the reveal panel; the chart's "best" label clipped; the "tap to shoot" labels went stale after the draw and now read "aims at".
- Bottle Hill's yardstick line gained its sum (30% + 28% = 58%).
- Two scripted sessions (`session-test.js`, `session-log.txt` and `session-log-alt.txt`): no console errors, no horizontal scroll, help opened mid-play, the reckoning reached, a replay started.
- Cold read 1 led to ten screen changes (glasses, the world rule above the posters, the rule in one word, the reveal as two questions, bar heading, wording of the odds and the verdict); cold read 2, on the changed game, found the decision and stated the finding in one sentence, and led to five small wording and ordering changes (the result panel opens at once on FIRE). Both reports and the change lists are in `cold-read.txt`; what stays open is in the author-note.

## 10. Revision 3 (buffoon from any seat, equilibrium selection)

The design in section 9 is superseded. Towns: Dry Gulch, Rattlesnake Ridge, Sleepy Creek, Fort Grace, Bottle Hill (hit/whisky per man in mechanism.js CONFIG). The player is always the stranger; there are no two-fool towns. Selection rule: pros play an equilibrium fitting the player's aim, die over several, any equilibrium if none fits. Current numbers: numbers-result.txt (best possible $932 over five towns, always sober $762). See author-note.md for the Table 1 Case 2 caveat.

## 11. Revision 4: the saloon (supersedes the controls in sections 9 and 10)

Title now *Three Guns, Whiskey, and a Box of Gold*. Each town opens in a saloon; every man arrives with glasses in him (1 glass = beta 10%). The stranger has five orders: a glass for each man named, a round for the house taken by all, his own always drunk, a pro's glass taken with 40% + 10 points per glass he has (max 95%). Then the street, the pros' equilibrium choice (aim-fitting, dice when several), the dice, the split. Best evening = best of the 216 glass vectors (0..5 each) at the better aim, every drink assumed taken. Results in `numbers-result.txt`; rules and checks in `mechanism.js` and `calibration.js`.

## 12. Revision 5: pool of nine towns, five drawn per game

See author-note.md, revision 5. Paper's-case towns (pros won't drink) make pure self-impairment the strict best; one is always drawn first. Numbers per town in numbers-result.txt.
