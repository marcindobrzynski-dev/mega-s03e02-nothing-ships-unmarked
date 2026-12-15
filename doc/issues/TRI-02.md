---
key: TRI-02
title: "week view on phones: the Today button is missing"
status: open
labels: [agent-ready, from:support]
sources: [IN-3998]
---

## Intent
Week view on phones shows the Today button, as it does on larger screens.

## Acceptance
- Given week view on a phone-width screen, when it opens, then a Today button is visible.
- Given the person is in another week, when they tap Today, then the current week shows.
- Given week view on a desktop, when it opens, then its layout is not changed.

## Boundaries
- Spacing and text sizes from the tokens (DES-1, DES-3).
- Must not change week view on larger screens.

Allowed by AUT-1 (a bug fix inside the specs, with a test that shows the change).
