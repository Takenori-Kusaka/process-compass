# 53 見本の実装: 所在の参照の数え方と表示(裁定 43 の C2)

担当: 見本(template/)の実装。コミット 12ab229(template の中。push していない)。退避: `E:/Github/process-compass/tmp/474/d20-t2.bundle`(origin/main..HEAD)。

## 変えたファイル(template/ の中だけ)

- `scripts/gate/records.mjs`: `hasFormFields(text)` を追加。判定者・結果・確定の形態のいずれかの欄(表の行)を 1 つでも持てば true。読み方は既存の `formCellRaw` と同じ(欄が空でも、行があれば持つ)
- `scripts/gate/config.mjs`: `readGateRecords()` は様式の欄を持つファイルだけを返す。新設 `readGateReferences()` は欄を 1 つも持たないファイルの所在を返す。他の利用者(check-d0・check-g1・cl-judgment・next・集約ほか)は、参照を置き場の外に置いたのと同じ見え方になる
- `scripts/gate/aggregate-evidence.mjs`: 開示の行(「ゲート判定記録: 当該出荷の範囲で追加…」)・基準 5 の「判定記録の件数」・「1 件もありません」の欠落の文の末尾に、所在の参照の件数と所在を足す。何も無いときは「判定記録は何も無い」。evidence.json に `gateReferences`(範囲内の参照)を足す。`gateRecords`(リポジトリの全体の件数)は様式の記録だけ
- `scripts/gate/next.mjs`: `collectRecords` に `gateReferences` を足し、`recordsLine` を 3 つの読みにする
- `templates/04-gate-record.md`: 参照の置き場の例(`docs/gates/g7-v1.4.0-ref.md`、3 行の表)と、機械の数え方の 1 文、参照だけのときの合否、書き足したときの扱いを足した(「置くな」とは書いていない)
- `.claude/skills/gate/SKILL.md`・`reference/recording.md`: 表の該当行に、例と数え方を足した
- `scripts/gate/test-aggregate-wiring.mjs`: 9 場面を追加(タグ `ref`)

## 直す前と後の出力(実行。出力は `E:/Github/process-compass/tmp/474/c2-before.out`・`c2-after.out`)

出荷の集約は `--from base --to HEAD`。gaps は欠落の数。

| 場面 | 前 gaps | 前: 開示の行 / next の行 | 後 gaps | 後: 開示の行 / next の行 |
| --- | --- | --- | --- | --- |
| (b) 何も無い | 9 | 追加 0 件 / `docs/gates/ 0 件` | 9 | 追加 0 件。判定記録は何も無い / `0 件(何も無い)` |
| (a1) 参照だけ・ゲート欄なし | **8**(「1 件もありません」が消える) | 追加 1 件 / `1 件` | **9** | 追加 0 件。所在の参照 1 件(docs/gates/ref.md。中身は機械が読んでいない。会社の決裁の仕組みの記録は、人が確かめる)/ `様式の判定記録 0 件(所在の参照だけ 1 件。…人が確かめる)` |
| (a2) 参照だけ・ゲート欄 G-7 | 8(基準 5 が G-7 1) | 同上 | 9(G-7 に数えない) | 同上 |
| (a-out2) 参照を置き場の外(`docs/records/ref.md`。いまの正しい使い方の基準) | 9 | 追加 0 件 / `0 件` | 9 | 変わらず。表示は (b) と同じ |
| (a-out) 参照を `docs/approval-ref.md` へ | 12 | (b) と同じ | 12 | 変わらず(記録の置き場の外の通常ファイルの欠落 3 件は、参照の置き場と無関係。a-out2 のほうが基準) |
| (c) 様式の記録(G-7) | 8 | 追加 1 件 / `1 件` | 8 | 変わらず |
| (d) 判定者の欄だけ持つ崩れた記録 | 8 | 追加 1 件 | 8 | 変わらず(様式の記録に数える) |
| (e) 欄が 1 つも読めないほど崩れた記録(表でない) | 8(記録あり) | 追加 1 件 | 9(欠落が出る。記録が無い側へ倒れる) | 参照の側に出る |
| (f) 参照に判定者・結果の欄を書き足した | 8 | 追加 1 件 | 8 | 様式の記録に数える(開示する残る点) |

合否: 参照だけの (a1)(a2) の欠落は、前の 8 から 9 になり、参照を外に置いた (a-out2) と同じ 9 になった。終了コードは前後とも 1(他の欠落のため)。参照を置いただけで判定記録があるものとして通ることは無い。

## 試験の場面の前後の数

- test-aggregate-wiring: 55 → 64(追加 9。前の 55 の場面名はすべて残り、結果も同じ)
- test-aggregate-records: 205 → 205、test-next-records: 161 → 161。場面名の差分なし
- 期待を改めた場面: なし(既存の期待は 1 つも変えていない)
- 実行した試験: readGateRecords・aggregate-evidence・next・docs/gates を扱う 55 本(`c2-tests.txt`)。全通過。test-check-pr は 4 分で通過(328 場面)。並列の実行で、test-roster-conditions・test-spec-recheck が一時のファイル(seeded-error-scan の変異)の競合で落ちたが、直列の再実行で通過(46 件・103 件)。test-results は引数を要する道具で、試験ではない

## 本体の側で要る直し

- 実装マークの note(`src/data/impl-inventory.yaml` ほか。この担当は触っていない): 集約の判定記録の数え方を述べるものがあれば、「判定者・結果・確定の形態の欄を 1 つも持たない置き場のファイルは様式の判定記録に数えず、所在の参照として別に出す」へ合わせる
- 本体の第6章の様式(04)に所在の参照の例を足す要否は議長が決める(見本の様式は標準の部分集合。欄の追加ではないので `template-fields.yaml` の対象外のはず。`npm run test:fields` は未実行)
- 知識ベースの複製(`npm run template:kb`)は規則データを変えていないので不要のはずだが未確認

## 確かめていない点

- `next.mjs` の表示は、使い捨てのリポジトリの実行 (c2-after.out) で確かめた。試験の場面は足していない(集約の場面だけ)
- 記録用ブランチ経由の様式(records/gates/)は対象外(見本の様式を読む側は変えていない)
- `autonomy.mjs`・`content-sampling.mjs`・`pre-review.mjs` は docs/gates/ を直接読む。欄を持たない参照は、これらの判定で一致しないので影響は無いと読んだが、実行では確かめていない
- 太字の欄名(`| **判定者** |`)の表は `formCellRaw` が読まないため、欄が読めない側(参照)に出る。以前も `recordFromForm` は全欄 null で読んでいたが、件数には数えられていた。この向きの変化(記録あり → 参照)は、欠落が出る安全側
- 残る点(開示): 参照に判定者や結果の欄を書き足したファイルは様式の判定記録として数える。04・スキルの文に書いた
