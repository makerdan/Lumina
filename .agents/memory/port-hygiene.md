---
name: Port hygiene policy
description: Durable runtime-hygiene rules for services in this workspace
---

- Policy: every service's dev entrypoint must sweep its own port (via the canonical free-ports script in the repo's scripts package) before binding, and read its port from `PORT`. Apply to any new service.
- **Why:** prevents EADDRINUSE on workflow restarts and stale-process zombies; a single canonical sweep script avoids divergent ad-hoc kill logic.
- The Replit preview proxy drops idle WebSockets after ~30s; only native protocol-level ping frames reset the timer. Any Vite artifact needs an HMR keepalive plugin pinging every ~20s (pattern lives in the mockup sandbox).
- Health probes must hit a route that reaches the backend; through the shared proxy an SPA fallback can return a lying 200, so probe the service port directly.
- The free-ports env guard is permanent — never remove it as "scaffolding".
