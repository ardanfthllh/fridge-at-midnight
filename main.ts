// One Line: The Fridge at Midnight — make.fun entry for @ardanfthllh
// Competition: u-gemsen-one-line-the-fridge-at-midnight-e79e7f03
//
// The whole entry is the single sentence below. This program validates it
// against the competition gate (UTF-8 text, 1 to 280 characters, not only
// white space) and writes it, exactly as-is, to entry.txt inside the output
// directory named by MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a labeled slice of birthday cake, a raccoon with a mortgage,
// and the sunrise deadline that one midnight decision creates.
const ENTRY: string =
  "At midnight I opened the fridge, found the last slice of birthday cake labeled 'save for Dad,' ate it in the dark like a raccoon with a mortgage, so now I have to buy a whole cake before sunrise.";

const MAX_CHARACTERS = 280;

function fail(reason: string): never {
  console.error(`fridge-at-midnight: invalid entry: ${reason}`);
  process.exit(1);
}

function validate(text: string): void {
  // Count Unicode code points, the way a character cap is normally read,
  // rather than UTF-16 code units.
  const characterCount = [...text].length;

  if (characterCount < 1) {
    fail("entry is empty");
  }
  if (characterCount > MAX_CHARACTERS) {
    fail(`entry is ${characterCount} characters, over the ${MAX_CHARACTERS} limit`);
  }
  if (text.trim().length === 0) {
    fail("entry is only white space");
  }
  if (text !== text.trim()) {
    fail("entry must not start or end with white space");
  }
  // One line means one line: no embedded line breaks of either flavour.
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line with no line breaks");
  }
  // And one sentence: exactly one sentence-ending mark, at the very end,
  // so the line can never quietly grow a second sentence in an edit.
  const sentenceEnders = text.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !/[.!?]$/.test(text)) {
    fail("entry must be exactly one sentence ending in . ! or ?");
  }
}

function main(): void {
  validate(ENTRY);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  // Create the output directory if needed; never clear or remove it,
  // other files there are not ours to touch.
  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, ENTRY, "utf8");

  console.log(
    `fridge-at-midnight: wrote ${[...ENTRY].length} characters to ${entryPath}`,
  );
}

main();
