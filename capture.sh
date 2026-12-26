#!/usr/bin/env bash
# Capture final desktop and mobile screenshots of a running preview.
# Requires CAPTURE_URL and CAPTURE_DIR. Exit codes:
#   0  success
#   75 temporary navigation/browser infrastructure failure
#   1  script or rendering defect
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$SCRIPT_DIR"

if [[ -z "${CAPTURE_URL:-}" ]]; then
  echo "[capture.sh] CAPTURE_URL is required" >&2
  exit 1
fi
if [[ -z "${CAPTURE_DIR:-}" ]]; then
  echo "[capture.sh] CAPTURE_DIR is required" >&2
  exit 1
fi
if ! command -v node >/dev/null 2>&1; then
  echo "[capture.sh] node is required" >&2
  exit 1
fi

timed() {
  local label="$1"
  shift
  local started ended rc
  started="$(date +%s%3N)"
  if "$@"; then rc=0; else rc=$?; fi
  ended="$(date +%s%3N)"
  echo "[timing] capture.sh ${label}: $((ended - started)) ms" >&2
  return "$rc"
}

rc=0
timed "prepare capture directory" mkdir -p -- "$CAPTURE_DIR" || rc=$?
if (( rc != 0 )); then
  exit 1
fi

timed "capture browser" node "$PROJECT_DIR/scripts/capture.mjs" || rc=$?
exit "$rc"
