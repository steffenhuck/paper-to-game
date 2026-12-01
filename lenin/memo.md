# The Slow Wall — design memo

1 December 2026. Built in one run from the published PDF.

## 0. Given

- **Whose:** Steffen's. The game carries his signature on the start and end screens, and the counter script.
- **Title:** substance. *The Slow Wall* names the thing the player ends up measuring: the wall that did not come down in a night. No author in the title.
- **Ideas:** "Make it interesting and non repetitive. Try to use aesthetics either from the GDR or the wall or contrast 1989 East German aesthetics with 1989 West German aesthetics."
  - *Non repetitive* is read as a rule on the shape: no action is done twice for the same reason. The game has four reels and each asks for a different act (set one lever blind; fit two levers; set a pace against lamps; plant a flag on a year). The largest number of times any one act can occur is three (the takes of reel 2), and each of those tests a different rule.
  - *The look* is the third option, the contrast: the screen is split down the middle by the Wall, the left half drawn in West Germany's 1989, the right half in East Germany's, and the player's controls sit on the concrete between them.
  - Where this overrode precedent: nowhere on the look (none of the last three games is Retro). On position it did not need to; see section 6.
- **History:** two earlier games from this paper were built and then deleted from the repository (*The Wall in the Head*: evidence cards played against a doubter; *Ring Twice in Leipzig*: a pension salesman ringing doorbells, floor by floor). Both had the player look up cells of the paper's table, one cell at a time. This game is designed away from both: the player never looks a number up; they build the table from a rule and hold it against the survey.

## 1. Paper

