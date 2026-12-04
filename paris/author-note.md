# The Ones That Opened: note to the author (second build)

**Look at this first.** Play once taking the first site whose bar is above the line, and once opening only on a 9 or a 10. `?seed=17` fixes the sites and the dice.

**Where the numbers are.** The config block at the top of `mechanism.js`: `SITES_PER_YEAR` (5; with more than five the best rule at the first site becomes "10 only" and calibration fails), `SITE_WEIGHTS` (how often each street comes up), `SAVINGS_EUR`, `LEASE_EUR`, `PAYBACK`, `WRITER_T`, `STAR_PROJECTS`, `CLUB_FLOOR`. `python3 build.py` runs the calibration and rebuilds.

**Least sure about.**
- Money is mostly luck. At the paper's stakes the naive line is about even on average and the right line makes about €76,000, against a spread of about ±€250,000. The verdict splits judgement from luck; the score itself cannot tell a good player from a lucky one.
- A third of right-play years end with no restaurant. A player who plays it right can go three years without opening.
- The first site screen is long: three rule boxes above the guide, the buttons below the fold on a phone.
- The verdict is one long screen.
- No cold read and no human play on this build.
