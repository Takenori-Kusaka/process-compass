# 束 D31 の担当への共通の指示(議長が書いた)

最後に 1 回だけ報告する。報告は 5 行以内。詳細は指定のファイルに書く。途中の報告を出さない。呼び出しは 150 回前後までに収める。背景の監視(sleep のループ・Monitor)を残さない。

## 所在

- 本体の作業ツリー: `E:/Github/orca/workspace/process-compass/d31`(ブランチ Takenori-Kusaka/d31)。主の作業ツリー `E:/Github/process-compass` の未コミットの変更と stash には触らない(bundle の退避先 `E:/Github/process-compass/tmp/d31/` へ書くのだけは可)
- template: `d31/template`(pit-in-template の main。ローカルのブランチ main。起点 deade47)
- 裁定: `research/template-fit-2026-12/30-ruling.md`(§3・§3a・§5・§8・§10)。裁定の補い: `85-ruling-supplement-d30.md`(D30)と、この束の補い `89-ruling-supplement-d31.md`(議長が書く。あれば読む)
- **所有者の回答 `41-owner-answers.md` は裁定より優先する**。とくに問4: 1〜2 人のチームではプルリクエストを経るかを既定で任意にする(実装は後の束9)。この束の案内の文に「1〜2 名でも PR を必ず経る」と読める文を新しく書かない
- 前の束の報告: `81-report-d30.md`・`82`〜`84-impl-b*.md`・`87`
- 試走の記録: `04-trial.md`(初期化と手元の検査)、`07-trial-gates.md`(判定記録から出荷の集約)

## 守ること

- 裁定の向きに従って直す。裁定と食い違う事実が出たら、直さずに報告のファイルへ事実と所在を書く(議長が裁定を補う)
- 新しい義務・欄・様式・検査・マークの種類を足さない。手引き・案内の文は量を増やさない。足すなら同じだけ引く(行数か字数で前後を報告に書く)
- template の様式・スキル・手引き・検査の出力・試験の名に、ADR 番号と Issue 番号を足さない。承認者の氏名・記名・押印・日付の欄を求めない
- 外すものは検査から除く。警告へ格下げしない
- 実証の無い見込みは、テンプレートの案内では「見込み(確かめていない)」と開示する。「リスクなし」と書かない
- template のコミットは 1 項目ごと。コミットのたびに `git -C template bundle create E:/Github/process-compass/tmp/d31/template-<短い名>.bundle origin/main..main` で退避する(ディレクトリが無ければ作る)。template のコミットのメッセージは日本語で、既存の形(「対象: 何をどうした」)に倣う。末尾に `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`
- 本体側(標準の実装マークの note・`src/data/*`・知識ベースの複製)を変えたら、本体の作業ツリーで別にコミットする。マークを変えたら `npm run impl:write`、規則データを変えたら `npm run template:kb`。本体の規範の文は変えない
- push しない。Issue を閉じない・コメントしない(議長が行う)
- 試験は関係するものだけを流す(template では `node scripts/gate/test-<名>.mjs` など)。回帰の全量は流さない。実行の出力は要約の行だけを読む
- Git Bash のヒアドキュメントはバックスラッシュと先頭の `//` を壊す。.mjs の書き換えは Edit か Write で行い、書き換えの後に `node --check` を流す
- `.env` を読まない。外部の操作(リポジトリの作成・削除・設定の変更、Issue への書き込み)をしない
