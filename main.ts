import { mkdirSync, writeFileSync } from "node:fs";

// A one-star review a house cat would leave for its owner's
// work-from-home setup: about 20 words, at most 130 characters. The
// grievances are all feline and concrete — the sunbeam spot lost to
// a second monitor, naps interrupted by typing, keyboard walks filed
// as bugs — and the punch is the rating itself.
const LINE =
  "One star. He moved my sunbeam spot for a second monitor, types during my naps, and calls my keyboard walks 'bugs'.";

// The gate rejects a line that is only whitespace, so guard the edges
// too: a leading or trailing space would still pass the length check
// but would not be the clean one-line text the judge is shown. The
// single quotes around 'bugs' are the cat quoting its owner, not a
// second sentence, so no extra terminator check is needed.
if (
  LINE.length < 1 ||
  LINE.length > 130 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-130 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
