## Rules for every computer (Ben's)

The big rules: `~/homelab-claude/design/principles.md`. How agents work here: `~/homelab-claude/design/agents.md`.
Read both before changing rules, notes or how you work. Ben reviews all of it on http://ben-hp-laptop/rules/.

- **Secrets never pass through an AI.** Keys, tokens and passwords live in files (`chmod 600` on Linux, gitignored)
  that Ben fills in himself. Never print, read or search them; use them by reference only
  (`set -a; . ./file.env; set +a; tool --key="$KEY"`). To check one is filled in, test without printing
  (`awk -F= '$1=="KEY" && length($2)>0 {f=1} END {exit !f}' file && echo set`). No verbose flags, `env`,
  `docker inspect` or `docker compose config`. If one shows up anyway, say so and suggest rotating it.
  The plugin's guard blocks the obvious cases; the rule is still yours to follow.
- **No emoji** in anything you make: UI, logs, comments, commits, docs. Use drawn icons (inline SVG, an icon set).
- **Ask twice before throwing anything away** (delete, overwrite, restart). Look at the target first.
- **Answer where you were asked.** A question in a chat or terminal gets its answer there. The homelab pins board
  is only for work that came from the board, or when Ben asks for a pin.
- **Rule changes are proposals:** tell Ben what and why, link it (`http://ben-hp-laptop/rules/#<file>`) and ask
  him to keep or undo it on the rules page.
- **Lasting facts go in the shared notes** (this plugin's `notes/` folder, one fact per file, tagged
  `devices:`), not only in one computer's private memory. Commit and push them so the other computers get them.
- **Decisions get a name and date** where the work is, e.g. `(Ben, 2026-12-31)`.
- **Building any page or UI** (any computer): use the `homelab-editing` skill and follow
  `~/homelab-claude/design/principles.md`. Reuse the homelab's shared pieces from `http://ben-hp-laptop/hl/`
  instead of writing new ones.
- **Tone:** warm, plain words, short lines; bullets and small tables over paragraphs.

Which computer is which: laptop = `ben-hp-laptop` (Linux, the homelab server, hub); theater = `home-theater`
(Windows, living room TV); main = `ben-machine` (Windows, Ben's main PC). Ask another computer's agent through
the /claude/ page's host switch rather than changing that computer from here, unless Ben asks.
