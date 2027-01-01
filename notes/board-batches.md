---
name: board-batches
description: Work the kanban board in batches - finish every line read at startup before taking lines added later
devices: laptop
kind: rule
---

When working the "homelab kanban" pins board, the open lines read at the start of the session are one batch.
Finish the WHOLE batch before processing anything added to the board afterwards: each line ends [x] (done),
[/] (part done) or a bare [?] (you need him: the question itself goes on the "Claude Response Here" pin, per
[[board-questions-answer-on-pin]]). Lines he wrote back on (on that pin: `- [ ]` ending in "@answer: ...") belong
to the next batch. Only then re-read the board and take the new
lines as the next batch.

**Why:** the user keeps adding lines while a run is going (2026-11-21); picking them up mid-batch left earlier
lines half-handled and made the run hard to follow.
**How to apply:** note the batch at startup; if new lines appear while working, leave them until the batch is
closed out, then start the next batch. The /claude/ start page prompt (claude-resume/start.html) says this too.

**Scope:** the ungrouped "Claude" pin (link to /claude/, uid 60bb893c...) also holds asks for Claude; read its open
lines with the kanban group (missed it on 2026-12-05 until Ben pointed it out).
