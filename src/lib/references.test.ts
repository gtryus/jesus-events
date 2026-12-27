import { describe, expect, it } from "vite-plus/test";
import { plan } from "../data/plan.ts";
import { findVersion } from "../data/versions.ts";
import { bibleGatewayUrl, formatPassage, parseReference, youVersionLinks } from "./references.ts";

const nlt = findVersion("NLT");
const labels = (reference: string) => parseReference(reference).passages.map(formatPassage);
const urls = (reference: string) =>
  youVersionLinks(parseReference(reference).passages, nlt).map(({ url }) =>
    url.replace("https://www.bible.com/bible/116/", ""),
  );

describe("parseReference", () => {
  it.each([
    ["Luke 9:1-11 and Luke 10:1-24", ["Luke 9:1-11", "Luke 10:1-24"]],
    ["Luke 23:50-56;24:1-12", ["Luke 23:50-56", "Luke 24:1-12"]],
    ["John 7-8", ["John 7-8"]],
    ["1 John 4–5, 2 John", ["1 John 4-5", "2 John 1"]],
    ["James 5, Jude 1", ["James 5", "Jude 1"]],
  ])("reads %s", (reference, expected) => {
    expect(labels(reference)).toEqual(expected);
  });

  it("understands every reference in the plan except one 'various'", () => {
    const leftovers = plan.weeks
      .flatMap(({ events, reading }) => [
        ...events.map((event) => event.reference),
        reading.main,
        reading.companion,
      ])
      .flatMap((reference) => {
        const { passages, other } = parseReference(reference);
        expect(passages.length, reference).toBeGreaterThan(0);
        for (const { chapter, endChapter } of passages) {
          expect(endChapter, reference).toBeGreaterThanOrEqual(chapter);
        }
        return other;
      });
    expect(leftovers).toEqual(["various"]);
  });
});

describe("links", () => {
  it("puts all passages in one Bible Gateway link", () => {
    const { passages } = parseReference("Luke 23:50-56;24:1-12");
    expect(bibleGatewayUrl(passages, nlt)).toBe(
      "https://www.biblegateway.com/passage/?search=Luke+23%3A50-56%3BLuke+24%3A1-12&version=NLT",
    );
  });

  it("makes one YouVersion link per passage or chapter", () => {
    expect(urls("Luke 5:1-11, Luke 6:12-19")).toEqual(["LUK.5.1-11.NLT", "LUK.6.12-19.NLT"]);
    expect(urls("John 14-17")).toEqual(["JHN.14.NLT", "JHN.15.NLT", "JHN.16.NLT", "JHN.17.NLT"]);
    expect(urls("3 John, Revelation 1–2")).toEqual(["3JN.1.NLT", "REV.1.NLT", "REV.2.NLT"]);
  });
});
