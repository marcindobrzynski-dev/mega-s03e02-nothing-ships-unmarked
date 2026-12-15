// Check doc/issues/*.md against the tracker rules in README.md. Exit 1 on any problem.
// Usage (repo root): node .agents/skills/triage/check.mjs
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ISSUES = join('doc', 'issues');
const RAW = join('intake', 'raw');
const RULE = /\b(AUT|PRD|DES)-\d|\bADR-\d{4}/;
const CITE = /\b(AUT|PRD|DES)-\d|\bADR-\d{4}|\b(SCHED|TRI)-\d+|\bIN-\d+/;
const REASONS = ['duplicate', 'obsolete', 'contradicts-spec', 'not-planned'];
const problems = [];
const bad = (file, msg) => problems.push(`${file}: ${msg}`);

function parse(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return null;
  const fm = {};
  for (const line of m[1].split('\n')) {
    const [, k, v] = line.match(/^([\w-]+):\s*(.*)$/) ?? [];
    if (!k) continue;
    const list = v.match(/^\[(.*)\]$/);
    fm[k] = list ? list[1].split(',').map((s) => s.trim()).filter(Boolean) : v.replace(/^"(.*)"$/, '$1');
  }
  return { fm, body: m[2] };
}

const requests = ['desk', 'chat', 'mail'].flatMap((ch) =>
  JSON.parse(readFileSync(join(RAW, `${ch}.json`), 'utf8')).items.map((i) => i.id));
const backlog = JSON.parse(readFileSync(join(RAW, 'backlog.json'), 'utf8')).issues.map((b) => b.key);

const keys = new Set();
const sourced = new Map();
for (const file of readdirSync(ISSUES).filter((f) => f.endsWith('.md'))) {
  const parsed = parse(readFileSync(join(ISSUES, file), 'utf8').replace(/\r\n/g, '\n'));
  if (!parsed) { bad(file, 'no frontmatter'); continue; }
  const { fm, body } = parsed;
  for (const k of ['key', 'title', 'status', 'labels']) if (!fm[k]) bad(file, `missing ${k}`);
  if (fm.key) keys.add(fm.key);
  for (const s of fm.sources ?? []) sourced.set(s, [...(sourced.get(s) ?? []), file]);
  const labels = fm.labels ?? [];
  const marks = labels.filter((l) => l === 'agent-ready' || l === 'needs-human');
  if (!labels.some((l) => l.startsWith('from:'))) bad(file, 'no from:<source> label');

  if (fm.status === 'open') {
    if (marks.length !== 1) bad(file, `open issue needs exactly one mark, has ${marks.length}`);
    const need = marks[0] === 'agent-ready'
      ? ['## Intent', '## Acceptance', '## Boundaries', 'Allowed by AUT-1']
      : ['## Question', '## Options', '## Recommendation', '## Why'];
    for (const h of need) if (!body.includes(h)) bad(file, `missing "${h}"`);
    if (marks[0] === 'agent-ready' && !/^- Given .* not /m.test(body)) bad(file, 'no "… not …" acceptance case');
    if (marks[0] === 'needs-human' && (body.match(/^\d+\. /gm) ?? []).length < 2) bad(file, 'fewer than two options');
    // a needs-human issue cites the rule that decides it (README: "cite what decided it")
    if (marks[0] === 'needs-human' && !RULE.test(body.split('## Why')[1] ?? '')) bad(file, 'needs-human Why cites no rule id (AUT/PRD/DES/ADR)');
  } else if (fm.status === 'closed') {
    if (!REASONS.includes(fm.reason)) bad(file, `closed without a valid reason (${fm.reason ?? 'none'})`);
    if (fm.reason === 'duplicate' && !fm['duplicate-of']) bad(file, 'duplicate without duplicate-of');
    if (marks.length) bad(file, 'closed issue carries a mark');
    if (!CITE.test(body)) bad(file, 'closed issue cites no rule id, issue key or request id');
  } else if (fm.status === 'done') {
    if (marks.length) bad(file, 'done issue carries a mark');
  } else bad(file, `unknown status ${fm.status}`);
}

for (const r of requests) if (!sourced.has(r)) bad(r, 'request is in no issue\'s sources');
// one request may sit in several issues when it holds several separate changes (e.g. a merged ticket)
for (const k of backlog) if (!keys.has(k)) bad(k, 'backlog issue has no file');

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`ok: ${keys.size} issues, ${requests.length} requests sourced, ${backlog.length} backlog issues kept`);
