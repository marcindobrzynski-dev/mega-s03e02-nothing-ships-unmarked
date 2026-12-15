---
key: TRI-12
title: "week view: hovering a booking shows who booked it"
status: open
labels: [agent-ready, from:support]
sources: [IN-2743]
---

## Intent
Hovering over a booking in week view shows who booked it, next to the time it already shows.

## Acceptance
- Given a booking by Anna Nowak, when a team member hovers over it in week view, then the hover shows its time and "Anna Nowak".
- Given a group slot, when a team member hovers over one booking, then it shows that booking's person only (PRD-1).
- Given the change, when the hover shows, then the time it shows today is not removed or changed.

## Boundaries
- Week view hover only.
- Text sizes, colours and spacing from the tokens (DES-1, DES-2, DES-3).

Allowed by AUT-1 (a field that adds to what is there and takes nothing away).
