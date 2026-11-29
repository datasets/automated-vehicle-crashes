// Builds data/*.csv from NHTSA's Standing General Order 2021-01 incident report CSVs in archive/.
//
// One row per report (NHTSA Report ID), taken from its latest version across both of NHTSA's
// file sets (archive/2021-2025 and archive/current; 39 reports filed before 16 June 2025 were
// updated later and appear in both). The system (ADS, Level 2 ADAS, other) is the NHTSA file the
// latest version sits in, which is NHTSA's own rule. Monthly "no new or updated incident reports"
// filings are not crash reports and are dropped. Only a few fields are kept: no VIN prefix,
// location below state, narrative or redacted contact fields.
//
// Checks (the build stops on failure): one row per report; every aggregate sums back to the
// report file; every injury severity value and month parses; no replacement characters in kept fields.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const fail = (msg) => { throw new Error(msg); };

function parseCSV(text) {
  const rows = [];
  let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.filter((r) => r.length > 1).map((r) => {
    if (r.length !== head.length) fail(`row with ${r.length} fields, header has ${head.length}`);
    return Object.fromEntries(head.map((h, j) => [h, r[j]]));
  });
}

const SYSTEMS = { ADS: "ads", ADAS: "l2_adas", OTHER: "other_or_unknown" };
const SETS = [
  { dir: "2021-2025", regime: "original_to_second_amendment" },
  { dir: "current", regime: "third_amendment" },
];
const MONTHS = { JAN: "01", FEB: "02", MAR: "03", APR: "04", MAY: "05", JUN: "06", JUL: "07", AUG: "08", SEP: "09", OCT: "10", NOV: "11", DEC: "12" };
const month = (s) => {
  const m = /^([A-Z]{3})-(\d{4})$/.exec((s || "").trim().toUpperCase());
  if (!m) { if ((s || "").trim()) fail(`bad month ${s}`); return ""; }
  if (m[2] === "1900") return ""; // placeholder date in one 2021-2025 report
  return `${m[2]}-${MONTHS[m[1]] ?? fail(`bad month ${s}`)}`;
};
const SEVERITY = {
  "Fatality": "fatality",
  "Serious": "serious", "Serious W/ Hospitalization": "serious", "Serious W/O Hospitalization": "serious",
  "Moderate": "moderate", "Moderate W/ Hospitalization": "moderate", "Moderate W/O Hospitalization": "moderate",
  "Minor": "minor", "Minor W/ Hospitalization": "minor", "Minor W/O Hospitalization": "minor",
  "No Injuries Reported": "no_injury", "No Injured Reported": "no_injury", "Property Damage. No Injured Reported": "no_injury",
  "Unknown": "unknown", "": "unknown",
};
const clean = (s) => (s ?? "").replace(/\s+/g, " ").trim();

// Read every version of every report.
const versions = [];
for (const set of SETS) {
  for (const [file, system] of Object.entries(SYSTEMS)) {
    const text = new TextDecoder("utf-8").decode(readFileSync(join(root, "archive", set.dir, `SGO-2021-01_Incident_Reports_${file}.csv`))).replace(/^﻿/, "");
    for (const r of parseCSV(text)) {
      if (r["Report Type"] === "No New or Updated Incident Reports") continue;
      if (!r["Report ID"]) fail(`${set.dir}/${file}: row without Report ID`);
      versions.push({ ...r, _system: system, _regime: set.regime, _set: set.dir, _version: Number(r["Report Version"]) || fail(`bad version ${r["Report Version"]}`) });
    }
  }
}

const byId = new Map();
for (const v of versions) {
  if (!byId.has(v["Report ID"])) byId.set(v["Report ID"], []);
  byId.get(v["Report ID"]).push(v);
}

