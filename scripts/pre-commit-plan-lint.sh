#!/bin/bash
# Pre-commit hook: auto-fix Failure Gate compliance in staged plan files.
# Installed automatically by scripts/post-merge.sh.
#
# When any .local/tasks/*.md file is staged for commit this hook runs
# check-failure-gate.mjs --fix-stub, which appends the required
# "## Pre-existing failures to ignore" and "## Validation" stubs to any
# non-compliant file (and always exits 0).  The hook then re-stages every
# plan file that was originally staged so that the auto-fixed content is
# included in the commit.

set -e

# Collect staged plan files (ACM = Added, Copied, Modified)
STAGED_PLANS=$(git diff --cached --name-only --diff-filter=ACM 2>/dev/null \
  | grep '^\.local/tasks/.*\.md$' || true)

if [ -z "$STAGED_PLANS" ]; then
  exit 0
fi

REPO_ROOT=$(git rev-parse --show-toplevel)

echo "[plan-lint] Staged plan file(s) detected — running Failure Gate fix-stub..."
node "$REPO_ROOT/scripts/check-failure-gate.mjs" --fix-stub

# Re-stage plan files that were originally staged (they may have been patched)
for file in $STAGED_PLANS; do
  if [ -f "$REPO_ROOT/$file" ]; then
    git add "$REPO_ROOT/$file"
  fi
done

echo "[plan-lint] Done."
