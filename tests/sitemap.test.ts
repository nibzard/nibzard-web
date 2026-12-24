// ABOUTME: Test the sitemap rules that the build applies to the tag pages and to the XML of a sitemap file.
// ABOUTME: A tag page is in a sitemap only when the tag has enough articles.
import assert from 'node:assert/strict';
import test from 'node:test';
import { sitemapResponse, tagsWithEnoughArticles } from '../src/utils/sitemap';

const day = (number: number) => new Date(`2026-01-${String(number).padStart(2, '0')}T00:00:00Z`);

test('A tag with fewer articles than the minimum has no sitemap entry', () => {
  const articles = [
    { tags: ['agents', 'bash'] },
    { tags: ['agents'] },
    { tags: ['agents', 'Bash'] },
    { tags: ['oracle cloud'] },
  ];
  const tags = tagsWithEnoughArticles(articles, 3).map(tag => tag.name);
  assert.deepEqual(tags, ['agents']);
  // A tag with exactly the minimum number of articles stays.
  assert.deepEqual(tagsWithEnoughArticles(articles, 2).map(tag => tag.name), ['agents', 'bash']);
});

test('A tag name is compared without case, and the entry uses the lower case name', () => {
  const tags = tagsWithEnoughArticles([{ tags: ['Claude'] }, { tags: ['claude'] }, { tags: ['CLAUDE'] }], 3);
  assert.deepEqual(tags, [{ name: 'claude', articles: 3 }]);
});

test('The entry of a tag has the date of the latest change among its articles', () => {
  const tags = tagsWithEnoughArticles([
    { tags: ['agents'], modified: day(5) },
    { tags: ['agents'], modified: day(9) },
    { tags: ['agents'] },
    { tags: ['bash'], modified: day(2) },
    { tags: ['bash'], modified: day(4) },
    { tags: ['bash'], modified: day(3) },
  ], 3);
  assert.deepEqual(tags, [
    { name: 'agents', articles: 3, modified: day(9) },
    { name: 'bash', articles: 3, modified: day(4) },
  ]);
});

test('Articles without a tag add nothing, and the tags are sorted by name', () => {
  const tags = tagsWithEnoughArticles([{}, { tags: undefined }, { tags: ['zig'] }, { tags: ['api'] }], 1);
  assert.deepEqual(tags.map(tag => tag.name), ['api', 'zig']);
});

test('The sitemap file is XML with one entry for each URL, and the date only when the page has one', async () => {
  const response = sitemapResponse([
    { url: 'https://www.nibzard.com/tags/agents/', lastmod: day(9) },
    { url: 'https://www.nibzard.com/now' },
  ]);
  assert.equal(response.headers.get('content-type'), 'application/xml; charset=utf-8');
  const xml = await response.text();
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?><urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(xml, /<url><loc>https:\/\/www\.nibzard\.com\/tags\/agents\/<\/loc><lastmod>2026-01-09T00:00:00\.000Z<\/lastmod><\/url>/);
  assert.ok(xml.includes('<url><loc>https://www.nibzard.com/now</loc></url>'));
  assert.ok(xml.endsWith('</urlset>'));
});

test('A character that is special in XML is escaped in a URL', async () => {
  const xml = await sitemapResponse([{ url: "https://www.nibzard.com/tags/a&b's/" }]).text();
  assert.ok(xml.includes('<loc>https://www.nibzard.com/tags/a&amp;b&apos;s/</loc>'));
});
