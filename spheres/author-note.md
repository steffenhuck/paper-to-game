# The Clockwork Couple — note for the authors

1. Look first at `screenshot-bench-page2-miss.png` and `screenshot-bench-page2-kept.png`: your Lemma 2 and your eq. (2) on one bench. With the kitchen open the clockwork husband goes from 1 h 30 to 3 h 00 when her pay rises; with it closed he does not move. Then `screenshot-end-kept-full.png`.
2. Every number is in the `CONFIG` block at the top of `mechanism.js`, the only copy of the mechanism, each line with its source. Edit, run `node calibration.js` (50 checks), then `python3 build.py`, which refuses to finish if the embedded mechanism differs from the file.
3. Least sure about: (a) the hours by household type are read by eye off Figure 2, and the baby page adds Figure 6C's change to them; exact means would be better; (b) page 2 raises her wage rather than imposing the mandate, and an open kitchen at equal wages is a tie the model does not resolve; the game splits it evenly and says so; (c) "practice" and "custom" for productivities and disutilities; (d) the male-breadwinner wife is interior (6 h housework, 4 h paid work at half his wage), not at your corner h = 1; (e) gardening is folded into FIX.

This game has had the builder's review only: screenshots and a scripted browser session at 380 × 700. It has not been played by strangers.
