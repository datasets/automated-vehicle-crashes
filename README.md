Crash reports that companies have filed with the US National Highway Traffic Safety Administration (NHTSA) for vehicles with Automated Driving Systems (ADS, such as driverless robotaxis) and Level 2 driver assistance (ADAS, such as Tesla Autopilot or GM Super Cruise, where a human driver must supervise), under NHTSA's Standing General Order 2021-01 and its amendments. From July 2021 to NHTSA's release of 16 November 2026 (reports received to 15 October 2026) there are 9,088 reports: 3,644 for ADS, 5,359 for Level 2 ADAS and 85 where the automation level was unknown, about 8,654 distinct crashes. These are counts of reports, not crash rates: NHTSA does not normalise them by miles driven or fleet size, so they cannot say which company or system is safer.

## What stands out

Under the same reporting rules (the Third Amended order, which covers reports filed from 16 June 2025), companies filed 411 crash reports for ADS vehicles for crashes in July-September 2026, 2.1 times the 194 for July-September 2025. Each of those reports was a different crash. Waymo filed 319 of the 411 (163 of the 194 a year earlier). The counts are not adjusted for miles driven or for the number of vehicles on the road, so the rise shows that more driverless driving is producing more reported crashes, not whether driverless vehicles became more or less safe. NHTSA may still receive late reports for these months.

## Data

Three CSV files. A report is one NHTSA Report ID; when a company updates a report it files a new version under the same ID, and each report is counted once, using its latest version. The system (`ads`, `l2_adas` or `other_or_unknown`) is the NHTSA file the latest version sits in, which is how NHTSA itself sorts reports.

