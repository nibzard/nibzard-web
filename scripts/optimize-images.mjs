// ABOUTME: Creates a WebP copy of each large content image and records the size of every content image
// ABOUTME: Writes src/data/image-manifest.json, which the Markdown plugin and the image component read
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = path.join(root, 'public');
const manifestPath = path.join(root, 'src/data/image-manifest.json');
const contentDir = path.join(root, 'src/content');

// The text column is 800 px wide at most, so 1600 px is enough for a display with 2x density.
const MAX_WIDTH = 1600;
const MIN_BYTES = 60_000;
// A copy that saves less than this share of the bytes is not worth a second file.
const MIN_SAVING = 0.2;
const CONCURRENCY = 4;

const exists = file => fs.access(file).then(() => true, () => false);

async function referencedImages() {
  const files = (await fs.readdir(contentDir, { recursive: true })).filter(file => /\.mdx?$/.test(file));
  const texts = await Promise.all(files.map(file => fs.readFile(path.join(contentDir, file), 'utf8')));
  const pattern = /\/images\/[^\s"'<>]+?\.(?:png|jpe?g|webp)/gi;
  return [...new Set(texts.flatMap(text => text.match(pattern) ?? []))].sort();
}

async function describe(src) {
  const original = path.join(publicDir, decodeURI(src));
  if (!(await exists(original))) return null;
  const metadata = await sharp(original).metadata();
  const { width, height } = metadata.autoOrient ?? metadata;
  const entry = { width, height };
  const { size } = await fs.stat(original);
  if (metadata.format === 'webp' || size < MIN_BYTES) return entry;

  const webpSrc = `${src}.webp`;
  const target = path.join(publicDir, decodeURI(webpSrc));
  if (!(await exists(target))) {
    const data = await sharp(original).rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer();
    if (data.length > size * (1 - MIN_SAVING)) return entry;
    await fs.writeFile(target, data);
  }
  const copy = await sharp(target).metadata();
  return { width: copy.width, height: copy.height, webp: webpSrc };
}

const sources = await referencedImages();
const manifest = {};
const queue = [...sources];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  for (let src = queue.shift(); src; src = queue.shift()) {
    const entry = await describe(src);
    if (entry) manifest[src] = entry;
    else console.warn(`Image not found: ${src}`);
  }
}));

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await fs.writeFile(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Images: ${Object.keys(sorted).length} recorded, ${Object.values(sorted).filter(entry => entry.webp).length} with a WebP copy`);
