// What Your Phone Battery Really Thinks of You Wins
// One line, 25 words or fewer, in the voice of a phone battery at 3%.

const fs = require("fs");
const path = require("path");

const LINE =
  "You spent me on 2 a.m. cereal rankings and left my charger at home. I have three percent and no further comment.";

// Self-checks: the brief demands one short line, 25 words or fewer.
const words = LINE.trim().split(/\s+/).filter(Boolean);
if (words.length > 25) {
  throw new Error(`Line is ${words.length} words; the limit is 25.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks.");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing space.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`Word count: ${words.length}/25`);
