---
name: claude-resume-hosts-chat
description: "Don't restart claude-resume.service from a /claude/ chat run - that service is the parent of the running Claude session"
devices: laptop
kind: fact
---

The /claude/ chat page (claude-resume/chat.html, the MTHER/aero chat) runs Claude as a child of
`claude-resume.service` (user unit, server.py on 127.0.0.1:3018). Restarting that service kills the
session doing the work. Check `pgrep -P <server pid>` first; if the chat is the parent, leave the edit
for the next restart and tell Ben (`systemctl --user restart claude-resume` when no chat runs).

**Why:** found 2026-11-21 while adding the aero voice; restarting would have ended the run mid-batch.
**How to apply:** any server.py change in claude-resume. Related: [[board-batches]].
