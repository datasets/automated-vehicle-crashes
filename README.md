Self-driving vehicles, some with a safety driver on board, were in about 410 reported crashes in the US in July to September 2026, twice as many as a year earlier. Every crash report companies have filed with the national road safety regulator (NHTSA) since 2021 for driverless cars and driver-assist systems such as Tesla Autopilot, with monthly and yearly counts.

## Coverage and sources

Crash reports that companies have filed with the US National Highway Traffic Safety Administration (NHTSA) for vehicles with Automated Driving Systems (ADS, such as driverless robotaxis) and Level 2 driver assistance (ADAS, such as Tesla Autopilot or GM Super Cruise, where a human driver must supervise), under NHTSA's Standing General Order 2021-01 and its amendments. From July 2021 to NHTSA's release of 15 December 2026 (reports received to 16 November 2026) there are 9,648 reports: 3,847 for ADS, 5,715 for Level 2 ADAS and 86 where the automation level was unknown, about 9,215 distinct crashes (an estimate, see Caveats). These are counts of reports, not crash rates: NHTSA does not normalise them by miles driven or fleet size, so they cannot say which company or system is safer.

## What stands out

NHTSA's ADS files contain 413 crash reports for July-September 2026, compared with 194 for July-September 2025: 2.1 times as many. Both quarters fall under the Third Amended order. Within each quarter, every report has a different nonblank Same Incident ID. Counts are not adjusted for miles driven or fleet size, so they establish neither increased driving exposure nor a change in safety. Late reports may change these totals.

Waymo filed 321 of the 413 reports, compared with 163 of 194 a year earlier. These are reporting-volume figures, not company safety rankings.

## Data

Three CSV files. A report is one NHTSA Report ID; when a company updates a report it files a new version under the same ID, and each report is counted once, using its latest version. The system (`ads`, `l2_adas` or `other_or_unknown`) is the NHTSA file the latest version sits in, which is how NHTSA itself sorts reports.

