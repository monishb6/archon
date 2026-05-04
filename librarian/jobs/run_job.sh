#!/usr/bin/env bash
# Main librarian dispatcher
# Usage: run_job.sh <job_name>
# Jobs: daily_init | brain_dump | daily_metrics | ssot_review | inference_refresh | lint

JOB="$1"
JOBS_DIR="$(cd "$(dirname "$0")" && pwd)"

if [[ -z "$JOB" ]]; then
  echo "Usage: run_job.sh <job_name>"
  echo "Available: daily_init | brain_dump | daily_metrics | ssot_review | inference_refresh | lint"
  exit 1
fi

# Load env
source "$JOBS_DIR/../../.env.archon" 2>/dev/null

case "$JOB" in
  daily_init)       exec "$JOBS_DIR/daily_init.sh" ;;
  brain_dump)       exec "$JOBS_DIR/brain_dump.sh" ;;
  daily_metrics)    exec "$JOBS_DIR/daily_metrics.sh" ;;
  ssot_review)      echo "[ssot_review] Not yet implemented" ;;
  inference_refresh) echo "[inference_refresh] Not yet implemented" ;;
  lint)             echo "[lint] Not yet implemented" ;;
  *)
    echo "[run_job] Unknown job: $JOB"
    exit 1
    ;;
esac
