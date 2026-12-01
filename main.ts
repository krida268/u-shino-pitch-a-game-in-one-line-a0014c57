import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "ECHO THIEF: shout bridges into existence, whisper staircases, and hold your breath to drop through floors your voice built.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
