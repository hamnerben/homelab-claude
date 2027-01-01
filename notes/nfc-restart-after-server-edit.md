---
name: nfc-restart-after-server-edit
description: "nfc.service runs nfc/server.py from a read-only bind; edits don't take effect until the service restarts"
devices: laptop
kind: fact
---

On 2026-12-05 nfc.service was still running code from before the phone-device (Tailscale whois) feature, because server.py was edited after the service started. Phones weren't recognized, so taps fell back to the phone's own browser.

**Why:** the service doesn't reload server.py itself; nothing restarted it after the edit.
**How to apply:** after any change to ~/homelab/nfc/server.py, the service must restart. Claude can't do it unattended (polkit/sudo password); ask Ben to run `sudo systemctl restart nfc`, then confirm via ActiveEnterTimestamp. If NFC behaviour doesn't match the code, compare the service start time with the file's change time first.
