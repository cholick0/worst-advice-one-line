import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One line, at most 140 characters: the worst advice actually followed,
// with the damage it caused. Draft 2: "trust the process" barbers are a
// crowded angle; the parking-spot escalation is fresher and lands the
// advice, the obedience, and the humiliation in a single beat.
const ENTRY =
  "'Be the bigger person,' Mom said, so I apologized to the man who stole my parking spot and helped him parallel-park into it.";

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
