---
key: TRI-08
title: "booking page: larger text setting"
status: open
labels: [agent-ready, from:client]
sources: [IN-5510]
blocked-by: [SCHED-4463]
---

## Intent
The booking page gets a larger-text setting built on the type scale in the tokens (DES-1), for people who need bigger text (IN-5510).

## Acceptance
- Given the larger-text setting is on, when the booking page opens, then every text uses the next larger step of the type scale.
- Given the setting is off, when the booking page opens, then it is not changed from today.
- Given the setting is on, when the code is checked, then no font size outside the type scale is added (DES-1).

## Boundaries
- Blocked by SCHED-4463: until every font size is on the type scale, a text-size setting cannot follow it (SCHED-4463).
- Must not add new font sizes or new tokens.
- Booking page only.

Allowed by AUT-1 (a larger text setting built on the type scale, DES-1).
