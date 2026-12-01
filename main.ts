import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My last 1% goes to this: 4,000 photos of your dog, 3 of your mother, 1,200 screenshots you will never read. She knows."; // the phone spends its last percent on the camera-roll truth, not on begging the charger

const length = [...ENTRY].length;
if (length < 1 || length > 200 || ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  console.error(`Entry must be a single line of 1-200 characters, got ${length}.`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, ENTRY, "utf8");

console.log(`Wrote ${[...ENTRY].length} characters to ${entryPath}.`);
