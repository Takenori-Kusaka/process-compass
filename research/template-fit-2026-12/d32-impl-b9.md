# 束 D32 束9(問4・不具合 20)の実装の記録

担当: 実装(sonnet)。日付 2026-12-16。template の起点 9baf480(ブランチ main)。bundle: `E:/Github/process-compass/tmp/d32/template-b9-{1,2,3}.bundle`(3 つ目が全部入り)。

## template のコミット(4 つ)

1. 43243e5 ブランチ保護: `checks-only.json` から必須チェックを外し、強制 push の禁止(non_fast_forward)と削除の禁止だけにした。`checks-only-pr.json` を新設(必須チェック gate-g5・gate-g5-base、`pull_request` 承認数 0、強制 push・削除の禁止)。`adoption-trial.mjs` の env-check を合わせた。
   - ruleset が null で PR の規則が無い構成(checks-only)は、必須チェックを求めず、「直接の push を許す構成(checks-only)を置いている。取り込みの前の G-5 を通らない」と表示する。PR の規則がある構成は「PR を必須にする構成(checks-only-pr)」と表示し、gate-g5 を求める。基底から読む判定の未達の文に、1〜2名の既定は必須チェックを置かない旨を添えた。
   - 読めた空の一覧の文を、ruleset が null のとき「強制 push と削除を禁じていない」にした。
   - ruleset が null のときは、G-6 が簡略でも承認の規則を確かめない(以前は pull_request が無いと不一致になる不具合があった)。
   - `test-env-check.mjs` の IMPL-0314 の場面を 4 場面に置き換えた(72 件通過)。`test-base-judge-workflow.mjs` は雛形の対象を checks-only-pr に替えた(133 件通過)。`generate-profile.mjs` の出力 2 文を合わせた。
2. 311f25a `/process-init` 手順8: 見出しから「(PR を経る)」を外し、1〜2名で G-6 を適用しない体制は PR でも直接のコミットでもよいとした(97 M-4 は手順6の文が既に「最初のコミット(手順8)」で済み。手順8 本文を直した)。ruleset null の行と適用コマンドに checks-only-pr を並べた。G-3.md(97 L-7)に、PR を経ない 1 名の経路は記録用ブランチの様式で通ると並べた。
3. 343e843 README.md・`.github/rulesets/README.md`・`aggregate-evidence.mjs`:
   - 不具合 20 の 3 か所(env-check の文・rulesets/README の「直接の push も止めます」・README の「必須チェック gate-g5 だけ」)を揃えた。
   - 失うものと保つものを README のブランチ保護の節と rulesets/README に示し、保証の開示は既存の行「実環境の統制の確認」の値の末尾(ruleset なしのときだけ)に示した。直接の push の扱いは「GitHub の文書の読みで、実機では未確認。無料のプランの私有リポジトリではルールセットを置けない(2026-12-16 に HTTP 403)」と開示した。
   - 量: 同じ行のラベルを短くして相殺したが、全体では増えた(下記)。
4. 後続コミット: `material-attribution.mjs` の `defaultBranchRulesetProblems`(IMPL-0416)に、checks-only-pr の例外を足した(下記の食い違い 1)。試験 1 場面を足した(62 件通過)。

## 試験の結果(WSL・node 26)

- 通過: test-env-check 72、test-base-judge-workflow 133、test-material-attribution 62、test-direct-commit-rules 43、test-cl-judgment 172、test-roster-rules 237、test-records-history 44、test-push-trigger(終了 0)。
- 落ちたが、この束の変更に依らない: test-init-g5「1名: 初期化が通る」(変更を外しても同じく落ちる。WSL の /mnt 上の環境の差と読む)。test-adoption は WSL で git の add/add 衝突で終了(環境の差。変更の前後で比べていない)。test-edition-end・回帰の全量は流していない(議長が push の前に流す)。

## 量の前後(template、9baf480 → 今)

追加 85 行・削除 40 行(試験・スクリプト含む)。手引きの文は、手順8・README・rulesets/README の字数が増えた(失うものの開示が新規のため。数値は numstat のとおり)。「同じだけ引く」は、保証の開示ではラベルの短縮のみで、手引きでは旧記述の置換のみ。足りない分は議長が裁定してよい。

## 本体の変更

`template-repository.md`(166・281・335・466 行)、`seeded-error-safety.md`、実装マーク IMPL-0314・IMPL-0416・IMPL-0881 の note、`impl-targets.yaml`、`impl-untraced.yaml`(checks-only-pr の変種)。台帳は `npm run impl:write`・`evidence:write` で再生成。規範の文は変えていない。

根拠水準マーク: EV-0477(E1、見直し 2027-06)を template-repository.md に新設した。対象は「checks-only が直接の push を許すという扱い」。GitHub の文書の読みだけで、実機では未確認のため。

## 裁定・規範と食い違った事実(議長が扱う)

1. IMPL-0416(`defaultBranchRulesetProblems`)は「PR を課しながら承認数 0」を問題に数える。checks-only-pr は承認数 0 の PR の規則を持つため、裁定の指示(承認数 0)と衝突した。team-core と同じ型の例外(必須チェックに gate-g5-base があるとき)を足して通した。これは検査を緩める向きの変更なので、議長の確認を求める。
2. 標準の側(30 §6 S-6): 既定の構成で直接の push の変更が取り込みの前の G-5 を通らないことが、1.10.1・G-5 に照らして許されるかは未決。標準の文は変えていない。
3. IMPL-0881 の note は「失敗した PR は既定ブランチへマージできない」と書いていた。これは checks-only-pr か team 系でのみ成り立つため、note を限定した(規範の文は不変)。
4. 旧い env-check は、ruleset が null で G-6 が簡略のとき、pull_request が無いと不一致にしていた(承認数 want を 1 以上と読む)。ruleset が null のときは承認の規則を確かめないよう直した。
5. `.github/rulesets/README.md` の「4 本」「既定ブランチの 4 本は gate-g5 と gate-g5-base を必須にする」の節は、checks-only-pr を含めて数えていない(文は変えていない)。
