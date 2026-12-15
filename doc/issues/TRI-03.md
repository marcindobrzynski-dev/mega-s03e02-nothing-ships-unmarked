---
key: TRI-03
title: "reminder emails: sender address bookings@ vs no-reply@"
status: open
labels: [needs-human, from:product]
sources: [IN-6181]
---

## Question
Replies to reminder emails pile up in bookings@ (IN-6181). Should reminders be sent from no-reply@ instead?

## Options
1. Send reminders from no-reply@; replies bounce or go nowhere.
2. Keep bookings@ as the sender and set Reply-To to the account's own contact address, so replies reach the studio or clinic.
3. Change nothing in the emails; filter or auto-answer the bookings@ inbox.

## Recommendation
Option 2.

## Why
People who reply to a reminder usually want the business they booked with; no-reply@ drops them silently. Confirmations would still come from bookings@, so option 1 also splits the senders (IN-6181 asks about reminders only).
