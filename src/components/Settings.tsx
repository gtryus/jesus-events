import { useRef, useState, type ChangeEvent } from "react";
import { plan } from "../data/plan.ts";
import { versions, type BibleVersion } from "../data/versions.ts";
import { countReplaced, createBackup, parseBackup, type Values } from "../lib/storage.ts";

interface Props {
  values: Values;
  version: BibleVersion;
  onVersionChange: (code: string) => void;
  onImport: (values: Values) => boolean;
}

export default function Settings({ values, version, onVersionChange, onImport }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");

  const exportBackup = () => {
    const url = URL.createObjectURL(new Blob([createBackup(values)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `jesus-events-${plan.year}-backup.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Backup file created.");
  };

  const importFile = async (file: File) => {
    try {
      const incoming = parseBackup(await file.text());
      const total = Object.keys(incoming).length;
      const replaced = countReplaced(values, incoming);
      if (
        replaced > 0 &&
        !window.confirm(
          `This will replace ${replaced} saved ${replaced === 1 ? "entry" : "entries"} on this device. Continue?`,
        )
      ) {
        setMessage("Import canceled. Nothing was changed.");
      } else if (onImport(incoming)) {
        setMessage(`Imported ${total} ${total === 1 ? "entry" : "entries"}.`);
      } else {
        setMessage("The backup could not be saved on this device. Nothing was changed.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "That file could not be read.");
    }
  };

  const chooseFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // Allow choosing the same file again.
    event.target.value = "";
    if (file) void importFile(file);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage("");
          dialog.current?.showModal();
        }}
      >
        Settings
      </button>
      <dialog ref={dialog} aria-labelledby="settings-title">
        <h2 id="settings-title">Settings</h2>
        <label className="field">
          Bible version
          <select value={version.code} onChange={(event) => onVersionChange(event.target.value)}>
            {versions.map(({ code, label }) => (
              <option key={code} value={code}>
                {label} ({code})
              </option>
            ))}
          </select>
        </label>
        <h3>Your answers</h3>
        <p>
          Your answers are saved only in this browser on this device. Export a backup from time to
          time, or to move your answers to another device.
        </p>
        <div className="actions">
          <button type="button" onClick={exportBackup}>
            Export backup
          </button>
          <label className="file-button">
            Import backup
            <input type="file" accept=".json,application/json" onChange={chooseFile} />
          </label>
        </div>
        <p role="status">{message}</p>
        <form method="dialog">
          <button className="primary">Close</button>
        </form>
      </dialog>
    </>
  );
}
