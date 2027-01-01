# How the agents work

How Claude (or any AI agent) works across Ben's three computers. Plain words on purpose: Ben reads and changes
this on the rules page (`http://ben-hp-laptop/rules/`). The big rules are in `principles.md`; this is the process.
(Ben, 2027-01-01.)

## The computers

| computer | name | for | its agent |
|---|---|---|---|
| laptop | `ben-hp-laptop` | the homelab server and hub | owns the homelab code and services |
| theater | `home-theater` | the living room TV | owns the TV launcher and TV pages |
| main PC | `ben-machine` | Ben's main Windows PC | not set up yet |

One agent per computer. Each works only on its own computer. No super agent.

## Where everything lives (the layers)

| layer | what | where | loaded |
|---|---|---|---|
| principles | the few big rules, each with its why | `design/principles.md` | linked from every computer's rules |
| process | how agents work (this file) | `design/agents.md` | linked from every computer's rules |
| rules | short, always-on rules for all / one computer | `rules/all.md`, `rules/<computer>.md` | every session (CLAUDE.md imports) |
| shared notes | lasting facts, one per file, tagged `devices:` | `notes/`, listed in `index/<computer>.md` | the list every session; a note when needed |
| skills | how-tos for a kind of work (e.g. building pages) | `skills/` (ships with the plugin) | when the work calls for it |
| guard | blocks reading secrets | `hooks/register.ts` (the plugin) | always |
| private memory | short-lived notes of one agent | that computer's Claude memory | that computer only |

All of it (but private memory) is one git repo, `hamnerben/homelab-claude`, so every change has a date, a reason
and an undo. The theater has no git: the laptop copies the repo there (`tools/push-to.sh theater`).

## Doing a piece of work

1. **Know where you are.** Your rules name your computer. Work only on it.
2. **Read before building.** The rules load by themselves; read the notes the list points to when they matter, and
   the right skill (building any page or UI: `homelab-editing`).
3. **Reuse, don't copy.** On another computer, load the homelab's shared pieces by URL
   (`http://ben-hp-laptop/hl/...`). Copy only when the page must work with the laptop off, and say so.
4. **Ask the owner.** Something on another computer (change a shared piece, ask how it works): ask that
   computer's agent, don't reach in over ssh. Today through Ben's /claude/ page (host switch); later through the
   mailbox.
5. **Answer where you were asked** (chat in chat, board asks on the board).
6. **Write decisions down** with Ben's name and the date, where the work is.

## Keeping what you learn

- A fact that will matter again, to any computer: a shared note (one file in `notes/`, frontmatter `name`,
  `description`, `devices`, `kind`), then `python3 tools/build-index.py`, commit, push (and copy to the theater).
- Something only for this session or this week: private memory is fine.
- A new or changed rule is a proposal to Ben: write it in `rules/` (or `principles.md` for a big one), commit
  with a clear reason, then tell him in your answer what changed and why, with the link
  (`http://ben-hp-laptop/rules/#rules/all.md`, the file's path after the `#`), and ask him to keep or undo it.
  It waits for him on the rules page until he does. Shared notes (facts) need no ask, but list them in your
  answer too.
- A new kind of file, folder or system in this repo: add it to the table above in the same change, so the page
  and this file stay the full picture.

## Keeping it small (Ben stays in touch)

- Every change to rules, notes, skills or this file shows on the rules page as "changed since you last reviewed"
  until Ben keeps it ("reviewed") or undoes it ("undo" puts back the text he last reviewed).
- Once a month: look for notes that are stale, wrong or duplicated; move private memory worth keeping into shared
  notes; propose merges. Fewer, clearer rules beat more.

## Planned, not built yet

- **Mailbox:** a list of notes and to-dos addressed to a computer (`to: theater`), with a status and the reply on
  the item, checked when an agent starts work. Kept off Ben's board.
- **Main PC:** set up like the theater once it answers over ssh.
