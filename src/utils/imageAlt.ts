// ABOUTME: Makes the alternative text of an image entry from its caption
// ABOUTME: Removes the Markdown syntax and cuts the text at a word boundary

const MAX_LENGTH = 125;

export function captionToAlt(caption: string | undefined): string {
  const text = (caption ?? '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= MAX_LENGTH) return text;
  return `${text.slice(0, MAX_LENGTH - 1).replace(/\s+\S*$/, '')}…`;
}
