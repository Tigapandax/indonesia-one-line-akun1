// Indonesia in One Line — make.fun entry.
// Writes one line promoting Indonesia to the world to
// /output/entry.txt, where the sealed scorer reads it (1-280 chars).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after a shrink pass: same dawn-stall scene, fewer words, the
// closing turn kept.
const ENTRY =
  "Come hungry: in Yogyakarta you'll eat rendang with your hands at a dawn stall, gamelan over mist-blue rice fields — Indonesia feeds you before it shows you a beach.";

function validate(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry must be non-empty text");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!text.includes("Indonesia")) {
    throw new Error("entry must promote Indonesia");
  }
}

function selfTest(): void {
  const invalid = ["", "   ", "x".repeat(281), "Two\nlines here", "A lovely place with beaches."];
  for (const bad of invalid) {
    let threw = false;
    try {
      validate(bad);
    } catch {
      threw = true;
    }
    if (!threw) throw new Error(`self-test failed: invalid case accepted: ${JSON.stringify(bad.slice(0, 30))}`);
  }
  validate(ENTRY);
}

selfTest();

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY + "\n", "utf8");

const written = readFileSync(target, "utf8").trim();
if (written !== ENTRY) {
  throw new Error("entry.txt does not match ENTRY");
}

console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
