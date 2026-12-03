# The Louder the Band — design memo

## 0. Given

Mine (Steffen's signature, counter script). Substance title: it names a thing from the game (the band, and how loud it plays) and no author. No ideas given; every choice is the build's. Nothing in the Given overrides precedent.

## 1. Paper

Sebastian Schweighofer-Kodritsch, Steffen Huck & Macartan Humphreys (2025), "Political salience, endogenous bandwagoning, and regime resilience", *Games and Economic Behavior* 154: 79–96. DOI [10.1016/j.geb.2025.08.011](https://doi.org/10.1016/j.geb.2025.08.011), open access (CC BY), readable at that link. Replication code for the figures at [osf.io/jzstg](https://osf.io/jzstg/) (not fetched for this build). Available: the PDF, all 18 pages, text, four figures, the appendices. The paper says no data were used. Every number in the game comes from the typeset text (Section 2.5, the linear-uniform illustration, and the sanction values on the panels of Fig. 2); none is read off a curve.

## 2. What the paper hands over

**A model**, primary. A unit mass of citizens, each with an expressive payoff from attacking the regime, ε ∈ [−1, α]; each chooses attack or defend. An attack of size *m* succeeds with probability *p(m)*. Winning attackers punish defenders (ρ_A); winning defenders punish attackers (ρ_D). Salience σ ∈ [0, 1] weighs the expressive payoff against expected sanctions (eq. 1). Each citizen uses a threshold τ(m) (eq. 3); the attack response function is μ(m) = 1 − F(τ(m)) (eq. 5); equilibria are its fixed points, stable where μ crosses the diagonal from above. Resilience of the regime-optimal equilibrium is the distance to its threat point, the adjacent unstable equilibrium (Sec. 2.4).

**Closed forms**, secondary: the linear-uniform case of Sec. 2.5, p(m) = m and ε ~ U[−1, 0.5], with the existence conditions for "none attack" (σ̃ ≤ 2ρ_D) and "all attack" (σ̃ ≤ ρ_A) and the interior equilibrium m* = (0.5σ̃ − ρ_D)/((0.5σ̃ − ρ_D) + (σ̃ − ρ_A)). The game ports exactly this case.

## 3. The discovery, and its kind

**A counterintuitive result**, carried by **a mechanism made intelligible**.

One reading of the dangers to democracy says public apathy is the threat (Putnam's slump in interest); another says rising political passion is (Levitsky and Ziblatt). The paper shows that which way rising salience pushes depends on the regime's safeguards, the punishment of failed insurgents. With weak safeguards (ρ_D small against ρ_A, so that the countervailing-coordination share m₀ lies below the share of intrinsic opponents m₁), a rise in salience from low to middling levels pulls the threat point towards "none attack": ever smaller shocks tip the regime, until no shock is needed at all (Corollary 1; Fig. 2, upper right). With strong safeguards (m₀ > m₁), the same rise pushes the threat point away, and the regime becomes more resilient, until "none attack" is the only equilibrium (Fig. 2, lower left). At high salience either way, a unique interior equilibrium appears: open conflict, citizens split by their own values, the outcome uncertain.

The mechanism is bandwagoning: citizens acting against their own values to avoid being on the losing side. At the threat point, the people on the fence are quiet opponents of the regime when safeguards are weak, and lukewarm supporters when they are strong. Salience pulls everyone back towards their values; which side the fence-sitters are on decides whether that brings the tipping point closer or pushes it away.

## 4. The core narrative

A town has a palace. Some people want it gone, most want it kept, some feel strongly and some hardly at all. When a march sets out for the palace, everybody has to pick a side, and whichever side loses is punished. So lots of people go with whichever side looks like winning, even against their own hearts. Now make people care more, so that following their hearts matters more to them than staying safe. Does that make the palace safer, or easier to topple? It depends on what happens to marchers who fail. Where they get off lightly, the people sitting on the fence were quiet enemies of the palace; caring more brings them out, and a smaller march is enough. Where failed marchers are punished hard, the fence-sitters were half-hearted friends of the palace; caring more keeps them home, and it takes a bigger march, until no march can do it.

## 5. Who lives in the paper

- **The citizens**, each with a value ε. Control: attack or defend, given how many others they expect to attack. They could be asked to anticipate the size of the attack.
- **The agitator**, the "small local anti-regime movement" whose shock moves the attack from the regime-optimal equilibrium towards the threat point (Sec. 2.4). Control: the size of the shock. Anticipates where the threat point lies.
- **The regime**, through its safeguards ρ_D. Control: the sanction on failed insurgents (Prop. 2).
- **The insurgents' side**, through ρ_A, the sanction on defenders of a fallen regime.
- **Salience** itself, which the paper takes as exogenous and attributes to elites and the media. Nobody in the model controls it; in the world, a media voice or an agitator stirs it.
- **The theorist**, who reads the response function against the diagonal (Fig. 1) and the equilibria against salience (Fig. 2).

## 6. Precedent

The three most recent games in the README table, from their memos (The Last Lull in its current form, sections 21 to 26 of its memo).

| Game | Position | Format | Feedback device | Shape of play | Verdict form | Chassis |
|---|---|---|---|---|---|---|
| The Last Lull | agent: the regime | challenge: push your luck in rounds, honest dice | the chamber: a white mass between a concrete base and the doom line; dice pips | half-year turns, one decision of four each, to the end | a score against the best play, then how much was luck, then the picture | a cold nameless state: near-black, cold white, concrete, sulphur yellow; Oswald and Courier Prime; stone slabs; dark |
| The Clockwork Couple | controller: builds the explanation | challenge with discovery | the tin ribbon under the printed diary bar | a record that grows a page at a time, one couple kept across pages | a headline, then the house as a floor plan | Retro: a lithographed tin toy; cream, navy, teal, tangerine, brass; Paytone One and Grandstander; riveted tin plates; light |
| The Slow Wall | controller: the regime's clock | discovery | the film (bars grown against the survey's), then lamps | four reels, each a different act | one sentence in two halves, then a calendar | Retro: 1989 on both sides of the Wall; white, cream, magenta, mustard, concrete; Barlow Condensed and Jost; wall slabs |

**This game.**

- **Position: agent, the leader of a marching band that wants the palace down.** Shared with The Last Lull, and said plainly: the paper measures a regime's resilience in the size of the shock it takes to tip it, and the one actor who sizes shocks is the agitator, the paper's own "small local anti-regime movement". Only from there can a player feel the threat point move under their hands. The Last Lull's agent was the regime pressing an opposition down; this one is the shock that tries to set a town in motion. The other dimensions all move away.
- **Format: strategic.** The town answers the player's move, person by person, day by day; the player has to anticipate how it will answer. None of the three is strategic.
- **Device, one of our own: the parade road.** Fifteen townsfolk stand along a road numbered 0 to 15 from the band's camp to the palace gate, each at the milestone the bandwagon must reach before they climb on; the wagon rolls, day by day, to the number of people on it. After every show, **a price board**: what each loudness would have needed in this town. A fairground wheel appears only when the town splits.
- **Shape: a tour of four shows, the same act each time, the town changing under it.** No turns, no growing record, no change of instrument.
- **Verdict form: a playbill of the tour.** A headline built from what the player did; then the price boards of the towns the band played, the player's four shows stamped on them; then why, in two lines. No score against a best play, no floor plan, no calendar.
- **Chassis: Loud, a circus parade poster.** Sky, poster ink, band orange, palace violet, paper white; Sancreek, Ultra and Cabin; admission tickets for buttons; light, after a dark game. Not Retro, not a cold state.

## 7. The aim and the verdict

**Before the aim, the acts** (start screen): *Choose how loud your band plays. Choose how many musicians march first. Watch the town climb onto the bandwagon, or not.*

**The aim** (its own line on the start screen, top of every show, first line of How to play): *Bring down each palace with the smallest band you can.*

**Yardstick, in the aim's units**, after each show: *Palace down with a band of N* (or *still standing*), and under it *the smallest band that would have brought it down here*, with the loudness that needed it.

**The verdict**, as the end screen carries it:

- Large, first, a headline made from the player's own tour. If the player played loud in Ironside and failed: *In Easygoing, the louder you played, the smaller the band you needed. In Ironside you played louder, and no band could do it.* If the player found the hushed way into Ironside: *Loud carried Easygoing; in Ironside only a quiet band and a big one could.* (Variants for the other paths, all in the same two halves: what loudness did in the easy town, what it did in the strict one.)
- Then the paper's finding in two sentences: whether people caring more about politics makes a palace easier or harder to topple depends on how hard failed marchers are punished. Go easy on them, and every rise in passion makes a smaller spark enough; punish them, and the same passion props the palace up, until people care so much that the town simply splits by its hearts.
- Then the playbill: one price board per town, five loudnesses each, the player's shows stamped where they played.
- Then why, in two lines: who stood on the fence at the tipping point (quiet oranges in Easygoing, lukewarm violets in Ironside), and which way loudness moves them.
- Then the authors' reading, from the palace's side: they had democracies in mind; where failed attacks on a democracy are let off lightly, a public that cares more makes it easier to topple, and the amnesty in the last show is the case they warn about.
- Last line: what the game leaves out.

No score, no tally.

## 8. Three concepts

**A. The Louder the Band.** *Position:* agent, the leader of a marching band that wants the palace down. *Format:* strategic. *Controls:* how loud the band plays (five notches, the paper's salience from 0 to 1) and how many musicians march on the first day (0 to 15, the paper's shock). *Before pressing, the player thinks:* where everyone stands on the road at this loudness, and whether the people the wagon will reach are enough to carry it to the next of them. *After:* the wagon rolls day by day, people climb on or off, the palace falls or the march breaks up; then the price board. *Discovery:* in Easygoing, turning the band up makes a smaller band enough, until the town carries the wagon by itself; in Ironside, turning it up makes a bigger band necessary, until none can; the amnesty turns Ironside into a town where loud works. *Fun:* anticipation (watching the wagon fill), agency (two dials, one outcome), discovery (the reversal), mastery (reading the road). *Second play:* the other strategies (the gamble on Deafening; the exact band at every loudness), and the wheel.

**B. The Inspector.** *Position:* experimenter, the palace's safety inspector. *Format:* discovery. *Controls:* one, the size of a test march that is called off at the gate. The town's passion rises by itself, year by year (the paper's exogenous salience), shown on a thermometer. Each year in each of two towns, three test marches to find the smallest crowd that would carry the town, then a stamp on the year's report: safer or shakier than last year. *Before pressing:* where to aim the next test (a search). *After:* the test carries or breaks up. *Discovery:* Easygoing gets shakier every year, Ironside safer. *Fun:* discovery, a little mastery (searching well). *Second play:* little; the search is the same.

**C. One Heart** (the reckless one). *Position:* subject, one person in the crowd, a pale violet heart (you would rather keep the palace, but not by much). *Format:* real time, no words on the play screen. The bandwagon rolls past; hold your thumb on the screen to be on it, let go to stand by the palace. When the day ends, the losing side is jailed, and your heart pays you for standing where it is. Seven parades, each louder than the last, in two towns. *Before pressing:* will this march win? *After:* the months you got, the heart you kept. *Discovery:* you rode against your own heart while the band was quiet and stopped as it got louder; then the reveal that the town was fifteen of you, and your one thumb never changed an outcome. *Fun:* anticipation and a strange intimacy. *Risk:* the paper's own assumption, that one citizen changes nothing, is the thing the player would feel most, and the town's tipping point is never in the player's hands.

## 9. The first five minutes

**A. The Louder the Band.**

0:00. A circus poster: THE LOUDER THE BAND, a bandwagon, a palace on a hill. Three short lines: choose how loud your band plays; choose how many musicians march first; watch the town climb on, or not. Then the aim. I tap the ticket.

0:15. Show 1 of 4, Easygoing. A road runs from the band's camp at 0 to the palace gate at 15. Fifteen little people stand beside it, at milestones from 2 to 6: oranges nearer the start, violets further on. A sign: a failed march costs its marchers 2 months in the cells; if the palace falls, those who stood by it get 8. A flag at 3, *the even point*: with 3 on the wagon, marching and staying are equally risky here. One line under the road: each person climbs on once the wagon reaches their milestone; then the wagon rolls to the number of people on it. The band plays soft. I press + three times; three musicians climb on and the wagon slides to 3. I count the people at 3 or less: five. So it would roll to 5, and thirteen stand at 5 or less … and then everyone? I strike up the band.

0:45. Day one: five march, the musicians step down, the wagon rolls to 5. Day two: thirteen march and it rolls to 13; day three, everyone, and the wagon reaches the gate. The game says: your 3 started it, the town did the rest; ten of the fifteen rode against their hearts, violets on the wagon, because once a palace looks lost, standing by it costs 8 months. Then: the smallest band that would have done it, at this loudness: 3. I hit it exactly. I grin.

1:20. Show 2, Easygoing next season. Now the dial: Hushed, Soft, Lively, Loud, Deafening. Under it: the louder the band, the more people go by their hearts and the less by what is safe. I touch Lively: the oranges slide towards the start, the violets towards the palace, faint marks where they stood. The violets moving away worries me. I touch Loud: two oranges now stand at 0, *march even with no band*, the other three at 1, 2 and 3. I count up from 0: 2, then 4, then 6 … it keeps going? I set the band to 0, nervous, and strike up. The wagon starts with one rider and fills, slowly, then fast. The palace falls with no musicians at all. The price board: 4 at Hushed, 3 at Soft, 2 at Lively, none at Loud, and at Deafening a split. Louder is better, I think.

2:30. Show 3, Ironside. The sign: failed marchers 4 months, defenders of a fallen palace 4 months. The flag stands in the middle of the road. I turn the dial to Loud, as before. The oranges slide towards the start, but the violets march off up the road, five of them right up to the palace: *never march*. A gap opens in the middle. I frown and try Lively: the gap is smaller, but the violets are still far up. Hushed: all fifteen stand at 8. I am weighing a big band at Hushed against a gamble at Loud. I go Loud with 10, to see. Day one: seven march; the wagon rolls back to 7, then 5, 3, 2, 1 and 0. The march breaks up; my ten get 4 months in the cells. The price board: 8 at Hushed, 9 at Soft, 13 at Lively, *no band can* at Loud. In Ironside, louder made it harder. That is the moment.

3:40. Show 4, Ironside after an amnesty: failed marchers now get 1 month instead of 4. Same people. The flag jumps to 3. I try Loud, then Lively, counting from 0 on each. Lively: two oranges at 0, the others at 1, 2 and 3, the violets spread up to 13; I count up from 0: 2, 4, 6 … it carries. Band of 0. The wagon fills by itself. The game: the amnesty did this.

4:30. The verdict: my headline, the paper's finding, the playbill, why.

**What the player must understand before the first action:** that a person climbs on when the wagon reaches their milestone, and that the wagon rolls to the number of people on it. Both are on the screen under the picture, and the first show needs nothing else: the dial is not there yet. The dial arrives in show 2, after the player has watched one cascade. The amnesty in show 4 needs only the sign.

**What the player thinks before pressing:** first action, how big a band reaches enough people; middle (show 3), whether loud will work here as it did in Easygoing, and what the gap in the road means; last (show 4), whether this town is now an Easygoing or still an Ironside, read from the road at each loudness. Three different questions.

**B. The Inspector.**

0:00. A clipboard poster: you inspect palaces. Year 1, Easygoing, a thermometer at *cool*. I send a test march of 8: it carries, the inspectors call it off at the gate. 4: carries. 2: breaks up. Smallest: 3 or 4; I write 4. I am searching, not deciding.

1:00. Year 2, the thermometer has risen. Three tests: 3 carries, 2 breaks up. Smallest 3: shakier. I stamp SHAKIER. Year 3: 2. Shakier.

2:30. Ironside, cool: 8. Then warmer: 9, 11, 14. I stamp SAFER and am surprised: the same rise in passion. I wonder why, and the game tells me.

4:00. Verdict: my reports against the paper's curves.

**What the player must understand before the first action:** the same road rule. **Before pressing:** first, a guess at the size; middle, a halving search; last, the same search. The middle and the last are the same question as the first: hands, but little decision. The surprise is real, but it comes from reading a result, not from having wanted something and been refused it.

## 10. The pick, and why

**A, The Louder the Band.** It gives the stranger something to want (the palace down, cheaply), two controls whose interaction is the paper's finding, and a mistake the paper explains: carrying Easygoing's lesson to Ironside. The discovery lands inside the five minutes, at the moment a strategy that has just worked fails, and the player produced both halves of it. The amnesty show turns the finding from "two towns differ" into "the courts decide", which is the paper's Prop. 2 and its last paragraph.

**Runner-up: B, The Inspector.** Switch if the author finds that playing the march against the palace reads wrongly against a paper written for democracy's defenders, or if strangers do not anticipate the cascade but compute it and feel nothing. The Inspector reuses the road and the price board from the palace's side, with salience exogenous as in the paper.

**The author test.** The author operates his own model: the band's loudness is his σ, the band is his shock, the road is his τ for fifteen people, and the wagon's journey is his best-response dynamics. He sees bandwagoning by name, the threat point as the gap in the road, and the pivot of Fig. 1 as the flag everybody stands at when the band is hushed.

**What the reckless concept would have given.** One Heart would have put the player inside bandwagoning: the small shame of riding a wagon you do not believe in because it is winning, and the relief of a loud band that lets you stand by your heart. It loses because the paper's discovery is about the tipping point, and a single citizen cannot touch it.

## 11. The shape

**A tour of four shows; the same act each time; the town changes under it.** What in the paper asked for it: its finding is a comparative static whose sign flips with one parameter (safeguards), and its last result (Prop. 2, and the closing paragraph on leniency) is that changing that parameter alone changes the regime's fate. So the people and the act stay fixed, and only the courts change, first between towns and then within one.

- **Start**: the poster, the acts, the aim.
- **Show 1, Easygoing (practice).** The band plays soft; one control, the band. What it teaches: the road, the cascade, bandwagoning.
- **Show 2, Easygoing next season.** Both controls. What it teaches: louder brings a smaller band within reach, then none is needed; too loud and the town splits.
- **Show 3, Ironside.** Both controls. What it teaches: louder makes the band needed bigger, then impossible.
- **Show 4, Ironside after an amnesty.** Both controls; the same people, failed marchers' sentence cut from 4 months to 1. What it teaches: the courts decide which way loudness pushes.
- **The verdict**, once.

Three things to find out and one show to practise. One action per show (with free previews before it). No retry. Presets are the paper's own Fig. 2 panels: (ρ_D, ρ_A) = (0.41, 1.62), (0.8, 0.8) and, for the amnesty, (0.2, 0.8). Order: the paper's argument puts weak safeguards first (Corollary 1, Fig. 2's upper right), and so does the player's: a lesson must be learned before it can fail. No score; the yardstick is the band against the smallest band.

## 12. Controls, mechanism, feedback, moment

- **Controls.** The loudness dial, five notch tickets: Hushed (σ = 0), Soft (0.25), Lively (0.4), Loud (0.6), Deafening (1). Touching one moves every person to their new milestone, with a faint mark where they stood; nothing else happens. The band: − and + around a number, 0 to 15; the wagon slides to that milestone with that many musicians on it. The commit ticket: *Strike up!*, on the same row as the band.
- **Mechanism.** Fifteen people at the quantiles of the paper's U[−1, 0.5] (five oranges, ten violets). Person *i* climbs on when the wagon has reached milestone ⌈15·(m₀ − σ̃ε_i/(ρ_D + ρ_A))⌉, the paper's threshold τ (eq. 3) solved for the attack size, with m₀ = ρ_D/(ρ_D + ρ_A) and σ̃ = σ/(1 − σ) (Sec. 2.5). Day one, the wagon stands at the band's size; every later day it rolls to the number of townsfolk on it (best response to yesterday's crowd, the paper's stability dynamics). It stops when the number on it equals its milestone: at 15 the palace falls; at 0 the march breaks up and the band is jailed; in between, a standoff, and the palace falls with a chance equal to the share on the wagon (p(m) = m), drawn on a fairground wheel.
- **Feedback.** The wagon's journey, one day at a time, with a line per day saying what happened (*Day 2: 7 ride, so the wagon rolls to 7; everyone at 7 or less climbs on*). Then the result in the game's own voice, then the people who rode or stood against their hearts, then the price board.
- **The moment.** Show 3: Loud, as in Easygoing; the violets walk past the gate; the march breaks up; the board says *no band can*.

## 13. The look

**Register: Loud, a circus parade poster** (a turn-of-the-century circus lithograph: flat bright colour, wood-type letters, a sunburst, ribbons, bunting). Where it came from: the paper's own word. "Bandwagoning" comes from the circus bandwagon that led the parade into town, and from the 1848 campaign in which a circus clown invited a candidate onto his. The paper's subject has a picture in it: a wagon with a band on it, and a crowd deciding whether to climb on.

- **Palette.** Sky `#A7DCF2` (the ground of the poster and the scene); poster ink `#221833` (lines, type); band orange `#FF7A1A` (the band, the bandwagon, and everyone whose heart wants the palace gone); palace violet `#6B45C9` (the palace, its flag, and everyone whose heart wants it kept); paper white `#FFFDF6` (the road, the cards, the price board). Two heart colours that differ in hue and in lightness; neither is a party colour in the countries most players will come from.
- **Type.** Sancreek for the title and the town names (ornamental circus letters); Ultra, a heavy wood-type slab, for headlines, milestones and prices; Cabin 500 and 700 for every sentence. All embedded.
- **Buttons.** Admission tickets: an orange rectangle with a half-circle notch bitten out of each short side and a dashed perforation inside the left end. The commit ticket is the only large one. The loudness notches are small tickets in a row; the chosen one is inked violet.
- **The one visual rule: colour is the heart, the road is the feet.** A person's colour says what they want; whether they stand on the road behind the wagon (marching) or beside it (staying) says what they do. Anyone whose feet and heart disagree (a violet marching, an orange left by the roadside) is drawn with eyes down and a drop of sweat, and counted in words after the show.
- **The play screen at 380 px.** The show and the one thing to do (about 50 px). The court signs, two short boxes. The scene, about 350 × 230: sky with a sunburst, the palace on a hill at the right end, the road along the bottom with milestones 0 to 15, the flag, the fifteen people (about 18 px wide, 26 px tall), stacked like acrobats where several share a milestone, and the wagon (about 46 px) at its milestone. Four lines of rule under the scene, the colour key inside it. The dial, the band and the ticket. All inside 700 px. What each picture answers: the people on the road, *who climbs on at what crowd*; the flag, *where is riding as risky as staying*; the wagon, *how many ride now*; the palace, *did it fall*; the price board, *what would each loudness have cost here*.

## 14. What is cut

- The general model's F and p: the game ports only the paper's linear-uniform illustration (Sec. 2.5).
- The multimodal example of Appendix D and Fig. 4 (several interior equilibria at once).
- Comparative statics in ρ_A; the resilience of "all attack"; the genericity apparatus of Appendix B; the median-voter microfoundation of Appendix A.
- The shock as a belief shock: the paper allows the shock to be a change of beliefs or of behaviour; the game uses a band that actually marches on the first day.
- Any notion of whether the palace deserves to fall.

## 15. Divergences

- **Fifteen people, not a continuum.** At the quantiles of U[−1, 0.5]. The smallest band that carries a town lies within about one and a half people of the paper's threat point times fifteen (checked in calibration); a finite crowd can also balance exactly at its tipping point, which the game shows as a standoff on a knife edge.
- **Salience is the band's loudness, and the player sets it.** In the paper σ is exogenous and its source is left open (elites, media). Here an agitator's band stirs it. Loudness changes nothing but σ; it does not change the courts or the people.
- **Five notches.** σ ∈ {0, 0.25, 0.4, 0.6, 1}: our choice, so that each notch lands in a different region of the paper's Fig. 2 in at least one town. Hushed and Deafening are the paper's two boundary cases (Lemma 1).
- **Sanctions in months.** One month in the cells = 0.2 of the paper's units: our mapping, so 0.41 ≈ 2 months, 0.8 = 4, 1.62 ≈ 8, 0.2 = 1.
- **A day-by-day journey.** Myopic best response to yesterday's crowd, which is how the paper defines stability (Sec. 2); the paper notes it need not be an actual process.
- **A standoff is decided on a wheel**, with the chance of the palace falling equal to the share on the wagon (p(m) = m, Sec. 2.5).
- **The yardstick (the smallest band) and the cells for a failed band are ours.** The paper has no agitator's objective. The discovery does not rest on them: which way loudness moves the smallest band is the paper's threat point moving with σ.

## 16. Mechanism kind and claim boundaries

**Kind: ported.** The game runs the paper's own model in the special case the paper works out in full (Sec. 2.5: p(m) = m, ε ~ U[−1, ½]), for fifteen citizens at the quantiles of that distribution. Each citizen's milestone is eq. (1) solved for the attack size and rounded up to whole people; the wagon's journey is the myopic best-response dynamics by which the paper defines stability; the courts are three panels of Fig. 2.

- **Demonstrates:** how this model behaves with fifteen people and these three courts: that the band it takes to topple the palace shrinks with salience under weak safeguards and grows under strong ones (Corollary 1), and that lowering the sanction on failed attackers alone turns one into the other (Prop. 2).
- **Assumes:** the paper's functional forms (linear success probability, uniform values) and the parameters chosen for play (fifteen people, five notches of salience, months per unit of sanction).
- **The paper establishes:** the theorems and their comparative statics for general F and p; it does not establish that real crowds or real regimes behave like the model.

**Which discoveries come from the paper and which from the rules.** The game stages one discovery: louder helps in Easygoing and hurts in Ironside, and the courts decide which. That is the threat point moving with σ, which is the paper's (Corollary 1, Prop. 2); the smallest band is that threat point in whole people. The aim (the smallest band), the cells for a failed band and the wheel for a standoff are ours. Robustness: the direction survives every crowd size from 12 to 60, three different notch sets, and a skewed distribution of values (checked; at 9 people Easygoing's steps vanish, so the claim is stated for 12 and up).

## 17. Calibration plan and result

`calibration.js` runs against `mechanism.js`, the same file the build inlines. Its checks: eq. (1) against the milestones at every crowd size (1.3 million cases); the quantiles and m₁ = ⅓; the discrete μ(m) against Sec. 2.5's within one person in 300; the existence conditions of "none attack" and "all attack" on all sixteen panels of Fig. 2; the interior closed form as a fixed point; Lemma 1 at both ends; Corollary 1 in both directions over the panels; the smallest band against the threat point (within two people on panels with m₀ at least 0.05 from m₁, eleven near-knife-edge cases left out and counted; within one and a half in the game's towns, worst 1.33); Prop. 2; the three boards and their agreement with the paper's regimes; robustness (above); the tour's rules; the wheel's frequency (0.335 at Deafening against ⅓, 6000 seeds) and seed replay; the sentences in months.

**Result: 35 of 35** (`calibration-result.txt`). `build.py` refuses to build if any check fails and verifies byte for byte that the mechanism in the HTML is the file the check ran against.

The boards it fixes (smallest sure band per loudness, Hushed / Soft / Lively / Loud / Deafening): Easygoing 4 / 3 / 2 / none needed / split at 5; Ironside 8 / 9 / 13 / no band can / split at 5; Ironside after the amnesty 3 / 2 / none needed / split at 6 / split at 5. The least possible over the tour: 3 + 0 + 8 + 0 = 11 musicians.

## 18. Playing it in numbers

`loop.js`, 400 tours per heuristic (`loop-log.txt`):

| Way of playing | Palaces of 4 | Musicians sent | Jailed |
|---|---|---|---|
| Never touch the dial (Hushed, exact band) | 4 | 18 | 0 |
| A little louder (Soft, exact band) | 4 | 17 | 0 |
| Lively, exact band | 4 | 18 | 0 |
| Loud, exact band (8 where none works) | 2.4 | 15 | 9.6 |
| Copy what won the last show | 3 | 7 | 1 |
| Deafening, no band (let hearts decide) | 0.94 | 0 | 0 |
| Big band, Hushed (15 every time) | 4 | 60 | 0 |
| Best play (read each town) | 4 | 11 | 0 |
| Random dial, random band (2000 tours) | 2.58 | 30 | |

Two simple rules get it wrong, each for a reason the paper names: *play loud* loses Ironside (strong safeguards: salience raises the threat point until none is reachable), and *copy what won* carries Easygoing's lesson into Ironside and fails there. Never touching the dial is safe but overspends in the lenient towns, where salience would have lowered the threat point. Every notch is taken by some way of playing; Deafening is a live gamble (about one palace in three). Random players take Ironside at Lively or Loud only 14% of the time.

## 19. Build log

- **Parameters.** Searched crowd sizes 12, 15, 18 and 24 and several notch sets; fifteen people and σ ∈ {0, 0.25, 0.4, 0.6, 1} give monotone boards with a different region of Fig. 2 at each notch in at least one town, and figures big enough to see on a phone.
- **Calibration, first run: 33 of 35.** The smallest band strayed 2.5 people from the threat point on panels where m₀ ≈ m₁ (a knife edge, where the threat point itself runs off to the boundary): those panels are now left out of that check and counted, and a tighter check covers the game's own towns. Robustness failed at 9 people (Easygoing's three steps collapse to 2 / 2 / 2): the claim is now 12 to 60. Second run: 35 of 35.
- **Discrete knife edges.** A crowd of fifteen can stop exactly on its tipping point (Easygoing at Lively with a band of 1; Ironside at Lively with 11 or 12; the amnesty at Soft with 1). The game shows these as a split town decided on the wheel, as it does any standoff.
- **Screens.** First build at 380 × 700: the play screen ran 60 px past the fold with the dial. Cut: the court signs to two lines, the colour key moved into the picture, the empty sky above the palace cropped, the band stepper and *Strike up!* on one row. Now the scene, the dial, the band and the ticket fit at 380 × 700 on every show (the strike button ends at 695 px in the tightest case).
- **Board cards.** Notch names and words overflowed the playbill's cards: notch names now in Cabin, numbers in Ultra, and a split shown as *?* (a half sign read as a probability of one half, which it is not).
- **The split town.** The wheel and the explanation stay on screen after the spin; the result repeats in words where the wagon stopped and which way the wheel fell.
- **Verdict headline.** Two halves, Easygoing from show 2 and Ironside from show 3, from what the player did and what the board says; the paper's finding in two sentences under it; then the playbill with the player's shows stamped on it, the why (who the flag sits among), the authors' democratic reading, and what is left out.
- **Session test** (`session-test.js`, `session-log.txt`): two complete tours in real time at 380 × 700, How to play opened and closed mid-show, a split decided by tapping the wheel, *Tour again*; no page errors, page never wider than 380 px. Machine time for one tour, animations and taps only, about 26 seconds; a person reading each screen will take several minutes (an estimate until someone measures it).
- **Not done:** stranger testing. This build had the builder's screenshot review only.
