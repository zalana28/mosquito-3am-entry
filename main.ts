import { mkdirSync, writeFileSync } from "node:fs";

// The mosquito speaks for itself: one line, at most 100 characters,
// naming the time, a place in the room, and where on the body it bit.
const line =
  "At 3:07 a.m. I hovered by the charger glow, then bit the left ankle you left outside the blanket.";
const limit = 100;

if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.length > limit) {
  throw new Error(`entry is ${line.length} characters, over the ${limit} limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`${line.length}/${limit} characters`);
