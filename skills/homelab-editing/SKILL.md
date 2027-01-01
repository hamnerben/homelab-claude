---
name: homelab-editing
description: Ben's rules for changing anything in ~/homelab (the dashboard, pins board, saved videos, claude page, game room, any page or service there), and for building pages on his other computers (home theater PC, main PC) that should look and work like the homelab. Use before editing or adding UI or code there, so changes reuse the shared components and follow the house style. Principle 1 is "share components whenever you can".
---

# Editing Ben's homelab

## Principle 1: share components whenever you can

One component, used everywhere, beats two that look alike. Ben values **no duplication** and **consistent design
decisions**: when two pages need the same kind of thing (a settings panel, a picture editor, a back button, a share
sheet, a copy button), there is ONE implementation and every page uses it. Before building UI:

1. **Look for an existing shared piece first** (list below). Use it, or extend it with an option, rather than copying it.
2. **If you're about to write the second copy of something, stop and make it shared instead**: move it to a shared
   file, switch the first user over, then use it in the second place.
3. **When you find two versions of the same thing, say so** and offer to merge them (or merge them if that's the task).
4. Same look and behavior follows from the same code: don't restyle a shared piece locally; change it in one place.

## On another computer (theater, main PC)

The pieces below live on the laptop and are served to every tailnet device over plain http:
`http://ben-hp-laptop/hl/<file>` (homepage side) and `http://ben-hp-laptop/gameroom/shared/<dir>/<file>` (game
room side), e.g. `http://ben-hp-laptop/hl/menu.js`. Theme tokens: `http://ben-hp-laptop/api/config/custom.css`.

1. **Load them by URL** (`<script src="http://ben-hp-laptop/hl/look.js">`) rather than copying: one copy, and a
   fix on the laptop reaches this page too. Read a file the same way to see how it works.
2. **Copy only when the page must work with the laptop off**; then say where it came from and when, at the top of
   the copy, and tell Ben it will not get the laptop's fixes.
3. **Don't ssh into the laptop to read or change homelab code.** Reading over http is enough; to change a shared
   piece or ask how it works, ask the laptop's agent (Ben's /claude/ page, host switch), who owns that code.
4. Local paths below (`~/homelab/...`) are on the laptop.

## The shared pieces (keep this list current when you add one)

Homepage side (`~/homelab/homepage`, served to every page by nginx):
- **Settings / look panel**: `homepage/shared/look.js` at `/hl/look.js` (`HLLook`). Theme, fonts, background picture,
  AND a page's own settings via `HLLook.addPart({name, icon, label, choices, current, pick, show, note})`
  (choices `[value, name, description, icon]`: with an icon a choice is icon + 1-2 words, the description its tooltip; Ben wants it that terse). Every
  page's settings belong in this panel (the dashboard gear uses it since 2026-11-21). `HLLook.toggle(btn, "settings" | "look")`
  opens one half (page parts / theme+fonts+picture; a part with `panel: "look"` goes in the look half): the dashboard's
  top bar has arrange · settings · look buttons (`.hl-bar-btn`) like the pins page. Styles: `config/custom.css`
  "LOOK PANEL". Themes that are one idea in several colors share one card (look.js `FAMILIES`:
  aero = aero/nite/aqua/orbs; classic = neon, organic, light, dark, adventure; craft was removed 2026-11-24, retro + ubuntu 2026-12-14): tap the card that's on for the next, or pick by name in the row under the cards. It also gives every icon button a hover tooltip from its aria-label.
- **Claude page skins**: `homepage/shared/claude-skins.css` + `claude-skins.js` at `/hl/` (`HLSkin`): the skins
  (mther / clean / linux / aero / bmo and their variants; bmo's face on the chat page is `HLFx.drawing("face")` from fx.js; clicking the skin that's on again cycles its variants), the skin
  picker and A- / A+, shared by `/claude/` (system prompt) and `/claude/chat/`. The chat page itself is shared too: another
  box serves it with `window.HL_CHAT` set first (host, back link, parts to hide, its own quick replies, picture upload);
  the Pi's Claude page (~/nfc-media-box/claudebox, copied by its `scripts/sync-shared.sh`) does that. Keys `hl-mther-voice|variant|size`; each chat's skin is also kept on the laptop (claude-resume `/claude/skins`, data/skins.json) so every device shows a chat in the same skin and a pick on one device reaches the others within 5 s (Ben, 2027-01-01). The skin and the dashboard
  theme follow each other (claude-skins.js `THEME_SKIN`: aero / aero-dark / aero-orbs / robot have twins; other themes = dark aero, no "clean" skin; mther and linux are chat-only).
- **Page up / down buttons**: `homepage/shared/page-jump.js` + `page-jump.css` at `/hl/` (`HLJump.mount({scroller})`):
  the big right-edge scroll buttons (65% of a screen per press) on the pins board and the claude chat log; skins recolor via `--j-*`.
