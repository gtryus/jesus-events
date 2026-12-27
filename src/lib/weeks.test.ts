import { expect, it } from "vite-plus/test";
import { plan } from "../data/plan.ts";
import { currentWeekIndex, formatWeekDate } from "./weeks.ts";

it.each([
  ["before the plan", new Date(2026, 11, 26), 1],
  ["on the first day", new Date(2027, 0, 3), 1],
  ["late on the first Saturday", new Date(2027, 0, 9, 23, 59), 1],
  ["early on the second Sunday", new Date(2027, 0, 10, 0, 0), 2],
  ["on the last Sunday", new Date(2027, 11, 26), 52],
  ["after the plan", new Date(2028, 5, 1), 52],
])("picks the right week %s", (_, today, week) => {
  expect(plan.weeks[currentWeekIndex(plan.weeks, today)].week).toBe(week);
});

it("formats dates without shifting the day", () => {
  expect(formatWeekDate("2027-01-03")).toBe("January 3");
});
