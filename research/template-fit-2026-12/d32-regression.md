# 束 D32 push 前の回帰(d32-regression)

## 環境

- WSL(Ubuntu-24.04、Linux ファイルシステム上の LF の写し、core.autocrlf=false)、node v26.13.1、`GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null`、`npm ci`
- 写しの作り方は 9b-regression-d31.md のとおり(Windows 側で `--no-checkout` の clone を作り、WSL へ clone。template は本体の `template/` へ置いた)
- 1 巡目: 本体 62aa64e3、template ea28733
- 最終: 本体 2ae808d8(試験の一覧の読み方の直しを含む)、template 1997d6c。写しへは template の 1997d6c と test-template-suite.mjs を反映して流した
- 実行は 2026-12-16。時計に依る偽の失敗はなし(TZ は既定と UTC の 2 通り)

## 結果

| 実行 | 1 巡目 | 最終 |
| --- | --- | --- |
| `npm run check` | 1(test:template-suite で停止) | 0 |
| `TZ=UTC npm run check` | 1 | 0 |
| `npm run build` | 0 | 0 |

(1 巡目の UTC は同じ停止を確かめただけで、独立には流していない。2 巡目の途中に test-handover-items で 1 件落ちた経過を含む)

## 失敗と直し

1. test:template-suite が、template の `scripts/gate/test-*.mjs` の全部(約 80 本)を「一覧に無い」と報告した。原因は束 D32 の template の変更(ffa6fa6)で、gate-g5.yml の contract ジョブの試験の手順へ `if: steps.scope.outputs.selftest == 'true'`(PR での絞り込み)が付いたこと。本体の `scripts/test-template-suite.mjs` が「if を持たない手順」だけを一覧に数えていた。直し: if が当該の絞り込みの式だけの手順も数えるようにした(本体 649c889a、3 行)。親は絞らず全部流す方針(突合 X-13 の理由)は保つ
2. 直した後、template の `scripts/gate/test-handover-items.mjs` の静的確認が 1 件落ちた。正規表現が `- run: node ...` の連なりを前提にしており、if の行が挟まる形に合わない。直し: 行頭の `- ` を省略可に、行全体の一致へ緩めた(template 1997d6c、本体の参照 2ae808d8)。bundle は `E:/Github/process-compass/tmp/d32/template-reg.bundle`
3. 規範の文・実装マーク・台帳は変えていない

## 残したもの

- なし。判断の要る失敗、束の外の失敗は出なかった
- 注意: WSL の写しは origin/main を持たないため、lint:impl の「棚卸し済みの節を戻していないかの確認」は限界の表示のまま通った(束 D30・D31 と同じ)
- 注意: 1 の直しは、本体側の試験の一覧の読み方を束の変更へ合わせたもの。「if を持つ手順は親で流れない」という旧い理由づけが、絞り込みの if に限って当てはまらなくなったことを、議長が確かめてほしい
