// ABOUTME: Publish a sitemap file for the tag pages that list enough posts
// ABOUTME: Leave the tag pages with few posts out of each sitemap, because they are too thin
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sitemapResponse, tagsWithEnoughArticles, type SitemapEntry } from '../utils/sitemap';

// Publish the tag sitemap at build time, like the tag pages.
export const prerender = true;

// A tag page shows a list of post titles. A list with fewer posts has too little content for a sitemap entry.
const MINIMUM_POSTS_PER_TAG = 3;

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('The tag sitemap requires a configured site URL.');

  // Use the filter of the tag pages, so that each tag page that exists can be listed here.
  const articles = await getCollection('log', ({ id, data }) => data.draft !== true && id !== 'claude' && Boolean(data.title));
  const entries: SitemapEntry[] = tagsWithEnoughArticles(
    articles.map(article => ({ tags: article.data.tags, modified: article.data.updated ?? article.data.date })),
    MINIMUM_POSTS_PER_TAG
  ).map(({ name, modified }) => ({ url: new URL(`/tags/${name}/`, site).href, lastmod: modified }));

  return sitemapResponse(entries);
};
