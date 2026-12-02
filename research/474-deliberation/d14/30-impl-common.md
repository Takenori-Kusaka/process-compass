# 実装役の共通の決まり(束 D14 まとまり B)

- 作業ツリー: E:/Github/orca/workspace/process-compass/d14 と、その中の template/(submodule。main を checkout 済み)。ほかの作業ツリー・E:/Github/process-compass(主。tmp/474/ への bundle の退避だけ可)に触らない。`.env` を読まない。stash・push・`checkout HEAD --` を使わない。graphify-out を触らない。**tmp/ を消さない**
- 応答・記録は日本語。下位の担当を立てない。途中の報告をしない。終わりに 1 回、10 行以内
- **正本**: `research/474-deliberation/d13/20-ruling-draft.md` の自分の場所の節の「裁定」の文と §9 の手当て、`d13/31-independent-check.md` の M11・M12、`d13/41-owner-answers.md`。A の裁定は `d14/20-ruling-a.md`、指針の頁は `src/content/docs/phase5-implementation/company-rules-and-tools.md`(あなたは変えない。食い違いを見つけたら報告する)
- **範囲**: 場所 2・8・7b・7c・1・5a だけ。場所 3(変更の大きさ・較正の歯止め)・4(承認の記録の数え方。今のまま残すと決まった)・5b(範囲と進捗)・6(予算と中止)・7a(企画書)の条文を変えない。参照が切れる所の番号・名前の張り替えは可
- **引く仕事である**。裁定に無い義務・欄・様式・検査・例外・日数・回数を足さない。残す文は、裁定の文をそのまま使う(本文の調子に合わせる直しは可。意味を強めない・弱めない)。引いた定めを「推奨」「目安」として残さない
- 残した節の終わりに、「会社の決まりや道具の当て方は、[会社の決まりと AI の道具の当て方](/process-compass/phase5-implementation/company-rules-and-tools/)参照。」の 1 文を置く(要求にしない)
- 文体: 本文はですます調、表と箇条書きは体言止め・である調。既存の調子に合わせ、短く。改めた経緯(「従来は」「〜の代わりに」)を本文に書かない
- 採用チーム向けの文(phase4〜6 の本文と template の文書)に、ADR 番号と Issue 番号を新しく引かない(実装マークの note・decision= は可。新しい ADR は ADR-0282 で、ファイルは別の担当が書く。decision=ADR-0282 を使ってよい)。引いた定めの根拠として並ぶ古い ADR の引用も、文ごと引く
- 引いた定めに付く実装マーク(IMPL)は引く。残した定めのマークは、番号を保って note を残した文に合わせる。`src/data/impl-inventory.yaml` の key・ids・note、`impl-inventory-baseline.yaml`・`impl-targets.yaml`・`impl-decision-sections.yaml`・`scope-exempt.yaml`・`dekimasu-registry.yaml`・`provision-forms.yaml` などの連動を、既存の書き方に倣って直す
- 根拠水準マーク(EV): 引いた定めだけを対象とするものは引く。残した文に掛かるものは、対象の文を直して残す。新しいマークが要るなら番号を聞かずに、EV-0413(場所1)・0414(場所2)・0415(場所8)・0416(場所5a)・0417(場所7c)を使う(既存のマークの直しで足りるなら使わない)
- 台帳(community/*-ledger.md)は手で直さず `npm run impl:write`・`npm run evidence:write`・`npm run scope:write` で再生成する
- template: 引いた定めを前提にした文・検査で、残ると**採用者が引いた定めの欠落で止まる・欠落に数えられる・規定だと読まされる**所だけを直す。任意で使える道具としてなら残してよいが、標準の定めとして名乗らせない。変えたら関係する試験(`node template/scripts/gate/test-*.mjs` の該当)を流す。規則データを変えたら `npm run template:kb`
- 回帰の仕掛け(`scripts/regress/suite`、`scripts/test-*.mjs`)が引いた定めを固定していれば直す
- 確かめ: 変えた md へ `npx textlint`、`npm run lint:refs`・`lint:impl`・`lint:evidence`・`lint:scope`・`lint:provisions`・`lint:dekimasu`・`lint:tone`・`lint:citations` と、変えたものに当たる試験。全量の `npm run check` は流さない
- もう 1 人の担当が、同じ作業ツリーで別の場所を同時に直している。共有のファイルは Edit の小さな置換で直し、丸ごと書き直さない。自分の触っていない食い違いで検査が落ちたら、数分置いて流し直す。台帳の再生成は最後に行う
- 終わりに `grep` で、引いた節番号・語の残りを src/content/docs(adr・community の過去の記録を除く)・src/data・template・scripts で洗い、残した理由を言えない所を 0 にする
- コミットは `git add <自分の変えたファイル>` と `git commit`(index.lock なら少し待つ)。template は template の中でコミットし、`git -C template bundle create E:/Github/process-compass/tmp/474/d14-tpl-<場所>.bundle origin/main..HEAD`。本体のコミットに template のポインタを含めない。メッセージの末尾に Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>。close・fix・resolve と Issue 番号を並べない
- `research/474-deliberation/d14/31-impl-<場所>.md` に、引いたもの・残したもの・裁定の文から変えた所と理由・template の変更・気づいた食い違い・ADR に書くべき置き換える決定(番号と範囲)を、6,000 字以内で残す
