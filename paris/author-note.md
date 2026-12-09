# The Ones That Opened: note to the author (second build)

**Look at this first.** Play once taking the first site whose bar is above the line, and once opening only on a 9 or a 10. `?seed=17` fixes the sites and the dice.

**Where the numbers are.** The config block at the top of `mechanism.js`: `SITES_PER_YEAR` (5; with more than five the best rule at the first site becomes "10 only" and calibration fails), `SITE_WEIGHTS` (how often each street comes up), `SAVINGS_EUR`, `LEASE_EUR`, `PAYBACK`, `WRITER_T`, `STAR_PROJECTS`, `CLUB_FLOOR`. `python3 build.py` runs the calibration and rebuilds.

**Least sure about.**
- Money still carries a lot of luck. Over nine years the naive line is about even on average and the right line makes about €228,000, against a spread of about ±€430,000; right play ends ahead in about two games in three. The verdict splits judgement from luck.
- The rule "9 or 10, else nothing" is checked as optimal for a single year; with the game ending when the money runs out it is not re-derived for the whole nine years.
- A third of right-play years end with no restaurant. A player who plays it right can go three years without opening.
- The first site screen is long: three rule boxes above the guide, the buttons below the fold on a phone.
- The verdict is one long screen.
- No cold read and no human play on this build.

**Added 5 Dec.** The guide is now written by chefs and sommeliers who mirror the player (`MIRROR_START`, `MIRROR_NOISE`, `MIRROR_MIN` in the config; the rule is `mirrorNext`). Least sure about: whether a player notices or believes that the guide follows them; the size of the swings (one opening on a 5 can take the next edition from very rosy to nearly honest); and the long "You and the others" list on the verdict screen.
