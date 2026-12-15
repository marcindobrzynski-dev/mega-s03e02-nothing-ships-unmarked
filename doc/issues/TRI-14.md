---
key: TRI-14
title: "booking page: the date picker works with the keyboard alone"
status: open
labels: [agent-ready, from:support]
sources: [IN-5355]
---

## Intent
The date picker on the booking page can be used with the keyboard alone.

## Acceptance
- Given the date picker has focus, when the person uses the arrow keys, then the selected day moves.
- Given a day is selected, when the person presses Enter, then that date is chosen, as a click would.
- Given the change, when the picker is used with a mouse or touch, then it does not behave differently from today.

## Boundaries
- Booking page date picker only.
- Errors stay inline (DES-4).

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
