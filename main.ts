// The 3 A.M. Outage Status Page: One Calm Line
// One calm line for the 3 a.m. status page: honest, awake, and on a clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "We're down and awake; the fix is arguing with the database. Next update in 15 minutes.";

const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry length ${length} outside 1-140`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
