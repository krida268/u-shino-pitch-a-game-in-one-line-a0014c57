import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "FIREFLY: sneak through a lightless forest as its only light — brighten to see the path, dim to hide from everything hunting you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
