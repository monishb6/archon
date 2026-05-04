# ARCHON — Claude Code Context

ARCHON is Monish Bansal's personal agent routing system. Automates academics, career, projects, health, and online presence. Markdown-driven knowledge base (Obsidian vault) + Next.js dashboard.

## Repo structure

```
archon/
  librarian/       — automation backend (cron jobs, prompts, logs)
    jobs/          — shell scripts: daily_init, brain_dump, daily_metrics, telegram, run_job
    prompts/       — Claude/Gemini prompt files
    logs/          — cron run logs (gitignored)
  dashboard/       — Next.js frontend (panels: Academic, Career, Health, Projects, Startup)
    app/           — Next.js app router + chat API route
    components/    — React components + panels
    lib/           — data layer
    data/legacy/   — reference JSON from old static dashboard
  twitter/         — tweet draft pipeline
    prompts/       — draft_tweet.md
    drafts/        — generated drafts (gitignored)
  system/          — routing rules, tool directory (WIP)
  docs/            — public documentation (WIP)
```

## What this repo is

Claude supervises. Gemini and Codex are workers. Cron provides scheduling. All persistent state lives in the Obsidian vault.

## Vault path

```
/Users/monish/Library/Mobile Documents/iCloud~md~obsidian/Documents/Personal/
```

Shorthand used in scripts: `$VAULT`

## Librarian permissions (when running as librarian)

**Allowed writes:**
- `daily/` — create and append
- `memory/` — append to preferences.md, decisions.md, log.md
- `inference/` — regenerate snapshot.md
- `projects/` — stub new project files
- `ideas/` — stub new idea files
- `ops/` — append to ideas.md, topics_to_cover.md
- `brain_dump.md` — clear processed entries (after archiving)
- `memory/brain_dump_archive/` — archive entries
- `ssot_inbox.md` — append proposed SSOT changes

**Never write:**
- `self/` directly — use ssot_inbox.md
- `notes/` — read only
- `CLAUDE.md`, `LIBRARIAN.md` — read only

## Agent stack

| Agent | Role |
|---|---|
| Claude (supervisor) | Planning, routing, synthesis, librarian jobs |
| Gemini | Research, idea analysis, content drafts |
| Codex | Code generation, scripting, repo tasks |

## Job invocation

All librarian jobs run via: `librarian/jobs/run_job.sh <job_name>`

Jobs:
- `daily_init` — 06:00 daily
- `brain_dump` — 23:00 daily
- `daily_metrics` — 22:30 daily
- `ssot_review` — 23:15 daily
- `inference_refresh` — 22:00 Sunday
- `lint` — 22:30 Sunday

## Environment

Required env vars (set in ~/.zshrc or ~/.env.archon):
- `TELEGRAM_BOT_TOKEN` — from ~/.claude/channels/telegram/.env
- `TELEGRAM_CHAT_ID` — your personal chat ID
- `ANTHROPIC_API_KEY` — for claude -p
- `GEMINI_API_KEY` — for gemini -p (if needed)

## Operating modes

- **Draft mode** (default) — generates outputs, no public actions
- **Approval mode** — queues actions for Telegram approval
- **Autonomous mode** — locked until explicitly enabled per action type
