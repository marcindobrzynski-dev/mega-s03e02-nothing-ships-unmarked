// Publish doc/issues/*.md to GitHub Issues (README "On GitHub"). Safe to re-run: an issue whose body
// already carries its `key:` line is updated in place (title, body, labels, state) when it differs. Needs gh signed in to an account that can write the repo.
// Usage (repo root): node .agents/skills/triage/publish-gh.mjs --repo <owner/name> [--dry-run]
import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : undefined; };
const repo = arg('repo');
const dry = process.argv.includes('--dry-run');
if (!repo) { console.error('usage: publish-gh.mjs --repo <owner/name> [--dry-run]'); process.exit(2); }

function gh(args, input, read = false) {
  if (dry && !read) { console.log(`[dry] gh ${args.map((a) => (/\s/.test(a) ? JSON.stringify(a) : a)).join(' ')}`); return ''; }
  const r = spawnSync('gh', args, { input, encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`gh ${args.join(' ')}\n${r.stderr}`);
  return r.stdout.trim();
}

function parse(text) {
  const m = text.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const fm = {};
  for (const line of m[1].split('\n')) {
    const [, k, v] = line.match(/^([\w-]+):\s*(.*)$/) ?? [];
    if (!k) continue;
    const list = v.match(/^\[(.*)\]$/);
    fm[k] = list ? list[1].split(',').map((s) => s.trim()).filter(Boolean) : v.replace(/^"(.*)"$/, '$1');
  }
  return { fm, body: m[2].trim() };
}

const dir = join('doc', 'issues');
const issues = readdirSync(dir).filter((f) => f.endsWith('.md')).sort().map((f) => parse(readFileSync(join(dir, f), 'utf8')));

// labels: marks, sources, and the two reasons GitHub has no state for
const reasonLabel = (r) => (r === 'obsolete' || r === 'contradicts-spec' ? `reason:${r}` : null);
const labelsOf = (i) => [...i.fm.labels, reasonLabel(i.fm.reason)].filter(Boolean);
const colours = { 'agent-ready': '0E8A16', 'needs-human': 'D93F0B' };
for (const l of [...new Set(issues.flatMap(labelsOf))].sort())
  gh(['label', 'create', l, '--repo', repo, '--force', '--color', colours[l] ?? (l.startsWith('reason:') ? '777777' : 'C5DEF5')]);

// already published: key line in the body
const existing = new Map();
for (const e of JSON.parse(gh(['issue', 'list', '--repo', repo, '--state', 'all', '--limit', '500',
  '--json', 'number,title,body,state,stateReason,labels'], undefined, true) || '[]')) {
  const k = e.body.match(/^key: (\S+)/m)?.[1];
  if (k) existing.set(k, e);
}
const num = (k) => existing.get(k)?.number;
const ref = (k) => (num(k) ? `#${num(k)}` : k);
// wanted state on GitHub: OPEN, or CLOSED with a reason
const stateOf = (fm) => fm.status === 'open' ? ['OPEN', ''] : fm.status === 'done' ? ['CLOSED', 'COMPLETED']
  : fm.reason === 'duplicate' ? ['CLOSED', 'DUPLICATE'] : ['CLOSED', 'NOT_PLANNED'];
function close(n, fm) {
  if (fm.status === 'done') return gh(['issue', 'close', String(n), '--repo', repo, '--reason', 'completed']);
  gh(['issue', 'close', String(n), '--repo', repo,
    ...(fm.reason === 'duplicate' ? ['--duplicate-of', String(num(fm['duplicate-of']) ?? fm['duplicate-of'])] : ['--reason', 'not planned'])]);
}

for (const i of issues) {
  const { fm, body } = i;
  const head = [`key: ${fm.key}`];
  if (fm.sources?.length) head.push(`sources: ${fm.sources.join(', ')}`);
  if (fm['blocked-by']?.length) head.push(`blocked-by: ${fm['blocked-by'].map(ref).join(', ')}`);
  if (fm['duplicate-of']) head.push(`duplicate-of: ${ref(fm['duplicate-of'])}`);
  const title = `${fm.key} · ${fm.title}`;
  const text = `${head.join('\n')}\n\n${body}\n`;
  const labels = labelsOf(i);
  const [state, reason] = stateOf(fm);
  const e = existing.get(fm.key);

  if (!e) {
    const args = ['issue', 'create', '--repo', repo, '--title', title, '--body-file', '-'];
    for (const l of labels) args.push('--label', l);
    const url = gh(args, text);
    const n = dry ? `<${fm.key}>` : Number(url.match(/\/issues\/(\d+)/)[1]);
    existing.set(fm.key, { number: n });
    if (state === 'CLOSED') close(n, fm);
    console.log(`${fm.key} -> created ${dry ? '(dry)' : `#${n}`} ${fm.status}`);
    continue;
  }

  const n = e.number;
  const changes = [];
  const had = e.labels.map((l) => l.name);
  const add = labels.filter((l) => !had.includes(l));
  const remove = had.filter((l) => !labels.includes(l));
  if (e.title !== title || e.body.trim() !== text.trim() || add.length || remove.length) {
    const args = ['issue', 'edit', String(n), '--repo', repo, '--title', title, '--body-file', '-'];
    if (add.length) args.push('--add-label', add.join(','));
    if (remove.length) args.push('--remove-label', remove.join(','));
    gh(args, text);
    changes.push('edited');
  }
  if (e.state !== state || (state === 'CLOSED' && e.stateReason !== reason)) {
    if (e.state === 'CLOSED') gh(['issue', 'reopen', String(n), '--repo', repo]);
    if (state === 'CLOSED') close(n, fm);
    changes.push(`${e.state}/${e.stateReason || '-'} -> ${state}/${reason || '-'}`);
  }
  console.log(`${fm.key} #${n}: ${changes.length ? changes.join(', ') : 'unchanged'}`);
}
