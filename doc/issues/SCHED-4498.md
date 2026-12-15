---
key: SCHED-4498
title: "confirmation email: the cancel link opens the login page"
status: open
labels: [agent-ready, from:support, from:client]
sources: [IN-2158]
---

## Intent
The cancel link in the booking confirmation email opens the booking without a login, the way the cancel link in the reminder email already does.

## Acceptance
- Given a confirmation email, when the person who booked clicks its cancel link, then the booking opens with its cancel option and no login page.
- Given a reminder email, when its cancel link is clicked, then it behaves exactly as today.
- Given a cancel link with a changed or foreign token, when it is opened, then it does not show or cancel someone else's booking.

## Boundaries
- Reuse the reminder email's link mechanism; do not invent a new one.
- Must not change login for team members or any other email text.

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