`data/sgo-reports-by-month.csv`: one row per month of the crash and system, June 2021 to November 2026, zeros included (198 rows): `month`, `system`, `reports`, `incidents` (distinct crashes by NHTSA's Same Incident ID), `reports_fatality`, `reports_injury` (serious, moderate or minor), `partial` (true for November 2026, for which NHTSA had received reports only to the 16th).

`data/sgo-reports-by-year.csv`: reports per year of the crash and system, split five ways (801 rows): `year`, `system`, `breakdown`, `category`, `reports`. The breakdowns are `reporting_entity` (the company that filed), `make`, `injury_severity`, `crash_with` (crash partner: passenger car, pedestrian, fixed object, ...) and `order_regime`; each sums to the year's total for that system.

`data/sgo-crash-reports.csv`: one row per report (9,648 rows) with a few fields from the latest version: report and incident IDs, system, order version of the earliest available version, report type, reporting entity, make, model, model year, driver or operator type, reported automation system type, month of the crash, months submitted, state, roadway type, crash partner and highest injury severity (as reported and harmonised). It leaves out the partial VIN, city, street address and coordinates, the narrative and every other field of the source files' 116 current-schema or 137 archived-schema fields. NHTSA has already redacted personal and confidential business information in its files.

Highest injury severity alleged, harmonised (`injury_severity`): `fatality`, `serious`, `moderate`, `minor`, `no_injury` (NHTSA's "No Injuries Reported", "No Injured Reported" and "Property Damage. No Injured Reported") and `unknown`. The third-amendment categories distinguish hospitalisation or emergency treatment, and their definitions also changed. The original labels are retained in `injury_severity_reported`. Collapsing them into common labels does not make severity directly comparable across reporting regimes. Severity is what the company reported, confirmed or alleged, not a police or medical finding. Most Level 2 reports (4,946 of 5,715) give it as unknown; in NHTSA's files most such reports say the company learned of the crash from vehicle telematics, which may not establish whether anyone was injured.

18 reports are of crashes before June 2021 and 25 have no usable crash date; they are in the report file but not in the counts by month or year.

## Caveats

NHTSA's own notes on the data (from its data dictionary): "Reporting requirements are different for Automated Driving Systems (ADS) and Level 2 Advanced Driver Assistance System (ADAS). Access to crash data may affect crash reporting. Incident report data may be incomplete or unverified. [...] The same crash may have multiple reports. Summary incident report data are not normalized."

- **Not normalised.** There are no miles, trips or fleet sizes here, and NHTSA does not publish them with the data. A company with more vehicles driving more miles will file more reports. Counts by company, make or system are not safety rankings.
- **One crash, several reports.** Each company that knows of a crash may have to report it (for example a vehicle maker and a fleet operator), and companies update reports. Distinct-crash figures are estimates based on NHTSA's Same Incident ID, using each report's latest available version. Each of the 42 reports without an incident ID counts separately. This gives 9,215 groups across the report file. Monthly `incidents` are deduplicated within each month/system cell and must not be summed across cells: the same incident ID can appear in different systems or months. Missing or inaccurate source identifiers can leave duplicates unresolved.
- **Not all crashes.** Only crashes the order requires to be reported, by the companies named in it, and only those the companies learn about, are here: a company that gets crash alerts from its cars will report more than one that relies on complaints. The order asks ADS companies for a wider range of crashes than Level 2 companies, including minor ones in monthly reports: the earliest available version is Monthly for 2,230 of the 3,847 ADS reports and 19 of the 5,715 Level 2 reports (five reports lack version 1 in the source snapshot, so this is not always the initial filing type), which are almost all 1-Day or 5-Day reports of more serious crashes.
- **The rules changed.** The original order was issued on 29 June 2021. The first amendment, effective 12 August 2021, changed the submission process without substantively changing reporting criteria or required incident information. The second amendment was issued on 5 April 2023 and took effect on 15 May 2023. The third was issued on 24 April 2025 and took effect on 16 June 2025. Changes in reporting criteria, deadlines and definitions limit comparisons across regimes:

| Order version | Applies to | Changes visible in the data | Reference |
|---|---|---|---|
| Original | order issued 29 June 2021 (first reports submitted July 2021) | report types 1-Day, 10-Day Update, Monthly | NHTSA's order, dated 29 June 2021 (file `Standing_General_Order_2021_01-digital-06292021.pdf` on nhtsa.gov) |
| First amended | effective 12 August 2021 | none in reporting criteria (submission process only) | NHTSA's file `2021-08/First_Amended_SGO_2021_01_Final.pdf` on nhtsa.gov |
| Second amended | issued 5 April 2023, in effect 15 May 2023 | new 5-Day report type; "No Incident" monthly filings renamed; hardware and software version fields added | 2021-2025 data element definitions, change log entries for 15 June and 17 July 2023 (`archive/2021-2025/`) |
| Third amended | reports filed from 16 June 2025 | report types now 5-Day, Monthly and Update; 1-Day and 10-Day Update end; injury severity split by hospitalisation; new engagement status field; tow-away alone removed as a Level 2 reporting trigger; conditions introduced for lower-damage ADS monthly reports; generally one responsible entity may report a crash unless entities have materially different information; city and state added from the November 2025 release | Data dictionary of 15 December 2026, change log entry for 15 August 2025 (`archive/current/`) |

  NHTSA keeps reports filed before 16 June 2025 in separate archive files; `order_regime` says which set a report's earliest available version was filed in. Crashes in June 2025 are reported under both (26 reports under the old rules, 149 under the new).
- **Late and revised reports.** Reports keep arriving for earlier months, and NHTSA has fixed past releases (its change log records reports left out of the 15 May 2026 release and restored on 15 June 2026). The latest months are the least complete.
- **Reporting entity names** are as NHTSA gives them; NHTSA merged variant spellings for a few companies in March 2023.

## Source and licence

US National Highway Traffic Safety Administration (NHTSA), Standing General Order 2021-01 incident report CSV files, retrieved 2026-12-20 from static.nhtsa.gov:

- Reports filed from 16 June 2025 (Third Amended order), updated monthly: https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv, `..._ADAS.csv` and `..._OTHER.csv`, with the data dictionary https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Data_Element_Definitions.pdf
- Reports filed 29 June 2021 to 15 June 2025: the same file names under https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/
- NHTSA's page for the order, its amendments and notes on the data: https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting

Licence: public domain (US-PD). The reports are published by NHTSA, part of the US Department of Transportation, on its public website, and works of the US federal government are not protected by copyright (17 U.S.C. 105). The facts in them are not copyrightable either. Please cite: Source: NHTSA, Standing General Order 2021-01 crash reports.

Updated monthly: NHTSA publishes a new release around the 15th of each month, and a GitHub Actions job fetches the files on the 20th and 27th and commits only when the data change. `scripts/fetch.mjs` downloads the files into `archive/` (the 2021-2025 archive set only once; it is frozen) and `scripts/build.mjs` builds the CSVs, checking that each report appears once and that every count sums back to the report file.
