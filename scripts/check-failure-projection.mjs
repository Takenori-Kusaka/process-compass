#!/usr/bin/env node
// 困りごと起点の投影表の表記の整合の検査(ADR-0266 / ADR-0280)
//
// 附属書H H.3「困りごとから、止める場所と証跡へ引く」の表は、投影である。セルの文は人が書く。
// 本スクリプトは、決定可能な条件だけを確かめる。困りごとと条項の対応の正しさ、行の網羅、
// セルの文が条項・H.1 の行の中身に合うかは確かめない(EV-0357 で開示する)。
//
// 検査する条件(表は <!-- failure-projection:start --> と <!-- failure-projection:end --> の間):
//   (a) 見出しの列が定めた5列で、各行の列の数も同じである
//   (b) 行が1つ以上ある
//   (c) 空・「—」だけのセルが無い
//   (d) 「従来手法で防げること」のセルが「**語**。」で始まり、語が定めた5つのどれかである
//   (e) 表の中の「H.1 行N」が、H.1 の対比の表に実在する
//   (f) 従来の列が引く行の種別が、先頭の語と合う。1つの行に2つの語が要るときは残りを文で書くため、
//       引いた行のうち1つ以上が合えばよい。行を引かない「いまも効く」は「変えていない統制」と書く。
//       「根拠を言えない」は行を引かない。「従来も防げていない」は行の有無を問わない
//   (g) 表の中に実装マークの番号(IMPL)が無い
//
//   node scripts/check-failure-projection.mjs   (npm run lint:refs の一部)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'src/content/docs');
export const TARGET = 'phase4-process-design/assurance-case.md';

export const START = '<!-- failure-projection:start -->';
export const END = '<!-- failure-projection:end -->';
export const HEADER = ['困りごと', '従来手法で防げること', 'ピットインが定めること', '各社が自分で防ぐこと', '証跡と引く条項'];
/** 従来の列の先頭の語 → 引く H.1 の行の種別(null は種別を問わない) */
export const WORDS = { 'いまも効く': '同じ', '人でも弱かった': '表に出た', 'AI では崩れた': '崩れた', '従来も防げていない': null, '根拠を言えない': null };
const H1_HEADING = '#### 従来の担保と、AI の作り手で変わる点';
const KINDS = new Set(Object.values(WORDS).filter(Boolean));
const WORD_RE = /^\*\*([^*]+)\*\*。/;
/** 「H.1 行3」「H.1 行3・5」「H.1 行3、行5」の形を読む */
const ROW_REF_RE = /H\.1\s*行\s*(\d+(?:\s*[・、]\s*行?\s*\d+)*)/g;
/** IMPL を含む語(仮番号・表記の揺れを含む) */
const IMPL_RE = /impl(?![a-z])/i;

function splitCells(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
}

/** H.1 の対比の表を読む。Map<行番号, 種別> */
export function readH1Kinds(text) {
  const kinds = new Map();
  const s = text.indexOf(H1_HEADING + '\n');
  if (s < 0) return kinds;
  const body = text.slice(s + H1_HEADING.length);
  const next = body.search(/\n#{1,4} /);
  for (const line of (next < 0 ? body : body.slice(0, next)).split('\n')) {
    const [no, kind] = splitCells(line);
    if (line.startsWith('|') && /^\d+$/.test(no) && KINDS.has(kind)) kinds.set(Number(no), kind);
  }
  return kinds;
}

export function rowRefs(cell) {
  return [...cell.matchAll(ROW_REF_RE)].flatMap((m) => m[1].match(/\d+/g).map(Number));
}

/** @returns {string[]} 違反の一覧 */
export function checkProjection(source) {
  const text = source.replace(/\r\n/g, '\n');
  const problems = [];
  const s = text.indexOf(START); const e = text.indexOf(END);
  if (s < 0 || e < s || text.indexOf(START, s + 1) >= 0 || text.indexOf(END, e + 1) >= 0) return ['表の囲み(start・end)が無いか、1組でない'];
  const kinds = readH1Kinds(text);
  if (kinds.size === 0) return ['H.1 の対比の表を読めない'];
  const lines = text.slice(s + START.length, e).split('\n').filter((l) => l.trim().startsWith('|'));
  const head = lines.length ? splitCells(lines[0]) : [];
  if (head.length !== HEADER.length || head.some((h, i) => h !== HEADER[i])) problems.push(`(a) 見出しの列が定めた5列でない: ${head.join(' / ')}`);
  const rows = lines.slice(2);
  if (rows.length === 0) problems.push('(b) 表の行が無い');
  for (const [i, line] of rows.entries()) {
    const n = i + 1; const cells = splitCells(line);
    if (IMPL_RE.test(line)) problems.push(`(g) 行${n}: 実装マークの番号(IMPL)がある`);
    if (cells.length !== HEADER.length) { problems.push(`(a) 行${n}: 列が ${cells.length} 個(5個であること)`); continue; }
    cells.forEach((c, j) => { if (/^[—–―ー-]*$/.test(c)) problems.push(`(c) 行${n}: 「${HEADER[j]}」が空か「—」だけである`); });
    for (const r of new Set(cells.flatMap(rowRefs))) if (!kinds.has(r)) problems.push(`(e) 行${n}: H.1 行${r} が対比の表に無い`);
    const word = WORD_RE.exec(cells[1])?.[1];
    if (!word || !Object.hasOwn(WORDS, word)) { problems.push(`(d) 行${n}: 従来の列が、定めた5つの語(**語**。)で始まらない`); continue; }
    const refs = rowRefs(cells[1]); const want = WORDS[word];
    if (word === '根拠を言えない' && refs.length) problems.push(`(f) 行${n}: 「根拠を言えない」が H.1 の行を引いている`);
    if (!want) continue;
    if (refs.length === 0 && word === 'いまも効く' && cells[1].includes('変えていない統制')) continue;
    if (!refs.some((r) => kinds.get(r) === want)) problems.push(`(f) 行${n}: 「${word}」が、種別「${want}」の H.1 の行を引いていない`);
  }
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkProjection(fs.readFileSync(path.join(DOCS, TARGET), 'utf8'));
  if (problems.length) {
    console.error('投影表(困りごと起点)の表記の整合の違反:');
    for (const p of problems) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log('投影表(困りごと起点): 表記の整合を確認しました');
}
