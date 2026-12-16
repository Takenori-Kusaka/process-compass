# 束 D32 束9 K-60 コメントの番号を外す: 実装の記録

## 結果

- 対象: template の `scripts/**`(`scripts/vendor/` を除く)の .mjs、`.github/**` の .yml、`.claude/**` の .mjs(フック)。コメントの中の `ADR-NNNN`(決定の番号を含む)と Issue 番号(`process-compass #N`・`#N`・`pit-in-template #N`)だけを外した
- 変更: 151 ファイル(.github 14、.claude の hooks を含む、scripts 残り)。template の 3 コミット(ワークフロー・フック / 初期化の道具 / 検査の道具と試験)。bundle は `E:/Github/process-compass/tmp/d32/template-b9-comments.bundle`
- 外した数(コメント内の出現): ADR 番号 620、Issue 番号 1,717(`#` + 2〜4 桁。`process-compass #N` の形を含む)。番号に付いた突合の符号(`X-6`・`高-1` など)と「の突合」「の裁定」などの語句も一緒に外した
- 上記のほか、番号を外すと意味が消える数か所は、番号でない手がかりを残す形に直した(「#296 で足した行」→「後から足した行」、「#N より前」→「従来」、「#359 の前に G-1 を通過した」→「この行を足す前に G-1 を通過した」など)。直した箇所の数は約 25(行の持ち越しの括弧の付け替え 22 と、手で直した 10 余り)

## 残した数と理由

- コメントの中に残る番号: 0(外す道具を再実行して 0 件)
- コメント以外に残る番号(この担当は触らない): ADR 番号 152、`#NN`(2〜4 桁)282。文字列リテラル(検査の出力・試験の期待値・fixture)と、PR 番号の例(`#123` など)。数のみ記録する
- `#12 は #123 や #12a に当たらない` の 1 コメントは、番号を例として説明する文なので外していない(Issue への参照ではない)
- `IMPL-NNNN`・`EV-NNNN`・「束 B18」などの識別子は対象外のため残した。1 桁の `#N`(接頭辞なし)は対象にしていない
- `.claude/skills/` 配下に .mjs・.yml は無い

## 確かめ

- 全 .mjs(`scripts/`・`.claude/`、vendor 除く)に `node --check`: 失敗 0
- コメント以外のトークンが変わっていないこと: 変更の前後で、コメントを取り除いた全 182 ファイルの内容を空白を畳んで比べ、差 0(字句解析は同じ道具。JS は文字列・テンプレート・正規表現を読み分ける)
- .github の YAML 全ファイルを本体の node_modules の yaml で読めた。内容(パース結果)が変わったのは gate-g5.yml・record-copy.yml・ship-evidence.yml の 3 本で、いずれも `run: |` の中のシェルのコメント行だけの差(変更の行は全て `#` 始まりの行)
- 試験(template): base-judge-workflow 133/133、push-trigger 33/33、aggregate-wiring 76 件通過、control-approval 74/74、license-scan 27 件、adapter 240 件、coverage-scope 79 件、guard-bash 69 件、guard-write 63/63。check-pr 328 場面が期待と一致

## 注意

- 手順: 書き捨ての道具(`tmp/d32/strip-comments.mjs`・`fix-pairs.mjs`・`manual.mjs`)で機械的に外し、行頭に残った「)。」を前の行へ付け替え、文が壊れた十数か所を手で直した。目視の確認は差分の抜き取りであり、全文の読みではない(根拠: 読みのみ)
- 外した後の文は、番号の参照元(本体の ADR・Issue)を辿れない。追跡は本体の実装マークの台帳とコミット履歴が担う(裁定どおり)
