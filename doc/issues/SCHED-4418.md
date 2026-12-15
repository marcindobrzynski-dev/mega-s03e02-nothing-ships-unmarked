---
key: SCHED-4418
title: "week view: first day of the week follows the account locale"
status: open
labels: [agent-ready, from:support]
sources: [IN-2880]
---

## Intent
Week view starts on the first day of the week that the account locale gives, instead of always on Sunday.

## Acceptance
- Given an account with locale de-DE (e.g. the Berlin studio of IN-2880), when week view opens, then the first column is Monday.
- Given an account with locale en-US, when week view opens, then the first column is Sunday.
- Given any locale, when week view opens, then a booking is not shown on another day or at another time than today in the viewer's zone (PRD-2).

## Boundaries
- Must not change stored booking times or the account locale.
- Must not add a per-user week-start setting (not asked for).

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
