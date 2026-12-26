# 40 実装の記録(束 E1: #496・#498・#499・#500。2026-12-26)

## コミット

- template(ブランチ e1。push していない。bundle は E:/Github/process-compass/tmp/e1/template-e1.bundle)
  - e026d47(#496・#498)/ 48040a8(#499)/ b88d016(#500)/ c12526e(#496 の追加。下の「裁定から外れた所」)
- 本体: gate-criteria.md の 1 文と IMPL-0477 の note、台帳の再生成。submodule の参照は進めていない

## 変えたファイル

- #496: scripts/gate/template-copy.mjs、test-template-copy.mjs、self-test-paths.json(--write で再生成。記録の置き場の配る 4 件が増えた)
- #498: coverage-check.mjs、stack-coverage.mjs(順序を exclusionFor に置く)、check-pr.mjs(NOTICE)、test-coverage-scope.mjs
- #499: .github/actions-policy.json(新規)、.github/rulesets/README.md、README.md、process-init の SKILL.md、docs/template-update.md(30 節。#498・#500・#496 の説明も含む)、adoption-trial.mjs、test-env-check.mjs、test-base-judge-workflow.mjs(雛形とワークフローの一致)
- #500: check-pr.mjs(lastParagraph・hostedTrailers)、aggregate-evidence.mjs、period-needed.mjs、post-hoc-confirmation.mjs、autonomy.mjs、test-next-records.mjs

## 試験(テンプレートの作業ツリー。Windows・node)

| 試験 | 結果 |
| --- | --- |
| template-copy | 16/16 |
| coverage-scope | 85 件一致 |
| stack-coverage | 47 件一致 |
| check-pr | 328 場面一致 |
| next-records | 174 件一致 |
| check-delegation | 83 場面一致 |
| base-judge-workflow | 135/135 |
| spec-recheck | 103 件一致 |
| edition-end | 116 件一致 |
| delegation-wiring | 27 件通過 |
| aggregate-records | 212 件一致 |
| aggregate-drift / aggregate-wiring | 31 件一致 / 76 件通過 |
| assurance-period(period-needed を通る) | 31 件一致 |
| push-trigger / adoption / claude-md-resident / agent-run-record / ai-free-practice | 34/34 / 124 / すべて通過 / 34 / 67 |
| env-check(WSL・node 26.13.1。Windows では省かれる) | 77 件一致 |

本体: textlint は gate-criteria.md で指摘なし。npm run check の全量は流していない。

## 採用者の形(tmp/e1/repro に直した scripts/ を重ねて commit)

- spec-recheck 103 件一致、delegation-wiring 27 件通過、template-copy 14/14、base-judge-workflow 135/135
- edition-end: 116 件中 2 件が不一致。原因は repro の CLAUDE.md が Filetto の旧い版で、新しい scripts の事前点検が常駐の規則 1 件の欠けで止めること(scripts だけを重ねた再現の作りによる)。テンプレートの CLAUDE.md を一時的に重ねると 116 件すべて一致。確認の後に戻した
- productFiles(構成を渡す): 5 件で src/ の外は 0 件(NOTICE・docs/spikes を数えない)。構成を渡さなければ 19 件
- doneTasksOf: d7523d1 は F-001/Task-1、241b20f は空

## 裁定から外れた所(議長の確認が要る)

1. **#496: 複製から `.github/stack-exclusions.json` も外した**(c12526e)。裁定は強制層を除外式のままとするが、この一覧はテンプレートが配らない採用者の記録で、記名を名簿で確かめるため、未設定の既定の構成の複製では必ず不備になる。外さないと repro の edition-end が契約検査の 2 件で落ちた。戻す場合は c12526e を revert する
2. **#500: Co-Authored-By だけは、手前の段落と足された段落の両方を読む**(重複は除く)。手前の段落だけにすると、足された段落にだけ載る共著者(今は git が読んでいる)が落ち、AI の関与の印が消える
3. **#498: 宣言(declaredStacks)に不備があるときも何も外さない**。裁定は一覧の不備・構成なし・読めない場合を挙げる。同じ「数える側へ倒す」扱い
4. #496 の試験: go.mod・cmd は配置の外なので、skippedProduct でなく skippedRecords に出る(裁定の順序どおり)。既存の場面の期待を改め、配置の中の製品のコード(scripts/release.mjs)の場面を足した

## 確かめていないこと

- Actions のポリシーの雛形と適用コマンドは、公開リポジトリの実機で適用していない(本文の形は GitHub の REST の文書による。README にも未確認と書いた)
