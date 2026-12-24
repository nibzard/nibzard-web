// ABOUTME: Test the URL rules for the site: which form of a page URL is the one that the site serves.
// ABOUTME: Covers the permanent redirects from a path that moved and from the form with a trailing slash.
import assert from 'node:assert/strict';
import test from 'node:test';
import { movedPathRedirect, trailingSlashRedirect } from '../src/utils/siteUrls';

test('The form without a trailing slash is the URL of a page', () => {
  for (const pathname of ['/', '/claude-code', '/now', '/idea/dogfood', '/claude-code.md']) {
    assert.equal(trailingSlashRedirect(pathname), null, pathname);
  }
});

test('The form with a trailing slash redirects to the form without it', () => {
  for (const pathname of ['/claude-code/', '/now/', '/idea/dogfood/', '/claude-code//']) {
    assert.equal(trailingSlashRedirect(pathname), pathname.replace(/\/+$/, ''), pathname);
  }
});

test('The redirect keeps the query string', () => {
  assert.equal(trailingSlashRedirect('/claude-code/', '?ref=test'), '/claude-code?ref=test');
});

test('Routes that send their own redirect, and API routes, keep both forms', () => {
  for (const pathname of ['/log/', '/log/claude-code/', '/bio/', '/api/', '/api/subscribe/', '/api/raw/claude-code/']) {
    assert.equal(trailingSlashRedirect(pathname), null, pathname);
  }
});

test('A path that moved redirects to its new path', () => {
  for (const [pathname, target] of [
    ['/250520', '/blink'],
    ['/ai-research-revolution', '/ai-research'],
    ['/amplification-bottlenecks', '/amplification'],
    ['/blog', '/log'],
    ['/elements', '/styles'],
  ]) {
    assert.equal(movedPathRedirect(pathname), target, pathname);
  }
});

test('An article path under the old section redirects to the path at the root', () => {
  assert.equal(movedPathRedirect('/blog/claude-code'), '/claude-code');
});

test('The redirect of a moved path works from both URL forms and keeps the query string', () => {
  assert.equal(movedPathRedirect('/blog/'), '/log');
  assert.equal(movedPathRedirect('/blog/claude-code/', '?ref=test'), '/claude-code?ref=test');
});

test('A path that did not move gets no redirect', () => {
  for (const pathname of ['/', '/log', '/blogging', '/claude-code', '/blog/claude-code/extra', '/elements-guide']) {
    assert.equal(movedPathRedirect(pathname), null, pathname);
  }
});
