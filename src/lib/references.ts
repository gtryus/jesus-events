import { bookCodes } from "../data/books.ts";
import type { BibleVersion } from "../data/versions.ts";

export interface Passage {
  book: string;
  chapter: number;
  endChapter: number;
  /** Verse or verse range, such as "1-11"; absent for whole chapters. */
  verses?: string;
}

export interface ParsedReference {
  passages: Passage[];
  /** Parts that are not a passage, such as "various". */
  other: string[];
}

export interface PassageLink {
  label: string;
  url: string;
}

const passagePattern = /^((?:[1-3] )?[A-Za-z]+)?\s*(?:(\d+)(?:-(\d+)|:(\d+(?:-\d+)?))?)?$/;

export function parseReference(reference: string): ParsedReference {
  const passages: Passage[] = [];
  const other: string[] = [];
  let book: string | undefined;

  for (const part of reference.replace(/[–—]/g, "-").split(/\s*[,;]\s*|\s+and\s+/)) {
    if (!part) continue;
    const match = passagePattern.exec(part);
    const partBook = match?.[1] ?? book;
    if (!match || !partBook || !(partBook in bookCodes)) {
      other.push(part);
      continue;
    }
    book = partBook;
    // Only single-chapter books, such as 2 John, are written without a chapter.
    const chapter = Number(match[2] ?? 1);
    passages.push({
      book,
      chapter,
      endChapter: Number(match[3] ?? chapter),
      ...(match[4] && { verses: match[4] }),
    });
  }
  return { passages, other };
}

export function formatPassage({ book, chapter, endChapter, verses }: Passage): string {
  if (verses) return `${book} ${chapter}:${verses}`;
  return endChapter > chapter ? `${book} ${chapter}-${endChapter}` : `${book} ${chapter}`;
}

/** One link that shows every passage on a single page. */
export function bibleGatewayUrl(passages: Passage[], version: BibleVersion): string {
  const query = new URLSearchParams({
    search: passages.map(formatPassage).join(";"),
    version: version.code,
  });
  return `https://www.biblegateway.com/passage/?${query}`;
}

/** YouVersion pages hold one chapter, so chapter ranges become one link per chapter. */
export function youVersionLinks(passages: Passage[], version: BibleVersion): PassageLink[] {
  return passages.flatMap(({ book, chapter, endChapter, verses }) =>
    Array.from({ length: endChapter - chapter + 1 }, (_, offset) => {
      const single = { book, chapter: chapter + offset, endChapter: chapter + offset, verses };
      const target = [bookCodes[book], single.chapter, ...(verses ? [verses] : [])].join(".");
      return {
        label: formatPassage(single),
        url: `https://www.bible.com/bible/${version.youVersionId}/${target}.${version.youVersionCode}`,
      };
    }),
  );
}
