---
name: board-is-provenance
description: Finished kanban pins/lines are the source of truth for homelab docs; never delete them; docs/from-the-board.md is compiled from them
devices: laptop
kind: fact
---

Completed pins and ticked `[x] ... @done(...)` lines in the pins board's "homelab kanban" group are the
provenance record of what was built and when. Never delete completed pins or archived lines (only the
user's own delete or a pin's `until` removes one). `docs/from-the-board.md` is a documentation file
compiled from them; the plan (2026-11-21) is a Claude run every few days that recompiles it. The first
version was an explicitly rough draft.

**Why:** the user wants the board's history to feed unified documentation instead of being thrown away.
**How to apply:** when cleaning up the board or touching archive/expiry code, keep finished items;
when asked to update docs, start from the finished board items, and where board and code disagree, trust
the code. Related: [[board-questions-answer-on-pin]].
