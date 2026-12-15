# Glossary

**Request** — one thing someone asked of sched-prod, with an `IN-…` id. Raw input; not yet an issue.

**Backlog issue** — an issue already in the tracker before triage, with a `SCHED-…` key.

**Source** — who asks: support, client, product, analytics or finance. Shown as the `from:<source>` label.
Not the same as Channel.

**Channel** — the way a Request arrived: desk (support tickets), chat (team chat) or mail (client email).
Kept as information only; issues are not grouped by it.

**Mark** — the label every open issue carries: `agent-ready` (an agent ships it alone) or `needs-human`
(a person decides first).

**Triage** — turning Requests and Backlog issues into a tracker where every Request sits in some issue's
`sources` and every open issue carries a Mark.
