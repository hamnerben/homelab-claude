# Principles

The big rules for Ben's homelab and everything built to match it, on any of his computers (laptop, home theater
PC, main PC): what stays true whatever tool, AI or person does the work. Few, stable, each with its reason. Ben
decides what goes here; anyone may propose a change (say so, don't just edit).

One copy for all computers: this file in the homelab-claude repo (moved from `~/homelab/docs/principles.md`,
Ben, 2027-01-01).

Three layers, from most to least stable:

| Layer | Where | What goes in it |
|---|---|---|
| principles | this file | the few rules that shape every decision, with the why |
| conventions | `~/homelab/docs/conventions.md` (laptop), the `homelab-editing` skill (every computer) | how things are done here: where code goes, the shared pieces, how to apply a change |
| notes | the shared `notes/` (tagged by computer), an AI tool's own memory, a session's handoff | small, personal or short-lived hints; promote one up a layer once it keeps coming back |

A rule that lives only in one tool's memory is lost when the tool changes: when a note turns out to matter for
good, move it into conventions or here.

## 1. One shared piece, used everywhere

When two pages need the same thing (a menu, a settings panel, a back button, a picture editor), there is one
implementation and every page uses it. About to write the second copy of something: make it shared instead.
Found two versions of the same thing: merge them, or say so.
**Why:** same code gives the same look and behavior, and a fix lands everywhere at once.

## 2. Works on a phone, a computer and the TV

Every page is checked on a phone, a desktop half-screen and the TV (arrow-key remote, air mouse). Long text and
buttons stay reachable on phones; editors go full screen there.
**Why:** the homelab is used from the couch, the desk and in the hand, often by family and guests.

## 3. Few words, icons, no emoji

Lowercase, short UI text (1-2 words next to an icon). Icons are drawn (inline SVG or an icon set), never emoji
characters, in UI, logs, comments, commits or docs. Colors and fonts come from the theme tokens (`--t-*`), never
hard-coded.
**Why:** Ben reads it at a glance on a TV or phone; themes must restyle everything.

## 4. Nothing is thrown away by one tap

Anything that deletes, restarts or overwrites asks twice (the icon turns into the word, e.g. "delete?"). Finished
work is kept, not deleted: the board's ticked lines are the record of what was built (see conventions).
**Why:** mistaken taps on a phone or a remote are common; history feeds the docs.

## 5. Secrets never pass through an AI

Keys, tokens and passwords live in files (`chmod 600`, gitignored) that Ben fills in himself. Tools use them by
reference only and never print them. If one shows up anyway, say so and rotate it.
**Why:** Ben doesn't want any AI to see credentials.

## 6. Small, locked-down services

Each home-made service is a small program with its own system account that can only reach its own data folder
(and what it truly needs). Family-only things check the Tailscale login in nginx. Plain pages and stdlib code
over build steps and frameworks where that's enough.
**Why:** a bug in one service can't reach the rest; anything can be read and fixed without a toolchain.

## 7. Answer where you were asked

A question in a chat or terminal gets its answer there. Asks that come from the pins board ("homelab kanban") get
their answers and questions on the board, because Ben reads the board for that work. Don't copy chat answers onto
pins unless Ben asks for a pin. (Ben, 2026-12-31: "i dont want you to use them for everything like this".)
**Why:** Ben reads each conversation where he started it; extra pins are noise he has to clear.

## 8. Decisions are written down where the work is

When Ben decides something, note it with his name and the date, e.g. `(Ben, 2026-12-05)`, in the plan, code
comment or doc it affects. Docs are updated in the same change as the code.
**Why:** the next person or tool needs to know why it is this way, not just that it is.

## 9. Ben stays in touch with his homelab

The homelab must never grow past what Ben can see and understand. Every rule, note and process that guides the
agents is written in plain words in one place (this repo) and shown on one page, the rules page
(`http://ben-hp-laptop/rules/`), where Ben can read, change and review all of it. An agent that adds or changes a
rule proposes it: it writes the change, tells Ben in its answer what and why, gives him the link to it
(`http://ben-hp-laptop/rules/#<file>`), and asks him to keep or undo it. Until Ben acknowledges it on the page
(keep = "reviewed", or "undo"), the change shows as waiting for him. Fewer, clearer rules beat more of them:
merge or drop before adding. (Ben, 2027-01-01.)
**Why:** entropy creeps in one small change at a time; if Ben loses track, he can no longer steer it.
