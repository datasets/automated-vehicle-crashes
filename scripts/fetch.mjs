// Downloads NHTSA's Standing General Order 2021-01 crash report CSVs into archive/.
//
// archive/current/   the files NHTSA updates each month (reports filed under the
//                    Third Amended order, from 16 June 2025). Fetched every run.
// archive/2021-2025/ NHTSA's frozen archive of reports filed under the original,
//                    first and second amended orders (29 June 2021 to 15 June 2025).
//                    Fetched only if missing, or with --all.
//
// Only static.nhtsa.gov is used: www.nhtsa.gov refuses scripted requests (403).
// Writes archive/sources.json with each file's URL, retrieval date, size and SHA-256.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const UA = "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const base = "https://static.nhtsa.gov/odi/ffdd/sgo-2021-01";
const names = [
  "SGO-2021-01_Incident_Reports_ADS.csv",
  "SGO-2021-01_Incident_Reports_ADAS.csv",
  "SGO-2021-01_Incident_Reports_OTHER.csv",
  "SGO-2021-01_Data_Element_Definitions.pdf",
];
const sets = [
  { dir: "current", url: base, always: true },
  { dir: "2021-2025", url: `${base}/Archive-2021-2025`, always: process.argv.includes("--all") },
];

const sourcesPath = join(root, "archive", "sources.json");
const sources = existsSync(sourcesPath) ? JSON.parse(readFileSync(sourcesPath, "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);

for (const set of sets) {
  for (const name of names) {
    const rel = `archive/${set.dir}/${name}`;
    const out = join(root, rel);
    if (!set.always && existsSync(out)) continue;
    const url = `${set.url}/${name}`;
    const res = await fetch(url, { headers: { "User-Agent": UA } });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (name.endsWith(".csv") && !buf.subarray(0, 40).toString("utf8").replace(/^﻿/, "").startsWith("Report ID,")) {
      throw new Error(`${url}: does not look like an SGO incident report CSV`);
    }
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, buf);
    sources[rel] = { url, retrieved: today, bytes: buf.length, sha256: createHash("sha256").update(buf).digest("hex") };
    console.log(`${rel}: ${buf.length} bytes`);
  }
}
writeFileSync(sourcesPath, JSON.stringify(sources, null, 2) + "\n");
