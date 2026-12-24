// Run after pnpm run build: verify deployment artifacts, not just source config.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const output = new URL('../.vercel/output/', import.meta.url);
const source = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const read = path => readFileSync(new URL(path, output), 'utf8');
const urlsIn = file => [...read(file).matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
// Whether the build wrote the HTML file that the host serves at this URL.
const hasStaticPage = url => {
  const { pathname } = new URL(url);
  return existsSync(new URL(`static${decodeURIComponent(pathname)}index.html`, output));
};
const SITE = 'https://www.nibzard.com';

test('both legacy article variants reach their handler without capturing the archive', () => {
  const { routes } = JSON.parse(read('config.json'));
  const route = routes.find(route => route.src?.startsWith('^/log/') && route.dest === '_render');
  assert.ok(route, 'Missing legacy redirect handler route');
  for (const slug of ['ssh-tunnel-cloudflare', 'agentic-handbook', 'claude-zhipu']) {
    for (const suffix of ['', '/']) {
      const path = `/log/${slug}${suffix}`;
      assert.ok(new RegExp(route.src).test(path), `Missing handler for ${path}`);
    }
  }
  for (const path of ['/log', '/log/']) {
    assert.equal(new RegExp(route.src).test(path), false);
  }
});

test('sitemap index discovers published articles on the serving hostname', () => {
  assert.ok(read('static/sitemap-index.xml').includes('https://www.nibzard.com/sitemap-articles.xml'));
  const xml = read('static/sitemap-articles.xml');
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(urls.length, new Set(urls).size);
  assert.ok(urls.length > 50);
  assert.ok(urls.every(url => url.startsWith('https://www.nibzard.com/')));
  for (const slug of ['claude-code', 'agentic-handbook', 'claude-zhipu']) {
    assert.ok(urls.includes(`https://www.nibzard.com/${slug}`));
  }
  for (const slug of ['claude', 'proxmox-farm', 'durable-researcher']) {
    assert.ok(!urls.includes(`https://www.nibzard.com/${slug}`), `Excluded content leaked: ${slug}`);
  }
  assert.ok(!read('static/sitemap-0.xml').includes('https://nibzard.com'));
  assert.ok(read('static/robots.txt').includes('https://www.nibzard.com/sitemap-index.xml'));
});

test('sitemap index lists the file for the articles and the file for the tag pages', () => {
  const urls = urlsIn('static/sitemap-index.xml');
  for (const file of ['sitemap-0.xml', 'sitemap-articles.xml', 'sitemap-tags.xml']) {
    assert.ok(urls.includes(`${SITE}/${file}`), file);
  }
});

test('page sitemap lists each page once, at the URL that serves it', () => {
  const urls = urlsIn('static/sitemap-0.xml');
  assert.equal(urls.length, new Set(urls).size);
  const paths = urls.map(url => new URL(url).pathname);
  // A page that redirects has no entry, and a page with `noindex` has none.
  for (const path of ['/bio/', '/search/', '/styles/', '/unsubscribe/', '/supervision/']) {
    assert.ok(!paths.includes(path), path);
  }
  // The tag pages are in their own sitemap file. The index of the tags stays here.
  assert.deepEqual(paths.filter(path => path.startsWith('/tags/')), ['/tags/']);
  // A page that renders on demand is served at the form without a trailing slash only.
  assert.deepEqual(paths.filter(path => !path.endsWith('/')), ['/now']);
  // Each other page is a static file that the host serves at the form with the trailing slash.
  // The homepage also renders on demand, so the build writes no HTML file for it.
  for (const url of urls.filter(url => url !== `${SITE}/now` && url !== `${SITE}/`)) {
    assert.ok(hasStaticPage(url), `No static page for ${url}`);
  }
});

test('tag sitemap lists each tag page that has a static file, once', () => {
  const urls = urlsIn('static/sitemap-tags.xml');
  assert.ok(urls.length >= 10);
  assert.equal(urls.length, new Set(urls).size);
  for (const url of urls) {
    assert.match(url, /^https:\/\/www\.nibzard\.com\/tags\/[^/]+\/$/);
    assert.ok(hasStaticPage(url), `No static page for ${url}`);
  }
});

test('each head tag that a search engine reads appears once, and only utility pages are noindex', () => {
  const count = (head, pattern) => [...head.matchAll(pattern)].length;
  for (const [file, robots] of [
    ['static/about/index.html', 'index, follow'],
    ['static/log/index.html', 'index, follow'],
    ['static/supervision/index.html', 'noindex, follow'],
  ]) {
    const html = read(file);
    const head = html.slice(0, html.indexOf('</head>'));
    assert.equal(count(head, /<meta\s+name="robots"[^>]*>/g), 1, `${file}: robots rules`);
    assert.match(head, new RegExp(`<meta\\s+name="robots"\\s+content="${robots}"`), file);
    for (const name of ['viewport', 'author', 'twitter:creator', 'description']) {
      assert.equal(count(head, new RegExp(`<meta[^>]*="${name}"[^>]*>`, 'g')), 1, `${file}: ${name}`);
    }
    assert.equal(count(head, /<link[^>]*rel="canonical"[^>]*>/g), 1, `${file}: canonical`);
    const title = head.match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(title.length <= 60, `${file}: title has ${title.length} characters`);
  }
});

// A search engine cuts a title at about 60 characters and a description at about 160 characters.
// The articles use a lower limit of 130 characters for the description.
// The content management system generates `admin/`, and that page has no description.
test('each static page has a short title and a short description that no other page has', () => {
  const problems = [];
  const titles = new Map();
  const pages = readdirSync(new URL('static/', output), { recursive: true })
    .filter(path => path.endsWith('index.html') && !path.startsWith('admin/'));
  for (const page of pages) {
    const head = read(`static/${page}`).split('</head>')[0];
    const titleTags = [...head.matchAll(/<title>([^<]*)<\/title>/g)].map(match => match[1]);
    if (titleTags.length !== 1) problems.push(`${page}: ${titleTags.length} titles`);
    const [title] = titleTags;
    if (title) {
      if (title.length > 60) problems.push(`${page}: title has ${title.length} characters`);
      if (titles.has(title)) problems.push(`${page} and ${titles.get(title)}: the same title`);
      titles.set(title, page);
    }
    const descriptions = [...head.matchAll(/<meta\s+name="description"\s+content="([^"]*)"/g)].map(match => match[1]);
    if (descriptions.length !== 1) problems.push(`${page}: ${descriptions.length} descriptions`);
    else if (descriptions[0].length > 160) problems.push(`${page}: description has ${descriptions[0].length} characters`);
  }
  assert.deepEqual(problems, []);
});

test('each link on a static page is encoded and leads to no draft article', () => {
  const problems = [];
  const pages = readdirSync(new URL('static/', output), { recursive: true }).filter(path => path.endsWith('index.html'));
  for (const page of pages) {
    for (const [, link] of read(`static/${page}`).matchAll(/\bhref="(\/[^"#?]*)/g)) {
      if (/[^A-Za-z0-9\-._~!$&'()*+,;=:@/%]/.test(link)) problems.push(`${page}: ${link} needs encoding`);
      // An article has the path `/<slug>`. A draft returns status 404 in production.
      const slug = decodeURIComponent(link).replace(/\/+$/, '').slice(1);
      if (!slug.includes('.')) {
        for (const extension of ['.md', '.mdx']) {
          const file = `src/content/log/${slug}${extension}`;
          if (existsSync(new URL(`../${file}`, import.meta.url)) && /^draft:\s*true\s*$/m.test(source(file))) {
            problems.push(`${page}: ${link} leads to a draft`);
          }
        }
      }
    }
  }
  assert.deepEqual(problems, []);
});

test('prerendered page canonical uses the serving hostname', () => {
  const html = read('static/about/index.html');
  assert.match(html, /rel="canonical" href="https:\/\/www\.nibzard\.com\/about\/?"/);
});
