// The Funniest Lazy One-Liner — make.fun bounty
// u-pad1221-the-funniest-lazy-one-liner-f1153ad7
// Writes one lazy one-liner (1-200 chars, single line) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2 (content revision): sharper setup ("cure my laziness" names the flaw the coach
// is meant to fix) and sharper punchline — the coach doesn't ask to be taught, he asks
// to enrol: "if I take students" turns the lazy person into the master of the craft.
const LINE =
  "I hired a life coach to cure my laziness. He watched me nap for an hour, then asked if I take students.";

const MAX_CHARS = 200;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
