import type { BibleVersion } from "../data/versions.ts";
import { bibleGatewayUrl, parseReference, youVersionLinks } from "../lib/references.ts";

interface Props {
  reference: string;
  version: BibleVersion;
}

export default function PassageLinks({ reference, version }: Props) {
  const { passages } = parseReference(reference);
  return (
    <div className="passage">
      <p className="reference">{reference}</p>
      {passages.length > 0 && (
        <ul className="links">
          <li>
            <a href={bibleGatewayUrl(passages, version)} target="_blank" rel="noreferrer">
              Read in Bible Gateway
            </a>
          </li>
          <li>
            YouVersion:{" "}
            {youVersionLinks(passages, version).map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </li>
        </ul>
      )}
    </div>
  );
}
