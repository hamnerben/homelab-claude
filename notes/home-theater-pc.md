---
name: home-theater-pc
description: "The home theater device is a Windows PC, Tailscale node `home-theater` (100.70.252.76), NOT ben-machine; plan to run a second Claude there managed from the dashboard"
devices: all
kind: fact
---

- The home theater device is a Windows PC on Tailscale as `home-theater` (100.70.252.76). It is NOT `ben-machine` (100.113.217.58, a different Windows PC; both show 10.0.0.168 as their Tailscale endpoint, which misled me).
- SSH works: `ssh home-theater` (user `admin`, key ~/.ssh/id_ed25519_home_theater, PowerShell, Tailscale-only firewall rule). The everyday account is `livingroom`.
- Built 2026-12-08: shared engine claude-resume/chatcore.py; NFC cards app (reader `living-room-beep`) relays it via nfcagent/claudehost.py; chat page at /claude/h/theater/chat/ with a laptop/theater switch; TV launcher (C:\Users\livingroom\TvLauncher\tiles.js, backup .bak-20261208) has a "claude" tile.
- Goal (2026-12-08): run a Claude instance on the theater PC; the dashboard's Claude page (claude-resume) gets a host switch [Laptop] [Theater] with online dots, and a tile showing both. Laptop server proxies to the theater one so current browser permissions still apply.

**Why:** Ben wants to manage the theater Claude from any permitted browser, alongside the laptop one.
**How to apply:** for "theater"/"home theater" requests use `ssh home-theater`, never ben-machine. Related: [[claude-resume-hosts-chat]].
