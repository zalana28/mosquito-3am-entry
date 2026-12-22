import { mkdirSync, writeFileSync } from "node:fs";

// The mosquito speaks for itself: one line, at most 100 characters,
// naming the time, a place in the room, and where on the body it bit.
// Joke construction: the precise 3:07 timestamp and the charger glow
// make it sound like a smug confession, then the exposed left ankle
// lands as the betrayal — the blanket was almost a perfect defence.
const line =
  "At 3:07 a.m. I hovered by the charger glow, then bit the left ankle you left outside the blanket.";
const limit = 100;

if (line.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (/[\r\n]/.test(line) || line !== line.trim()) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}
if (line.length > limit) {
  throw new Error(`entry is ${line.length} characters, over the ${limit} limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`ok: ${line.length}/${limit} characters, ${limit - line.length} to spare, written to /output/entry.txt`);
