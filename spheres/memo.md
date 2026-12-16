# The Clockwork Couple — design memo

Built 1 December 2026 with the paper-to-game skill. One run, no edits in between.

## 0. Given

A gift (footer: *Built from the paper.*, no signature). Substance title, no author named. No ideas given: every choice below is the engine's.

## 1. Paper

Jonas Jessen, Sebastian Schweighofer-Kodritsch, Felix Weinhardt and Jan Berkes, "Separate Housework Spheres", working paper, version of 1 December 2026 (63 pages with appendix). No DOI. An earlier version is IZA Discussion Paper No. 17134 (July 2024): https://docs.iza.org/dp17134.pdf. Available to the build: the PDF only, read in full (text, tables, figures, Appendices A and B). No code or data. Every number taken from a figure is read off by eye and tagged so in `mechanism.js`.

## 2. What the paper hands over

**An estimate, primary.** Household time-use diaries: the GDR 1985/90, West Germany 1991/92, reunified Germany to 2012/13, 17 further countries (27 surveys in all), and the SOEP panel around first births. Women in dual-earner homes do about three hours less housework a weekday than women in male-breadwinner homes; men do nearly the same in both (Fig. 2); the male response is about 8% of the female change (Fig. 3); women do the routine chores, men the non-routine (Table 2, Fig. 5); the first child adds about 1.5 hours a day of routine housework to mothers and nothing to fathers (Fig. 6).

**A model, secondary, and it is what the game runs.** Fernández, Fogli and Olivetti's household with a second household good (Sec. 4, Appendix A): each good is made from either partner's time as perfect substitutes; differences in productivity (comparative advantage) or in disutility (gender roles) make each partner do one good alone; his housework is then β₂/(w_m+ρ) whatever she does (eq. 2, Prop. 1). With one good he must respond unless he does nothing (Lemma 2).

## 3. The discovery, and its kind

**A counterintuitive result, explained by a mechanism made intelligible.** The natural belief: when she takes a full-time job, he picks up some of what she drops; give her his pay and they share. The record: she drops three hours, he adds about twenty minutes, in East and West alike. The mechanism: housework is two kinds of work, each closed to the other partner, hers the big daily one. His hours answer only to his own chores.

## 4. The core narrative

In a home there is cooking, cleaning and shopping, which must be done every day, and fixing things, which can wait. When a woman earns little, she does most of the housework and the man does a bit. Then she gets a job as good as his. You would think he now does a lot more at home. He does not: she does less, and he does about what he did before. Why? Because he never did her chores at all. He does his own, the fixing, and that has not changed. Then a baby comes, and a baby makes more cooking and cleaning, not more fixing, so all of it lands on her.

## 5. Who lives in the paper

- **The husband** (agent): chooses hours of his chore, hers, and paid work. Could be asked to anticipate her. But his best reply under the paper's payoff is to stay out of the kitchen, and a game that scores the player on that teaches a welfare claim the paper declines to make (fn. 10, conclusion).
- **The wife** (agent): the same choices; her day is the one that moves.
- **The GDR's planner** (controller): sets the full-employment mandate K and watches household types change.
- **The theorist** (controller): sets who is better at, or minds, which household good, and asks whether the household that results keeps the diaries. This is the paper's own act in Sec. 4.3: one sphere fails, norms at a corner fail, two spheres pass.
- **The statistician with the diaries** (experimenter): splits households by type and by country and finds that country stops mattering.
- **The teenager, the baby** (subjects): the chores already split at 12–19; the baby adds to one sphere only.
- **The chores themselves**: the dinner that cannot wait, the shelf that can.

## 6. Precedent

