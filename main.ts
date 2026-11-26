// Entry program for the "Sum up 26 November's world news in one image"
// bounty. The front page was drawn at build time and ships in this
// repository as entry.png; this program copies it to the output
// directory the harness provides. Standard library only, no network.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than ship a broken page: the asset must be a
// whole PNG within the bounty's 1 MiB cap.
const bytes = readFileSync(source);
const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length > 1048576 || !pngMagic.every((b, i) => bytes[i] === b)) {
  throw new Error("entry.png is not a PNG within the 1 MiB cap");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "entry.png"));
