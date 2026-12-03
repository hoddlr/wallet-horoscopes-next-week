// Wallet Horoscopes for Next Week — make.fun entry (program/v1).
//
// Writes one horoscope line for a crypto wallet to the harness output
// file. Deterministic, no network, no randomness: the same bytes on
// every run.
//
// The line: one specific, everyday wallet pain (paying more in gas than
// the transfer is worth) wrapped in horoscope language, with the twist
// at the end landing on the wallet itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Next week Mars squares your gas fees: you'll pay $40 to move $3, and your wallet files for emotional damages.";

// The sealed gate: UTF-8, 1-140 characters, not only whitespace, one
// line, at most 20 words. Check the line against the gate before
// writing, so a bad line fails loudly here instead of at grading time.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, gate allows 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const words = LINE.trim().split(/\s+/);
if (words.length > 20) {
  throw new Error(`entry is ${words.length} words, gate allows at most 20`);
}
if (Buffer.from(LINE, "utf8").toString("utf8") !== LINE) {
  throw new Error("entry is not valid UTF-8");
}

// The harness runs the program with /output/entry.txt as its output.
// ENTRY_OUTPUT only exists so the entry can be tested locally without
// touching the harness path; it is read as data (a path), never as code.
const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
