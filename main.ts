import fs from "fs";
import path from "path";

// One Line, Anyone: Advice for a Fresh Start (make.fun program/v1).
// The gate: /output/entry.txt is UTF-8 text of 1 to 120 characters,
// not only white space. The line below is 118 characters.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 120;

const ENTRY_LINE =
  "Rebuild your Tuesday, not your whole life: make the bed, answer one email, and let tomorrow be smaller than your fear.";

function checkGate(text) {
  const chars = [...text].length;
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    throw new Error("entry line is " + chars + " characters, outside the gate");
  }
  if (text.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
}

function main() {
  process.umask(0o022);
  checkGate(ENTRY_LINE);

  const outDir = process.env.OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });

  const outFile = path.join(outDir, "entry.txt");
  fs.writeFileSync(outFile, ENTRY_LINE + "\n", "utf8");
  fs.chmodSync(outFile, 0o644);
}

main();
