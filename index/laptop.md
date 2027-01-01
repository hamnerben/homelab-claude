## Shared notes for this computer (laptop)

One fact per file in ~/homelab-claude/notes/. Read a note when it is relevant; the line alone is a hint.

- notes/ben-reads-only-pins.md: Pins only for board work or when asked; /claude/ chat answers stay in the chat (Ben, 2026-12-31)
- notes/board-batches.md: Work the kanban board in batches - finish every line read at startup before taking lines added later
- notes/board-is-provenance.md: Finished kanban pins/lines are the source of truth for homelab docs; never delete them; docs/from-the-board.md is compiled from them
- notes/board-line-replies.md: How Claude writes on board lines: tags added at the end (@question with [choices], @claude); no @reply; questions go on the response pin, not on the asks
- notes/board-questions-answer-on-pin.md: ALL talk with Ben on the kanban board is on the "Claude Response Here" pin, one line per subject; he writes back on the line, answer on the SAME line with @claude:
- notes/bookorbit-owns-books.md: BookOrbit is the main reader and writer of the ebook library; Jellyfin is just another reader
- notes/claude-resume-hosts-chat.md: Don't restart claude-resume.service from a /claude/ chat run - that service is the parent of the running Claude session
- notes/delvers-game-project.md: Ben's couch co-op dungeon game idea (working title Delvers) - Godot, split screen, controllers, played in the browser from the homelab (/delvers/, https :9002); design page lives in ~/delvers/design
- notes/home-theater-pc.md: The home theater device is a Windows PC, Tailscale node `home-theater` (100.70.252.76), NOT ben-machine; plan to run a second Claude there managed from the dashboard
- notes/homelab-features.md: What Ben's homelab offers at a glance; full catalog is the Apps table in ~/homelab/README.md
- notes/jellyfin-voice-library.md: Uploaded sound files go to a private Jellyfin library "voice" (hidden login voice); Jellyfin 10.11 playlists are visible to every login, so never use them for private media
- notes/nfc-restart-after-server-edit.md: nfc.service runs nfc/server.py from a read-only bind; edits don't take effect until the service restarts
- notes/nginx-template-bind-mount.md: homepage-proxy mounts default.conf.template as a single read-only file; sed -i breaks it until the container restarts
- notes/obsidian-vault.md: Ben's Obsidian vault "Records of Ben" on the laptop (Obsidian Sync); notes link to their day with `day: '[[YYYY-MM-DD]]'`; only read titles + metadata
- notes/pins-api-from-laptop.md: From the laptop shell, reach the pins/ha-api at http://ben-hp-laptop.tail208b60.ts.net, not http://ben-hp-laptop (resolves to 127.0.1.1, nothing listens)
- notes/red-string-mapping-tool.md: When Ben must say how two sets of things relate (themes to skins etc.), make a red string map instead of asking in text
- notes/the-pi-is-mediabox.md: "the pi" = Raspberry Pi 4 "mediabox" (ssh mediabox = media@ over Tailscale), not the HP laptop; its "phone hub" is cardbox; architecture in /srv/README.md on it
- notes/pi-on-hold.md: The Pi (mediabox) is on hold (Ben, 2027-01-01): leave it alone, no syncing shared files to it, no asking