Alberto Alesina and Nicola Fuchs-Schündeln (2007), "Good-Bye Lenin (or Not?): The Effect of Communism on People's Preferences." *American Economic Review* 97(4):1507–1528. DOI [10.1257/aer.97.4.1507](https://doi.org/10.1257/aer.97.4.1507). Earlier as NBER Working Paper 11700, readable at [nber.org/papers/w11700](https://www.nber.org/papers/w11700).

Available: the published PDF only (22 pages). No code, no microdata (the paper uses the German Socio-Economic Panel). The web appendix is not in the PDF; the one thing taken from it, the raw shares of Table A2, is carried from an earlier build in this repository, which took it from the working paper's printed table. It was not re-read for this build and is marked so in the config block. Figure 1 is read off the printed bars and used only as an alternative in the calibration check.

## 2. What the paper hands over

**Primary: estimates.** Probit regressions on the 1997 and 2002 waves. The question: who should be responsible for financial security when unemployed, when sick, of families, in old age, when needing care; answers from "only the state" to "only private forces"; the dependent variable is 1 for "only" or "mostly the state".

- Table 1: being from the East raises the probability by 14.5 to 17 points in 1997; by 2002 it has fallen by 2.3 to 6.9 points; at that pace, 20 to 40 years after reunification until the two sides answer alike.
- Table 2: age works in opposite directions: older West Germans want slightly less state, older East Germans more.
- Table 3 and Figure 1: five birth cohorts. The gap climbs with the cohorts and levels off for the two oldest.
- Table 4: the same individuals in both years. About two thirds of the narrowing is people changing their minds, one third the old dying and the young coming of age.
- Tables 5 and 6: money. About a quarter of the East effect is the East being poorer and a net receiver of transfers.
- Table 7: East Germans who moved West. Tables 9 to 12: beliefs about social conditions and luck.

**Secondary: an argument.** Germany was split in 1945 for reasons that had nothing to do with what its people wanted; the two halves were alike before; so West Germans are a control group for East Germans, and a difference after 1990 is the regime's doing. And a model, of a kind: Table 2 is a two-clock model (age, and age in the East), and the convergence forecast is a straight line through two points, which the paper says is its "strict assumption of linearity".

## 3. The discovery, and its kind

**A counterintuitive result, then a mechanism made intelligible.**

- The result: 45 years under a state that ran everything did not turn people against the state. They wanted more of it than West Germans did. The paper "quickly and soundly" rejects the backlash.
- The mechanism: what matters is time lived under it. One clock (years under the East German state) accounts for all five generations, including the detail that the two oldest are alike, because the state was only 45 years old. Age is not the clock: in the West it runs, if anything, the other way.
- And the mechanism in reverse: after 1990 the difference shrinks, slowly, about two thirds of it inside people's heads and a third by generations. At that pace, one to two generations.

## 4. The core narrative

> A country was cut in two, and a wall was built down the middle. On one side the government decided everything for you: your job, your flat, your pension. It did this for 45 years. Then, in one night, people climbed on the wall and it came down. You would think the people from that side had had enough of governments looking after them. They had not. They wanted the government to look after them more than the people on the other side did, and the longer they had lived behind the wall, the more they wanted it. There was a second wall, in their heads. Nobody could climb on that one. It has been coming down ever since, a little every year, and it takes about as long to come down as a child takes to grow up and have children.

## 5. Who lives in the paper

- **The respondents**, East and West, five generations, asked in 1997 and 2002. They choose an answer. They are what is measured.
- **The regime**, 1945 to 1990: the treatment. What it "controls" is how many years of each life it covers.
- **Time itself**, after 1990: it ages people, replaces generations and, the paper finds, changes minds.
- **The researchers**: they choose a comparison (East with West, old with young, 1997 with 2002) and fit a model with an age clock on each side.
- **The West Germans**: the control group; they show what age alone does.
- **The migrants**: the three million who left before 1961, the seven in a hundred who moved West after 1990. A real choice, but the paper's finding about them is a caveat, not the plot.
- **The unified state**, sending money east.

## 6. Precedent

The three most recent games in the README table, from their memos.

| Game | Position | Format | Feedback device | Shape of play | Verdict form | Chassis |
|---|---|---|---|---|---|---|
| Double the Square with Plato | experimenter: Socrates questioning the boy | strategic (a mind that reacts) | the counting floor and the plinth | one lesson on a purse of questions, opened by a private guess, closed by a watched test | the statue's fate on Plato's four-rung ladder | Worldly: a Greek tessellated floor; black, marble, ochre, cinnabar; Cinzel and Gentium; tessera-framed tablets; dark |
| Find a Job with Granovetter | agent: the job changer | strategic (the town reacts) | the spread drawn on a network | five weeks, one allocation of evenings each | a blue score share, the same news five ways, two towns | Clean: a Swiss grid in winter; white, ink, cold blue; Archivo; hairline rectangles; light |
| Meitner and the Phantoms | the theorists choosing where the drop splits | challenge (account for five elements in four tries) | the pinch and the migrating table | four tests of one dragged cut | three rows of chips and a story | Drawn: manga; paper, ink, screentone, vermilion; Bangers and Comic Neue; light |

**This game.**

- **Position: controller, as the regime's clock.** The player sets what a year does to a mind (a year under the state, a year of age, a year after the Wall), which is the quantity the paper estimates. Said plainly: Meitner's theorists also set a parameter and test it. This paper has no agent whose choice is its finding (the two games that tried a salesman and a debater were thrown away), and its own method is a model with clocks in it; the position stays, and every other dimension moves away.
- **Format: discovery**, where Meitner is a challenge and the other two are strategic: probe a hidden rule, form a conjecture, test it against a record, and at the end predict.
- **Device, one of our own: the film.** A year counter runs on top of the Wall from 1945; ten bars grow or shrink as each generation lives its years; the film stops in 1997 and the survey's hatched bars are underneath. In reel 3 the device changes to lamps going out, one per person in a hundred.
- **Shape: four reels, each a different act.** One blind take with one lever; a fit with two levers; a pace set against seventeen lamps; a flag on a year. None of the three has a shape in which the instrument changes from stage to stage.
- **Verdict form: two walls on one calendar.** The concrete wall, up in 1961 and down in a night, drawn over the wall in the heads, 45 years in the building and still thinning, with the player's flag on it; and above it one sentence built from the player's own first rule and the survey's. No ladder, no share, no chips.
- **Chassis: Retro, 1989 on both sides of the Wall.** Split screen; West in magenta, cyan and yellow with slanted condensed capitals; East in mustard, orange and brown with a geometric sans; controls on concrete. Not Worldly, Clean or Drawn; not dark like Plato, not white like Granovetter, not paper like Meitner.

## 7. The aim and the verdict

**Aim** (start screen, top of every reel, first line of How to play): *Make a film of Germany that matches the survey.*

Before the aim, the acts: *Set a rule. Roll 45 years of film. Hold it against what 18,000 Germans answered.*

**Yardstick:** after each take, in the aim's units: how many of the ten bars fit the survey's (reels 1 and 2); how many lamps are still lit against the survey's eleven (reel 3); the year the last lamp goes out against the flag (reel 4).

**Verdict** (the end screen, in this order):

- Large, first, one sentence in two halves. The first half is the player's, and depends on their blind rule: *You thought 45 years under a state that ran everything would turn people against it.* (or *…would leave people as they were*, or *You thought it would make people lean on the state.*) The second half is the survey's: *The survey says they leaned on it: for every ten years under it, about five more in a hundred wanted the state to look after them.*
- Then the two walls on one calendar from 1945 to the flag: the concrete (1961 to 1989), the wall in the heads (thickening to 1990, thinning after), the player's flag, the film's last lamp, the paper's 2010 to 2030.
- Then three short lines in words: what age did (nothing in the film; in the survey, if anything, the old in the West want the state slightly less); who took the wall down (of every three lamps that went out, two were people changing their minds and one was a funeral and a birthday); where the flag stood against the paper.
- Then what the game left out, in one line: money (about a quarter of the gap is the East being poorer), and the people who moved West.

## 8. Three concepts

**A. The Slow Wall (controller; discovery; levers and film).** The player sets what ten years on a clock do to a mind and rolls the film from 1945. Described in sections 9 to 12.
- *Controls:* a five-position lever per clock; a three-position pace; a flag on a calendar.
- *Before the first press:* "Forty-five years of a state that decided everything. Did each year make them sick of it, or used to it, or nothing?"
- *Middle:* "The old in the East want it most. Is that the state or just being old? What do the old in the West say?"
- *Last:* "Seventeen lamps, eleven five years later. So when is the last one out?"
- *After:* bars against hatched bars; lamps going out, with the reason on each.
- *Moment:* one lever, set to one position, and five East bars land on five survey bars, the two oldest level with each other because nobody could live more than 45 years under a state that lasted 45.
- *Fun:* anticipation (the film), discovery (the reveal under the blind take), mastery (the fit), agency (the rule is the player's).
- *Second play:* other first beliefs, the doubter's rule run on purpose to watch the West break, frozen minds run on purpose to see what generations do alone.

**B. Town Hall (agent; strategic; applause).** A candidate in the 1998 election gives one speech in each of five halls: a Rotary lunch in Hanover, a pensioners' club in Leipzig, a youth club in Leipzig, Leipzigers who moved to Stuttgart, and Leipzig again in 2002. In each the player sets how much state to promise on the survey's own five-point scale; the hall claps in proportion to the share who agree.
- *Controls:* one five-position dial per hall.
- *Deliberation:* who is in this hall and what do they want.
- *Moment:* the pensioners' club in Leipzig goes silent at a speech about standing on your own feet.
- *Weakness:* the paper reports one cut of the scale (state or not), not the five-point distribution, so four of the five dial positions are invented; and each hall is a guess at one number in the table, five times. It is the doorbell game in a suit.

**C. Forty Seconds (the reckless one; subject; real time; no words on the play screen).** The player lives a life. On the East side, things arrive by themselves: a job card, a flat key, a kindergarten place, a pension stamp, sliding in from the edge while the player's thumbs do nothing; a year counter runs. Then the Wall falls and nothing arrives: the same things drift past and must be caught. At the end the survey's question is put to the player: who should see to this, the state or you? The player's birth year, chosen at the start, decides how long the first part lasts.
- *Controls:* thumbs, in real time, after a long stretch of nothing to do.
- *Deliberation:* none in the first part, by design; reflexes in the second.
- *Moment:* the first job card that drifts past and is not caught, because for forty seconds they never had to be.
- *Weakness:* the answer at the end is the player's own, one answer, and nothing in the paper says a phone game habituates a thumb the way a regime habituates a citizen. The paper's record would have to be bolted on after. It gives the feel of "they were simply used to it" and none of the evidence.

## 9. The first five minutes

**A (the pick).** What the player must already understand for the first action to be a decision: that East Germany's state ran everything for 45 years, and that the bars show how many in a hundred want the state to look after people. Both are on the first screen, in the picture. Nothing deeper.

- **0:00.** A screen cut in two by a grey wall. Left, loud: WEST. Right, mustard and brown: EAST. "The Slow Wall." Two lines about 1989 and the 45 years. The acts, the aim. I tap *Start reel 1*.
- **0:15.** Five rows, oldest at the top, "born 1922" down to "born 1978", their labels on the wall. On the West side five red bars over hatched ones, all about the same length: "1997. A survey asked 18,000 Germans: who should look after people who are out of work, sick or old? Red: how many in a hundred said *the state*." The East side is empty, with question marks. Below, on concrete, one lever with five stops, and its sentence: "Every 10 years under the East German state: no change." I think: they had the Stasi and the queues. They will have had enough. I push the lever left: "5 fewer in a hundred say *the state*." A small picture beside the lever shows ten calendar leaves and five figures walking off. *Roll the film.*
- **0:30.** The counter on the wall runs: 1945, 1950. East bars start level with the West and shrink. 1953: a new row lights up, "born 1953". 1961: the wall, a dotted line until now, turns to concrete. 1978: the last row. 1989: a hole in the wall. The East's clock stops in 1990; the counter runs on to 1997 and stops.
- **0:45.** Hatched bars drop in on the East side, far to the right of my red ones. The game: "Your film: the oldest East Germans, 45 years under the state, 5 fewer for every ten: 21 in a hundred. The survey: 65. They wanted the state more than the West did, and the old most of all." That is the frown and the grin together.
- **1:00.** Reel 2. "A doubter: old people want the state everywhere. It is age." Now two levers: years of age (both sides), years under the East German state (East only). Both at "no change". Three takes. I look: the East climbs with age. The West does not; if anything it dips. So it cannot be age, or the West would climb too. But let me see it. Age: +5. Roll.
- **1:20.** Both sides climb. West, born 1922: my bar 71, the survey's 39. "3 of 10 bars fit. Age cannot be it: your old West Germans want the state, the survey's do not."
- **1:30.** Take 2. Age: no change. State: +2. Roll. The East climbs, not far enough: "6 of 10 fit." Take 3: +5. Roll. The East bars climb and stop on the hatching, one after another, and the top two stop level. "10 of 10. One rule, five generations. Born 1922 and born 1938 end level: both lived all 45 years the state lasted."
- **2:10.** Reel 3. The picture changes: the wall has a gap in it; seventeen red lamps, little standing figures with hats, in two rows. "1997: of every hundred, 17 more East Germans than West Germans say *the state*. One lamp each. 2002, the survey again: 11 still lit." Eleven are bracketed. "Time does one thing by itself: the oldest die, and the young who come of age lived few years under the state, or none. What do minds do?" Three stops: never change / a twentieth a year / a tenth a year. I work it out: a twentieth a year for five years is a quarter, 17 less 4 is 13. A tenth is a half: 9. Neither is 11. Hm. Slowly, and see. Roll.
- **2:40.** 1998 to 2002. Two lamps go grey: generations. Four turn green and walk off: minds. "17 − 2 − 4 = 11. The survey: 11." The two I could not account for were the funerals and the birthdays.
- **3:00.** Reel 4. A calendar from 2003 to 2060 under the eleven lamps. "If minds keep this pace (the paper's own assumption), when does the last lamp go out? Plant the flag." Eleven left, six went in five years: about nine more years? I plant it on 2012. Roll. The lamps go out, the year runs, the last one in 2016. A band lights up from 2010 to 2030: the paper.
- **3:30.** The end. "You thought 45 years under a state that ran everything would turn people against it. The survey says they leaned on it." Two walls on a calendar: the concrete one, a short grey block ending at a single night; the other, a long red wedge from 1945 that peaks in 1990 and tapers to my flag. I could say it now.

First thought: a belief about people. Middle: a test of a rival, using the other side of the wall as the check. Last: arithmetic on what the film itself produced. Each step uses only what the one before put on screen.

**B (runner-up).** What the player must understand first: that a hall claps when it agrees. On screen.

- **0:00.** A lectern. "Hanover, Rotary lunch. How much state do you promise?" A dial, five stops. I set the middle. Polite applause, a meter at about half.
- **0:40.** "Leipzig, pensioners' club." I think: they will want freedom. I promise the least state. Silence. The meter shows a third. A grin.
- **1:20.** "Leipzig, youth club." Now I know the East wants the state: I promise a lot. The meter shows less than I expected. Why? The game has to tell me: they are young.
- **2:00.** "Stuttgart, Leipzigers who moved." I set the dial somewhere between and get something between. I am now guessing one number per hall, and each hall teaches one cell. By the fourth hall my thought before pressing is the same as at the second: "which way does this group lean?" The walkthrough stalls there.

## 10. The pick, and why

**A.** The player acts on the natural belief with a lever and a film and meets the survey under it. After that, nothing is looked up: the five East bars are produced by one setting of one lever, and the player sees with their own eye that one number accounts for five generations and for the plateau; the rival, age, is run on both sides and fails on the side the paper uses as its control; the fall after 1990 splits into generations and minds in front of the player, in the paper's proportions, without the proportions being put in (the calibration check shows the third emerges from the age pyramid). The forecast is the player's own arithmetic on the lamps, which is the paper's method.

**The author test.** Fuchs-Schündeln knows every answer and still has something to do: these are her Tables 2, 3 and 4 as a machine, and the questions it raises are hers. Does one clock really do all five cohorts? (Within five points, yes.) Does the cohort share of convergence fall out of a plain age pyramid? (It does: 0.32.) Where does a straight line put the last lamp? She would want to try the compounding fade the game does not offer; the About screen says where that lands.

**Originality.** No game in the table hands the player the paper's regression as a set of levers and makes them rebuild the data from it; none changes its instrument from stage to stage.

**Runner-up: B.** Switch if the five-point distribution of answers were available by group; then the dial would be the survey's own scale and each hall a real trade-off between audiences.

**The reckless one, C**, would have given a body's knowledge of the finding: forty seconds of being looked after, and then the fumble. What survives of it: the film runs in real time, the East's clock visibly ticks only where a life overlaps the state, and the verdict draws the 45 years as something built.

## 11. The shape

**Shape of play: four reels, each a different act, the instrument changing as the paper's question changes.** What asked for it: the paper asks four questions in order (is there a gap and which way; is it the regime or age; is it fading and by whom; how long), and answers each with a different comparison.

- **Start:** the setting in two lines, the acts, the aim.
- **Reel 1, 1945 to 1989 (one take, blind).** One lever: ten years under the East German state. The West's survey is on screen; the East's appears under the player's film.
- **Reel 2, the doubter (up to three takes).** Two levers, both back at "no change": age (both sides) and the state (East). All ten survey bars on screen. The reel ends at the first take in which all ten fit, or after three; if none fits, the game rolls the survey's own rule and says what it is.
- **Reel 3, 1997 to 2002 (up to two takes).** Seventeen lamps; eleven bracketed. One control: the pace at which minds change, three stops.
- **Reel 4, the flag (one take).** A calendar; the flag; the film run on.
- **End.** Once.

Rounds are the things to find out: direction, clock, pace, duration. Four, and no practice round: the blind take is the practice and the bet in one. Actions in a careful session: one, two or three, one or two, one. No score; the yardstick is a count of bars that fit, and the verdict is in words.

Order: the paper's own, because here the paper's order is also the player's: nobody can ask "is it age?" before seeing the staircase.

## 12. Controls, mechanism, feedback, moment

- **Levers.** Five stops each, in people in a hundred per ten years: 5 fewer, 2 fewer, no change, 2 more, 5 more. Every stop is live: "5 fewer" is the backlash the paper names and rejects; "no change" is its null; "2 more" is the right direction at the wrong size. Each lever shows its rule as a sentence, and touching it shows the rule in a small picture (ten calendar leaves, and figures stepping to or from the red). It does not move the bars. Levers return to "no change" before every take.
- **The rule of the world**, on screen: everybody starts the same, 43 in a hundred, on both sides (the paper's starting assumption: one country in 1945). The age clock ticks for everyone from twenty. The state clock ticks only in the East, only from 1945 to 1990, childhood included. A bar fits when it ends within five of the survey's.
- **Mechanism.** `level = 43 + age lever × decades past twenty + state lever × decades under the state (East)`. After each take, tapping a bar shows its sum: "born 1953, East: 43 + 0 + 37 years × 5 per ten = 62. Survey: 58."
- **The pace.** Three stops: minds never change; each year a mind gives up a twentieth of its extra; a tenth. Generations turn over by themselves under a fixed age pyramid.
- **Feedback.** The film; then the game's sentence; then the fit marks.
- **Moment.** Reel 2, the take with the state lever at "5 more" and age at "no change": five red bars stop on five hatched ones, the top two level.

## 13. The look

**Register: Retro, 1989 on both sides of the Wall** (the Given's third option). Where it came from: the setting of the data, which is two countries with two visual worlds and a concrete line between them.

- **Palette.** West: white `#FFFFFF`, magenta `#E5007D`, cyan `#00A3E0`, yellow `#FFE500`. East: cream `#F2E7CB`, mustard `#D9A21B`, orange `#D9601A`, brown `#5A3A22`. Between them: concrete `#9A9A94` and asphalt `#1D1D1B`. One colour is the same on both sides: signal red `#E3231B`, which is "the state" and nothing else; its opposite, signal green `#1F9D55`, is a mind that has changed.
- **Type.** West: Barlow Condensed 800 italic, capitals (the slant of a 1989 advertisement, the skeleton of an Autobahn sign). East: Jost 600, capitals, widely spaced (a geometric sans in the family of the GDR's Super Grotesk). Sentences: Jost 400, on both sides. Embedded.
- **Backgrounds.** West: confetti, the triangles, squiggles and dots of a 1989 bedspread. East: the repeating rounded-square wallpaper of a prefab flat. The Wall: segments with a pipe on top; sprayed on its West face, bare on its East.
- **Buttons.** Wall segments: a concrete slab with a rounded pipe along its top edge and stencilled asphalt capitals. The commit button is the same slab sprayed signal red.
- **The one visual rule: West on the left, East on the right, the Wall between, and only the year stands on the Wall.** Whatever belongs to the West is drawn in its colours on its side; whatever belongs to the East, on the other; what belongs to the player (levers, buttons, the year) is concrete.
- **The play screen at 380 px.** The reel and the one thing to do (44 px). The picture, 348 × 300: five rows, each a West bar growing left from the Wall and an East bar growing right, the survey hatched and outlined beneath, the film solid red on top, the birth year on the Wall, the year counter on the Wall's top. Under it the game's line (50 px), the lever or levers on a concrete panel (about 150 px), and the button. Reel 3 and 4: the same split, the Wall breached; seventeen lamp figures, large, in two rows, the survey's eleven bracketed; the pace stops or the calendar under them.
- **What each picture answers.** The bars: "what did my rule do to each generation, and is that what the survey found?" The hatching: "what did people really say?" The year on the Wall: "when are we?" The lamps: "how much of the difference is left, and what put each one out?"

## 14. What is cut

- Money: individual and regional transfers (Tables 5 and 6), about a quarter of the East effect. Named on the end screen and on About; not a lever, because the paper reports it as a share of the average gap and not by generation, and a lever would need a shape we would have to invent.
- The five questions separately. The game averages them. The convergence range (11 to 35 years from 1997) comes from their differences; the game shows the paper's band and one film.
- East Germans who moved West (Table 7); the regions (Table 8); Prussia; beliefs about luck and social conditions (Tables 9 to 12); votes.
- The paper's controls. The record's bars are "people alike in age, family, job and income, differing in the side they lived on", said once on screen.

## 15. Divergences

- **The record is partly hidden for one take.** The skill asks for the record first. In reel 1 the West's half is shown and the East's is held back until the player's first film has run, so that the first rule is the player's belief and not a reading. From then on the whole record is in view.
- **Years under the state, not age in the East.** The paper's regressor is age interacted with East; "years under Communism" is its interpretation. The game's clock is the interpretation, capped at 45 years. The cap is ours, and it is what makes the two oldest generations level, which Table 3 shows and the paper remarks on.
- **Linear clocks, round steps.** Five stops per lever; the fitting stop is 5 per ten years. A finer lever would fit better and teach nothing more.
- **Everybody starts at 43.** Ours: between the West's youngest and the West's average.
- **Figure 1 against Table 3.** The record follows Table 3's coefficients, which agree with Table 1 and the raw shares. Figure 1's bars for the older generations are larger than Table 3's printed coefficients can produce; the calibration check tries Figure 1 as the record and finds the same rule.
- **The fade is a straight line per person.** The paper's line is through the aggregate. Ours runs inside each head, a twentieth of the 1997 extra a year, and the aggregate follows.
- **Clock.** 45 years in about seven seconds; later takes in four.

## 16. Mechanism kind and claim boundaries

**A toy model held against a reconstructed record.**

- **Reconstructed:** the hatched bars (1997, five generations, two sides) and the lamp counts (17 in 1997, 11 in 2002). Built from Table A2's raw shares, Table 2's age slope for the West, and Table 3's "East" and "Born … × east" coefficients, averaged over the five questions.
- **Toy:** the two clocks, the common start, the fade and the age pyramid.
- **Demonstrates:** that one fixed amount per ten years under the East German state rebuilds the reconstructed record across five generations, including the level top; that a rule about age cannot, because it moves the West; that a plain age pyramid plus a straight-line fade reproduces the fall from 1997 to 2002 and its split.
- **Assumes:** linear clocks; a start of 43; one birth year per generation; adults evenly spread to sixty and thinning to eighty; a fade of a fixed share of the 1997 extra per year. Individual change is constructed; the paper constrains only group averages.
- **The paper establishes:** the conditional East–West differences, their age pattern, their narrowing and its within-person share, and a linear convergence horizon; the causal reading rests on its natural-experiment argument.

Traps. *Correlation as cause:* the player never moves a lever that changes a survey answer; they set a rule in an imagined film and the survey sits under it unchanged. *Average as individual:* the lamps are "one more in a hundred", not persons followed; About says individual change is constructed.

**Does each discovery come from the paper or from the rules?**

- Direction and dose (state lever at "5 more"): from Table 3. Survives tolerance 4 to 6, start 42 to 45, a flat West, and Figure 1 as the record (calibration D1 to D3).
- Not age: from Table 2 (West slope negative) and Table 3. The age lever at any positive stop breaks the West under every alternative tried.
- The level top for the two oldest: from Table 3 (0.650 and 0.671 averaged probit gaps). That the cap at 45 years explains it is the paper's remark turned into a rule.
- One third generations, two thirds minds: Table 4 against Table 1. In the game the third is not put in: it comes out of the age pyramid (0.32; 0.30 to 0.33 for a pyramid ending anywhere from 76 to 88). The fade stop is fitted to the 2002 gap.
- The last lamp in 2016: depends on the straight line. With a compounding fade it is about 2035, outside the paper's band. The paper states the linearity assumption; the game states it on the reel-4 screen before the flag is planted and again in the result line, and on About.

## 17. Calibration plan and result

Plan: `calibration.js` runs `mechanism.js` against (A) the paper's levels and patterns: Table 1's text range, Table A2's raw gap and East share, Table 1's coefficient in points, Table 2's East × age slope, the text's 3 to 11 points for the youngest; (B) the lever space: exactly one setting fits all ten bars and it is the configured one; (C) 1997 to 2002: the gap, the fall, the split by Table 4 over Table 1, the lamp arithmetic, the forecast inside 20 to 40 years; (D) our own choices varied.

Result: **all 34 checks pass** (`calibration-result.txt`). Reconstructed gaps, youngest first: 7.5, 8.8, 15.9, 24.4, 25.2 points; weighted average 16.8 against Table A2's 16.7 and the text's 14.5 to 17. Slope per year of age 0.39 against Table 2's 0.41. Fall 1997 to 2002: 5.5 against 5.2. Generations' share 0.32 against one third. One note, not a failure: Figure 1's bars for the two oldest generations (up to 49.5 points) exceed what Table 3's coefficients can give (at most about 32); the record follows Table 3.

`build.py` reruns the check, refuses to build on a failure, inlines `mechanism.js` verbatim and verifies the embedded copy byte for byte.

## 18. Playing it in numbers (build.md §3)

There is no score; the table asks whether some way of playing goes wrong for a reason the paper names (`loop-log.txt`).

| way of playing | reel 1 fit | reel 2 takes (bars fitting) | found the rule | reel 3 takes (lamps lit) | found the pace | flag vs film |
|---|---|---|---|---|---|---|
| backlash believer, then follows the doubter | 5 | 5, 6, 10 | yes | 8, 11 | yes | 2008 vs 2016 |
| thinks nothing changed, careful after | 5 | 6, 10 | yes | 11 | yes | 2013 vs 2016 |
| right from the start | 10 | 10 | yes | 11 | yes | 2016 vs 2016 |
| age all the way | 6 | 5, 4, 4 | no | 15, 8 | no | 2045 vs 2016 |
| lets time do it | 5 | 6, 10 | yes | 15, 11 | yes | 2030 vs 2016 |

- The backlash believer and the age believer both go wrong, each for the reason the paper gives (the hypothesis it rejects; the age pattern it shows is not age).
- Of the 25 lever pairs one fits ten bars; the next best fits six. Every stop is taken by some row above except "2 fewer" on the age lever, which is where the survey's own slight West slope points; it fits 6 with the state at "5 more" and is left in.
- Both sides of the trade are on screen: a rule strong enough to fit the East through age is shown breaking the West in the same take.

## 19. Build log

1. Mechanism and calibration first (`mechanism.js`, `calibration.js`). The age pyramid's top was moved from 88 to 80 so the 1997 gap rounds to the survey's 17 lamps and the fitting fade leaves 11; one check (B5) was reworded after it tested the wrong thing.
2. Loop in numbers (`loop.js`, `loop-log.txt`).
3. Skin and text (`template.html`, `about.html`), built by `build.py` into `the-slow-wall.html`.
4. Screenshots at 380 px (`shots.js`). Changes from looking at them: the reel badge, the instruction and the ? were merged into one header and the rows tightened so that the levers and the commit button are on screen with the picture at 380 × 700; "not born yet" no longer prints over hatching; the reel-1 lever is hidden once its film has run; the end picture's calendar was extended to 2062 so any flag fits, and its labels moved off the wedge.
5. Self-review from the screenshots, help closed. Aim from the start screen: yes ("make a film of Germany that matches the survey"). Discovery from the top of the end screen: yes (the two-part sentence). Each play screen says what to do and, after a move, what happened, in the game's voice. Does it look like a game in the table: no.
6. Full session in headless Chromium at phone width and real film speed (`session-test.js`, `session-log.txt`): a backlash start, help opened and closed mid-play, a bar tapped for its sum, a failed reel 2 (the game rolls the fitting rule), two takes in reel 3, a flag, the end, a replay. No errors, no horizontal scroll, commit buttons at 626 to 693 px of 700. Film time 39 seconds; with reading and thinking the session is estimated at four to six minutes, not measured.

7. After a first look by the author: the lamp figures were enlarged (from 21 to 34 px wide) and now stand in two rows of nine across the full width, where the Wall stood; their key moved into the line under the picture.

8. Revision by hand after the author played it and found it busy (1 December, in a chat thread; `template.html` only, the mechanism and its numbers untouched):
   - The confetti and wallpaper stay on the start screen only. The play and end screens have a plain white West and a plain cream East, with the Wall between; inside the picture the two sides are plain too.
   - Fewer marks on the bars: the five dashed boxes and question marks over the covered East are gone (the game's line says the East's survey is covered); the graffiti beside each row is gone.
   - The picture and its key are one white card. A disabled button is solid grey and can be read.
   - Reel 3 is asked in lamps, not fractions: "In these five years, how many of the 17 change their minds?" with the stops "none", "4 of the 17", "7 of the 17" (what the three fade options do in the mechanism: 0, 4 and 7 lamps by changed minds, plus 2 by generations). The lamps are introduced as the little man from East Germany's pedestrian lights. The lamp picture is shorter, so the commit button stays on screen at 380 × 700 (bottom at 695 px).
   - End picture: "the paper" label no longer sits under the wedge.
   - Screenshots retaken; `session-test.js` rerun: no errors.

Known weaknesses: the West confetti and East wallpaper are evocations in CSS, not period artwork; a player who sets "5 more" blind and then fits at the first take of reel 2 never sees the age rule fail.
