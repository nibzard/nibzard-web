// ABOUTME: Test the content images: the manifest, the Markdown plugin, and the alternative text of image entries
// ABOUTME: Run `pnpm run images:sync` when the manifest test fails
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import rehypeOptimizeImages from '../src/plugins/rehype-optimize-images.mjs';
import { captionToAlt } from '../src/utils/imageAlt';

const root = new URL('../', import.meta.url);
const manifest: Record<string, { width: number; height: number; webp?: string }> =
  JSON.parse(readFileSync(new URL('src/data/image-manifest.json', root), 'utf8'));

const transform = (src: string) => {
  const node = { type: 'element', tagName: 'img', properties: { src } as Record<string, unknown>, children: [] };
  rehypeOptimizeImages()({ type: 'root', children: [node] });
  return node.properties;
};

test('The manifest has each local image that the content uses, and each copy exists', () => {
  const content = new URL('src/content/', root);
  const missing = new Set<string>();
  for (const file of readdirSync(content, { recursive: true }) as string[]) {
    if (!/\.mdx?$/.test(file)) continue;
    const text = readFileSync(new URL(encodeURI(file), content), 'utf8');
    for (const [src] of text.matchAll(/\/images\/[^\s"'<>]+?\.(?:png|jpe?g|webp)/gi)) {
      if (existsSync(new URL(`public${src}`, root)) && !manifest[src]) missing.add(src);
    }
  }
  assert.deepEqual([...missing], []);
  for (const { webp } of Object.values(manifest)) {
    if (webp) assert.ok(existsSync(new URL(`public${webp}`, root)), webp);
  }
});

test('A content image gets its WebP copy and its real size', () => {
  const image = transform('/images/20250526_vacuum-comic.jpeg');
  assert.equal(image.src, '/images/20250526_vacuum-comic.jpeg.webp');
  assert.equal(image.width, 1024);
  assert.equal(image.height, 1024);
  assert.equal(image.loading, 'lazy');
});

test('An image that is not in the manifest keeps its source and gets no invented size', () => {
  const image = transform('https://example.com/a.png');
  assert.equal(image.src, 'https://example.com/a.png');
  assert.equal(image.width, undefined);
});

test('The alternative text is the caption without Markdown, cut at a word', () => {
  assert.equal(captionToAlt('Claude 4 as [image critic](https://example.com).'), 'Claude 4 as image critic.');
  assert.equal(captionToAlt(undefined), '');
  const long = captionToAlt('word '.repeat(60));
  assert.ok(long.length <= 125);
  assert.match(long, /word…$/);
});
