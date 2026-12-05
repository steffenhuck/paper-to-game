# The Clever Chart: note to the author

**Look at this first.** Play Sandy Point once withholding the chart on day 1 and holding your nerve on day 26, and once printing it on day 26 when the carts are loud and poor. Then the cove with the chart. `?seed=17` fixes the dials and the dice.

**Where the numbers are.** The config block at the top of `mechanism.js`. The contest is the paper's (`FIXED`, `PRIZE`, `COST`, `X_MIN`, `X_MAX`); the habits' speeds and the switching rule are ours (`BR_SPEED`, `IM_NOISE`, `MATCH_PROB`, `WCLR_STEP`, `ASP_RATE`, `SWITCH_BASE`, `SWITCH_GAIN`, `STUBBORN_SD`, the `START_*` and `PICK_*` shares); the game's own stretches are `STRETCHES`, `TIDES_WEEKEND` (the Regatta month), `TIDES_COVE`, `COVE_START`, `ADOPT_ON_CHART` and the floor `SANDY_FIXED_HABITS`. `python3 build.py` runs the calibration check and rebuilds the HTML; `node numbers.js` reruns the table of ways of playing.

**Least sure about.**
- The two-tier model is ours. It reproduces the phase means and the earnings of both arms, but the learning-phase mean for NoInfo sits at 1.89 against the paper's 2.22: our carts drop imitation a little faster than your subjects did.
- About one chart-less summer in fourteen never escapes the poor spell in the model (a stubborn imitator keeps the pair high and the aspiration adapts downward). The paper's long-run standard deviation says some pairs stayed high; whether that many is a guess. The verdict reads the outcome rather than assuming it, and the twin beach is an average of sixty runs so the comparison does not hang on one draw.
- What carts do when the chart appears or goes mid-summer is invented (80% take it up at once; a best-replier whose chart has gone holds its dial). The game's second-best summer path, chart for 25 days then off, follows from that invention; it is labelled as the game's own.
- The Regatta month's margin is modest (about 39 against 30 a day) and noisy with random starting dials; a player can draw a month where the chart-less carts happen to recover.
- The cove unravels on most seeds with the chart but not all (one in five carts does not take the chart up at once, and a pair with one holdout can stay quiet).
- A third Gazette that prints each cart's own takings only (the zero-knowledge world of your earlier work) was cut: in the model it reaches sharing without the poor spell and would make the paper's own baseline a dead option. It is one line in `startHabit` if you want to try it.

- Both cold readers called the two strips thin and unreadable on a phone, with no side scale. They show shape only; the numbers are in the table, the jars and the summary. A side scale or a taller strip would help if you have the room.
- A cart that holds its dial when the chart goes, then starts nudging a hundred days later, moves "for no stated reason" (reader 2). The cause is the switching rule; the screen gives only the cart's quote.

The game has had the builder's review and two cold reads by fresh agents (`cold-read.txt`), and has not been played by people.
