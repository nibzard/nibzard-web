// ABOUTME: Build the XML of a sitemap file from a list of page URLs
// ABOUTME: Select the tags that have enough articles for a sitemap entry, and serve each sitemap file as XML

// One entry of a sitemap: the address of a page and the date of its last change, when the page has one.
export interface SitemapEntry {
  url: string;
  lastmod?: Date;
}

// The articles of one tag: how many there are, and when the latest change among them was made.
export interface TagArticles {
  name: string;
  articles: number;
  modified?: Date;
}

/**
 * Counts the articles of each tag. The tag page route uses each tag name in lower case, so the count does too.
 * A tag with fewer articles than `minimum` has no result entry. The result is sorted by tag name.
 */
export function tagsWithEnoughArticles(
  articles: { tags?: string[]; modified?: Date }[],
  minimum: number
): TagArticles[] {
  const tags = new Map<string, TagArticles>();
  for (const { tags: names, modified } of articles) {
    for (const name of names ?? []) {
      const tag = tags.get(name.toLowerCase()) ?? { name: name.toLowerCase(), articles: 0 };
      tag.articles += 1;
      if (modified && (!tag.modified || modified > tag.modified)) tag.modified = modified;
      tags.set(tag.name, tag);
    }
  }
  return [...tags.values()]
    .filter(tag => tag.articles >= minimum)
    .sort((a, b) => a.name.localeCompare(b.name));
}

const XML_CHARACTERS: Record<string, string> = {
  '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;',
};

export const escapeXml = (value: string) => value.replace(/[<>&"']/g, (character) => XML_CHARACTERS[character]!);

export function sitemapResponse(entries: SitemapEntry[]): Response {
  const urls = entries.map(({ url, lastmod }) =>
    `<url><loc>${escapeXml(url)}</loc>${lastmod ? `<lastmod>${lastmod.toISOString()}</lastmod>` : ''}</url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
