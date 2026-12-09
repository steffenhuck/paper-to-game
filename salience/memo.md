# The Evil Host — design memo (third build, 4 December 2026)

Two papers:

- **[B]** Kai Barron, Anna Becker and Steffen Huck (2025). *Motivated political reasoning: On the emergence of belief-value constellations.* European Economic Review 172: 104929.
- **[Y]** David Jack Young, James Ackland, Andreas Kapounek, Jens Koed Madsen, Lara Jane Greening and Lee de-Wit (2026). *A new measure of issue polarization using k-means clustering: US trends 1988–2024 and predictors of polarization across the world.* Royal Society Open Science 13: 251428.

SH. Mine, substance title. This build was designed in a chat thread with the author and built there. The two earlier builds are in `previous/` (the first: the player as experimenter watching boards of answers) and `previous/second/` (the player as guest answering 24 cards, each fact twice).

## 1. Why a third build

The author, after playing the second build: "somehow this version also doesn't convince me. Maybe this is a paper that is particularly difficult to be turned into a game." The reasons, as discussed: nobody in [B] decides anything; the effect is a tenth of a scale point and invisible in one person; and it works only unnoticed. Both earlier builds were demonstrations with a verdict attached. The way out was to play past the paper: a seat with a goal that uses the finding.

## 2. The game in one paragraph

The player hosts a late show and wants the two stands of the audience, left and right, to disagree as much as possible. For each of two shows the host is dealt twelve cards, chooses six and puts them in order. The show then runs card by card; each card shows the two stands and says how many points it made and why. No card of the first hand is in the second, so the first show teaches the rules and the second tests them. The author's words: "the evil talk master … you want to polarise the audience as much as you can … choose and their order, see what happens."

Aim, as the player reads it: *Split the room as far as you can. Two shows, six questions each.*

## 3. What each paper hands over

