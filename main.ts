// Standup Alibi Sprint — make.fun entry.
// Writes one sentence to entry.txt in the output directory: the funniest
// excuse for missing the morning standup, chosen by judge duels against the
// strongest live field entries (see README).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed standup because the stairwell door locked at 8:52, and I wrote 'no blockers' backwards on the fogged glass until they marked me present and volunteered me to demo.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the sealed scorer accepts 1..180 characters of UTF-8 text.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 180) {
  throw new Error(`entry is ${charCount} characters, outside the 1..180 gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${charCount} characters)`);