| Game | Position | Format | Feedback device | Shape of play | Verdict | Chassis |
|---|---|---|---|---|---|---|
| Double the Square with Plato | experimenter (Socrates with his questions) | strategic | the counting floor and the plinth | one lesson on a purse of questions, opened by a private guess, closed by a watched test | a statue's fate on a four-rung ladder | Worldly: a Greek tessellated floor; black, marble, ochre, cinnabar; Cinzel and Gentium; tablet buttons; dark |
| Gödel's Endgame | agent (writes the lines, then the rules) | discovery, then every fix fails | the chalk hand and the refusal | two acts on one board | words, no score | Drawn: chalk on slate green; Kalam; dark |
| Find a Job with Granovetter | agent (ego) | strategic | the spread drawn on a network | weeks of evenings, one allocation each | a score share against ghosts and the Boston table | Clean: a Swiss grid in winter; white, ink, one blue; Archivo; hairline rectangles; light |

This game: **controller** (the theorist at the bench); **challenge**; device of our own, **the tin ribbon under the printed bar** (the couple's day unrolls chore by chore beneath the real diary's hatched bar); shape, **a record that grows a page at a time and one couple that must go on keeping every page, on a shared purse of keys**; verdict, **the floor plan of the house you built, with its wall, and the same house built the other way**; chassis, **Retro: a lithographed tin toy**, cream, navy, teal, tangerine, brass, Paytone One and Grandstander, riveted plates, light after a dark game. None of the six is shared with any of the three. Granovetter is also light, but white Swiss hairline against cream tin with rivets and flat litho colour.

## 7. The aim and the verdict

**The aim**, on its own line on the start screen, at the top of the bench and first in How to play: *Build a couple whose days match the real diaries, page after page, before your keys run out.*

**The verdict**, in words: a headline that says what the player's couple does ("Your couple keeps all three pages", or what it does that real couples do not: she does everything; he steps in when her pay rises; the baby gives him chores too). Then the house the player built, as a plan: which chores sit in her room, which in his, which on the doorstep, and what the wall is made of (practice, custom). Then what the paper found, in three lines with its numbers rounded. Then the same house built the other way (practice swapped for custom) keeping the same pages, with the paper's sentence that the diaries cannot tell which. Then the player's couple under the GDR's work law. Then what the paper does not say: whether this is fair or good. No score, no tally.

## 8. Three concepts

**A. The clockwork couple (controller, challenge).** Controls: for each of four chores, a five-stop switch leaning to HER or HIM, on two layers (PRACTICE: who gets a load done faster; CUSTOM: who would rather not); from page 3 a third layer (BABY: which chores a child adds to); a key. Before pressing: what would have to be true of two people for these hours to come out, and will the page I already keep survive the change. After: the couple's day unrolls under the real one, chore by chore, with the sum that decided each chore. Moment: page 2, her pay raised to his; the couple with an open kitchen shares it and he jumps to three hours; real men stay put; the player closes the kitchen and his ribbon stops moving. Fun: agency, discovery, some mastery. Second playthrough: build it from custom instead of practice; try to keep the pages with a weaker wall.

**B. Two thumbs (agent; reckless).** Real time, no words. Left thumb is her, right thumb is him; chores fall down the screen, daily ones with a fuse, repairs without; each thumb gets faster at what it does (learning by doing). Trying to keep the home running, the player's own hands specialise; then a job for her narrows the left lane's time, and the right thumb, slow in the kitchen, does not come over; then the baby floods the left lane. Before pressing: nothing but triage. Moment: noticing your right thumb has never touched a pot. Fun: mastery, discovery. Risk: the learning dynamic is ours, not the paper's (it names acquired skills as one possible source and models none), and the player would leave believing the split is about speed.

**C. The diary office (experimenter, discovery).** Sixty real-looking diary cards from East and West drop on a desk. The player chooses how to sort them (by country, by whether she works full-time, by children) and reads the piles. Before pressing: which split will make the piles differ. Moment: sorting by country shows a big gap; sorting by job first makes the countries identical. Fun: discovery, anticipation. Second playthrough: none to speak of.

## 9. The first five minutes

