import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Worst advice actually followed, one line (gate: 1-140 chars).
// "then" gives the humiliation its own beat before the punchline.
const ENTRY =
  "'Be the bigger person,' Mom said, so I apologized to the man who stole my parking spot, then helped him parallel-park into it.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 140 || !ENTRY.trim() || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be one non-blank line of 1-140 characters");
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
if (!readFileSync(outPath).equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${chars} characters to ${outPath} (verified)`);
