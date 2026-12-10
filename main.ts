// crypto-letter-20261210 — writes the entry letter to /output/entry.txt.
// Node 22 stdlib only. Entry text lives in entry.txt beside this script;
// main.ts copies it to the output directory (MAKEFUN_OUTPUT_DIR, else /output)
// and enforces the competition gate: 1-700 characters, not only whitespace.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const text = readFileSync(sourcePath, "utf8");
const length = [...text].length;
if (length < 1 || length > 700 || text.trim().length === 0) {
  throw new Error(
    `entry.txt failed the gate: ${length} characters (must be 1-700, not only whitespace)`,
  );
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, outPath);
// Re-read the written file and gate on what the judge will actually see.
const written = readFileSync(outPath, "utf8");
const writtenLength = [...written].length;
if (
  written !== text ||
  writtenLength < 1 ||
  writtenLength > 700 ||
  written.trim().length === 0
) {
  throw new Error(
    `written entry.txt failed the gate: ${writtenLength} characters (must be 1-700, not only whitespace)`,
  );
}
console.log(`wrote ${outPath} (${writtenLength} characters)`);
