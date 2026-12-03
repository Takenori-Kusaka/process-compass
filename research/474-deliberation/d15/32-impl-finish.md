# 束 D15 仕上げの記録

## 直した所
- 回帰 t288b: 第8節(SG の判定記録の「AI の利用の評価」「見積りと実績の差」)を、節が無い・総費用の内訳が空欄でも欠落にしない固定へ変えた。第1節の check-g1 の「総費用の区分の空欄」の検出を外した。t288/lib288/lib-r3 の企画書の行の置換から「AI の利用の拡大と停止の基準」を外し、t288 の未記入の行の数を 7 から 6 に
- DISPOSITION.md の 7.7.8 を外した。template-fields.yaml の 7.7.8・7.7.9 の引用を外した
- rules-dev-form.yaml の「契約額を見積りの幅の上側として扱わない」を外し、template:kb を再生成。check-gate-criteria --write で判定基準の複製(integrated.yaml)を更新(G-1 基準1・G-4 基準4)。check-template-drift の SHARED_TERMS からテンプレ6 の 3 語(代替手段・効果が出ない条件)を外した(標準が欄を定めなくなったため。見本には任意の例として残る)
- template: /pit の節「フロー」を、テンプレート独自の任意の表示で欠落でない旨に。G-1 のスキルの「観点1・2 が空欄なら差し戻す」「基準1 は投資対効果の3欄」を、任意の欄・組織の投資の基準へ。06 の 4 版と artifact スキルの 7.7.4・7.7.9 の引用を除いた。next.mjs の 2.10.5 の引用、test-brief-estimates の 7.7.9 を除いた
- roles-responsibilities の 7.7.4 の 2 か所を、残した 7.7 に合わせた。deliverable-templates の max-ten を分割

## 回帰の期待値で変わる行(更新済み)
- t288.txt 65: 「…AI の3行を未記入として出す」→「…AI の2行…」
- t288b.txt 35: check-g1 の識別子の重複(総費用の区分の空欄は欠落にしない)
- t288b.txt 64: 「SG の判定記録に…の節が無くても欠落にしない」(旧 64 と 67 を統合)、66: 「…総費用の内訳が空欄でも欠落にしない」、67 を削除
- 全量は未実行(議長が WSL で流す)

## EV
- 0328・0017・0190・0191 は本文に枠が無い(既に引かれている)。0067(6条件)は 7.7 と無関係で残す。7.7 の 0194・0074 は残した 7.7 の 4・5・1 に掛かり、番号が合うので残す。lifecycle 2.10 に枠は無い

## 残した語と理由
- 「担保水準」(template の check-pr・config・generate-profile・G-5・settings.md)と CLAUDE.md の「分割しすぎない」: テンプレート独自の見本の道具。標準の定めと名乗らない
- 「必達基準」: check-decisions の旧名の読み取りと generate-profile の注釈(旧名も読む互換)
- 「到達の見込み」「85 パーセンタイル」: next.mjs・test-flow-observation 等の任意の道具(5b が注記済み)
- src/data/impl-inventory(-baseline)・issue-index.tsv: 凍結・履歴

## 検査
- 通過: lint:refs・impl・evidence・scope・provisions・dekimasu・tone・citations・sources・test:fields・test:template・test:criteria・lint:ci・skills・figures・brand・test:engine・impl・plan-issues・ci-wiring・edition ほか。textlint(変えた md 26 本)0 エラー。台帳 3 種を再生成
- template の全試験: 末尾に記す
- template の全試験(scripts/gate と scripts/*/ の test-*.mjs。test-check-pr を除く): FAIL 無し(node 26)
- test-check-pr: この環境(Windows)では 1 場面ごとが遅く、300 秒で打ち切られる(24 場面で止めた)。場面 335 は 5b・3 の担当が通した。今回 check-pr.mjs は触っていない。議長が WSL で流す
