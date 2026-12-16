# 束 D32 の担当への共通の指示(議長が書いた)

最後に 1 回だけ報告する。報告は 5 行以内。詳細は指定のファイルに書く。途中の報告を出さない。呼び出しは 150 回前後までに収める。背景の監視(sleep のループ・Monitor)を残さない。サブエージェントを立てない。

## 所在

- 本体の作業ツリー: `E:/Github/orca/workspace/process-compass/d32`(ブランチ Takenori-Kusaka/d32)。主の作業ツリー `E:/Github/process-compass` の未コミットの変更と stash には触らない(bundle の退避先 `E:/Github/process-compass/tmp/d32/` へ書くのだけは可)
- template: `d32/template`(pit-in-template の main。ローカルのブランチ main。起点 1364b8e = origin/main)
- **裁定の補い `research/template-fit-2026-12/d32-ruling-supplement.md` が、この束の決定の正本**。根拠は `30-ruling.md`(§3・§5・§8)と所有者の回答 `41-owner-answers.md`(裁定より優先)
- 前の束の記録: `84-report-d31.md`、`89-ruling-supplement-d31.md`、試走 `04-trial.md`・`07-trial-gates.md`・`96-trial-d31.md`

## 守ること

- 裁定の向きに従って直す。裁定と食い違う事実が出たら、無理に直さず、報告のファイルへ事実と所在を書く(議長が補う)
- 新しい義務・欄・様式・検査・マークの種類を足さない。手引き・案内の文は量を増やさない。足すなら同じだけ引く(行数か字数で前後を報告に書く)
- template の様式・スキル・手引き・検査の出力・試験の名に、ADR 番号と Issue 番号を足さない。承認者の氏名・記名・押印・日付の欄を求めない
- 外すものは検査から除く。止めを警告へ格下げしない(裁定の補いが notice に出すと決めたものを除く)
- 1〜2 名でも PR を必ず経ると読める文を新しく書かない(所有者の回答 問4)
- 実証の無い見込みは、テンプレートの案内では「見込み(確かめていない)」と開示する。「リスクなし」と書かない
- template のコミットは 1 項目ごと。コミットのたびに `git -C template bundle create E:/Github/process-compass/tmp/d32/template-<短い名>.bundle origin/main..main` で退避する。template のコミットのメッセージは日本語で、既存の形(「対象: 何をどうした」)に倣う。末尾に `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`
- 本体側(標準の実装マークの note・`src/data/*`・知識ベースの複製・ADR)を変えたら、本体の作業ツリーで別にコミットする。マークを変えたら `npm run impl:write`、規則データを変えたら `npm run template:kb`。本体の規範の文は変えない(ADR の新設は裁定の補いが許したものだけ)。本体の docs を変えたら textlint を通す
- push しない。Issue を閉じない・コメントしない(議長が行う)。外部の操作(リポジトリの作成・削除・設定の変更、Issue・PR への書き込み)をしない
- 試験は関係するものだけを流す(template では `node scripts/gate/test-<名>.mjs` など)。回帰の全量は流さない。実行の出力は要約の行だけを読む
- Git Bash のヒアドキュメントはバックスラッシュと先頭の `//` を壊す。.mjs の書き換えは Edit か Write で行い、書き換えの後に `node --check` を流す
- `.env` を読まない
