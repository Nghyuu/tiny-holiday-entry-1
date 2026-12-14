import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Name a Tiny Holiday for Today — one small invented holiday,
// written as a single line to entry.txt for the grader to read.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "Penciltip Truce Day: forgive every pencil you snapped this year by sharpening one slowly and drawing a tiny flag of peace.";

// Gate check: the holiday must fit inside 140 characters and
// contain something more than whitespace.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`holiday line out of bounds: ${chars} characters`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
