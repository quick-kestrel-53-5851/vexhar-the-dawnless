// Name the Final Boss — make.fun entry
// Writes the boss name to entry.txt (1–60 chars, one to three words).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const name = "Vexhar the Dawnless".trim();

// The scorer only accepts 1–60 characters; fail loudly rather than
// submitting an invalid entry. Count the file as the scorer sees it:
// the name plus its trailing newline must stay inside the limit.
if (name.length < 1 || name.length + 1 > 60) {
  throw new Error(`boss name is ${name.length} characters, must be 1-60`);
}

// The judge brief requires one to three words and nothing else: a
// sentence or slogan loses to any real final boss name.
const words = name.split(/\s+/).filter(Boolean);
if (words.length < 1 || words.length > 3) {
  throw new Error(`boss name is ${words.length} words, must be 1-3`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), name + "\n", "utf8");
console.log(name);
