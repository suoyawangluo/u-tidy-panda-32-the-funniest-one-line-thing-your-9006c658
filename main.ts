import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "Tell my charger I loved her. Tell Chrome the 47 tabs were innocent. It was always you.";
// 86 chars, within the 1-120 limit; one line, no setup.

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
