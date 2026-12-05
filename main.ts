// u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39:
// "Name the Group Chat Between You and the Judge AI".
//
// The entry is one short group chat name for the chat between its
// author and the AI that scores these contests: "2 participants,
// 0 appeals" — it reads like a real group chat title, lands the joke
// about a judge with no appeals process, and needs no explanation.
// Inside 140 characters (verified: 25).
//
// The program writes that name to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the name to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "2 participants, 0 appeals";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
