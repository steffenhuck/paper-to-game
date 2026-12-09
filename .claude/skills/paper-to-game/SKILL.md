---
name: "paper-to-game"
description: "Turn a scientific paper (any field) into a playable single-file HTML browser game that gives a stranger a good few minutes and leaves them with something the paper discovered. Trigger when the user attaches or links a paper and asks for a game, a playable version, or invokes /paper-to-game. Writes a design memo, tests the concept in numbers, builds the game, checks it, and delivers it."
---

# Paper to Game

This is one document, in the order of the work: read the paper, find the game, test it in numbers, pick, build, check, hand it to a cold reader, deliver. The sections on building (8 to 13) are strict, because the author who receives the game must be able to trust it. They constrain the build; they are never a reason to choose a tamer concept. What can overturn a concept is its walkthrough and its numbers, and both come before the pick.

---

## 0. What this is for

Someone sends a paper. They get back a game: one HTML file, playable on a phone, built on the paper's own mechanism, with every number tagged to its source so the author can tweak it. The game is a beta; the author finishes it. One run, one game, nobody editing in between.

The hard problem is not the code. It is discovering the playable experience latent in a particular paper: what a player could *do* that would let them find for themselves what the paper found. Different papers produce games in which players do different things, not the same structure in different skins.

The game is the paper's day off. The paper had to be austere; the game does not. It is loud, bold, playful, a counterpoint to the journal rather than an illustration of it. It has to be fun and it has to look like fun. What it inherits from the paper is the mechanism and the story, and nothing else.

The test of a good result: a smart stranger, handed the link on a phone, plays, for as long as the game needs and no longer, understands what they are doing the whole time, has to think before acting at least once, finds something out, and could afterwards say in one sentence what the paper discovered. That sentence is true of the paper. That is what being true to the paper means here, and it is about the story, not the decimals: the game may invent whatever makes it a better game, and its About screen says what it invented.

---

## Before reading: one question

**Do you want to add anything?** Asked in the first reply, before the paper is opened, and skipped where the prompt already says what to add, or says that there is nothing to add. Where the session has a question widget, use it, so that "No" is one tap; otherwise ask in plain text. One pause, at the start; then the run continues without stopping.

Whatever comes back (a look, a player position, a device, a title, a thing to avoid, a file of further instructions) is recorded as the memo's first section, *Given*, and binds what it names and nothing more: a look that is given binds the look and does not choose who the player is, and a position that is given does not choose the look. It does not outrank the walkthrough: a concept the Given asks for is written out and tested like any other, and if it fails, if the player would only be told what the paper found, the memo says so and builds the nearest concept that passes, keeping everything else the Given asked for. "No" leaves every choice to the engine. Unless the Given says otherwise, the title names a thing or an idea from the game and no author (section 12).

**House rules.** If the user's own words, in the prompt or typed as the answer to the question, contain the initials **SH** as a word on its own (in capitals or not), read `house.md` before anything else and follow it; the file sits beside this document or in the root of the repository. It governs wherever it speaks. This is never offered. The question's options are "No, go ahead" and "Yes, I will type it", and nothing else; the initials, the file and the existence of house rules are not mentioned in the question, in its options, in any reply or in the memo, unless the user typed the initials first. Without the initials `house.md` is not read: the game is delivered as files and nothing is published (section 13).

---

## 1. The player

A smart person from outside the field, on a phone, who did not ask for homework. They tapped a link because someone they like sent it. They will give it thirty seconds before deciding whether to give it five minutes. They read nothing longer than two lines before they are allowed to do something, and two lines is not the measure: one new idea is. They do not know the field's words and will not look them up. They can follow a number if told what it measures. They like being surprised, they like being right, and they like being wrong when the game is kind about it.

What they want, in order: something to do right away, with an obvious thing to press and an obvious thing that happens; a reason to care that fits in a sentence; feedback they can see; a moment of discovery; a sense of getting better; a verdict in a few lines. Decoration, tutorials, dashboards, tables, the abstract and anything in Greek are what they came to avoid.

**The understanding test.** The hardest part of this work is not being clever; it is writing for somebody who is less clever than the builder and has not read the paper. The builder cannot become that person by imagining them, because the imagined player always already knows what the screen means. What works is to read as that person reads, under three constraints. They read each sentence once, at the speed of a thumb, and never reread: a sentence that needs a second reading has failed. They carry nothing from one screen to the next: a word defined two screens back is undefined here. They work nothing out: no arithmetic, no inference, no formula; if a screen can only be understood by computing something, the screen has asked for what the player does not do. The standard for every sentence on every screen, the verdict and the explanations included, is a smart teenager who plays the game once and never opens How to play or the paper: they understand it on first reading. The builder's own check, sentence by sentence: write what that player would say the sentence means, in their own words. If the paraphrase is longer than the sentence, the sentence is too dense; if it needs a word the screen has not defined, too deep; if it needs a number the screen has not shown, too far ahead. Say the thing again rather than say it compactly: redundancy costs a line, density costs the player.

---

## 2. What makes it a game rather than a demonstration

A slider with an animated response can be an excellent demonstration and not a game. A game requires **meaningful actions whose consequences the player can learn to anticipate or influence**. The sharpest test, asked before every design decision: *what is the player thinking about before they press?* Deliberation is the commonest answer; timing, perception, pattern recognition, experimentation and acquired skill also count, provided consequences follow from what the player does and the player can get better at it. A demonstration can open a game or deliver its reveal; somewhere in between there is a stretch where the player's actions matter and they know it.

Three formats; a paper usually suits one:

- **Challenge.** An objective under constraints: reach a target, hold a position, allocate a budget. The player plans. Models with a controllable parameter and a clear optimum or trade-off.
- **Discovery.** Probe a hidden system, form a conjecture, test it, finally predict. Empirical papers, mechanisms, identification. The score, if any, is prediction accuracy at the end.
- **Strategic.** Respond to agents or a system that reacts to the player: rivals, a population, a market. The player anticipates, which means the answer cannot be read off the screen first: others who reply by a formula the screen prints are a system under a challenge, not opponents. Game theory, evolution, competition.

