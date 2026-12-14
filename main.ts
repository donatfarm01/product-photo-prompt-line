// Product Photo Prompt Formula — make.fun Growth entry.
// Writes one reusable fill-in prompt formula plus one filled example
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "FORMULA: Studio photo of [PRODUCT] on [SURFACE], [BACKGROUND], lit by [LIGHTING], shot at [ANGLE] with [LENS], [STYLE], true colors, crisp label, soft shadow, no hands, text, props or glare hiding detail.",
  "EXAMPLE: Studio photo of a matte-black wireless earbuds case on brushed slate, seamless warm-grey backdrop, lit by a large softbox upper-left plus white bounce card right, shot at a 45-degree hero angle with an 85mm lens at f/8, premium minimal e-commerce style, true colors, crisp logo, soft shadow, no hands, text, props or glare hiding detail.",
].join("\n");

const words = entry.split(/\s+/).filter(Boolean).length;
if (entry.length < 1 || entry.length > 780) {
  throw new Error(`entry length ${entry.length} outside 1..780 chars`);
}
if (words >= 120) {
  throw new Error(`entry has ${words} words, must stay under 120`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", { mode: 0o644 });
console.log(`wrote entry.txt (${entry.length} chars, ${words} words)`);
