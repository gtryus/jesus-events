import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import {
  countReplaced,
  createBackup,
  loadValues,
  parseBackup,
  saveValue,
  saveValues,
} from "./storage.ts";

let items: Map<string, string>;
let limit: number;

beforeEach(() => {
  items = new Map();
  limit = Infinity;
  vi.stubGlobal("localStorage", {
    get length() {
      return items.size;
    },
    key: (index: number) => [...items.keys()][index] ?? null,
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      if (value.length > limit) throw new Error("QuotaExceededError");
      items.set(key, value);
    },
    removeItem: (key: string) => items.delete(key),
  });
});

describe("saving", () => {
  it("only reads and writes this app's keys", () => {
    items.set("2027-Mat. 1-2-0", "from reading-plan");
    saveValue("event:10:observe", "Friends");
    expect(items.get("jesus-events:2027:event:10:observe")).toBe("Friends");
    expect(loadValues()).toEqual({ "event:10:observe": "Friends" });
    saveValue("event:10:observe", "");
    expect([...items.keys()]).toEqual(["2027-Mat. 1-2-0"]);
  });

  it("reports a refused save", () => {
    limit = 3;
    expect(saveValue("week:1:notes", "too long")).toBe(false);
  });

  it("puts everything back when an import does not fit", () => {
    saveValue("event:1:apply", "old");
    limit = 3;
    expect(saveValues({ "event:1:apply": "new", "event:2:apply": "too long" })).toBe(false);
    expect(loadValues()).toEqual({ "event:1:apply": "old" });
  });
});

describe("backups", () => {
  it("round trips answers but not settings", () => {
    const answers = { "event:60:apply": "Café “quotes”\nline 2", "week:52:main": "1" };
    expect(parseBackup(createBackup({ ...answers, version: "ESV" }))).toEqual(answers);
  });

  it("ignores unknown entries", () => {
    const backup = createBackup({}).replace(
      '"answers": {}',
      '"answers": {"event:61:apply":"x","event:1:done":1,"other":"x","week:1:notes":"keep"}',
    );
    expect(parseBackup(backup)).toEqual({ "week:1:notes": "keep" });
  });

  it.each([
    ["not json", "not a Jesus Events backup"],
    ["null", "not a Jesus Events backup"],
    ['{"answers":{}}', "not a Jesus Events backup"],
    ['{"app":"jesus-events","formatVersion":2,"answers":{}}', "different version"],
    ['{"app":"jesus-events","formatVersion":1,"year":2026,"answers":{}}', "2027 plan"],
  ])("rejects %s", (text, message) => {
    expect(() => parseBackup(text)).toThrow(message);
  });

  it("counts only answers that would change", () => {
    expect(countReplaced({ a: "1", b: "2" }, { a: "1", b: "3", c: "4" })).toBe(1);
  });
});
