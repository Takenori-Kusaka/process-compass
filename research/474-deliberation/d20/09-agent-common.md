# 担当への共通の決まり(束 D20)

- 応答・記録は日本語。**最後に 1 回だけ報告する。報告は 5 行以内**。詳細は指定のファイルに書く。途中の報告を出さない。下位の担当を立てない。ツールの呼び出しは 150 回前後まで。超えそうなら、済んだ所までを記録のファイルに書いて終える(残りを明記する)
- 作業の場所は、この作業ツリー(`E:/Github/orca/workspace/process-compass/d20`。本体)と、その中の `template/`(準拠テンプレート。submodule。main を checkout 済み)。ほかの作業ツリーと `E:/Github/process-compass`(主)に書かない。`.env` を読まない。外部の操作(リポジトリの作成・削除・設定の変更・Issue への投稿・push)をしない
- git: push・stash・`checkout HEAD --`・reset・restore を使わない。commit は、指示に「コミットする」とある担当だけが行う。graphify-out を触らない。**同じ作業ツリーで、ほかの担当が別のファイルを同時に直していることがある**。自分の指示に無いファイルの差分を、戻したり整えたりしない
- 書いてよい所は、指示に書かれたファイルだけ。指示に無い所で気づいた点は、記録のファイルに書く
- リポジトリの中を探すときは、先に `graphify query "<問い>"` を試す。その後に Grep・Read を使う。大きいファイルは範囲を指定して読む。規格の PDF を読まない
- 依頼文: `research/orchestration/spec-d20.md`。前の束の報告: `research/474-deliberation/d19/80-report.md`
- 所有者の考え方: `research/orchestration/HANDOFF-2026-11-29.md` §3、`research/474-deliberation/d19/41-owner-answers-d19.md`。原文を正とする

## 守る線

- **この束は引く仕事である**。標準の本文に新しい義務を足さない。新しい欄・記録・様式・機械の検査・マークの種類で穴を埋めない。所有者の例や製品名を標準の定めにしない
- 承認者の氏名・記名・押印・日付の欄を足さない
- 採用者が読む文(本文・見本の様式・スキル・手引き・検査が出す文)に、標準の ADR 番号と Issue 番号を足さない(ADR の頁・community・research・実装マークの note・スクリプトのコメントは別)
- 出荷の前の人の確認、人が必ず決める範囲、安全の定め、承認の記録の数え方は動かさない。安全の歯止めと承認の検査が弱まらないこと
- 機械的な一括の置換をしない。1 件ずつ読んで直す
- 安さ・変更量の少なさを採否の理由にしない。判断軸は信頼性
- 採らないと決めたことは、その旨を書く

## 書き方と確かめ

- 本文(`src/content/docs/`)は「ですます調」、箇条書きと表は「である調/体言止め」。平易な日本語。1 文を短く。改めた経緯(「従来は」「〜の代わりに」)を本文に書かない
- 編集は Edit で。ヒアドキュメントでバックスラッシュを含む文を流し込まない。改行コードは既存のまま(LF)
- **台帳(evidence-ledger・implementation-ledger・scope-ledger)を再生成しない**(議長がまとめて行う)。ただし指示に「再生成する」とある担当は別
- 確かめは、関係する試験だけ(`npx textlint <変えた md>`、該当の `node template/scripts/gate/test-*.mjs` など)。全量の `npm run check` は流さない。試験の出力は要約の行だけを読む
- 回帰の試験には時計に依る場面がある。落ちたら、変更の前でも落ちるかを確かめてから原因を書く
- 確かめたこと・推測・確かめていないことを書き分ける
- コミットする担当は、メッセージの末尾に `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`(模型に合わせる)。閉じる語(close/fix/resolve)と Issue 番号を並べない。本体のコミットに template のポインタを含めない。template を変えたら template の中でコミットし、`git -C template bundle create E:/Github/process-compass/tmp/474/<指示の名前>.bundle origin/main..HEAD` で退避する