**A (the pick).** 0:00 Title, a tin house, two wind-up figures. Three lines of what my hands will do, the aim. 0:15 A real diary page: he earns most; her bar is long, his short; the same in two countries; four chores with who does them. 0:35 The clockwork couple, nothing between them but pay. I turn the key (free). Chore by chore the screen says who gets a load done cheaper: her, her, her, her. She does nine hours, he none. Not the page. 1:00 Four switches. The real page says he fixes. I lean FIX one stop to him and turn the key: she still does it; the sum shows why (her load costs 6 coins, his 8). I frown, lean it all the way: 4 against 6. He fixes, an hour and a half. Page kept. 1:50 A new real page: both work full-time; she does three hours less; he, twenty minutes more. My couple gets her pay raised to his. I think they will be fine and turn the key. They split the cooking, the cleaning and the shopping down the middle; he does three hours. Real men: an hour forty. 2:40 I see it: with equal pay nothing says the kitchen is hers. I lean COOK, CLEAN, SHOP to her, one stop. Key. Page 1 still kept, page 2 kept, and his ribbon is the same length on both. I grin: he did not move because he was never in there. 3:30 Page 3: a baby; her daily chores up an hour and a half, his unchanged. A BABY layer: which chores does a child add to? I tick all four. Key: he fixes more; real fathers do not. I untick FIX. Kept. 4:10 The house I built, with its wall; the same house built from custom; my couple in East Germany.

**C (runner-up).** 0:00 A desk, a stack of cards. 0:20 I press "by country": two piles, the Western women's bars longer. 0:50 I press "by her job": two piles, very different. 1:20 I press both: four piles; the countries match. I nod. 1:40 I look for something else to do. There is nothing I can get wrong, and men's bars have been short in every pile since the first second. A demonstration.

**What the player must already understand for A's first action:** nothing; the first key is free and the screen says what it did. For the first real decision (FIX): that a switch changes how fast one of them gets a load done, which the row shows as it is moved. For the middle one (the kitchen): the cheaper-load rule, produced by the first two wind-ups. For the last (the baby): that hours follow how much the home cares, produced by every sum so far.

**Thinking before pressing.** First: who really does this chore, and how strong a difference does it take when her hour is the cheap one. Middle: her hour is no longer cheap; what keeps him out now; will page 1 hold. Last: what does a baby make more of. Three different thoughts.

## 10. The pick, and why

**A.** The player's controls are the paper's own parameters (c_ik and ρ_ik by household good, γ₁ for the child), the thing they are judged against is the paper's own record, and the wrong branches are the ones the paper names: one sphere (Lemma 2, he responds), a difference too small (Lemma 1, condition 4: she takes over his domain), all of home production scaling with a child (fn. 18: β rather than γ₁). "I set who has had more practice at what, wound them up, and they kept the diary." The author test: the authors know the answer and still have to find how little wall is enough, see Lemma 2 play out in a tin kitchen, and can build it from norms alone and watch the pages fail to tell the difference, which is their own caveat. Originality: no game in the table has the player build the explanation and hold it against the data page by page.

Runner-up: C. Switch if strangers cannot read the cheaper-load sum; the fix would be C's hands on the record first (sort two piles before the bench).

What the reckless concept would have given: wordless real time and specialisation felt in the hands. Given up because the learning rule would be ours and would settle, by design, a question the paper leaves open.

## 11. The shape

**A record that grows a page at a time; one couple that has to keep every page so far.** The paper asked for it: its argument is a sequence of facts each of which kills a simpler explanation (Stylized Facts 1–2, then Sec. 4.3, then Sec. 7).

- Start. Record page 1 (he earns most; East and West; the chores). The free first key on the blank couple.
- Page 1 at the bench: something must make a chore his.
- Record page 2 (both full-time; East by law, West by choice). Page 2 at the bench: the kitchen must be closed to him.
- Record page 3 (the first child). Page 3 at the bench: what a baby adds to.
- Verdict.

Three things to find out, three pages. Eight keys in all (section 18): three is the least, a careful stranger uses five or six. No retry past the last key. No score.

