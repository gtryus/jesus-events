import { expect, it } from "vite-plus/test";
import { plan } from "./plan.ts";
import { questions } from "./questions.ts";

it("has three questions for every event, numbered 1 to 60", () => {
  const numbers = plan.weeks.flatMap(({ events }) => events.map((event) => event.number));
  expect(numbers).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
  expect(Object.keys(questions).map(Number)).toEqual(numbers);
  for (const { observe, interpret, apply } of Object.values(questions)) {
    for (const text of [observe, interpret, apply]) expect(text.trim()).not.toBe("");
  }
});