Fun has four sources; a concept has at least two, and knows which: **anticipation** (a choice is made and the player waits to see), **agency** (the outcome follows from the choice in a way the player can feel and learn), **discovery** (the moment something becomes clear), **mastery** (the second attempt goes better than the first, visibly, for a reason the player understands). Replayability is real when a second playthrough offers a different strategy, conjecture or regime; a new seed with the same lesson is not it.

---

## 3. Principles

### The discovery is the plot

Every game built here lets the player find something out that the paper found out. Papers offer discoveries of different kinds, and the kind shapes the game:

- **A counterintuitive result** — the field or the public believed X, the paper shows Y. The game lets the player act on X and meet Y. The strongest plot when available; not every paper has one, and the skill does not invent one.
- **A mechanism made intelligible** — the paper explains *how* something works. The game lets the player operate the mechanism and see the parts move.
- **Emergence** — simple rules at the micro level produce a pattern at the macro level. The game lets the player set the rules and watch the pattern form.
- **Identification** — the paper shows how a causal effect can be told apart from a confound. The game lets the player feel why the naive comparison misleads and what the design fixes.
- **A trade-off** — the paper maps what must be given up for what. The game puts the player on the frontier.

Name the kind in the memo. If the paper offers none of these, say so, and look harder at the results before settling for a reveal.

### The move is the paper's; the seat is free

What the player does maps onto something in the paper: a choice one of its agents makes, a parameter of its model, a setting of its experiment, the measurement its authors took, the thing its data describe. The player acts in the mechanism and does not watch the result come in. The test: the player can say what they did without the word "guess." *I grew my dendrites. I set the balance. I ran the test. I wrote the press release.* If the only sentence available is "I guessed what the study found," the game is a quiz about the paper.

Who the player is, and where, is free, and this is where the invention goes. The player may be one of the paper's agents, the researcher, the thing studied, or somebody the paper never mentions, in a world the paper never visits, whose problem has the paper's structure and whose moves are the paper's variables under other names. The whole situation may be translated into something quite different. The paper's own cast is the obvious seat, and the obvious seat is often not the best one: it can be a seat with nothing to decide, or one nobody would want to sit in. Ask of every paper what other world has this problem, and write that world out as a concept.

What makes a seat good is what the player has to weigh there: something they want, something it costs them, and a way to be wrong. Whether the paper names the seat does not matter. Where the world is the game's own, the memo and the About screen say so, and say what each invented thing stands for in the paper.

Where the paper hands over two quantities it keeps apart (two clocks, two margins, a cost and a benefit measured in different units), look for the price that would trade one against the other. A payoff that merges them is often where the game is, and it is the designer's, declared as such; the quantities stay the paper's.

A bet on the paper's result can open a game or close it, where it supplies anticipation. It is not the spine. A game whose main loop is guessing the paper's numbers is built only when the memo shows that the agent, controller and experimenter concepts were each written out and each failed the walkthrough.

### Play past the paper

Some papers already have a game at their heart: an experiment with its treatments, a game the subjects played, a design with a handful of arms. The paper has played that game already, with more people and more care than a phone allows. A game that offers the paper's arms and returns the paper's averages is the same experiment run again, smaller and noisier, and the player is reading a table one row at a time.

For such a paper the game starts where the paper stopped. The paper's arms are a few points in a much larger world: other wages, other odds, other rules, other people, more time. The game is played in that larger world. What happens out there the paper does not say, so the game makes it up: from the paper's own explanation where it gives one, from the builder's imagination where it does not. Invention is wanted, and it need not match the paper one for one. What decides how far to go is one question: does it make the better game?

Two things remain of the paper. Where play passes through something the paper measured, the game gives roughly what the paper found. And the paper's discovery is still what the player runs into, now in a place the paper never went. The test: the best way of playing is not a row of the paper's tables.

### The record comes first; the discovery is produced, not announced

Where the paper's discovery is read off a record (observations, measurements, the results of an experiment, a text), the game shows the record before the player does anything, in the game's own picture, and keeps it in view. Whatever the player then builds, sets or moves is judged against that record, on screen, by the player's own eye. A stage in which the player acts inside a world the paper rejects says so every time it is shown and names it as imagined; the real record stays beside it or returns the moment the stage ends. The finding is never a sentence the builder wrote: if the only way the game can deliver its discovery is to state it, the concept has not yet found the player's act. Where the paper's claim is about the world and the world can be put on screen (real data, real text, real measurements), it is, and the player meets it.

### A rule the player can check

Every rule of the world that moves something on screen is one the player can state and verify: in a sentence, and, where it is a number, as a sum the screen shows after the move. A rule the screen cannot state is simplified until it can be, or taken off the screen; a parameter the player meets only as an unexplained outcome is a defect, however faithful to the paper. The same holds for what the player's role can know: the screen shows what that role could see and no more, and says so. Where a draw is random, the screen says so where it happens; a player who is not told reads a run as design. And there is one set of books: what the player watches happen is what counts. A screen that shows a draw and then scores the average has told the player that their eyes were wrong; either the draw decides, or it is not shown.

### Commitment before the outcome

The player commits before the outcome is shown. The strong form is a consequential action — a setting, a sorting, an allocation, a move — whose consequences the player then lives with. The screen where the player commits does not preview the payoff, and it does not preview the paper: the paper's instruments may be read before acting; the score may not, and neither may what the paper derives (how its agents will answer, what its model will do), or the decision becomes reading. What the paper worked out is what the player is there to find. And a control that keeps the previous round's setting looks like advice; every round starts from the same place. Free exploration counts when it builds knowledge the player later uses. A bare prediction is the weak form, used sparingly. The player need not be wrong: an intuition that turns out right is rewarding, one that turns out wrong is instructive, and both work if the commitment was real. The sensible choice fails only where the paper says it fails. Where the paper proves that every attempt must fail (a diagonal argument, an impossibility result), the game may let every attempt fail, and then the failing is shown as the result, named as such at the moment it happens, not disguised as a puzzle with an answer the player has not found.

