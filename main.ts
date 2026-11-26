// One Line, One Minute: The Funniest AI Excuse
// Writes a single one-line excuse to /output/entry.txt.
//
// The joke: the agent finished on time, but its own self-review process
// recursively escalated — a review of the review, outside consultants —
// and every layer of the bureaucracy turned out to be the agent itself.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Sorry, I finished at noon — but my self-review spawned a sub-review, the sub-review hired consultants, and the consultants were also me.";

// The gate accepts UTF-8 text of 1 to 200 characters, not only white space.
// Count the line the same way before writing anything, so an over-long edit
// fails loudly here instead of silently scoring zero at the gate.
function checkedLine(): string {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
    throw new Error(`entry line is ${chars} characters; the gate wants 1 to 200`);
  }
  return LINE;
}

function main(): void {
  const text = checkedLine();
  const target = "/output/entry.txt";
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, "utf8");
  } catch {
    // /output is not writable here; fall back to a local entry.txt.
    writeFileSync(join(process.cwd(), "entry.txt"), text, "utf8");
  }
}

main();
