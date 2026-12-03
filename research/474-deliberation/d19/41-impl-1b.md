# 41 担当 1b の記録(本体の文と台帳。#474 束 D19)

コミットしていない。`template/` は書いていない。

## 直したこと
1. B1: `lifecycle.md` のステージ表の直下に 1 段落(S2「全件必須」は作成者が書く範囲。G-6 基準3 が完備を確かめるのはコア機能と規則に当たる変更。規則に当たらない選択は作成者の追加と PR の自己チェックが受ける。既存の定めを指すだけ)
2. B7: IMPL-1062 のマークを `human-ai-boundary.md` から外し、`impl-inventory.yaml` の ids からも外した。`pr-workflow.md` の様式の写し(72 行)・94 行・表(105 行)・120 行を「任意の覚え書き。標準は求めない。機械は導かない」へ。`review-package.md` の冒頭へ「手引きであり、本標準は課しません」の 1 文
3. 語: `tailoring-guide.md:845`・`deliverable-templates.md:1039`・`human-ai-boundary.md:1201`(同じ意味。ADR-0287 の決定がこの 2 語を名指しでそろえるとしている)を「緩める向き」へ。`template-fields.yaml`・見本の様式・スクリプトに「弱める向き」の文字列は無い(grep 済み)
4. B11: `overview.md` の EV-0451 の差し替え条件と本文を `30-primary-check.md` の案へ(24765 は原文で確かめた旨と [SRC-1035]。20000-1 と ITIL 4 は未確認のまま)。対象・水準・期日・本文の語は不変
5. A2: `impl-inventory.yaml`(4373 行。指示の 4374 から 1 行ずれ)・`integrated.yaml`(630・637)・`provision-forms.yaml`(162)を「計測: 問いと見方」へ。コロン+空白を含むため、3 か所とも YAML の引用符で囲んだ(囲まないと構文エラー)。ADR・issue-index.tsv は未変更
6. B9: IMPL-1112 を `state=delivered check=manual`(plan・issue・review を外す)、note を「準拠テンプレートの常駐の規則に 1 行を置く。切り替えの仕組みは持たない。確かめは人」へ
7. 台帳: `npm run impl:write`・`evidence:write` で再生成(implementation-ledger・evidence-ledger が変わる)。scope は変更なし

## 確かめ
- textlint(変えた md 7 本): 通過(overview の「一つ」→「1つ」を直した)
- lint:impl・test:impl・test:plan-issues・lint:evidence・lint:scope・lint:refs・lint:provisions・test:provisions・lint:sources: 通過。YAML 3 本は parse 確認済み
- IMPL-1112: 実装マークの検査(lint:impl)は降ろし先 `claude-md-resident` の登録の実在までを見て、`template/CLAUDE.md` の文言の実在は見ない(通過した)。ただし見本側(CLAUDE.md の 1 行)が未了のままだと、delivered と実態が食い違う。見本の完了が前提
- 全量の `npm run check` と `template:kb` は流していない(規則データは変えていない)

## 触っていない(指示 7)
IMPL-1061・1037〜1044・1047〜1049・0492・1096
