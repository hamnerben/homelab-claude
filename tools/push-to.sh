#!/usr/bin/env bash
# Copy this repo (the committed files, no .git) to a Windows computer that has no git, over the laptop's ssh.
# Usage: tools/push-to.sh theater      (run after committing; replaces the copy there)
set -euo pipefail
case "${1:-}" in
  theater) host=home-theater; dest='C:/Users/livingroom/homelab-claude' ;;
  *) echo "usage: $0 theater"; exit 1 ;;
esac
cd "$(dirname "$0")/.."
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git archive --format=tar --prefix=homelab-claude/ HEAD | tar -x -C "$tmp"
ssh -o BatchMode=yes "$host" "if (Test-Path '$dest') { Remove-Item -Recurse -Force '$dest' }" >/dev/null
scp -q -r -o BatchMode=yes "$tmp/homelab-claude" "$host:${dest%/homelab-claude}/"
echo "copied $(git rev-parse --short HEAD) to $host:$dest"
