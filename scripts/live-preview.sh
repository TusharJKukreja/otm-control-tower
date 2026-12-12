#!/usr/bin/env bash
set -u

ROOT="$(git rev-parse --show-toplevel 2>/dev/null)" || {
  echo "Run this from inside the OTM Control Tower repository."
  exit 1
}
cd "$ROOT"

BRANCH="$(git branch --show-current)"
if [ -z "$BRANCH" ]; then
  echo "You are not on a branch. Check out your preview branch first."
  exit 1
fi

echo "OTM Control Tower live preview"
echo "Branch: $BRANCH"
echo "Preview: http://localhost:3000"
echo "Checking GitHub for updates every 10 seconds."
echo "Keep this terminal open. Press Ctrl+C to stop both processes."

npm run dev &
DEV_PID=$!

sync_updates() {
  while kill -0 "$DEV_PID" 2>/dev/null; do
    sleep 10
    kill -0 "$DEV_PID" 2>/dev/null || break

    if ! git fetch --quiet origin "$BRANCH"; then
      echo "[sync] Could not contact GitHub; will retry."
      continue
    fi

    LOCAL="$(git rev-parse HEAD)"
    REMOTE="$(git rev-parse "origin/$BRANCH" 2>/dev/null || true)"
    if [ -z "$REMOTE" ] || [ "$LOCAL" = "$REMOTE" ]; then
      continue
    fi

    if [ -n "$(git status --porcelain)" ]; then
      echo "[sync] New GitHub update found, but local changes exist. Skipping safely."
      continue
    fi

    if git merge --ff-only "origin/$BRANCH" --quiet; then
      echo "[sync] Updated to $(git rev-parse --short HEAD). Next.js should refresh Firefox automatically."
    else
      echo "[sync] Branch has diverged. No files were overwritten; manual review is needed."
    fi
  done
}

sync_updates &
SYNC_PID=$!

cleanup() {
  echo
  echo "Stopping live preview..."
  kill "$SYNC_PID" 2>/dev/null || true
  kill "$DEV_PID" 2>/dev/null || true
  wait "$DEV_PID" 2>/dev/null || true
}
trap cleanup INT TERM EXIT

wait "$DEV_PID"
