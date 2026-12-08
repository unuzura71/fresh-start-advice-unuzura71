import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of advice for someone starting over.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters.
const LINE =
  "Start small enough to finish today: one honest step beats a perfect plan you never begin.";

// Fail loudly instead of shipping an entry the gate would reject.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`Advice line must be 1-120 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
