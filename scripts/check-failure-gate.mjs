#!/usr/bin/env node
// Failure Gate plan-file lint guard (dependency-free).
// See .agents/skills/failure-gate/SKILL.md (layer 2 of the enforcement architecture).
//
// Modes:
//   (default)     strict — report every non-compliant plan file, exit 1 on any issue
//   --fix-stub    append missing required sections / missing Validation inner lines; always exit 0
//   --stubs-only  skip required-headings check; only report placeholder/incomplete Validation content
//
// Valid validation tiers for THIS project (the guard is the authority on tier names):
//   typecheck  → runs `pnpm run typecheck`
// The project has no test suites; do not add speculative tiers here.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const VALID_TIERS = ["typecheck"];
// Resolve relative to the repo root (this script lives in <root>/scripts/),
// so the guard works regardless of cwd.
const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PLAN_DIR = join(REPO_ROOT, ".local/tasks");

const REQ_SECTIONS = ["## Pre-existing failures to ignore", "## Validation"];
const PLACEHOLDER_RE = /<replace with[^>]*>|\[one-line justification\]|<exact command to run>/i;

const PRE_EXISTING_STUB = `
## Pre-existing failures to ignore
None known at plan time. Treat every failure as a potential regression.

**Flaky-test rule:** If a test fails, retry it 3× in isolation before concluding
it is a regression you caused. Only treat a consistent 3/3 failure as your
responsibility.
`;

const VALIDATION_STUB = `
## Validation
**Command:** \`typecheck\`
**Why:** <replace with one-line justification>
**Do not escalate:** Run exactly this command. Pre-existing failures are
handled above — they are never a reason to run a heavier tier.
`;

const INNER_LINES = {
  "**Command:**": "**Command:** `typecheck`",
  "**Why:**": "**Why:** <replace with one-line justification>",
  "**Do not escalate:**":
    "**Do not escalate:** Run exactly this command. Pre-existing failures are\nhandled above — they are never a reason to run a heavier tier.",
};

const mode = process.argv.includes("--fix-stub")
  ? "fix-stub"
  : process.argv.includes("--stubs-only")
    ? "stubs-only"
    : "strict";

// Match section headings only at line start (a `## Validation` mention in
// prose or inline code must not count).
function headingIndex(content, heading) {
  const m = content.match(
    new RegExp(`^${heading.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}\\s*$`, "m"),
  );
  return m ? m.index : -1;
}

function getValidationSection(content) {
  const idx = headingIndex(content, "## Validation");
  if (idx === -1) return null;
  const rest = content.slice(idx + "## Validation".length);
  const next = rest.search(/\n## /);
  return {
    start: idx,
    body: next === -1 ? rest : rest.slice(0, next),
    end: next === -1 ? content.length : idx + "## Validation".length + next,
  };
}

function checkValidationBody(body) {
  const issues = [];
  for (const key of Object.keys(INNER_LINES)) {
    if (!body.includes(key)) issues.push(`missing inner line ${key}`);
  }
  const cmdMatch = body.match(/\*\*Command:\*\*\s*`?([^`\n]+)`?/);
  if (cmdMatch) {
    const tier = cmdMatch[1].trim();
    if (!VALID_TIERS.includes(tier))
      issues.push(
        `invalid tier \`${tier}\` — valid tiers: ${VALID_TIERS.join(", ")}`,
      );
  }
  if (PLACEHOLDER_RE.test(body)) issues.push("unfilled placeholder text");
  return issues;
}

let files;
try {
  files = readdirSync(PLAN_DIR).filter((f) => f.endsWith(".md"));
} catch {
  console.log(`Plan directory ${PLAN_DIR} not found — nothing to check.`);
  process.exit(0);
}

let failed = false;
for (const file of files) {
  const path = join(PLAN_DIR, file);
  let content = readFileSync(path, "utf8");
  const issues = [];

  // Required-headings check (skipped in --stubs-only)
  if (mode !== "stubs-only") {
    for (const section of REQ_SECTIONS) {
      if (headingIndex(content, section) === -1) {
        if (mode === "fix-stub") {
          const stub =
            section === "## Validation" ? VALIDATION_STUB : PRE_EXISTING_STUB;
          content = content.trimEnd() + "\n" + stub;
          writeFileSync(path, content);
          console.log(`${path}: appended stub for "${section}"`);
        } else {
          issues.push(`missing required section "${section}"`);
        }
      }
    }
  }

  // Validation completeness check
  const val = getValidationSection(content);
  if (val) {
    let body = val.body;
    if (mode === "fix-stub") {
      let changed = false;
      for (const [key, line] of Object.entries(INNER_LINES)) {
        if (!body.includes(key)) {
          body = body.trimEnd() + "\n" + line + "\n";
          changed = true;
        }
      }
      if (changed) {
        content =
          content.slice(0, val.start) +
          "## Validation" +
          body +
          content.slice(val.end);
        writeFileSync(path, content);
        console.log(`${path}: inserted missing Validation inner line(s)`);
      }
    } else {
      issues.push(...checkValidationBody(body));
    }
  }

  if (issues.length) {
    failed = true;
    console.error(`✗ ${path}`);
    for (const issue of issues) console.error(`   - ${issue}`);
  }
}

if (mode === "fix-stub") {
  console.log("fix-stub complete (always exits 0).");
  process.exit(0);
}
if (failed) {
  console.error(
    "\nFailure Gate lint failed. Fix the issues above (see .agents/skills/failure-gate/SKILL.md).",
  );
  process.exit(1);
}
console.log(`✓ ${files.length} plan file(s) compliant.`);