const reports = [];
for (const [id, vs] of byId) {
  // Latest version; on a tie (same version in both file sets) prefer the current set.
  vs.sort((a, b) => a._version - b._version || (a._set === "current") - (b._set === "current"));
  const first = vs[0], last = vs[vs.length - 1];
  const sevRaw = clean(last["Highest Injury Severity Alleged"]);
  const sev = SEVERITY[sevRaw] ?? fail(`unmapped severity "${sevRaw}" in ${id}`);
  const my = clean(last["Model Year"]);
  reports.push({
    report_id: id,
    same_incident_id: clean(last["Same Incident ID"]),
    system: last._system,
    order_regime: first._regime,
    latest_version: last._version,
    first_report_type: clean(first["Report Type"]),
    reporting_entity: clean(last["Reporting Entity"]),
    make: clean(last["Make"]).toUpperCase(),
    model: clean(last["Model"]),
    model_year: /^\d{4}$/.test(my) ? my : "",
    driver_operator_type: clean(last["Driver / Operator Type"]),
    automation_engaged: clean(last["Automation System Engaged?"]),
    incident_month: month(last["Incident Date"]),
    first_submission_month: month(first["Report Submission Date"]),
    latest_submission_month: month(last["Report Submission Date"]),
    state: clean(last["State"]).toUpperCase(),
    roadway_type: clean(last["Roadway Type"]),
    crash_with: clean(last["Crash With"]),
    injury_severity: sev,
    injury_severity_reported: sevRaw,
  });
}
reports.sort((a, b) => (a.incident_month || "0").localeCompare(b.incident_month || "0") || a.system.localeCompare(b.system) || a.report_id.localeCompare(b.report_id));
if (new Set(reports.map((r) => r.report_id)).size !== reports.length) fail("duplicate report_id");
for (const r of reports) if (Object.values(r).some((v) => String(v).includes("�"))) fail(`bad characters in ${r.report_id}`);

// Data received through: the latest submission month in the files.
const lastSub = reports.reduce((m, r) => (r.latest_submission_month > m ? r.latest_submission_month : m), "");

// Aggregates cover incidents from June 2021 (the original order was issued on 29 June 2021) to lastSub.
// The few reports of earlier crashes (2019-May 2021) stay in the report file only.
const sysList = Object.values(SYSTEMS);
const FIRST_MONTH = "2021-06";
const dated = reports.filter((r) => r.incident_month >= FIRST_MONTH);
const firstMonth = FIRST_MONTH;
const monthList = [];
for (let [y, m] = firstMonth.split("-").map(Number); `${y}-${String(m).padStart(2, "0")}` <= lastSub; m === 12 ? (y++, m = 1) : m++) {
  monthList.push(`${y}-${String(m).padStart(2, "0")}`);
}
const monthly = [];
for (const mo of monthList) {
  for (const s of sysList) {
    const rs = dated.filter((r) => r.incident_month === mo && r.system === s);
    monthly.push({
      month: mo,
      system: s,
      reports: rs.length,
      incidents: new Set(rs.map((r) => r.same_incident_id || `report:${r.report_id}`)).size,
      reports_fatality: rs.filter((r) => r.injury_severity === "fatality").length,
      reports_injury: rs.filter((r) => ["serious", "moderate", "minor"].includes(r.injury_severity)).length,
      partial: mo >= lastSub,
    });
  }
}
const sum = (a, k) => a.reduce((t, x) => t + x[k], 0);
if (sum(monthly, "reports") !== dated.length) fail("monthly reports do not sum to dated reports");

// Yearly breakdowns: incident year x system x breakdown x category.
const BREAKDOWNS = ["reporting_entity", "make", "injury_severity", "crash_with", "order_regime"];
const yearly = [];
const years = [...new Set(dated.map((r) => r.incident_month.slice(0, 4)))].sort();
for (const y of years) {
  for (const s of sysList) {
    const rs = dated.filter((r) => r.incident_month.startsWith(y) && r.system === s);
    if (!rs.length) continue;
    for (const b of BREAKDOWNS) {
      const c = new Map();
      for (const r of rs) { const k = r[b] || "Not stated"; c.set(k, (c.get(k) || 0) + 1); }
      let t = 0;
      for (const [k, n] of [...c].sort((a, b2) => b2[1] - a[1] || a[0].localeCompare(b2[0]))) {
        yearly.push({ year: Number(y), system: s, breakdown: b, category: k, reports: n });
        t += n;
      }
      if (t !== rs.length) fail(`${y} ${s} ${b}: breakdown does not sum`);
    }
  }
}

function toCSV(rows) {
  const cols = Object.keys(rows[0]);
  const esc = (v) => { const s = String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n") + "\n";
}
mkdirSync(join(root, "data"), { recursive: true });
writeFileSync(join(root, "data/sgo-crash-reports.csv"), toCSV(reports));
writeFileSync(join(root, "data/sgo-reports-by-month.csv"), toCSV(monthly));
writeFileSync(join(root, "data/sgo-reports-by-year.csv"), toCSV(yearly));

const count = (f) => Object.fromEntries(sysList.map((s) => [s, reports.filter((r) => r.system === s && f(r)).length]));
console.log({
  versions: versions.length, reports: reports.length, undated: reports.filter((r) => !r.incident_month).length, beforeJune2021: reports.filter((r) => r.incident_month && r.incident_month < FIRST_MONTH).length,
  bySystem: count(() => true), fatality: count((r) => r.injury_severity === "fatality"),
  dataReceivedThrough: lastSub, months: monthList.length, monthlyRows: monthly.length, yearlyRows: yearly.length,
});
