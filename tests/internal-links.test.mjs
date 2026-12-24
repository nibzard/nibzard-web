// ABOUTME: Check that each link to the site leads to a public page in one hop, in the article sources and on a running site
// ABOUTME: Set SEO_TEST_URL to crawl the served pages. A link to a missing page costs the reader a dead end
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const articles = new URL('src/content/log/', root);

// Paths of pages that are not articles. A path has no trailing slash.
const PAGES = new Set([
  '/', '/about', '/api/subscribe', '/bio', '/consulting', '/cv', '/llms-full.txt', '/llms.txt', '/log',
  '/now', '/projects', '/rss.xml', '/search', '/styles', '/supervision', '/tags', '/thoughts',
  '/tools/llm-cost-calculator', '/unsubscribe',
]);

// The folder of the content collection that serves each path prefix.
const COLLECTIONS = { idea: 'idea', images: 'images', now: 'now', thoughts: 'thoughts' };

// An image in the text of an article. Its syntax contains the syntax of a link, so the test removes it first.
const IMAGE = /!\[[^\]]*\]\([^)]*\)/g;

const exists = path => existsSync(new URL(path, root));

function hasArticle(slug) {
  return ['.md', '.mdx'].some(extension => exists(`src/content/log/${slug}${extension}`));
}

function isDraft(path) {
  const source = readFileSync(new URL(path, root), 'utf8');
  return /^draft:\s*true\s*$/m.test(source);
}

// A link leads to a public page when a file or a route serves its path.
function targetIsPublic(target) {
  let path = target.split('#')[0].split('?')[0].replace(/\/+$/, '');
  const name = path.slice(path.lastIndexOf('/') + 1);
  const hasExtension = name.includes('.');
  if (path.endsWith('.md')) path = path.slice(0, -3);
  if (PAGES.has(path)) return true;

  // A path that ends with a file name is a file that the host serves from `public`.
  if (hasExtension) return exists(`public${decodeURIComponent(path)}`);

  const prefix = path.split('/')[1];
  if (prefix in COLLECTIONS) {
    const folder = COLLECTIONS[prefix];
    return [`${folder}/${name}.md`, `${folder}/${name}.mdx`].some(file => exists(`src/content/${file}`));
  }
  // A tag page exists for each tag, so a path under `/tags` always has a page.
  if (prefix === 'tags') return true;
  return hasArticle(path.slice(1)) && !isDraft(`src/content/log/${path.slice(1)}.md`);
}

test('each link from an article to the site leads to a public page', () => {
  const deadEnds = [];
  for (const file of readdirSync(articles).filter(name => /\.mdx?$/.test(name))) {
    // The removal of an image keeps the length of each line, so a line number stays correct.
    const source = readFileSync(new URL(file, articles), 'utf8').replace(IMAGE, match => match.replace(/[^\n]/g, ' '));
    for (const match of source.matchAll(/\]\((\/[^)\s]*)/g)) {
      if (!targetIsPublic(match[1])) {
        const line = source.slice(0, match.index).split('\n').length;
        deadEnds.push(`${file}:${line} -> ${match[1]}`);
      }
    }
  }
  assert.deepEqual(deadEnds, []);
});

const site = process.env.SEO_TEST_URL;

// A path of a page must encode each character outside this set. A space in the name of a tag is one.
const NEEDS_ENCODING = /[^A-Za-z0-9\-._~!$&'()*+,;=:@/%]/;
const REDIRECT_STATUSES = [301, 302, 307, 308];

// The folder of the content collection that serves each path prefix. The articles have no prefix.
const ENTRY_PREFIXES = { idea: 'idea', images: 'images', log: '', now: 'now', thoughts: 'thoughts' };

// Each public entry of a collection, at the path where the site serves it.
function entryPaths() {
  const paths = [];
  for (const [folder, prefix] of Object.entries(ENTRY_PREFIXES)) {
    const names = readdirSync(new URL(`src/content/${folder}/`, root)).filter(name => /\.mdx?$/.test(name));
    for (const name of names) {
      const slug = name.replace(/\.mdx?$/, '');
      if (!isDraft(`src/content/${folder}/${name}`)) paths.push(prefix ? `/${prefix}/${slug}` : `/${slug}`);
    }
  }
  return paths;
}

// Requests each page, follows the links to pages of the site, and returns each link that fails.
async function crawl(base) {
  const problems = [];
  const origins = [new URL(base).origin, 'https://www.nibzard.com'];
  const targets = new Map();
  const pages = new Set();

  // The path of a link to the site, or `null` for a link to another site or to a part of the page.
  function toPath(link) {
    if (link.startsWith('/') && !link.startsWith('//')) return link;
    const origin = origins.find(origin => link.startsWith(`${origin}/`));
    return origin ? link.slice(origin.length) : null;
  }

  // One request for each target. The response to a link must be a page, not a redirect.
  async function request(path) {
    if (!targets.has(path)) {
      const response = await fetch(`${base}${path}`, { redirect: 'manual' });
      targets.set(path, { status: response.status, isPage: response.headers.get('content-type')?.includes('text/html') });
      await response.arrayBuffer();
    }
    return targets.get(path);
  }

  // The start pages are the index pages, the utility pages, and each public entry of a collection.
  // The files that the host serves as they are, as the text files for language models, are only targets.
  const queue = [...PAGES].filter(path => !path.includes('.') && !path.startsWith('/api/')).concat(entryPaths());
  for (let path = queue.shift(); path !== undefined; path = queue.shift()) {
    if (pages.has(path)) continue;
    pages.add(path);
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    // A page can redirect to another page, as `/bio` does. `redirects.test.mjs` checks the redirects.
    if (response.status !== 200) {
      if (!REDIRECT_STATUSES.includes(response.status)) problems.push(`${path} returns status ${response.status}`);
      await response.arrayBuffer();
      continue;
    }
    const html = await response.text();
    for (const [, attribute] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const link = attribute.replaceAll('&amp;', '&');
      const fullPath = toPath(link.split('#')[0]);
      if (fullPath === null) continue;
      // The API routes are not pages, so the test does not request them.
      if (fullPath.startsWith('/api/')) continue;
      // The dev server does not build the sitemap files. `seo-build.test.mjs` checks them.
      if (/^\/sitemap[^/]*\.xml$/.test(fullPath)) continue;
      if (NEEDS_ENCODING.test(fullPath.split('?')[0])) problems.push(`${path} -> ${link} has a character that needs encoding`);
      const target = await request(fullPath);
      if (target.status !== 200) problems.push(`${path} -> ${link} returns status ${target.status}`);
      if (target.isPage) queue.push(fullPath.split('?')[0]);
    }
  }
  return problems;
}

test('each link on a served page reaches a page in one hop', { skip: !site, timeout: 600_000 }, async () => {
  assert.deepEqual(await crawl(site), []);
});
