---
key: TRI-01
title: "CSV export: date format for EU accounts (dd/mm vs mm/dd)"
status: open
labels: [needs-human, from:support, from:client]
sources: [IN-4913, IN-7553]
---

## Question
Do we want the CSV export to show dates in different formats for different accounts at all — and if so, split by what: EU vs non-EU, each account's locale, or each account's own choice? Support asks for dd/mm for "EU accounts" (IN-4913); a studio in Auckland (not EU) relies on today's mm/dd for its payroll import (IN-7553).

## Options
1. One format for every account: keep mm/dd; close the IN-4913 part as not planned.
2. Split by region: dd/mm for EU accounts, mm/dd elsewhere. Someone must first define "EU account" — the product has no region, only a locale and a time zone per account — and decide the non-EU day-first countries (UK, New Zealand, Australia).
3. Follow each account's locale: day-first locales get dd/mm. This also flips en-NZ accounts, possibly the Auckland studio of IN-7553 (its locale is not known).
4. Each account chooses in a setting; the default stays mm/dd, so nothing changes for anyone who does not opt in.
5. Keep the date columns as they are and add an unambiguous ISO 8601 date column at the end of the row.

## Recommendation
Option 4.

## Why
IN-7553: a client relies on mm/dd, and changing what a client relies on needs a human (AUT-2). The product knows only locale and time zone per account (specs/product.md), so a split by "EU" (option 2) is not defined anywhere, and a locale split (option 3) may break IN-7553. PRD-4: a rule like a date format lives in one place, such as a setting. PRD-3: an export never loses a column it had.
