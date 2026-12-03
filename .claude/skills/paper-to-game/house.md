# Paper to Game — house rules

Read only when the prompt, or the answer to the opening question of `SKILL.md`, carries the initials **SH**. `SKILL.md` is the method and is the same for everybody; this file holds what belongs to this repository (steffenhuck/paper-to-game) and governs wherever it speaks.

## Two more questions

Asked together, straight after the initials are seen and before the paper is opened, and skipped where the prompt or the answer already settles them ("SH, mine, author title, no ideas" gets no further question; one that settles only the first gets only the second). In a Code session, ask with the question widget so the answer is a tap.

1. **Is this one of yours?** Yes: the game carries Steffen's signature (below). No: it is a gift for someone else; the footer is the one line *Built from the paper.*, with no signature, and the recipient's name, if given, goes in the author-note.
2. **Should the title name the author, or the substance?** Author: the title carries the author's name and a thing from the game. Substance: the title names a thing or an idea from the game and no author at all, so no co-author is left out. If this goes unanswered, a game of Steffen's names the author and a gift names the substance.

Any ideas for the game were already asked for by the opening question of `SKILL.md` ("Do you want to add anything?"); they are not asked for again. The memo's *Given* records all the answers; "Mine, author title, nothing added" is a complete entry.

## Signature, footer and counter

- **A gift** carries, in the same footer position on the start and end screens, the one line *Built from the paper.* and nothing else. No word about betas, reviews or testing anywhere in the file.
- **A game of Steffen's** carries his signature there instead: `<footer class="sig"><a href="https://steffenhuck.github.io/">steffen huck</a></footer>` at the bottom of the start screen and the end screen, lowercase italic, muted, in the game's text face.
- **Every game, gift or not,** carries the counter script in the head, after the title, so that the games' reach can be seen: `<script data-goatcounter="https://steffenhuck.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>`. It is invisible to the player.

## Titles

Author titles in this house look like *Einstein's Flower Merchant*, *Watson's Cardboard*, *Cantor's Bargain* (the name and a thing from the game) or *Burn Bright with Jevons*, *Test It Like Turing* (what the player does, with the name after it).

## Where the files go

One folder per paper, `<slug>/`, in the repository root:

- `<slug>/<name>.html`, `<slug>/memo.md`, `<slug>/author-note.md`, `<slug>/mechanism.js` with the build script, `calibration.js`, `calibration-result.txt` and the screenshots. (Older folders use the names `fidelity.js` and `fidelity-result.txt`; leave them.)
- `<slug>/row.md` — one line, the game's row for the README's games table, in the table's format: `| **Title** | Paper, as the other rows cite it, then two or three sentences of what the player does | [play](https://steffenhuck.github.io/paper-to-game/<slug>/<name>.html) · [memo](<slug>/memo.md) |`. The README itself is not edited: a workflow rebuilds its table from the `row.md` files after every merge to `main`, so builds running at the same time never touch the same file.
- The paper is read from `inbox/`, which git ignores, and never goes into the repository; it is deleted from `inbox/` when the build is done.
- If a folder for the same paper already exists, this is a rebuild: the previous game and memo move into `<slug>/previous/`, the new build replaces the folder's contents and rewrites `row.md`. No second folder for the same paper. The new game is designed from the paper, not from the previous memo.

## Publishing

Commit and publish. In this repository the run is not finished until the game is on `main`, and the request for a game is the request to publish it: no further permission is needed for any step here. Push to `main` directly if the environment permits. If it does not, push the branch and open the pull request yourself, in the same run, without asking: the repository merges pull requests from `claude/…` branches automatically, and a branch without a pull request never merges. Then wait for the merge and check the live page before reporting its link as playable; where that is not possible, label the URL as intended and not yet confirmed live. If access or deployment fails, deliver the files in the reply, record the blocker, and mark publication incomplete. The reply ends with the play link, so labelled, and the folder link.
