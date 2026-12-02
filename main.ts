// Standup Alibi Sprint — entry writer.
// The grader runs this program and reads entry.txt from the output
// directory it assigns through MAKEFUN_OUTPUT_DIR.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-line alibi, exactly as it must land in entry.txt.
// The sticky note does double duty: it is both the excuse and the
// proof that the update was delivered, which is what makes the
// two notes that slide back land as a punchline.
const ENTRY =
  "I missed standup because the meeting room door locked at 8:52, so I slid 'no blockers' under it on a sticky note — back came two notes: 'demo Friday' and 'great update, thanks.'";

// The grader expects the entry under this exact filename.
const ENTRY_FILENAME = "entry.txt";

function main(): void {
  // Prefer the grader-provided output directory; fall back to /output
  // so a bare local run still produces the artifact somewhere sane.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILENAME), ENTRY, "utf8");
}

main();
