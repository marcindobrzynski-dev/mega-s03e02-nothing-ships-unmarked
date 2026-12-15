---
key: TRI-06
title: "booking errors in a blocking modal"
status: closed
reason: contradicts-spec
labels: [from:product]
sources: [IN-3281]
---

IN-3281 asks for a big red box over the page that has to be clicked away when a booking fails. DES-4 forbids exactly that: errors show inline or as a banner at the top of the page, never as a modal, because a modal blocks the booking flow and screen readers lose their place. Closed as contradicting DES-4. If booking failures are easy to miss today, a top-of-page banner is the route DES-4 allows — that would be a new issue.
