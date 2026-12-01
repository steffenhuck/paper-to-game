# Ring Twice in Leipzig — design memo

1 December 2026. Built in one run from the published PDF. This is a rebuild: the first game from this paper, *The Wall in the Head* (built from the 2005 working paper), is kept in `previous/`.

## 0. Given

- **Whose:** a gift. The footer is the one line *Built from the paper.*, with no signature; the counter script goes in the head. No recipient named.
- **Title:** "something else", with no words attached. Read as: neither an author's name nor a bare noun from the paper, but a title of the game's own. *Ring Twice in Leipzig* names what the player does (rings, in 1997 and again in 2002) and where the discovery lands.
- **Ideas:** none. Every choice below is the engine's.
- **Rebuild:** asked to replace *The Wall in the Head*. The previous build moves to `lenin/previous/`; this game takes the folder, the memo and `row.md`. The new game is meant to differ from the old one on every dimension, not just from the last three.
- **A note on process:** `build.md` was read before the pick was written (it was opened to find the folder convention). The pick below was already the leading concept before that; the memo says where `build.md` shaped a detail.

## 1. Paper

Alberto Alesina and Nicola Fuchs-Schündeln (2007), "Good-Bye Lenin (or Not?): The Effect of Communism on People's Preferences." *American Economic Review* 97(4):1507–1528. DOI [10.1257/aer.97.4.1507](https://doi.org/10.1257/aer.97.4.1507). Earlier as NBER Working Paper 11700 (2005), readable at [nber.org/papers/w11700](https://www.nber.org/papers/w11700).

Available: the published PDF only (22 pages). No code, no microdata (the paper uses the German Socio-Economic Panel, GSOEP). The web appendix is not in the PDF; the one number taken from it, the raw shares of Table A2, comes from the working paper's printed Table A2 as carried by the previous build, and is marked so. Figure 1 is read off the printed bars.

## 2. What the paper hands over

**Primary: estimates.** Probit regressions on GSOEP 1997 and 2002. The question: "Who should be responsible for financial security when unemployed / when sick / of families / in old age / when needing care?" on a 1–5 scale from "only the state" to "only private forces" (private enterprises, organisations, associations, private citizens). The dependent variable is 1 for "only" or "mostly the state". The tables used:

- Table 1: the East effect (0.37–0.43 probit; 14.5–17 points), the 2002 change (−2.3 to −6.9 points), convergence in 20–40 years after reunification.
- Table 2: age interacted with East: older West Germans want *less* state, older East Germans *more*.
- Table 3 and Figure 1: five birth cohorts interacted with East.
- Table 4: the same individuals in both years; two thirds of the narrowing is people changing their minds, one third the cohort mix.
- Tables 5–6: individual and regional transfers; about a quarter of the East effect is the East being a net receiver.
- Table 7: East Germans who moved West.
- Tables 9–12: beliefs that social conditions, not luck or effort, decide one's life.

**Secondary: an argument.** The natural experiment: Germany split in 1945 for reasons unrelated to its people's wishes; East and West were alike before (incomes 1928–36, the 1898 elections, Prussia); so a difference after 1990 is an effect of the regime.

## 3. The discovery, and its kind

**A counterintuitive result**, with a dose. People who lived 45 years under a state that ran everything did not turn against the state: they wanted more of it than West Germans did. The "backlash" hypothesis is the first thing the paper rejects ("quickly and soundly"). And the more of their lives people had spent under the regime, the more they wanted the state: among the youngest East Germans the gap is a few points; among the oldest it is large; and age pulls the other way in the West. Secondary: it is fading, slowly, mostly because the same people change their minds; at the 1997–2002 pace, one to two generations.

## 4. The core narrative

> For forty-five years a country was cut in two. On one side the government decided everything: your job, your flat, your pension. Then the wall came down, and a salesman from the West came to sell private pension plans, door to door, on both sides. Surely the people who had just got rid of that government would want to look after themselves? They did not. On the eastern side, door after door said: that is the state's job. The oldest, who had lived longest under it, said it most; the young said it hardly more than the young in the West. Five years later the salesman rang again. A few more doors opened.

## 5. Who lives in the paper

- **The respondents**, East and West, in five birth cohorts, asked twice. They choose an answer on the 1–5 scale. Could be asked to anticipate: nothing; they are what is measured.
- **The state and "private forces"**, the two parties the question names. The state is the regime the paper studies. Private forces (insurers, associations, private citizens) are the party that would come to the door and live by the answer. Controls: where to ask, what to offer.
- **The researchers**, comparing East with West, old with young, 1997 with 2002, and adding controls (income, transfers, region, migration). Control: which comparison. (The previous build's position.)
- **The GSOEP interviewer**, who asks the same households every year. Control: none in the paper; the sample is the sample.
- **The regime itself**, 1945–1990, the treatment. Control: in history, its length; in the paper, nothing.
- **The unified state after 1990**, sending transfers east (a quarter of the effect). Control: transfers; but a lever on a control coefficient would play a correlation as a cause.
- **A family split in 1945**, the natural experiment in miniature: same grandparents, two sides. Not in the paper; a picture of its identifying assumption.

## 6. Precedent

The three most recent games in the README table, read from their memos (pick, shape, aim and verdict, look), and the game this one replaces.

| Game | Position | Format | Feedback device | Shape of play | Verdict form | Chassis |
|---|---|---|---|---|---|---|
| Double the Square with Plato | experimenter: Socrates questioning the boy | strategic (a mind that reacts) | the counting floor and the plinth | one lesson on a purse of questions, opened by a private guess, closed by a watched test in a new form | the statue's fate placed on Plato's four-rung ladder, beside the dialogue's boy | Worldly: a Greek tessellated floor; black slate, marble, ochre, cinnabar, grey-green; Cinzel and Gentium; tessera-framed tablets; dark |
| Find a Job with Granovetter | agent: ego, the job changer | strategic (the town reacts) | the spread drawn: news travelling a network the player weights | five weeks, one allocation of evenings each | a blue score share, the same news five ways, the Boston table, two towns | Clean: a Swiss grid in winter; white, ink, cold blue, frost; Archivo; hairline rectangles; light |
| Meitner and the Phantoms | the theorists choosing where the drop splits (first built as the nucleus) | challenge (account for five claimed elements in four tries) | the pinch and the migrating table | four tests of one dragged cut | three rows of chips (claimed, you, the paper) and a story | Drawn: manga; paper, ink, screentone, vermilion; Bangers and Comic Neue; light |
| *The Wall in the Head* (replaced) | experimenter: presenting the paper's evidence | discovery | evidence cards that flip to paired bars | a bet, six objections answered with cards, a forecast flag | objections settled out of six, then the paper in three lines | concrete grey, East red, West slate; index cards; a cracked wall |

**This game.**

- **Position: agent, a salesman of private pensions: the "private forces" the survey question names.** This is the one dimension shared with the last three (Granovetter's ego is an agent). Said plainly: the paper's variable is a choice between two providers; one of them is the regime the paper studies, the other is the only party in the paper's world that would ring a bell, put the paper's own question to a household, and live by the answer. The paper's question offers that position. The controller, subject and experimenter concepts were written out (section 8) and give the player less to decide. The other five dimensions differ.
- **Format: discovery.** Probe a hidden map of who will sign, form a conjecture, test it five years later on new ground. None of the last three is discovery; the replaced game was, but its probe was a card and its test an argument; here the probe is a bell and the test is the next bell.
- **Device, one of our own: the bell and the windows.** The player rings a floor's bell and its ten windows answer one at a time: a blue signature or a red stamp, THE STATE. The building fills in, floor by floor, into the paper's record.
- **Shape: two visits to the same two blocks, five years apart, a handful of bells each.** The first visit's first bell is the player's prior, spent; the second visit is the paper's panel: the same people, asked again. None of the three.
- **Verdict form: the head office's pink carbon copy.** The two buildings filled in completely with the survey's answers, the floors the player rang circled, the signatures counted against what a rep who had read the survey would have collected, and a few typed lines and a fate. Not a score share, chips, a ladder or a count of objections.
- **Chassis: Retro, a 1990s door-to-door rep's order pad in triplicate.** Form white, form green, ballpoint blue, stamp red, carbon yellow and pink; Sofia Sans Condensed, Special Elite, Cedarville Cursive; buttons as printed form boxes with a rubber-stamp press. Light, after Plato's dark floor; Retro, after Worldly, Clean and Drawn.

## 7. The aim and the verdict

**Aim** (start screen, top of every play screen, first line of How to play): *Sell private pension plans door to door. Get as many signatures as you can.*

Before the aim, the acts: *Ring a doorbell. Watch who signs. Come back five years later.*

**Yardstick:** after each bell, in signatures: "6 of 10 signed." After each visit: the visit's signatures.

**Verdict** (the pink copy, as the end screen will carry it):

- Large, first: *You collected 37 signatures. A rep who had read the survey would have collected about 41.* Then, boxed: *The survey's answer: East Germans wanted the state to pay for old age more than West Germans did, and the older they were, the more.* Then a fate in words, chosen by where the player's bells went (for example, "Head office keeps you on in Hanover and sends a younger rep to Leipzig's lower floors.").
- Then the two buildings, every floor filled in from the survey, 1997 above and Leipzig 2002 beside it, with the player's bells circled in blue.
- Then the typed lines, the comparison in words: *Your first bell was in Leipzig. You expected East Germans, free of a state that ran everything, to want to provide for themselves. In the survey they wanted the state more than West Germans did, and the oldest most of all: they had lived under it longest. The young in Leipzig answered almost like the young in Hanover. By 2002 a few more doors had opened; at that pace, the paper reckons one to two generations before East and West answer alike.*

## 8. Three concepts

**A. Ring Twice (agent; discovery; bells).** A salesman of private pension plans, 1997. Two buildings side by side: a block in Hanover and a prefab block in Leipzig, five floors each, one birth cohort per floor, ten households per floor. Four bells. Each floor answers once, by the survey's share for people born in those years on that side. 2002: three bells in Leipzig, same floors, same people, five years on.
- *Controls:* tap a floor, ring.
- *Before the first bell:* "Where are my buyers? People who just escaped an all-providing state, or the West?" The player's prior, spent.
- *Middle:* "Leipzig's young signed like Hanover's. So is the East fine? Try its top floor, or Hanover's?"
- *Last (2002):* "Which floors in Leipzig, now that I know who said the state in 1997? And have they changed?"
- *After:* windows filling, one by one, blue or red; the count.
- *Moment:* Leipzig's top floor: seven red windows in ten, beside Hanover's top floor, where six signed, as on every Hanover floor. Age makes no visible difference in the West and all the difference in the East.
- *Fun:* anticipation (each window), agency (the floors you choose decide the haul), discovery (the dose), mastery (the 2002 visit, played on what 1997 taught).
- *Second play:* a different route; and the other four covers of the paper's question (unemployment, sickness, family, care), each its own map.

**B. Christmas 1997 (controller; challenge; seating).** A family split in 1961, half in Leipzig, half in Hanover, meets for Christmas: five generations each side. The player seats them at two tables so neither table fights about who should pay for grandmother's care. Each relative's view is drawn from the survey's share for their side and birth year.
- *Controls:* drag relatives to tables.
- *Deliberation:* who will agree with whom.
- *Moment:* the two oldest, a brother in Hanover and a sister in Leipzig, cannot sit together; the cousins can sit anywhere.
- *Weakness:* every relative is one draw from a share, so the seating is a guess about individuals; the aim (peace at table) is ours and rewards prediction of single answers, which the paper does not make. A second dinner in 2002 shows the change only as a few redrawn opinions.

**C. Hold the Wall (the reckless one; subject turned strange agent; real time; no words on the play screen).** The player *is* the wall. Hold a thumb on it and it stands; the years run from 1949; the people behind it, a crowd in five generations, slowly turn red as each year under the state passes over those alive to live it. Let go and it falls; the years run on to 2002 and the colour drains slowly. The 1997 survey stands as a faint outline of red the crowd must match: hold for as long as it takes for the crowd's colour to reach the survey's, generation by generation.
- *Controls:* one thumb, held.
- *Deliberation:* timing by eye.
- *Moment:* the oldest go red fastest because they were there for all of it; the youngest barely colour, because they were born late.
- *Weakness:* the player's one decision is when to let go, and history already decided it (1989). The dose is shown, not found: the crowd colours at a rate the builder sets from the age slope, so the player watches a coefficient rather than meets a record. Its real-time hand and wordless screen are what it would have given.

## 9. The first five minutes

**A (the pick).** What the player must already understand for the first bell to be a decision: that the East had a state that ran everything, and that the salesman sells the private alternative. Both are on the start screen in two lines. Nothing deeper.

- **0:00.** A white order form with a green printed grid, a carbon-yellow corner. "Ring Twice in Leipzig." Two lines: *1997. Seven years after the Berlin Wall fell. For 45 years the East German state ran everything: jobs, flats, pensions.* Then the acts and the aim. I tap *Start the round*.
- **0:15.** Two buildings fill the screen, side by side: HANOVER (West), a pitched-roof block, and LEIPZIG (East), a flat prefab block. Five floors each, each labelled with years of birth, "born 1931–45, aged 52–66". Ten dark windows per floor. Above: *A big survey asked everyone this year: who should pay for your old age: the state, or you (a private plan)? Ring a floor: its ten households answer. Sign = yes. 4 bells today.* I think: the East just got rid of the state. They'll want their own pension. I tap Leipzig, floor 3 (born 1946–60). It goes yellow, highlighted. The button reads *Ring floor 3, Leipzig*. I ring.
- **0:30.** The windows answer, one per half-second: blue scribble, red stamp, red, blue, red, red, blue, blue, red, red. "Leipzig, floor 3 (born 1946–60): 5 of 10 signed. 5 said: the state should." A woman's line: "Who loses their job at fifty? Not the one who chose to. That is for the state." Hm. Five is a half. Is that good? I need a comparison. I ring Hanover floor 3.
- **1:00.** "Hanover, floor 3: 6 of 10 signed." A little better. Not dramatic. I wonder about age: pensions, the old. I ring Leipzig's top floor (born before 1931).
- **1:30.** Red, red, red, blue, red, red, red, blue, red, blue. "3 of 10 signed. 7 said: the state." An old man: "Forty years I worked for this country. Looking after the old is the state's job." That's the frown, then the grin: the old in the East are the worst customers. Is it age? I have one bell left. I ring Hanover's top floor to check.
- **2:00.** "Hanover, born before 1931: 6 of 10 signed." The same as Hanover's middle floor. So in the West age makes no difference, and in the East the old say the state. End of 1997: 20 signatures. The sheet tears off; the yellow copy: *2002. Five years later. Head office has a new plan for the East. You go back to Leipzig with three bells. The same people live on the same floors, five years older.*
- **2:30.** Leipzig alone, with my 1997 floors still showing their answers faintly. I weigh it: the top floor said the state; the middle half. The young? I haven't tried. I ring the ground floor (born after 1975).
- **2:50.** "6 of 10 signed. In 1997 this floor would have given 6." Like Hanover's. I ring the floor born 1961–75: 6 of 10; in 1997 it would have given 5. Then the floor I rang in 1997 (born 1946–60): 5 of 10, as in 1997. A door or two in five years.
- **3:30.** The pink copy. "You collected 37 signatures. A rep who had read the survey would have collected about 41." A boxed line: the survey's answer, East Germans wanted the state more, and the older they were, the more. The fate: "Head office gives you Leipzig, lower floors first. That is where the new customers were." The buildings filled in, every floor, my bells circled, and between them the years each Leipzig floor lived under the East German state: the reddest floors lived all 45. I could say it now: East Germans wanted the state more, the older the more, and it is fading slowly.

Middle and last thoughts differ from the first: the first is a prior ("East or West?"), the middle a test ("is it age?"), the last an application ("which Leipzig floors, now?"). The player's later steps use only what earlier bells produced.

**B (runner-up).** What the player must understand first: that relatives disagree about who should pay for care, and that each relative's side and age are on their place card. On screen.

- **0:00.** A Christmas table, two tables, ten place cards: Oma Lene, 73, Leipzig; Uncle Kurt, 70, Hanover; and so on down to the cousins of 19 and 21. "Seat them so neither table fights about who pays for Lene's care."
- **0:30.** I drag the Leipzig relatives to one table, Hanover to the other: easy. "No mixing allowed: each table must seat both sides." Now I have to think: who agrees with whom across the old border?
- **1:30.** I seat the cousins together and the old ones apart. The dinner plays: speech bubbles, state or family. Table 1 agrees; at table 2, Kurt and Lene's daughter argue. I don't know whether that is the survey or the dice.
- **2:30.** 2002: the same family, re-seated. A couple of bubbles changed colour.
- Here the walkthrough stalls: the player is predicting single answers drawn at random, and cannot tell a lesson from a draw. "I don't know what I'm supposed to feel" at minute three.

## 10. The pick, and why

**A.** The player acts on the natural intuition (people freed from an all-providing state will want to provide for themselves) and meets the paper's answer at the first bell in Leipzig, in the paper's own question, put by the party the question names. The decisions are real and change: a prior, a test of age against side, an application five years on. The record is the paper's, filled in by the player's bells, and the whole of it lands on the verdict with the player's choices circled. Nothing is a guess about one person: every floor shows the survey's share for its side and birth years.

**The author test.** Fuchs-Schündeln knows the answer and still has to choose four floors out of ten: whether to spend a bell confirming the young East, whether to check the old West, and in 2002 which Leipzig floors to bet on. Her Table 3's climb with age decides the haul in both years. (Table 2's opposite slope in the West is real but too mild to show in ten households; the game shows Hanover flat and says only that.) Watching a Leipzig top floor stamp THE STATE seven times is her result in a form she has not seen.

**Originality.** No game in the table has the player sell, ring bells, or fill a building in with a survey; none has played the "other side" of a paper's question.

**Runner-up: B.** Switch if the author would rather the player felt the split *within* one family than across two buildings; the fix would be to seat shares, not people (tables of ten cousins of one cohort), which brings it close to A.

**The reckless one, C**, would have given a wordless, real-time screen and the dose felt in the thumb. What survives of it: in A the windows answer in real time, one at a time, and the verdict draws the dose as the colour of whole floors.

## 11. The shape

**Shape of play: two visits to the same two blocks, five years apart.** What asked for it: the paper's data are two waves of a panel, 1997 and 2002, comparing East with West across birth cohorts; the paper's argument moves from the gap, to the gap by age, to the same people five years on.

- **Start:** the setting in two lines, the acts, the aim.
- **1997:** Hanover and Leipzig, ten floors, four bells. Four is the number of distinct things there are to find out in 1997: East against West, young against old, and the two directions of age; four bells can visit the four corners.
- **Between:** the sheet tears; the yellow copy.
- **2002:** Leipzig only, five floors, three bells. What is new to think about: which Leipzig floors, given 1997; and the change in the same people.
- **Verdict:** the pink copy.
- How to play (the ?) and About, from the start screen and every play screen.

**Presets:** the paper's five areas are five maps. Old age is the first game: it has the largest gap and the clearest opposite age slopes (Table 2, Fig. 1). The other four (unemployment, sickness, family, care) are offered on the verdict screen as *Sell another plan*, a new game on a different map. **Score:** signatures, against the best possible from the same record.

## 12. Controls, mechanism, feedback, moment

**Controls.** Tap a floor: it is highlighted in carbon yellow and the button names it ("Ring floor 3, Leipzig"); tap another to change; *Ring* commits. Rung floors cannot be rung again in the same year. Every round starts with nothing selected.

**Mechanism.** Every floor of every building has a share of households answering "private forces" in each year, reconstructed from the paper: the West's level by birth cohort from the West's raw share (Table A2) and the West's age slope (Table 2); the East's level by adding the East effect for that cohort (Table 3: East plus cohort × East) on the probit scale; 2002 by adding Year02 and East × Year02 (Table 3), with everyone five years older. A floor of ten households shows that share rounded to whole households. Signing is our stand-in for answering "private forces" (3–5 on the scale): declared. Signatures sum. The best possible is the four best floors of 1997 plus the three best Leipzig floors of 2002.

**Feedback.** The bell and the windows: ten windows answer at half-second intervals, blue signature or red stamp; the game's line ("Leipzig, top floor, born before 1931: 3 of 10 signed. 7 said: the state should."); then a resident's line in italics; the floor's count stays on its side. In 2002, after each bell, the 1997 count of the same floor appears as a faint pencilled number.

**Moment.** Leipzig's top floor going red, seven windows in ten, beside Hanover's top floor signing like every Hanover floor.

## 13. The look

**Register: Retro, a 1990s door-to-door rep's order pad in triplicate** (white top sheet, yellow copy, pink copy). Where it came from: the setting of the data. The paper's question names "private free market enterprises"; in the 1990s the reps of western insurers went door to door through the new eastern states with exactly such pads, and the GSOEP's interviewers went door to door with theirs. Everything on screen is a printed form being filled in: the buildings are printed outlines on the form, the windows are its boxes, the bell is a form box with a press, the signatures and stamps are what fills them.

**Palette** (five):
- form white `#FBF9F2` (the top sheet; 1997);
- form green `#3E7C64` (everything printed: lines, labels, outlines, the game's voice);
- ballpoint blue `#2238C4` (a signature, and nothing else);
- stamp red `#CF3A2E` (THE STATE, and nothing else);
- carbon yellow `#F7E58A` and carbon pink `#F5C3CF` (the 2002 copy and the head-office copy; the highlighter for a chosen floor is the same yellow).

**Type:** Sofia Sans Condensed 500 and 800 for everything printed on the form (a DIN-like condensed face, as on German forms); Special Elite for what the rep types (the game's result lines, the verdict's typed lines); Cedarville Cursive for signatures. All three embedded; none used before in the repository.

**Buttons:** a printed form box with a green rule and a small corner label, pressed in like a rubber stamp: on press it darkens and shifts down a pixel. The commit button is a box filled in form green with white capitals.

**The one visual rule: blue ink is a yes.** Only a household's signature is blue. Red is only ever the state. Everything printed is green. A stranger can read any floor at a glance: blue against red.

**The play screen at 380 px** (within 700 px, no scroll):
- the aim, one line, and the ?; under it, large, the one thing to do now and where the player is ("1997 · bell 2 of 4") (≈70 px);
- the rule of the world in two short lines (≈36 px);
- the two buildings side by side, each about 170 × 300, the one big thing: a roof, five floors of ten window-boxes (each about 13 × 20), each floor's birth years and age at its left edge, the floor's count at its right once rung; the city name above each (≈330 px);
- the result line and the resident's line (≈60 px);
- the Ring button and the signatures so far, a row of blue scribbles (≈70 px).

Pictures answer: the buildings, "who lives where, and who have I asked?"; the windows, "who signed?"; blue against red, "which way did this floor go?"; the faint 1997 number in 2002, "did they change?"; the pink copy, "what was the whole map, and where did I go?".

## 14. What is cut

- The other four areas from the first game (offered as replays).
- Income, schooling, job, family size: the paper's controls. The floors are whole cohorts, as a rep would meet them.
- Transfers (Tables 5–6), migrants (Table 7), the states (Table 8): on About, not played.
- The beliefs about luck and social conditions (Tables 9–12): in the residents' lines and on About, not scored.
- The 1–5 scale: two answers, as the paper's own dependent variable.
- The convergence forecast: stated on the verdict (the paper's 20–40 years), not bet on.

## 15. Divergences

- **Two cities.** The survey is national; Hanover and Leipzig stand for West and East. Presentation.
- **Floors as cohorts, ten households a floor.** The paper's five cohorts; ten is our choice for legibility. Counts are the reconstructed share rounded to whole households, so a floor can differ from the share by half a household.
- **Signing = answering "private forces".** The paper measures an attitude, not a purchase. Our payoff, declared on screen and on About.
- **Every household on a floor answers by the floor's share.** An average, not individual responses; which windows sign is arbitrary and fixed by a seed.
- **The cohort levels are reconstructed**, not reported: the West's age profile from Table 2's linear age term, anchored to the West's raw share; the East's from Table 3. The recomputed East–West gaps for the older cohorts are about half to two thirds of the bars read off Figure 1; they match the paper's overall East effect (Table 1) and the raw shares. See calibration.
- **2002 Leipzig only, three bells.** Our choice, to put the second visit where the paper's change happens.
- **Raw shares from the working paper's Table A2** (the AER's web appendix), not printed in the AER PDF.
- **Residents' lines are ours**, written to the paper's mechanisms (habit, and the belief that social conditions decide a life).
- **The West's age slope does not show.** Table 2's West slope (older West Germans slightly less for the state) moves a Hanover floor by less than one household of ten; every Hanover old-age floor shows 6. The verdict and About state the paper's opposite slope in words; the picture does not claim it.

## 16. Mechanism kind and claim boundaries

**Reconstructed** (build.md section 1). The game runs a data-generating process rebuilt from the paper's published coefficients and raw shares; no GSOEP answers were available.

- **Demonstrates:** the pattern the paper reports, at roughly its sizes: East Germans answering "the state" more than West Germans in all five areas; the gap small in the youngest cohort and large in the oldest; the gap narrowing a few points between 1997 and 2002.
- **Assumes:** that a signature equals answering "private forces" (the paper measures an opinion, not a purchase); that a floor of ten households answers at its cohort's share (an average, not individual responses; which windows sign is cosmetic, fixed by a seed); the cohort levels (the West's from Table 2's linear age term anchored to Table A2; the East's from Table 3 on the probit scale, shifted uniformly to Table A2; 2002 from Table 3's year terms); approximate cohort weights (ours); two cities standing for two halves; the residents' lines.
- **The paper establishes:** the reported differences in GSOEP survey answers, conditional on income, education, job and household. The causal reading, that the regime produced them, rests on the paper's natural-experiment argument (an exogenous split; similarity before 1945; robustness to transfers, region and migration), which it argues and cannot prove.

No lever in the game changes anyone's preferences: the player chooses which floor to ask (a selection, as an experimenter chooses what to measure), never an intervention. The game says "in the survey", "the paper reads this as", never "this proves". About carries the three lines in plain words.

**Discovery from the paper, not the rules.** The staged discovery (Leipzig's floors redden with age; Hanover's do not; Leipzig moves a little by 2002) is the reconstruction of Tables 2, 3 and A2 drawn floor by floor. The designer's choices are the payoff (signature = "private forces"), ten households a floor, four and three bells, and Leipzig-only in 2002. The bells and the Leipzig-only rule decide only which part of the record the player sees, not what it says; the verdict draws the whole record. The central discovery was re-run under five alternative assumptions (no West slope; Table 2's linear East × age; Figure 1's bars; equal cohort weights; no anchoring): in every case Leipzig's top floor signs at least two households fewer than Hanover's, the ground floors are within one household, and Leipzig falls with age in both years (calibration (k)).

## 17. Calibration plan and result

Plan (`calibration.js`, run by `build.py`, which refuses to build on a failure):

- (a) population averages against the raw shares (Table A2), both halves, both years;
- (b) the East–West gap against the text's 14.5–17 points (Table 1), unanchored, and against the raw gap, anchored;
- (c) the 1997→2002 change in the gap against the text's −2.3 to −6.9 points;
- (d) years to close at that pace against the text's 11–35;
- (e) the youngest cohort's gap against Figure 1's first bars;
- (f) all cohorts against Figure 1: the rise checked, the size reported;
- (g) age running opposite ways, West and East;
- (h) Table 4 against Table 1: two thirds of the narrowing within the same people;
- (i) floors within half a household of their share; windows showing exactly the count, over seeds; 2002 windows keeping 1997's signers;
- (j) the game's rules, and the best path by exhaustive search (all 210 × 10 routes) equal to `best()`;
- (k) the discovery under alternative assumptions;
- (l) the four replay plans.

**Result: 57 of 57 pass** (`calibration-result.txt`). In brief:

- (a) within half a point in 1997 (anchored), within 2 points in 2002 (predicted by Table 3's year terms): old age W 38/38, E 56/56, W02 35/37, E02 49/49.
- (b) unanchored East effect 15.2–18.3 points (text 14.5–17); anchored equals the raw gap.
- (c) the gap narrows 1.5 (families) to 6.1 (care) points; old age 4.3.
- (d) Table 1's method gives 10–34 years from 1997 (text 11–35); the floors, which move by Table 3's within-cohort change, give 13–21 years except families (53: Table 3's family change is half of Table 1's). Old age: 21 years from 1997, 28 after reunification.
- (e) youngest-cohort gaps 11.2, 9.6, 5.6, 3.2, 8.2 against Figure 1's 11, 9.5, 5.5, 3, 8.
- (f) **Figure 1's older bars are larger than the coefficients reproduce at the population level**: old age, ours 3 → 8 → 16 → 28 → 32, the figure 3 → 17 → 31 → 47.5 → 49.5. The rise is the same; the size is about half to two thirds. Our levels match Table 1's overall effect and Table A2's raw shares, which the figure's bars cannot both match (averaged with population weights, the figure's old-age bars imply a gap of about 31 points against a raw 18). The previous build found the same. The author-note asks about it.
- (g) West oldest minus youngest 0 to −11 points; East +5 to +23.
- (h) Table 4 / Table 1 = 0.65 on average: "two thirds".
- (k) the discovery survives all five alternatives; with Figure 1's bars it is stronger (Leipzig's top floor 2 of 10).

## 18. Playing it in numbers (build.md section 3)

Signatures, 1997 + 2002, old age (`loop-log.txt` has all five plans):

| Way of playing | 1997 | 2002 | Total |
|---|---|---|---|
| best possible (search) | 24 | 17 | 41 |
| youth: youngest floors both sides; 2002 young | 23 | 17 | 40 |
| West only; 2002 middle floors | 24 | 15 | 39 |
| corners (both cities, young and old), then young | 21 | 17 | 38 |
| backlash, young first: Leipzig only; 2002 young | 20 | 17 | 37 |
| random bells (mean of 2000) | | | 36.3 |
| corners, then old in 2002 | 21 | 13 | 34 |
| old money: oldest floors both sides; 2002 old | 19 | 13 | 32 |
| backlash: Leipzig, old first; 2002 old | 17 | 13 | 30 |

Reading: the way of playing that goes wrong is the one the paper names, the backlash belief, and it goes wrongest where the paper's dose is largest (old floors in Leipzig): 30 of 41. "Old money" (the old can afford a plan) goes wrong for the same reason. A player who explores and then ignores what 1997 showed loses in 2002 (34). No single rule wins everywhere: avoiding Leipzig's upper floors is the whole of it, and that is the sentence the player should leave with. Every floor is taken by some sensible strategy, so no option is dead. The spread is modest (30 to 41) because the paper's effect is: about 18 points, a household or two per floor, three on the top floors; it was not widened. The designer's fates follow from the routes, not the score alone; "near the best" (within 2) is ours. The same ordering holds for the other four plans; in unemployment cover everyone mostly says the state (4 of 10 sign in Hanover), and Leipzig's floors are lower still.

## 19. Build log

1. Precedent and the repository's current `SKILL.md` read (newer than the installed skill: three questions, six precedent dimensions, the record first); the three questions asked: gift, "something else" for the title, no ideas, replace the old game.
2. `mechanism.js` written; the reconstruction explored in a scratch script first, which showed that Figure 1's older bars cannot be squared with the raw shares, so the floors are built from the coefficients and checked against both.
3. `calibration.js`: two failures on the first run, both in our checks, not the mechanism: (d) compared Table 3's within-cohort pace with the text's Table 1 figure (now checked the paper's own way, and ours reported); (g) required the East's raw climb in care to exceed 5 points where Tables 2 implies about 5 (now: positive, and at least 8 points steeper than the West). 57 of 57.
4. `loop.js` played the memo's walkthrough headlessly and the strategy table above. One fix to the memo from it: Hanover's top floor shows 6, not 7; the West's age slope is too mild to show and the moment was rewritten as East against a flat West.
5. `template.html` skinned as the order pad; `build.py` inlines the mechanism verbatim and verifies it byte for byte, embeds the three fonts, and refuses to build if calibration fails.
6. Screenshots at 380 px, and fixes from them: the 2002 header appeared before the 1997 sheet was torn (an explicit `advance()` step added to the mechanism, the checks and the loop); the floor counts crowded the birth-year labels (moved outside each building); the tally was below the fold (floors and boxes tightened); red had crept into the form number and the head-office stamp, and blue into the verdict's circles (now ink and green: blue is only a signature, red only the state); the verdict's top gained a boxed line with the survey's answer so the discovery can be read before the picture.
7. Builder's self-review from the screenshots: the aim can be said from the start screen ("sell private pensions door to door; get as many signatures as you can"); the discovery from the top of the end screen ("East Germans wanted the state more, and the older they were, the more"); every play screen says what to do now in large type and, after a bell, what came of it in the game's voice before a resident speaks. It looks like no game in the table. This is the builder's review, not stranger testing.
8. `session-test.js` drove the final page at 380 × 700: four 1997 bells (the backlash first bell, the moment on Leipzig's top floor), How to play opened and closed mid-round, the tear, three 2002 bells, the verdict, About, and a replay with another plan. No errors; no horizontal scroll (scrollWidth 380 on every screen). Session length is an estimate, about four minutes; no person has timed it.
