// ABOUTME: Rehype plugin that gives each content image its real size, a lighter WebP copy, and lazy loading
// ABOUTME: The sizes and the copies come from src/data/image-manifest.json (scripts/optimize-images.mjs)
import { readFileSync } from 'node:fs';
import { visit } from 'unist-util-visit';

const manifest = JSON.parse(readFileSync(new URL('../data/image-manifest.json', import.meta.url), 'utf8'));

/**
 * Rehype plugin to optimize images with lazy loading and real dimensions
 */
export default function rehypeOptimizeImages() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img') return;

      node.properties.loading = 'lazy';
      node.properties.decoding = 'async';

      const entry = manifest[node.properties.src];
      if (!entry) return;
      if (entry.webp) node.properties.src = entry.webp;

      // The real size reserves the correct space, so the text does not move when the image loads.
      if (!node.properties.width && !node.properties.height) {
        node.properties.width = entry.width;
        node.properties.height = entry.height;
        node.properties.style = 'height: auto; max-width: 100%;';
      }
    });
  };
}
