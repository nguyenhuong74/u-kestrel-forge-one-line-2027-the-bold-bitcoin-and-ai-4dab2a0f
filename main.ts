import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By Dec 31, 2027, AI agents will execute over half of all Bitcoin spot trades and BTC will close the year above $300,000.";

function normalize(text: string): string {
  // Drop zero-width and other invisible format characters so they cannot
  // inflate the visible length or smuggle a second line past validation,
  // then collapse every run of whitespace to a single space.
  return text
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim()
    .replace(/\s+/g, " ");
}

function validate(text: string): string {
  const normalized = normalize(text);
  const count = [...normalized].length;
  if (count < 1 || count > 180) {
    throw new Error(`entry must be 1-180 characters, got ${count}`);
  }
  if (/[\r\n]/.test(normalized)) {
    throw new Error("entry must be a single line");
  }
  if (!/\S/.test(normalized)) {
    throw new Error("entry must not be only whitespace");
  }
  // The brief requires the line to land squarely on all three anchors.
  for (const anchor of ["Bitcoin", "AI", "2027"]) {
    if (!normalized.includes(anchor)) {
      throw new Error(`entry must mention ${anchor}`);
    }
  }
  return normalized;
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), validate(LINE), "utf8");
