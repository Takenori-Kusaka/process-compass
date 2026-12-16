# 束 D32 独立の突合 1 巡目の所見の修正(2026-12-16)

裁定は `d32-ruling-supplement.md` §7。template のコミットは項目ごと(bundle は `tmp/d32/template-fix-*.bundle`)。

| 所見 | 直した所在 | 試験 |
| --- | --- | --- |
| H-1 | template README.md(失うもの)・aggregate-evidence.mjs(保証の開示の行)から「G-5 の成功を求める」を外し、「直接の push のコミットの G-5 の結果は集約が求めない」と開示。補い §4.2 に訂正の注 | test-control-approval |
| H-2 | aggregate-evidence.mjs: `controlDirectChanges` を足し、PR を経ずに統制の設定へ触れたコミットを、統制の設定の変更の承認の行へ件数と一覧で出す(判定は既存の controlTouchedBetween。失敗にしない)。README・rulesets/README.md の失うものへ「出荷の時点でも承認を照らさない」を足した | test-control-approval 75/75(1 件足した)、test-aggregate-records 212 |
| H-3 | 本体 overview.md の IMPL-0123 の note を、既定で照らす範囲と omit は理由だけに直した。impl:write 済み | lint:impl・test:impl 59・lint:refs |
| H-4・M-1 | claude-md-resident.mjs(tierOf・missingResident)・claude-md-resident.json。下の洗いの結果 | test-claude-md-resident(2 件足した)、test-init-g5 214 |
| M-2 | adoption-trial.mjs: 判定を PR の規則・必須チェック・non_fast_forward・deletion の有無で行う。旧い checks-only は「直接の push は必須チェックで拒まれる(旧い checks-only)」と出す。docs/template-update.md に旧い checks-only の置き直しを 1 項足した | test-env-check 74(WSL・node 22。2 件足し 1 件の入力を直した) |
| M-3 | 本体 seeded-error-safety.md の EV-0345 の対象・差し替え条件を既定の挙動へ。evidence:write 済み | textlint |
| M-4 | implement の SKILL.md・reference/commit.md を「PR を経ずに既定ブランチへ入れるとき(1〜2名の既定の checks-only など)」へ | なし(文言) |
| L-1 | CODEOWNERS・_go-stmt-lines/main.go のコメントの番号を外した(`scripts/vendor/tailoring-engine.mjs` の複製のコメントに番号が残る。正本は本体 `src/lib` のため触れていない。議長の判断を要す) | なし |
| L-2 | project-management.md を checks-only-pr.json へ | textlint |
| L-3 | check-process-rules の通知を「一覧の規則 116 件のうち 100 件を照合し、16 件は照らしていません」へ | 実行で確認 |
| L-4 | self-test-scope.mjs: self-test-paths.json と self-test-scope.mjs に触れる変更は集合に依らず常に実行(判定のコードに固定) | test-push-trigger 34/34(1 件足した) |
| L-5 | 量は下 | test-d0-approval 15 |
| L-6 | templates/00-d0-governance.md の注記を「check-d0 が記入の案内として出す。G-1 で D-0 を読む承認者が確かめる」へ | test-d0-approval |

## 常駐の階層(H-4・M-1)

既定で照らす階層は、(1) `[機械]` の印の無い行、(2) `[機械]` 一部の行、(3) json の `floorBy: presence` を持つ規則、(4) `floorBy: approval` を持つ CR-106。新しい検査の種類は足していない(`floorBy` は一覧の規則の明示の印)。

(2) で floor へ移った行: CR-019(受入基準の確定)・CR-095(承認・マージ等)。extended は 22 → 20 件、うち 4 件が floorBy で既定でも照らされる。照合する規則は 94 → 100 件(116 件中)。

本体の `target=claude-md-resident check=presence` のマーク 41 件を、規則の核との語の重なり(3 文字の組)で機械的に当て、指す規則の階層を確かめた。結果:

| マーク | 規則 | 階層 |
| --- | --- | --- |
| IMPL-0185 | CR-019 | (2) で floor |
| IMPL-0004・IMPL-0146 | CR-053 | extended → floorBy presence |
| IMPL-0229 | CR-107 | extended → floorBy presence |
| IMPL-0074(自ら解除しない) | CR-057(停止はCR-058 で floor) | extended → floorBy presence |
| (4) ADR-0296 の担い手 | CR-106 | extended → floorBy approval |
| 上記以外の 36 件(IMPL-0007・0012・0014・0015・0017・0019・0021・0024・0030・0031・0153・0154・0158・0180・0186・0188・0189・0206・0208・0221・0223・0224・0251・0257・0282・0330・0332・0398・0404・0491・0966・0967・0984・1050・1078・1084) | CR-008〜CR-123 の floor の規則 | すでに floor |

IMPL-0491 は CR-102(floor)を指す。語の重なりが 0.3 未満の対応(IMPL-0014・0021・0180 ほか)は、note の本文で指す節を読んで確かめた。語の重なりによる当ては判定の補助で、読み違いの余地は残る(見込み)。

## 量(手引き・案内。git の blob のバイト数。起点 origin/main → main)

対象: README.md・docs/template-update.md・CLAUDE.md・AGENTS.md・.github/rulesets/README.md・.claude/skills/**/*.md。

- 合計: 841,561 → 833,061(-8,500。graft の削除 -6,731 を含む。除くと -1,769)
- README.md + docs/template-update.md: 196,377 → 197,130(+753)。外部の道具の案内の節を削り(-348)、旧い checks-only の項を足した
- rulesets/README.md: 29,716 → 30,844(+1,128)。process-init +541・settings.md +578・G-3 +151 は未削減
- implement/SKILL.md + commit.md: 29,525 → 26,373(-3,152)。CLAUDE.md: -1,476

ファイルごとの増分を 0 以下には揃えていない。合計は 0 以下で、増えたファイル(README 群・rulesets/README・process-init・settings・G-3 の +3,544)は、同じ手引き・案内の implement・CLAUDE.md・AGENTS.md の削減(-4,987)で相殺される。群ごとの相殺が要るなら議長が裁定する。
