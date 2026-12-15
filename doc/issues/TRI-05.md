---
key: TRI-05
title: "booking page: rename 'group slot' to 'class'"
status: open
labels: [needs-human, from:product]
sources: [IN-6812]
---

## Question
Should the booking page say "class" instead of "group slot" (IN-6812) for every account?

## Options
1. Say "class" everywhere on the booking page, for every account.
2. Let each account name its group slots (default "group slot"), so a studio can say "class" and a clinic something else.
3. Keep "group slot".

## Recommendation
Option 2.

## Why
specs/product.md: sched-prod serves studios, clinics and agencies; "class" fits a studio but can mislead at a clinic, and the change hits every account's booking page. PRD-4: a wording that differs per client lives in one place, a setting. Copy alone would be AUT-1, but the choice of word for all client types is a product decision.
