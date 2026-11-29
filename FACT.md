# Fact check: automated-vehicle-crashes

Claim (README "What stands out"): Under the same reporting rules (the Third Amended order, reports filed from 16 June 2025), companies filed 411 crash reports for ADS vehicles for crashes in July-September 2026, 2.1 times the 194 for July-September 2025. Within each quarter, every report has a different nonblank Same Incident ID. Waymo filed 319 of the 411 (163 of the 194 a year earlier).

Also in the README (after Codex fact check, 2026-11-29: headline is company-neutral; Waymo figures sit in a separate sentence with a not-a-safety-ranking caveat) and PACK.md: 9,088 reports (3,644 ADS, 5,359 Level 2 ADAS, 85 other or unknown), about 8,654 distinct crashes, 42 reports without a Same Incident ID; 4,614 of 5,359 Level 2 reports with unknown severity; 2,115 of 3,644 ADS and 19 of 5,359 Level 2 reports whose earliest available version is Monthly (five reports lack version 1 in the source snapshot: 502-1697, 502-2973, 30414-3650, 13781-4296, 31101-7044, so "first" means earliest available); June 2025 crashes: 26 reports under the old rules, 149 under the new; 18 reports of crashes before June 2021, 25 undated; data received to October 2026; ADS reports per crash year 2021-2026; fatality reports by system; monthly `incidents` sum to 8,649 against 8,654 file-wide groups (cell-level deduplication, not additive); 0 blank incident IDs within the two quarters; source columns 116 current, 137 archived; `state` values UNK 35, DC 24, PR 5, PW 1, blank 34.

Data as of NHTSA's release of 16 November 2026 (reports received through 15 October 2026), retrieved 2026-11-29.

Recompute (run in the dataset root; parses the quoted CSVs):

```sh
node - <<'JS'
const fs=require("fs");
function parse(t){const rows=[];let row=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){row.push(f);f=""}else if(c=='\n'){row.push(f);rows.push(row);row=[];f=""}else f+=c}const h=rows.shift();return rows.map(r=>Object.fromEntries(h.map((k,j)=>[k,r[j]])))}
const R=parse(fs.readFileSync("data/sgo-crash-reports.csv","utf8"));
const M=parse(fs.readFileSync("data/sgo-reports-by-month.csv","utf8"));
const q=(s,a,b)=>R.filter(r=>r.system==s&&r.incident_month>=a&&r.incident_month<=b);
const q25=q("ads","2025-07","2025-09"),q26=q("ads","2026-07","2026-09");
const by=(a,k)=>a.reduce((o,r)=>(o[r[k]]=(o[r[k]]||0)+1,o),{});
const msum=(s,a,b,k)=>M.filter(x=>x.system==s&&x.month>=a&&x.month<=b).reduce((t,x)=>t+ +x[k],0);
const l2=R.filter(r=>r.system=="l2_adas"),ads=R.filter(r=>r.system=="ads");
console.log({
 reports:R.length,bySystem:by(R,"system"),distinctCrashes:new Set(R.map(r=>r.same_incident_id||"r"+r.report_id)).size,
 blankIncidentIds:R.filter(r=>!r.same_incident_id).length,
 adsQ3_2025:q25.length,adsQ3_2026:q26.length,ratio:(q26.length/q25.length).toFixed(2),
 distinctCrashesQ3:[new Set(q25.map(r=>r.same_incident_id)).size,new Set(q26.map(r=>r.same_incident_id)).size],
 blankIncidentIdsQ3:[q25.filter(r=>!r.same_incident_id).length,q26.filter(r=>!r.same_incident_id).length],
 monthlyIncidentsSum:M.reduce((t,x)=>t+ +x.incidents,0),
 stateCounts:Object.fromEntries(["UNK","DC","PR","PW",""].map(s=>[s||"blank",R.filter(r=>r.state==s).length])),
 regimeQ3:[by(q25,"order_regime"),by(q26,"order_regime")],
 waymoQ3:[q25.filter(r=>r.reporting_entity=="Waymo LLC").length,q26.filter(r=>r.reporting_entity=="Waymo LLC").length],
 monthlyFileQ3:[msum("ads","2025-07","2025-09","reports"),msum("ads","2026-07","2026-09","reports")],
 l2UnknownSeverity:l2.filter(r=>r.injury_severity=="unknown").length,l2:l2.length,
 firstMonthly:[ads.filter(r=>r.first_report_type=="Monthly").length,l2.filter(r=>r.first_report_type=="Monthly").length],
 june2025:by(R.filter(r=>r.incident_month=="2025-06"),"order_regime"),
 beforeJune2021:R.filter(r=>r.incident_month&&r.incident_month<"2021-06").length,undated:R.filter(r=>!r.incident_month).length,
 latestSubmission:R.reduce((m,r)=>r.latest_submission_month>m?r.latest_submission_month:m,""),
 adsByYear:Object.fromEntries(["2021","2022","2023","2024","2025","2026"].map(y=>[y,msum("ads",y+"-01",y+"-12","reports")])),
 fatalityReports:by(R.filter(r=>r.injury_severity=="fatality"),"system"),
});
JS
```

Output:

```
{
  reports: 9088,
  bySystem: { ads: 3644, l2_adas: 5359, other_or_unknown: 85 },
  distinctCrashes: 8654,
  blankIncidentIds: 42,
  adsQ3_2025: 194,
  adsQ3_2026: 411,
  ratio: '2.12',
  distinctCrashesQ3: [ 194, 411 ],
  regimeQ3: [ { third_amendment: 194 }, { third_amendment: 411 } ],
  waymoQ3: [ 163, 319 ],
  monthlyFileQ3: [ 194, 411 ],
  l2UnknownSeverity: 4614,
  l2: 5359,
  firstMonthly: [ 2115, 19 ],
  june2025: { original_to_second_amendment: 26, third_amendment: 149 },
  beforeJune2021: 18,
  undated: 25,
  latestSubmission: '2026-10',
  adsByYear: {
    '2021': 127,
    '2022': 267,
    '2023': 443,
    '2024': 592,
    '2025': 1042,
    '2026': 1172
  },
  fatalityReports: { l2_adas: 82, other_or_unknown: 5, ads: 3 }
}
```

Cross-check against NHTSA's raw files (independent of `scripts/build.mjs`): in `archive/current/SGO-2021-01_Incident_Reports_ADS.csv`, count distinct `Report ID` with `Incident Date` JUL-2025, AUG-2025 or SEP-2025 (194) and JUL-2026, AUG-2026 or SEP-2026 (411); none of these IDs appears in the 2021-2025 files, which end with reports received to 13 June 2025.

Things to check:

- The 2.1x comparison holds the reporting rules fixed (both quarters under the Third Amended order) but not the fleet: the data have no miles or vehicle counts. The README says so; PACK.md must not imply a safety trend.
- The order version dates for the original order (29 June 2021) and first amendment (August 2021) come from NHTSA's file names, because www.nhtsa.gov returns 403 to scripts; the second and third amendment dates are quoted from the archived data dictionaries.
- The README's description of what Level 2 versus ADS companies must report rests on the report types in the data (Monthly reports almost only from ADS companies), not on the order text.
