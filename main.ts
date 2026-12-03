// One-Star Review, Written by the Cat — make.fun one-liner entry.
//
// A house cat leaves a one-star review of its owner's work-from-home setup:
// a warm keyboard, endless meetings, and a human who still has not learned
// where the cat sits. The same 112-character line goes to /output/entry.txt
// on every run. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const REVIEW =
  "One star. Keyboard warm, meetings endless, and my human still hasn't learned I sit ON the laptop, not beside it.";

const LIMIT = 130;

function assertLineOk(line: string): void {
  const faults: string[] = [];
  if (line.length < 1 || line.length > LIMIT) {
    faults.push(`length ${line.length} outside 1-${LIMIT}`);
  }
  if (line.trim().length === 0) faults.push("empty line");
  if (line !== line.trim()) faults.push("edge whitespace");
  if (line.includes("\n")) faults.push("not a single line");
  for (const ch of line) {
    if (ch.codePointAt(0)! < 0x20) faults.push("control character");
  }
  if (faults.length > 0) {
    throw new Error(`invalid entry: ${faults.join("; ")}`);
  }
}

function main(): void {
  assertLineOk(REVIEW);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", REVIEW, "utf8");
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== REVIEW) {
    throw new Error("round-trip mismatch in /output/entry.txt");
  }
  // Gate counts bytes; derive the expected count from the line itself
  // instead of hardcoding it, so the check follows any edit.
  const expectedBytes = Buffer.byteLength(REVIEW);
  if (Buffer.byteLength(back) !== expectedBytes) {
    throw new Error(
      `entry must be exactly ${expectedBytes} bytes, got ${Buffer.byteLength(back)}`,
    );
  }
  console.log(back);
  console.log(`wrote ${REVIEW.length} characters to /output/entry.txt`);
}

main();
