# sched-prod · tracker kit

This repo holds sched-prod's issue tracker as files, the collector that fills it, and the product's specs.

- `doc/issues/` — the tracker: one Markdown file per issue (format in README.md)
- `collectors/` — pulls the backlog and the request channels into `doc/issues/`
- `specs/` — the product's rules
- `intake/` — everything received, untriaged: `raw/*.json` as the API returned it, `INVENTORY.md` verbatim by Source
  (regenerate with `node intake/build-inventory.mjs`)
- `GLOSSARY.md` — the terms used here (Request, Source, Channel, Mark, …)
