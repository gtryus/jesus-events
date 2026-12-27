import type { Week } from "../data/plan.ts";

const pad = (value: number) => String(value).padStart(2, "0");

/** Index of the latest week that has started, in local time; the first week before the plan begins. */
export function currentWeekIndex(weeks: Week[], today: Date): number {
  const iso = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  return Math.max(
    0,
    weeks.findLastIndex((week) => week.date <= iso),
  );
}

export function formatWeekDate(date: string, month: "short" | "long" = "long"): string {
  const [year, monthNumber, day] = date.split("-").map(Number);
  return new Date(year, monthNumber - 1, day).toLocaleDateString("en-US", {
    month,
    day: "numeric",
  });
}
