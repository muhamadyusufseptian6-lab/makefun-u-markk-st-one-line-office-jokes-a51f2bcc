// One-Line Office Jokes — entry program (Node 22, stdlib only, deterministic).
// Writes one single-line office joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Someone kept stealing my lunch from the office fridge, so I labelled it 'Dave's stool sample' — three weeks later it's still there, and someone left an apology Post-it.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // resolved from the script location, not process.cwd()

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
