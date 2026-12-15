---
key: TRI-11
title: "confirmation email: 'Add to calendar' opens a blank page"
status: open
labels: [agent-ready, from:support]
sources: [IN-6669]
---

## Intent
The Add to calendar link in the booking confirmation email adds the booking to the person's calendar instead of opening a blank page.

## Acceptance
- Given a confirmation email, when the person clicks Add to calendar, then they get the booking with its start and end time and its zone (ADR-0001).
- Given the same booking, when the link is used twice, then the event carries the same stable id both times (ADR-0002).
- Given the link is fixed, when it is used, then sched-prod does not read anything back from the person's calendar (ADR-0002).

## Boundaries
- Confirmation email link only; the logo is TRI-10.
- Must not add any read from external calendars (ADR-0002).

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
