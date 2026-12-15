---
key: SCHED-4431
title: "booking page: show remaining seats"
status: open
labels: [agent-ready, from:client]
---

## Intent
The booking page shows how many seats are left in a group slot.

## Acceptance
- Given a group slot with 10 seats and 7 bookings, when the booking page shows it, then it says 3 seats are left.
- Given someone books a seat, when the page is shown again, then the number is one lower.
- Given a slot that is not a group slot (one seat), when the booking page shows it, then no seat count is shown.

## Boundaries
- Must not change how seats are counted or booked.
- Text sizes, colours and spacing come from the tokens (DES-1, DES-2, DES-3).

Allowed by AUT-1 (a field that adds to what is there and takes nothing away).
