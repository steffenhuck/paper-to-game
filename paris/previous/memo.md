# The Ones That Opened — design memo

## 0. Given

Steffen's own game (signature in the footer). Substance title. One idea added at the opening question: "maybe the player wants to open a restaurant in Paris." The Paris restaurant seat binds the world and the player's position; look, device, title and everything else were left to the engine.

## 1. Paper

Kai Barron, Steffen Huck and Philippe Jehiel (2024), "Everyday Econometricians: Selection Neglect and Overoptimism When Learning from Others", *American Economic Journal: Microeconomics* 16(3): 162–198. https://doi.org/10.1257/mic.20200030. Available: the typeset PDF (37 pages, main text, tables, figures). Not available: the online appendices, the replication data (ICPSR, cited in the references) and the instructions. Figure 3's bar heights are read off the figure; Table 2's constants give the Control level in print.

## 2. What the paper hands over

**Primary: a model (ported).** Jehiel's (2018) investment problem in the paper's own parameterisation: a project is three fair ten-sided dice; it succeeds if they sum to 22 or more; an investor sees one die (her "type" says which) and decides to invest at cost 1 for a payoff of 3.40 on success. A Bayesian invests at 9 and up (eq. 1). A Naive Extrapolator reads the database of projects *others* invested in, bucketed by her own die, and invests wherever the observed success share beats 1/3.4 (eq. 2). Four feedback scenarios (Sec. II.A) and their equilibrium thresholds (Table 1): Selected 6, Correlated 9, Externality a 5/6 mix with weight 0.8, Control 9.

**Secondary: estimates (for the verdict and the About screen).** Experiment 1: propensity to invest in the last five rounds, by treatment: Control about 0.28, Selected 0.36, Externality 0.43, Correlated 0.29 (Fig. 3, Table 2). Experiment 2: the average participant's naivety index −0.09 on a scale where 0 is fully naive and 1 is Bayesian; 83 percent invest more than their own Bayesian-lottery self; about 80 percent classified at least partly naive (Table 4); the bias shrinks with two dice and does not shrink with extra information or cues (Results B.2, B.3).

**What the design varied and held fixed.** Varied: who generated the database (other types; the same type; another type plus an omniscient robot; everyone, invested or not). Held fixed: the dice, the stakes, the full description of the data-generating process, 20 rounds with the strategy method, 50 projects a round. Explanation: participants treat the success share among implemented projects as the success probability of a project, neglecting that the implementers saw a different die and only implemented when it was high. The larger world: any mix of writers, any lens, any level of writers' sophistication, and the reader's own fates, which the lab never showed.

## 3. The discovery, and its kind

**Counterintuitive result.** The public belief: learning from the experience of others who went before you is the sensible way to make a big decision. The paper: when you can only see the ones who went ahead, and they went ahead because of something you cannot see, their track record is rosier than yours will be, and people do not correct for it. Two sharper corollaries, both counterintuitive: the *better* the others are at choosing, the *worse* their record misleads you (Result A.2); and the record of people who judged by the same thing you judge by is honest, so learning from people unlike you is the trap and learning from people like you is safe (Result A.3).

## 4. The core narrative

You want to open a restaurant in Paris. A restaurant lasts if three things come together: the street, the chef and the idea. You are good at judging streets and nothing else. There is a famous guide listing every restaurant in Paris and whether it is still open, and on busy streets most of them are. So you open on busy streets, and yours close. The guide's restaurants were all opened by cooks who had found a wonderful chef; that is why they lasted. Your chef is whoever answered the advertisement. Then a famous restaurateur who never fails opens forty places, and the guide looks even safer, and it is even more of a trap. Then a club of people who judge streets like you lend you their little book, which is honest, and by then you may have stopped trusting books.

## 5. Who lives in the paper, and who could stand outside it

- **The investor** (agent): controls a threshold on her one die; could be asked to anticipate how much the database flatters. The paper's seat and, in Paris, the newcomer's.
- **The other investors** whose investments populate the database: their threshold shapes what the reader sees. In Paris, the cooks who write the guide by opening restaurants.
- **The robot** (Externality): invests only in winners; exerts the externality. In Paris, the star restaurateur who never fails.
- **The experimenter**: chooses the feedback scenario. No reason to care beyond the result.
- **A participant in Experiment 2**: one shot; the lotteries measure her naivety. A seat with one press.
- **Outside the paper**: anyone who decides on the track record of those who went ahead: the Paris restaurateur (given), a house buyer reading only the stories of people who bought, a student reading only the careers of those who took the course. The Given picks Paris. And a second outsider the game adds: the niece who judges chefs, to whom the player must hand a guide: the Correlated result from the other side.

