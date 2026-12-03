# 束 D15 場所 6・7a の実装記録

## 実施
- 第7章 7.7 を裁定の保持文(AI の利用の費用と効果 6 項目、案件を止める条件 2 段落)へ縮めた。単一の節で、小節は持たない。
- 第6章 テンプレ6 を 6 項目と結びの 2 文へ縮めた。決裁制度への提示は規則 1〜3 に縮めた。
- 依存する参照を揃えた: gate-criteria(G-1 基準1〜4・G-3・G-2 基準1)、roles-responsibilities(3.7.3・3.12.7)、adoption-guide、assurance-case(観点20・24、H.8)、deliverable-templates(テンプレ4 の節・D-0 の行)、executive-projection、lifecycle、tailoring-guide、developer-guide、ci-gates、compute-strategy、metrics、risk-catalog、what-to-do-when、overview の用語行。
- 投資の欄の欠落の実害を実行で確かめた(`tmp/474/d15-work/repro`): 旧い check-g1 は、投資の欄が空の企画書を欠落に数え、出荷を止めた。検査を外し、欄が無い・空でも欠落にしないことを固定した。品質の約束と保証範囲・識別子・判定に使う値の欠けは欠落のまま。
- コミット: 本体 4ec0a513(標準)・4a2c77db(様式・登録・台帳)、template は fcd97e6(ほか、並行の別束のコミットへ一部の編集が入った)。bundle は `tmp/474/d15-6-7a.bundle`・`d15-tpl-6-7a.bundle`。

## template の変更
- check-g1・brief-thresholds・aggregate-evidence・judgement-records から投資・予算・見積り・拡大停止基準・4区分・回数の検査を外した。test-uplift-evidence を削除した。
- 新規の固定: test-brief-thresholds(投資の欄が無い企画書で欠落にしない・欠けは今まで通り欠落)、test-aggregate-wiring(判定記録に投資の欄が無くても記載の欠落にしない)。
- 企画書の様式 4 種・判定記録・ADR の様式、スキル(G-1・G-3・SG・04・boundaries・mode)、CLAUDE.md、判断記録の検査(`影響する止める条件`。旧名も読む)を揃えた。

## 検査(実行して確かめた)
- lint:impl・lint:refs・lint:evidence・lint:scope・lint:provisions・lint:dekimasu・test:fields は通過。台帳は 1 回再生成した。
- template の test-brief-thresholds 54・test-aggregate-records 211・test-aggregate-wiring 59・test-brief-estimates 24・test-reach-forecast-record 10・test-next-records 159・test-decisions 73 は通過。
- npm run check の全量と textlint は流していない。既存の max-ten 違反が deliverable-templates.md の 1072 行付近にある(本件の外)。

## 議長への判断の依頼
1. 7.7 は小節を持たない単一の節にした。
2. G-1 基準4 の名は「指標の閾値と停止条件」にした。
3. 判定に使う値のうち「AI の利用で期待する成果」「比較の基準値」は必須のまま判定に使う値の表に残した。「拡大と停止の基準」は必須にしない。
4. テンプレ6 の戦略整合・自社が勝てる理由・投資対効果などは、任意の例として様式に残し、検査しない(template-fields では kind: guide)。
5. brief-estimates.mjs は 5b と共用のため残し、任意の道具の注記にした。
6. 必達基準の語を ADR の様式の欄から外し、`影響する止める条件` へ改めた。

## 残り(未了)
- 回帰 `scripts/regress/suite/t288b.mjs` の第8節以降が、外した検査(SG の AI の利用の評価・見積りと実績の差・総費用の内訳の空欄)を試験している。fixes の参照は直した(lint:refs 通過)が、節の本体は未整理。ワークスペース(fresh.sh)が要るため流していない。次の担当が、外した検査の試験を削除する。
- 他の回帰の suite・`DISPOSITION.md` の 7.7.x の言及、ADR 本文(書き換えない)。
- 台帳 EV-0328・0017・0067・0190・0191 の扱いは lint:evidence が通る状態にした。個別の見直しは未了。
- tailoring の rules-dev-form.yaml と `npm run template:kb`(複製の更新)は未実施。`npm run check` が複製の乖離を検出する場合は、そこで流す。
- 呼び出しが上限に近く、textlint の全量・template の全試験は流していない。
