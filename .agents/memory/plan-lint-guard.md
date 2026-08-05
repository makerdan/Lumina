---
name: Plan-file lint guard gotchas
description: Rules for the Failure Gate plan lint guard (scripts/check-failure-gate.mjs) and pitfalls when parsing plan markdown.
---

- Plan prose often mentions section headings in backticks (e.g. "`## Validation`" inside a bullet). Any section detection MUST match headings at line start (`/^## Validation\s*$/m`), never `includes()`/`indexOf()` — otherwise `--fix-stub` injects stub lines mid-document.
- **Why:** First implementation used `indexOf` and corrupted two plan files by inserting placeholder Validation lines into a "Done looks like" bullet list.
- **How to apply:** Any tooling that scans `.local/tasks/*.md` for sections should reuse the `headingIndex()` pattern in `scripts/check-failure-gate.mjs`.
- The guard resolves the plan dir relative to its own file location (repo root), not cwd — pnpm `--filter` scripts run from the package dir.
- Valid validation tiers for this project: `typecheck` only. Plans must name the tier (`typecheck`), not the raw shell command.
