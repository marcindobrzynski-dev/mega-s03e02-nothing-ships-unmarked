---
key: SCHED-4486
title: "audit log: keep 90 days"
status: open
labels: [needs-human, from:finance]
---

## Question
Should sched-prod delete audit log entries older than 90 days, and does that include the entries already stored?

## Options
1. Delete everything older than 90 days, including entries stored today, on a daily job.
2. Apply the 90-day limit only to entries written from now on; keep what is already stored.
3. Do not delete; keep the audit log as it is.

## Recommendation
Option 2 — and only after finance confirms 90 days meets their legal retention duty for audit records.

## Why
Deleting data that is already stored needs a human (AUT-2). The audit log may be evidence for invoices, which also falls under AUT-2.
