// 困りごと起点の投影表の検査(check-failure-projection.mjs)の変異試験(ADR-0266 / ADR-0280)
//
// 検査が既知の違反で落ちること(陽性)と、適合する形が通ること(陰性)を、条件 (a)〜(g) ごとに対で確かめる。
// 実物の表の文に依らないよう、小さい見本の文書で試す。実物の表は、対照として1回だけ通す。
//
//   node scripts/test-failure-projection.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkProjection, END, HEADER, readH1Kinds, rowRefs, START, TARGET } from './check-failure-projection.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const real = fs.readFileSync(path.join(ROOT, 'src/content/docs', TARGET), 'utf8');

let passed = 0;
function test(name, fn) { fn(); passed += 1; console.log(`  ok ${name}`); }

const row = (cells) => `| ${cells.join(' | ')} |`;
const H1 = [
  '#### 従来の担保と、AI の作り手で変わる点', '',
  '| # | 種別 | 従来 |', '| --- | --- | --- |',
  '| 1 | 崩れた | a |', '| 2 | 表に出た | b |', '| 3 | 同じ | c |', '',
  '#### 保証の根拠', '', '| 9 | 同じ | 対比の表の外 |', '',
].join('\n');
const GOOD = ['困りごと', '**人でも弱かった**。読みが緩んだ(H.1 行2)。', '定める。', '道具。', '証跡: 項目1。条項: G-5'];
const doc = ({ header = HEADER, rows = [GOOD] } = {}) => [H1, START, row(header), row(header.map(() => '---')), ...rows.map(row), END, ''].join('\n');
/** 見本の行の1つのセルだけを替える */
const withCell = (i, v) => doc({ rows: [GOOD.map((c, j) => (j === i ? v : c))] });
const conventional = (v) => withCell(1, v);
const passes = (t) => assert.deepEqual(checkProjection(t), []);
/** 狙った条件だけで落ちること(別の条件で落ちて通ったことにしない) */
const fails = (t, cond) => {
  const p = checkProjection(t);
  assert.ok(p.length > 0 && p.every((x) => x.startsWith(cond)), `「${cond}」だけで落ちること: ${JSON.stringify(p)}`);
};

test('対照: 実物の表は通る', () => passes(real));
test('対照: 実物の H.1 の対比の表を読む', () => assert.equal(readH1Kinds(real).size > 0, true));
test('対照: 見本は通る(改行が CRLF でも通る)', () => { passes(doc()); passes(doc().replace(/\n/g, '\r\n')); });
test('囲みが無い・2組あると落ちる', () => {
  fails(doc().replace(END, ''), '表の囲み');
  fails(doc() + START + END, '表の囲み');
});
test('H.1 の対比の表を読めないと落ちる', () => fails(doc().replace('#### 従来の担保', '#### 旧い担保'), 'H.1 の対比の表'));
test('H.1 の読み: 対比の表の外の行を読まない', () => assert.deepEqual([...readH1Kinds(H1)], [[1, '崩れた'], [2, '表に出た'], [3, '同じ']]));
test('行の参照の読み: 1つ・並べた形', () => {
  assert.deepEqual(rowRefs('(H.1 行2)。(H.1 行3・5)(H.1 行1、行7)'), [2, 3, 5, 1, 7]);
  assert.deepEqual(rowRefs('H.1 の表、行2'), []);
});
test('(a) 見出しの語・並びが違うと落ちる', () => {
  fails(doc({ header: ['困りごと', '区分', ...HEADER.slice(2)] }), '(a)');
  fails(doc({ header: [HEADER[0], HEADER[2], HEADER[1], HEADER[3], HEADER[4]] }), '(a)');
});
test('(a) 行の列の数が違うと落ちる', () => fails(doc({ rows: [[...GOOD, '余分']] }), '(a)'));
test('(b) 行が無いと落ちる。1行あれば通る', () => { fails(doc({ rows: [] }), '(b)'); passes(doc({ rows: [GOOD] })); });
test('(c) 空・「—」だけのセルは落ちる。文の中の「—」は通る', () => {
  for (const v of ['', '—', '-']) for (const i of [0, 2, 3, 4]) fails(withCell(i, v), '(c)');
  passes(withCell(3, '道具 — 値'));
});
test('(d) 5つの語は通る', () => {
  passes(conventional('**いまも効く**。別の人が見た(H.1 行3)。'));
  passes(conventional('**人でも弱かった**。緩んだ(H.1 行2)。'));
  passes(conventional('**AI では崩れた**。説明できた(H.1 行1)。'));
  passes(conventional('**従来も防げていない**。防ぐ手段が無かった。'));
  passes(conventional('**根拠を言えない**。行が無い。'));
});
test('(d) 5つの外の語・語の無い文・語の前方一致は落ちる', () => {
  for (const v of ['**防げた**。(H.1 行3)', '人が見た(H.1 行2)。', '**いまも効くはず**。(H.1 行3)', '**いまも効く** (H.1 行3)', '**toString**。']) fails(conventional(v), '(d)');
});
test('(e) 実在しない H.1 の行を引くと落ちる(従来の列・ほかの列)', () => {
  fails(conventional('**人でも弱かった**。(H.1 行2・9)'), '(e)');
  fails(withCell(4, '条項: H.1 行99'), '(e)');
  passes(withCell(4, '条項: H.1 行3'));
});
test('(f) 種別が語と合わないと落ちる。合う行が1つあれば、ほかの行を添えても通る', () => {
  fails(conventional('**いまも効く**。(H.1 行1)'), '(f)');
  fails(conventional('**AI では崩れた**。(H.1 行2)'), '(f)');
  fails(conventional('**人でも弱かった**。(H.1 行3)'), '(f)');
  passes(conventional('**人でも弱かった**。別の人が見た(H.1 行3)。緩んだ(H.1 行2)。'));
});
test('(f) 行を引かない語: 「変えていない統制」と書いた「いまも効く」だけが通る', () => {
  passes(conventional('**いまも効く**。変えていない統制である。'));
  fails(conventional('**いまも効く**。前から要る。'), '(f)');
  fails(conventional('**人でも弱かった**。変えていない統制である。'), '(f)');
});
test('(f) 「根拠を言えない」が行を引くと落ちる。「従来も防げていない」は引いても通る', () => {
  fails(conventional('**根拠を言えない**。(H.1 行2)'), '(f)');
  passes(conventional('**従来も防げていない**。(H.1 行3)'));
});
test('(g) 実装マークの番号があると落ちる(表記の揺れを含む)。表の外と、別の語は通る', () => {
  for (const w of ['IMPL-0142', 'impl-tbd-1', 'IMPL_0142', 'IMPL‐TBD']) fails(withCell(2, `定める(${w})。`), '(g)');
  passes(`${doc()}\nIMPL-0142\n`);
  passes(withCell(3, 'implementation の例。'));
});
console.log(`${passed} 件の試験が通りました`);