## 6. The aim and the verdict

**Aim (the sentence the player reads):** *Open on the streets where a restaurant pays back its lease.*

**Verdict (as the end screen carries it):** a guide entry for the player, in words: what they opened in each of the three years and what that was (fooled by the guide like most people in the study; right; too careful), what they handed the niece and what became of her, what they paid and what came back, what the right plan was all along and what the paper found: people shown a guide like year one's opened on about a third of all streets, more with the star in it, and the right share with a book by their own kind.

## 7. Three concepts

**A. The newcomer's three guides (agent; challenge with a discovery inside). The pick.** Each year the player reads one guide, taps the quietest street they would open on, signs the leases, watches eight restaurants of each chosen kind open and last or close, and sees a reveal of what the guide never printed. Year one: the cooks' guide. Year two: the same guide with the star's restaurants in it. Year three: the street-watchers' book. Then the handover: which guide to give the niece who judges chefs. Deliberation: how much to believe a record, given who made it and what they could see. Discovery moment: the reveal after year one: every chef in the guide scored 6 or more; the player's chefs ran 1 to 10. Fun: anticipation (the leases are signed, the dice roll), agency (the plan sets what opens), discovery (the reveal), mastery (year two and three go better for a reason). Second playthrough: the other branches: trust the star, distrust the honest book, hand the niece the wrong guide; different fates, same world.

**B. Paris live (strategic/emergence; the reckless one).** A whole city on screen: cooks, idea-people and street-people opening and closing restaurants in real time, each reading the others' records naively, the guides updating live, the city sliding into Jehiel's equilibrium while the player drags a velvet rope on their own street scale and watches their restaurants come and go. Controls: one rope, dragged any time; a switch that drops the star into the city. Deliberation: where to hold the rope while everyone else is drifting down. Discovery: the city's drift itself, and the jump when the star arrives. Fun: anticipation, discovery. Replay: hold the rope elsewhere; add the star early. Walkthrough: minute one is wonderful (a city breathing); minute two the player realises the rope is the only thing they do and the right place for it does not depend on the drift, so the game becomes watching. Fails the "hands and no decision" test after the first press. What it would have given: the equilibrium as a picture, which concept A puts on the About screen instead.

**C. The guide-giver (outsider; dilemma).** The player never opens anything. A series of newcomers come for advice, each judging a different thing (streets, chefs, ideas), and the player picks which of several records each should read: the cooks' guide, the star's list, the street club's book, a registry of every site ever considered. The fates show whether the advice was good. Deliberation: whose record is honest for whom. Discovery: the same record is honest for one newcomer and a trap for another. Fun: discovery, mastery. Replay: little. Walkthrough: every round is the same press with a different label; nothing is at stake for the player; the first round can only be decided by already understanding selection, so it starts too deep. Its last case, the chef-judging niece, is the one thing in it that concept A lacks, and A takes it as its final action.

## 8. The first five minutes

**The pick (A), written as its advocate.** Minute one: a red guidebook cover. "Read the guide. Tap the quietest street you would open on. Watch your restaurants open and close." The aim. Play. A page: ten columns, one per kind of street from quiet to busy, each a red bar of still-open restaurants over grey closed ones, a dashed line across the page labelled "pays back above here". Two lines of rule: a restaurant lasts if street, chef and idea add up to 22; you see the street; chef and idea are luck. The player is wondering nothing hard yet: the busy streets are clearly above the line, the quiet ones clearly below, 6 sits on it. They tap 7. The columns 7 to 10 shade red; a line says "you would open 32 restaurants: eight on each of streets 7, 8, 9, 10". Minute two: they press Sign the leases. The first restaurant is watched: street 7, the chef die rolls a 3, the idea die rolls a 9, 19, under 22, the shutter comes down. Then the rest run: blocks fill the columns, mostly grey. "Lasted: 10 of 32. The guide said about 18 would." They frown: the guide was wrong, or they were unlucky. Press See why. Minute three: the guide's page with a row it never printed: the chef scores of its restaurants, all between 6 and 10; underneath, the player's chefs, all over the place. The game says it plainly: the cooks opened those restaurants because they had found a good chef; that is why they lasted; your chef was luck. The grin or the groan: so the guide was never about streets. Minute four: year two. The same page, the bars higher, a note: Madame Perrin, who sees everything and has never had a restaurant close, opened forty this year and they are in the guide. The player is now weighing: the guide lied last year by about half; now it looks even better; is that her forty winners pulling it up, or is the city really safer? They think. They tap 8 or 9, or they fall for 5. The leases, the dice, the reveal: her restaurants marked with a star, every one open, on every kind of street, and the voice: she only opens where all three scores add up; her winners made every street look safe. Minute five: year three, a thin book from the street-watchers' club, honest, 9 and 10 above the line, 8 just under. The player who has been burned twice is weighing whether to believe any book; the one who followed the mechanism sees that these people judged by the street, like them, so nothing was picked for the chef. They tap. Then the niece, and the verdict.

