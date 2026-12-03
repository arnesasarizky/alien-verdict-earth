import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Earth, filed by a disappointed alien tourist.
// Two sentences, 240 characters: a hotel-amenity complaint (ocean-view room
// that overlooks a car park, a shuttle that runs on dead animals, locals
// handing over small green paper) that closes on the review-site verdict.
const ENTRY =
  "The listing promised an ocean view, but my room overlooked a car park, and the shuttle runs on the remains of dead animals. The locals kept handing me small green paper and expecting delight, and nobody warned me the sky leaks, so one star.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// The gate admits 1–250 UTF-8 characters; refuse to write an invalid entry.
if ([...ENTRY].length < 1 || [...ENTRY].length > 250) {
  throw new Error(`entry is ${[...ENTRY].length} characters, gate needs 1-250`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
