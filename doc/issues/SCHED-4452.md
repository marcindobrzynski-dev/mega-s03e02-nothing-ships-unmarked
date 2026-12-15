---
key: SCHED-4452
title: "calendar sync: Outlook events arrive twice"
status: open
labels: [agent-ready, from:support]
---

## Intent
Each booking appears once in a connected Outlook calendar: every push carries the booking's stable id, so a re-sync updates the event instead of creating a second one (ADR-0002).

## Acceptance
- Given a booking already pushed to an Outlook calendar, when sync runs again, then the calendar holds one event for it, updated in place.
- Given a booking changed in sched-prod, when sync runs, then the existing event is updated, not duplicated.
- Given an event edited in Outlook, when sync runs, then sched-prod does not read it back and the booking is not changed (ADR-0002).

## Boundaries
- Must not read anything back from external calendars (ADR-0002).
- Must not delete duplicate events already sitting in clients' calendars — that is removing stored data (AUT-2), a separate question.

Allowed by AUT-1 (a bug fix inside the specs: ADR-0002 already says one push per booking with a stable id).
