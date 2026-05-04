#!/usr/bin/env bash
# Send a Telegram notification to Monish
# Usage: ./telegram.sh "message text"

source "$(dirname "$0")/../../.env.archon" 2>/dev/null
TOKEN="${TELEGRAM_BOT_TOKEN:-}"
CHAT_ID="${TELEGRAM_CHAT_ID:-}"

if [[ -z "$TOKEN" || -z "$CHAT_ID" ]]; then
  echo "[telegram] Missing TOKEN or CHAT_ID — skipping notification" >&2
  exit 0
fi

MESSAGE="$1"
if [[ -z "$MESSAGE" ]]; then
  echo "[telegram] No message provided" >&2
  exit 1
fi

curl -s -X POST "https://api.telegram.org/bot${TOKEN}/sendMessage" \
  -d chat_id="$CHAT_ID" \
  -d text="$MESSAGE" \
  -d parse_mode="Markdown" \
  > /dev/null

echo "[telegram] Sent: $MESSAGE"
