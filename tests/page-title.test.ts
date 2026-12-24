// ABOUTME: Test the title tag of a content page: the site name is added only when it fits.
// ABOUTME: Search results cut a title after about 60 characters.
import assert from 'node:assert/strict';
import test from 'node:test';
import { pageTitle } from '../src/utils/pageTitle';

test('A short title ends with the site name', () => {
  assert.equal(pageTitle('Bash Owns the Loop'), 'Bash Owns the Loop - nibzard');
});

test('A title that fills the limit has no site name', () => {
  const longTitle = 'Anthropic Bought Bun: Devtools Just Became AI Infrastructure';
  assert.equal(pageTitle(longTitle), longTitle);
  assert.ok(pageTitle(longTitle).length <= 60);
});

test('The title tag never passes the limit when the title itself is short enough', () => {
  const edge = 'x'.repeat(50);
  assert.equal(pageTitle(edge), `${edge} - nibzard`);
  assert.equal(pageTitle(edge + 'x'), edge + 'x');
});
