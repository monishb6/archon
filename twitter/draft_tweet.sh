#!/usr/bin/env bash
# Generate a tweet draft based on context and send to Telegram for approval
# Usage: ./draft_tweet.sh "context about what was shipped/done"
# Or run without args to pull context from today's daily log

AGENT_OS_DIR="$(cd "$(dirname "$0")/.." && pwd)"
VAULT="/Users/monish/Library/Mobile Documents/iCloud~md~obsidian/Documents/Personal"
PROMPT="$AGENT_OS_DIR/twitter/prompts/draft_tweet.md"
DRAFTS_DIR="$AGENT_OS_DIR/twitter/drafts"
TELEGRAM="$AGENT_OS_DIR/librarian/jobs/telegram.sh"
TODAY=$(date +%Y-%m-%d)

source "$AGENT_OS_DIR/.env.archon" 2>/dev/null
mkdir -p "$DRAFTS_DIR"

CONTEXT="$1"

# If no context given, pull from today's daily log
if [[ -z "$CONTEXT" ]]; then
  DAILY_LOG="$VAULT/daily/$TODAY.md"
  if [[ -f "$DAILY_LOG" ]]; then
    CONTEXT=$(grep -A 20 "## What I did" "$DAILY_LOG" | tail -n +2 | head -10)
  fi
fi

if [[ -z "$CONTEXT" ]]; then
  echo "[draft_tweet] No context found — provide context as argument"
  exit 1
fi

# Build prompt with context injected
FULL_PROMPT=$(sed "s|{{CONTEXT}}|$CONTEXT|g" "$PROMPT")

echo "[draft_tweet] Generating tweet drafts..."

# Run Claude to generate drafts
DRAFT=$(claude -p "$FULL_PROMPT" 2>/dev/null)

# Save draft to file
DRAFT_FILE="$DRAFTS_DIR/$TODAY.md"
cat >> "$DRAFT_FILE" << EOF

---
Generated: $(date +%H:%M)
Context: $CONTEXT

$DRAFT

EOF

echo "[draft_tweet] Saved to $DRAFT_FILE"
echo "$DRAFT"

# Send to Telegram
"$TELEGRAM" "🐦 *Tweet draft ready for $TODAY*

$DRAFT

Review: \`cat $DRAFT_FILE\`"
