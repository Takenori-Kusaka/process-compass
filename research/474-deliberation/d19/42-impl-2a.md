# 束 D19 実装 2a: 意見集めの道具(論点 1。template の中だけ)

## したこと(template)

- **外した**: `.github/workflows/pre-review.yml`(定期の起票・締切の通知・ラベル作成)。`scripts/gate/pre-review.mjs` の notify 側(planNotify・判定資料の起票・一覧・通知・意見の欄の注意・時点の計算・GitHub へ書く API)と、それにだけ使う日数の処理(営業日・祝日)。`preflight.mjs` の `TEMPLATE_WORKFLOWS` から `pre-review.yml` を外した。`gate-g5.yml` は試験(`test-pre-review.mjs`)の実行行だけを持ち、試験は残るため変更なし
- **残した**: 応答の揃いの検査(`pre-review-responded.yml`。ジョブ名 `pre-review-responded` は不変)、意見を聞く担当の導出(`requiredOwners`・`requiredLoginsOf`)、手引き `required-responders.md`、様式 `pre-review.yml`
- 条件 (1): 検査は上程をラベルで探さない。`fetchProposals`(ラベルで絞らず、様式の欄の見出し「種別」「指名レビュア」の有無で選び、様式でない Issue のコメントは読まない)。様式から `labels:` の宣言を外した。試験: 「ラベルの無いリポジトリで、様式から起票した Issue が検査で記録と結べる」(labels 空の応答で R1 の carol 欠けを失敗にする)
- 条件 (2): 様式の冒頭・手引き・README・workflow の頭から、自動の起票・通知・「コメントへ記載」の文を消し、機械が確かめる範囲(上程と記録の結び付け・宣言行の揃い・CODEOWNERS から導いた担当)と人が確かめる範囲(機械が導かない担当・応答の中身・判定へ進めてよいか)を書き分けた
- 条件 (3): 「判定予定日 T」を様式・`FIELDS`・`readProposal` から外した(必須でなくなった。欄が無い上程を読める試験を置いた)
- 条件 (4): 検査の出力(標準出力と、確かめていないときのジョブ要約)・様式・手引き・README・workflow の頭に「この検査は実装の例。ほかの方法で確かめてもよい(標準が求めるのは、意見を聞く担当の応答が揃うまで判定へ進まないこと)」を置いた(`EXAMPLE_NOTE`)
- 出口: 導出した意見を聞く担当を、結べた上程ごとに検査の出力の行に出す(`意見を聞く担当(CODEOWNERS から導出): ...`。導出できないときは理由)。コメントを書く機械は無くなったので、起案者が判定の前に見る場所は、記録を入れる PR の検査の出力になる。**採らなかった案**: 導出だけを手元で流す新しい下位命令を足す(新しい機械の検査の追加に当たるため。起案者が PR の検査の出力か CODEOWNERS から読む)
- 採用者向けの行の ADR 番号・Issue 番号: 書き換えた行からは外した。README の隣の行にあった `(process-compass #361 で確かめる)` も外した。`pre-review-responded.yml` の `ADR-0123` の行は書き換えていないので残っている(議長の判断に委ねる)
- 副次: `main()` が `ledgerText`(未定義)を渡していた不具合は、notify ごと消えた。`pre-review.mjs notify` を指定すると使い方を出して終了コード 2

## 安全の確かめ(変更の前の場面が残り、結果が一致)

変更の前の試験の `IMPL-0214` の全場面(変更の前 29 場面)を、変更の後の試験の場面と名前で突き合わせた。後は 30 場面で、差分は、足した 1 場面(ラベルの無いリポジトリ)だけ。場面の本体は行単位で写しており、期待値も同じ。

| 確かめること | 場面の名(試験の名前) | 結果(前・後) |
|---|---|---|
| (a) 意見を聞く担当の応答が欠ければ「揃っていない」 | `IMPL-0214:ng R1 の上程で指名レビュア1名(carol)の宣言行が欠ければ失敗とし、欠けた者を出す` / `IMPL-0214:ng 必須応答の者を記載できる上程(R3)で必須応答の者(dave)の宣言行が無ければ失敗。指名レビュアの分は問わない`(CODEOWNERS 導出)/ `IMPL-0214:ng R1 で ... 必須応答の者を導出できないとき ... 合格にしない` | ok・ok |
| (b) AI の名義の応答を数えない | `IMPL-0214:ok 賛否の欄が空の意見・AI の担い手の意見は宣言行に数えない`(bot の意見 → fail) / `IMPL-0217:ok 起案者本人と AI の名義(bot)の所有者は意見を聞く担当に数えない` | ok・ok |
| (c) 沈黙を同意と読まない | `IMPL-0214:ng R1 ... 欠ければ失敗`(応答なし = 揃っていない)/ `IMPL-0214:ng 判定日より後の意見は宣言行に数えない` / 上程と結べない・記録を読めないものは合格にせず「確かめていない」(`IMPL-0214:ng でも ok でもない ...`・混在の場面) | ok・ok |

