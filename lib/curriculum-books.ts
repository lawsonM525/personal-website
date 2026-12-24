import type { PortableTextBlock } from "@portabletext/types";

// Physical editions linked by the author/publisher or ISBN catalog.
export const curriculumBooks = [
  { title: "Gödel, Escher, Bach: An Eternal Golden Braid", asin: "0465026567" },
  { title: "The Scientist in the Crib: What Early Learning Tells Us About the Mind", asin: "0688177883" },
  { title: "Artificial Intelligence: A Guide for Thinking Humans", asin: "1250404851" },
] as const;

const associateTag = "michellelawso-20";

// Enrich only the first full-title occurrence in the reading list. Preserve CMS
// wording, emphasis, unrelated links, and the free online resources.
export function linkCurriculumBooks(body: PortableTextBlock[]) {
  const linked = new Set<string>();
  let disclosed = false;
  return body.flatMap(block => {
    if (block._type !== "block") return [block];
    const defs = [...(block.markDefs || [])];
    let changed = false;
    const children = block.children.flatMap(child => {
      if (child._type !== "span" || typeof child.text !== "string") return [child];
      const book = curriculumBooks.find(book => !linked.has(book.asin) && child.text.includes(book.title));
      if (!book) return [child];
      const start = child.text.indexOf(book.title);
      const end = start + book.title.length;
      const key = `amazon-${book.asin}`;
      const existingLinks = new Set(defs.filter(def => def._type === "link").map(def => def._key));
      defs.push({ _key: key, _type: "link", href: `https://www.amazon.com/dp/${book.asin}?tag=${associateTag}`, blank: true, affiliate: true });
      linked.add(book.asin);
      changed = true;
      return [
        ...(start ? [{ ...child, _key: `${child._key}-before`, text: child.text.slice(0, start) }] : []),
        { ...child, _key: `${child._key}-book`, text: book.title, marks: [...(child.marks || []).filter((mark: string) => !existingLinks.has(mark)), key] },
        ...(end < child.text.length ? [{ ...child, _key: `${child._key}-after`, text: child.text.slice(end) }] : []),
      ];
    });
    if (!changed) return [block];
    const enriched = { ...block, children, markDefs: defs };
    if (disclosed) return [enriched];
    disclosed = true;
    const disclosure: PortableTextBlock = {
      _key: "amazon-book-disclosure", _type: "block", style: "normal", markDefs: [],
      children: [{ _key: "disclosure", _type: "span", marks: [], text: "The three physical-book links below are affiliate links. As an Amazon Associate I earn from qualifying purchases." }],
    };
    return [disclosure, enriched];
  });
}
