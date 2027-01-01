---
name: board-questions-answer-on-pin
description: "ALL talk with Ben on the kanban board is on the \"Claude Response Here\" pin, one line per subject; he writes back on the line, answer on the SAME line with @claude:"
devices: laptop
kind: rule
---

**PAUSED (seen 2026-12-05):** the pin's first line says "Until further notice claude, please do not put any
responses in this pin anymore". While that line is there, write nothing on it; report on the ask's own line instead (` @claude: ...`, or `- [?]` +
` @question: ...`), as done on the "Claude" pin 2026-12-05.

When working the "homelab kanban" pins board, everything said between Ben and Claude lives on the
"Claude Response Here" pin (group homelab kanban/Claude), one UNTICKED checklist line per subject, under the
"claude response below" header line (also answer in the terminal):

- an answer / report: `- [ ] Q: <the ask, short> -> <answer>` (he ticks it once read; it then archives).
- a question about an ask: `- [?] Q: <the ask, short> @question: <question> [choice] [choice]` on that pin, and
  the ask's own kanban line just becomes `- [?]` (nothing added to it; its box takes him to the pin).
- Ben can write back on every open line there (the board shows the line as a chat). A line that is `- [ ]` and
  ENDS in ` @answer: ...` is waiting for Claude and belongs to the next batch: do it, then ADD
  ` @claude: <answer>` to the end of that SAME line (or `- [?]` + ` @question: ...` if a choice is needed).
  Never start a second line for the same subject; never remove or reorder earlier tags.
- Never tick lines on that pin, or its header line.

**Why:** Ben reads and ticks answers on the board from his phone/TV (2026-11-21). On 2026-11-22 he wanted to
write back on an answer without the back-and-forth being spread over the ask line and the response pin, and
chose "one line = one conversation, on the response pin" (questions moved there too).
**How to apply:** update the pin on a fresh copy (he may be editing it), change only your lines, and re-check
your marks at the end. Format details: homepage/pins/agents.md. Related: [[board-line-replies]],
[[board-batches]], [[ben-reads-only-pins]], [[board-is-provenance]].
