#!/bin/bash
set -e
pnpm install --frozen-lockfile
pnpm --filter db push

# Install the pre-commit plan-lint hook so hand-written plan files are
# auto-fixed before they reach the repo.  The hook runs
# check-failure-gate.mjs --fix-stub on any staged .local/tasks/*.md files
# and re-stages the patched content.
HOOKS_DIR="$(git rev-parse --git-dir)/hooks"
HOOK_TARGET="$HOOKS_DIR/pre-commit"
HOOK_SRC="$(dirname "$0")/pre-commit-plan-lint.sh"

install_hook() {
  cp "$HOOK_SRC" "$HOOK_TARGET"
  chmod +x "$HOOK_TARGET"
  echo "Installed pre-commit plan-lint hook → $HOOK_TARGET"
}

if [ ! -f "$HOOK_TARGET" ]; then
  install_hook
elif ! grep -q "pre-commit-plan-lint" "$HOOK_TARGET" 2>/dev/null; then
  # Another hook already exists — append a call to our script rather than
  # overwriting it.  Use explicit `bash` invocation so the source script's
  # filesystem execute bit is not required at call time.
  echo "" >> "$HOOK_TARGET"
  echo "# Failure Gate plan-lint (added by post-merge.sh)" >> "$HOOK_TARGET"
  echo "bash \"$(realpath "$HOOK_SRC")\"" >> "$HOOK_TARGET"
  echo "Appended plan-lint call to existing pre-commit hook."
else
  echo "pre-commit plan-lint hook already present — skipping."
fi
