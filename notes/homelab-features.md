---
name: homelab-features
description: "What Ben's homelab offers at a glance; full catalog is the Apps table in ~/homelab/README.md"
devices: all
kind: fact
---

Ben asked (2026-12-30) that I remember his homelab features. The source of truth is the Apps table in
`~/homelab/README.md`; re-read it before answering, since apps get added often.

Headline features (as of 2026-12-30), all on ben-hp-laptop, reached via the dashboard http://ben-hp-laptop/:
- Media: Jellyfin + *arr stack + Seerr, slskd + Inbox for music/audiobooks, Audiobookshelf, BookOrbit ([[bookorbit-owns-books]])
- Saving: cobalt + Saved media page (/save/), voice recordings into a private library ([[jellyfin-voice-library]]) + Obsidian notes ([[obsidian-vault]])
- Life: Actual Budget, Immich photos, File Browser (/drive/), Home Assistant (HAOS VM)
- Fun: Game room (poker, blackjack, drawing wall, Jimmy), Delvers ([[delvers-game-project]]), Valheim server + Discord bot, Pixel art, Visualizer
- House: NFC cards play music on readers ([[the-pi-is-mediabox]] is a separate project), home theater PC ([[home-theater-pc]])
- Running it: Admin page (network, security, roles, server), Security page with Funnel switch, network watchdog, Reports, Red string maps ([[red-string-mapping-tool]])
- Claude: pins board ([[ben-reads-only-pins]]), /claude/ chat + claude-resume links ([[claude-resume-hosts-chat]])

**Why:** he wants me to know what already exists so I reuse and connect features instead of rebuilding.
**How to apply:** when a request touches one of these, build on the existing app; check README for anything newer.
