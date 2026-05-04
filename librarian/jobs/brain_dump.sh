#!/usr/bin/env bash
# librarian.brain_dump — Process brain_dump.md entries, route to vault files
# Runs at 23:00 daily

VAULT="/Users/monish/Library/Mobile Documents/iCloud~md~obsidian/Documents/Personal"
BRAIN_DUMP="$VAULT/brain_dump.md"
AGENT_OS_DIR="$(cd "$(dirname "$0")/../.." && pwd)"
PROMPT="$AGENT_OS_DIR/librarian/prompts/brain_dump_router.md"
LOG_DIR="$AGENT_OS_DIR/librarian/logs"
LOG_FILE="$LOG_DIR/$(date +%Y-%m-%d).log"
TELEGRAM="$(dirname "$0")/telegram.sh"

mkdir -p "$LOG_DIR"

# Skip if brain_dump is empty or only whitespace
if [[ ! -s "$BRAIN_DUMP" ]] || ! grep -qv '^\s*$' "$BRAIN_DUMP" 2>/dev/null; then
  echo "[brain_dump] brain_dump.md is empty — skipping" | tee -a "$LOG_FILE"
  exit 0
fi

# Check if anything unprocessed exists
if ! grep -qv '> \*\*processed' "$BRAIN_DUMP" 2>/dev/null; then
  echo "[brain_dump] All entries already processed — skipping" | tee -a "$LOG_FILE"
  exit 0
fi

echo "[brain_dump] Processing brain_dump.md at $(date)" | tee -a "$LOG_FILE"

# Run Claude as librarian with full tool access
cd "$AGENT_OS_DIR"
claude --dangerously-skip-permissions -p "$(cat "$PROMPT")" 2>&1 | tee -a "$LOG_FILE"

STATUS=$?
if [[ $STATUS -eq 0 ]]; then
  echo "[brain_dump] Done at $(date)" | tee -a "$LOG_FILE"
  "$TELEGRAM" "🗂 Librarian processed brain_dump.md. Check your vault for updates."
else
  echo "[brain_dump] Failed with status $STATUS" | tee -a "$LOG_FILE"
  "$TELEGRAM" "⚠️ Librarian brain_dump job failed. Check logs: $LOG_FILE"
fi
