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

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
