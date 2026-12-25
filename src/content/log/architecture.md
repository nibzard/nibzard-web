---
title: "Serving Humans and AI Through Content Negotiation"
description: "How I built a dual-format delivery system serving identical content to humans and AI agents with no hidden restrictions."
tldr: "My site serves identical content in HTML for humans and markdown for AI agents, with no hidden content, excellent crawlability, and smart content negotiation based on Accept headers."
date: 2025-10-25
tags: [HUMAN, ARCHITECTURE, AI, WEBDEV]
draft: false
author: "Nikola Balić"
topics: [Content negotiation, dual-format delivery, AI-friendly web architecture, content strategy]
entities: [Astro, content delivery, HTTP headers, SEO optimization]
answers_questions:
  - How can you serve the same content to both humans and AI agents effectively?
  - What's the best architecture for AI-friendly content delivery?
  - Why content negotiation matters for modern web development?
  - How to maintain content parity across different formats?
---

I was staring at my server logs, watching as AI agents crawled my site alongside human visitors. They were all getting the same content, but they were consuming it differently. Humans wanted rich HTML with interactive components. AI agents wanted clean markdown they could parse efficiently.

So I changed how the site delivers content.

## The problem with traditional content delivery

Most websites today optimize content for one audience and hope others adapt. Either you serve beautiful HTML for humans (making AI parsing difficult) or you serve plain text for machines (making the human experience sterile).

## The dual-format solution

I serve the same underlying content in two different formats, letting each audience choose what works best for them.

### HTML version: the human experience

When you visit `/some-article`, you get:

- Rich HTML with CSS styling and JavaScript interactions
- Copy markdown button for developers who want to share
- Continue reading section with 2 random related posts
- Author bio with social links and newsletter signup
- Interactive animated tags and smooth transitions
- Beautiful typography and responsive design

### Markdown version: the AI experience

When an AI agent requests `/some-article.md` or sends an `Accept: text/markdown` header, it gets:

- Raw markdown with a 23-line AI metadata header
- Academic citation format for proper attribution
- Navigation structure and related posts
- Author contact information
- License and attribution details
- Clean, parseable content optimized for machine consumption

The underlying content is identical. Only the presentation changes.

## The technical architecture

### Content organization

First, I structured everything as markdown files in organized collections:

```
/src/content/
├── log/          # Blog posts
├── thoughts/     # Quick insights
├── now/          # Current projects
├── images/       # Visual content
└── idea/         # Brainstorming
```

Each file includes rich metadata: title, description, date, tags, tldr, author, and update dates. Draft entries are automatically filtered from all public views.

### The middleware magic

The middleware (`src/middleware.ts`) analyzes each request and decides the best format:

```typescript
const prefersMarkdown = isMdUrl ||
                        ((plainIndex !== -1 || markdownIndex !== -1) &&
                         (htmlIndex === -1 ||
                          (plainIndex !== -1 && plainIndex < htmlIndex) ||
                          (markdownIndex !== -1 && markdownIndex < htmlIndex)));
```

It looks at three things:
1. URL pattern (`.md` extension)
2. `Accept` header preferences
3. Priority ordering if multiple formats are requested

### Content loading and filtering

All content queries exclude draft entries automatically:

```typescript
const posts = await getCollection('log', ({ data }) => {
  return !data.draft;
});
```

No draft accidentally slips through.

## Accessibility and crawlability: no hidden content

Everything is discoverable:

- HTML content: All `/{slug}` URLs with rich formatting
- Markdown content: Direct access via `/{slug}.md` URLs
- Content negotiation: Automatic format detection
- Collection pages: `/log/`, `/tags/`, `/now/`, etc.
- Structured data: `/llms.txt`, `/llms-full.txt`, `/rss.xml`
- API endpoints: `/api/raw/[slug]`, `/api/og/[slug]`

There's no authentication, no cloaking, no user agent discrimination. Format is based on capabilities, not identity.

## SEO implementation: both formats canonicalized

Both HTML and markdown versions declare the HTML version as canonical:

```html
<link rel="canonical" href="https://nibzard.com/some-article">
```

This tells search engines which version to index while still allowing AI agents to access the markdown format directly.

The sitemap includes all content, robots.txt is permissive (`Allow: /`), and structured data includes both BlogPost and Breadcrumb schemas.

## Content parity analysis

The core content is identical across both formats:

| Format | Additional Content | Purpose |
|--------|-------------------|---------|
| HTML | Interactive UI components | Enhanced user experience |
| Markdown | AI metadata header | Machine-readable context |
| Both | Author info, navigation, related posts | Complete information access |

## Performance optimization

Caching works like this:

- `Cache-Control: public, max-age=3600` for content
- `Vary: Accept` for proper content negotiation
- Build-time optimization with static generation
- Dynamic content negotiation at request time

## Standards compliance

The implementation follows:

- HTTP Content Negotiation (RFC 7231)
- llms.txt specification for AI-friendly content
- RSS 2.0 for feed readers
- Schema.org for structured data
- Open Graph for social media

## Why this matters for the AI era

The old model of "optimize for humans, let machines figure it out" is no longer sufficient.

AI agents need:
- Clean, parseable content
- Proper attribution and citations
- Context about the content and author
- Machine-readable metadata

Humans still need:
- Beautiful, engaging presentations
- Interactive elements and navigation
- Rich media and visual design
- Responsive, accessible experiences

## Lessons learned

### Start with content parity

Keep the core content identical across all formats. Change the presentation, never the information.

### Be explicit about format detection

Don't rely on user agent strings. Use standard HTTP mechanisms like Accept headers and URL patterns. This makes your system more predictable and standards-compliant.

### Think about attribution

AI agents need to know who created content and how to cite it properly. The academic citation format and comprehensive metadata header make this straightforward.

### Don't forget performance

Content negotiation can add complexity, but it shouldn't slow down delivery. Proper caching headers and build-time optimization keep everything fast.

## The future of content delivery

The same setup could later serve:
- Voice assistants requesting structured data
- AR/VR browsers needing spatial layouts
- Educational platforms wanting curriculum-aligned content
- Research tools requiring citation-ready formats

## Getting started

If you want to implement similar architecture:

1. Organize content in structured collections with rich metadata
2. Implement content negotiation middleware that respects HTTP standards
3. Maintain content parity across all formats
4. Think about attribution and citations for AI consumption
5. Optimize for both discoverability and performance

The code is all open source and the patterns are transferable to any static site generator or content management system.

## Beyond technical architecture

When you optimize for both humans and AI agents, you're forced to be more intentional about:
- Clear structure and organization
- Proper attribution and context
- Consistent information delivery
- Accessibility across different consumption methods

That makes your content better for everyone, however they access it.

## The human element

This is still about connecting with people, whether they read your content in a browser or have an AI agent summarize it for them.
