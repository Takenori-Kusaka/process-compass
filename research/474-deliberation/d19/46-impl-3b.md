# 実装 3b(採用者が読む文から標準の ADR 番号・Issue 番号を外す)

template のコミット 287ab4e(bundle: E:/Github/process-compass/tmp/474/d19-tpl.bundle)。

## 件数
- md: ADR 番号 約 64 か所を外し、残り 0(例外は下記)。Issue 番号(`process-compass #NNN`・`#NNN`)は README 更新履歴(23 節の見出しと本文 約 40 か所)と skills・rulesets・D-0 の約 25 か所を外した。README の更新履歴の見出しは、番号の代わりに更新の主題の名へ改めた(本文の参照 README「…の更新を取り込むとき」と next.mjs の出力の参照も同じ名へ揃えた)
- 出力の文字列(scripts・adapters/*.json の note): ADR 約 38 か所・Issue 番号 約 22 か所。generate-profile.mjs の `source:`(PROCESS-PROFILE.md の出所欄)も直した
- 試験: test-check-pr.mjs(1104 の正規表現から `\(ADR-0200\)` を除く)・test-env-check.mjs(176 の `/#371 より前/` を `/項目を足す前/`)・test-loosening-decider.mjs(832 の `/#359 より前の D-0/` を `/旧い D-0/`)。合否の条件は変えていない

## 番号 → 条項(置き換えた所)
- ADR-0091 → 標準 第6章 D-0(06-project-brief.md)
- ADR-0028 → 第8章(未達と省略の区別)(generate-profile.mjs の source のみ。ほかの ADR-0028 は番号を外すだけ)
- ADR-0090 → 標準 第4章 G-8(README の「意図した省略」)
- それ以外は、文に既に条項(第N章 N.N)があるため番号を外すだけ。#359 → 「判定の様式・スキル・次の一手の欠けを埋めた更新」(README 見出しと next.mjs)、#430・#371・#315 の「より前の」は「識別子の照合を足す前」「項目を足す前」「事前点検を足す前」へ

## 条項が見つからず、番号だけ外した所(当て推量で条項を書いていない)
G-6.md の ADR-0124 決定4(中間の層のマージ。「標準 ADR-0124 決定4」ごと外した)、G-7.md の ADR-0216(保管期間)、G-2.md の ADR-0051、G-4/recording.md の ADR-0060、exception-paths.md の ADR-0224・0153、handoff.md の ADR-0184、performer.md の ADR-0107、rulesets/README.md の ADR-0078・0038、README の更新履歴の ADR-0089・0053・0078・0141・0165・0070・0079・0013・0154・0172・0083・0088・0243・0115 など。いずれも文は番号なしで通る。

## 例示の番号(標準の ADR と紛れない形へ)
03-debt-ledger.md `ADR-<番号>(自組織の判断記録。…)`、g2-sample-gate-record.md `自組織の判断記録(ADR-<番号>)`、recording.md の判定記録の行 `ADR-<番号>(自組織の判断記録の番号。…)`、commit.md `ADR: ADR-<番号>`、process-init/SKILL.md `ADR-<番号>`。様式を読む検査(check-pr.mjs 1066・1186 は `ADR-(\d{1,5})` を読む)は、見本の様式・手引きの例文を読まない(試験で確認)。

## 残したもの(決めた対象外)
- スクリプト・hook・.githooks の JSDoc/コメントの番号 405 行、`.github/` のコメント(workflows・CODEOWNERS・rulesets 以外の yml/.gitattributes/.prettierignore)64 行
- 採用者自身の ADR の様式と手引き(templates/02-adr.md の ADR-0003・ADR-0005 の例、adr-write/SKILL.md の ADR-0007 など)
- 試験の場面名・コメントの番号
- 外部のリポジトリの参照 `trailhq/Graft#323`(標準の Issue でない)、PR #123 の例示、fixture の `PR #9103` `#9999`、test-adoption.mjs 350 の入力データ `reason: '#315 の更新を取り込む'`(fixture の入力)

## 範囲外で要る直し(template の外。議長へ)
- `template/scripts/vendor/tailoring-kb.json` に ADR 番号が 12 行(`ADR-0029` など)。正本は本体の `src/data/tailoring/` で、`npm run template:kb` で複製される。出力に出るなら本体側のデータを直して再生成が要る。vendor/tailoring-engine.mjs の番号はコメントのみ
- 本体側の `test:fields` は通過(様式の見出しの照合 11 件)。README の更新履歴の見出しの語を本体の docs が引いていないかは未確認

## 確かめ
- node --check: 触った scripts 全部 OK
- 前景で実行して全件一致: test-adoption(124)・test-cl-judgment(134)・test-customer-voice(10)・test-exception-expiry(99)・test-loosening-decider・test-stack-coverage(47)・test-roster-rules(237)・test-coverage-scope(79)・test-license-scan・test-init-g5(208)・test-edition-end(109)・test-adapter(232)・test-base-judge-workflow(133)・test-context-refs・test-decisions(73)・test-flow-observation(33)・test-next-records(161)・test-roster-ids(64)・test-template-copy・test-control-approval(74)・test-g5-missing・test-check-pr(328 場面)ほか md を読む約 20 本
- 未確認: test-env-check.mjs は Windows では模擬 gh を省くため走らず(176 の修正は WSL で要確認)。test-trial-checklist は出力の要約行が無く判定できず
- 追加の気づき: 本標準のリポジトリ側の docs が template README の旧見出し(`process-compass #369 の更新…`)を引いていないか未確認
