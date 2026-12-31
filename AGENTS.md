# AGENTS.md

This file provides guidance to Claude Code and AI agents when working with code in this repository.

## Lessons Learned

Always keep `LESSONS_LEARNED.md` updated whenever we overcome an obstacle or learn something new about maintaining this website or writing articles. This creates a growing knowledge base of solutions and insights.

## Commands
- `pnpm install`: Install dependencies
- `pnpm run dev`: Start development server at localhost:4321
- `pnpm run build`: Build production site to ./dist/
- `pnpm run preview`: Preview production build locally
- `pnpm run astro`: Run Astro CLI commands
- Use pnpm for all package commands. Do not run `bun` or `npm install`. Vercel and CI install from `pnpm-lock.yaml`.

## Code Style Guidelines
- **Framework**: Astro with React islands for animations
- **TypeScript**: Use strict type checking with strictNullChecks enabled
- **CSS**: Use CSS modules or scoped styles in Astro components
- **Naming**: Use kebab-case for filenames, camelCase for variables/functions, PascalCase for components
- **Components**: Keep components small and focused on a single responsibility
- **Animations**: Use Framer Motion for animations, keep them subtle
- **Formatting**: Follow Astro's default formatting guidelines
- **Layout**: Use CSS Grid and Flexbox for layouts, avoid absolute positioning
- **Colors/Typography**: Use CSS variables from variables.css for consistency
- **Error Handling**: Use try/catch blocks for async operations
- **Commits**: Write clear, concise commit messages describing changes

## Git Workflow
- Before pushing to git always test the build with: `pnpm run build`

## Performance Testing with Lighthouse

Use Lighthouse to audit site performance, accessibility, SEO, and best practices during development:

### Quick Setup
```bash
# One-time install
npm install -g lighthouse

# Start dev server (if not running)
pnpm run dev
```

### Running Audits
```bash
# Full audit with HTML report
lighthouse http://localhost:4321 \
  --output html --output-path ./lighthouse-report.html \
  --chrome-flags="--headless --no-sandbox --disable-gpu"

# Quick JSON scores only
lighthouse http://localhost:4321 \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --quiet

# Test production build (more accurate performance)
pnpm run build && pnpm run preview
lighthouse http://localhost:4322 --output html --output-path ./lighthouse-prod.html
```

### Performance Notes
- Development server results will show slower performance than production
- Focus on accessibility, SEO, and best practices during development
- Test production build (`pnpm run preview`) for accurate performance metrics
- Reports are saved as `lighthouse-report.html` in project root

## Adding New Log Articles

### Process for adding new articles to the log:

1. **Create new article file**:
   - Location: `/src/content/log/`
   - Filename: Use kebab-case with short, unique names (1-2 words max) for clean URLs and OG image generation (e.g., `vacuum.md`, `blink.md`, `theloop.md`)
   - Required frontmatter fields:
     - `title`: Main title (max 60 characters)
     - `description`: Brief description (max 130 characters)
     - `date`: Publication date (YYYY-MM-DD format)
     - `tags`: Array of tags (e.g., [CHEATSHEET, SSH, Security])
     - `draft`: Boolean, defaults to false
   - Optional frontmatter fields:
     - `tldr`: Brief summary (max 333 characters)
     - `author`: Defaults to "Nikola Balić"

2. **Git workflow**:
   - Stage the new article: `git add src/content/log/filename.md`
   - Commit with descriptive message following repository conventions
   - Push to remote: `git push origin main`

3. **Article will be available**:
   - Individual URL: `/{slug}` (e.g., `/vacuum`, `/blink`)
   - Listed in log index: `/log/`
   - Custom OG image: `/api/og/{slug}` (auto-generated)

## Content Creation Skills

This project has skills for creating different types of content. When you ask to create content, Claude will automatically use the appropriate skill based on your request.

```
┌───────────┬──────────────────────────────────────────────────────────────┐
│   Type    │                         When to use                          │
├───────────┼──────────────────────────────────────────────────────────────┤
│ Image     │ Visual content (screenshot, photo, chart) with brief caption │
├───────────┼──────────────────────────────────────────────────────────────┤
│ Thought   │ Quick insight, observation, philosophical reflection         │
├───────────┼──────────────────────────────────────────────────────────────┤
│ Idea      │ Product/service concept with marketing flair                 │
├───────────┼──────────────────────────────────────────────────────────────┤
│ Now Entry │ Life update with multiple focus areas (## sections)          │
├───────────┼──────────────────────────────────────────────────────────────┤
│ Article   │ Full blog post with narrative/technical depth                │
└───────────┴──────────────────────────────────────────────────────────────┘
```

