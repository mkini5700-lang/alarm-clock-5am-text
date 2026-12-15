// The 5 A.M. Alarm Clock Text-Off.
//
// Internal round-robin winner (7-0 against seven other angles, see
// TOURNAMENT.md), then genuinely revised before entry:
//   - "Final boarding call for 5 a.m." tightened to "Final boarding call,
//     5 a.m.", so it reads like a text barked over a gate speaker rather
//     than a sentence explaining itself;
//   - "your dream was standby" became "your dream didn't make standby",
//     which is clearer on a half-asleep first read and crueller: the
//     dream was not even waitlisted, it was turned away.
// The departure-board framing is what separated it from the runner-up:
// the bed, the dream, and consciousness all leave on schedule, and only
// the owner is late.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Three beats: the boarding call, the closed gate and the rejected
// dream, and consciousness taxiing off without the sleeper.
const beats = {
  call: "Final boarding call, 5 a.m.:",
  gate: "the bed has closed its gate, your dream didn't make standby,",
  taxi: "and consciousness is taxiing without you.",
} as const;

const line = [beats.call, beats.gate, beats.taxi].join(" ");

function validate(text: string): void {
  if (text.trim().length < 1) throw new Error("entry must not be blank");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.length > 140) {
    throw new Error(`entry must be at most 140 characters, got ${text.length}`);
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("entry must have no leading, trailing, or double spaces");
  }
}

validate(line);

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

// Read back and confirm the file on disk is exactly the validated line.
const written = readFileSync(outputPath, "utf8");
if (written !== line + "\n") {
  throw new Error("read-back mismatch: output file differs from the validated line");
}
validate(written.trimEnd());
