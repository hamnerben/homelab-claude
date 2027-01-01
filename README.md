# homelab-claude

Ben's shared Claude Code setup for his three computers (laptop, home theater PC, main PC). Plan and decisions:
`~/homelab/agents/PLAN.md` on the laptop. Holds no secrets, ever.

## What it does

- `rules/all.md` and `rules/<device>.md`: the rules, loaded every session through each computer's
  `~/.claude/CLAUDE.md` (imports below).
- `notes/`: shared facts, one per file, tagged by device; `index/<device>.md` lists the ones for each computer.
- The plugin part (`hooks/register.ts`) guards secrets: it refuses reading `.env` / token / private key files and
  commands that print the environment. (Rules can't come from the plugin: Ben's org requires the built-in
  sec-default plugin, which skips personal plugins' prompt hooks. CLAUDE.md imports are the supported way.)

## Set up a computer (once)

1. Clone: `git clone git@github.com:hamnerben/homelab-claude.git ~/homelab-claude`
2. Add to `~/.claude/CLAUDE.md` (device = laptop, theater or main):
   ```
   @~/homelab-claude/rules/all.md
   @~/homelab-claude/rules/<device>.md
   @~/homelab-claude/index/<device>.md
   ```
3. The guard: `claude plugin marketplace add ~/homelab-claude`, then
   `claude plugin install homelab-claude@homelab-claude`. It is read from the folder, so a `git pull` updates it
   (then `/reload-plugins` in a running session).

Update: `git -C ~/homelab-claude pull`.

## Add a note

One fact per file in `notes/`, run `python3 tools/build-index.py`, then commit and push:

```
---
name: short-slug
description: one line, used to decide when to read it
devices: all            # or: laptop, theater, main (comma-separated)
kind: fact              # fact | rule | how-to
---

The fact. For rules: **Why:** and **How to apply:** lines.
```
