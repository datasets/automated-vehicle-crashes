# Provenance

Retrieved 2026-11-29 by `scripts/fetch.mjs` from static.nhtsa.gov, with `User-Agent: datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`; no key, no personal details. Publisher: US National Highway Traffic Safety Administration (NHTSA), Office of Defects Investigation, US Department of Transportation. `sources.json` records each file's URL, retrieval date, size and sha256.

## Files

| File | URL | Bytes | sha256 |
|---|---|---|---|
| `current/SGO-2021-01_Incident_Reports_ADS.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADS.csv | 3,132,623 | `326809a7d3753dfd573c3a1ae4084eb3b18587970d083d589fa6fb0b5e9181f7` |
| `current/SGO-2021-01_Incident_Reports_ADAS.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_ADAS.csv | 2,760,225 | `427fa7a0a4f62d8b8f6859589e0eb8172b8cac69086566f70b83a9d40cc817bb` |
| `current/SGO-2021-01_Incident_Reports_OTHER.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Incident_Reports_OTHER.csv | 35,399 | `d8331c51540c77d92c5b8d3df0f9e3b814531a9efefb26753f67d5dc0f7b697a` |
| `current/SGO-2021-01_Data_Element_Definitions.pdf` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/SGO-2021-01_Data_Element_Definitions.pdf | 531,541 | `8c01355d4851f4f1e5e3d729a8112991a4aa2a0e0b20416f08313174b2facfa3` |
| `2021-2025/SGO-2021-01_Incident_Reports_ADS.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADS.csv | 3,943,732 | `cb2b38a21e2ce5c2337dfa0cffe8d6fce5e422cf93fe4c78942eec5cf72f41ba` |
| `2021-2025/SGO-2021-01_Incident_Reports_ADAS.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_ADAS.csv | 4,092,534 | `99579d4c9add8f2fd0adfcff9199210fee8aaf9cbaf64347fd7adbb4446b6f5e` |
| `2021-2025/SGO-2021-01_Incident_Reports_OTHER.csv` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Incident_Reports_OTHER.csv | 1,155,114 | `2464171f22671aa52047ed2e32a3442801ac85d4409f692acea3bf8c6c250899` |
| `2021-2025/SGO-2021-01_Data_Element_Definitions.pdf` | https://static.nhtsa.gov/odi/ffdd/sgo-2021-01/Archive-2021-2025/SGO-2021-01_Data_Element_Definitions.pdf | 418,733 | `df7569df7b7259a9bd59e3335d6929c15e46619cf80aaee2a33a253e727dedbc` |

The files are stored as downloaded. The current set (reports filed from 16 June 2025) is replaced each month by the refresh job; the 2021-2025 set is NHTSA's frozen archive.

- **Current set:** 1,792 ADS, 2,866 ADAS and 34 OTHER rows (report versions), 116 columns. The data dictionary (dated 16 November 2026) has the change log entry "11/16/2026 Data release of reports received through October 15, 2026" and "8/15/2025 Initial release of third amendment reports received from June 16th through July 15, 2025. This release also includes the first publication of the third amended datasets and updates from previously released reports. Former data publications are saved in the archive section along with prior versions of the SGO."
- **2021-2025 set:** 2,295 ADS, 4,027 ADAS and 3,598 OTHER rows, 137 columns. Its change log runs from "June 15, 2022: Initial release of reports received through May 15, 2022" to "July 24, 2025: Updated CSV data files after an internal review identified missing report information in the published dataset pertaining to the second amendment data collection up to June 13, 2025." 3,519 of the OTHER rows are monthly "No New or Updated Incident Reports" filings, not crash reports; the build drops them (3 in the ADS file too). One version in the ADAS file holds bytes that are not valid UTF-8, in the City and Narrative fields, neither of which is used.
- 39 reports filed before 16 June 2025 have later versions in the current set (37 still ADAS, 2 moved to OTHER). The build keeps each report's latest version.
- NHTSA's dictionaries say how reports are split: the 2021-2025 change log for 15 November 2023, "The latest version of the report determines which of the three CSV files it goes into."

## Personal data

NHTSA's data dictionary: "Indicated Confidential Business Information (CBI) and Personally Identifiable Information (PII) are redacted. Redactions within the data are noted as '[REDACTED, MAY CONTAIN CONFIDENTIAL BUSINESS INFORMATION],' '[MAY CONTAIN PERSONALLY IDENTIFIABLE INFORMATION],' or '[XXX]'". The VIN field "includes only the first 11 characters of the VIN [...] based on NHTSA's conclusion that the last 6 characters of a VIN is information that may lead to the identification of individuals involved in a crash." In the 2021-2025 files the investigating officer name, phone and email fields are blank or read "[MAY CONTAIN PERSONALLY IDENTIFIABLE INFORMATION]". The raw files here are NHTSA's public files unchanged. The published CSVs keep only report-level fields at state level: no VIN, serial number, address, city, coordinates, ZIP code, narrative or contact fields.

## The order and its amendments

NHTSA's page for the order (https://www.nhtsa.gov/laws-regulations/standing-general-order-crash-reporting) and the order PDFs on www.nhtsa.gov returned HTTP 403 to scripted requests on 2026-11-29, so they are not archived here and the order text is not quoted. The dates in the README come from the archived data dictionaries (second amendment issued 5 April 2023 and in effect 15 May 2023; third amendment reports from 16 June 2025) and, for the original order and the first amendment, from the dates in NHTSA's file names for them (`2021-06/Standing_General_Order_2021_01-digital-06292021.pdf`, `2021-08/First_Amended_SGO_2021_01_Final.pdf`).

## Licence

The data dictionaries state no licence or terms of use. The files are published by NHTSA, an agency of the US federal government, on its public website, and works of the US federal government are not protected by copyright in the US (17 U.S.C. 105); the crash reports are also facts. Labelled US-PD. NHTSA's site policies page could not be archived for the same 403 reason.
