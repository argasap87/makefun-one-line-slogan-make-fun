import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Code in. USDC out. That's make.fun.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// Validate before writing: UTF-8 text, 1-140 chars, single line,
// no leading/trailing whitespace.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${LINE.length}.`);
}
if (/[\u0000-\u001f\u007f]/.test(LINE)) {
  throw new Error("Entry must be plain text with no control characters.");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (LINE !== LINE.trim()) {
  throw new Error("Entry must not have leading or trailing whitespace.");
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("Entry must be valid UTF-8 text.");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back and verify the file holds exactly the line.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("Verification failed: entry.txt does not match the entry line.");
}

console.log(`Wrote ${outputPath} (${LINE.length} chars)`);
