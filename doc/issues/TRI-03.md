---
key: TRI-03
title: "reminder emails: sender address bookings@ vs no-reply@"
status: open
labels: [needs-human, from:product, from:client]
sources: [IN-6181, IN-2447]
---

## Question
Product wants reminders sent from no-reply@ because replies pile up in bookings@ (IN-6181). A client has told all its patients to allow mail from bookings@ so reminders do not land in spam, and asks us not to change that address (IN-2447). What do we do about the replies?

## Options
1. Send reminders from no-reply@ (IN-6181 as asked); breaks what the client of IN-2447 relies on.
2. Keep bookings@ as the sender and set Reply-To to the account's own contact address, so replies reach the studio or clinic and stop piling up in bookings@.
3. Change nothing in the emails; filter or auto-answer the bookings@ inbox.

## Recommendation
Option 2.

## Why
AUT-2: a change to something a client has told us they rely on needs a human — IN-2447 relies on the bookings@ sender, so option 1 cannot ship without a person deciding it. Option 2 keeps the sender (IN-2447) and still ends the pile-up (IN-6181).
