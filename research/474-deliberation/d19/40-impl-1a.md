# 実装の記録 1a(見本の欠陥の直しと表示。束 D19)

担当 1a。触ったのは `template/` の中だけ。template の中で 3 コミット(下記)。本体は書いていない(この記録を除く)。bundle: `E:/Github/process-compass/tmp/474/d19-tpl.bundle`(コミットのたびに更新)。
凡例: [実行] 試験を流した / [読] 読んで確かめた / [未] 確かめていない。

## 項目ごと

### 1 B6(欠陥)
- 所在: `scripts/gate/check-pr.mjs` の `renderG6Material`。`.slice(0, 20)` 5 か所を、関数内の `listed()` に置き換えた。`opts.listMax` を置かないときは**全件**を出す。切るときは、一覧の直前に「省いた件数: N 件(出力の大きさの上限のため。全件は … にある)」を出す(未完了の語と同じ型)。
- 呼び出し側: ジョブの要約は全件(`--report` のファイルも全件)。要約が上限(900 KiB)を超えるときだけ、未完了の語の 200 件に合わせて `listMax: 200`・所在 = `--report` のファイル。**PR のコメントだけ** `listMax: 20` で切り、所在は「ジョブの要約と --report のファイル」と書く。確認者が 21 件目以降の存在と所在を必ず知れる。
- 試験: `test-check-pr.mjs` に、5 区分(skip・xfail・削除行のアサーション・期待値の改め・木の図)を各 25 件で、既定は全件・上限 20 のときは 20 行 + 省いた件数 5 件と所在、を照らす 6 件を追加。
- 流した試験: [実行] `test-check-pr.mjs` 330 場面が期待と一致(変更前 324 + 追加分)。
- 直さなかった点: PR のコメントが GitHub の上限(65,536 文字)を超えたときの切り詰めは、既存の「PR へ出せませんでした」の警告のまま(変えていない)。

### 2 A1
- 所在: `scripts/gate/aggregate-evidence.mjs`(「述べられる名が数えない認証情報の共有…」の行の直前に 1 行)。文: 「述べられる名は、成果を経営層へ示した記録(第7章 7.7)を読んでいない。採用者が確かめる」。品質レポートと組織の外へ渡す開示の両方に出る。`scripts/init/generate-profile.mjs`(PROCESS-PROFILE.md の「この構成で述べられる名」の直後)に同旨(「…読んでいません。採用者が確かめます」)。記録を読む実装はしていない(採らない案)。
- 試験: `test-edition-end.mjs` に、品質レポートと外へ渡す開示の両方にこの行が出ること・PROCESS-PROFILE に出ることを 2 件足した。
- 流した試験: [実行] `test-edition-end.mjs`・`test-performer-account.mjs`・`test-material-attribution.mjs`・`test-init-g5.mjs`(208 件)。結果は下の「試験の結果」。
- 直さなかった点: `generate-profile.mjs:4574`(CLAUDE.md の構成依存部分へ書く「述べられる名」の行)には足していない。指示は PROCESS-PROFILE の行だけで、CLAUDE.md は常駐の短い索引であるため。足すかは議長の判断。「適合の主張」が出る構成での出力は [未](空の構成では必ず「適用の表明」になる。文は名の分岐に依らず出す作りなので、同じ行が出ると [読])。

### 3 A2
- 所在: `aggregate-evidence.mjs` の 3 か所(コメント)・`test-defect-stages.mjs:1`・`verification-trace.mjs:383`。計 5 か所で「運用メトリクス」→「計測: 問いと見方」。`git grep 運用メトリクス` は template の中で 0 件になった。
- 本体の `integrated.yaml:630` などは担当外(本体を書かない)。

### 4 B7
- 所在: `.github/PULL_REQUEST_TEMPLATE.md` の「AI 関与範囲」と `.github/workflows/ship-evidence.yml:328`。「正本はトレーラ…導出は未実装」をやめ、「任意の覚え書きです。書かなくてかまいません。標準は AI の名や実行の識別子を求めません。機械はこの欄を読みません(標準が変更ごとに求めるのは指示資産の版で、AI の関与はその記録が兼ねます)」にした(本体 `pr-workflow.md` の同じ節の文に合わせた)。ship-evidence 側は「この PR はワークフローの機械の複製です」を添えた。
- **欄ごと外す案と文だけ直す案の比較**: 当たりを確かめた。[読] `template-fields.yaml`(本体)の必須欄に「AI 関与範囲」は無い。見本の試験・スクリプトにこの見出しを読む所は無い(`git grep 関与範囲` は様式と ship-evidence の 2 か所だけ)。したがって欄ごと外しても、必須欄の検査にも試験にも当たらない。**文だけ直す案を採った**。理由: 本体 `pr-workflow.md` の様式の写し(70 行)と節 94 行・表 105 行が、欄を「任意の覚え書き」として残している。見本だけ欄を外すと、様式の写しと食い違う。欄を外すか残すかは本体側の判断(本体を直す担当と揃える)で、実態に合う文にするだけなら、残して差し支えない。外す案は不採用ではなく、本体の様式を外すときに同時に外す。
- 流した試験: [実行] `test-ship-evidence-steps.mjs`・`test-evidence-manifest.mjs`・`test-seeded-error-scan.mjs` 通過。`test-check-pr.mjs` を最終版で再実行(下の「試験の結果」)。

