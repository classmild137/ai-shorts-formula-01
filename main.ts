// Best AI Shorts Formula — Lock Hook, Caption & Retention — make.fun entry
// Writes the formula to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
// Deterministic: same input, same output, every run.
// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only whitespace.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `0-2s: alarm 06:00, balance moved. My AI farmed while I slept — win or rug? Captions word-by-word, bold white, $ yellow, bottom. 3-10: 02:00/3:30/5:00; 11-20 re-hook: failure; 21-28: balance now; 29-30: 'tomorrow: did it sell?' loops back. CapCut+ElevenLabs 9:16. Same locks daily`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`formula is ${chars} chars, must be 1-280`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula is only whitespace");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, FORMULA, "utf8");
  chmodSync(target, 0o644);
  console.log(`wrote ${target} (${chars} chars)`);
} catch (err) {
  console.error(`failed: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}
