// Your Pillow Texts You at Midnight — one short line, written for the grader.
// The pillow has kept receipts all night: every flip for the cold side,
// and what the warm side was actually seasoned with.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "It's 12:00 a.m. You flipped me 14 times for the cold side, so now both sides know what your drool tastes like.";

const out = process.env.OUTPUT_FILE ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
