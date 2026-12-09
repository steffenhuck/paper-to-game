# The Ones That Opened — design memo (second build)

The first build and its memo are in `previous/`. This build was made in the chat thread on 4 Dec 2026 after the author played the first one.

## 0. Given

Steffen's own game, substance title. The idea given at the opening question, "maybe the player wants to open a restaurant in Paris", was kept only as a setting in the first build: the player signed 16 to 48 leases a year and then advised a niece. His feedback: it should all be about the one idea of opening a restaurant. Settled in the thread: one restaurant at a time, named by the player; if it lasts, the next is a second house; if it closes, the next try comes out of what is left of the savings; the score is money made or lost; the niece is gone.

## 1. Paper and what it hands over

Barron, Huck and Jehiel (2024), AEJ: Microeconomics 16(3). Unchanged from the first memo: the three-dice model, the stakes (1 against 3.40), the Selected, Externality and Correlated lists and their naive thresholds 6, 5 and 9, the Bayesian threshold 9.

## 2. The game

**Aim:** *End with more money than you started with.*

Three years, savings of €300,000, a lease of €100,000, €340,000 back from a restaurant that lasts. Each year an agent shows five sites, one after the other; the player sees the street's score and this year's guide, with the site's column marked and its count read out, and either signs or keeps looking. A site passed is gone; one restaurant a year at most, or none. Opening night draws chef and menu. Then the look behind the guide (the chefs behind the cooks' guide; Madame Perrin's gold; the street-watchers' book), then the next year. The verdict gives the money, each year in words, and splits the result into judgement (what the chosen streets are worth on average) and luck.

**Why the hunt:** with one restaurant, free choice of street has one answer (the busiest). Sites that come one at a time make each one the paper's decision: see one die, invest or not. With five sites a year the optimal-stopping rule is "9 or 10, otherwise nothing" at every site, so the paper's right answer is the game's (checked in `calibration.js`).

## 3. Playing it in numbers (`numbers-log.txt`)

Expected and drawn net over three years, thousand euros: naive 7/5/9 about +5; loose naive −8; right 9/9/9 about +76; first site every year −66. The spread of the drawn result is about ±250 for every way of playing: one lasting restaurant pays for three that close. Money is therefore mostly luck in any one game, and the verdict says so and reports the average worth of the player's streets beside the result. No floor on the draw; the dice are honest.

What the numbers changed: sites are drawn from streets 5 to 8 twice as often as 9 or 10, none below 5, so that nearly every site is a temptation (uniform draws gave many dull sites and let the naive player land on good streets by accident); one site in five is still a 9 or a 10.

## 4. Inventions and divergences

The hunt and its five sites; the site weights; one restaurant a year; the savings; the name; the street descriptions; euros; the order of the guides; the cooks fixed at 6; Perrin's weight; the book covering 5 to 10; the player's own outcome shown; every verdict sentence. The third die is called menu, not idea: the idea is now the restaurant. The Control scenario and the niece are cut.

**Kind: extended.** Demonstrates what a list of the ones that opened does to somebody with one restaurant to open. The paper establishes Table 1 and Results A.1 to A.3 and B; it says nothing about hunting for a single site.

## 5. Checks

Calibration 39 of 39. Three headless sessions at 380 px (naive line, the right line with three empty years, an open-low line): no page errors, no horizontal scroll. No cold read and no human play yet.

## 6. Revisions in the thread (4 Dec 2026, evening)

- The name is a choice: three names to tap or one to type on the start screen, and again whenever a restaurant closes and none is open.
- After play: too much feedback between rounds, and three rounds too few. Now nine years, three with each guide, savings of €500,000, and the game is over when less than one lease is left. The look behind a guide comes once, when its three years are over and the next guide is about to come out; there is none after the street-watchers' book, whose point is made on the verdict screen. Between ordinary years the only screen is opening night.
- Numbers at nine years (`numbers-log.txt`): right play makes about €228,000 on average and ends ahead in 68 percent of games; reading the guides naively is about even on average, ends ahead in 45 percent and runs out of money in about 3 games in 10.

## 7. Revision of 5 Dec 2026: three kinds of people, and guides that move

The author's points: the game hid the paper's three types (the third die was a "menu" that sounded like the chef again; only cooks wrote the guide, where an A type in the model sees the projects of both B and C types); this has to be explained at the outset; and the game needs true dynamics or noise so that it does not boil down too easily.

- Three kinds, said on a screen of their own before year 1: street people (the player), chefs (know the kitchen), sommeliers (know the cellar). Scores: street, kitchen, cellar. Le Guide lists the restaurants of chefs and sommeliers.
- True dynamics (`worldPath` in `mechanism.js`): every kind starts at 9, reads its record naively each year and moves at most two towards what it suggests. The path is 9, 7, 6 with the others' record; 6, 5, 6 with Madame Perrin in it; 5, 7, 9 with the own kind's record: the three steady states of Table 1, reached by play. A new edition every year.
- Noise: each printed edition is fifty restaurants per kind of street drawn from that year's record.
- The looks behind the guide (after years 3 and 6) now show the lines the chefs and sommeliers used in each edition and say why they moved. The street people's own path is told on the verdict screen.
- Not done: the player's own restaurants do not enter any record; the populations move on the expected record, not on the printed draw.

## 8. Revision of 5 Dec 2026, later: one guide, and the others mirror the player

Talked through with the author first. He found the look-behind screen unclear ("the chefs' kitchens and the sommeliers' cellars scored", the list of the player's own six numbers), Madame Perrin a complication, and the street people's book at the end doubtful; he agreed to play only the first and central result. His worry was quick convergence of the simulated chefs and sommeliers, and his idea was to use the player's own last choice as a proxy for what they do, with noise, after a brutally conservative start.

- Nine years with Le Guide only. No Madame Perrin, no street people's book, no screens between years but opening night. Both cut results are told in the verdict's account of the study.
- The mirror (`mirrorNext`): the first edition is written at 10. After each year the writers' line moves to the value nearest to where it was that fits what the player did (at most the street opened on, at least one above the best street turned down), then one down or one up with a chance of a quarter each. Said to the player on the first screen in the story's words; shown year by year on the verdict screen ("You and the others").
- Checked (`calibration.js`): a reader who takes each printed edition at its word brings the writers to about 6 by the last years (the Selected steady state); a reader at 9 keeps them near 9.
- A line on the site screen gives the player's own tally ("Your own restaurants so far: 1 of 4 lasted").
- The simulated world of the morning (`worldPath`) stays in the mechanism only as the check that naive play reaches Table 1's steady states.

## 9. Revision of 5 Dec 2026: looking on costs something

The author's idea: a site turned down means the restaurant opens a little later, which lowers what it pays if it lasts. Built as €10,000 less per site turned down in the year (340, 330, 320, 310, 300). The dashed line is drawn for the site in hand. Checked: a 9 pays and an 8 does not at every site; "9 or 10, otherwise nothing" is the best rule at every site, no longer by a hair on the first. The verdict's account of the study now ends with a paragraph that names the hunt, the cost of looking on and the mirror as the game's inventions.
