#!/usr/bin/env bash
# Build the Vite app into ./dist and serve that static directory in the foreground.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
export PORT
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_FILE="$OPENCODE_WEB_DIR/deployment-output.json"
DEPS_STAMP="$OPENCODE_WEB_DIR/start-deps.sha256"

timed() {
  local label="$1"
  shift
  local started ended rc
  started="$(date +%s%3N)"
  if "$@"; then rc=0; else rc=$?; fi
  ended="$(date +%s%3N)"
  echo "[timing] start.sh ${label}: $((ended - started)) ms" >&2
  return "$rc"
}

command -v node >/dev/null 2>&1 || { echo "[start.sh] node is required" >&2; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "[start.sh] npm is required" >&2; exit 1; }

deps_hash() {
  if [[ -f package-lock.json ]]; then
    sha256sum package.json package-lock.json | sha256sum | awk '{print $1}'
  else
    sha256sum package.json | sha256sum | awk '{print $1}'
  fi
}

ensure_dependencies() {
  local wanted current
  wanted="$(deps_hash)"
  current="$(cat "$DEPS_STAMP" 2>/dev/null || true)"
  if [[ -x node_modules/.bin/vite && -d node_modules/three && "$current" == "$wanted" ]]; then
    echo "[start.sh] dependencies already up to date"
    return 0
  fi
  echo "[start.sh] installing dependencies"
  if [[ -f package-lock.json ]]; then
    npm ci --no-audit --no-fund
  else
    npm install --no-audit --no-fund
  fi
  mkdir -p "$OPENCODE_WEB_DIR"
  printf '%s\n' "$wanted" > "$DEPS_STAMP"
}

write_deployment_metadata() {
  mkdir -p "$OPENCODE_WEB_DIR"
  local tmp="$DEPLOYMENT_FILE.tmp.$$"
  printf '{"project":"%s","directory":"%s"}\n' "$PROJECT_DIR" "$DIST_DIR" > "$tmp"
  mv -f "$tmp" "$DEPLOYMENT_FILE"
}

mkdir -p "$OPENCODE_WEB_DIR"

timed "install dependencies" ensure_dependencies
timed "build" npm run build

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "[start.sh] build finished without dist/index.html" >&2
  exit 1
fi

timed "write deployment metadata" write_deployment_metadata
echo "[start.sh] serving $DIST_DIR on port $PORT" >&2
exec /usr/bin/time -p node "$PROJECT_DIR/scripts/serve.mjs" "$DIST_DIR"
