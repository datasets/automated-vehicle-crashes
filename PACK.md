# Promotion pack: automated-vehicle-crashes

Link: https://datahub.io/core/automated-vehicle-crashes

Rules for every post: these are counts of crash reports, not crash rates. Never say or imply that one company, system or year is safer or less safe. Always say the counts are not adjusted for miles driven or fleet size.

## One-liner

Public NHTSA crash reports for vehicles with Automated Driving Systems and Level 2 driver assistance, compiled into three CSVs and refreshed monthly. Counts are not adjusted for miles driven or fleet size.

## Short post (Bluesky / X)

NHTSA's ADS files hold 411 crash reports for July-September 2026 vs 194 for July-September 2025, 2.1 times as many, under the same reporting rules. Reports, not rates: not adjusted for miles driven or fleet size, so no exposure or safety conclusion. Data, monthly: https://datahub.io/core/automated-vehicle-crashes

## Longer post (dev.to / Discord)

NHTSA's Standing General Order makes companies report crashes involving Automated Driving Systems (robotaxis) and Level 2 driver assistance (Autopilot, Super Cruise and the like). The source files contain available report versions and some "nothing to report" filings. We retain the latest available version of each crash Report ID: 9,088 reports in NHTSA's 16 November 2026 release, covering submissions through 15 October 2026. Crash dates are separate: 18 reports concern crashes before June 2021 and 25 lack a usable crash date. We combined them into three tidy CSVs: one row per Report ID, retaining selected public fields and excluding vehicle identifiers, precise locations, narratives and contact details; counts by month and system, and yearly breakdowns by company, make, injury severity and crash partner.

What stands out: 411 ADS crash reports for July-September 2026 against 194 for July-September 2025, both under the third amended order. Waymo filed 319 of the 411 (163 of 194 a year earlier); these are reporting-volume figures, not company safety rankings, and not adjusted for miles driven or fleet size.

Read before using: counts are not normalised by miles or fleet size, so they don't compare safety between companies; one crash can produce several reports (we give distinct crash counts too); and the reporting rules changed on 15 May 2023 and again on 16 June 2025.

## Chart idea

Plot monthly ADS and Level 2 report counts through September 2026, excluding partial October 2026. Mark the reporting changes effective 15 May 2023 and 16 June 2025. Subtitle: "Reports, not rates; not adjusted for miles driven or fleet size. October 2026 excluded because submissions extend only through 15 October."
