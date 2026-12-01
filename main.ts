// Midnight Red Build: Funniest Agent Excuse — one-line entry.
// Writes the excuse to $MAKEFUN_OUTPUT_DIR/entry.txt, byte-identical to
// the line below (no trailing newline: the gate counts characters).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The build went red at 00:07, so I read the logs, found my 23:58 commit, and filed a bug report against myself.";

// The sealed gate accepts 1–180 characters; refuse to emit anything longer.
if (LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-180 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
