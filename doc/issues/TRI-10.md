---
key: TRI-10
title: "confirmation email: the client logo is stretched"
status: open
labels: [agent-ready, from:support]
sources: [IN-6669]
---

## Intent
The client's logo in the booking confirmation email keeps its own proportions.

## Acceptance
- Given a client logo that is wider than it is tall, when the confirmation email is shown, then the logo keeps its proportions.
- Given a square logo, when the confirmation email is shown, then it keeps its proportions too.
- Given the fix, when the logo is shown, then the uploaded logo file is not changed or re-saved.

## Boundaries
- Confirmation email template only; the Add to calendar link is TRI-11.
- Must not change other email text.

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
