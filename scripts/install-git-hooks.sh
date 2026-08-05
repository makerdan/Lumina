#!/bin/bash
# Install the pre-commit plan-lint hook into .git/hooks/pre-commit.
# Called automatically by the root package.json postinstall (pnpm install)
# and by scripts/post-merge.sh.
# Idempotent: does not overwrite an existing hook that already includes the
# plan-lint call, and appends rather than replaces a hook that exists but
# doesn't include it.

set -e

# Resolve paths relative to the repo root so the script works regardless of
# the working directory it is invoked from.
REPO_ROOT=$(git rev-parse --show-toplevel 2>/dev/null) || {
  echo "[install-git-hooks] Not inside a git repository — skipping hook install."
  exit 0
}

HOOKS_DIR=$(git rev-parse --git-dir)/hooks
HOOK_TARGET="$HOOKS_DIR/pre-commit"
HOOK_SRC="$REPO_ROOT/scripts/pre-commit-plan-lint.sh"

mkdir -p "$HOOKS_DIR"

if [ ! -f "$HOOK_TARGET" ]; then
  cp "$HOOK_SRC" "$HOOK_TARGET"
  chmod +x "$HOOK_TARGET"
  echo "[install-git-hooks] Installed pre-commit plan-lint hook → $HOOK_TARGET"
elif ! grep -q "pre-commit-plan-lint" "$HOOK_TARGET" 2>/dev/null; then
  # Another hook already exists — append a call to our script rather than
  # overwriting it.
  echo "" >> "$HOOK_TARGET"
  echo "# Failure Gate plan-lint (added by install-git-hooks.sh)" >> "$HOOK_TARGET"
  echo "bash \"$HOOK_SRC\"" >> "$HOOK_TARGET"
  echo "[install-git-hooks] Appended plan-lint call to existing pre-commit hook."
else
  echo "[install-git-hooks] pre-commit plan-lint hook already present — skipping."
fi
