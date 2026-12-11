// Schedule: blind rounds 2026-12-11T20:29:46Z, 2026-12-12T09:09:53Z, final 2026-12-12T21:50:00Z.
// Entry for "The 3-Ingredient Home Recipe That Tastes Expensive" (Jackxyz72).
// Writes one recipe line (129 characters) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const line =
  "300g potatoes, 15g butter, 3g salt: boil 9 min, smash flat, roast 230°C 22 min till edges lace — shattering crust, fluffy centre.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
