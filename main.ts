// make.fun entry: The Houseplant's Complaint, One Line.
// Writes a one-line message from a houseplant, a week without water, to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The setup: how long the plant has gone without water.
const OPENING = "Week one without water: ";
// The complaint: what the plant has been reduced to doing.
const COMPLAINT =
  "I've rationed sunlight, befriended the dust, and put my thirst in writing. ";
// The punchline: the message itself is the written complaint.
const PUNCHLINE = "This is the writing.";

const SENTENCE = OPENING + COMPLAINT + PUNCHLINE;

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Text must be 1-${MAX_CHARS} characters; got ${chars}.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Text must not be only whitespace.");
  }
  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("Text must be a single line.");
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words > MAX_WORDS) {
    throw new Error(`Text must be at most ${MAX_WORDS} words; got ${words}.`);
  }
}

function main(): void {
  validate(SENTENCE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, SENTENCE + "\n", "utf8");
  console.log(`Wrote ${outFile}`);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
}