**The runner-up (B), written as its advocate.** Minute one: Paris as a field of small awnings on a street scale from quiet to busy, three colours of owner, restaurants opening and closing like fireflies, a red bar per street showing the guide's share. The player drags a rope across the scale; their own awnings appear to its right; the aim says keep your restaurants paying. Minute two: the city is drifting: the cooks are opening further and further left as their guide flatters them, and the player's guide, drawn from the cooks, is climbing too. The player wonders whether to follow it down. They hold. Minute three: they flip the star switch; forty gold awnings, all alive, and the whole city lurches left; the player's own fates do not change, the guide does. Minute four: the player is watching. They know where to hold the rope; nothing new comes. The walkthrough stops here.

**The pick's dullest minute.** Year three for a player who decided after year one that no book is to be trusted and will go 10 only whatever the page says. They tap 10 without reading. What they know by then: guides lie. What they do not know: this one does not, and 9 pays. That is a decision with a wrong branch the paper names (over-caution), so the minute is not dull by design, only for a player who has stopped reading; the page's line "written by people who judge streets, like you" is the thing put in their way. The handover then asks something no earlier screen answered.

## 9. Playing it in numbers

Mechanism as plain functions in `mechanism.js`; `numbers.js` runs the obvious ways of playing (expected net in leases over three years at eight sites per street; drawn net, mean and spread over 400 seeds; the niece's expected net for the guide she is handed). Full log in `numbers-log.txt`.

| Way of playing | Plan (years 1/2/3) | Expected net | Drawn net | Niece gets | Niece opens | Niece net |
|---|---|---|---|---|---|---|
| Naive: open wherever the bar is above the line | 7/5/9 | 3.6 | 3.3 ± 14.8 | club | 7+ | 3.4 |
| Loose naive: 6 counts as above the line | 6/5/9 | −0.4 | −0.6 ± 15.5 | club | 7+ | 3.4 |
| Bayesian: 9 and up, ignores every guide | 9/9/9 | 18.1 | 16.6 ± 10.5 | cooks | 9+ | 6.0 |
| Burned: fooled once, then trusts nothing | 7/10/10 | 11.8 | 9.3 ± 9.7 | club | 7+ | 3.4 |
| Discounter: knocks a street or two off each guide | 7/8/9 | 15.0 | 14.5 ± 13.0 | cooks | 9+ | 6.0 |
| Always careful: 10 only | 10/10/10 | 12.7 | 10.9 ± 8.1 | cooks | 9+ | 6.0 |
| Spreader: opens everywhere | 1/1/1 | −105 | −106 ± 16 | star | 2+ | −27.1 |
| Thinker: fooled once, reads the star right, trusts the club | 7/9/9 | 15.4 | 15.1 ± 11.8 | cooks | 9+ | 6.0 |
| Thinker who hands the niece the star's guide | 7/9/9 | 15.4 | 15.1 ± 11.8 | star | 2+ | −27.1 |

What it shows. The decisions matter: naive earns a fifth of Bayesian, loose naive loses, burned and always-careful give up a third, and the handover swings the niece between +6 and −27. Every wrong branch is one the paper names: trusting the selected record (Result A.1), trusting it more with the star in it (A.2), distrusting the honest same-lens record (the over-caution the paper discusses under demand effects), and handing a chef-judge a record selected on streets (A.3 from the other side). No simple rule wins everywhere: "ignore guides, go 9" is the best plan and the player cannot know 9 without the honest book or the dice arithmetic, so the club year is where it is found, and the handover cannot be solved by "go 9" at all. The cautious player does not win everything: scarcity bites on the honest year. The best path, 9/9/9, is the paper's Bayesian row; the game goes past the paper in the player's own fates (the lab hid them), in the sequence through three scenarios that the lab ran between subjects, in the star's share of the guide, and in the handover, where the best choice is the guide that fooled the player. Noise: drawn net has a spread of about ten leases over three years, because the paper's stakes make naivety cheap: year one at plan 7 still makes money in 62 percent of seeds. So money is not the yardstick; the count of lasting restaurants against the guide's promise is, and it falls short by three or more in 96 percent of seeds at plan 7 (100 percent at plan 5 in the star year). A floor on the draw (`FLOOR_GAP`) redraws a year where the guide overpromises until the count falls at least two short, which fires in 2.6 percent of seeds; it never applies where the guide is honest, so year three is never pushed down. What the table changed: sites per street went from 6 to 8 for the shortfall's reliability; the floor was added; money was demoted to the second line of the yardstick and the verdict leads with the plan.

Read against the paper's tables: the game's guide rates (0.20, 0.30, 0.40, 0.50, 0.60, 0.70 at streets 5 to 10) are the Scenario 1 equilibrium database; the Figure 2 example in the paper (a real participant's database: 16, 26, 27, 36, 57, 64, 68 percent at 4 to 10) sits a little under it, which is participants not quite at equilibrium. The star guide gives the naive plan 5, the paper's Externality threshold; the club gives 9, the paper's Correlated threshold.

## 10. The pick, and why

**A, the newcomer's three guides**, with C's last case as its final action. It gives the stranger a lease to sign in the first minute, a surprise they produced themselves in the second, and three further decisions each of which can be got wrong for a reason the paper names. B's first minute is the best picture of the three and its third minute has no decision; its city appears on the About screen as the equilibrium in a sentence. C is a quiz for the player who already understands selection and nothing for the one who does not.

**Runner-up:** B. **Switch condition:** if a cold reader cannot name a press they had to think about in A, the rope in B becomes a per-year commitment and B's drifting city becomes A's guide between years.

**What the reckless concept would have given:** the equilibrium as motion, the city drifting into overoptimism while the player holds still. Lost; the About screen says it in words.

## 11. The shape

**The shape of play in a sentence:** three years, one guide each, in the order trap, deeper trap, honest book, then one handover; what in the paper asked for it is its own comparative statics (Table 1 and Results A.1 to A.3): the Selected scenario is the discovery, the Externality scenario deepens it, the Correlated scenario reverses it, and the Correlated logic read from the other side is the handover.

Rounds: three years plus the handover, four decisions, each with one new thing to find out (the guide flatters; a better writer flatters more; a same-lens writer does not; the same guide is honest for one reader and a trap for another). Screens: start; year (guide, dial, leases, the year running, the result); reveal; handover; niece's year; verdict; How to play; About. Presets: none; the three sources are places in the game's Paris and the order is the player's (discovery first), not the paper's (Selected, Correlated, Externality, Control). Score: money in leases is kept, shown each year as paid and back, but the verdict leads with the plan. No retry past the verdict; Play again starts a new game with a new seed.

## 12. Controls, mechanism, feedback, moment

**Control:** one tap on a column of the guide: the quietest street the player would open on; the columns from there up shade red; a line says how many restaurants that is. Then Sign the leases. The handover is one tap among three guides.

**Mechanism:** the paper's dice and rule; eight restaurants on every chosen kind of street, chef and idea drawn; a restaurant lasts if the sum reaches 22; one lease paid per restaurant, 3.4 back per lasting one. Guides are generated from the writers' rules: cooks open at chef 6 and up (the paper's naive equilibrium), the star opens exactly the winners, the club opens on streets 5 and up; the reader's lens buckets the entries. The niece reads her guide naively and opens wherever its bar is above the line.

**Feedback:** the fill, per column: eight blocks beside the guide's bar, red for lasted, grey for closed, so the player's share stands next to the guide's claim in the same column; the first restaurant watched as three dice and a sum; a result line in the game's voice: lasted, promised, leases paid and back. Then the reveal: a row the guide never printed.

**Moment:** after year one, the chef row: every chef in the guide between 6 and 10, the player's between 1 and 10. The player realises the guide was never about streets.

## 13. The look

**Register:** Clean, the red guidebook: cream paper, red ink, black type, the little red book every Paris bistro wants to be in. It comes from the paper's object (a database of other people's outcomes) translated into Paris's own version of that object.

**Palette:** guide red `#B2112B`; cream paper `#F5EEDC`; ink `#1E1A17`; pencil grey `#A39E93` for closed restaurants; gold `#C99A2E` for the star's restaurants and nothing else.

**Type:** Spectral (serif, 400, 400 italic, 600) for all text; Oswald (condensed, 500 and 700) for the guide's running heads, the street numbers and the big result lines. Both embedded as data (OFL).

**Buttons:** flat red pills with cream caps in Oswald, like a guide's rating stamp; no outline, no offset shadow.

**The one visual rule:** every screen is a page of the red guide, and the only line drawn in black ink is the dashed rule across the columns that says where a street pays back. Everything that lasted is red; everything that closed is grey pencil.

**What the player looks at on the play screen:** the ten columns (the guide's claim, answering "which streets does the guide say are safe?"), the dashed line (answering "safe compared with what?"), the shading when they tap (answering "what am I about to sign?"), and after the leases the blocks beside each bar (answering "did it work, column by column?"). The dice panel for the first restaurant answers "what decides whether one lasts?". Nothing else on the play screen.

## 14. What is cut

- The Control scenario (outcomes of projects nobody invested in): the paper says it does not transpire in the world, and Paris has no registry of restaurants that were never opened. Named on the About screen.
- The three symmetric types: the guide's writers are the cooks only; the idea-people exist in the About screen's sentence and nowhere else.
- Twenty rounds, low-stakes and high-stakes phases, the strategy method's 50 projects: one plan a year, eight sites a street, the high stakes only.
- Experiment 2's lotteries and the naivety index: on the About screen as what the paper found.
- The mixed 5/6 equilibrium in Externality: the star year's guide is built from cooks at 6 plus the star; the naive reading is 5.
- The Externality guide's exact composition (one robot for one human): kept as one hundred projects each; the About screen says the share is the paper's.

## 15. Divergences and inventions

- **The clock:** three years and one plan a year, not twenty rounds; the lesson needs three records, not twenty.
- **Stakes:** the paper's high stakes, with the lease as the unit; 3.40 becomes "three leases and a bit" on screen.
- **The player's own fates are shown.** The lab never showed them (participants saw only others' investments). They are the feedback a game needs; the reveal, not the fates, carries the discovery.
- **Eight sites per street, one draw each:** so the shortfall is visible; the paper ran 50 projects a round.
- **The floor on the draw:** a year where the guide overpromises is redrawn until the count falls at least two short of the promise; fires in about one seed in forty; never where the guide is honest.
- **The cooks open at chef 6 and up:** the paper's equilibrium threshold taken as the writers' rule; the writers are not shown learning.
- **The star writes forty restaurants a year into the guide:** the paper's one robot per group; "forty" is the printed count at the busy end (GUIDE_N scaled).
- **The club's book covers streets 5 to 10:** invented; in the paper's Correlated treatment the data cover whatever the group once tried.
- **The order of scenarios** is the player's (trap, deeper trap, honest book), not the paper's.
- **The niece and the handover:** invented; the Correlated result from the other side, used as the test of understanding. Her naive reading is the paper's Naive Extrapolator.
- **The guide prints fifty entries per street:** the paper's Figure 2 counts; a deterministic expected count, not a draw, so the record is the same for every player.
- **Madame Perrin, the cooks, the street-watchers' club, the niece, the shutters:** the game's world; what each stands for is on the About screen.

---

## Mechanism kind and claim boundaries (section 8)

**Kind: extended.** The dice, the success rule, the stakes, the writers' thresholds and the four feedback scenarios are ported from Section II and Table 1; the calibration check reproduces Table 1 from the mechanism, including the 0.8 mixing weight of the Externality equilibrium. The Paris world, the player's own fates, the order of the scenarios, the star's share of the guide, the club's coverage, eight sites per street, the floor on the draw, the niece and her naive reading, and every verdict sentence are the game's.

- **Demonstrates:** what a reader who takes a selected record at face value does, and what happens to her, in the Selected, Externality and Correlated scenarios in turn, and in the handover the paper did not run.
- **Assumes or invents:** everything in the list above; also that the cooks are fixed at the equilibrium threshold rather than learning, and that the guide's counts are expected counts, not a draw.
- **The paper establishes:** Table 1's thresholds and propensities for the two benchmark agents; Results A.1 to A.3 as treatment differences in propensity (Table 2, Fig. 3); Results B.1 to B.3 on individual naivety and its moderators. It does not establish how participants would read three records in sequence, what a same-lens reader on the other side would do, or anything about restaurants.

**Whose discovery is which.** The year-one shortfall and the chef reveal: the paper's (Result A.1, eq. 2). The star making the guide rosier and the naive plan lower: the paper's (Result A.2, Table 1). The club's book being honest: the paper's (Result A.3). The niece: the game's, by the paper's logic; the mechanism gives the same answer under the writers at 6 or at 7 (the cooks' guide through the chef lens is honest at any writers' threshold, since it is selected on the chef alone), so it is robust to the one assumption it rests on. The verdict's money comparison (plan expectations) is the game's arithmetic on the paper's stakes.

## Calibration plan and result (section 9)

Plan: `calibration.js` checks, against the paper: the closed form Pr(success | s) = (s² − s)/200 at every s (tolerance 1e-12); the Bayesian threshold 9 and propensity 0.2; the fixed points of the naive best-response map in each scenario (6 in Selected, 9 in Correlated and Control, none in Externality with best responses 5 and 6 and mixing weight 0.8 at indifference, propensity 0.58); the game's guides giving naive plans 6, 5 and 9 and the Externality guide rosier at every street; the handover guides through the chef lens (cooks honest at 6–10, star at 100 percent for chefs 2–5, club overstating). Of our own construction, checked for sense and shape: a plan opens the right sites; money adds up; each site lasts iff the dice reach 22; expected net peaks at 9; over 2,000 seeds the floor holds at plan 7, fires in under 5 percent of seeds, the mean lasted count at plan 7 is the truth's not the promise's, the honest year is never redrawn and lands on the truth, and the reveal's low chefs exist in every seed.

Result: 44 of 44 checks pass (`calibration-result.txt`). The floor fired in 2.6 percent of seeds.

## Build log

1. Mechanism headless, calibration written and run: all checks pass; Scenario 3's mixing weight came out at 0.80 to four decimals.
2. Numbers table (`numbers.js`): sites per street raised from 6 to 8; the floor added; money demoted below the lasting count.
3. Placeholder loop (`loop.js`, `loop-log.txt`): the niece's naive plan was a threshold and the star guide through the chef lens has a hole at chef 6; the plan became the exact set of bars above the line.
4. Skin: red guide register; Spectral and Oswald embedded; the guide as an SVG of ten columns with the player's eight blocks beside each bar; the dice panel for the first restaurant.
5. Screenshots at 380 px (`shots.js`, two sessions): the line's label collided with the busy bars and moved to the quiet end with a halo; the rule boxes now fold away once the leases are signed so dice, blocks and result sit on one screen; the over-careful verdict headline was wrong for a player who was never burned twice and was split in two.
6. Full browser sessions (`session-log.txt`, `session-log-alt.txt`): no page errors (the only console line is the counter script, blocked offline); no horizontal scroll at 380 px; help opened mid-play and returned with the tap kept; About opened from the end and returned; Play again starts year one on a new seed.
7. Cold read: see `cold-read.txt` and the note below it in this log.

   Two cold reads, each by a fresh agent that had not seen the paper, the memo or the code. The first (plan 7/5/9, niece cooks) found two presses to think about, named the finding, and was surprised by rules the screens had not stated: 24 wording changes followed, chiefly the year-two tap's status line, the dice panel's caption, the niece's screen and the verdict's headlines. The second (plan 8/6/10, niece cooks) again found two presses to think about and named the finding; it tripped on "streets 10 to 10", on "the star" in a headline before the star had a name, and on "the club" in a byline before the club had one, all fixed. The second reader, burned twice, refused the honest book in year three and opened on 10 only, which is the paper's over-caution branch and is named in the verdict; what remains for the author is in `author-note.md`.
