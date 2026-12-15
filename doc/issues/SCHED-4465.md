---
key: SCHED-4465
title: "API: rate-limit replies carry no Retry-After header"
status: open
labels: [agent-ready, from:client]
---

## Intent
A 429 rate-limit reply from the API carries a Retry-After header saying when the caller may try again.

## Acceptance
- Given a caller over the rate limit, when the API replies 429, then the reply has a Retry-After header with the seconds until the next request is allowed.
- Given that caller, when it waits that many seconds and retries, then it is not rate-limited again for that reason.
- Given any reply that is not 429, when it is sent, then it carries no Retry-After header and is otherwise unchanged.

## Boundaries
- Must not change the rate limits, status codes or reply bodies.

Allowed by AUT-1 (a field that adds to what is there and takes nothing away).
