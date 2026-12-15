---
key: TRI-15
title: "day view: print button"
status: open
labels: [agent-ready, from:client]
sources: [IN-3744]
---

## Intent
Day view gets a print button that prints the day's bookings.

## Acceptance
- Given day view for a date, when a team member clicks Print, then the printout lists that day's bookings with their times and who booked.
- Given a team member in Berlin, when they print, then the times are in their zone (PRD-2), not in UTC.
- Given the button is added, when day view is used without printing, then it is not changed otherwise.

## Boundaries
- Times in the viewer's zone (PRD-2).
- Print styles use the tokens (DES-1, DES-2, DES-3).
- Must not add an export or change exports (PRD-3).

Allowed by AUT-1 (a small feature inside the specs, adding to what is there).
