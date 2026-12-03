# 担当への共通の決まり(束 D19)

- 応答・記録は日本語。**最後に 1 回だけ報告する。報告は 5 行以内**。詳細は指定のファイルに書く。途中の報告を出さない。下位の担当を立てない
- 作業の場所は、この作業ツリー(`E:/Github/orca/workspace/process-compass/d19`。本体)と、その中の `template/`(準拠テンプレート。submodule。main を checkout 済み)。ほかの作業ツリーと `E:/Github/process-compass`(主)に書かない。`.env` を読まない。外部の操作(リポジトリの作成・削除・設定の変更・Issue への投稿・push)をしない
- git: push・stash・`checkout HEAD --`・reset を使わない。commit は、指示に「コミットする」とある担当だけが行う。graphify-out を触らない
- 書いてよい所は、指示に書かれたファイルだけ。指示に無い所で気づいた点は、報告のファイルに書く
- リポジトリの中を探すときは、先に `graphify query "<問い>"` を試す。その後に Grep・Read を使う。大きいファイルは範囲を指定して読む。規格の PDF を読まない
- この束の元: `research/474-deliberation/d18/70-d19-handoff.md`(仕事の一覧)と `research/orchestration/spec-d19.md`(依頼文。「尋ねる」6 件の方針はこちらが正)
- 所有者の考え方の正本: `research/474-deliberation/d15/42-owner-answers-d15.md`・`d16/41-owner-answers.md`・`d17/51-owner-answers-d17.md`。原文と、所有者が読んだ選択肢の文を正とする

## 守る線

- **この束は引く仕事である**。標準の本文に新しい義務を足さない。新しい欄・記録・様式・機械の検査・マークの種類で穴を埋めない
- 承認者の氏名・記名・押印・日付の欄を足さない
- 採用者が読む文(本文・指針の頁・見本の様式・スキル・手引き・検査が出す文)に、標準の ADR 番号と Issue 番号を足さない(ADR の頁・research・実装マークの note・スクリプトのコメントは別)
- 出荷の前の人の確認、人が必ず決める範囲、安全の定め、承認の記録の数え方は動かさない。**道具を外した後に、安全の歯止めと承認の検査が弱まっていないこと**を保つ
- 機械的な一括の置換をしない。1 件ずつ読んで直す
- 安さ・変更量の少なさを採否の理由にしない。判断軸は信頼性
- 採らないと決めたことは、その旨を書く

## 書き方と確かめ

- 本文(`src/content/docs/`)は「ですます調」、箇条書きと表は「である調/体言止め」。平易な日本語。1 文を短く。改めた経緯(「従来は」「〜の代わりに」)を本文に書かない
- 編集は Edit か、スクラッチに置いた `.mjs` のパッチで。ヒアドキュメントでバックスラッシュを含む文を流し込まない。改行コードは既存のまま(LF)
- 実装マーク・根拠水準マーク・適用範囲の注記を変えたら、`src/data/impl-inventory.yaml` も直し、`npm run impl:write`・`npm run evidence:write`・`npm run scope:write` で台帳を再生成する(台帳は手で直さない)。規則データを変えたら `npm run template:kb`
- 確かめは、関係する試験だけ(`node template/scripts/gate/test-*.mjs` の該当、`npx textlint <変えた md>`、`npm run lint:refs` など)。全量の `npm run check` は流さない(議長が push の前に流す)。試験の出力は要約の行だけを読む
- 回帰の試験には時計に依る場面がある(深夜・日付で偽の FAIL)。落ちたら、変更の前でも落ちるかを確かめてから原因を書く
- 確かめたこと・推測・確かめていないことを書き分ける
- コミットする担当は、メッセージの末尾に `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`(模型に合わせる)。閉じる語(close/fix/resolve)と Issue 番号を並べない。本体のコミットに template のポインタを含めない(議長が進める)。template を変えたら template の中でコミットし、`git -C template bundle create E:/Github/process-compass/tmp/474/<指示の名前>.bundle origin/main..HEAD` で退避する
