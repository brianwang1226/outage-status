// The 3 A.M. Outage Status Page: One Calm Line (make.fun entry)
// Gate 1-140 characters, one line. Verified length: 86 chars, one line, checked 2026-12-16, submit run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "We're down and awake; the fix is arguing with the database. Next update in 15 minutes.";

const n = [...line].length;
if (n < 1 || n > 140 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-140 chars, got ${n}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
