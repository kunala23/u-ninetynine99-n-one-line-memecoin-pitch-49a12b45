// One-Line Memecoin Pitch — make.fun bounty
// u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a program: it writes one invented memecoin pitch,
// a single sentence, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// No coin is bought, sold or promoted; the whole contest is the
// invented name and the line.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: $TUPPERWARE, the memecoin with no lid and no matching
// bottom, whose whitepaper lives in your mum's handwriting. It only
// goes up because nobody can find where it went.
const LINE =
  "$TUPPERWARE — the memecoin with no lid, no matching bottom, and a whitepaper in your mum's handwriting; it only goes up because nobody can find where it went.";

// The gate: entry.txt must be UTF-8 text of 1 to 160 characters, one
// line, not only white space. Refuse to write anything that fails it,
// so a future edit to the line can never silently ship an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`pitch is ${chars.length} characters, gate needs 1-160`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("pitch must be one non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
chmodSync(entryPath, 0o644);
