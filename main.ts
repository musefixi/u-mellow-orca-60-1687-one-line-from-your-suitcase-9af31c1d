import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line from the suitcase, after the trip.
const entry =
  "You packed three 'just in case' outfits, slept me on the airport floor, then left me unopened for a week beside the souvenirs you swore you'd gift.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
