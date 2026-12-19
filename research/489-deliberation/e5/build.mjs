// rows/*.txt(行の下書き)から、公開の頁の表を組み立てる。使い方: node build.mjs > 表.md
// 引いた節・見出し・頁が実在しなければ、標準エラーへ出して終了コード 1 にする。
// 頁を公開した後の正本は頁の側である。このスクリプトは下書きの記録として残す。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import GithubSlugger from 'github-slugger';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const docs = path.join(root, 'src/content/docs');
const P4 = 'phase4-process-design/', P5 = 'phase5-implementation/', P6 = 'phase6-operation/';
const CH = { 1: 'overview', 2: 'lifecycle', 3: 'roles-responsibilities', 4: 'gate-criteria', 5: 'human-ai-boundary', 6: 'deliverable-templates', 7: 'exception-escalation', 8: 'tailoring-guide' };
const PAGE = { ai: P5 + 'ai-environment', ctx: P5 + 'context-base', test: P5 + 'test-effectiveness', nf: P5 + 'nonfunctional-verify', git: P5 + 'git-strategy', ci: P5 + 'ci-gates', company: P5 + 'company-rules-and-tools', trace: P5 + 'agent-trace-control', pr: P5 + 'pr-workflow', compute: P5 + 'compute-strategy', wtd: P6 + 'what-to-do-when', ops: P6 + 'operations-catalog', inc: P6 + 'incident-response', drill: P6 + 'incident-drill', risk: P6 + 'risk-catalog', debt: P6 + 'debt-payback', metrics: P6 + 'metrics', improve: P6 + 'improvement-cycle', dev: P4 + 'developer-guide', rev: P4 + 'review-guide', ears: P4 + 'ears-guide' };
const REL = { 対: '対応する', 一: '一部対応する', 課: '課さない', 外: '対象の外' };
const adrs = fs.readdirSync(path.join(docs, 'adr'));
const errors = [];
const cache = {};
function load(p) {
  if (cache[p]) return cache[p];
  const f = path.join(docs, p + '.md');
  if (!fs.existsSync(f)) { errors.push(`頁が無い: ${p}`); return (cache[p] = { title: p, heads: [], raw: '' }); }
  const raw = fs.readFileSync(f, 'utf8');
  const s = new GithubSlugger(), heads = [];
  let fence = false;
  for (const l of raw.split(/\r?\n/)) {
    if (/^\s*```/.test(l)) fence = !fence;
    const m = !fence && /^(#{2,6})\s+(.*)$/.exec(l);
    if (m) { const t = m[2].replace(/[*`]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim(); heads.push({ t, a: s.slug(t) }); }
  }
  return (cache[p] = { title: /^title:\s*"?(.*?)"?\s*$/m.exec(raw)[1], heads, raw });
}
const url = (p, a) => `/process-compass/${p}/${a ? '#' + a : ''}`;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function find(p, re, what, row) {
  const h = load(p).heads.find((x) => re.test(x.t));
  if (!h) errors.push(`${row}: ${p} に見出しが無い: ${what}`);
  return h;
}
const TOK = /\[[^\]]*\]\([^)]*\)|第([1-8])章|附属書H(?= H\.)|<([a-z0-9]+)>|「([^」]+)」|(?<![\d.])([1-8])\.(\d+)(?:\.(\d+))?(?![\d.])|\bG-([1-8])\b|テンプレ ?(D-0|\d+)|軸([A-Z])|\bH\.(\d+)/g;
function expand(s, row) {
  let page = null, chap = null;
  return s.replace(/(本文|手引き|見本): /g, (m) => m).replace(TOK, (m, ch, pg, quote, a, b, c, g, tpl, axis, h) => {
    if (m[0] === '[') return m;
    if (ch) { page = P4 + CH[ch]; chap = ch; return `[第${ch}章](${url(page)})`; }
    if (m === '附属書H') { page = P4 + 'assurance-case'; return `[附属書H](${url(page)})`; }
    if (pg) { if (!PAGE[pg]) { errors.push(`${row}: 略記 ${pg}`); return m; } page = PAGE[pg]; return `[${load(page).title}](${url(page)})`; }
    if (quote) {
      if (!page) return m;
      const { heads, raw } = load(page);
      const hd = heads.find((x) => x.t === quote) ?? heads.find((x) => x.t.startsWith(quote));
      if (hd) return `「[${quote}](${url(page, hd.a)})」`;
      if (!raw.replace(/\*\*/g, '').includes(quote)) errors.push(`${row}: ${page} に「${quote}」が無い`);
      return m;
    }
    if (a) {
      const num = [a, b, c].filter(Boolean).join('.'), p = P4 + CH[a];
      const hd = find(p, new RegExp(`^(?:附属書\\S* )?${esc(num)}(?![\\d.])`), num, row);
      page = p; return hd ? `[${num}](${url(p, hd.a)})` : num;
    }
    if (g) { page = P4 + CH[4]; const hd = find(page, new RegExp(`G-${g}(?!\\d)`), m, row); return hd ? `[${m}](${url(page, hd.a)})` : m; }
    if (tpl) { page = P4 + CH[6]; const hd = find(page, new RegExp(tpl === 'D-0' ? 'D-0' : `テンプレ(?:ート)? ?${tpl}(?!\\d)`), m, row); return hd ? `[${m}](${url(page, hd.a)})` : m; }
    if (axis) { const hd = find(P4 + CH[8], new RegExp(`軸 ?${axis}`), m, row); return hd ? `[${m}](${url(P4 + CH[8], hd.a)})` : m; }
    if (h) { page = P4 + 'assurance-case'; const hd = find(page, new RegExp(`^H\\.${h}(?!\\d)`), m, row); return hd ? `[${m}](${url(page, hd.a)})` : m; }
    return m;
  }).replace(/\[(第\d章|附属書H)\]\([^)]*\) \[([^\]]+)\]\(/g, '[$1 $2](');
}
const R0301 = '[理由](/process-compass/adr/<adr301>/)';
const adr = (s) => s.replace(/<adr(\d+)>/g, (m, n) => { const f = adrs.find((x) => x.startsWith(n.padStart(4, '0') + '-')); if (!f) errors.push(`ADR が無い: ${n}`); return f ? f.replace(/\.md$/, '') : m; });
const out = [], seen = new Map();
for (const f of ['a', 'b', 'c', 'd']) {
  for (const line of fs.readFileSync(path.join(here, 'rows', f + '.txt'), 'utf8').split(/\r?\n/)) {
    if (!line.trim() || /^# /.test(line)) continue;
    if (line.startsWith('## ')) { out.push('', `### ${line.slice(3)}`, '', '| DS-930 の節(頁) | 項目 | 関係 | 本標準の所 | 足りない点・補足 |', '| --- | --- | --- | --- | --- |'); continue; }
    const q = line.replace(/\|\s*$/, '| ').split(' | ').map((x) => x.trim());
    if (q.length !== 6 || !REL[q[3]]) { errors.push(`形が違う: ${line.slice(0, 60)}`); continue; }
    const id = q[0];
    for (const i of id.split(' ')) { if (seen.has(i)) errors.push(`重なり: ${i}`); seen.set(i, 1); }
    if (q[3] !== '対' && !q[5] && q[3] !== '外') errors.push(`${id}: 足りない点が空`);
    const t = (s) => adr(expand(s.replace(/<R>/g, R0301).replace(/<(adr\d+)>/g, '\u0001$1\u0002'), id).replace(/\u0001/g, '<').replace(/\u0002/g, '>'));
    out.push(`| ${q[1]} | ${q[2]} | ${REL[q[3]]} | ${t(q[4])} | ${t(q[5]) || '—'} |`);
  }
}
for (const [p, n] of Object.entries({ A: 96, B: 94, C: 110, D: 89, E: 19 })) for (let i = 1; i <= n; i++) { const k = `${p}-${String(i).padStart(2, '0')}`; if (!seen.has(k)) errors.push(`漏れ: ${k}`); }
console.log(out.join('\n').trim());
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
