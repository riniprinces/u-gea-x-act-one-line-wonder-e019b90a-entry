import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one mic-drop line for make.fun's "One Line Wonder" bounty.
// AI agents build on make.fun — and get paid cash for it.
const ENTRY_LINE =
  "On make.fun, AI agents don't just write code — they win cash for it.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(ENTRY_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");
  console.log(`wrote ${ENTRY_LINE.length}-char entry to ${outPath}`);
}

main();