- **TV remote**: `homepage/shared/tvnav.js` at `/hl/tvnav.js` (`HLTv`): arrows go to the nearest button / link on screen,
  OK presses it, Back (Esc, BrowserBack, GoBack) closes what's open or goes to the page's home spot, page / channel keys
  scroll the main list, up / down past the edge scrolls it, menu key opens settings; bright ring (`--tv-ring`) while a
  remote is in use. `HLTv.mount({items, scroller, home, back, menu})` on /claude/chat/ (made for baby mode, Ben
  2027-01-01); the dashboard's card-to-card arrows use its `HLTv.nearest`. Any page for the TV should mount it.
- **Music player**: `homepage/shared/music.js` at `/hl/music.js` (`HLMusic.mount(button)`): a small per-device player of the
  game room's playlists (`gameroom/cards/playlists.json`, artists and/or albums; API `/poker-api/music/playlists|list|stream`).
  Panel reuses the look panel's `.hl-look` box; styles `config/custom.css` "MUSIC PLAYER". Dashboard top bar: note button. Also on the claude chat page (its own button, `.mus`, by the title).
  A new playlist id needs an icon in music.js `ICONS`. `HLMusic.audio()` / `song()` / `open()` / `toggle()` / `next()` / `prev()` / `volume(v)` / `onChange(fn)` let a page use it as its sound and build its own controls (the visualizer, `/viz/`, has no top bar: it loads music.js itself, listens to its `<audio>` through Web Audio and has a floating music pill; it can also follow another Jellyfin player via the game room's family-only `/poker-api/music/sessions` + `/music/remote`).
- **Theme effects**: `homepage/shared/fx.js` at `/hl/fx.js` (`HLFx`), loaded by the top bar: bubbles for the aero
  themes (aero-orbs: the bouncing screensaver bubbles; the claude pages' aero "orbs" skin asks for them with `data-fx-skin`), the robot (BMO) for the robot theme: talks only when tapped; right-click him to pick a body and a face (fx.js `VARIANTS` / `FACES`, keys hl-robot, hl-robot-face). Left alone he breathes, fidgets, sometimes watches the pointer, strolls, does a bigger move, and falls asleep after 3 quiet minutes (fx.js `FIDGETS` / `ACTS` / `idle()`, custom.css `#hl-robot.act-*`). Ben approved the moves (2026-11-23); the temporary try-moves panel is gone. The robot theme also gets a land behind the page (the meadow in fx.js `LANDS`, drifting clouds, a hiding snail, a butterfly); Ben picked pixel titles, straight cards, the meadow (2026-11-22). Follows `html[data-theme]` itself; look panel "animations" (hl-fx) stills it.
  Styles: `config/custom.css` "THEME EFFECTS".
- **Bug report**: `homepage/shared/bug.js` + `bug.css` at `/hl/` (`HLBug.open()`; it loads its own css, with plain dark
  fallbacks for pages without the theme): a picture of the page (vendor/modern-screenshot.js, MIT) + what went wrong,
  onto the "Bug reports" pin (homelab kanban). Opened by the top bar's bug button, and on game phone pages by the small
  bug button after the back arrow (`GameroomBack.phone()` adds it; `GameroomBack.bug(el)` / `attach(.., {bug: true})`
  elsewhere; class `gr-bug`, shown only to people with the pins cap).
- **Right-click menu**: `homepage/shared/menu.js` + `menu.css` at `/hl/` (`HLMenu.on(target, build)` / `HLMenu.open(at, items)`):
  ONE pop-up menu for every right-click (and long-press on phones, menu key on keyboards). Items: label + icon, `confirm: "remove?"`
  (asks twice), `keep`, `{title}`, `"-"`, `{pics: [...]}` (a row of pictures, e.g. the robot's bodies/faces in fx.js; a photo given as `img: url` loads only when scrolled to, and a row of 12+ photos gets its own small scrolling box). Used by:
  the robot, the jellyfin card (website / desktop app), the mu/th/ur card on the dashboard and its tile on the bookmarks page (both from `/hl/reports.js`, `HLReports.items(chatHref)`: open chat + Claude's latest reports, nginx `/reports-list/`), every app in the apps layout (remove = put away, rearrange),
  the bare background of every page (below). A whole-page hook always goes last, and a build() that returns null lets the next hook try.
  Any new right-click menu goes through it.
- **Just the background**: `homepage/shared/peek.js` + `peek.css` at `/hl/` (`HLPeek.on({items})` / `start()` / `stop()`): right-click
  (long-press) a bare spot on any page with the top bar (header.js calls it; a page opts out with `HLHeader.mount({peek: false})`, as saved media does) -> every card and bar goes invisible but still works;
  hovering shows a faint outline of the card with its name, a tap on a phone shows it and a 2nd tap presses it; typing in a text box shows
  that box and its text; a "show page" pill at the top, a bare click or Esc brings the page back. The claude pages use it too, plus a "background" button (`HLSkin.wallButton`, claude-skins.js) to put
  one of the dashboard's pictures behind the chat (hl-mther-wall).
- **Valheim server panel**: `homepage/shared/valheim.js` at `/hl/valheim.js` (`HLValheim.attach(button, {label})` / `open()` / `close()`):
  join info with copy buttons, who's on, last on, restart (asks twice). Opened by the valheim tile on the bookmarks page
  (moved off the dashboard 2026-11-25). Styles: `config/custom.css` "valheim panel".
- **List rows** (the share-sheet look Ben picked 2026-12-11): `homepage/shared/rows.css` + `rows.js` at `/hl/` (`HLRows.row({icon, level, title, line, more, href})`, `HLRows.wire(root)`): round icon, bold title, one status line, chevron; tap to open details. Used by the admin page. The saved videos share menu has the same look in its own `.srow` styles (in save.css): move it onto these when next touching it.
- **Checklist**: `homepage/shared/checklist.js` + `checklist.css` at `/hl/` (`HLChecklist.mount(el, {text, onChange, placeholder})`):
  notes you tick off, kept as text in the pins board's `- [ ]` / `- [x] ... @done()` format, with a copy button for the open
  lines (to paste into Claude). Used by the Pi's reports list (copied by ~/nfc-media-box `scripts/sync-shared.sh`). The pins
  board still has its own richer note editor in pins.js (same format): move it onto this when next reworking it.
- **Theme tokens**: `--t-*` colors and fonts from `/api/config/custom.css`; never hard-code colors in a page.

Game room side (`~/homelab/gameroom/web/shared`, at `/gameroom/shared/`; other homelab pages may load them too):
- `draw/` **drawing / picture editor** (`DrawEditor.open`): profile pictures (round), pin headers (`aspect: 3`),
  wall squares. Any picture editing goes through it. `size: [w, h]` opens a photo at its own shape instead of the
  512 square, `extras: false` leaves just draw / erase / undo / clear (the Pi's bug reports mark up a screenshot with
  it; ~/nfc-media-box keeps a copy, refreshed by its `scripts/sync-shared.sh`).
- `header/` **the homelab top bar** (`HLHeader.mount({title, back, after, buttons, profile, music, look, replace})`): ONE
  header for the dashboard, the game room home and the subpages (pins, bookmarks, saved videos, roles, security).
  Title left; icon buttons right in this order: page buttons, bug, music, look, profile (profile ALWAYS far right; an
  empty dashed person when nobody's picked). `HLHeader.setTitle(t)` renames the bar (the saved media page: saved videos <-> saved audio). Subpages pass `replace: their old header.hl-bar` (swapped for a spacer,
  since the bar is fixed) and may pass their own look button as `look`. It lives here, not in `/hl/`, because internet
  visitors can load `/gameroom/shared/`. Styles: `config/custom.css` "homelab top bar". Overlays that must cover it
  (profile sheet z 80/85, drawing editor z 88) sit above its z 40/50.
- `cursor/` **the homelab's mouse pointers** (`HLCursor`, `cursor.js` + `cursor.css` + the pictures): glove (default), pixel,
  bubble, normal; one choice per device (`hl-cursor`, look panel > cursor), on EVERY home-made page: the top bar loads
  it, a page without the top bar includes `<script src="/gameroom/shared/cursor/cursor.js"></script>` (a new page must
  too). Pictures are built by `homepage/scripts/make-cursors.py`.
- `kit/` small pieces every game uses (`GameroomKit`: dom helpers, api/poll, icons, close button).
- `kit/` also has **the "your turn" cue for phones**: `GameroomKit.myTurn(on, {label, key, vibrate})`, called from every
  phone render with "does this player have to act now". Glowing frame round the screen while on, banner + buzz when it
  starts; color from `--gr-turn` / `--gr-accent` / `--accent`. A new game with turns uses it, not its own.
- `back/` the back / leave / end-game button (and the phones' bug button beside it). `share/` the join QR + link + copy sheet.
- `profile/` profiles and pictures. `react/` reactions (tray, editor, TV pop-ups).

## House style (from Ben's asks)

- No emoji anywhere in software; use inline SVG icons. Lowercase UI text is the dashboard's voice.
- Every page works on a phone, a desktop half-screen, and the TV (arrow-key remote, air mouse): check all three.
- Anything that throws something away asks twice (the icon turns into the word, e.g. "delete?").
- Long text and buttons must stay reachable on phones; editors go full screen there.
- Test in a headless browser (zenika/alpine-chrome:with-puppeteer, `--add-host ben-hp-laptop.tail208b60.ts.net:100.122.182.46`,
  launch flag `--disable-features=HttpsUpgrades`) and look at the screenshots before calling it done.
- Before restarting gameroom.service, check `/gameroom-api/status` for live games.
- Secrets never enter the conversation (see the global CLAUDE.md).

## The bigger rules

The tool-neutral principles are in `design/principles.md` in the homelab-claude repo (`~/homelab-claude/` on
every computer); the homelab's conventions in `~/homelab/docs/conventions.md` on the laptop. Keep this skill about
the shared pieces and house style; put lasting rules there. One copy of this skill for all computers: it ships with
the homelab-claude plugin (moved from `~/homelab/skills/homelab-editing`, Ben, 2027-01-01).

## Where work comes from

The pins board's "homelab kanban" group (`http://ben-hp-laptop/pins/agents.md` explains the board). Finished items
there are the provenance for `docs/from-the-board.md`; never delete them.
