import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mom's first text: all caps, all heart, and somehow still a phone call.
// Emits the single-line entry for the mom-just-learned-to-text bounty.

const MOM_TEXT =
  "HI HONEY I AM TEXTING NOW. WHY IS EVERYTHING LOUD? CALL ME. LOVE, MOM (SENT FROM MY PHONE)";

const MAX_CHARS = 120;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry line is empty.");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`Entry is ${line.length} chars; limit is ${MAX_CHARS}.`);
  }
  if (line.includes("\n")) {
    throw new Error("Entry must be exactly one line.");
  }
}

function main(): void {
  checkLine(MOM_TEXT);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, MOM_TEXT + "\n", "utf8");

  console.log(`entry.txt written: ${MOM_TEXT.length}/${MAX_CHARS} chars`);
}

main();
