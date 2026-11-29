# Promotion pack: automated-vehicle-crashes

Link: https://datahub.io/core/automated-vehicle-crashes

Rules for every post: these are counts of crash reports, not crash rates. Never say or imply that one company, system or year is safer or less safe. Always say the counts are not adjusted for miles driven or fleet size.

## One-liner

Every crash report US carmakers and robotaxi operators have filed with NHTSA for self-driving and driver-assist vehicles since 2021, as tidy CSVs, updated monthly.

## Short post (Bluesky / X)

Companies filed 411 crash reports to NHTSA for driverless (ADS) vehicles for crashes in July-September 2026, 2.1 times the 194 a year earlier, under the same reporting rules. That tracks more driverless driving, not a safety verdict: NHTSA's counts aren't adjusted for miles or fleet size. Data, monthly: https://datahub.io/core/automated-vehicle-crashes

## Longer post (dev.to / Discord)

NHTSA's Standing General Order makes companies report crashes involving Automated Driving Systems (robotaxis) and Level 2 driver assistance (Autopilot, Super Cruise and the like). The raw files are split across two sets with different columns, list every version of every report, and mix in "nothing to report" filings. We combined them into three tidy CSVs: 9,088 reports from July 2021 to October 2026 (one row each, de-identified), counts by month and system, and yearly breakdowns by company, make, injury severity and crash partner.

What stands out: 411 ADS crash reports for July-September 2026 against 194 for July-September 2025, both under the third amended order. Waymo filed 319 of the 411.

Read before using: counts are not normalised by miles or fleet size, so they don't compare safety between companies; one crash can produce several reports (we give distinct crash counts too); and the reporting rules changed in 2023 and again on 16 June 2025.

## Chart idea

Monthly ADS and Level 2 report counts, June 2021 onwards, with a vertical line at 16 June 2025 (third amendment) and a subtitle "Reports, not rates: not adjusted for miles driven".
