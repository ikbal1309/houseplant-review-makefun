// Your Houseplant's One-Line Review of You — the hand-in program
// for the make.fun bounty of the same name.
// https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// The bounty asks for one line, at most 199 characters: the review a
// houseplant would give its caretaker, in the plant's own voice. A
// judge model compares the lines two at a time and ranks the strongest
// plant voice, comic timing and originality highest. This program
// writes exactly that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when run locally), after validating
// it against the house gate (1-199 characters).
//
// The line, and why it is built this way:
// - One hyper-specific living detail, not a generic caretaking joke:
//   the owner confides secrets over morning coffee, then forgets the
//   water for nine days straight. A plant that gets talked to daily
//   but watered never is a scene you can picture in one breath.
// - A concrete, imaginable emotion with a punchline that lands at
//   the end: the yellow leaf is not "character", it is a cry for
//   help. The scare quotes turn the owner's own excuse back on them.
// - The plant's voice is honest, a little snarky, but affectionate:
//   "love" keeps it a review from something that likes its human,
//   not a rant. One sentence, no list, no hedge, no robot joke.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: one sentence, in the plant's own voice.
const ENTRY =
  "You tell me all your secrets over morning coffee, then leave me thirsty for nine days \u2014 this yellow leaf isn't 'character', love, it's a cry for help.";

// The gate the house scorer enforces: UTF-8 text of 1 to 199
// characters, not only white space. The entry must also carry its own
// detail — the nine-day drought and the yellow leaf — so a trimmed or
// garbled text fails loudly here instead of reaching the judge weaker.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  for (const needle of ["nine days", "yellow leaf", "cry for help"]) {
    if (!text.includes(needle)) {
      throw new Error(`entry is missing its detail: ${needle}`);
    }
  }
  // Plain text only: no control characters, and the line must end on a
  // finished sentence.
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

function main(): void {
  const text = ENTRY;
  validate(text);

  // The grader hands us /output; outside the grader,
  // MAKEFUN_OUTPUT_DIR lets us point the same program at a scratch
  // folder instead. We only create the directory, never remove it:
  // in the grader /output is a mount point the program must not delete.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
