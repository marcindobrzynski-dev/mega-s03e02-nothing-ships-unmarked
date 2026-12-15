---
key: SCHED-4468
title: "spacing: move hard-coded margins to the spacing scale"
status: open
labels: [agent-ready, from:product]
---

## Intent
Every margin and padding in components comes from the 4 px spacing scale in the tokens (DES-3). Nothing visible changes.

## Acceptance
- Given the component code, when it is searched for hard-coded margin and paddings, then none is found outside the tokens file.
- Given any page, when it is rendered before and after the change, then it looks the same (no visible change).
- Given a margin and padding that has no exact match in the 4 px spacing scale, when it is moved, then the agent does not invent a new token value — it stops and reports it.

## Boundaries
- Must not add new values to the tokens file.
- Must not change how any page looks.

Allowed by AUT-1 (bringing code in line with a rule in specs/ when nothing visible changes).
