# #480 template 実装 D(集約の検査。2026-12-09)

## 変えたファイル(template/)

- `scripts/gate/config.mjs`: `LEDGER_COLUMNS` に `symptom: ['顕在化の兆候']` を足し、`parseLedger` の行に `symptom` を持たせた(見出しの無い旧い形式は null)
- `scripts/gate/aggregate-evidence.mjs`: `comprehensionGapGaps(rows)` を足し(`inputRecordGaps` の隣)、`gaps.push(...controlApproval.gaps)` の直後で呼ぶ。G-7 の状態の条件(`!period && g7 != omitted`)の外
- `scripts/gate/test-aggregate-records.mjs`: 単体の対(`:ng` 4・`:ok` 3)
- `scripts/gate/test-aggregate-wiring.mjs`: 集約の結線の対(G-7 を `omitted` にした構成で、欠けは欠落・status 1、そろえば欠落なし)

## 実装した統制(IMPL-1116)

- 対象: 区分「負債」で対象の先頭が `理解の空白:` の行
- 見るもの: 顕在化の兆候が記入あり。状態が `返却済…` なら通る。`未返却…` なら受容した理由と返却の目安が記入あり。それ以外の状態(検討中など)は欠落。見立ての妥当さと挙げ漏れは見ない
- G-7 を省く構成でも欠落になる(結線の試験で固定)
- 試験は既存の `test-aggregate-records.mjs`(g5-local の contract とワークフロー gate-g5.yml が既に実行)と `test-aggregate-wiring.mjs`(同ワークフロー)に足したので、結線の追加は不要

## 実装しなかった統制(理由)

- IMPL-1117(委託の切替・委託先の交代の判別): 変化点の記録(changeLog)の行の種類は任免・緩める・名簿の表記の変更・厳しくする・未達の発生で、委託の切替を決定可能に見分ける値が無い。`manual` へ下げた
- IMPL-1124(持ち越し件数を項目5 へ): 台帳に記録の日の欄が無く(日付の列を置かない)、区切りの日も D-0 の表に無い。「前の区切りより前」を決定可能に定められない。`manual` へ下げ、確かめ方を note に書いた
- IMPL-1121(区切りに当たる出荷で D-0 の記録が在るか): 区切りを機械が読める値で宣言する欄が構成にも D-0 にも無い(表の「区切り」列は自由記述)。区切りに当たる出荷を決められないので実装しない。`presence`・undelivered のまま、理由を note に書いた
- IMPL-1122・1118〜1120・1123・1125・1126: 範囲外のまま(manual・judge・adopter)。変更なし

## IMPL の state の改め

- IMPL-1116: delivered(check=machine、test=`template/scripts/gate/test-aggregate-records.mjs`)。note の「影響の欄」を「顕在化の兆候の欄」へ改めた
- IMPL-1115: delivered(check=presence)。実装 C で D-0 に表を置いたが state が未更新だったため、ここで上げた。`test:fields` が通る
- IMPL-1117・1124: machine から manual へ(undelivered のまま、理由を note に記載)
- IMPL-1121: undelivered のまま、理由を note に追記
- 台帳(implementation-ledger.md)は `npm run impl:write` で再生成

## 試験の結果(出力は要約の行)

- `test-aggregate-records.mjs`: 212 件一致。`test-aggregate-wiring.mjs`: 全 70 件通過(新規 2 件を含む)
- `test-exception-expiry.mjs` 99/99、`test-aggregate-drift.mjs` 31 件一致(`parseLedger` の変更の影響を見た)
- 本体 `lint:impl` 0、`test:fields` 0。node は 26
- 時計に依存する偽の失敗は出ていない

## コミット

- template(push していない。bundle: `E:/Github/process-compass/tmp/480/template-d.bundle`、origin/main..main)
  - `d020495` 集約: 理解の空白の行の判断の欠けを記載の欠落にする
  - `960fe5d` chore: 知識ベースの複製を更新する(commit の識別子のみ)
- 本体: template の参照を進めるコミットと IMPL・台帳の改めを1つにまとめた(ハッシュは git log)

## 注意

- 作業中、Bash の heredoc 経由の Python で `\n` が実際の改行になり、試験ファイルが壊れた(メモリの既知の罠)。Edit で直し、`node --check` と試験の実行で確認済み
