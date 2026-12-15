---
key: SCHED-4471
title: "dates parse mm/dd in eu locales"
status: done
labels: [from:support]
sources: [IN-3993]
---

412 reports · merged by tove · closed 04:04 · by —

## Why IN-3993 sits here
- IN-3993 says it was "filed before last week's date fix" — a second, independent source (the support desk) that a date fix shipped.
- It describes this issue's bug exactly: Germany is an EU locale, and 03/04 read as 4 March is a month-first (mm/dd) parse.
- This issue is `done` and "merged by tove".

IN-3993 therefore needs no new work. Not verifiable from the tracker: who closed it ("by —" is empty) and that the fix works — no product code is in this repo. A new report after the fix would be a new issue.