### 5 B3
- 所在: `.github/PULL_REQUEST_TEMPLATE.md` の「トレーラ」節の注記の末尾に 1 行: 「指示の版の行(`Agent-Assets: sha256:…`)は、この段落に1行置けば、まとめて取り込んだ後も引けます」。新しい欄・写す仕組みは足していない。
- 直さなかった点: GitHub の既定のスカッシュのメッセージでトレーラが残らない旨は書いていない([未] 手元で再現できない。調査では git の `merge --squash` の既定のメッセージで引用に埋もれることだけ確かめた)。

### 6 B9
- 所在: `template/CLAUDE.md`(出荷の承認の箇条の直後に 1 行)。同じ文を `scripts/gate/claude-md-resident.json` へ `--write-resident` で追加(CR-124。追加だけ)。`.claude/skills/gate/gates/G-8.md` の出荷の順序の箇条の直後に 1 文。文の趣旨は本体 `human-ai-boundary.md:605`: 本番に入っている変更を利用者へ届くようにする操作(届く先を広げる操作を含む)は変更として扱い、操作の前に人の確認と出荷の承認を経る。届く先を狭める・止める操作は待たせない。手段は指定していない。
- G-8.md に足した理由: 既存の箇条は「配備した時点で出荷になる変更の配備」までで、届く先を広げる操作を言っていない。1 文で足りる。
- 流した試験: [実行] `test-claude-md-resident.mjs` 通過・`check-process-rules.mjs` が規則 121 件を照合・`test-init-g5.mjs` 208 件。
- 直さなかった点: IMPL-1112 のマーク(本体)の state 更新と台帳の再生成は本体の担当(議長)。

### 7 B10
- 所在: `.claude/skills/gate/gates/G-6.md`(取り込みが本番への反映を直接起動する構成の箇条の末尾)。1 文「これは、標準の求めより早い時点で確かめる実装の例である」。条件分岐は足していない。調査の行番号(78)は 2 行ずれて 80 行にあった。

### 8 C2
- 所在: `aggregate-evidence.mjs` の AI の層と人の層の値(2 か所)。頭の語「未測定」は変えていない。括弧: 「この見本は欠陥注入の記録だけを読む。ほかの方法で確かめた結果は、この道具では読んでいない。欠陥注入の記録は無い」。
- 試験: `test-edition-end.mjs` に、新しい括弧の文が出ること・旧い言い回し(「読み取らない」)が出ないことを 1 件足した。`unrun-streak.mjs` の前置き一致は頭の語が同じなので影響なし([読])。
- 直さなかった点: 6999 行の項目6の説明文(「…ほかの方法で確かめた結果は読み取りません。「未測定」は…確かめていないという意味ではありません」)は、すでに誤読を防ぐ趣旨のため触っていない。

### 9 C3
- 所在: `README.md` の 3 行目の直後。引用で太字: 「このテンプレートは、標準の実装の一例です。使うだけでは、標準に従ったことになりません。」+「従うかどうかは、標準の定めを自分の組織でどう満たすかで決まります。」

### 10 T3
- 所在: `scripts/gate/next.mjs`。(a) 完了の条件が既定の文と一致しないときの理由の文: 「…一致しない。算定できない(一致する案件でだけ算定する。ADR-0173)」→「完了の条件が既定の文と一致しない(一致する案件でだけ算定する)」。二重の「算定できない」と ADR 番号を除いた。(b) 区分が「算定できない」のとき、`flowReportText` が 1 行足す: 「区分の算定に要る入力: 企画書(docs/project-brief.md)の欄「作業単位の完了の条件」(既定の文)と「単位期間の長さ」/ ラベル SC-M を付けた Issue / 実行時の引数 --remaining-periods N(比べる残りの期間。0 以上の整数)」。新しい記録・欄は足していない。
- 試験: `test-next-records.mjs` に 2 件(算定に要る入力の行・理由の二重と ADR 番号が無いこと)。[実行] `test-next-records.mjs` 161 件・`test-reach-forecast-record.mjs` 10 件・`test-flow-observation.mjs` 33 件通過。
- 直さなかった点: `next.mjs:1567`(`/pit` の表示にある `ADR-0057 S50`)は「フロー」の節ではないので触っていない(別の段の B8b)。

