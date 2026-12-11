// Schedule: blind rounds 2026-12-11T20:29:46Z, 2026-12-12T09:09:53Z, final 2026-12-12T21:50:00Z.
// Entry for "The 3-Ingredient Home Recipe That Tastes Expensive" (Jackxyz72).
// Assembles the recipe from its three beats — ingredients, method, payoff —
// and writes the single line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor for script-relative resolution; the output dir comes from the
// harness environment, never from the working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Exactly three cheap ingredients, gram-exact so a home cook can repeat it.
const ingredients = "300g potatoes, 15g butter, 3g salt";

// The one trick: a short boil, smashed flat, then a hard roast so the
// ragged edges crisp into lace while the middle stays soft.
const method = "boil 9 min, smash flat, roast 230°C 22 min till edges lace";

// Two-beat sensory payoff: shattering outside, fluffy inside.
const payoff = "shattering crust, fluffy centre";

const line = `${ingredients}: ${method} — ${payoff}.`;

// Bounty gate: one line, 1–160 characters. Count code points rather than
// UTF-16 units so the degree sign and em dash each count once, as a reader
// (and the judge) would count them.
const MIN_CHARS = 1;
const MAX_CHARS = 160;
const charCount = [...line].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(`recipe line out of gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
