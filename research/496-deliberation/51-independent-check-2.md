# #496 独立の突合 2 巡目(直した差分だけ)

- 日付: 2026-12-26
- 見た差分: template `d780625`(e1 の最新の 1 コミット)、本体 `58bd5680` の `src/`(gate-criteria.md の 1 文・IMPL-0477 の note・実装の台帳)
- 照らした実態: `template/scripts/gate/stack-coverage.mjs` の `exclusionFor`、`template/scripts/gate/coverage-check.mjs` 434 行(`stackOfFile(f)?.stack ?? null` を渡す)、`template/.github/workflows/pre-review-responded.yml` の冒頭、`template/.github/rulesets/*.json`、`template/.github/actions-policy.json`
- 3 巡目は無い。直す対象は「高」(表示と実態の食い違い)だけ。今回「高」は無い

## 実行した確認

- `node template/scripts/gate/test-coverage-scope.mjs` の末尾: `カバレッジの測る範囲の試験: 87 件が期待と一致しました`
- 追加された 2 場面(アダプタの宣言の不備で何も外さない/直下の作業の場所の中の `src/App.vue` が除外で外れ、`src/a.js` は外れない)が通ることを含む

## 追記 2 の各項の実装

| 項 | 差分での実装 | 結果 |
|---|---|---|
| 中-1 | `.github/rulesets/README.md` の表を `pre-review-responded.yml` と `review-queue-control.yml` の 2 行に分け、「必須にした構成はマージが止まる/既定は確認なしで通る」と書いた。`README.md` と process-init の SKILL の列挙にも足した | 実装済み。冒頭のコメント「既定では必須にしません。gate-g5 の needs に入れません」と一致。どのルールセットの JSON も `pre-review-responded` を含まない(既定で必須でない)ことと一致。actions-policy の対象は 6 つで、README の「6 つのワークフロー」と一致 |
| 中-2 | IMPL-0477 の note(本文・台帳)と `docs/template-update.md` を「宣言したスタックのファイルは作業の場所の中なら外さない。判別できないファイルは作業の場所の中でも除外の下なら外す」に改めた。試験を足した | 実装済み。`exclusionFor` は `stack && declared.some(d.stack===stack && under(f,d.place))` のときだけ null を返し、stack が null なら除外を当てる。文と一致 |
| 低-1 | `docs/template-update.md` の自己試験の複製の項に、書き換えた配るファイルは書き換えたまま写り、版がずれると落ちうることを足した | 実装済み |
| 低-2・低-3 | 「開示する」 | 裁定の記録(30-ruling.md 追記 2)での開示。採用者向けの手引きには出ていない(低-B) |
| 低-4 | 試験 `badDecl` を足した | 実装済み。通過 |
| 低-5 | note の末尾に「カバレッジの側の試験は test-coverage-scope.mjs(test= には含めない)」を足した | 実装済み。`test=` は変えていない |
| 低-6 | 標準の 1 文を「製品でないパスを示すためだけに置きます。除外したパスは突き合わせから外し、基準3 の製品のコードにも数えません」に改めた | 実装済み |

## 標準の改めた 1 文と図・基準7 の箇条

- 図(「製品のすべてのスタック」節の mermaid)は、宣言(B)を先に見て、入らないものだけ除外(D)へ進み、E「突き合わせから外す(基準7 は外さない)」とする。改めた文の「突き合わせから外し」は E と一致。順序(宣言が先、除外が後)も `exclusionFor` と一致
- 改めた文は基準7 に触れず、外す先を「突き合わせ」と「基準3 の製品のコード」に限る。箇条「除外は基準7 に効かない。基準7 の対象は常にリポジトリ全体」と矛盾しない
- 矛盾は無い

## 新しい ADR 番号・Issue 番号

- 本体の差分: 現れる番号は `#363` だけ(note の既存の文の再掲。削除 2・追加 2)。ADR 番号は無い
- template の差分: ADR 番号・Issue 番号は無い
- 新しい番号の混入は無い

## 所見

### 高

- なし

### 中

- なし

### 低-A: 「既知だが宣言していないスタック」のファイルの扱いが、改めた文に書かれていない

- 所在: IMPL-0477 の note(本文・台帳)、`docs/template-update.md` の「カバレッジ(G-5 基準3)と除外の一覧」
- 実態: `exclusionFor` は、宣言していないスタックのファイル(例: node のアダプタで作業の場所が直下のとき、除外 `src` の下の `src/x.py`)も、作業の場所の中で外す。文は「宣言したスタックのファイル」と「判別できないファイル」の 2 つだけを書き、3 つ目の区分を書かない
- 食い違いではない(書かれた 2 つはどちらも実態どおり)。契約検査の側も同じ順序で外すので、基準1 と基準3 の扱いは揃っている。開示の粒度の指摘

### 低-B: 低-2・低-3 の「開示する」が、裁定の記録の中だけにある

- 所在: `research/496-deliberation/30-ruling.md` 追記 2。`docs/template-update.md` の「スカッシュが足す共著者の段落」の項
- 実態: 「GitHub の形の本文で、コミット列の最後のコミットの `Spec:` を数える」「`aggregate-evidence.mjs`・`period-needed.mjs` の GitHub の形の読みは試験が無い」は、採用者が読む手引きに出ていない
- 表示が実態と食い違うわけではない。開示の置き場の指摘

### 低-C: README と process-init の SKILL の列挙は、既定の場合だけを書く

- 所在: `template/README.md` の「公開リポジトリの場合」、`template/.claude/skills/process-init/SKILL.md` の表の公開リポジトリの行
- 実態: 両者は「必須にしていなければ確認なしで通る」だけを書き、「必須にした構成はマージが止まる」は `.github/rulesets/README.md` の表にだけある。必須にするのは採用者の選択(README「意見の応答の揃いを必須にする」)で、詳細の参照先は両者とも示している
- 誤りではない。対称性の指摘