### Available Skills

- **image-writer**: Creates image posts with brief captions (`src/content/images/`)
- **thought-writer**: Creates quick thoughts and observations (`src/content/thoughts/`)
- **idea-writer**: Creates product/service concept ideas (`src/content/idea/`)
- **now-writer**: Creates "what I'm doing now" entries (`src/content/now/`)
- **article-writer**: Creates full blog articles (`src/content/log/`)
- **now-post-writer**: Same destination and format as now entries, optimized for periodic status updates (`src/content/now/`)

### Quick Reference

| Skill | Directory | Filename Format | Frontmatter Complexity |
|-------|-----------|-----------------|------------------------|
| image-writer | `src/content/images/` | YYMMDD.md | Minimal (date, imageUrl) |
| thought-writer | `src/content/thoughts/` | YYMMDD.md | Minimal (date only) |
| now-writer | `src/content/now/` | YYMMDD.md | Minimal (date only) |
| now-post-writer | `src/content/now/` | YYMMDD.md | Minimal (date only), current-focus updates |
| idea-writer | `src/content/idea/` | Descriptive kebab-case | Medium (title, subtitle, category, date) |
| article-writer | `src/content/log/` | Descriptive kebab-case | Complex (title, description, tags, topics, etc.) |

## Mermaid Diagrams

This site supports Mermaid diagrams in markdown files. Mermaid content is transformed at build time and rendered in-browser.

### Setup and Dependencies
- **Required packages**: none for Mermaid parsing itself
- **Optional packages**: `puppeteer` is used for OG image generation; `sharp` is optional for image optimization
- **Browser runtime for OG generation (if you need fresh OG images)**: `pnpm exec puppeteer browsers install chrome`
- **Configuration**: Already configured in `astro.config.mjs` and `src/plugins/remark-mermaid-client.mjs` with:
  - `excludeLangs: ['mermaid']` to prevent syntax highlighting interference
  - a custom remark plugin that converts Mermaid code blocks into `<div class="mermaid">...</div>`

### Usage in Markdown
```markdown
\`\`\`mermaid
graph TD
    A[Start] --> B[Process]
    B --> C[End]
\`\`\`
```

### Troubleshooting
- If Mermaid diagrams show as code blocks, verify `/scripts/mermaid-loader.js` is included in the page pipeline.
- If content is truncated after Mermaid blocks, check raw markdown fences and Mermaid syntax before plugin parsing.
- Mermaid blocks are transformed during Markdown processing and rendered client-side by the site loader.

## Style and Voice

When writing content for this site, follow these style guidelines:

### Writing Voice
- **Conversational & Direct**: Write as if having a conversation with the reader. Use "you" frequently and maintain a casual, approachable tone even with complex technical topics
- **Technical Depth Made Accessible**: Make highly technical topics (optimization algorithms, AI agents, mathematical concepts) intuitive through concrete examples and analogies
- **Narrative-Driven Structure**: Use story/journey formats ("Day 1, Day 2, Day 3"), build suspense gradually, and weave personal experience throughout
- **Authentic Voice**: Show vulnerability, admit failures, share thought processes and uncertainties. Be humorous and self-aware when appropriate
- **Practical Focus**: Emphasize real-world applications and lessons learned. Balance theory with practical implementation
- **Community-Oriented**: Reference and build on work by others, credit contributors, position as part of broader conversation

### Content Structure
- Start with a hook or provocative observation
- Use effective blockquotes for key insights
- Integrate code examples naturally into explanations
- Use personal anecdotes to illustrate larger points
- Go deep on technical details when warranted
- End with actionable insights or reflections

### Tone Guidelines
- Be knowledgeable without being pretentious
- Be detailed without being pedantic
- Be personal without being self-indulgent
- Make complex topics engaging and accessible to broader audiences while still satisfying technical experts
- Show passion and enthusiasm for the subject matter