### 11 T10
- 所在: `templates/06-project-brief.md` と `profiles/{internal,oss,revenue}/templates/06-project-brief.md` の 4 本。「(標準 第4章 閾値の設定と較正 要求事項1)」→「(標準 第5章 5.4.6「閾値の設定と較正」要求事項1)」。必須欄の検査(`test:fields`)は本体側の担当範囲で、[未](本体の試験は流していない。欄の名ではなく括弧内の標準の節の名の直しなので、当たらない見込み)。

### 12 T1・T2・T4・T5・T11
- 各道具のヘッダと workflow の先頭に、「〈問い〉に答える測り方の 1 例。替えてよい。値・間隔・警戒の水準は各社が決める」を書き足した(処理は変えていない)。問いは `metrics.md` の表の語。
  - T1 `flow-observation.mjs`・`flow-observation.yml`: 「どこで待ちが生じているか」。Issue へのコメントの知らせは「運用の例」と明記。
  - T2 `brief-estimates.mjs`: 「費用に対して、何を得たか」。
  - T4 `size-observation.mjs`: 「いま一番の詰まりはどこか」(大きな変更の判定の待ち)。
  - T5 `review-queue.mjs`・`review-queue-control.yml`: 「どこで待ちが生じているか」。期限・上限・催促の間隔の既定値は例。
  - T11 `mutation-weekly.yml`: 「危なさは増えていないか」(見逃しの確かめの結果)。閾値 `ci.mutationThreshold`・週次の間隔は各社が決める旨。
- 問いの割り当ては [推測](T2・T4・T11 は metrics.md の「測り方の例」の表の語と照らして最も近い問いを選んだ。T11 は議長の確認が望ましい)。
- 流した試験: [実行] `test-brief-estimates.mjs`・`test-size-observation.mjs`・`test-review-queue.mjs`・`test-flow-observation.mjs`・`test-defect-stages.mjs`・`test-base-judge-workflow.mjs` 通過。`test-approval-pace.mjs` は Windows では「集約の通し」を SKIP する(CI の Linux で確かめる)。`test-env-check.mjs` も Windows では模擬 gh の場面を省く。

## 試験の結果(まとめ)
- `test-check-pr.mjs`: B6 の変更後に全量を 1 回流し、330 場面一致 [実行]。B7・B3(PR の様式・ship-evidence.yml)と B9 の後の再実行は、機械の負荷で進みが遅く、183 行(約 55%)まで NG 0 で止めた。残りは [未]。様式の変更は注記の文と見出しの下の 1 行だけで、check-pr が読む節(変更の概要・作成を指示した者・リスク区分・トレーラ)は変えていない [読]。議長の全量で確かめてほしい。
- `test-edition-end.mjs`: 109 件一致 [実行](A1・C2 の追加 3 件を含む)。
- `test-ship-evidence-steps`・`test-evidence-manifest`・`test-seeded-error-scan`・`test-adoption`(123 件)・`test-init-g5`(208 件)・`test-claude-md-resident`: 通過 [実行]。
- 全量の `npm run check` は流していない(議長が push の前に行う)。

## 確かめていないこと
- GitHub 上での実行(ジョブの要約・PR のコメントの見え方)。
- 本体の `test:fields`・`lint:refs`・`template:kb` の再生成の要否(規則データは変えていないので、`template:kb` は要らない見込み)。
- `CLAUDE.md` を持つ採用者の既存のリポジトリで、CR-124 の追加が照合に与える影響(`check-process-rules.mjs` は追加の規則を欠落として落とす。本標準側の更新の取り込みの手引きに書く必要があるかは議長の判断)。

## 本体の担当へ渡す点
- IMPL-1112(切り替え。state を delivered へ)・B7 の IMPL-1062(「欄への導出は未実装」の note)・`integrated.yaml:630` などの「運用メトリクス」は本体の側。
- 見本の `CLAUDE.md` に 1 行足したので、本体の `template` ポインタを進めたとき、`claude-md-resident.json` の規則数(121)を引く本体側の記述があれば合わせる。
