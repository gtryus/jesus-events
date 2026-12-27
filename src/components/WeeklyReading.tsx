import type { Week } from "../data/plan.ts";
import type { BibleVersion } from "../data/versions.ts";
import { weekKey, type Values } from "../lib/storage.ts";
import { formatWeekDate } from "../lib/weeks.ts";
import PassageLinks from "./PassageLinks.tsx";

const readings = [
  { kind: "main", name: "Main reading" },
  { kind: "companion", name: "Companion reading" },
] as const;

interface Props {
  week: Week;
  version: BibleVersion;
  values: Values;
  onChange: (key: string, value: string) => void;
}

export default function WeeklyReading({ week, version, values, onChange }: Props) {
  const notesKey = weekKey(week.week, "notes");
  return (
    <section className="card">
      <p className="eyebrow">Week of {formatWeekDate(week.date)}</p>
      <h2>Weekly reading</h2>
      {readings.map(({ kind, name }) => {
        const key = weekKey(week.week, kind);
        return (
          <div className="reading" key={kind}>
            <label className="check">
              <input
                type="checkbox"
                checked={Boolean(values[key])}
                onChange={(change) => onChange(key, change.target.checked ? "1" : "")}
              />
              {name}
            </label>
            <PassageLinks reference={week.reading[kind]} version={version} />
          </div>
        );
      })}
      <div className="question">
        <label htmlFor={notesKey}>
          <strong>Notes</strong>
          What stood out to you in this week's reading?
        </label>
        <textarea
          id={notesKey}
          rows={4}
          value={values[notesKey] ?? ""}
          onChange={(change) => onChange(notesKey, change.target.value)}
        />
      </div>
    </section>
  );
}
