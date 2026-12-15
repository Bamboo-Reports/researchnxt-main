#!/usr/bin/env node
// Converts PNG/JPG images to WebP at their original pixel dimensions.
//
//   node scripts/convert-to-webp.mjs [options] <image> [<image> ...]
//
// Options:
//   --quality <n>   lossy quality, 1-100 (default 90)
//   --lossless      encode losslessly instead (exact pixels, smaller savings)
//   --out <dir>     write into <dir> instead of next to each source image
//   --sample        write both a lossy and a lossless copy into --out, for
//                   comparing before committing to a setting
//
// Originals are never modified or deleted. Updating references and removing
// the source files is a separate, reviewed step.

import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

function parseArgs(argv) {
  const opts = { quality: 90, lossless: false, out: null, sample: false, files: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--quality") opts.quality = Number(argv[++i]);
    else if (arg === "--lossless") opts.lossless = true;
    else if (arg === "--out") opts.out = argv[++i];
    else if (arg === "--sample") opts.sample = true;
    else if (arg.startsWith("--")) throw new Error(`Unknown option ${arg}`);
    else opts.files.push(arg);
  }
  if (!Number.isInteger(opts.quality) || opts.quality < 1 || opts.quality > 100) {
    throw new Error("--quality must be an integer from 1 to 100");
  }
  if (opts.sample && !opts.out) throw new Error("--sample needs --out <dir>");
  if (opts.files.length === 0) throw new Error("No images given");
  return opts;
}

const mb = (bytes) => `${(bytes / 1048576).toFixed(2)} MB`;

async function encode(src, dest, { quality, lossless }) {
  const webp = lossless
    ? { lossless: true, effort: 6 }
    : { quality, alphaQuality: 100, smartSubsample: true, effort: 6 };
  // No resize: the output keeps the source's width and height.
  const info = await sharp(src).webp(webp).toFile(dest);
  return info;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.out) await mkdir(opts.out, { recursive: true });

  let before = 0;
  let after = 0;
  for (const src of opts.files) {
    const { size } = await stat(src);
    const meta = await sharp(src).metadata();
    const base = path.basename(src, path.extname(src));
    const dir = opts.out ?? path.dirname(src);
    const variants = opts.sample
      ? [
          { suffix: `-q${opts.quality}`, quality: opts.quality, lossless: false },
          { suffix: "-lossless", quality: opts.quality, lossless: true },
        ]
      : [{ suffix: "", quality: opts.quality, lossless: opts.lossless }];

    console.log(`${src}  ${meta.width}x${meta.height}  ${mb(size)}`);
    for (const v of variants) {
      const dest = path.join(dir, `${base}${v.suffix}.webp`);
      const info = await encode(src, dest, v);
      const pct = Math.round((1 - info.size / size) * 100);
      console.log(`  -> ${dest}  ${info.width}x${info.height}  ${mb(info.size)}  (${pct}% smaller)`);
      if (!opts.sample) {
        before += size;
        after += info.size;
      }
    }
  }
  if (!opts.sample) console.log(`\nTotal: ${mb(before)} -> ${mb(after)}`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
