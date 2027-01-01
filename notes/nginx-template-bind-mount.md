---
name: nginx-template-bind-mount
description: homepage-proxy mounts default.conf.template as a single read-only file; sed -i breaks it until the container restarts
devices: laptop
kind: fact
---

`homepage/nginx/default.conf.template` is bind-mounted into homepage-proxy as one file (read-only). `sed -i` (and any
editor that writes a new file) swaps the inode, so the container keeps the old template and reloads silently do nothing.

**Why:** hit on 2026-12-11 moving the /claude/ routes; a reload "succeeded" but served the old config.
**How to apply:** edit the template in place (Edit tool or python open(...,'w')), or `docker restart homepage-proxy`
after a sed -i. Check with `docker exec homepage-proxy grep ... /etc/nginx/conf.d/default.conf`.
