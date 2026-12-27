import { useEffect, useState } from "react";
import EventCard from "./components/EventCard.tsx";
import Settings from "./components/Settings.tsx";
import WeekNav from "./components/WeekNav.tsx";
import WeeklyReading from "./components/WeeklyReading.tsx";
import { eventCount, plan } from "./data/plan.ts";
import { findVersion } from "./data/versions.ts";
import {
  eventKey,
  loadValues,
  saveValue,
  saveValues,
  versionKey,
  type Values,
} from "./lib/storage.ts";
import { currentWeekIndex } from "./lib/weeks.ts";

export default function App() {
  const [values, setValues] = useState(loadValues);
  const [weekIndex, setWeekIndex] = useState(() => currentWeekIndex(plan.weeks, new Date()));
  // Changes the browser refused to store; they exist only in this page until a save succeeds.
  const [unsaved, setUnsaved] = useState<Values>({});

  // Pick up changes made in another tab, keeping anything not yet stored.
  useEffect(() => {
    const reload = () => setValues({ ...loadValues(), ...unsaved });
    window.addEventListener("storage", reload);
    return () => window.removeEventListener("storage", reload);
  }, [unsaved]);

  const setValue = (key: string, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    const saved = saveValue(key, value);
    setUnsaved((current) => {
      const next = { ...current, [key]: value };
      if (saved) delete next[key];
      return next;
    });
  };

  const importValues = (incoming: Values): boolean => {
    if (!saveValues(incoming)) return false;
    setValues((current) => ({ ...current, ...incoming }));
    setUnsaved((current) =>
      Object.fromEntries(Object.entries(current).filter(([key]) => !(key in incoming))),
    );
    return true;
  };

  const week = plan.weeks[weekIndex];
  const version = findVersion(values[versionKey]);
  const done = plan.weeks
    .flatMap(({ events }) => events)
    .filter((event) => values[eventKey(event.number, "done")]).length;

  return (
    <>
      <header className="app-header">
        <div>
          <h1>Jesus Events {plan.year}</h1>
          <label className="progress">
            <span>
              {done} of {eventCount} events completed
            </span>
            <progress value={done} max={eventCount} />
          </label>
        </div>
        <Settings
          values={values}
          version={version}
          onVersionChange={(code) => setValue(versionKey, code)}
          onImport={importValues}
        />
      </header>
      {Object.keys(unsaved).length > 0 && (
        <p className="alert" role="alert">
          Some of your changes could not be saved on this device. Open Settings and export a backup
          before you close this page.
        </p>
      )}
      <WeekNav index={weekIndex} onChange={setWeekIndex} />
      <main>
        {week.events.map((event) => (
          <EventCard
            key={event.number}
            event={event}
            version={version}
            values={values}
            onChange={setValue}
          />
        ))}
        <WeeklyReading
          key={`week-${week.week}`}
          week={week}
          version={version}
          values={values}
          onChange={setValue}
        />
      </main>
    </>
  );
}