## 12. Controls, mechanism, feedback, moment

**Controls.** Four chore rows (COOK, CLEAN, SHOP, FIX), each a five-stop switch from HER to HIM. Three layers, chosen by tab: PRACTICE (a load takes the practised one 2 hours or 1 instead of 3), CUSTOM (the other one's hour at it costs 1 or 4 coins more), BABY from page 3 (the home cares half as much again about a ticked chore). Moving a switch shows, in the row, what it changes (hours a load, coins an hour) and nothing about the page. One key button. Switches stay where the player left them: it is one couple being built, not a new round.

**Mechanism.** `mechanism.js`, ported (section 16). Rule 1: a chore goes to whoever gets a load done cheaper, hours a load × what their hour costs (pay + custom); same cost, they split it. Rule 2: the doer keeps at it for (how much the home cares) ÷ (what their hour costs) hours. A page is kept when her hours and his are each within 20 minutes of the real page and each chore is done mostly by whoever does it in real homes.

**Feedback: the tin ribbon under the printed bar.** Real hours are navy hatching on paper; the couple's are painted tin, teal for her, tangerine for him, growing one chore at a time while a line says which chore, whose, and why. Then the game's statement, then each chore's sum.

**The moment.** Page 2: "With equal pay nothing decides who cooks, cleans or shops: they split them. He went from 1 h 30 to 3 h 00. Real men: 1 h 20 to 1 h 40."

## 13. The look

**Register: Retro, a lithographed tin toy** (a wind-up couple and their tin house, as printed on mid-century tinplate). Where it came from: the paper's own object is a model couple, a mechanism wound up and left to run, and a wind-up toy is that; the house is where the data were written. **Palette:** cream tin `#F5EBD3`; navy ink `#1C2A4A`; teal `#1E8C8C` (hers); tangerine `#F0672B` (his); brass `#D9A521` (keys and the one button that spends them). **Type:** Paytone One for titles and stamps, Grandstander 500/700 for sentences; both embedded. **Buttons:** tin plates with a rivet at each end and a pressed inner line; the key button is brass with a butterfly key. **The one visual rule: real is ink on paper, clockwork is painted tin.** Anything measured in real homes is navy hatching on white; anything the player's couple did is flat colour. **The play screen at 380 px:** page and keys; the one thing to do; one row per page revealed, each with her and his pair of bars (printed above, tin below) and a stamp; tabs; four chore rows with five stops each; the key. All inside 700 px. The bars answer "does my couple's day look like theirs?"; the row readout answers "what did I just change?".

## 14. What is cut

The marriage market and α-men (FFO's matching block); female-breadwinner homes (5% of the sample, dropped by the paper too); leisure (the paper leaves it out of the model); weekends; the 17 other countries and reunified Germany over time (named on the verdict, not played); teenagers and parents' time with sons and daughters (one line on the verdict); gardening as its own chore, which the paper finds roughly shared (folded into FIX, said in About); the education gradient (Table A.4); childcare itself, which the paper also keeps out of housework.

## 15. Divergences

- **Four chores for two goods.** The paper has two household goods. The game splits the routine good into cook, clean and shop so that the player, not the builder, decides which chores go together. Each chore is a Cobb–Douglas good of its own with the paper's technology; with the three daily chores set alike this is the paper's model exactly.
- **An interior male-breadwinner wife.** In the paper's Proposition 1 the low-wage wife spends all her time on housework (h = 1). Here she has a 10-hour day and does 6 hours of housework and 4 of paid work at half his pay: Lemma 1's interior case, eq. (6). Her share of the couple's paid hours is 32%, inside the paper's own male-breadwinner band (0–35%). Reason: a day in which the numbers on screen are the diary's numbers.
- **Page 2 is equal pay, not the law.** The paper's motivating comparison is the GDR's mandate. The bench raises her pay instead, because the paper's sharpest claim is that equal potential wages do not close the gap (Sec. 4.2), and because under the mandate with K = l_f^B an open kitchen sits on a knife edge. The law is run on the player's couple at the verdict.
- **Ties.** With equal cost the model does not say who does a chore. The game splits the loads evenly, counts a split chore as nobody's, and says on screen that nothing decides it.
- **The baby page** is the both-full-time page plus the SOEP change (Fig. 6C), not SOEP levels, which come from a different survey question and younger couples.
- **Units.** Coins, loads, a 10-hour day, the sizes of "a bit" and "much": ours, in CONFIG with reasons. Real hours are shown rounded to five minutes.
- **Words.** "Practice" for productivity and "custom" for disutility. The paper says acquired skills, comparative advantage, preferences or gender roles and does not choose; "practice" was picked over "talent" so the switch does not assert an innate difference the paper does not claim.

## 16. Mechanism kind and claim boundaries

**Ported.** `mechanism.js` runs the generalised model of Appendix A.1 (both sources of specialisation at once), with the routine good cut into three chores. **Demonstrates:** how the model behaves: separate spheres make his housework independent of her wage, her hours and a child; one open sphere makes him respond (Lemma 2). **Assumes:** the paper's functional forms (quasi-linear utility, Cobb–Douglas over goods, perfect substitutes within a good) and our parameter values; the even split of a tied chore. **The paper establishes:** the diary facts descriptively (it says the cross-sections identify no causal response) and Proposition 1 as an existence result; not that couples decide this way, nor which source of specialisation is at work.

Traps. *Correlation as cause:* the bench's lever is the model's wage, inside a ported model, and the screen says "your couple"; the real pages are labelled as kinds of home, and About says they are comparisons between homes. *Average as individual:* one model couple stands against averages; About says so.

**Where each discovery comes from.** He does not move once the kitchen is closed: the paper's eq. (2). An open kitchen makes him move: Lemma 2 for the law; for equal pay it rests on our tie rule, since the model is silent on who does a tied chore. The game says this at the moment it happens ("Nothing decides who does them, so the clockwork splits them") and judges a split chore as nobody's, so no split, however lucky, keeps the page. A small lean does not make FIX his: Lemma 1, condition (4). The baby adds to her only when it adds to the daily chores: fn. 18. Practice and custom keep the same pages: A.3.1 and A.3.2. The key budget and the 20 minutes are ours and carry no finding.

## 17. Calibration plan and result

`calibration.js`, 50 checks, all pass (`calibration-result.txt`): the paper's couple against eqs. (5)–(6) and (10)–(12) in three regimes; Proposition 1 (i)–(iii) and the K = l_f^B remark; Lemma 1's conditions (3) and (4) for the practice couple and its custom twin; an independent Kuhn–Tucker check of 1,562,500 solved days (every setting, four regimes; largest violation 3e-15; 20,688 law-days where his day would over-fill are flagged and not shown); Lemma 2 on the blank couple; the Fig. 2 read-offs against Table 2's typeset averages via Table 1's shares, and against the Fig. 3 note (−189, +22); all 390,625 settings enumerated: 4,374 keep pages 1 and 2, every one has fully separate spheres and a husband who does not move by a minute, every one keeps the baby page with the baby on the daily chores and loses it with the baby on all four, and keepers exist by practice alone and by custom alone. Robustness: the pattern survives other sizes for practice and custom, a 15- and 30-minute tolerance, another split of the daily chores, a 12-hour day. At a 10-minute tolerance the stylised 6 h 00 itself misses the real 6 h 12.

## 18. Playing it in numbers

| Way of playing | Outcome (8 keys) |
|---|---|
| Reads the chore picture, practice, two stops at once | all three pages, 4 keys |
| Practice, one stop first, one chore at a time | all three, 6 keys |
| Custom, one stop first, baby on everything first | all three, 5 keys |
| Only ever gives him the fixing (kitchen open) | out of keys on page 2 |
| Fairness first: nothing between them | out of keys on page 1 |
| Mirror: kitchen his, fixing hers | out of keys on page 1 |
| Random fiddler, one switch a key | 1 game in 2,000 |

Least possible: 3 keys. No option is dead: one-stop leans are enough on her side and not on his; the baby tab's fourth tick is the paper's β-versus-γ₁ branch. Both sides of the trade are on screen: the wall that keeps his hours still is the wall that puts the baby's hours on her, and page 3 shows her job shrink.

## 19. Build log

1. Mechanism and calibration first; one failure fixed (the law regime when his day over-fills: flagged, not solved).
2. Loop in a headless browser (`session-test.js`, `session-log.txt`): a full session at 380 × 700 with a stranger's path (one stop on FIX, then two; kitchen open, then closed with a mix of custom and practice; baby on all four, then three), help opened mid-play, two further games that run out of keys. No page errors, no horizontal scroll; the key button sits at 557, 636 and 685 px on pages 1 to 3.
3. Fixes from the screenshots: page 3's bench ran to 739 px (bars and rows tightened, legend dropped on page 3); the miss sentence repeated itself per chore (grouped); a one-stop lean on FIX got the generic line (now names the two load costs); the dolls on the first bench screen were squeezed.
4. Self-review from screenshots: aim readable from the start screen alone; discovery readable from the top of the end screen; each bench screen says what to do and, after a key, what happened. Builder's review only.

## 20. Revision 2: Jonas Jessen's feedback

Jonas Jessen (first author) played the first version and sent five suggestions. All five are in.

1. **Wording.** The text moved between toy talk and economics. His "How to play" is now the help screen, nearly word for word, and its vocabulary runs through every other screen: *simulated* hours, *hours per load*, *hourly cost*, *household priority*, *tradition* and *social norms* for the custom tab, *extra effort penalty*, and a page is *solved*, not kept. The setting formerly called practice is *experience*, in the code as well.
2. **Household type.** The paper sorts couples by paid work, not earnings. Page 1 is now "homes where he does most of the paid work" (bench title: HE HAS THE MAIN JOB). The mechanism is unchanged: her lower hourly pay is the model's reason the clockwork couple divides paid work that way, and each solved page now prints the couple's simulated paid hours (page 1: her 4 h 00, him 8 h 30) so the player can see that it does.
3. **One sample per page.** Page 1 showed male-breadwinner totals above a chore chart for all couples; the two did not add up. The chart is now for the same homes and sums to the bars (her 6 h 15, him 1 h 20). The paper does not print chore by household type, so the eight numbers are constructed (`realChoresA` in `CONFIG`): totals from Figure 2, routine against non-routine from Figure A.4 read by eye, proportions within routine from Table 2. Three calibration checks hold the construction to its sources (53 checks in all). **What came out of it:** in male-breadwinner homes she does about as much non-routine work as he does (50 against 45 minutes), so FIX is level on that page. The "done mostly by" test therefore says in words that it refers to all couples in the diaries (Table 2), where fixing is his; the screen and About say the chart is an estimate.
4. **GDR.** "East Germany" is now "GDR" on every screen, glossed once as "socialist East Germany" for readers outside Germany. The closing counterfactual is "Your couple in the GDR".
5. **Drawings.** Each real page opens with a tin-toy scene built from the game's own figures and chore icons. Page 1: he at the factory, she at home with pot, broom and basket. Page 2: by day both at the factory; in the evening she cooks while he sits in an armchair by the television (the paper finds men have more leisure in 26 of 27 surveys). Page 3: a cot, an arrow from the baby to her pot and broom, each marked with a plus; he in the armchair as before.

Checked again: `node calibration.js` 53 of 53; `session-test.js` at 380 × 700, no page errors, no horizontal scroll, key button at 557, 636 and 685 px. Screenshots that had "kept" in their names now say "solved"; the three record pages also have full-length screenshots. Builder's review only.
