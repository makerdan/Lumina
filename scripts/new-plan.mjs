#!/usr/bin/env node
// Scaffolds a new plan file in .local/tasks/ pre-filled with both required
// Failure Gate sections. Usage:
//   node scripts/new-plan.mjs <filename>          # e.g. task-8.md or task-8
//   node scripts/new-plan.mjs <filename> "Title"  # optional one-line title
//
// The file is created only if it does not already exist.
// After writing, the file is immediately compliant with check-failure-gate.mjs
// (strict mode) — no fix-stub round-trip needed.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const PLAN_DIR = join(REPO_ROOT, ".local/tasks");

const [, , rawName, title] = process.argv;

if (!rawName) {
  console.error("Usage: node scripts/new-plan.mjs <filename> [title]");
  console.error("  e.g. node scripts/new-plan.mjs task-8.md");
  process.exit(1);
}

const filename = rawName.endsWith(".md") ? rawName : `${rawName}.md`;
const outPath = join(PLAN_DIR, filename);

if (existsSync(outPath)) {
  console.error(`Error: ${outPath} already exists. Aborting to avoid overwrite.`);
  process.exit(1);
}

const heading = title ? `# ${title}` : `# ${filename.replace(/\.md$/, "")}`;

const content = `${heading}

## Goal

<!-- Describe what this task achieves and why. -->

## Steps

<!-- List the implementation steps. -->

## Pre-existing failures to ignore
None known at plan time. Treat every failure as a potential regression.

**Flaky-test rule:** If a test fails, retry it 3× in isolation before concluding
it is a regression you caused. Only treat a consistent 3/3 failure as your
responsibility.

## Validation
**Command:** \`typecheck\`
**Why:** Ensures no TypeScript regressions were introduced by this task.
**Do not escalate:** Run exactly this command. Pre-existing failures are
handled above — they are never a reason to run a heavier tier.
`;

mkdirSync(PLAN_DIR, { recursive: true });
writeFileSync(outPath, content, "utf8");
console.log(`Created: ${outPath}`);
console.log("Both required Failure Gate sections are pre-filled and compliant.");
