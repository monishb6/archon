#!/usr/bin/env bash
# librarian.daily_metrics — Pull GitHub commits today, append to daily log
# Runs at 22:30 daily

VAULT="/Users/monish/Library/Mobile Documents/iCloud~md~obsidian/Documents/Personal"
TODAY=$(date +%Y-%m-%d)
FILE="$VAULT/daily/$TODAY.md"
TELEGRAM="$(dirname "$0")/telegram.sh"
GITHUB_USER="monishb6"

# Create daily file if missing (fallback)
if [[ ! -f "$FILE" ]]; then
  "$(dirname "$0")/daily_init.sh"
fi

# GitHub commits today
GH_COMMITS=$(gh api "search/commits?q=author:${GITHUB_USER}+committer-date:${TODAY}" \
  --jq '.total_count' 2>/dev/null || echo "?")

# Build metrics block
METRICS_BLOCK="- GitHub commits today: ${GH_COMMITS}"

# Check if metrics section already has today's data
if grep -q "GitHub commits today:" "$FILE" 2>/dev/null; then
  echo "[daily_metrics] Metrics already written for $TODAY — skipping"
  exit 0
fi

# Append to agentic activity section
python3 - "$FILE" "$METRICS_BLOCK" << 'EOF'
import sys

file_path = sys.argv[1]
metrics = sys.argv[2]

with open(file_path, 'r') as f:
    content = f.read()

# Append under "Agentic activity" section
if "## Agentic activity" in content:
    content = content.replace(
        "## Agentic activity\n",
        f"## Agentic activity\n{metrics}\n"
    )
else:
    content += f"\n## Agentic activity\n{metrics}\n"

with open(file_path, 'w') as f:
    f.write(content)

print(f"[daily_metrics] Written: {metrics}")
EOF

"$TELEGRAM" "📊 Daily metrics logged for $TODAY. GitHub commits: ${GH_COMMITS}."
