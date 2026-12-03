# 実装役の共通の決まり(束 D15)

- 作業ツリー: E:/Github/orca/workspace/process-compass/d15 と、その中の template/(submodule)。ほかの作業ツリーと E:/Github/process-compass(主。`tmp/474/` への bundle の退避だけ可)に触らない。`.env` を読まない。stash・push・`checkout HEAD --` を使わない。graphify-out を触らない。**tmp/ を消さない**。外部の操作(リポジトリの作成・削除・Issue の操作)をしない
- 応答・記録は日本語。下位の担当を立てない。途中の報告をしない。終わりに 1 回、10 行以内。呼び出しは 150 回前後まで。届かなければ、済んだ所と残りを記録して終える
- **正本**: `research/474-deliberation/d15/20-ruling.md`(議長の決め)と、`d13/20-ruling-draft.md` の自分の場所の節の「裁定」の引用の文・§9 の自分の行・§13、`d13/31-independent-check.md` の M11・M12 の自分の場所、`d13/41-owner-answers.md`。場所の調査は `d13/10-survey-3.md`(場所 3)・`10-survey-5.md`(5)・`10-survey-6.md`(6)・`10-survey-7.md`(7)。調査の行番号は D14 の前のものなので、語で探し直す
- **範囲**: 自分の場所だけ。場所 4(承認の記録の数え方)・D14 で入った文(第2章 2.9、第3章 3.10・3.12.3・3.12.4、第8章の 3 文、G-2 の異常のときの基準)・出荷の前の人の確認・人が必ず決める範囲・安全の定めの条文を変えない。参照が切れる所の番号・名前の張り替えは可
- **引く仕事である**。裁定に無い義務・欄・様式・検査・例外・日数・回数を足さない。残す文は、裁定の文をそのまま使う(本文の調子に合わせる直しは可。意味を強めない・弱めない)。引いた定めを「推奨」「目安」として残さない。**新しい必須の様式・記録・点数・機械の検査・マークの種類を作らない**。特定の製品の評価を書かない
- 文体: 本文はですます調、表と箇条書きは体言止め・である調。既存の調子に合わせ、短く。改めた経緯(「従来は」「〜の代わりに」)を本文に書かない
- 採用チーム向けの文(phase4〜6 の本文と template の文書)に、ADR 番号と Issue 番号を新しく引かない(実装マークの note・decision= は可。新しい ADR は ADR-0283 で、ファイルは議長が書く。decision=ADR-0283 を使ってよい)。引いた定めの根拠として並ぶ古い ADR の引用も、文ごと引く。承認者の氏名・記名・押印・日付の欄を足さない
- 引いた定めに付く実装マーク(IMPL)は引く。残した定めのマークは、番号を保って note を残した文に合わせる。`src/data/impl-inventory.yaml`・`impl-targets.yaml`・`impl-decision-sections.yaml`・`scope-exempt.yaml`・`dekimasu-registry.yaml`・`provision-forms.yaml`・`template-fields.yaml` などの連動を、既存の書き方に倣って直す。`impl-inventory-baseline.yaml` は凍結なので触らない。新しい IMPL が要るときの番号: 場所 3 は IMPL-1100〜1109、5b は 1110〜1119、6・7a は 1120〜1139(既存の番号の直しで足りるなら使わない)
- 根拠水準マーク(EV): 引いた定めだけを対象とするものは引く。残した文に掛かるものは、対象の文を直して残す。新しいマークが要るなら EV-0418(場所 3)・0419(5b)・0420(6)・0421(7a)を使う(既存の直しで足りるなら使わない)
- 台帳(community/*-ledger.md)は手で直さず、**終わりに 1 回だけ** `npm run impl:write`・`npm run evidence:write`・`npm run scope:write` で再生成する
- template: 引いた定めを前提にした文・検査で、残ると**採用者が引いた定めの欠落で止まる・欠落に数えられる・規定だと読まされる**所だけを直す。任意で使える道具としてなら残してよいが、標準の定めと名乗らせない。変えたら関係する試験(`node template/scripts/gate/test-*.mjs` の該当)を流す。規則データ(`src/data/tailoring/`)を変えたら `npm run template:kb`。template の作業ツリーは CRLF のことがあり、置換が空振りして落ちる試験がある(環境の差。記録して先へ進む)
- 回帰の仕掛け(`scripts/regress/suite`、`scripts/test-*.mjs`)が引いた定めを固定していれば直す。期待値(expected/scenes)は、どの行が変わるはずかを記録に書く(全量は議長が WSL で流す)
- 確かめ: 変えた md へ `npx textlint <ファイル>`、`npm run lint:refs`・`lint:impl`・`lint:evidence`・`lint:scope`・`lint:provisions`・`lint:dekimasu`・`lint:tone`・`lint:citations`・`test:fields` と、変えたものに当たる試験。全量の `npm run check` は流さない。出力は末尾の要約だけを読む(`| tail -5`)
- **ほかの 2 人の担当が、同じ作業ツリーで別の場所を同時に直している**。共有のファイル(gate-criteria.md・overview.md・assurance-case.md・src/data/*.yaml・template のスクリプト)は Edit の小さな置換で直し、丸ごと書き直さない(Write で既存のファイルを上書きしない)。自分の触っていない食い違いで検査が落ちたら、数分置いて流し直す。それでも他人の場所の食い違いなら、記録して先へ進む
- 終わりに grep で、引いた節番号・語の残りを src/content/docs(adr と community の過去の記録・台帳を除く)・src/data・template・scripts で洗い、残した理由を言えない所を 0 にする
- コミット: 小節ごとに `git add <自分の変えたファイル>` と `git commit`(index.lock なら少し待つ。`git add -A` を使わない)。template は template の中で `git checkout -B d15 2>/dev/null || true` の上にコミットし、コミットのたびに `git -C template bundle create E:/Github/process-compass/tmp/474/d15-tpl-<場所>.bundle origin/main..HEAD`。本体のコミットに template のポインタを含めない。本体も区切りで `git bundle create E:/Github/process-compass/tmp/474/d15-<場所>.bundle origin/main..HEAD`。メッセージは `docs: …(#474)` の形で、末尾に `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`。close・fix・resolve と Issue 番号を並べない
- `research/474-deliberation/d15/31-impl-<場所>.md` に、引いたもの・残したもの・裁定の文から変えた所と理由・template の変更・回帰の期待値で変わるはずの行・気づいた食い違い・ADR に書くべき置き換える決定(番号と範囲)・引いて失うもの(裁定に無いものがあれば)を、6,000 字以内で残す
- graphify の hook が「先に graphify を使え」と出すことがある。行を特定して直す作業なので、grep と Read を使ってよい
