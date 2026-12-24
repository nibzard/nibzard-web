// ABOUTME: Build the public URL of a page from the configured site URL or from the request URL.
// ABOUTME: Decide which form of a page URL the site serves, where that form redirects, and where a moved path goes.

// These routes keep the form with a trailing slash. `/bio` and `/log/<slug>` send a redirect of their own,
// so each of their URLs stays one hop. `/api` does not serve pages.
const KEEPS_TRAILING_SLASH = ['/bio', '/log', '/api'];

// Paths that no longer have a page. Each one redirects to the path of the page that replaced it.
const MOVED_PATHS: Record<string, string> = {
  '/250520': '/blink',
  '/ai-research-revolution': '/ai-research',
  '/amplification-bottlenecks': '/amplification',
  '/blog': '/log',
  '/elements': '/styles',
};

// An article had its path under `/blog` before the articles moved to the root of the site.
const OLD_ARTICLE_PATH = /^\/blog\/([^/]+)$/;

/**
 * Returns the URL where the form with a trailing slash of a page redirects, with its query string.
 * Returns `null` when the pathname needs no redirect.
 */
export function trailingSlashRedirect(pathname: string, search = ''): string | null {
  if (!pathname.endsWith('/')) return null;
  const withoutSlash = pathname.replace(/\/+$/, '');
  const keepsSlash = !withoutSlash || KEEPS_TRAILING_SLASH.some(
    (route) => withoutSlash === route || withoutSlash.startsWith(`${route}/`)
  );
  return keepsSlash ? null : `${withoutSlash}${search}`;
}

/**
 * Returns the new path of a path that moved, with its query string. Both URL forms of the path redirect.
 * Returns `null` when the path did not move.
 */
export function movedPathRedirect(pathname: string, search = ''): string | null {
  const path = pathname.replace(/\/+$/, '') || '/';
  const movedTo = MOVED_PATHS[path];
  if (movedTo) return `${movedTo}${search}`;

  const oldArticle = OLD_ARTICLE_PATH.exec(path);
  if (oldArticle) return `/${oldArticle[1]}${search}`;

  return null;
}

export function resolveSiteOrigin(site: URL | string | undefined, fallbackUrl: URL): string {
  if (typeof site === 'string') {
    return site;
  }

  if (site instanceof URL) {
    return site.toString();
  }

  return fallbackUrl.origin;
}

export function toSiteUrl(site: URL | string | undefined, fallbackUrl: URL, pathname: string): string {
  return new URL(pathname, resolveSiteOrigin(site, fallbackUrl)).toString();
}
