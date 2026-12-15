---
key: TRI-07
title: "CSV export: a comma in a client name shifts the columns"
status: open
labels: [agent-ready, from:analytics]
sources: [IN-6884]
---

## Intent
The CSV export quotes fields that contain a comma, a quote or a line break, so the columns stay in place.

## Acceptance
- Given a client named "Smith, Jo", when the export runs, then the name is one quoted field and every later column stays in its place.
- Given a name with a double quote in it, when the export runs, then the quote is doubled inside a quoted field.
- Given rows with no comma, quote or line break, when the export runs, then they are not changed: byte-for-byte the same as today (IN-7553 relies on today's output).

## Boundaries
- Must not change column order, names or the date and time format (PRD-3, IN-7553).

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
