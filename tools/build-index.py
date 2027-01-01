#!/usr/bin/env python3
"""Write index/<device>.md: the shared notes tagged for each device (devices: all, or a list).
Run after adding or changing a note, then commit the notes and index together:  python3 tools/build-index.py
Each computer's ~/.claude/CLAUDE.md imports rules/all.md, rules/<device>.md and index/<device>.md."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
devices = sorted(set(v for k, v in json.load(open(os.path.join(ROOT, "devices.json"))).items() if not k.startswith("_")))
notes, bad = [], []
for f in sorted(os.listdir(os.path.join(ROOT, "notes"))):
    if not f.endswith(".md"):
        continue
    text = open(os.path.join(ROOT, "notes", f), encoding="utf-8").read()
    m = re.match(r"^---\r?\n(.*?)\r?\n---", text, re.S)
    fm = dict(re.findall(r"^([A-Za-z_]+):\s*(.*)$", m.group(1), re.M)) if m else {}
    tags = [t.strip().lower() for t in fm.get("devices", "").strip("[] ").split(",") if t.strip()]
    if not fm.get("description") or not tags or any(t not in devices + ["all"] for t in tags):
        bad.append(f)
        continue
    desc = fm["description"].strip()
    if len(desc) > 1 and desc[0] == desc[-1] and desc[0] in "\"'":   # only a YAML-quoted value loses its quotes
        desc = desc[1:-1].replace('\\"', '"')
    notes.append((f, desc, tags))
if bad:
    sys.exit("fix the frontmatter (description, devices: all | " + ", ".join(devices) + ") in: " + ", ".join(bad))
os.makedirs(os.path.join(ROOT, "index"), exist_ok=True)
for d in devices:
    mine = [n for n in notes if "all" in n[2] or d in n[2]]
    lines = [f"## Shared notes for this computer ({d})", "",
             "One fact per file in ~/homelab-claude/notes/. Read a note when it is relevant; the line alone is a hint.", ""]
    lines += [f"- notes/{f}: {desc}" for f, desc, _ in mine]
    open(os.path.join(ROOT, "index", f"{d}.md"), "w", encoding="utf-8", newline="\n").write("\n".join(lines) + "\n")
    print(f"index/{d}.md: {len(mine)} notes")
