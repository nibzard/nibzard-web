// ABOUTME: Publish the articles as a sitemap file when the site builds
// ABOUTME: Skip drafts, the cross-posts that declare another canonical address, and the CLAUDE.md file
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sitemapResponse, type SitemapEntry } from '../utils/sitemap';

// Publish the content collection at build time even though articles render on demand.
export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  if (!site) throw new Error('The article sitemap requires a configured site URL.');

  const articles = await getCollection('log', ({ id, data }) =>
    id !== 'claude' && !data.draft && Boolean(data.title) && !data.canonical
  );
  const entries: SitemapEntry[] = articles.sort((a, b) => a.id.localeCompare(b.id)).map(article => ({
    url: new URL(`/${article.id}`, site).href,
    lastmod: article.data.updated ?? article.data.date,
  }));

  return sitemapResponse(entries);
};
