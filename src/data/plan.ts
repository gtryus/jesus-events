import data from "./jesus-events_2027.json";

export interface JesusEvent {
  number: number;
  title: string;
  reference: string;
}

export interface Week {
  week: number;
  /** Sunday the week starts on, as YYYY-MM-DD. */
  date: string;
  events: JesusEvent[];
  reading: { family: string; main: string; companion: string };
}

export const plan: { year: number; weeks: Week[] } = data;
export const eventCount = plan.weeks.reduce((total, week) => total + week.events.length, 0);
