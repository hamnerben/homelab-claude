---
name: obsidian-vault
description: "Ben's Obsidian vault \"Records of Ben\" on the laptop (Obsidian Sync); notes link to their day with `day: '[[YYYY-MM-DD]]'`; only read titles + metadata"
devices: laptop
kind: fact
---

Vault: ~/Documents/Records of Ben (snap Obsidian on the laptop, synced with Obsidian Sync, which only runs while
the app is open). Daily notes = journal, in "001 - Journal", named YYYY-MM-DD, template "004 - Templates/journal
entry" (Templater folder templates; generic notes use "004 - Templates/File.md").

On 2026-12-15, at Ben's request, the property `created_(text)` was renamed to `day` in 154 notes and in File.md.
It holds `'[[YYYY-MM-DD]]'`, the backlink to the daily note. `created` stays a date property. Backup taken first:
~/Documents/Obsidian backups/Records of Ben 2026-12-15 before day rename (verified: only that one line changed).

Audio recordings (built 2026-12-15): the saver writes one note per recording into "Audio Recordings" of the
Obsidian Headless copy /srv/apps/obsidian-sync/vault (container obsidian-sync, its own Sync device "homelab",
config sync off; Ben logged in himself), NOT the laptop app's folder (mounted in the saver at /notes; Templates mounted read-only) from "004 - Templates/Audio Recording.md" ({{day}} {{time}}
{{title}} {{memo}} {{update}} {{lyrics}}). It's written once and never touched by later memo edits. The note's
`update lyrics` link opens saved media, which asks once, then copies the note body into the memo's lyrics.
Templater does NOT stamp templates onto notes written from outside (tested).

**Why:** Ben asked to keep his note contents out of the AI's context: read only titles and metadata blocks.
Voice memo notes (in planning) should use `day`, `time`, `topics`, `medium: voice memo`. See [[jellyfin-voice-library]].

**How to apply:** back up the vault before any bulk edit. Verify with a file-by-file diff against the backup.
Never print note bodies.

Recording names: Ben decided (2026-12-15) the Obsidian note name is the one place to rename a recording (date first); the saver follows it via the shared `recording: rec-...` id (episode_id tag).
Recording text: the note body is the one place for lyrics too; the saver copies it in after 5 quiet minutes (never an empty note). Note field for the page link is `audio:` (was memo:, renamed 2026-12-15).
