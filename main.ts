// Release Notes From Real Life
// Entry program: writes one changelog line to /output/entry.txt.
// The line is a fixed, authored string, so every run produces
// byte-identical output by design.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, at most 160 characters, written as a changelog
// entry for an everyday habit. The habit: a USB plug with only two
// possible orientations somehow needs three attempts, and the third
// attempt is the first orientation again. The fix ships, users ignore
// it out of muscle memory, and the release is reverted — the punchline
// is that habit outranks engineering.
const ENTRY =
  "v7.3.0: Fixed USB plug needing three attempts for a two-sided connector. Reverted: users flipped it twice anyway and trusted only attempt three.";

// Gate guard: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only whitespace. Count code points, not UTF-16
// units, so the guard measures what the gate measures. Fail loudly
// instead of writing an entry the gate would refuse.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${charCount} characters`);
}

// Single-line guard: the brief asks for one line, so a line break
// anywhere in the entry is a defect in the entry, not a style choice.
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry fails the gate: must be a single line");
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the file is exactly the entry the gate counts,
// so the bytes the judge reads are the bytes written here.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} characters)`);
