// Placard from 3026
//
// Entry for the make.fun bounty "Placard from 3026: Explain a 2026
// Household Object to Future Archaeologists". The program writes a single
// sentence of museum copy — a wall card from the year 3026 describing an
// air fryer — to /output/entry.txt, where the contest's sealed gate checks
// it is UTF-8 text of 1 to 280 characters, not only white space.
//
// The card was chosen from the eight candidates drafted and scored in the
// parent folder's CANDIDATES.md: the air fryer is the defining countertop
// appliance of 2026, and the card names its real particulars — frozen
// potatoes, the drawer shaken midway at a beep, and the era's sober belief
// that food cooked by hurried air carried less consequence than oil.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The wall card, kept in its curatorial parts: the label a gallery prints
// first, the object as the catalogue describes it, the ritual its owners
// performed, and the doctrine the card records without comment.
const LABEL = "Air Fryer (2026):";
const OBJECT =
  "A countertop convection vessel in which households reheated frozen potatoes at 200 degrees,";
const RITUAL = "shaking the drawer midway as instructed by a beep,";
const DOCTRINE =
  "in the belief that food cooked by hurried air carried less consequence than food cooked by oil.";

function wallCard(): string {
  return [LABEL, OBJECT, RITUAL, DOCTRINE].join(" ");
}

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, wallCard() + "\n", "utf8");
}

main();
