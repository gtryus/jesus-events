import type { JesusEvent } from "../data/plan.ts";
import { questions } from "../data/questions.ts";
import type { BibleVersion } from "../data/versions.ts";
import { eventKey, type QuestionKind, type Values } from "../lib/storage.ts";
import PassageLinks from "./PassageLinks.tsx";

const steps: { kind: QuestionKind; name: string }[] = [
  { kind: "observe", name: "Observe" },
  { kind: "interpret", name: "Interpret" },
  { kind: "apply", name: "Apply" },
];

interface Props {
  event: JesusEvent;
  version: BibleVersion;
  values: Values;
  onChange: (key: string, value: string) => void;
}

export default function EventCard({ event, version, values, onChange }: Props) {
  const doneKey = eventKey(event.number, "done");
  return (
    <article className="card">
      <p className="eyebrow">Event {event.number}</p>
      <h2>{event.title}</h2>
      <PassageLinks reference={event.reference} version={version} />
      {steps.map(({ kind, name }) => {
        const key = eventKey(event.number, kind);
        return (
          <div className="question" key={kind}>
            <label htmlFor={key}>
              <strong>{name}</strong>
              {questions[event.number][kind]}
            </label>
            <textarea
              id={key}
              rows={4}
              value={values[key] ?? ""}
              onChange={(change) => onChange(key, change.target.value)}
            />
          </div>
        );
      })}
      <label className="check">
        <input
          type="checkbox"
          checked={Boolean(values[doneKey])}
          onChange={(change) => onChange(doneKey, change.target.checked ? "1" : "")}
        />
        I have completed this event
      </label>
    </article>
  );
}
