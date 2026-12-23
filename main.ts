import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** One sentence, spoken by the phone at 3% battery, at most 140 characters. */
const LINE =
  "At 3% battery, I’m taking your 6 a.m. alarm to the grave; you ignored my warnings anyway.";

const LIMIT = 140;
const DEFAULT_OUTPUT = "/output/entry.txt";

function validate(line: string): string {
  const text = line.trim();
  if (text.length === 0) {
    throw new Error("Entry is empty.");
  }
  if (/\r|\n/.test(text)) {
    throw new Error("Entry must be exactly one line.");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("Entry contains a control character.");
  }
  if (Array.from(text).length > LIMIT) {
    throw new Error(`Entry is longer than ${LIMIT} characters.`);
  }
  return text;
}

function main(): void {
  const target = process.argv[2] ?? DEFAULT_OUTPUT;
  const line = validate(LINE);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  console.log(`${Array.from(line).length} characters written to ${target}`);
}

main();
