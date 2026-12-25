import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { SENTENCE } from "./sentence.ts";

const outputPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");

export function validateEntry(text: string): string | null {
  if (text.length < 1) return "sentence is empty";
  if (text.length > 199) return `sentence is too long (${text.length} chars)`;
  return null;
}

const sentence = SENTENCE;

const invalid = validateEntry(sentence);
if (invalid) {
  console.error(`Invalid entry: ${invalid}`);
  process.exit(1);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence, "utf8");
console.log(`Wrote ${outputPath} (${sentence.length} chars)`);