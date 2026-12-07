// One Line, No Mercy: Roast Your Codebase — make.fun entry.
// The roast counts the contradictions: several auth systems, competing
// truths, and documentation for a project that no longer exists.
// Writes one original line (1-180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Your codebase has three auth systems, two sources of truth, and a README confidently documenting a fourth project that no longer exists.`;

// Codebase-roast gate: no mercy, but stay inside 180 chars one line.
if (LINE.length > 180 || /[\r\n]/.test(LINE)) throw new Error("gate");
console.log(`codebase roast gate ok: ${LINE.length}/180`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one roast line, inside the 180-char gate.
