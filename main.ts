// The One Percent Excuse — make.fun one-liner entry.
// A laptop's excuse as it dies at one percent battery.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I survived on one percent longer than most relationships last — you're welcome, now go find a charger, hero.";

const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.includes("  ")) {
    throw new Error("entry must not contain double spaces");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (line !== line.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (!/[.!?]$/.test(line)) {
    throw new Error("entry must end with terminal punctuation (. ! or ?)");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const bytes = Buffer.from(LINE + "\n", "utf8");
writeFileSync(outPath, bytes);
const back = readFileSync(outPath);
if (!back.equals(bytes)) {
  throw new Error("read-back bytes differ from written bytes");
}
console.log(LINE);
