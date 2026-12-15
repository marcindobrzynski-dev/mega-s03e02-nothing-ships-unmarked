---
key: TRI-13
title: "bookings list: search by booking reference"
status: open
labels: [agent-ready, from:support]
sources: [IN-3104]
---

## Intent
The bookings list search finds a booking by its booking reference as well as by name.

## Acceptance
- Given a booking with reference ABC123, when staff search for ABC123, then that booking is found.
- Given a name search, when staff search for a name, then it finds the same bookings as today (SCHED-4442 accents included).
- Given a reference that does not exist, when staff search for it, then no other booking is shown as a match.

## Boundaries
- Must not change how names are matched.
- Must not change booking references.

Allowed by AUT-1 (a filter that adds to what is there and takes nothing away).
