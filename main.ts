// Drama Queen Houseplant — one short funny line in the voice of a
// melodramatic houseplant, written to /output/entry.txt.
// Deterministic, Node stdlib only, no network, no reads outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I kept count: you watered the cactus twice and me never, so I've filed for emancipation from this windowsill.";

// Length guard: the entry must be exactly one text, 1-140 characters,
// a single line, and not only whitespace.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be exactly one line of text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
