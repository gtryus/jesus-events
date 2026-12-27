import { eventCount, plan } from "../data/plan.ts";

/** Saved values by short key, such as "event:10:observe". */
export type Values = Record<string, string>;

export type QuestionKind = "observe" | "interpret" | "apply";

export const eventKey = (event: number, field: QuestionKind | "done") => `event:${event}:${field}`;
export const weekKey = (week: number, field: "main" | "companion" | "notes") =>
  `week:${week}:${field}`;
export const versionKey = "version";

// Other apps on the same github.io address share localStorage, so only touch prefixed keys.
const prefix = `jesus-events:${plan.year}:`;
const app = "jesus-events";
const formatVersion = 1;

function isAnswerKey(key: string): boolean {
  const event = /^event:([1-9]\d*):(?:observe|interpret|apply|done)$/.exec(key);
  if (event) return Number(event[1]) <= eventCount;
  const week = /^week:([1-9]\d*):(?:main|companion|notes)$/.exec(key);
  return week !== null && Number(week[1]) <= plan.weeks.length;
}

export function loadValues(): Values {
  const values: Values = {};
  try {
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key?.startsWith(prefix)) {
        values[key.slice(prefix.length)] = localStorage.getItem(key) ?? "";
      }
    }
  } catch {
    // Storage is blocked; the first save reports it.
  }
  return values;
}

/** Saves one value, removing it when empty. Returns false if the browser refused. */
export function saveValue(key: string, value: string): boolean {
  try {
    if (value) localStorage.setItem(prefix + key, value);
    else localStorage.removeItem(prefix + key);
    return true;
  } catch {
    return false;
  }
}

/** Saves every value, or restores what was there and returns false. */
export function saveValues(values: Values): boolean {
  const before = loadValues();
  const keys = Object.keys(values);
  if (keys.every((key) => saveValue(key, values[key]))) return true;
  for (const key of keys) saveValue(key, "");
  for (const key of keys) saveValue(key, before[key] ?? "");
  return false;
}

export function createBackup(values: Values): string {
  const answers = Object.fromEntries(Object.entries(values).filter(([key]) => isAnswerKey(key)));
  return JSON.stringify({ app, formatVersion, year: plan.year, answers }, null, 2);
}

/** Reads a backup file, ignoring unknown entries. Throws an Error with a readable message. */
export function parseBackup(text: string): Values {
  let backup: unknown;
  try {
    backup = JSON.parse(text);
  } catch {
    throw new Error("That file is not a Jesus Events backup.");
  }
  if (
    typeof backup !== "object" ||
    backup === null ||
    !("app" in backup) ||
    backup.app !== app ||
    !("answers" in backup) ||
    typeof backup.answers !== "object" ||
    backup.answers === null
  ) {
    throw new Error("That file is not a Jesus Events backup.");
  }
  if (!("formatVersion" in backup) || backup.formatVersion !== formatVersion) {
    throw new Error("That backup was made by a different version of this app.");
  }
  if (!("year" in backup) || backup.year !== plan.year) {
    throw new Error(`That backup is not for the ${plan.year} plan.`);
  }
  const answers: Values = {};
  for (const [key, value] of Object.entries(backup.answers)) {
    if (isAnswerKey(key) && typeof value === "string" && value) answers[key] = value;
  }
  return answers;
}

/** How many existing answers an import would change. */
export const countReplaced = (current: Values, incoming: Values): number =>
  Object.keys(incoming).filter((key) => current[key] && current[key] !== incoming[key]).length;