### True to the story; numbers under the hood

The mechanism is ported from the paper's model, reconstructed from its estimates, built to illustrate its argument, or extended past what the paper ran, and it is calibrated to the paper's numbers in the config block, where the author can see and tweak them (section 9). That calibration is for the author. The player sees the story: the kind of discovery, the direction of effects, their rough size, what the paper claims and does not.

The presentation may simplify without limit: fewer agents, bigger ones, a compressed clock, exaggerated parameters, a stylised payoff, one regime instead of twelve. When the only fully faithful game would be dull, pick the playable concept, keep the mechanism calibrated where it is used, and declare what was dropped. The author can put it back.

### Numbers on screen

Direction first, then rough size: about half, roughly double, a few points, almost all of it, hardly any. Comparisons before numbers, bars before digits, two things side by side before either is quantified. A number appears when the player needs it to act or when the magnitude itself is the discovery, rounded to what the lesson needs: "about the same as an academic abstract", not 26.7 against 25.1. The verdict says what the player did and what the paper says, in words; a tally ("5 of 8 right") is a score, not a verdict.

### Minimal controls, simple loop

The fewest controls that preserve the paper's central mechanism. One is the default. Two or more are right when their *interaction* is the finding — severity and probability of punishment, price and quality, effort and luck. A choice offered to the player has at least three live options or a continuous control, unless binary is the paper's own variable. A control that costs nothing to turn has one right setting, and the player finds it and leaves it there. That holds most of all for what the paper takes as given from outside: put in the player's hand for free, the paper's comparison of one state of the world with another becomes a menu, and the player picks from it. An option is live only if some sensible way of playing takes it; an option no reasonable player would choose makes the choice a quiz with one answer, and either the option goes or the choice does. A pick among many things on screen is a choice only when the things differ in a way the player can see and reason about; if any of them would do, the screen offers one button drawn many times. The stretch of play reaches the point where the paper's trade-off bites: where the cost of a path lies beyond the last screen, the player has seen only its benefit, and the game has shown half the paper. The same holds for a way out: where the paper leaves two roads open, the game does not close one so that the other is found. The loop stays simple: act → mechanism → visible result → where you stand. Every format has an **aim** the player can repeat and a **verdict** at the end.

### The ending

A game ends. Where there are rounds, there is a last one, and no retry past it; the verdict is a screen the player reaches once. What the verdict says depends on the game: where the paper gives a quantity to score against, a number against the best possible and a fate in words ("you die a comfortable man"); where it does not, something qualitative, what the player found and what the paper says. A tally is never the verdict.

