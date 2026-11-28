# 実装マーク 19 件の template 実物との照合(事実のみ・裁定なし)

確かめた日: 2026-11-29。対象: `template/`(作業ツリーの版)。マークの全文は `tmp/d9/marks.txt`。
判定の 3 値: 実装あり・実機未確認 / 一部実装 / 実装なし。

| 識別子 | 規定の要旨 | template の該当 | 判定 | 根拠 |
| --- | --- | --- | --- | --- |
| IMPL-0492 | AI レビューの入力の記録を、確認の時点まで取り出せる形で残す | `.github/workflows/record-copy.yml`(承認レビューの reviews・checks.gate_g5 だけを写す。ai-review の語・成果物の取得は無い) | 実装なし | 写す欄は pr・reviews・author・checks.gate_g5 などで、AI レビューの入力の記録を写す処理が無い。注記と一致 |
| IMPL-0479 | 1 つの構成で複数アダプタを回す(第 2 段) | `process.config.json` 6 行目 `"adapters": { "stack": "none" }`(単一値)。`scripts/gate/stack-coverage.mjs`・`coverage-check.mjs`(none の手書き stacks のみ) | 実装なし | 追加の欄・スタックごとの並列の段は無い。複数スタックは none の手書き stacks で受ける形のみ(注記どおり)。`preflight.mjs` 283 行も「構成のアダプタは 1 つ」と出す |
| IMPL-0460 | 別アカウントの承認レビューを基底から読む判定が成立させる | `.github/workflows/gate-g5-base.yml`、`scripts/gate/check-pr.mjs`、試験 `test-performer-account.mjs`・`test-base-judge-workflow.mjs` | 実装あり・実機未確認 | 照合の機械の部分とワークフローの結線があり試験もある。別アカウント・フォーク・CODEOWNERS のホスティング上の確認は残る |
| IMPL-1072 | S2: 承認数 0 のルールセットと、範囲の中の PR にだけ承認を求める gate-g5-base | `check-pr.mjs` 1383 行 `PRE_READ_ROWS`・2472〜2772 行(範囲の判定・集約)。試験 `test-deferred-review.mjs`・`test-base-judge-workflow.mjs`・`test-control-approval.mjs` | 実装あり・実機未確認 | 範囲の各行の当たりと外れ、範囲の中は承認が無ければ落ち外は求めない判定を fixture で試験している(`test-deferred-review.mjs` の冒頭に記載)。ルールセット適用のホスティング確認は残る |
| IMPL-1073 | 形骸化の検知で止めた委任の種類の規則の範囲を「人が読む範囲」へ入れる | `check-pr.mjs` `PRE_READ_ROWS`(行は risk・risk-unknown・core・core-undeclared・decision・control・spec・dependency・test-weakened・task-dependency・unevaluated の 11 種)。`autonomy.mjs`(停止の判定)と PR の検査の間の受け渡しは無い | 実装なし | 委任の停止(`autonomy.mjs` の stops)を `PRE_READ_ROWS` へ渡す行・判定が無い。注記どおり |
| IMPL-1074 | 同じ Spec: の連続変更を累積の差分で読む「組」の機械の判定 | `scripts/gate/aggregate-evidence.mjs`(Spec: は 1274・1636・2804・3777・6221 行で件数・G-4 の要否に使うのみ)、`.github/workflows/ship-evidence.yml` | 実装なし | 「連続・すべて範囲の外・規模の基準値以下」で組を作る判定が無い。規模の基準値の未定義で開かない向きの判定も無い |
| IMPL-1064 | S1: 承認数 0 のルールセットと、コア機能に触れる PR にだけ承認を求める gate-g5-base | `check-pr.mjs` 1659 行付近(承認をコア機能のパスで掛ける)。試験 `test-control-approval.mjs`・`test-base-judge-workflow.mjs` | 実装あり・実機未確認 | 検査の側は実装と試験がある(注記が「試験用リポジトリで確かめた」と書く部分)。ホスティングの受け付け・実際の取り込みの確認は残る |
| IMPL-1067 | 委任のマージの経路が有効なとき、委任の PR を同時保有数から除く(催促からは除かない) | `scripts/gate/review-queue.mjs` 170〜173 行 `excludeDelegated`、`.github/workflows/review-queue-control.yml` 61〜62 行 `DELEGATED_MERGE_ENABLED`。試験 `test-review-queue.mjs` | 実装あり・実機未確認 | 有効なときだけ除く分岐と試験がある。失敗した委任 PR が別の所で見えるかは実機未確認 |
| IMPL-1063 | 一般の案件の事故の警告と、定めていない値・働いていない検知の名を委任の判定の注記へ出す | `scripts/gate/autonomy.mjs`(316〜363 行 事故の警告の分岐、522〜527 行 警告のまとめ、539 行 `incidentCountText`)、`delegation.mjs` 376 行、`check-delegation.mjs` 103〜106 行(「警告(判定は変えていません)」)。試験 `test-check-delegation.mjs`・`test-defect-stages.mjs` | 一部実装 | あり: 警告の分岐(strictIncident でない案件で警告)・件数(`incidentCountText`)・解決済みで消えること(350 行)・台帳が無くても止めない(338 行)・定めていない値と働いていない検知の名のまとめ(520〜527 行)。無し: (a) 次の一手の件数が変わったときだけの強調(「強調」の語・前回との比較なし)、(b) 解決済みの事故の発生日から解決の日までの件数の開示(350 行は解決済みを除く)、(c) 台帳の「原因の変更」のパスで件数を絞ること(539 行の注記どおり読まず種類の範囲全体)、(d) G-5 の出力の「その所に触れる PR」の 1 行(`g5-aggregate.mjs`・`g5-local.mjs`・`gate-g5.yml` に該当なし)。4 点とも注記どおりいまも無い |
| IMPL-0026 | 委任の該当を機械の規則で判定し、AI の確認を承認にしない | `scripts/gate/delegation.mjs`、`check-delegation.mjs`、`.github/workflows/delegation.yml`。試験 `test-check-delegation.mjs`・`test-delegation-wiring.mjs` | 実装あり・実機未確認 | 判定・必須でないステータス・マージの実行(既定で無効、`vars.DELEGATED_MERGE_ENABLED` と Environment `delegated-merge` が揃うときだけ)が実装され、試験がある。該当する側とマージは実機未確認 |
| IMPL-0235 | 要求事項 1〜6 を delegation.yml と check-delegation.mjs が実装する | 同上(`delegation.yml` 108〜110 行 マージのジョブの条件) | 実装あり・実機未確認 | 注記が挙げる実装と試験(`test-check-delegation.mjs`)が実在する。PAT を要するマージは未確認 |
| IMPL-1034 | モデルの識別子と版を実行記録から自動で記録する | `scripts/gate/agent-run-record.mjs`(`.githooks/commit-msg` が Agent-Run・Agent-Assets を足す。10 行) | 実装なし | 自動で付くのは実行の識別子と資産の版のみ。モデルの識別子を導出して記録する処理(「model」の語)が無い |
| IMPL-0487 | テストだけの変更で失敗が解消したことを確かめる | `check-pr.mjs`・`self-heal.mjs` を検索。該当する処理なし | 実装なし | push ごとの検査の結論を読んで失敗の解消を確かめる処理も、基底の版のテストを変更後のコードで流す処理も無い |
| IMPL-0200 | 計画の対象のパスの外への書き込みをフックで拒否する | `template/.claude/hooks/guard-write.mjs`(強制層・自己修正ロック中のテストだけを遮断)、`.claude/hooks/` は guard-bash・guard-write の 2 つ。`.claude/guard.json` | 実装なし | 実装計画の対象のパスを読んで外を拒否する処理が無い。遮断は protectedPatterns と自己修正ロックのみ(`test-guard-write.mjs` もその範囲) |
| IMPL-0464 | AI レビューのフォーク・実モデル・定義変更の実機の確認 | `.github/workflows/ai-review.yml` 34・96〜102 行(`aiReview.allowForks`、既定でフォークの PR で AI の手順を動かさない)。試験 `test-base-judge-workflow.mjs`(ai-review.yml を読む) | 実装あり・実機未確認 | allowForks の分岐と 2 ジョブの定義がある。実機の確認は注記のとおり未了 |
| IMPL-0324 | G-8 で実環境の統制を機械が読み直し、乖離を検出の層として出す | `ship-evidence.yml`(gh は run の取り込みと PR の記録の読みのみ)、`aggregate-evidence.mjs` 4949 行(採用者が実環境の gh で確かめた `docs/adoption-trial/env-check.json` を読む) | 実装なし | 集約は env-check の記録を写して表示するだけで、Actions の設定や Environment を gh で読み直す処理が無い |
| IMPL-0340 | 所有する組織が指名した者の同意の照合 | `check-pr.mjs` 2671 行(CODEOWNERS の所有者の形の検査)、`gate-g5-base.yml` | 実装なし | 同意の記録を求め照合する処理が無い(指名した者を構成へ写していない)。AI維持管理者の承認の照合(IMPL-0456 側)のみ |
| IMPL-0468 | 開いている PR の判定記録を実環境で読む(next.mjs --pickup) | `scripts/gate/next.mjs` 485〜492 行 `--pickup`(`state:ready-to-merge`・`state:qm-blocked`)。試験 `test-next-records.mjs`(`--offline` と模擬の写し) | 実装あり・実機未確認 | 読み出しの実装と試験(模擬)がある。承認の失効の読みは実機未確認 |
| IMPL-0145 | 強制層の検査の棚卸しの入力を一覧に出す | `scripts/gate/enforcement-inventory.mjs`、`scripts/gate/test-enforcement-inventory.mjs`。`.github/workflows/gate-g5.yml` 263 行で試験を実行 | 実装あり・実機未確認 | 実装と試験が実在し gate-g5 から結線されている。保持期間の後も実行の記録が読めるかが未確認(注記は check=manual のまま置く) |

## 食い違い

食い違いなし。19 件とも、注記が述べる template の実装の有無は実物と合っている。

補足(食い違いではない事実):
- IMPL-0460 と IMPL-1072 は、注記が「実機で確かめていない」と書く範囲と実物(試験が fixture・模擬だけで、ホスティングを使う試験は無い)が合う。
- IMPL-0479 は「第 2 段」が無いことを注記が述べる。template に stacks はあるが none の手書きの要素に限られる(注記も同じ)。
- IMPL-0200 は `guard-write.mjs` に「書き込みの遮断」はあるが、規定の対象(計画の対象のパス)とは別の範囲(強制層・自己修正ロック)である。
