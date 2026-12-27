export interface BibleVersion {
  /** Bible Gateway code; also the value saved as the user's choice. */
  code: string;
  label: string;
  youVersionId: number;
  youVersionCode: string;
}

export const versions: BibleVersion[] = [
  { code: "NLT", label: "New Living Translation", youVersionId: 116, youVersionCode: "NLT" },
  { code: "NIV", label: "New International Version", youVersionId: 111, youVersionCode: "NIV" },
  { code: "ESV", label: "English Standard Version", youVersionId: 59, youVersionCode: "ESV" },
  { code: "CSB", label: "Christian Standard Bible", youVersionId: 1713, youVersionCode: "CSB" },
  { code: "NKJV", label: "New King James Version", youVersionId: 114, youVersionCode: "NKJV" },
  { code: "KJV", label: "King James Version", youVersionId: 1, youVersionCode: "KJV" },
  {
    code: "NASB",
    label: "New American Standard Bible 2020",
    youVersionId: 2692,
    youVersionCode: "NASB2020",
  },
  { code: "NET", label: "New English Translation", youVersionId: 107, youVersionCode: "NET" },
  { code: "WEB", label: "World English Bible", youVersionId: 206, youVersionCode: "WEBUS" },
];

export const findVersion = (code: string | undefined): BibleVersion =>
  versions.find((version) => version.code === code) ?? versions[0];
