#!/usr/bin/env bash
# librarian.daily_init — Create today's daily log if it doesn't exist
# Runs at 06:00 daily

VAULT="/Users/monish/Library/Mobile Documents/iCloud~md~obsidian/Documents/Personal"
DAILY_DIR="$VAULT/daily"
TODAY=$(date +%Y-%m-%d)
WEEKDAY=$(date +%A)
FILE="$DAILY_DIR/$TODAY.md"
TELEGRAM="$(dirname "$0")/telegram.sh"

if [[ -f "$FILE" ]]; then
  echo "[daily_init] $TODAY already exists — skipping"
  exit 0
fi

cat > "$FILE" << EOF
---
date: $TODAY
weekday: $WEEKDAY
---

# $TODAY — $WEEKDAY

## What I did

## Agentic activity

## Goal progress

## Notes / wins / friction

## Reading list

EOF

echo "[daily_init] Created $FILE"
"$TELEGRAM" "📅 Good morning! Daily log created for $TODAY. Have a great day."
