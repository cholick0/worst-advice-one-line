import { mkdirSync, writeFileSync } from "node:fs";

// One line, at most 140 characters: the worst advice actually followed,
// with the damage it caused. Draft 1: barber / wedding.
const ENTRY =
  "'Trust the process,' my barber said mid-cut; I paid, tipped, and showed up to my sister's wedding as a startled monk.";

if ([...ENTRY].length > 140 || ENTRY.includes("\n")) {
  throw new Error("entry must be one line of at most 140 characters");
}

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} characters`);