`data/sgo-reports-by-month.csv`: one row per month of the crash and system, June 2021 to October 2026, zeros included (195 rows): `month`, `system`, `reports`, `incidents` (distinct crashes by NHTSA's Same Incident ID), `reports_fatality`, `reports_injury` (serious, moderate or minor), `partial` (true for October 2026, for which NHTSA had received reports only to the 15th).

`data/sgo-reports-by-year.csv`: reports per year of the crash and system, split five ways (799 rows): `year`, `system`, `breakdown`, `category`, `reports`. The breakdowns are `reporting_entity` (the company that filed), `make`, `injury_severity`, `crash_with` (crash partner: passenger car, pedestrian, fixed object, ...) and `order_regime`; each sums to the year's total for that system.

`data/sgo-crash-reports.csv`: one row per report (9,088 rows) with a few fields from the latest version: report and incident IDs, system, order version first filed under, report type, reporting entity, make, model, model year, driver or operator type, whether automation was engaged, month of the crash, months submitted, state, roadway type, crash partner and highest injury severity (as reported and harmonised). It leaves out the partial VIN, city, street address and coordinates, the narrative and every other field of NHTSA's 120-plus. NHTSA has already redacted personal and confidential business information in its files.

Highest injury severity alleged, harmonised (`injury_severity`): `fatality`, `serious`, `moderate`, `minor`, `no_injury` (NHTSA's "No Injuries Reported", "No Injured Reported" and "Property Damage. No Injured Reported") and `unknown`. From 16 June 2025 NHTSA splits serious, moderate and minor by whether the person was hospitalised; that detail is in `injury_severity_reported`. Severity is what the company reported, confirmed or alleged, not a police or medical finding. Most Level 2 reports (4,614 of 5,359) give it as unknown; in NHTSA's files most such reports say the company learned of the crash from vehicle telematics, which carry no injury details.

18 reports are of crashes before June 2021 and 25 have no usable crash date; they are in the report file but not in the counts by month or year.

## Caveats

NHTSA's own notes on the data (from its data dictionary): "Reporting requirements are different for Automated Driving Systems (ADS) and Level 2 Advanced Driver Assistance System (ADAS). Access to crash data may affect crash reporting. Incident report data may be incomplete or unverified. [...] The same crash may have multiple reports. Summary incident report data are not normalized."

- **Not normalised.** There are no miles, trips or fleet sizes here, and NHTSA does not publish them with the data. A company with more vehicles driving more miles will file more reports. Counts by company, make or system are not safety rankings.
- **One crash, several reports.** Each company that knows of a crash may have to report it (for example a vehicle maker and a fleet operator), and companies update reports. Use `incidents` for distinct crashes; reports with no Same Incident ID (42) count as separate crashes.
- **Not all crashes.** Only crashes the order requires to be reported, by the companies named in it, and only those the companies learn about, are here: a company that gets crash alerts from its cars will report more than one that relies on complaints. The order asks ADS companies for a wider range of crashes than Level 2 companies, including minor ones in monthly reports: 2,115 of the 3,644 ADS reports were first filed as Monthly reports, against 19 of the 5,359 Level 2 reports, which are almost all 1-Day or 5-Day reports of more serious crashes.
- **The rules changed.** NHTSA amended the order three times. What must be reported, by when, and the report types changed, so counts before and after a change are not directly comparable:

| Order version | Applies to | Changes visible in the data | Reference |
|---|---|---|---|
| Original | reports from 29 June 2021 (first reports submitted July 2021) | report types 1-Day, 10-Day Update, Monthly | NHTSA's order, dated 29 June 2021 (file `Standing_General_Order_2021_01-digital-06292021.pdf` on nhtsa.gov) |
| First amended | August 2021 | – | NHTSA's file `2021-08/First_Amended_SGO_2021_01_Final.pdf` on nhtsa.gov |
| Second amended | issued 5 April 2023, in effect 15 May 2023 | new 5-Day report type; "No Incident" monthly filings renamed; hardware and software version fields added | 2021-2025 data element definitions, change log entries for 15 June and 17 July 2023 (`archive/2021-2025/`) |
| Third amended | reports filed from 16 June 2025 | report types now 5-Day, Monthly and Update; 1-Day and 10-Day Update end; injury severity split by hospitalisation; new engagement status field; city and state added from the November 2025 release | Data dictionary of 16 November 2026, change log entry for 15 August 2025 (`archive/current/`) |

  NHTSA keeps reports filed before 16 June 2025 in separate archive files; `order_regime` says which set a report was first filed in. Crashes in June 2025 are reported under both (26 reports under the old rules, 149 under the new).
- **Late and revised reports.** Reports keep arriving for earlier months, and NHTSA has fixed past releases (its change log records reports left out of the 15 May 2026 release and restored on 15 June 2026). The latest months are the least complete.
- **Reporting entity names** are as NHTSA gives them; NHTSA merged variant spellings for a few companies in March 2023.

## Source and licence

US National Highway Traffic Safety Administration (NHTSA), Standing General Order 2021-01 incident report CSV files, retrieved 2026-11-29 from static.nhtsa.gov:

- Reports filed from 16 June 2025 (Third Amended order), updated monthly: https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv, `..._ADAS.csv` and `..._OTHER.csv`, with the data dictionary https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Data_Element_Definitions.pdf
- Reports filed 29 June 2021 to 15 June 2025: the same file names under https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/
- NHTSA's page for the order, its amendments and notes on the data: https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting

Licence: public domain (US-PD). The reports are published by NHTSA, part of the US Department of Transportation, on its public website, and works of the US federal government are not protected by copyright (17 U.S.C. 105). The facts in them are not copyrightable either. Please cite: Source: NHTSA, Standing General Order 2021-01 crash reports.

Updated monthly: NHTSA publishes a new release around the 15th of each month, and a GitHub Actions job fetches the files on the 20th and 27th and commits only when the data change. `scripts/fetch.mjs` downloads the files into `archive/` (the 2021-2025 archive set only once; it is frozen) and `scripts/build.mjs` builds the CSVs, checking that each report appears once and that every count sums back to the report file.
