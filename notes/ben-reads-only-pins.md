---
name: ben-reads-only-pins
description: "Pins only for board work or when asked; /claude/ chat answers stay in the chat (Ben, 2026-12-31)"
devices: all
kind: rule
---

When Ben asks something in the /claude/ chat, answer in the chat only. Do NOT also make pins or [?] lines on the
board for it. Use the pins board only when the ask came from the board (answer there) or he asks for a pin.

**Why:** 2026-12-31 a chat-asked security scan got a to-do pin; Ben: "i dont want you to use them for everything
like this". The rule came from a line in claude-resume/server.py's chat prompt (removed that day). The older rule
(2026-11-21, "he reads only pins") still holds for work that comes FROM the board.
**How to apply:** chat ask → chat answer. Board ask → board answer, see [[board-questions-answer-on-pin]],
[[board-line-replies]].
