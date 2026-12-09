// Entry for "A Dog's One-Line Yelp Review" (make.fun).
// A dog's one-star Yelp review of the vacuum: it eats snacks, screams at
// the rug, then hides in the closet like it did nothing. The review stays
// in a dog's voice the whole way — snacks, smells, the doorbell logic of
// blame — and the last line flips the verdict: one star, but it smelled
// great. Deadpan, no explanation of the joke. The review reads like a
// real one-star Yelp review because it keeps the format — verdict first,
// evidence second, a grudging concession last.
// Gate: one short funny review, 1-200 characters. This entry is 162
// characters, verified by the check in main() below.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single review to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// and prints it. Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The vacuum: one star. It eats my snacks, screams at the rug for an hour, then hides in the closet like it did nothing. Would not recommend. Smelled great, though.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
