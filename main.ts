// Defend Your Weirdest Food Combo — peanut butter on a pickle
// (129 characters, gate 1-199). Three concrete mechanisms — crunch, salt,
// cold snap — and the close reframes accident as plan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Peanut butter on a pickle: the crunch argues, the salt agrees, and the cold snap makes the whole thing taste like it was planned.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
