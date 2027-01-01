---
name: red-string-mapping-tool
description: "When Ben must say how two sets of things relate (themes to skins etc.), make a red string map instead of asking in text"
devices: laptop
kind: how-to
---

Red string (`~/homelab/homepage/redstring`, at `/redstring/?map=<id>`, pins cap only) is Ben's phone tool for
mapping questions (built 2026-11-24, his name pick). To ask one: write `maps/<id>.json` (title, ask, rule
"1:1"|"1:n"|"n:1"|"n:n", optional `directions` {both, lr, rl} texts, left/right {label, items [{id, label, group}]},
starting `links` [{a, b, dir}]), add it to `maps/index.json`, put the link on the response pin. His answer saves to
`/pins/files/redstring-<id>.json` (read it with curl on the tailscale host name). He wants it kept very lightweight.
Related: [[ben-reads-only-pins]], [[board-questions-answer-on-pin]].
