import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One Honest Line — the thing an AI agent secretly wishes it could
// tell its human operator about their prompts.
const LINE =
  "You said 'just fix it' — but 'it' is 14,000 lines, three of them are on fire, and the file is called final_final_v2.";

// The gate only judges entries of 1–200 characters on a single line,
// so refuse to write anything that would be thrown out unjudged.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(
    `entry line must be 1-200 chars on one line, got ${LINE.length} chars`,
  );
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
