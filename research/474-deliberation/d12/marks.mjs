// Reclassification of check=manual marks (bundle D12, part B).
//   node marks.mjs list <page.md> <out.md>            list manual marks with section and nearby text
//   node marks.mjs sample <page.md> <seed> <out.md>   blind sample (10%, at least 5) of manual marks in the BASE commit
//   node marks.mjs compare <assign.jsonl> <blind.jsonl>
//   node marks.mjs apply <page.md> <assign.jsonl>     write check= and the basis into the marks
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const dir = 'src/content/docs/phase4-process-design/';
const base = process.env.BASE || 'HEAD';
const [, , cmd, a, b, c] = process.argv;
const markRe = /<!-- impl (IMPL-\d{4}) ([\s\S]*?)-->/g;

function read(page) {
  return execFileSync('git', ['show', `${base}:${dir}${page}`], { encoding: 'utf8', maxBuffer: 1 << 28 }).replace(/\r\n/g, '\n');
}
function manualMarks(page) {
  const lines = read(page).split('\n');
  const heads = [];
  const out = [];
  lines.forEach((l, i) => {
    const h = l.match(/^(#+) (.*)/);
    if (h) {
      heads.length = h[1].length;
      heads[h[1].length - 1] = h[2];
    }
    for (const m of l.matchAll(markRe)) {
      if (!/check=manual/.test(m[2])) continue;
      out.push({ id: m[1], line: i + 1, section: heads.filter(Boolean).join(' > '), body: m[2].trim() });
    }
  });
  return out;
}
const show = (marks) => marks.map((m) => `## ${m.id}(${m.line} 行。${m.section})\n\n${m.body}\n`).join('\n');
const jsonl = (f) => fs.readFileSync(f, 'utf8').split(/\r?\n/).filter((x) => x.trim()).map((x) => JSON.parse(x));

function rng(seed) {
  let s = [...seed].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

if (cmd === 'list') {
  const m = manualMarks(a);
  fs.writeFileSync(b, show(m));
  console.log(a, m.length);
} else if (cmd === 'sample') {
  const m = manualMarks(a);
  const r = rng(b);
  const n = Math.min(m.length, Math.max(5, Math.ceil(m.length / 10)));
  const pick = m.map((x) => [r(), x]).sort((x, y) => x[0] - y[0]).slice(0, n).map((x) => x[1]).sort((x, y) => x.line - y.line);
  fs.writeFileSync(c, show(pick));
  console.log(a, `${n}/${m.length}`, 'seed', b);
} else if (cmd === 'compare') {
  const first = new Map(jsonl(a).map((x) => [x.id, x]));
  const second = jsonl(b);
  let diff = 0;
  for (const s of second) {
    const f = first.get(s.id);
    if (!f) throw new Error('missing in first: ' + s.id);
    if (f.check !== s.check) {
      diff++;
      console.log(`${s.id}\t${f.check} / ${s.check}\t${f.basis || f.reason || ''}\t${s.basis || s.reason || ''}`);
    }
  }
  console.log(`disagree ${diff}/${second.length} = ${((100 * diff) / second.length).toFixed(0)}%`);
} else if (cmd === 'apply') {
  const assign = new Map(jsonl(b).map((x) => [x.id, x]));
  const file = dir + a;
  const src = fs.readFileSync(file, 'utf8');
  const count = {};
  const next = src.replace(markRe, (whole, id, body) => {
    if (!/check=manual/.test(body)) return whole;
    const x = assign.get(id);
    if (!x) throw new Error('no assignment: ' + id);
    count[x.check] = (count[x.check] || 0) + 1;
    if (x.check === 'manual') return whole;
    if (!x.basis || /["<>]/.test(x.basis)) throw new Error('bad basis: ' + id);
    const label = x.check === 'judge' ? '基準: ' : '決定可能な条件: ';
    if (x.check === 'machine' && !/state=undelivered/.test(body)) throw new Error('machine needs undelivered: ' + id);
    if (!['judge', 'machine'].includes(x.check)) throw new Error('bad check: ' + id);
    const at = body.search(/(確かめる者: |人が確かめるのは)/);
    if (at < 0) throw new Error('no reader in note: ' + id);
    let rest = body.slice(at);
    if (!rest.startsWith('確かめる者: ')) rest = rest.replace('人が確かめるのは', '確かめる者: ');
    const basis = x.basis.trim().replace(/。$/, '');
    return `<!-- impl ${id} ${(body.slice(0, at).trimEnd() + `${label}${basis}。` + rest).replace('check=manual', `check=${x.check}`)}-->`;
  });
  fs.writeFileSync(file, next);
  console.log(a, count);
} else {
  console.error('usage: list | sample | compare | apply');
  process.exit(1);
}
