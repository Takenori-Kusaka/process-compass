# 99 束 D31 の試走で見つけた不具合の直し(96 §5・89 §5)

実施: 2026-12-16。template は `d31/template` のローカルの main(押していない)。退避の bundle は `E:/Github/process-compass/tmp/d31/template-*.bundle`。

| 不具合 | 直した所在 | template のコミット | 流した試験 | 残したもの |
| --- | --- | --- | --- | --- |
| 1 `seeded-error-scan --help` が走査して記録を上書きする | `scripts/gate/seeded-error-scan.mjs` に `usageGuard`(受け付ける引数 `--from --to --ledger --out` 以外は終了 2)。同じ取りこぼしの 7 本(`license-scan-record`・`dependency-diff`・`dependency-provenance`・`coverage-check`・`ai-review-record`・`evidence-manifest`・`mutation-pr-context`)にも `--help` を足した。`e2e-fixture`・`template-copy` は試験の補助で、人が呼ばないので対象外 | 9e81a1d | test-usage(30 本の --help と、走査の --help・知らない引数が記録を書かない場面を追加)・test-seeded-error-scan・test-license-scan・test-dependency-diff・test-evidence-manifest・test-coverage-scope・test-ship-evidence-steps・test-adapter・test-stack-coverage・test-init-g5(いずれも通過。試験が検査を一部だけ写す場面へ usage.mjs の写しを足した) | 知らない引数で止める(`known`)のは走査だけ。ほかの 7 本は `--help` だけを受け、ほかの引数は従来どおり |
| 2 走査の作り方の案内が集約の範囲と合わない | 9e574c0 で `/pit` の注記は走査の作り方の命令を外していた。残る 2 か所を直した: `scripts/gate/ship-records.mjs` の注記へ「手元で作るなら集約と同じ `--from`・`--to`」、`adoption-trial.md` 18 項の命令を `--from <起点> --to <終点>`(集約と同じ範囲)に | f16487e | test-next-records | 量は +約 45 字・−約 15 字で、同じだけは引けなかった(1 か所の案内を範囲の引数の分だけ足した)。束6 の縮約で相殺する |
| 3 節7 の有事の決定者が `/pit` の一覧に出ない | `scripts/gate/ship-records.mjs` の `missingShipRecordsNote` に `emergencyMissing` を足し、`next.mjs` が集約と同じ `continuityState(...).emergencyMissing` を渡す(条件は G-4 の通過後だけ。G-7 が省略でも集約は欠落にするので出す)。`check-d0` の警告は変えない | 5ed6c11 | test-next-records(170 件。記録が揃っていても空欄を出す・G-7 省略でも出す・埋まっていれば足さない を追加)・test-aggregate-records・test-aggregate-drift | 1 行の形は保つ(未作成の記録と空欄を同じ行へ連ねる)。D-0 の読み取りに失敗したときは空欄を出さない(組織継続の注記が別に出る) |
| 4 `check-g1` が残る欠けを 1 件に畳む | `scripts/gate/check-g1.mjs` の `undecided` の文へ「残る欠け N 件」と番号つきの一覧を出した。止める条件は変えない | 7c4bfd5 | test-brief-thresholds(55 件。件数と番号の確認を追加) | 欠けが 1 件でも「1 件」と出る。件数は欄ごとでなく検査の文ごと |
| 5 `spec-lint --gate G-2` の置き場 | 変更なし。`/gate` の `gates/G-2.md` の 10・36 行に `--gate G-2 specs/F-NNN` が既にある | なし | — | 置き場が書いてある。引数なしで止まったのは試走で手引きを読まなかったため(推) |

回帰の全量は流していない。最後に `test-aggregate-wiring`(76 件通過、約 4 分)・`test-aggregate-records`(212 件)・`test-aggregate-drift`(31 件)を流した。

裁定と食い違う事実: なし。
