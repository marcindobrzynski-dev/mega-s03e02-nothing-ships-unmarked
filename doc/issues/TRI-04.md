---
key: TRI-04
title: "booking page: rename 'Cancel' to 'Cancel booking'"
status: open
labels: [agent-ready, from:product]
sources: [IN-8329]
---

## Intent
The button on the booking page that cancels a booking reads "Cancel booking" (DES-5).

## Acceptance
- Given the booking page, when a booking can be cancelled, then the button that cancels it reads "Cancel booking".
- Given that button, when it is clicked, then it does exactly what it did before.
- Given a button that only closes a dialog, when the page shows it, then it is not renamed to "Cancel booking".

## Boundaries
- Copy only: must not change what any button does.

Allowed by AUT-1 (a copy change in the product's own interface).
