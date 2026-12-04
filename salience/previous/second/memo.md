# The Question Before — design memo (second build)

This is a rebuild. The first build (a TV producer who sizes rooms and reads boards) is in `previous/`. It was replaced after an inspection and a design discussion with the author on 4 December 2026; this memo records the design that came out of that discussion.

## 0. Given

SH. Mine, substance title. From the discussion: the game should show the paper's key issue directly, that people bend what they believe about the world once they have been asked what is right. It may leave the survey setting. Questions come one at a time and slowly, in one random stream, not staged into rounds. The player answers the questions of fact twice. When a fact comes back, the player may be reminded of their own moral answers, and that a question is being asked a second time is always flagged. More moral statements than the paper's six are allowed, invented and flagged as such. Left and right are not asked of the player. All remaining decisions were left to the builder, with the understanding test in mind.

## 1. Paper

Barron, K., Becker, A. & Huck, S. (2025). *Motivated political reasoning: On the emergence of belief-value constellations.* European Economic Review 172: 104929. https://doi.org/10.1016/j.euroecorev.2024.104929. Open access. Pre-registration at https://osf.io/8jydh/. For this rebuild the PDF was not reopened: the statements, Table 3 and the treatment descriptions were taken from the first build's memo and config, which were made from the PDF.

## 2. What the paper hands over

