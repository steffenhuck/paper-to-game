# Which Way the Arrow Runs — design memo

*Second build, 3 December 2026, made in the chat thread on the author's request after he played the first build and doubted that its identification problem was solved. The first build and its memo are in `previous/`. Sections 1 to 5 stand as first written, with one correction to section 3; everything from section 6 on is new.*

## 0. Given

Mine (Steffen's signature, counter script). Substance title, no author named. For this second build the author added: he likes the game and its look; he is not sure the identification problem is really solved; make the best version, under the checks of the current skill. The look, the pollster's seat and the title are therefore kept, and the build is about what the player's instrument can and cannot say.

## 1. Paper

Maja Adena and Steffen Huck (2024), *Support for a right-wing populist party and subjective well-being: Experimental and survey evidence from Germany*, PLoS ONE 19(6): e0303133. https://doi.org/10.1371/journal.pone.0303133 (open access). Available: the PDF, 16 pages, typeset text, two tables, two figures. The S1 appendix, the code and the data (GESIS, doi 10.7802/2714) were not attached; every number in the game is from the typeset tables and text, none read off a figure.

## 2. What the paper hands over

**An estimate**, primary: two priming experiments inside a four-wave YouGov panel. In the controlled one (wave 4, 2021) half the respondents answered a block about their own party (seven manifesto points, three politicians) *before* the four well-being questions and half *after*; Table 1 column I gives the "feeling worse" mean of each group (new AfD, other AfD, non-AfD) in each order. In the natural one (wave 2, 2020) the AfD's federal convention fell in the middle of the fieldwork and the news was the prime; Table 1 column II gives the same six means for marginal AfD, other AfD, non-AfD, on the convention days and off them. Table 2 gives the panel's own levels: AfD supporters of every kind say "worse" more often than others (0.35 against 0.19), and with individual fixed effects only *switching to* the AfD still predicts feeling worse.

**An argument**, secondary: Fig. 1. Turning to the party could lift you (taking a stance) or sink you (the party's rhetoric of negativity); which wins is the empirical question. And a claim about the field: everyone assumes misery drives people to the populists; the arrow can run the other way.

## 3. The discovery, and its kind

**A counterintuitive result, delivered by an identification.** The field assumes misery → populist support. The paper shows the step *into* support makes people feel worse: remind a fresh convert of their party before you ask how they are, and they say "worse" far more often (0.37 → 0.47); remind a long-standing supporter and hardly anything moves (0.33 → 0.36); remind other people of their own party and nothing moves (0.19 → 0.22). The identification is the order of two blocks of questions, which nothing but chance decided. The natural experiment repeats the pattern with the party's own convention as the prime, and adds a twist: the old hands, if anything, cheered up on the party's big days (0.39 → 0.32), while the fresh converts moved the other way. It is the *first step* that hurts.

**Correction for the second build.** "It isn't the other way round" (section 4, last sentence, as first written) is more than the paper claims and more than the experiment can show. The experiment varies one thing: whether a person has just been reminded of their party when asked how they are. It identifies the effect of that reminder on reported well-being, by kind of supporter. It adds an arrow (party to gloom, for the fresh converts); it cannot delete the other one, and the paper names this as its biggest caveat: discontented voters may also select into the party. Two further gaps the first build passed over. The gap between converts and everyone else that is there with no reminder at all (0.37 against 0.19) is not touched by the experiment. And the first build let the player set party-first on one day and mood-first on another and then told them that "only the order differed", which is identification by assertion: the paper's split is half and half within one wave. The second build puts all three on screen.

## 4. The core narrative

Some people have just started cheering for an angry club. People who cheer for that club say more often that their life is getting worse. Everyone says: of course, unhappy people join angry clubs. A pollster isn't sure. She knocks on doors and asks everyone four questions about how their year went. But for half of them, she first asks all about their club. The new fans who were just reminded of their club said "worse" much more often than new fans who weren't. Fans who had been in the club for years hardly minded, and people from other clubs didn't mind at all. So the club itself weighs on the people who have just joined it. Whether gloom also sends people to the club, her questions cannot say.

## 5. Who lives in the paper, and who could stand outside it

- **The pollster** (the authors). Controls the order of the two blocks, whom to oversample, which question to ask (the authors chose "worse than last year", not "satisfied with life", and argue the choice is why they found what others missed). Anticipates which comparison will tell.
- **The respondent**: new AfD, other AfD, non-AfD. Controls one thing in the model: the decision to support the party. Anticipates nothing in the data; is measured.
- **The convention** (the news). The prime nobody controlled; the paper's second instrument.
- **The strategist** (the discussion): someone who wants voters back in the mainstream and must choose topics and timing. Lives in the paper's last page as a conjecture, not an estimate.
- **Outside the paper**: a doctor in a town with a laments-only choir; an HR officer and a grumbling union; any observer who sees that members of a group are gloomier and must decide which way the arrow runs.

## 6. The aim and the verdict

**Before the aim, the acts:** *Knock on 80 doors a day. Choose whom to ask, and which questions come first. Then bet on the party's big weekend.*

**The aim** (own line on the start screen, first line of How to play): *Everyone says misery sends people to the party. Find out if the arrow also runs back: does the party make its own people feel worse?*

The first build asked "which way does the arrow run", a question with two answers of which the instrument can deliver only one. The aim now asks what the instrument can answer.

**Yardstick in the aim's units:** the week, one entry per day under that day's news. Two bars on one day (a coin day) differ only in the order of the questions; two bars on two days differ in the days as well. The player reads which of their comparisons is which off the picture: a coin day's two bars sit together under one headline, on a blue line.

**The verdict**, as the end screen carries it: first a headline in words, the one the player's own week can carry: "A REMINDER OF THEIR PARTY MAKES THE JUST-DECIDED GLOOMIER" (a coin day for the just-decided, party first clearly higher); "YOUR TWO BARS DIFFER BY MORE THAN THE QUESTIONS" (two different days); "ONE BAR CANNOT SAY WHAT THE REMINDER DOES"; "YOUR WEEK CANNOT SAY IF THE ARROW RUNS BACK". Then the week redrawn with the hidden layer on: what each day's news did, which only the game can know, and for a two-day comparison how much of the gap was news. Then the paper: its six bars; the arrow it found, drawn; the arrow it did not test, drawn grey with a question mark; what the test cannot say (the gap that is there with no reminder; a reminder is not joining; the within-person fact from Table 2); the weekend in the paper; the three bets. No tally.

## 7. Three concepts

**A. The pollster with a coin (Experimenter; discovery; the pick).** The player runs the survey. The record (AfD people gloomier) and the town's headline are on screen before anything is pressed. Each of four days has its news, shown, and the player chooses whom the 80 interviewers visit (three kinds; the just-decided have names for three days) and how the order of the two sets of questions is set: party first at every door, mood first at every door, or a coin at each door. Thinking before pressing: what will I be able to set against what, and will anything else differ between the two? After: the doors are watched, the coin shown at each, and every "worse" answer goes into that order's bar. Discovery moments: a coin day's two bars for the just-decided stand eleven apart under one headline; a party-first Monday set against a mood-first Tuesday is told to be two things mixed; a second coin day finds both bars higher or lower and the gap the same. Then the weekend, where no coin is possible, and the bet. Fun: anticipation, agency (what the week can say follows from the design), discovery, mastery (the second week is designed differently). Second play: a different allocation of the four days answers a different question of the paper's (old hands, H2; everyone else, H3; a repeat for the converts).

**B. The convert (Subject; the reckless one).** The player is a person who has just decided for the party and answers the interviewer themselves, twice, in the two orders, on a screen with no numbers: the party block is seven statements from an angry manifesto, read one by one, and then the four mood questions arrive and the player answers as they feel. The game records the player's own answers in the two orders and sets them beside the paper's. Fun: discovery about oneself; the instrument turned on the player. What it would have given: the reminder felt rather than counted, which is the paper's mechanism (emotional contagion) and the one thing the pick cannot show. What killed it: one respondent is no experiment, the player is not an AfD convert and the statements would have to be the game's own; the result would be the player's mood after reading seven sentences we wrote, which is no finding of the paper. Its good idea, that the party block is something read at the door before the mood questions, is in the pick's watched first interview.

**C. The news desk (Outsider/Controller).** As in the first memo: the player edits the town's front page over the fortnight of the natural experiment. Still not built, for the same reason: the paper calibrates one prime. But it gave the second build its days: every survey day now has a headline, and the headline is what makes two days visibly two.

## 8. The first five minutes

**The pick, by its advocate.** 0:00: a black teletext page, the title, two arrows: MISERY to PARTY in yellow, PARTY to MISERY in cyan with a question mark. Three lines of what my hands will do, the aim. Green key. 0:15: LAST YEAR'S SURVEY: three kinds of people, three red bars; the two AfD bars at 35 and 36 in 100, everyone else at 19; the banner MISERY DRIVES VOTERS TO THE POPULISTS; a line that the bars cannot say what came first. 0:40: YOUR TWO SETS OF QUESTIONS: a magenta card and a cyan card; the party questions remind; "your test". 1:00: MON, DAY 1 OF 4. News today: NEW JOBS IN TOWN; news moves everybody's mood that day. WHOM: three buttons, the just-decided have three days left. HOW: three lines, each with what it does. I take the just-decided. Party first? Then I have one bar. I would need mood first tomorrow, with tomorrow's news. The coin gives me both today. I tap COIN and two outlined bars appear under Monday's headline. Green. 1:20: a face; COIN, tails: mood questions first; four answers; the next door heads; then a flurry and two bars: 44 and 31. The game says: same day, same news, same kind of people, a coin decided; only one thing differs. I grin. 2:10: Tuesday, RENTS RISE AGAIN. Old hands or everyone else? I take the old hands, coin: 44 and 41, close. 3:00: Wednesday, everyone else, coin: 13 and 13. 3:40: Thursday. I have a day left and the just-decided have names: do it again? I do. Both bars sit higher than Monday's, and the gap is 11 again; the game says the day moved both bars together. 4:30: THE BIG WEEKEND: no coin now, the weekend comes for everybody; I bet more, same, same. The old hands come out FEWER. The game says: look at everyone else first; their answers stayed put, so it was not a gloomy weekend in general. 5:20: the verdict: my headline; my week with what each day's news did; the paper's bars; one arrow drawn, the other grey with a question mark; what the test cannot say.

The same five minutes for the player who does not take the coin: Monday party first, 52. Tuesday mood first, 41, and the game says the two bars come from two days and the gap is both things mixed. Wednesday they try the coin and the game says only one thing differs. At the verdict they learn what Monday's and Tuesday's news had done to their first gap.

**The runner-up (the convert), by its advocate.** 0:00: a doorbell. An interviewer card: "Seven things your party says. Do you agree?" I read seven sentences, each darker than the last, and tap. 1:00: "And you? Better or worse than a year ago?" I tap. 1:30: a second visit, the other way round. 2:30: my two sets of answers side by side, and the paper's. I feel the point in my own answers, if they moved; if they did not, the game has shown nothing and can only tell me what the paper found. It is a good ninety seconds and a quiz about myself.

**The pick's dullest minute.** The third coin day. By then the player who found the coin knows the method, and the day's decision is only which kind of people is left. What keeps it alive: the result is new (the kind of people asked has not been heard before), and the fourth day offers a different thought (spend a day on a repeat, or not). For the player who did not start with the coin there is no dull minute: day 2 is told to be mixed and day 3 is the fix.

**What the first action presupposes.** That a bar counts "worse" answers (the record screen, and again on the watch screen), that party questions first means a reminder (the questions screen, and the HOW label on the day screen), and that the day has news that moves everybody (the day screen itself). Nothing off screen.

**First, middle, last action.** First: what can I set against what today? Middle (day 2 or 3): which kind of people do I need next, and is my comparison clean? Last (the bets): what does a weekend of the party's own news do to people I have, or have not, heard reminded?

## 9. Playing it in numbers

`numbers.js`, 500 towns.

| design | clean headline | converts on two days: reads more / little / fewer | mean news part of that gap | others on two days: false "more" | old hands close (coin) |
|---|---|---|---|---|---|
| Coin throughout: converts, old hands, everyone else, converts again | 99% | | | | 78% |
| Coin, converts three times, then old hands | 100% | | | | 80% |
| Whole days: converts party / mood, old hands party / mood | 0% | 73% / 27% / 0% | 6 in 100 | 39% | |
| Whole days: converts party / mood, everyone else party / mood | 0% | 73% / 27% / 0% | 6 in 100 | 39% | |
| Whole days first, then the coin | 97% | | | | |
| No control: party first everywhere | 0% | | | | |
| Mood first everywhere | 0% | | | | |
| Everyone else only, coin, four times | 0% | | | | |

What it shows. (1) Some ways of playing get it wrong, and for a reason: the player who compares two days sees little where there is an effect in one town in four, and reads a reminder effect into the old hands or into everyone else, where the paper found next to none, in four towns in ten. The news of the two days is, on average, six points of such a gap, against a true effect of ten. (2) The coin costs nothing and wins, which is the truth about randomisation; the decision that remains for the coin player is how to spend four days on three kinds of people. (3) One coin day reads the converts "more" in 97 towns of a hundred and the old hands and everyone else "close" in about 82: the old hands' residual "more" is the paper's own uncertainty (their rise of 0.025 is not significant, and H2 is not rejected). (4) The weekend, read off the two numbers the screen shows (3 or more apart is a difference): converts more in 71 towns of a hundred and the same in 29 (the paper's rise is within the noise, p = 0.278); old hands fewer in every town; everyone else the same in 92. No floors on any of these draws.

What it changed. The respondents' spread was narrowed and the four answers tied to the respondent's own gloom, so that one coin day of forty against forty carries the paper's effect without a floor on the draw; the first build needed two floors and re-drew one town in four. The just-decided were given three days of names, not two, so that a player who spends two days on a two-day comparison can still find the coin on the third.

## 10. The pick, and why

**A, the pollster with a coin.** It is the paper's own design decision in the player's hands (half the respondents each way, within one wave), the discovery is produced by the player's design, a way of playing can go wrong for the reason that design protects against, and the game can say on its last screen exactly what the instrument established. The author test: the author doubted the first build's identification; this one lets him run the comparison that fails and the one that holds, and then reads him his own caveat. **Runner-up:** the convert. **Switch condition:** if the paper had measured the mood of the same respondent in both orders, the convert would be the better game. **What the reckless concept gave up:** the reminder felt rather than counted.

## 11. The shape

**Shape of play in a sentence:** four days, each one design decision made under that day's news and judged by what it lets the player set against what; then a weekend where no design is possible and the player bets. What asked for it: the paper's two experiments, in its order: one where the authors chose who was reminded, one where the world did.

Rounds: four survey days (things to find out: that two days differ in more than the order; that a coin day does not; what the reminder does to each of three kinds of people; that a repeat finds the gap again on other news), then one weekend (three bets, one press). Screens: start; the record; the questions; day (choose, watch, result) four times; the weekend (bet, watch); verdict; how to play; about. Presets: none; the town is drawn from a seed shown on the verdict and replayable. Score: none.

## 12. Controls, mechanism, feedback, moment

**Controls.** Each day: WHOM (three buttons) and HOW (three lines: PARTY FIRST, at every one of 80 doors; MOOD FIRST, at every one of 80 doors; COIN, a coin flip at each door); the day's entry in the week shows, in outline, the one or two bars that will fill; one green key sends the interviewers. The weekend: three rows of MORE / SAME / FEWER, one key.

**Mechanism.** `mechanism.js`. The six controlled cell means from Table 1, anchored to Table 2's non-AfD level. A respondent has a gloom of their own (within 0.12 of the group's mood-first mean) and gives four answers from it; asked party first, their gloom is higher by the paper's effect for their kind; on a day with news, by the day's news as well, the same for everybody. The whole town (four days' news, eighty people of each kind on each day with a coin flip each, and the two weeks of the weekend) is drawn at the start from the seed: the player's design chooses what is heard, not what is true.

**Feedback.** The fill, watched: the first interview slowly, with the coin and the two cards in the order asked, then a flurry. The week: one entry per day under that day's headline. The reveal, at the verdict: the week again with what each day's news did.

**Moment.** For the coin player: two bars under one headline, eleven apart, and the sentence that only one thing differs. For the two-day player: the sentence that two things differ, and then the coin day that has only one.

## 13. The look

Unchanged from the first build, which the author liked: **Retro, a teletext page.** Black, white, yellow, cyan, red, green, a dim blue for "not worse", magenta for the party questions. VT323, embedded. The four fastext keys are the only buttons outside the page. Everything sits in character cells. New in this build: the day's headline as an inverted teletext news line; the week as a list of days; the blue line that ties a coin day's two bars together.

**What the player looks at on the day screen:** the week so far (at most three earlier days, each a headline and one or two red bars) and today's entry in outline; under it the three WHOM buttons and the three HOW lines. All of it above the keys at 390 x 700 on every day.

## 14. What is cut

- The measurement choice (change over a year, not life satisfaction): argued in the paper, not tested; on the About screen.
- Past AfD supporters, the wave fixed effects, the covariates of Table 2: the verdict gives the one within-person fact in words.
- The placebo windows of the appendix; the appendix's per-question results.
- The strategist's conjecture: one dim paragraph on the verdict.

## 15. Divergences

- **Days and their news are the game's invention.** The paper has one survey wave, not four days, and no daily news. They are here so that the comparison the paper's half-and-half split protects against can be met. The size of a day's news (3 to 7 points, the same for everybody) is ours.
- **The coin** is the game's picture of "half received the module before, half after".
- **Clock:** four days of eighty for a wave of thousands; two windows of 160 per kind for the fortnight.
- **Groups:** "new AfD" (wave 4) and "marginal AfD" (wave 2) are both "just decided"; said on the About screen.
- **Levels:** Table 1's corrected coefficients anchored to Table 2's raw non-AfD level.
- **Individuals:** the paper reports means; each respondent's gloom and answers are our construction, and a reminder never turns a respondent's "worse" into "not worse".
- **Answers on screen:** WORSE or NOT WORSE; the questionnaire offered better, same, worse.
- **Names:** 240 for the just-decided (the paper's 252, in whole days of 80).
- **The weekend** stands for the paper's window of 28 to 30 November 2020. That everyone else is the yardstick for the days themselves is the game's reading of the paper's non-AfD column.
- **The bet** is the game's close.

## 16. Mechanism kind and claim boundaries

**Reconstructed.** The game **demonstrates** the patterns of Table 1. It **assumes** the respondents, the days, the news and the coin as a picture of the split. The paper **establishes** the reported means, their differences and the tests.

Which discoveries are the paper's and which are the rules'. The converts' gap, the old hands' and everyone else's small gaps, and the old hands' move on the weekend follow from the paper's means. That two days differ in more than the order follows from the days' news, which is ours: it is a fact about comparisons, shown with invented days, and the game presents it as its own ("only the game can know this"), not as a finding of the paper. With no news at all (`calibration.js`, robustness) the paper's discovery is unchanged and the two-day comparison is merely as good as the coin.

What the game says the test establishes, on the verdict: the reminder darkens the just-decided's answers; the arrow from misery to the party was not tested and may be there too; the gap with no reminder is unexplained; a reminder is not joining. Each of these is in the paper or follows from its design.

## 17. Calibration plan and result

`calibration.js`, 60 checks, all passing (`calibration-result.txt`): the levels against Table 1 and Table 2 (exact); a respondent's mean answers against their gloom; coin-day bars less the day's news against the levels, and the mean coin gap against the paper's effect for each kind, over 400 towns; whole-day bars likewise, and the news part of a two-day gap against the two days' news (exact); the weekend's bars against Table 1 column II and their readings; the rules of the game on hand-played weeks; robustness of the discovery with no spread between respondents, stronger news, no news, and 60 or 120 doors a day.

## 18. Build log

- **Mechanism first**, rewritten: potential answers for every respondent in both orders, a coin flip each, four days of news, the weekend. `numbers.js` run before any screen (section 9).
- **Screens.** The first build's teletext skin kept; the day screen rebuilt around the week and the two choosers. Type refitted after the first screenshots: VT323 is wider than the first layout assumed, and bar labels, day headlines, the WHOM buttons and the key line were cut off or wrapped; every one-line element was resized until it fits at 390 px. Controls above the keys on all four days (`session-log.txt`, controlsBottom against keysTop).
- **Text.** Sentences shortened to one idea each; every word a decision screen uses is defined on that screen (PARTY FIRST by the label "Which questions come first?", the coin by its line, the news by the line under the headline). All comparisons in one unit, "in every 100".
- **Full sessions in a browser** (`shots.js`): the coin week with help opened from a result and in the middle of an animation; whole days first and then the coin; a week with no coin; play again. No console errors, no horizontal scroll at 390 px.
- **Cold reads**: see `cold-read.txt`.
- Session length is an estimate (six to eight minutes) until a person has measured it.
