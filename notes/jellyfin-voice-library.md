---
name: jellyfin-voice-library
description: "Uploaded sound files go to a private Jellyfin library \"voice\" (hidden login voice); Jellyfin 10.11 playlists are visible to every login, so never use them for private media"
devices: laptop
kind: fact
---

Since 2026-12-14, sound files uploaded in saved media's audio mode go to /srv/media/voice (mode 2770; Jellyfin path
/mnt/media/voice), library "voice". Since 2026-12-16 ONLY the hidden login "memo" sees it (it was the "voice"
login, renamed; Ben chose its password himself in chat). Ben took it off hamnerben: don't add it back. Not guest. hamnerben and guest got EnableAllFolders=false with their libraries listed, so **a new Jellyfin library must be added to
their EnabledFolders by hand** or they won't see it. The old random starting password in ~/.config/jellyfin-voice/new-user.json is no longer in use (never print it).

Ben didn't want to switch Jellyfin logins, so the clips also play on the saved media page (audio mode, "voice
messages" list). Only the Tailscale login in cobalt/saver-data/voice-owner.txt (Ben's) gets that list and the
upload button. nginx sends X-HL-Login to the saver for /save/.

Memo convention (Ben picked it 2026-12-15): everything lives in the file's own tags, nothing beside it in the
homelab. Title = "YYYY-MM-DD <title>", date tag = the date, comment = the Obsidian note's obsidian:// link
(vault name + path in the vault, from Obsidian's "Copy Obsidian URL"), lyrics = what's said (+ <song>.txt for
Jellyfin). The page's edit button rewrites the tags and renames the folder and file.

**Why:** Ben wanted voice messages viewable only after typing a password. Tested with a real voice login:
Jellyfin 10.11.5 lets any login list and open any user's playlist, even across library limits. That's why
the "saved voice" playlist was dropped.

**How to apply:** don't put private media on playlists. Keep library access lists in mind when adding libraries.
Before deleting anything in /srv/media/voice, list it first: on 2026-12-14 Ben's real upload "crusp" was lost
next to a test clip. See [[ben-reads-only-pins]].
