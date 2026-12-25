// ABOUTME: Check the head of a page on a running dev server. Set SEO_TEST_URL to run the tests.
// ABOUTME: Each page sends one robots rule and one of each profile tag, and its title fits a search result
import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.SEO_TEST_URL;

// A page path, and whether search engines must not list the page.
const PAGES = [
  ['/claude-code', false],
  ['/vacuum', false],
  ['/idea/agent-dash', false],
  ['/thoughts/250523', false],
  ['/now', false],
  ['/search', true],
  ['/styles', true],
  ['/unsubscribe', true],
  ['/supervision', true],
  ['/supervision/', true],
];

// A search result shows about 60 characters of a title.
const MAXIMUM_TITLE_LENGTH = 60;

const count = (head, pattern) => [...head.matchAll(pattern)].length;

test('each page sends one robots rule, one of each profile tag, and a short title', { skip: !base }, async () => {
  for (const [path, noindex] of PAGES) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const head = html.slice(0, html.indexOf('</head>'));

    assert.equal(count(head, /<meta\s+name="robots"[^>]*>/g), 1, `${path}: robots rules`);
    const robots = head.match(/<meta\s+name="robots"\s+content="([^"]*)"/)[1];
    assert.equal(robots, noindex ? 'noindex, follow' : 'index, follow', `${path}: robots content`);

    for (const tag of [/property="og:title"/, /rel="canonical"/]) {
      assert.equal(count(head, new RegExp(`<meta[^>]*${tag.source}|<link[^>]*${tag.source}`, 'g')), 1, `${path}: ${tag}`);
    }
    for (const name of ['viewport', 'author', 'twitter:creator', 'description']) {
      assert.equal(count(head, new RegExp(`<meta[^>]*="${name}"[^>]*>`, 'g')), 1, `${path}: ${name}`);
    }

    const title = head.match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(title.length > 0, `${path}: title is empty`);
    assert.ok(title.length <= MAXIMUM_TITLE_LENGTH, `${path}: title has ${title.length} characters: ${title}`);
  }
});

test('a title that fills the limit has no site name at the end', { skip: !base }, async () => {
  const html = await (await fetch(`${base}/claude-code`)).text();
  const title = html.match(/<title>([^<]*)<\/title>/)[1];
  assert.equal(title, "Mastering Claude Code: Boris Cherny's Guide & Cheatsheet");
});

test('an article sends one Open Graph type and the article tags that readers of Open Graph know', { skip: !base }, async () => {
  const html = await (await fetch(`${base}/claude-code`)).text();
  const head = html.slice(0, html.indexOf('</head>'));
  assert.equal(count(head, /property="og:type"/g), 1);
  assert.match(head, /property="og:type" content="article"/);
  assert.match(head, /property="article:published_time" content="2025-05-27/);
  assert.match(head, /property="article:modified_time"/);
  assert.equal(count(head, /property="og:article:/g), 0);
});
