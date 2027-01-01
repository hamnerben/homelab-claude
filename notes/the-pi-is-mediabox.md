---
name: the-pi-is-mediabox
description: "the pi" = Raspberry Pi 4 "mediabox" (ssh mediabox = media@ over Tailscale), not the HP laptop; its "phone hub" is cardbox; architecture in /srv/README.md on it
devices: all
kind: fact
---

When Ben says "the pi" or "the phone hub" he means the Raspberry Pi 4 `mediabox` (`ssh mediabox` = media@mediabox.tail208b60.ts.net, 100.87.208.31). Reflashed 2026-12-20: OS on the SD card, SSD at /mnt/ssd with /srv bind-mounted from it; user is `media` (no `ben` any more), passwordless sudo; /srv is root-owned so writing there needs sudo. Architecture write-up: /srv/README.md on the Pi. Repo: GitHub hamnerben/nfc-media-box-zoe; laptop remote `box` pushes to the Pi clone ~media/nfc-media-box (updateInstead), deploy with setup/*.sh there. Claude chat on the Pi = claudebox :8099 (shared homelab chat.html + chatcore via scripts/sync-shared.sh; edit shared parts in ~/homelab first), not ben-hp-laptop. Source lives on the laptop at `~/nfc-media-box/` (PLAN.md there). Phone hub = cardbox (`/opt/cardbox`, `cardbox.service`, :80); deploy = copy files to /tmp on the Pi, `sudo -n install -m 644` into /opt/cardbox(/web), restart cardbox (see `setup/30-cardbox.sh`). Pi has its own qbittorrent (webui :8090 inside the container), sonarr, radarr, prowlarr, gluetun.

**Why:** 2026-12-07 I mistakenly did a Pi request on the laptop. **How to apply:** ask "laptop or pi?" only if unclear; Pi requests go over ssh.
