#!/bin/bash
set -e
pnpm install --frozen-lockfile
pnpm --filter db push

# Install the pre-commit plan-lint hook (idempotent — shared with postinstall).
bash "$(dirname "$0")/install-git-hooks.sh"
