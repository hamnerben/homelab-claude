---
name: pins-api-from-laptop
description: "From the laptop shell, reach the pins/ha-api at http://ben-hp-laptop.tail208b60.ts.net, not http://ben-hp-laptop (resolves to 127.0.1.1, nothing listens)"
devices: laptop
kind: how-to
---

Pins board API calls from a shell on the laptop: use `http://ben-hp-laptop.tail208b60.ts.net/ha-api/...`
(tailscale serve -> nginx :3010). The short name `ben-hp-laptop` from agents.md resolves to 127.0.1.1 locally and
fails (curl 000). The 127.0.0.1:3012 screenshot listener has no ha-api, so screenshots through it show
"can't reach home assistant" on the pins card. That's normal and doesn't mean HA is down (2026-12-14 false alarm).
Related: [[ben-reads-only-pins]].
