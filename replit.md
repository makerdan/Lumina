# [Project name]

_Replace the heading above with the project's name, and this line with one sentence describing what this app does for users._

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

### Runtime hygiene (Port Authority)

- Never start servers via `nohup`, `setsid`, or backgrounded shells (`cmd &`) — use named workflows.
- Every service reads its port from `PORT`; never hard-code ports.
- Each service's `dev` script sweeps its own port first via `node scripts/free-ports.mjs "$PORT"`, so workflow restarts never hit EADDRINUSE. Set `FREE_PORTS_DISABLE=1` to make the sweep a no-op (guard is permanent; the script also refuses to run when `NODE_ENV=production`).
- The mockup sandbox's Vite config includes an `hmr-keepalive` plugin sending native WebSocket pings every 20s — required because the Replit preview proxy drops idle WebSockets after ~30s.
- API health check: `GET /api/healthz` (reaches the Express backend, not an SPA fallback).

## Agent rules

### Creating plan files

Use `node scripts/new-plan.mjs <filename> [title]` to create a new plan file in `.local/tasks/`. The script pre-fills both required Failure Gate sections (`## Pre-existing failures to ignore` and `## Validation`) with valid stubs, so the file is immediately compliant with the lint guard. Do not create plan files by hand without running this helper first.

### Pre-commit plan-lint hook

The git pre-commit hook (`scripts/pre-commit-plan-lint.sh`) is installed automatically in two ways:

- **`pnpm install`** — the root `postinstall` script runs `scripts/install-git-hooks.sh`, so any contributor who clones the repo and runs `pnpm install` gets the hook immediately.
- **`scripts/post-merge.sh`** — also calls `install-git-hooks.sh` after every merge.

`scripts/install-git-hooks.sh` is idempotent: it copies the hook when none exists, appends a call when a different hook is already present, and does nothing when the plan-lint hook is already installed. When any `.local/tasks/*.md` file is staged, the hook calls `node scripts/check-failure-gate.mjs --fix-stub`, which appends the required Failure Gate stubs to any non-compliant plan file and then re-stages the patched file. The hook always exits 0 (it auto-fixes rather than blocks), so commits are never rejected outright.

### Failure Gate (hard gate — every plan, every task)

- Every task plan MUST contain both `## Pre-existing failures to ignore` and `## Validation` sections — even when the failures list is empty. A plan missing either is defective; add the stub before any other work.
- Before writing any plan, the Planner completes the discovery checklist (memory scan, recent-task scan, spot-run when applicable) and emits the announcement line: `[FAILURE-GATE] Discovery checklist complete. Pre-existing failures documented: <N>. Validation command: `<command>`.`
- The `## Validation` command is the **ceiling**. The Build agent runs exactly that tier — never a heavier one, for any reason. Escalation is never the Build agent's call.
- Valid validation tiers: `typecheck` (runs `pnpm run typecheck`). The project has no test suites; do not invent heavier tiers.
- Known-flaky patterns: none yet. Record any discovered pattern in `.agents/memory/MEMORY.md` and here.
- TypeScript/typecheck failures are excluded — treat them as task failures, not classifiable pre-existing failures.
- Enforcement: skill at `.agents/skills/failure-gate/SKILL.md`; lint guard `scripts/check-failure-gate.mjs` (strict / `--fix-stub` / `--stubs-only`, scans `.local/tasks/`); auto-remediate pipeline `pnpm --filter @workspace/scripts run check-plans` (fix-stub then strict). Keep all layers in sync when changing the rule.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
