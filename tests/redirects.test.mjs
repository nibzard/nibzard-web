// Set SEO_TEST_URL to a running dev or preview server to verify HTTP behavior.
import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.SEO_TEST_URL;
test('legacy redirects preserve the archive and query string', { skip: !base }, async () => {
  for (const slug of ['ssh-tunnel-cloudflare', 'agentic-handbook', 'claude-zhipu']) {
    for (const suffix of ['', '/']) {
      const response = await fetch(`${base}/log/${slug}${suffix}?ref=test`, { redirect: 'manual' });
      assert.equal(response.status, 301);
      assert.equal(response.headers.get('location'), `/${slug}?ref=test`);
    }
  }
  for (const path of ['/log', '/log/']) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 200);
  }
});

test('on-demand pages have one URL, without a trailing slash', { skip: !base }, async () => {
  for (const path of ['/claude-code', '/claude-zhipu', '/now']) {
    const response = await fetch(`${base}${path}/?ref=test`, { redirect: 'manual' });
    assert.equal(response.status, 308);
    assert.equal(response.headers.get('location'), `${path}?ref=test`);
  }
  // A route with a redirect of its own stays one hop. The host serves a static page at both forms.
  const bio = await fetch(`${base}/bio/`, { redirect: 'manual' });
  assert.equal(bio.status, 301);
  assert.equal(bio.headers.get('location'), '/about');
  for (const path of ['/about', '/about/']) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 200);
  }
});

test('a path that moved redirects to its new path in one hop', { skip: !base }, async () => {
  for (const [path, location] of [
    ['/blog', '/log'],
    ['/blog/', '/log'],
    ['/blog/claude-code', '/claude-code'],
    ['/blog/claude-code/?ref=test', '/claude-code?ref=test'],
    ['/elements/', '/styles'],
    ['/250520', '/blink'],
  ]) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 301, path);
    assert.equal(response.headers.get('location'), location, path);
  }
});

test('an unknown content path returns status 404', { skip: !base }, async () => {
  for (const path of ['/does-not-exist', '/shapes', '/now/does-not-exist', '/thoughts/does-not-exist',
    '/idea/does-not-exist', '/images/does-not-exist']) {
    const response = await fetch(`${base}${path}`, { redirect: 'manual' });
    assert.equal(response.status, 404, path);
  }
});
