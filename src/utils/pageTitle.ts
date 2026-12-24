// ABOUTME: Build the title tag of a content page from its own title and the site name.
// ABOUTME: Search results cut a long title, so a long title gets no site name.
import { SITE_TITLE } from '../consts';

// Search results show about 60 characters of a title.
const MAX_TITLE_LENGTH = 60;
const SITE_SUFFIX = ` - ${SITE_TITLE}`;

export function pageTitle(title: string): string {
  return title.length + SITE_SUFFIX.length > MAX_TITLE_LENGTH ? title : `${title}${SITE_SUFFIX}`;
}
