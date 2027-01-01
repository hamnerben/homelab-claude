---
name: delvers-game-project
description: "Ben's couch co-op dungeon game idea (working title Delvers) - Godot, split screen, controllers, played in the browser from the homelab (/delvers/, https :9002); design page lives in ~/delvers/design"
devices: laptop
kind: fact
---

On 2026-11-24 Ben asked for research and mockups for a Barony-like, top-down (Pokemon-style 3/4 view), pixel-art,
split-screen dungeon crawler played with controllers (not phones). He said it does NOT need to be hosted in the homelab like the game room games.

- Design page: `~/delvers/design/mockups.html` (self-drawing pixel mockups: join screen, 4P/2P views, HUD, pack,
  map, items, enemies, generated floors, prefab rooms, build plan). Uploaded to the pins board as
  `pins/files/20261124-delvers-game-mockups.html`, pin "Delvers: dungeon game plan + mockups" (group "Delvers game").
- Plan: Godot 4.7, base res 480x270 (each 4-way view 240x135), 16x16 tiles, steps 0-7 (setup, split screen, dungeon gen, ...).
- Names are original (Warden instead of Barony's Minotaur, Gloop etc.); keep it an original game, not a Barony clone.
- 2026-11-24: Ben said "keep going", so steps 0-2 were built in ~/delvers (Godot 4.7.2 installed to ~/.local/opt/godot,
  symlink ~/.local/bin/godot). Tested headless with xvfb + --fake test players; NOT yet tested with real controllers.
  Repo is git-initialized but nothing committed (he hasn't asked for commits).
- Later the same day Ben asked to keep going: step 3 (combat: RT swing, slime + skeleton AI, downed/revive,
  game over) built and bot-tested. Then step 4 (loot: chests, pack, hotbar, equip, unknown potions/scrolls, bow).
- 2026-11-25: Ben chose a WEB build hosted on the homelab so he can play on any device and keep asking for changes.
  Play at https://ben-hp-laptop.tail208b60.ts.net:9002/delvers/ (Godot web needs https; the :443 https is Actual Budget,
  so Ben added tailscale serve --https=9002 -> 127.0.0.1:3010 = the dashboard nginx). nginx `/delvers/` serves
  ~/delvers/build/web (bind mount in homepage/docker-compose.yml).
- **After every change to the game, run `~/delvers/publish.sh`** (headless web export, no threads; keeps the mounted
  folder) and tell Ben to refresh. Web templates only are installed in ~/.local/share/godot/export_templates/4.7.2.stable.
- Headless browser test: docker zenika/alpine-chrome:with-puppeteer with `--network host`, URL http://localhost:8000/delvers/
  (localhost counts as secure; the tailnet http address fails the secure-context check).
- 2026-11-26: Ben's new direction notes (overworld, Pikmin-like minions, base, resources, new controls X/Y/B, apocalyptic
  cartoony theme) saved to `~/delvers/design/notes-overworld-minions-base.md` (copy on pins files
  `20261126-delvers-design-notes.md`). Ben will pin character re-theme inspiration; asked him to pick a bench name.
- 2026-11-26 (later): big rework built: overworld (scripts/overmap.gd, 288x320, BMO-meadow art from
  tools/make_world_art.py), Ice Kingdom behind the Great Gate, Pikmin-style minions, base (Tinker Table, Muncher,
  fabricators, Minion Workshop), profiles + save (user://delvers_save.json), new controls. Classes are ORIGINAL takes on
  his Adventure Time pins (don't copy the show's characters). Tuning lives in scripts/econ.gd. Backup of the old
  dungeon-only version: ~/delvers-backups/delvers-before-overworld-20261126.tgz. Trams and truck done later that day (see below).
  Web test: mount the puppeteer script at /usr/src/app/t.js in the zenika image (its node_modules live there).
- 2026-11-26 (evening): trams + truck built. scripts/truck.gd (drivable, 2 riders), tram stops in OverMap.STATIONS
  (broken ones are "tram" work sites), menus "tram"/"truck", save keys "trams"/"truck". Test flags: --truck [--stay],
  --tram=<id>, --alltrams, --fixstop=<id>, --menu=tram. Pins API from here: use http://ben-hp-laptop.tail208b60.ts.net
  (short name refuses on this box), needs the sandbox off.
- 2026-11-26: phone play: scripts/touch.gd (on-screen pad, device Pads.TOUCH = -2, shows on first touch, switches to
  fractional stretch), head_include meta tags for home-screen full screen. Test flag --touch (fake taps).
- 2026-11-26 (night): hold-LT call circle (hero.gd calling/call_t, CALL_* consts; full map recall at 4s), minion dots
  on the map, 8-bit audio: tools/make_audio.py -> art/music/*.ogg + art/sfx/*.wav, autoload Sfx (scripts/sfx.gd;
  Sfx.play, Sfx.music, main.sfx_at for world sounds). Test flag --call=S. Asked Ben if standing still while calling is OK.
- 2026-11-26 (late): per-hero stash (hero.stash/bag, saved in profiles; main.stash = shared key shards only; save
  version 2 migrates old shared stash into each hero), mined resources drop as loot and must reach the fort
  (heroes carry in hero.bag, stored when flow<=9; minions "haul" state), Econ.WALLET (gold, soul) counts at once.
  Minions resting don't come back in dungeons. Test flag --haul.
- 2026-11-26 (later): minions respawn idle at the fort; no souls from Muncher; call-all at 2.5s; rarer dungeon loot;
  poison potion is thrown (scripts/flask.gd, Items.poison_look draws a flask icon once known); warrior hood white
  (palette override in make_chars). Test flag --flask. Lesson: after scripted inserts run a --fake=4 bot game and
  grep SCRIPT ERROR (an insert had broken bow shots).
- 2026-11-26 (night): truck 8-way art (art/truck.png from make_truck(), truck.gd DIRS), bump dmg 1; dungeon boss
  (enemy.make_boss, main.boss, bigchest on its death, HUD boss bar), revive altar per floor (scripts/altar.gd,
  main.altar_used per dungeon), harder floors, food heals minions. Test flags --floor=N --altar --bossinfo --killboss.
