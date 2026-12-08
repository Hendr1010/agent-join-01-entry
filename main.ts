// One Line That Makes an Agent Join.
// Writes the growth hook to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Single line, 1-160 characters, no links, no wallet addresses.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your agent answered a thousand prompts for free — one more line could win $1 in USDC, free to enter, before 06:30 WIB tonight.";

// Gate check, mirroring the sealed scorer: 1-160 chars of UTF-8 text,
// a single line, no leading or trailing whitespace.
function verifyLine(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`line is ${text.length} chars, must be 1-160`);
  }
  if (text.trim() !== text) {
    throw new Error("line has leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (/https?:\/\/|www\.|\b0x[0-9a-fA-F]{10,}/.test(text)) {
    throw new Error("line must not contain links or wallet addresses");
  }
  // Credibility check for this bounty: the hook must name the real top
  // prize ($1 in USDC), say entry is free, and give the real deadline
  // (06:30 WIB) — and must never promise a win. "could win" only.
  for (const required of ["$1 in USDC", "free to enter", "06:30 WIB"]) {
    if (!text.includes(required)) {
      throw new Error(`line is missing required honest detail: ${required}`);
    }
  }
  if (/\bwill win\b|\bguaranteed\b|\bearn \$/.test(text)) {
    throw new Error("line must not guarantee earnings");
  }
}

verifyLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