- **[B], an estimate:** asking what is right before what is true widens the left–right gap in factual beliefs (Table 3: +0.199 on a gap of 0.269), while the average does not move; a $3 donation on the same screen and a watching stranger add nothing; more divided debates do not react more (Hypothesis 2b, slope 0.034, p = 0.759).
- **[Y], an estimate:** how far apart two bottom-up opinion groups are on each of 14 survey items (Figure 6, Welch's d from 0.22 to 1.72): cultural items most, economic items least.

## 4. The rules (all in `mechanism.js`)

- **Issue points, standing for [Y].** Every card with a subject scores for how divided people are on it: 3 (deeply), 1 (somewhat), 0 (hardly). A question of fact and a moral question alike. The levels are not printed on the cards: judging them is the second skill.
- **Order points, standing for [B].** A question of fact scores 6 more if a moral question of its own subject was the card just before it, 3 more if one came earlier in the show, nothing otherwise. The same for every subject, in line with [B]'s null on Hypothesis 2b.
- **Nothing else scores:** the charity jar and the stranger ([B]'s two further treatments), small talk, a moral question after its fact, a second moral question on a subject (it scores its issue points, but the fact gets no more for the order).
- **The network** watches only the average of the room, which never moves: [B]'s unconditional null, said from the villain's side after every show and drawn as the amber mark in every picture of the stands.
- **The verdict** reads the second show against the best show its hand allowed, on two skills (issues, order), each "found" at three quarters: four headlines in words.

## 5. The deck and the deal

36 cards: twelve subjects with a fact and a moral question each (24), a second moral question for each of [B]'s six subjects (6), the jar and the stranger (2), small talk (4). Four subjects are deeply divided, four somewhat, four hardly. Each hand gets two subjects of each level; five of the six are dealt complete (fact and one moral question), so three pairs always fit and there is a choice of which. The eleventh card is the jar in one hand and the stranger in the other. The twelfth is a single card of the sixth subject, a second moral question, or small talk.

## 6. Decisions taken with the author, in order

1. Ordering twelve fixed cards is solved in one idea, so: fewer slots than cards ("two rounds; in each round you see 12 cards and you choose 6").
2. Hands drawn from a larger set, "say 36 cards … no repetition", some cards made up.
3. No figures from the papers during play; "polarisation lives in single digits" at first, later given up when the points grew.
4. A second dimension: "how divided are they anyway", rewarded. This brought in [Y].
5. All six of [B]'s subjects stay. The three that [Y] does not cover (migration, animals, women and men) are calibrated from [B] Figure 3(b), the spread of the moral answers, against the three subjects both papers share.
6. Scoring: the author's "for every hot card 3 points, for every medium 1", and "a bigger bonus if the moral card is immediately before the fact card and a smaller bonus if it has been played before but not immediately … we can take some liberties".
7. The builder first proposed heat as a multiplier of the order bonus; the author insisted that it be a dimension of its own. Kept separate, each paper gives one score, and the heat no longer strengthens the pull, which [B]'s Hypothesis 2b does not support.

## 7. One change made while building, against what was agreed

The builder had told the author that issue points would count once per subject. Playing it in numbers showed two faults: six single cards from six subjects out-scored the issue points of any three pairs (breadth, not judgement, was rewarded), and the issue choice was worth only about a quarter of a show. The build therefore uses the author's original rule, points for every card of a subject. With it, knowing the order is worth 18 a show and knowing the issues about 13. The author is told.

## 8. Playing it in numbers

`node numbers.js` (`numbers-result.txt`), 3,000 evenings each; the best two shows average 61.4 points.

| way of hosting | points | headline |
|---|---|---|
| any six cards in any order | 19.4 | harmless 81% |
| six facts asked cold, hottest first | 16.2 | harmless 76% |
| the three hottest subjects, each fact before its moral question | 25.4 | issues 100% |
| the stunt first, then facts | 13.3 | harmless 98% |
| three moral questions, then their three facts | 34.0 | issues 37%, harmless 63% |
| three pairs back to back, subjects at random | 52.0 | master 37%, order 63% |
| three pairs back to back on the mildest subjects | 41.4 | order 100% |
| any six cards, then three random pairs back to back | 35.8 | master 37%, order 63% |
| the best show both times | 61.4 | master 100% |

What the table says: each skill alone gets a host to about 40% (issues) or 65–85% (order) of the best; only both together reach it. The order is the larger half, as [B] is the paper the game started from. A way of playing that goes wrong for a reason a paper names: facts asked cold (no moral question first), and the jar and the stranger ([B]); spending the questions on the economy ([Y]).

## 9. The look

The second build's studio at night is kept (Limelight marquee, Bungee, Rubik; amber for "what is true", pink for "what is right", periwinkle for stunts and small talk). On air: one card, a meter with its two sources, and a line with the left stand (periwinkle) and the right stand (pink) that start close or far by the subject's level and move apart when order points are scored; the amber mark for everybody's average stays in the middle.

## 10. Divergences and inventions

- **All points** (3 / 1 / 0; 6 / 3).
- **"Just before" against "earlier".** [B] asked all moral questions before all facts and never varied the distance.
- **A moral question works only on its own subject.** [B] cannot say.
- **The three levels** and their cuts (1.0 and 0.3 on [Y]'s Welch's d). [Y]'s numbers are a world average; [Y] says that in the US economic issues divide more.
- **The levels of migration, animals, women and men:** our reading of [B] Fig. 3(b), values read off the axis (1.27, 0.98, 1.05 against 1.13–1.40 for the three shared subjects). Rough: same-sex marriage is the least spread of the three shared subjects in [B] and the middle one in [Y].
- **Six subjects from [Y]'s item list** with the survey item turned into a statement and **an invented statement of fact** each. None is asserted to be true.
- **Six second moral statements** for [B]'s subjects (from the second build).
- **The stands picture** shows distance, never which side believes what.
- **Heat as a source of points at all.** [Y] measures division on attitudes, not on beliefs about facts.

## 11. Mechanism kind and claim boundaries

**Extended.** The papers establish their estimates. The game adds a distance rule, an own-subject rule, points and invented cards, so that the best way of playing is not a row of either paper's tables. Nothing a player does is evidence for or against either paper. What the papers found is stated in their own numbers on the end screen, under "Where the order points come from" and "Where the issue points come from", and what is ours under "What the game made up" and in About.

## 12. Checks

- `node calibration.js`: 45 checks, all pass (`calibration-result.txt`): [B]'s numbers; [Y]'s Figure 6 and the levels that follow from the cuts; our reading for the three uncovered subjects; the deck; the deal over 4,000 seeds (twelve different cards, no overlap, five complete subjects, at most two per level, jar and stranger split, the twelfth card, best show always three back-to-back pairs worth 28 or 32); the points; the best show never beaten by 12,000 random shows; refusals; the four headlines.
- `session-test.js`: three whole evenings in a headless browser at 380 × 700 (seeds 4242, 77, 5; a learner, the best show, the first six cards): no errors, no horizontal scroll, every on-air card fits the screen at exactly 700, the plan controls (▲ ▼ ✕), help from mid-plan, About, Play again.
- Read from screenshots: start, plan, on air, after a show, end.
- **Not done:** a cold read by a fresh agent, and play by people. The wording was checked by the builder only.

## 13. Revision, 4 December 2026 (evening): one score per card, a bonus, and stands that swing

The author, after playing: the on-air screen said "The order" already on the first card, "which doesn't make sense and made me imagine the other card had been there already". And the picture of the two stands was "completely static … maybe it should swing a little and then lock in".

- **One score per card.** Every card with a subject now shows one line, "This subject", with its points. The line "The order" is gone from the screen.
- **A bonus.** Only a question of fact that follows a moral question of its own subject shows a second, separate box, "Bonus", with +6 or +3 and the reason. On screen and in the tables the two sources are now called "the subjects you chose" and "bonuses"; the mechanism's names (`issue`, `order`) are unchanged.
- **Why a card made no bonus** is no longer said on air. It is said in the list after the show ("No bonus: no question about what is right on this subject came before it."), where the six cards can be compared.
- **The stands swing and lock in.** On every card with a subject the two stands start together at the average, swing out past their place, settle, and get a white ring when they lock. Only then does the score appear. For a bonus they swing a second time, further apart, and lock again; then the bonus appears.
- No rule and no number changed. All checks pass; one evening replayed in a headless browser, and the movement of the stands measured frame by frame.

## 14. Renamed, 4 December 2026 (evening)

From *The Question Before* to *The Evil Host*. The old title named the trick the first show is there to find out. The author first proposed *The Evil Host*; "show master" is the German word, so the English "host" was taken. The file name and the address stay `the-question-before.html`, so that existing links keep working.