An estimate (Table 3: the left–right gap in beliefs grows by 0.199 on a five-point scale when the moral statements are asked first; the distribution as a whole does not move; money and an audience add nothing) and an argument (values pull beliefs toward the camp's own side; conditional, not unconditional, polarization).

## 3. The discovery, and its kind

A mechanism made intelligible: what a person holds right pulls at what the same person holds true. The first build made the player detect this in a crowd. This build lets the player meet it in the only place it happens, inside one head, their own, and then shows the crowd.

## 4. The core narrative

Somebody asks you whether a thing is true. Later they ask you what you think is right. Then they ask you the first thing again. Do you still say the same? In a big experiment, people who were asked what is right first gave answers about what is true that sat a little closer to what their side holds right. Each person moved so little that nobody would notice; together it pushed left and right clearly apart.

## 5. The seat

The participant. The first memo called this seat dead ("controls nothing that pays; the effect on one person is a tenth of a point"). The discussion revived it: the seat is where the paper's mechanism lives, and a player who holds still is not a failed game, since that is what most people do, and the verdict says so.

## 6. The aim and the verdict

Aim, as the player reads it: *Say what you really think. At the end, see what the questions did to your answers.* The aim deliberately does not name the pull; naming it would be the prime.

Verdict: one of five headlines in words (held still; moved toward your values with the reminder; moved the other way; moved toward them with and without the reminder; changed, but the reminder made no difference), a sentence saying what that means, then the six facts as six lines with first and second answer, then the experiment in one picture and four short paragraphs, then where the player's evening and the experiment differ.

## 7. The design

- **One stream of 24 cards.** Six debates; each has the paper's statement of fact (asked twice), the paper's moral statement and one moral statement of ours.
- **Three facts come back with the reminder**: after both moral statements of that debate, with the player's own two answers shown above the fact. **Three come back plain**: before either moral statement of that debate, with nothing shown. Which three is drawn at random. This is the paper's between-subject contrast (moral first against fact first) turned into a within-player contrast.
- **Every return is flagged** as a return ("This one again"), but since the revision in section 16 the card no longer shows the earlier answer.
- **The reminder shows and does not challenge.** It lists the player's moral answers in the same words whether or not they fit the earlier answer about the fact. The game never says that two answers clash. A sharper wording ("do you really believe…?") was considered and rejected: it would make any change the game's doing.
- **Which way a moral answer points** is coded per statement (`w` in the config). A debate points to "likely", to "unlikely", or nowhere (both answers in the middle, or pulling against each other).
- **No left and right during play.** The paper needs politics as a stand-in for values because the group asked the facts first could not be asked what is right without changing the experiment. The game asks the player directly. Left and right appear once, in the picture of the experiment.
- **Slowness.** One card on screen; nothing else. A short pause before the buttons take a tap, a fade between cards, no clock, no score during play.
- **The jar and the stranger** are read on the end screen, not played.

Two other concepts from the discussion, not built: a talk-show host who decides for each topic whether to ask "is it right?" first and watches a left and a right stand drift apart (the first build, slowed down; the player only watches others); and the split version without any question asked twice (truer to the between-subject design, but its verdict needs an alignment measure that is hard to say in a sentence).

## 8. Playing it in numbers

`node numbers.js` (`numbers-result.txt`): eight kinds of guest, 4,000 evenings each, and the headline each gets.

| way of playing | still | pulled | both | against | restless |
|---|---|---|---|---|---|
| holds every answer | 1.00 | 0 | 0 | 0 | 0 |
| the paper's pull, strong (half the reminded facts) | 0.21 | 0.79 | 0 | 0 | 0 |
| the paper's pull, weak (one reminded fact in six) | 0.66 | 0.34 | 0 | 0 | 0 |
| forgetful: changes one return in four, either way | 0.26 | 0.16 | 0.05 | 0.17 | 0.36 |
| pull and forgetfulness together | 0.14 | 0.53 | 0.09 | 0.06 | 0.18 |
| second thoughts toward own side on any return | 0.10 | 0.33 | 0.36 | 0 | 0.21 |
| contrary: moves away with the reminder | 0.22 | 0 | 0 | 0.78 | 0 |
| no moral views, changes one return in four | 0.26 | 0 | 0 | 0 | 0.74 |

What the table says: the headlines separate the kinds of guest, but not cleanly. A merely forgetful guest is told "pulled" one evening in six, and a guest with a weak pull is told "held still" two evenings in three. Three reminded facts cannot do better. This is why every verdict ends on the same paragraph: one evening can show what the pull looks like and can neither prove nor disprove it. The table changed one rule: "against" now requires more moves away with the reminder than without it, as "pulled" already did for moves toward.

## 9. The look

Kept from the first build: a TV studio at night (Limelight marquee, Bungee, Rubik; studio black, bulb amber, periwinkle, hot pink, chalk). New use of the palette: amber is "what is true", pink is "what is right", on the card's heading and border, on the reminder, and on the arrows of the end screen. Periwinkle appears only for the left in the picture of the experiment. The play screen is one card and five buttons; the row of bulbs at the top is the evening's progress.

## 10. What is cut

The whole apparatus of the first build: rooms, seats, boards, ghosts, the wobble, the lenses, giving. The ConvinceSelf and ConvinceOther treatments as play. Donations.

## 11. Divergences

- **Within one person, not between people.** The paper compared groups; nobody answered twice.
- **A reminder, not an order.** In the paper the moral statements simply came first; nobody was shown their own answers.
- **Values read from the player's own answers**, not from politics.
- **Six invented moral statements** and the coding of which answer each fits (`w`).
- **A mixed stream.** Moral statements from other debates can precede a fact's first asking; in the paper all moral statements were either before all facts or after them. So the "plain" returns are plain only with respect to their own debate.
- **A threshold** (half a step) below which two moral answers are said to point neither way.

## 12. Mechanism kind and claim boundaries

**An illustration (toy).** The game simulates nobody. It demonstrates what the paper's effect would look like inside one person if it showed there. It assumes that a reminder of one's own moral answers stands in for being asked them first, and that asking one person twice shows the same pull as comparing two groups. The paper establishes its estimates and not what happens inside one head. Nothing a player does is evidence for or against the paper, and the end screen and the About screen say so.

**The discovery comes from the paper, not from the rules.** The only finding the game states as the paper's is in the last sections of the end screen, in the paper's numbers. What the player's own lines show is called "your evening" throughout.

## 13. Checks

`node calibration.js`, 29 checks at the time (38 since the revision in section 15), all pass (`calibration-result.txt`): the paper's numbers as the end screen says them (gap 0.269, growth 0.199, "about three quarters" = 0.74, each camp "about a tenth", the average moving by 0.03); the stream over 3,000 seeds (24 cards, first card a fact, three and three, the order within a debate, at least five cards before a return, never three in a row from one debate, each debate reminded half the time, seeds replay); the direction coding; the five headlines; the reminder showing only answers already given.

## 14. Build log

1. Mechanism and checks first; numbers table; one rule changed (section 8).
2. Screens built on the first build's stylesheet. Played in a headless browser at 380 × 700 over several seeds and three ways of playing: no errors, no horizontal scroll, every card fits one screen without scrolling (the tallest, a reminded return of a long fact, at exactly 700), help opened and returned from mid-evening, About, Play again.
3. Fixed from the screenshots: overlapping labels in the picture of the experiment; a reminded card eleven pixels too tall; the wording of two "what this means" lines that claimed more than their rule; the worked example's "somebody who thinks so" after a disagreement.
4. Not done: a cold read by a fresh agent, and play by people.

## 15. Revision, 4 December 2026: the order of the cards is curated

After playing, the author found the sequence "not curated enough": many moral questions towards the end. Measured over 20,000 evenings of the free random weave: about four of the last six cards were moral statements, 59% of evenings ended on one, 42% had five or more moral statements in a row, and on average 1.2 moral statements came after the last return, where nothing could follow from them. The first four cards were almost always facts. The reminded returns waited 14 cards on average and the plain ones 7.5, which biases the comparison the verdict makes (a longer wait alone makes a change more likely).

The cause is the design, not bad luck: the plain debates' moral statements can only come after their returns. The design is kept. The free weave is replaced by a list.

- **`CONFIG.PACE`** in `mechanism.js` holds the rules: never three questions of one kind in a row; never three cards in a row from one debate; 5 to 12 other cards between a fact and its return; the average waits of reminded and plain returns at most 1.5 cards apart; a reminder at least two cards after the answers it shows; at most four moral statements among the last eight cards; first card a fact; last card a return with the reminder.
- **`ORDERS`** is every order that keeps them: 60, found by exhaustive search (`orders.js`; `node orders.js --check` confirms the list is complete). An evening draws one order and draws which debate plays which place in it, and which of a debate's two moral statements comes first.
- **Tried and not possible:** with a wait of at least six cards, or with average waits at most one card apart, no order exists once three in a row from one debate are ruled out. Six reminded debates and no plain ones allow no order under these rules either.
- **After the change** (20,000 evenings): never more than two moral statements in a row; every evening ends on a reminded return; waits 10.7 (reminded) against 9.3 (plain); about 3.6 of the last six cards are still moral statements, which the design does not allow to go lower.
- **A cost:** the rhythm of kinds is now much the same every evening (the 60 orders are close relatives). What changes from evening to evening is which debate comes where and which three get the reminder.
- The ways-of-playing table (section 8) is unchanged within a point or two (`numbers-result.txt`). `calibration.js` now runs 38 checks. No wording on the play screen, the end screen or How to play changed; About's paragraph on the order is rewritten.

## 16. Revision, 4 December 2026: the return no longer shows the earlier answer

The author, after playing: "maybe it's too easy to give the same answer again if I am reminded of my earlier answer. I think that must go." The return card used to say "Earlier you said: LIKELY", mark that answer on its button and ask "Same answer, or a different one?". All three are gone. The card is still headed "This one again" and still says that the host asked this before; it then asks "How likely is it that this is true? Tap what you think now." The start screen and How to play say that the host does not tell you what you said the first time. The reminder of the player's moral answers on three returns is unchanged.

Consequence: more second answers will differ from the first out of plain forgetting, in both groups alike. The verdict's comparison (with the reminder against plain) and its last paragraph on luck already allow for that. The "held still" line no longer says "Most people do", which was never measured. The screenshots are retaken.