R1 で担当を導出できないときの「確かめていない」・混在の優先(fail > unverified > pass > out)・読み取りの失敗も、変更の前と同じ。試験の総数: 前 122 ok、後 62 ok・NG 0(notify 側の場面を削除したため減った。残した場面は全て ok)。

## 試験

- `node scripts/gate/test-pre-review.mjs`: 全て期待どおり
- `node scripts/gate/test-adoption.mjs`: 123 件一致(`TEMPLATE_WORKFLOWS` と `.github/workflows` の一致を含む)
- 全 `test-*.mjs`: 流した結果は報告に書く(時計に依る場面は別記)

## 本体側で直すべき点(src/ は触っていない)

1. **IMPL-0571**(`roles-responsibilities.md` 1212 行・`impl-inventory.yaml`): note の「Issue の様式 ... と workflow pre-review.yml が、B-1〜B-4 と工程ゲートの上程を受け」を「Issue の様式(ラベルに依らない)と応答の揃いの検査が、…を受け」へ。「ラベルは workflow が作る」を削除し、「判定資料の起票・通知・一覧は持たない。様式の判定予定日 T の欄は持たない」を足す。`check=machine` は据え置き。state=delivered のまま
2. **IMPL-0217**(1206 行): 機械が行う分を「導出した意見を聞く担当を、応答の揃いの検査の出力の行に出し(上程の Issue へのコメント記載・指名レビュアに含まれない者の表示・締切の通知は持たない)」へ。「締切で記名の応答が無い者を D-0 節6 の宛先へ通知する」を削除。導出しない行の扱い(手引き・manual)と「判定へ進めない強制は IMPL-0214 を必須にしたとき」は残す。指名レビュアに含まれない者の表示は、出力の行(R1 は指名レビュアも併記)にあるが、含まれない者の差分は出さない
3. **IMPL-0214**(1210 行): note の「意見を聞く担当を記載できる上程」を「導出できる上程」へ。「試験が gate-g5.yml の gate-contract から実行される」はそのまま。出力に導出した担当と実装の例である旨を出すことを足す。上程の探し方は「ラベルに依らず様式の欄の見出し」と明記
4. **impl-targets.yaml**(`pre-review-automation`、378 行以降): description の「workflow pre-review.yml が定期に読み、判定資料の Issue の起票(草案の印つき)・締切の通知・通知と応答の一覧・意見の欄の注意を行う」を削除し、「scripts/gate/pre-review.mjs の responded が、様式の上程を読み、応答の宣言行の揃いと CODEOWNERS から導いた意見を聞く担当を出す」へ。`impl-targets` の path は変えない
5. **impl-untraced.yaml**(140〜142 行): `.github/workflows/pre-review.yml` の項目を削除(ファイルが無くなったため、検査が降ろし先の実在を見る)。`pre-review-responded.yml` の項目は残す
6. **`phase5-implementation/pre-review-automation.md`**: 表の「未応答の者への通知 | 機械 | 定期実行ワークフロー」を人の行へ(または削除し、通知は会社の決まりと書く)。「準拠テンプレートの見本」の節(85 行)の「定期実行ワークフロー(`pre-review.yml`)」を削除し、「Issue の様式と応答の揃いの確認(`pre-review-responded.yml`)を、任意で使える実装の例」へ。mermaid の「D-0 表3 の記名者へ通知・代理指名」(28 行)は標準の経路(3.9.3)で見本の機械ではないので据え置き。標準の「欄が空の場合、起案者と意見を出した者へ示す」(注意の喚起)は見本が持たなくなったので、見本の節に「この見本は持たない」を1文
7. 本体の他: 関連する `adopters` 向けの頁・台帳(`implementation-ledger.md` は自動生成のため `npm run impl:write`)・`npm run template:kb`(規則データは触っていない)・`lint:refs`。`impl-inventory.yaml` は IMPL-0214・0217・0571 の note を同じ文に直す。ADR-0200 決定4 は「`pre-review.yml` を必須にしない」と書くが、採用済み ADR は書き換えない(外した事実は新しい記録で足りる)
8. テンプレートの ISSUE 様式の `labels:` を外したため、ラベル `pre-review` を作る手順を書いた箇所があれば消す(template 内は grep で残り無し)

## 未確認

- 実物の GitHub では確かめていない(従来どおり)。`gh api issues?state=all&per_page=100` はラベルで絞らないため、Issue の多いリポジトリで読み取りが増える(README に開示済み)。様式でない Issue のコメントは読まない
- コミットは template の中だけ。bundle は `E:/Github/process-compass/tmp/474/d19-tpl.bundle`