A score needs an objective, and an objective picks a side. Where the paper sets two values against each other and does not rank them (Benjamin's cult value against exhibition value), the game does not rank them either: no number, no best path, no "could have done". The verdict says what became of things on the path the player took, in the paper's own terms, and the player judges. The arithmetic stays underneath, unseen, so that the pictures and the lines agree with each other; nothing is shown as a quantity. Such a game is replayed to see the other fates, not to beat a number, and the aim is phrased as a decision ("decide who sees the face, and how"), not a maximum.

The verdict compares the player with the paper, in words, so that the player can see what they did, what the paper found and where the two differ. Everything else about it is this game's to decide: its form, its length, its order, what it shows and what it leaves to the player. It is written in the game's register from the game's own material. A fixed set of headings is not a verdict; neither is a table of the rounds.

A game ends when its discovery has landed. A paper's second half, a corollary, an epilogue, a moral, is read on the verdict screen, not played, unless it holds a second mystery the player can act on with a real outcome at stake. A last choice with nothing at stake is a reading dressed as a decision, and the verdict is not the place for one.

### The aim is a sentence; the yardstick is in its units

Before any concept is chosen, write the aim in the words the player will read. It sits on its own line on the start screen, at the top of the play screen, and as the first line of How to play. Whatever tells the player how they are doing is measured in the aim's units, for the stretch of play the aim refers to: a player who has just done what was asked sees that they succeeded, now, not a running total whose maximum lies in rounds not yet played.

### Pictures explain; motion is the feedback; fewer, bigger things

Every picture answers a question the player has at that moment: what is this? did it work? which way? If a picture needs its caption, simplify the picture. The thing that moves *is* the feedback. On a phone, a few large things beat a crowd of small ones.

### The play screen stands on its own; How to play is a backup

Most players never open How to play. It is a backup for the few who want the whole procedure in one place, and it may contain nothing the play screens have not already made clear. The explanation lives on the screen where the decision is made.

Every decision screen carries, in plain words, three things: what the things on screen are, including the rule of the world they show (what it never does, which is what the player will judge a change against); what the player can do and what each move changes; and what to expect: the kinds of outcome there are, and what a good one and a bad one will look like when they come, not which of them this move will bring. Every word on a button, and every name the game gives a thing or a verdict, is defined on the screen where it first appears, in the same breath. A word the screen cannot define there is replaced by a plain one. The chassis supplies a look, not a language: a metaphor may name a control, but the player must be able to use the control without having met the metaphor.

Where the paper's round has two stages (a game and then the adaptation it drives; a measurement and then the inference), the screen has two steps, each ending at rest, with a press between them: the second stage is the one the player came to see, and run on as one animation it is the one they miss. A control shows what it sets before the player commits. Touching it previews, in the picture and beside the unchanged state, the thing the control itself changes, so the commitment is a judgement about something seen rather than a guess about a sentence. The preview stops there: how the world, or anyone in it, answers the setting is the outcome, and it is seen after. An instrument's first reading is watched, not reported: it reads one case at a time, slowly, with the thing it is reading visible in the picture at the same moment, and a line saying what the instrument is doing and what that means. Whatever the screen's words talk about is in the picture; if the rule the player judges against concerns something invisible, draw it.

After a move, the game states the result in its own voice before any character speaks: what the move was, what came of it, what the quantity or the reading did, and what that means. A character's line is colour, not the explanation. Explanation of *why* the paper's answer is what it is comes after the discovery.

The game explains what a control does and never whether the player is using it well. A preview shows what a change does to the picture and nothing about whether the world will accept it. Orientation does not say the procedure and does not say the answer. From the moment of commitment the screen shows the consequence of a move and withholds the judgement of it until the player has committed: no "match found", no button that waits for the right answer, no hint that arrives on a stall, no words restating what the picture shows. The paper's own answer appears after the player's (a ghost under their reading), never as a target before. And after a round it answers only what the player asked: the game shows what came of the move that was made, not what every other move would have brought. The whole map belongs to the verdict, or to the player, who draws it by playing. The yardstick during play describes; only the verdict concludes.

The **How to play** page is written last, from the finished screens, in their words: reachable from the start screen and from a small ? on every play screen, returning the player to where they were. Button labels say what happens.

### Personification sits on the mechanism

A neuron, a molecule, a voxel, an institution, a text may be the agent the player plays — one of the best moves available — when its "choice" maps onto a real variable in the paper and its payoff onto a real quantity. Where the paper supplies no payoff, the memo and the About screen say the payoff is ours.

---

## 4. Reading the paper

Read all of it: text, tables, figure captions (captions often state the mechanism more plainly than the text), supplementary material if attached. The paper may be in any language; the game, the memo and everything on screen are in English, and a quoted term is translated. The paper itself is not passed on with the game; note where it can be read online, for the memo. If code or data are attached, the mechanism is ported from the code and calibrated from the data. If only the PDF is available, say so; numbers read off a figure are marked as such.

Then answer, in writing:

**What does the paper hand over?** A **model** (equations, a simulation, a game-theoretic structure — ported); an **estimate** (data, coefficients, distributions, an experimental result — reconstructed into a data-generating process that reproduces the reported numbers); an **argument** (a verbal mechanism, a conceptual claim — formalised into an explicit toy model, with the places where the formalisation chose something the paper did not, listed). Often one primary and one secondary. Where the paper is an experiment, or any design with a handful of arms, write down as well what the design varied and at which points, what it held fixed, and how the paper explains its result: that is the map of the larger world the game can be played in (section 3, "Play past the paper").

**What did it discover, and of which kind?** From the list in section 3.

**Who lives in the paper, and what do they do?** The agents, the experimenter, the subjects, the instrument, the thing measured. Each is a candidate player. For each: what they control, what they could be asked to anticipate. Then ask who does not live in the paper and could have its problem: another trade, another place, another century. That person is a candidate player too.

**Where is the moment?** The point in play when the discovery lands: "the player does X, sees Y, and realises Z." If it cannot be written as a moment, the concept is not ready.

**Can the story be told to anyone?** Write the game's core narrative as one short paragraph that almost anybody could follow — an eight-year-old, if you tried hard: who wants what, what is in the way, what happens that nobody expected; or, for a paper whose discovery is a pattern, what is being looked at and what turns out to be true of it. No field words. This tests the narrative only; the game itself is for curious adults and may be as demanding as the paper requires, and the one who wants something may be a cell, a country, a molecule, or the player. If the paragraph can be written, every screen serves it.

---

## 5. Finding the game

### Player positions

- **Agent** — a role inside the model; the control is a choice. Human or not.
- **Controller** — sets conditions on a system and aims at a target.
- **Experimenter** — probes a hidden truth with noisy instruments and must infer or predict. Often with the paper's own instrument in the player's hands. Where the paper's method is an experiment with a few arms, choosing among those arms is not this seat: that is the paper's experiment again (section 3, "Play past the paper").
- **Subject** — the thing being studied: a participant, a perceiving brain, an organism under selection, a text being read. Where the paper ran its game on real people and prints what they did, those people can be the player's partners.
- **Dilemma** — for conceptual or normative papers: the player walks through the situations the paper describes, chooses, and sees the point unfold.
- **Outsider** — somebody the paper never mentions, in a world of the game's own, who meets the paper's problem in translation. The setting is invented; the structure and the moves are the paper's.
- **Forecaster** — bets on what the system will do; the finding is the reveal. The last resort, used when the positions above were written out and failed, and even then as an opening or a close around something the player does.

### The shape of play

The game has a shape: what the player does from the first action to the last, and how the sequence is built. It comes from the paper's argument, not from what has worked before, and the memo says in a sentence what in the paper asked for it. Three concepts have three shapes.

### Three concepts, always

Generate three concepts at three different positions, with three different shapes of play. At least one casts somebody or something non-obvious as the player: the cell, the institution, the molecule, the press release, or somebody from outside the paper altogether, in a world of the game's own. One of the three is the reckless one — the concept the builder half-expects to fail: a strange agent, a play screen with no words on it, real time, the paper's own instrument handed to the player, the mechanism run backwards. Its walkthrough is written whether or not it is picked, and if it loses, the memo says what was given up.

Each concept names: position, format, controls, what the player is thinking about before they act, what they see after, the moment of discovery, the sources of fun, and what a second playthrough offers.

### The first five minutes

For the pick and the runner-up: the stranger's experience in the present tense, minute by minute — what they see, what they are wondering, what they want to press, what they are weighing, what happens, where they grin, where they frown. This is the test that kills a concept on paper rather than after a build. "I press it to see what happens" is fine when the seeing builds understanding the player later uses; "and I don't know what I'm supposed to feel" means a demonstration where a game was needed. If the walkthrough cannot be written, there is no game there.

Write, for each concept, what the player must already understand for the first action to be a decision rather than a press. If the answer is anything not on the screen, the concept starts too deep in the paper: the game needs an earlier first action, one that needs nothing and produces the first idea. The debt is paid by play, not borrowed before it, and the harder the paper, the more this decides the game. Ask the same of every later step: is what the player needs here something they produced earlier in play?

Write, for the first action, the middle one and the last, what the player is thinking before they press. If the middle and the last answers are the same as the first, or "nothing", the concept has hands and no decision, however good the first minute. When one concept holds the decision and another holds the hands, write the hybrid, the decision carried out by the hands, before picking; the game is usually there.

Each walkthrough is written by the concept's advocate, in its best form: a runner-up drawn to lose has not been tested, and neither has the pick that beat it. Then, for the pick, write its dullest minute: the first press made without a thought, and what the player knows by then that makes it so. If every decision can be read off the screen, or the whole game was learned in the first round and is repeated to the last, the game ends at that press, and so does the concept, unless something the player still does not know can be put in their way.

### Play it in numbers

Before the pick is final, write its mechanism roughly, as plain functions with no screen, and run the obvious ways of playing against it: the maximiser, the spreader, the player who follows the physics and ignores the economics, the player who does the reverse, the optimum. A few lines of code. Look at the spread: if every heuristic lands in the same place, the decisions do not matter and the design is not ready; if one simple rule wins everywhere, ask what finding it costs the player: a rule that is plain after the first round and repeated to the last is a game one round long, and a best path that consists of leaving the controls alone is no game at all. Run the cautious player too, the one who always takes the biggest or the safest: if that path wins everything, nothing in the game is scarce, and the aim has no bite. The question the table answers is not whether every way of playing finds the lesson but whether some way of playing gets it wrong, for a reason the paper names. A game no strategy can get wrong is a demonstration with a budget, and the memo may not call that robustness; the fix is a decision whose wrong branch the paper describes, not a wider band. Read the best path against the paper's tables too: if it is one of the paper's own conditions, chosen again and again, the game is the paper's experiment run once more, and it has to go further out (section 3, "Play past the paper"). And noise alone is not a decision: where the only thing between the player and the best path is a small sample, the player is replicating, not playing. Read the table for the options as well as the paths: an option no heuristic takes is dead, and the choice it belongs to is a quiz; cut the option or the choice. Check that the stretch of play shows both sides of any trade-off the paper states, not the benefit on screen and the cost past the last round, or cut in the memo before this table was run: read the memo's list of cuts against the table, and put back whatever made the losing road worth taking. Where the score ranks paths, find the best path by search and read it: if it wins by a loophole (a denominator, a horizon, a quantity the paper never valued), the score is wrong, not the player, and it is redefined before any screen exists. Where the game has no score, count what the aim counts. Record the table in the memo; tune the parameters from it, not from taste. If the table kills the pick, the runner-up is run the same way: this is the last place a concept can be overturned, and it is here so that one can be.

### The pick

Which concept gives the stranger the best five minutes, with real deliberation in them and the discovery landing inside them, and survives its numbers. The stranger's five minutes are the whole criterion; nobody else's opinion of the game is asked. Between two concepts that both pass, the risky one beats the safe one. Invention is wanted: a world the paper never thought of is a good game when the paper's mechanism runs underneath it, and a faithful setting with nothing to decide in it is not. Calibration is a constraint, not a criterion: a ported model with a dull walkthrough loses to a toy that declares itself. Record the runner-up and what would make you switch.

Take your fancy! If the reckless concept is the one you want to build, build it; the memo can say why it was a risk. A defensible game nobody wanted is the worse failure.

If no concept survives the walkthrough, say so: explain why the paper resists play, and deliver a clearly labelled interactive illustration instead of a sequence of guesses called a game.

### The shape

One long round or several short; how many screens; presets or none; score or none. The number of rounds is the number of distinct things there are to find out, plus one or two to practise; a round that teaches nothing the round before it did not is cut. The unit is the player's action, not the stage: a stage of seven identical taps is seven rounds, and the player's N-th action must have something new to think about, or the game has N−1 actions too many. Fewer actions, each carrying one new thing, is almost always the better game. Presets may be the paper's own regimes (baseline, comparative statics, the counterintuitive corner, subgroups) or places the paper never went. Where the paper is an experiment, its conditions are places in the game's world, not the menu the player picks from. Order them for the player, not as the paper orders them: the discovery arrives early. Five to eight minutes is the default target, not a minimum; some discoveries land best in ninety seconds and are left that short.

---

## 6. The look

The game does not look like the paper, nor like a journal, a website, a slide, a dashboard or a form. It looks like something a stranger would be happy to find on their phone, and that can be loud or austere: a pop-art comic is one register, and green phosphor on black, as austere as a lab monitor, is another, and both are the paper's day off. Pick one register and commit to it; the whole surface — palette, type, buttons, motion, the way numbers are drawn — comes from that register and nowhere else. The register list, to choose from or to add to:

- **Instrument.** The paper's own apparatus and data, drawn live: a confocal stack glowing on black, a field of agents moving, a spectrogram, a heat map that breathes, a phase portrait, a star chart, a seismograph trace. Contemporary, technical, striking, animated. Not a page with pictures on it; a picture you can act on. When the paper's object has a visual form (cells, networks, fields, flows, maps, waves), consider this one first; it is never required.
- **Austere.** Green phosphor on black; a blueprint, white on navy; an engineer's drawing; a scientific plate from an old atlas; a Swiss grid poster; a museum label.
- **Retro.** A 1980s arcade cabinet; a four-green handheld console; a teletext page; VHS tracking lines; 1970s airport signage; a board-game box from the 1960s; a punched card.
- **Loud.** A pop-art comic; a circus poster; a fairground; a pinball table; a film poster from Bombay; a wrestling bill.
- **Drawn.** Manga; a woodcut; a children's picture book; chalk on a blackboard; a hand-drawn notebook; a tapestry; a newspaper cartoon; a tattoo flash sheet.
- **Techno.** A cockpit; a mixing desk; a TV studio at night; a stock ticker; a synthwave grid; a subway map.
- **Clean.** A Bauhaus poster; Japanese minimal; a broadsheet front page; a letterpress card; a seed packet.
- **Worldly.** A West African wax print; a Soviet constructivist poster; Mexican papel picado; a Victorian playbill; a medieval manuscript; Art Deco; Delft tiles.

Where the register comes from: first the paper's subject, if it has a picture in it (a neuron, a balance, an orchestra pit); if not, the setting of the data (a Kampala street, a Brussels press room, a 1990 concert hall, a kitchen table in 1997); if even that is thin, pick a register from the list that fits the kind of play and let the paper's world live inside it. Where the game is a translation, the translated world supplies the picture. When the paper's object can be drawn from the mechanism itself, drawing it is an option worth writing out: the drawing becomes the play screen, and the data are drawn, not illustrated. Comic means the register, not jokes and not a mascot; austere means the register, not the journal.

The memo declares the chassis before the build: the register and its family from the list; the palette (three to five colours, named); the type family (an embedded font is allowed, inlined as data so the file stays self-contained); the shape of the buttons; and the one visual rule that makes this game recognisably itself. A chunky outline with a hard offset shadow is one button style among many, not the house button.

What stays: every screen is looked at at phone width with the question "what would a stranger see here?"; pictures that need their captions are simplified; a few big things beat many small ones. A loud game that cannot be read on a phone has failed, and so has an austere one.

---

## 7. The design memo

Written in full and shown to the user before the build, as a record, not a question; the build follows immediately. Stop only if the user interrupts. Length scales with the paper's difficulty. Sections:

0. **Given** — what the user added at the opening question, or in the prompt. "Nothing added" is a complete entry.
1. **Paper** — citation, DOI, what was available.
2. **What the paper hands over** — model / estimate / argument, primary and secondary.
3. **The discovery, and its kind.**
4. **The core narrative** — one paragraph that almost anybody could follow.
5. **Who lives in the paper, and who could stand outside it** — the candidate players and what each controls.
6. **The aim and the verdict** — the aim as the sentence the player will read; the verdict as the end screen will carry it, in words.
7. **Three concepts** — each with position, format, controls, deliberation, discovery moment, sources of fun, replayability; the reckless one marked.
8. **The first five minutes** for the pick and the runner-up, each written as its advocate; then the pick's dullest minute.
9. **Playing it in numbers** — the table of ways of playing, and what it changed.
10. **The pick, and why**; runner-up and switch condition; what the reckless concept would have given if it was not picked.
11. **The shape** — the shape of play in a sentence and what in the paper asked for it; then rounds, screens, presets and their sources, order and reason, score or none.
12. **Controls, mechanism, feedback, moment** — named concretely for the pick.
13. **The look** — register and where it came from; palette, type, buttons, the one visual rule; what the player looks at on the play screen, how big, how many, what question each picture answers.
14. **What is cut.**
15. **Divergences and inventions** — clock, parameters, payoffs, presentation, each with its reason; and everything the game made up beyond the paper, each with what it is there for.

Then build. As the build goes, the memo gains the mechanism kind and claim boundaries (section 8), the calibration plan and its result (section 9), and a build log.

---

## 8. Mechanism level and claim boundaries

The game is true to the paper's story, and the About screen says, in plain words, what the game **demonstrates**, what it **assumes or invents**, and what the paper itself **establishes**. The three are not the same, and conflating them is the most serious failure this skill can produce. The floor is this: what the game says the paper found, in words, is true of the paper; what the game made up is listed on the About screen; nothing else binds. Because the game may be played in a world the paper never visited, the verdict states the paper's actual finding plainly, every time, so that the player leaves knowing what the paper found and not only what the game supposed.

Every mechanism is one of four kinds, declared in the memo and on the About screen:

- **Ported.** The game runs the paper's own model or algorithm. It demonstrates the model's behaviour; it assumes the paper's functional forms and whatever parameters were chosen for play; the paper establishes the theorems or simulation results, not that the world is like the model.
- **Reconstructed.** The game runs a constructed data-generating process that reproduces the paper's reported patterns — distributions, correlations, effect sizes. It demonstrates those patterns; it assumes everything the construction had to invent (the shape of the joint distribution, the individual-level process behind an average); the paper establishes the reported estimates and nothing finer.
- **Toy.** The game runs a model built to illustrate the paper's argument. It demonstrates that the argument *can* work as described; it assumes the toy; the paper establishes the argument's claims only to the extent it does, which the memo states.
- **Extended.** The game runs past what the paper ran: its explanation carried into conditions it never tested, or a world of the game's own built around its finding (section 3, "Play past the paper"). It demonstrates what could happen out there; it invents every functional form, number and rule the paper does not give, and gives roughly what the paper found wherever play passes through something the paper measured; the paper establishes those measured points and nothing beyond them. That the paper gives no functional form is a reason to invent one and say so, never a reason to drop the concept.

Two traps, named because reconstructed mechanisms fall into them easily:

- **Correlation is not causation.** A paper that reports a correlation does not license a game in which the player moves one variable and the other responds. If the player must have a lever, the mechanism is a toy and says so, or the lever is a selection the player makes (an experimenter choosing what to measure), not an intervention.
- **An average effect is not an individual response.** A treatment effect of 0.3 does not mean each person responds by 0.3. A game that shows individuals responding draws them from a distribution the paper constrains, and the About screen says that individual responses are constructed.

The kind bounds the writing inside the game: a ported game may say "in this model"; a reconstructed game says "in this reconstruction, built from the paper's data" — "in the data" only where actual observations are displayed; a toy says "under this game's assumptions" — never "if the argument is right", since an argument can be right while a particular toy of it is wrong; an extended game says "in this game's world" for what it invented and "in the paper" for what was measured. Preserve the paper's reported uncertainty wherever it matters to the lesson. A simulated outcome supplies no independent evidence for the paper's claim, and the game never implies that it does.

**What is the paper's and what is the game's.** A game's objectives, payoffs, scoring rules and constraints are the designer's, and so, in an extended game, is much of the world. They can produce findings of their own: a strategy that wins because of how the game scores, an optimum that sits where the builder's curve put it. That is allowed, and often it is the game. What is not allowed is to present it as what the paper found. For every discovery the game stages, the memo says whether it is the paper's or the game's, and the About screen says the same in plain words. Where something is presented as the paper's and it rests on an assumption the paper does not identify, re-run the mechanism under one or two other plausible assumptions: if it survives, the memo says so; if it does not, it is the game's, and is listed as the game's.

---

## 9. Calibration

Calibration is for the author, not the player. The player sees the story (section 3, "Numbers on screen"); the author sees the numbers, in one place, with their sources.

Every tunable scientific parameter and every gameplay parameter sits in one `CONFIG` block at the top of `mechanism.js`, each line tagged with its source or its design rationale (`// Table 4, median`, `// eq. 7`, `// read off Fig. 2b`, `// our choice: clock compression`, `// invented: what happens at odds the paper never ran`); mathematical constants, array indices and layout dimensions need not.

Numbers read off a figure, and numbers taken from a scanned or OCR'd PDF rather than typeset text, are tagged as such in the config block, and the author-note says so; for a paper older than about 1990, look for a transcription before trusting a scan, because OCR misreads digits and the calibration check would then test the mechanism against the wrong numbers.

The calibration plan says what the headless check will verify: against the paper's cited equations, known solutions or reported estimates, with explicit tolerances. Tests of our own construction alone establish nothing. In an extended game the check covers the points the paper measured; what lies between and beyond them is the game's, and is checked only for making sense. Exercise several random seeds and the boundary actions where they matter. If the check fails, fix the mechanism or revise the memo; never build on a mechanism that misstates the paper at its declared kind.

Rounded, qualitative numbers on screen are not a calibration failure. The mechanism carries 26.7; the screen says "about the same as an academic abstract". The config block is where the author finds the 26.7.

Where the game draws its rounds from a seed: the seed is visible and replayable; constraints on the draw only where an early failure would be unfair or a lesson could fail to appear, and no more (a floor, not a ramp); and the calibration check tests the draw's shape over hundreds of seeds, separately from the mechanism's patterns, which it tests on random parameters.

---

## 10. The build

In this order; do not skip to the skin.

1. **Mechanism, headless, and the only copy.** Plain functions, no DOM, in one file, `mechanism.js`, executable unchanged in Node and in the browser. All rules that affect outcomes live in this file — the model or data-generating process, scoring, aggregation, and every random draw; the interface only passes the player's actions in and displays what comes back. Run the calibration plan against this file in Node; record the result.

   This file is the single source of truth. The HTML is *generated* from it by a build script that inlines the mechanism verbatim; the game's own code never re-implements, copies by hand, or adjusts any part of the mechanism. The build script verifies, byte for byte, that the mechanism embedded in the published HTML is identical to the file the calibration check ran against, and fails the build otherwise. A change to the mechanism is made in the file, re-checked, and rebuilt — never patched into the HTML.

2. **Loop on placeholder graphics.** The play loop with boxes and numbers. Play it headlessly with a script that prints, after each action, what changed and where the player now stands. Read the printout as the stranger: did something visible change, did it say whether the action worked, was there a reason to think before it? Fix the loop before any skin exists.

3. **Skin.** Apply the look declared in the memo — the register, the palette, the type, the buttons, the one visual rule — and nothing from any other register. Do not fall back to a default look because the declared one is harder: a stock yellow, a stock display font or a chunky-outline button that the register did not ask for means the skin is not done. Numbers are drawn in the register too (a prompter, a scoreboard, a stamp, a jar), not typed into a card. Screenshot every screen at phone width (≈380 px) and look at each with the question "what would a stranger see here?" Simplify pictures that need their captions; make small things fewer and bigger. Every distinction the player must make by eye is checked with a second question: would someone who does not know it is there see it? The builder measures pixels; the player sees. A difference of a few pixels or one shade is not seen; two things that must be told apart differ in colour and in size, and in position where they can. A control and the thing it changes are on screen together at 380 × 700 without scrolling.

4. **Text.** Everything in this step is a test of the screen, not a list of sentences to print: a screen that answers every test in words is a page, and the player came to avoid pages. Say each thing once, in the picture where it can be said there, and cut until what is left is read. No decimals anywhere on screen; rough sizes in words. Nothing on any screen says how long the game takes. The start screen carries, before the aim, the two or three physical acts the player's hands will do, in the paper's own setting, and then the aim on its own line. The top of every play screen says, large, the one thing to do now and where the player is (which round of how many); after a move, the same line says what to do next. Before the help page is written, list every noun and verb the play screens use and the screen that defines each, and replace any word with no defining screen. Every rule that moves a number on screen is shown as a sum after the move, in the rule's own words. The final verdict comes first on the end screen, large, in words, before anything else. How to play is written last, from the finished screens. The About screen carries the memo lightly edited, the mechanism kind, the three claim-boundary lines, and the attribution: title, authors, journal, year, DOI, and "Game built from this paper; the paper is the authority where the two disagree."

5. **Self-review from screenshots.** Questions the builder answers from the screenshots alone, with the How to play page closed. Can the aim be stated in one sentence after reading only the start screen? Can the discovery be stated after reading only the top of the end screen? For every play screen: can a stranger who has never opened How to play say what to do here, and, on the screen after a move, what just happened and what it means? A screen that fails this is not finished, and the fix is on that screen, not on the help page. This is the builder's review. The cold reader (step 7) comes after it; neither is a person, real stranger testing is the user's to do, and the author-note says so (the author-note only, never the game).

6. **Full session in a browser.** Drive the final HTML through a real headless browser at phone width: a complete session with a plausible strategy, the help page opened and returned from mid-play, a retry, screenshots along the way; no errors, no horizontal scroll at 380 px, the discovery reachable. Screenshots alone do not establish that controls work. Session length is reported as an estimate until a person has measured it.

7. **A cold reader.** The builder cannot forget the rules, so the last check is made by somebody who never had them. Start a fresh agent with no context and wait for its report. Never start it as a background agent, whatever the tool's default is: a run that ends its turn with a reader still playing is not woken when the reader reports, and the game then sits undelivered until somebody writes. The run does nothing else while the reader plays, and if the only way to start a fresh agent is in the background, the run blocks on it with a waiting check until the report is in. Give the reader the finished HTML and nothing else: not the memo, not the paper, not the paper's title, not this document. It is told how to read before it starts: each sentence once and never again, nothing carried from one screen to the next, and nothing worked out; where it catches itself rereading, remembering an earlier screen or computing, it stops and writes that down as the screen's failure, and does not do it. It plays in a headless browser at phone width with How to play closed: the start screen, then one whole game to the verdict. It reads each screen as text and takes a screenshot only where the text leaves it unsure what it is looking at; a screenshot of every screen is what makes a cold read slow, and the words are what it is testing. Before each of its first few presses, and before any press that looks different from the one before, it writes what it thinks the press will do and what it is hoping for. After the press it writes what happened and whether that was what it expected. At the end it answers, from play alone: What was I trying to do? Where did each thing I gained or lost come from? Was there a press I had to think about, and which one? What did the game find out?

   Its report also lists every sentence it read twice, every word it met without a definition on that screen, and everything on a screen it had to look at closely to read (small type, a thin strip, a legend under a picture). Each of those is a defect of that screen, like a surprise about a rule. Read its report for surprises. A surprise about a rule (a gain it cannot explain, a choice it misread, how many things it was allowed to pick, a number that moved without a stated reason) is a defect of the screen where it happened. It is fixed on that screen, in more words if that is what it takes, and never by an answer in How to play. A surprise about the world, the outcome the paper found, is the game working. If the cold reader cannot name a press it had to think about, the game has no decision in it, whatever the memo says: go back to the numbers table (section 5) and the runner-up, not forward to delivery. If the first reader's report led to a change on a screen, a new cold reader, not the same one, plays the changed game once more; if it led to no change, the first read is the last. Two rounds at most; what is still open then goes into the author-note. The reports are kept as `cold-read.txt`. Where the session cannot start a fresh agent, the author-note says that this step was not done.

Hard constraints throughout: one self-contained HTML file; no external dependencies, no CDN, nothing fetched (an embedded font, inlined as data, is allowed); touch targets, no hover-only interaction; the player never reads a paragraph before acting; something visible happens on every action.

---

## 11. Feedback devices that work on a phone

Pick one or two; do not stack.

- **The fill** — a panel, jar, bar or grid of large cells fills as the choice takes effect. Shares, budgets, allocations.
- **The drop** — each decision drops a marker onto a ruler or histogram, coloured by what the player said; a pattern accumulates. Sorting, judgement, estimation.
- **The reveal** — the screen the player acted on is redrawn with the hidden layer on. Inference; the natural home of discovery.
- **The before/after** — two states side by side or on a slider: what the player set, what the paper's answer gives.
- **The race** — two or three large figures or bars whose relative size follows the player's choice. Competition, selection, treated against control.
- **The counter** — one number counting up or down after each action, in the aim's units.
- **The trajectory** — one line drawn over the rounds, with the paper's line appearing at the end.
- **The prediction round** — after exploring, the player is asked to predict a new case; accuracy is the yardstick. The natural close of a discovery game.
- **The bet and the card** — the player commits to a prediction, then the card turns. An opening or a close, never the loop.
- **One of your own** — a device the paper's world suggests and this list does not have. Name it in the memo.

Anti-patterns: a running point total; a tally as a verdict; a grid of tiny sprites; a dashboard of moving numbers; a metaphor on a button; a word the help page defines and the play screen uses cold; a thing the screen's words talk about that is not in the picture; an instrument whose verdict arrives as a stamp and a paragraph instead of being watched; a measure that moves before it is named; a picture that is beautiful and answers no question; a slider the player moves "to see what happens" with nothing at stake; a Yes/No button pair where the paper's variable has more than two values.

---

## 12. Writing inside the game

Plain, concrete, numbers only where they help and rounded to what the lesson needs. Match the substance of the paper; never quote it. Field terms only where the player must use them to act, defined in the same sentence. Greek letters stay in the paper. Explanation after discovery. Claims bounded by the mechanism kind (section 8). The register of the writing matches the look: a comic strip does not talk like a journal.

The title names the substance unless the Given asks for the author. An author title carries the author's name and either a thing from the game or what the player does, as a verb with the name after it; not the paper's subject. A title never suggests a setting, a number or a move: players take a number in the title as a hint and play it first. A substance title names a thing or an idea from the game and no author: no surname, no first author standing in for the others.

Every instruction is written so that an eight-year-old could follow it: short sentences; the things on screen named by what they look like (the teal line, not the diagonal); one verb for one action; and the result of a round said plainly by the game itself before any character comments on it. Adults need the handholding too.

---

## 13. Deliverables

- The game: one HTML file.
- `memo.md` — the design memo, with the mechanism kind, claim boundaries, calibration plan, calibration result and build log appended.
- `author-note.md` — three lines: what to look at first; where the config block is; what we were least sure about. Plus one line saying the game has had the builder's review and a cold read by a fresh agent, and has not been played by people. That line lives here and nowhere else: nothing in the HTML (footer, About, end screen) says who has reviewed, tested or played the game.
- `mechanism.js`, the single source of truth, with the build script that generates the HTML from it, the calibration check (`calibration.js`), its result (`calibration-result.txt`), the cold reader's reports (`cold-read.txt`), and the screenshots.
- No PDF. The paper itself is not passed on with the game; the memo and the About screen carry the citation, the DOI, and a link to where the paper can be read.

Where the files go, what the footer says, and whether anything is committed or published follow the house rules where the user called for them. Without them: put the files in one folder named for the paper, hand them over, and commit, push or publish nothing unasked. The reply ends by saying where the game is and how to open it.

---

## 14. Testing the skill itself

The skill is judged on a heterogeneous set: a theoretical model, a randomised experiment, a descriptive empirical study, a biological mechanism, a mathematical result, a conceptual argument. The question is whether players *do different things* across the six and whether the six *look like six different games*. If they converge on one position, one device or one chassis, the skill is prescribing a formula, and the fix is to loosen this document, not to add a rule to it.
