# 72 独立の突合 2 巡目(70)の直し(#488。2026-12-16)

裁定は 71。3 巡目は行わない。

## 直した所在

- H-1: 議長の裁定 (a) のとおり。出口を「同じコミットの取り込みを契機とする実行の再実行、または、それが走る新しいコミットを出荷の対象にする(手動の起動は数えない)」へ。所在は gate-criteria.md の G-7 の箇条(PR を経ないコミットの G-5)・IMPL-1128 の note(末尾の重複も消した。L-1)、template の aggregate-evidence.mjs `defaultPushG5GapText`。test-g5-missing.mjs の「実行が無い」の組を、再実行と新しいコミットの道を示し、「手動の起動・再実行を含む」を含まないことの確認へ直した
- M-1: aggregate-evidence.mjs `controlDirectSummary` の欠落の文へ「台帳の行は PR で入れ、本人のアカウントのレビューを付ける(直接の push で入れた行は帰属を確かめられず対応づかない)」を足した。README は変えていない(裁定)
- L-2: 保証の開示の「例外承認で解いた」を、`direct` の disposition が exception のコミット数へ(aggregate-evidence.mjs)
- L-5: IMPL-1129 の target を evidence-aggregation へ(台帳を再生成)
- L-6: check-pr.mjs の `matchAnyCI =(` を `= (` へ

## 開示で閉じたもの(IMPL-1127 の note。gate-criteria.md)

- M-1 の通る側: 通しの試験は足していない。note に「1名の体制の通る側は、対応づけを差し替えた単体でだけ確かめた(実物の対応づけの通しは無い)」と書いた(既存の偽のホスティングでは、行を PR から入れる経路の足場が要り、この回では足さなかった)
- L-3: 「項目5 には台帳の行として載り、解いた変更の一覧は項目1 の行に出す」
- L-4: 「境は PR と同じで、更新の前の未出荷の直接の変更も数える」

## 試験

- WSL(native clone、node 26)で control-approval 94/94・direct-commit-rules 47・g5-missing・aggregate-records・aggregate-wiring・aggregate-drift・check-pr・env-check・handover-items・material-attribution・ship-evidence-steps・enforcement-inventory・approval-pace・push-trigger・exception-expiry・license-scan がすべて通過
- 本体: impl:write・evidence:write・lint:impl・lint:evidence・lint:refs・textlint(gate-criteria.md)通過、impl:issues は 0 件
