---
key: SCHED-4446
title: "CSV export: times carry no UTC offset"
status: open
labels: [agent-ready, from:analytics]
---

## Intent
The CSV export gets two UTC offset columns, start_utc_offset and end_utc_offset, so tools that read the start and end times know their zone (ADR-0001). The start and end columns stay exactly as they are.

## Acceptance
- Given a booking 10:00–11:00 Berlin time in summer, when it is exported, then its row has +02:00 in start_utc_offset and in end_utc_offset.
- Given a Berlin booking 01:30 (summer time) to 02:30 (winter time) on the night the clocks go back, when it is exported, then start_utc_offset is +02:00 and end_utc_offset is +01:00.
- Given any export, when it is compared to today's, then the existing columns are not renamed, moved or changed in value (PRD-3; IN-7553 relies on today's layout).

## Boundaries
- Add both columns at the end of the row; do not insert them between existing columns. (The backlog text says "next to them"; moved to the end so imports that read columns by position keep working — IN-7553's payroll import may be one.)
- Two columns, not the one the backlog text asks for: one offset is wrong for the end time when a booking crosses a daylight-saving change, and ADR-0001 says a time without its zone is a bug.
- Must not change the date or time format of existing columns.

Allowed by AUT-1 (new columns that add to what is there and take nothing away).
