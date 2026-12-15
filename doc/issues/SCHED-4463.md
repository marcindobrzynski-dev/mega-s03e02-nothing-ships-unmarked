---
key: SCHED-4463
title: "type: move hard-coded font sizes to the type scale"
status: open
labels: [agent-ready, from:product]
---

## Intent
Every font size in components comes from the type scale in the tokens (DES-1). Nothing visible changes.

## Acceptance
- Given the component code, when it is searched for hard-coded font sizes, then none is found outside the tokens file.
- Given any page, when it is rendered before and after the change, then it looks the same (no visible change).
- Given a font size that has no exact match in the type scale, when it is moved, then the agent does not invent a new token value — it stops and reports it.

## Boundaries
- Must not add new values to the tokens file.
- Must not change how any page looks.

Allowed by AUT-1 (bringing code in line with a rule in specs/ when nothing visible changes).
