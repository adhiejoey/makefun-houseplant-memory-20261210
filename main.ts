// The Houseplant's Long Memory — make.fun micro-bounty entry
// https://make.fun/bounty/u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// v2 (final): "No rush, of course, I only kept count of the days, all nine, since you remembered me."
//   85 characters. The plant counts the days itself — the unmistakable detail.
//   "No rush, of course" is pure courtesy on the surface; "I only kept count"
//   is the knife underneath. Sharper than v1's drooping leaves, which any
//   other entry could write.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "No rush, of course, I only kept count of the days, all nine, since you remembered me.";

// Guard: the sealed gate wants UTF-8, 1-200 characters, a single line.
// Refuse to write anything that fails it, before touching the output file.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry length ${LINE.length} is outside the 1-200 character gate`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  console.error("entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
