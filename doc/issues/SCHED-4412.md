---
key: SCHED-4412
title: "colours: move hard-coded colours to design tokens"
status: open
labels: [agent-ready, from:product]
---

## Intent
Every colour in components comes from the palette in the tokens (DES-2). Nothing visible changes.

## Acceptance
- Given the component code, when it is searched for hard-coded colours, then none is found outside the tokens file.
- Given any page, when it is rendered before and after the change, then it looks the same (no visible change).
- Given a colour that has no exact match in the palette, when it is moved, then the agent does not invent a new token value — it stops and reports it.

## Boundaries
- Must not add new values to the tokens file.
- Must not change how any page looks.

Allowed by AUT-1 (bringing code in line with a rule in specs/ when nothing visible changes).
