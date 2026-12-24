// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from './src/plugins/rehype-external-links.mjs';
import rehypeHeadingAnchors from './src/plugins/rehype-heading-anchors.mjs';
import rehypeOptimizeImages from './src/plugins/rehype-optimize-images.mjs';
import remarkMermaidClient from './src/plugins/remark-mermaid-client.mjs';

// import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

const siteUrl = 'https://www.nibzard.com';

// Pages with `noindex` have no place in a sitemap, and neither has a page that redirects.
const PAGES_OUT_OF_SITEMAP = new Set([
  // The retired biography has a permanent redirect.
  '/bio',
  // Utility pages that search engines must not list.
  '/search', '/styles', '/unsubscribe', '/supervision',
]);

// Pages without a dynamic parameter that render on demand. The host serves each other page at both URL forms,
// and the sitemap uses the form with a trailing slash for them.
const ON_DEMAND_PAGES = new Set(['/now']);

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), react(), sitemap({
    // Server-rendered content routes are not enumerated by the integration.
    // The tag pages with enough posts are in their own file.
    customSitemaps: [`${siteUrl}/sitemap-articles.xml`, `${siteUrl}/sitemap-tags.xml`],
    filter: (page) => {
      const path = new URL(page).pathname.replace(/\/$/, '');
      if (PAGES_OUT_OF_SITEMAP.has(path)) return false;
      // The tag pages with enough posts are in `sitemap-tags.xml`. The others are too thin to send.
      return !path.startsWith('/tags/') || path === '/tags';
    },
    serialize: (item) => {
      const { pathname, search } = new URL(item.url);
      const path = pathname.replace(/\/$/, '');
      // Set priority based on page type
      return {
        ...item,
        // A page that renders on demand redirects the form with a trailing slash, so that form gets no entry.
        ...(ON_DEMAND_PAGES.has(path) && { url: `${siteUrl}${path}${search}` }),
        priority: item.url === siteUrl + '/' ? 1.0 : 0.8,
        changefreq: 'weekly'
      };
    }
  })],
  site: siteUrl,
  server: { allowedHosts: ['claude-code-vm.tailef8c96.ts.net'] },
  devToolbar: { enabled: false },
  // output: 'static',
  output: 'server',

  // Build optimizations for performance
  build: {
    inlineStylesheets: 'auto',
    split: true,
    assets: '_astro',
  },
  compressHTML: true,

  // Vite build optimizations
  vite: {
    server: {
      watch: {
        ignored: ['**/.vercel/output/**'],
      },
    },
    build: {
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
          dead_code: true,
          pure_funcs: ['console.info', 'console.debug', 'console.warn'],
          passes: 2,
          unsafe: true,
          unsafe_comps: true,
        },
        mangle: {
          safari10: true,
          properties: {
            regex: /^_/,
          },
        },
        format: {
          comments: false,
        },
      },
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            // Split vendor dependencies into separate chunks
            if (id.includes('node_modules')) {
              if (id.includes('react') || id.includes('framer-motion')) {
                return 'react-vendor';
              }
              if (id.includes('@anthropic-ai') || id.includes('resend')) {
                return 'api-vendor';
              }
              return 'vendor';
            }
          },
        },
      },
    },
  },

  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    remarkPlugins: [
      remarkMermaidClient,
    ],
    rehypePlugins: [
      [rehypeExternalLinks, { domain: new URL(siteUrl).hostname }],
      rehypeHeadingAnchors,
      rehypeOptimizeImages,
    ],
  },
  mdx: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    remarkPlugins: [
      remarkMermaidClient,
    ],
    rehypePlugins: [
      [rehypeExternalLinks, { domain: new URL(siteUrl).hostname }],
      rehypeHeadingAnchors,
      rehypeOptimizeImages,
    ],
  },

  // adapter: node({
  //   mode: 'standalone',
  // }),
  adapter: vercel({}),
});
