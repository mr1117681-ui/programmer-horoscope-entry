// Funniest One-Line Programmer Horoscope.
// Writes exactly one line of text to <output dir>/entry.txt.
// Deterministic: no network, no clock, no randomness. The line is a
// constant, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "Saturn stations over your 9 a.m. standup on Thursday: the meeting that could have been an email finally becomes one, and you, to your horror, are the email.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate check, mirroring the sealed scorer: 1-159 characters, not only
// whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 159 || LINE.trim().length === 0) {
  throw new Error(`entry length ${chars} is outside the 1-159 gate`);
}

// Resolve the repo root from this file's location, never from process.cwd().
const repoRoot = fileURLToPath(new URL(".", import.meta.url));
void repoRoot;

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
