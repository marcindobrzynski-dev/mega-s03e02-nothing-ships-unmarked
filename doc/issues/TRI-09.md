---
key: TRI-09
title: "booking page: the slot list shows end times too"
status: open
labels: [agent-ready, from:support, from:client]
sources: [IN-6881, IN-3339]
---

## Intent
The slot list on the booking page shows when each slot ends, next to when it starts.

## Acceptance
- Given a slot 10:00–11:00 in the viewer's zone, when the booking page lists it, then it shows 10:00–11:00.
- Given a group slot, when it is listed, then it shows its end time the same way.
- Given the end time is added, when the page is shown, then the start time and the booking flow are not changed.

## Boundaries
- Times in the viewer's zone (PRD-2).
- Text sizes, colours and spacing from the tokens (DES-1, DES-2, DES-3).

Allowed by AUT-1 (a field that adds to what is there and takes nothing away).
