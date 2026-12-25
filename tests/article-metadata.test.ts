// ABOUTME: Test the BlogPosting schema of an article: its dates and its image
// ABOUTME: Search engines read the update date and the image from this schema
import assert from 'node:assert/strict';
import test from 'node:test';
import { createBlogPostSchema } from '../src/utils/schemaUtils';

const article = {
  title: 'A post',
  url: 'https://www.nibzard.com/a-post',
  date: new Date('2026-01-20'),
};

test('An updated article reports its update date and its image', () => {
  const schema = createBlogPostSchema({
    ...article,
    modifiedDate: new Date('2026-12-24'),
    image: 'https://www.nibzard.com/og/a-post.png',
  });
  assert.equal(schema.datePublished, '2026-01-20T00:00:00.000Z');
  assert.equal(schema.dateModified, '2026-12-24T00:00:00.000Z');
  assert.equal(schema.image, 'https://www.nibzard.com/og/a-post.png');
});

test('An article without an update reports its publication date', () => {
  assert.equal(createBlogPostSchema(article).dateModified, '2026-01-20T00:00:00.000Z');
});
