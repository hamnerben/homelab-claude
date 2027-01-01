---
name: board-line-replies
description: "How Claude writes on board lines: tags added at the end (@question with [choices], @claude); no @reply; questions go on the response pin, not on the asks"
devices: laptop
kind: rule
---

A board line is one conversation; tags are only ever ADDED at its end, in the order things were said:
` @question: <question> [choice] [choice]` (line `- [?]`; Ben picks or types, the board adds ` @answer: ...` and
turns the line back to `- [ ]`), and ` @claude: <text>` (Claude says something back that needs no answer; line
stays `- [ ]`). The board shows the earlier rounds as chat bubbles. Do NOT use ` @reply:` (no longer shown).

Since 2026-11-22 questions are NOT put on the kanban asks themselves: they go on the "Claude Response Here" pin
as their own line, and the ask only becomes a bare `- [?]` (see [[board-questions-answer-on-pin]]). Old asks that
still carry `@question:`/`@answer:` keep working.

**Why:** Ben, 2026-11-21: Claude writes to the pins only with questions (faded reply text over finished lines was
confusing). 2026-11-22: he wanted the whole back-and-forth in one place, the response pin.
**How to apply:** tick finished asks [x] with just @done; report on the response pin. Format is in
homepage/pins/agents.md. Related: [[board-batches]].

Write questions short and plain: ONE question, no status report inside it, no square brackets except the choices
at the very end (mid-sentence brackets look like buttons but aren't), 2-4 short choices. Ben found a long question
with a status report and inline [brackets] confusing (2026-11-21). No "review" state: ask a question to get
something checked.
