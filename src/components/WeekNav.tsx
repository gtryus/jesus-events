import { plan } from "../data/plan.ts";
import { currentWeekIndex, formatWeekDate } from "../lib/weeks.ts";

interface Props {
  index: number;
  onChange: (index: number) => void;
}

export default function WeekNav({ index, onChange }: Props) {
  return (
    <nav className="week-nav" aria-label="Weeks">
      <button type="button" disabled={index === 0} onClick={() => onChange(index - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="visually-hidden">Previous week</span>
      </button>
      <select
        aria-label="Choose a week"
        value={index}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {plan.weeks.map((week, weekIndex) => (
          <option key={week.week} value={weekIndex}>
            Week {week.week}, {formatWeekDate(week.date, "short")}:{" "}
            {week.events.map((event) => event.title).join("; ")}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={index === plan.weeks.length - 1}
        onClick={() => onChange(index + 1)}
      >
        <span aria-hidden="true">›</span>
        <span className="visually-hidden">Next week</span>
      </button>
      <button
        type="button"
        className="this-week"
        onClick={() => onChange(currentWeekIndex(plan.weeks, new Date()))}
      >
        This week
      </button>
    </nav>
  );
}
