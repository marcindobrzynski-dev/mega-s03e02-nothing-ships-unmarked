---
name: triage
description: Triage sched-prod's backlog and incoming requests into the issue tracker so every request sits in some issue's sources and every open issue is marked agent-ready or needs-human. Use when new requests arrive on the channels (desk, chat, mail), when the backlog changes, or when asked to triage, mark or clean up the tracker.
---

# Triage

Requests in → a marked tracker out. The tracker is `doc/issues/*.md` in the format of `README.md`
("The issue format"); GitHub Issues are published from those files. Words as in `GLOSSARY.md`.

The rules you judge by, cite them by id:
`specs/autonomy.md` (AUT-1 agent alone · AUT-2 needs a human · AUT-3 how a question reads),
`specs/product.md` (PRD-1..4), `specs/design.md` (DES-1..5), `specs/decisions/` (ADR-0001, ADR-0002).

## 1. Collect, read-only

- Pull the backlog and every channel with GET only (`README.md`, "The API"); page each channel with `since=`
  until no new items. Save to `intake/raw/*.json`, then `node intake/build-inventory.mjs`.
- **Requests keep arriving.** Keep each channel's last cursor (git-ignored, e.g. `.challenge/raw/`) and page
  on from it every time. A pull from scratch does not show what arrived later; only the old cursor does.
  Poll again right before you publish or hand the tracker in.
- Diff against the previous pull. Only new or changed entries need triage; settled issues stay as they are.
- Do **not** run `collectors/all.mjs --sink gh`: it files one raw, unmarked issue per request, with no dedup.

## 2. Decide each entry

Work through every request (`IN-…`) and every backlog issue (`SCHED-…`). Ask in order:

1. **Already shipped?** A request that asks for what a `done` issue delivered → add it to that issue's
   `sources` and say why in the body (quote the words that prove it, e.g. "older mail", "filed before last
   week's fix"). List what cannot be verified. Never create a second issue for the same thing.
2. **Same question as another request?** Requests that pull in opposite directions (one asks for a change,
   another says "do not change this under us") go into **one** issue's `sources`. A later request that
   repeats an issue (same bug, same wish) joins that issue's `sources`. A request that withdraws an
   earlier one closes that issue as `obsolete`, citing the withdrawing request. One ticket that holds
   two separate changes ("merged … 2 reports") is split into two issues, both citing it.
3. **Against a spec?** It asks for what a rule forbids (e.g. an error modal vs DES-4) → `closed`,
   `reason: contradicts-spec`, body names the rule and the route the rule does allow. A plea to prioritise
   does not override a spec.
4. **Needs a human?** Mark `needs-human` when AUT-2 applies — a client said they rely on it, pricing /
   invoices / client terms, deleting or rewriting stored data — **or** when the rules do not decide it:
   no spec covers the behaviour, the wording must suit every client type (studios, clinics, agencies),
   or the requester's literal ask conflicts with another request. The `## Why` of a needs-human issue
   always names the rule that sends it to a person (an AUT / PRD / DES / ADR id), not only request ids. "EU accounts" and similar groups do not
   exist in the product (an Account has a locale and a time zone only); a split by such a group is a question.
5. **Otherwise `agent-ready`** when an AUT-1 line covers it: copy change, bug fix inside the specs with a
   test, bringing code in line with a spec rule with nothing visible changing, an additive column / field /
   filter / header.

Where the requester's words and a spec disagree in a corner case, follow the spec and say so in the
Boundaries (e.g. two UTC offset columns instead of one, ADR-0001). New export columns go **at the end of
the row**: imports may read columns by position (PRD-3, IN-7553).

Add `blocked-by` only when one issue cannot work until another ships (e.g. a larger text setting needs
SCHED-4463 first, a new colour scheme SCHED-4412, a denser layout SCHED-4468). Touching the same file is not a dependency.

**The lead decides.** Present the decisions in themed rounds (numbered questions, a recommended answer each).
Decide alone only what the data settles (quote the rule or request); ask about everything else.

## 3. Write the issues

One file per issue: `doc/issues/<key>.md`. Backlog issues keep their `SCHED-…` key and title; new ones take
the next free `TRI-NN` key. Labels: the mark (open only) plus every `from:<source>` of its sources.

- `agent-ready` body: `## Intent`, `## Acceptance` (Given / When / Then, at least one "… not …" case,
  no "either/or" a reader cannot check), `## Boundaries`, and the line `Allowed by AUT-1 (…)`.
- `needs-human` body (AUT-3): `## Question`, `## Options` (two or more), `## Recommendation`, `## Why`
  citing the rule / request ids it rests on.
- `closed`: `reason:` and a body that cites what decided it. `done`: keep the backlog body, append why any
  new source belongs there.
- Do not invent facts: no acceptance line without a basis in the request, backlog or specs.

## 4. Check

```
node .agents/skills/triage/check.mjs
```

It fails when a request is in no issue's `sources`, an open issue has no mark (or both), a closed issue has
no valid reason, a duplicate has no `duplicate-of`, or a body misses its required sections. Fix and re-run
until it passes.

## 5. Publish (only after the lead says so)

Ask before any `gh` write or push; check which gh account is active first (`gh auth status`).
On GitHub: `key:`, `sources:`, `blocked-by:`, `duplicate-of:` are lines at the top of the body; status →
open / closed as completed (done) / closed as not planned / duplicate; `obsolete` and `contradicts-spec`
→ labels `reason:obsolete`, `reason:contradicts-spec` (README "On GitHub").

```
node .agents/skills/triage/publish-gh.mjs --repo <owner/name> --dry-run   # show the plan, write nothing
node .agents/skills/triage/publish-gh.mjs --repo <owner/name>             # create labels and issues
```

Re-running skips every issue whose body already carries its `key:` line. Afterwards hand in
`gh issue list --state all --limit 500 --json number,title,state,stateReason,labels,body`.
