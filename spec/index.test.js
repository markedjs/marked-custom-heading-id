import { Marked } from 'marked';
import cusomtHeadingId from '../src/index.js';

describe('custom-heading-id', () => {
  let marked;
  beforeEach(() => {
    marked = new Marked();
  });

  test('no options', () => {
    marked.use(cusomtHeadingId());
    expect(marked.parse('# heading {#custom-id}')).toBe('<h1 id="custom-id">heading</h1>\n');
  });

  test('slug id if no custom id specified', () => {
    marked.use(cusomtHeadingId());
    expect(marked.parse('# heading')).toBe('<h1>heading</h1>\n');
  });

  test.each([
    ['**bold** and `code` {#id}', '<strong>bold</strong> and <code>code</code>'],
    ['[link](https://example.com) {#id}', '<a href="https://example.com">link</a>'],
    ['a < b & c {#id}', 'a &lt; b &amp; c'],
    ['{#id} *emphasis*', '<em>emphasis</em>'],
    ['\\{#escaped} {#id}', '{#escaped}'],
  ])('renders inline markdown: %s', (heading, html) => {
    marked.use(cusomtHeadingId());
    expect(marked.parse(`# ${heading}`)).toBe(`<h1 id="id">${html}</h1>\n`);
  });

  test.each([
    ['\\{#escaped}', '<h1>{#escaped}</h1>'],
    ['\\{#id} heading {#id}', '<h1 id="id">{#id} heading</h1>'],
    ['`foo {#id} bar`', '<h1><code>foo {#id} bar</code></h1>'],
  ])('preserves literal ids: %s', (heading, html) => {
    marked.use(cusomtHeadingId());
    expect(marked.parse(`# ${heading}`)).toBe(`${html}\n`);
  });

  test.each([
    ['{#id}', ''],
    ['{#id} heading', 'heading'],
    ['{#foo} heading {#id}', '{#foo} heading'],
  ])('matches an id at the beginning or end: %s', (heading, html) => {
    marked.use(cusomtHeadingId());
    expect(marked.parse(`# ${heading}`)).toBe(`<h1 id="id">${html}</h1>\n`);
  });

  test.each([
    ['', ''],
    ['foo {#id} bar', 'foo {#id} bar'],
    ['**foo** {#id} **bar**', '<strong>foo</strong> {#id} <strong>bar</strong>'],
    ['**bold**{#id}', '<strong>bold</strong>{#id}'],
    ['{#id}*emphasis*', '{#id}<em>emphasis</em>'],
  ])('ignores ids anywhere else: %s', (heading, html) => {
    marked.use(cusomtHeadingId());
    expect(marked.parse(`# ${heading}`)).toBe(`<h1>${html}</h1>\n`);
  });
});
