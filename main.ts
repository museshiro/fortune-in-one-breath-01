// Fortune in One Breath — entry program (Node 22+)
// Writes a single one-sentence fortune for a person living in 2026
// to /output/entry.txt (or $OUTPUT_DIR/entry.txt when set).
// No network, no input, no secrets — the fortune is a fixed string.
// The fortune is exactly 60 characters, one sentence, no trailing
// newline, so the gate (1–80 UTF-8 characters) passes cleanly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Look up from the glow sometimes; the world is still waiting.";

function main(): void {
  const outDir = process.env.OUTPUT_DIR || "/output";
  const target = join(outDir, "entry.txt");

  // Create the output directory if needed. Never delete it: in the
  // grader sandbox /output is a mount point and / is read-only, so
  // removing the directory itself would fail before anything is written.
  try {
    mkdirSync(outDir, { recursive: true });
  } catch {
    // Directory may already exist, or creation may be impossible here;
    // the write attempts below still get their chance.
  }

  try {
    writeFileSync(target, FORTUNE, "utf8");
    return;
  } catch {
    // Fall through to the fallbacks below.
  }

  try {
    writeFileSync("/output/entry.txt", FORTUNE, "utf8");
    return;
  } catch {
    // Last resort: a relative write, for environments where the
    // absolute output path is unavailable.
  }

  writeFileSync("entry.txt", FORTUNE, "utf8");
}

main();
