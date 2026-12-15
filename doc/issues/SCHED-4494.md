---
key: SCHED-4494
title: "week view: a booking across midnight shows on its first day only"
status: open
labels: [agent-ready, from:support]
---

## Intent
Week view shows a booking that crosses midnight on both days it covers.

## Acceptance
- Given a booking 23:00–01:00 in the viewer's zone, when week view shows both days, then it appears on the first day until midnight and on the second day from midnight.
- Given that booking, when it shows on two days, then it is still one booking (PRD-1): it is not split, counted twice or exported twice.
- Given a booking that crosses midnight in UTC but not in the viewer's zone, when week view opens, then it shows on one day only (PRD-2).

## Boundaries
- Display only: must not change stored times or split bookings in data.

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
