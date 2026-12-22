// Empty Mug, 3 PM: one text message, at most 160 characters.
// Angle: the mug files a breaking-news bulletin about its own emptiness.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const message =
  "BREAKING: Local mug empty since 9AM, officials confirm. Owner last seen near the kettle, doing nothing. Experts urge an urgent refill before the 3PM slump wins.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (message.length > 160) {
    throw new Error(`message is ${message.length} chars, over the 160 limit`);
  }
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, message + "\n", "utf8");
  try {
    chmodSync(outPath, 0o644);
  } catch {
    // Grader-owned paths may refuse chmod; the file is already written.
  }
}

main();
