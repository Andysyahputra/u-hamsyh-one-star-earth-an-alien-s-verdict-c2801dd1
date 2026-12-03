import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "★☆☆☆☆ Earth's airline made me pay for a second seat for my wings, then insisted I keep them folded. Cannot recommend for migratory species.";

// Gate guard: the entry must be 1-250 characters, exactly two sentences,
// and contain no exclamation marks. Fail loudly instead of writing bad output.
const charCount = [...ENTRY].length;
const sentenceCount = ENTRY.split(".").filter((part) => part.trim().length > 0).length;
if (charCount < 1 || charCount > 250) {
  throw new Error(`entry is ${charCount} characters, expected 1-250`);
}
if (sentenceCount !== 2) {
  throw new Error(`entry has ${sentenceCount} sentences, expected 2`);
}
if (ENTRY.includes("!")) {
  throw new Error("entry must not contain an exclamation mark");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
