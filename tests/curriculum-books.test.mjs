import test from 'node:test';
import assert from 'node:assert/strict';
import { curriculumBooks, linkCurriculumBooks } from '../lib/curriculum-books.ts';

const block = (key, text, marks = [], markDefs = []) => ({ _key: key, _type: 'block', style: 'normal', markDefs, children: [{ _key: key + '-text', _type: 'span', text, marks }] });
const text = body => body.flatMap(b => b.children || []).map(c => c.text).join('');

test('links the three physical books once, with the correct associate tag and untouched free resources', () => {
  const original = curriculumBooks.map((b, i) => block(`book-${i}`, b.title + ', by the author.', ['em', 'old'], [{ _key: 'old', _type: 'link', href: 'https://publisher.example' }]));
  original.push(block('free', 'Experimentology', ['free'], [{ _key: 'free', _type: 'link', href: 'https://experimentology.io/' }]), block('repeat', curriculumBooks[0].title));
  const snapshot = structuredClone(original);
  const result = linkCurriculumBooks(original);
  const links = result.flatMap(b => b.markDefs).filter(d => d.affiliate);
  assert.equal(links.length, 3);
  for (const link of links) { assert.equal(new URL(link.href).searchParams.get('tag'), 'michellelawso-20'); assert.ok(curriculumBooks.some(b => new URL(link.href).pathname === `/dp/${b.asin}`)); }
  assert.equal(result.filter(b => b._key === 'amazon-book-disclosure').length, 1);
  assert.equal(text(result.filter(b => b._key !== 'amazon-book-disclosure')), text(original));
  assert.deepEqual(result.find(b => b._key === 'free'), original.find(b => b._key === 'free'));
  assert.deepEqual(result.find(b => b._key === 'repeat'), original.find(b => b._key === 'repeat'));
  const title = result.find(b => b._key === 'book-0').children[0];
  assert.ok(title.marks.includes('em'));
  assert.ok(!title.marks.includes('old'));
  assert.deepEqual(original, snapshot);
});

test('leaves unrelated articles unchanged and adds no disclosure without book links', () => {
  const body = [block('one', 'A different reading list.')];
  assert.deepEqual(linkCurriculumBooks(body), body);
});
