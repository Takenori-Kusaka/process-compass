# 62 テンプレートの表示の文と本体側の実装の記録(#488)

template のコミット: `93fbae1`(main の `6f7532f` の上。push していない。退避 `tmp/d34-template.bundle`)。本体で参照を進めてコミット済み。

## 直した所在(template)

- aggregate-evidence.mjs: 保証の開示の行を「PR を経ない強制層の変更: 欠落 / 例外承認で解いた(うち 1 名の本人の承認)/ 規定を取り込む前。強制層の外だけの直接のコミット(件数と一覧のみ)」へ。`openPushNote` を「出荷の対象のコミットの push の後の G-5 の成功を求める(途中は求めない)。強制層の設定の直接の変更は出荷で止まり、例外承認で解く」へ。関数・配線の旧い注釈を揃えた
- README.md(113 行)・.github/rulesets/README.md(28 行): 同じ要旨へ。資格情報の権限を必要な操作に絞る 1 文を足した。CLAUDE.md に該当の文は無く、触れていない。ほかの grep の当たり(adoption-trial・env-check の「直接の push」)は取り込み前の拒否の層の話で、新しい挙動と食い違わない
- 手引き・案内(README.md・.github/rulesets/README.md・CLAUDE.md)の合計: 直す前 172,931 バイト、直した後 172,778 バイト(153 減)。重複する出典の括弧と一文を引いて合わせた
- `.mcp.json`(2): check-pr.mjs の `OUTSIDE_ENFORCEMENT_FILES` を `['.github/ai-review/**']` へ。`.mcp.json` は強制層に数え、直接のコミットの変更を承認の無いものとして欠落にする。PR の経路の挙動は変えていない(`CONTROL_APPROVAL_ONLY_FILES` は陰性の確認の免除に残す)

## 試験

- test-control-approval.mjs 94/94(強制層の範囲に `.mcp.json` を移す・`.mcp.json` の直接の変更は欠落(止まる)・例外承認が対応づけば欠落にしない(通る)を追加。IMPL-1127 の :ng・:ok の目印)
- test-direct-commit-rules.mjs 47 件(保証の開示の文言の照合を新しい文へ)
- test-g5-missing.mjs 全通過(IMPL-1128 の :ng・:ok の目印を既存の事例へ付けた)
- WSL の native clone(node 26)で、control-approval・direct-commit-rules・g5-missing・aggregate-records・aggregate-wiring・aggregate-drift・check-pr・env-check・handover-items・material-attribution・ship-evidence-steps・enforcement-inventory・approval-pace・push-trigger・exception-expiry・license-scan がすべて通過(目印の追加の前の差分で実行。目印はコメントのみで、追加後は Windows で control-approval・g5-missing を再実行して通過)

## 本体

- IMPL-1127・1128 を delivered へ(check=machine。test は test-control-approval.mjs・test-g5-missing.mjs)。plan・issue・review を外した。note は新しい挙動へ(実機では確かめていない旨を残した)
- IMPL-0457・0227・0238 の note を実態へ。IMPL-1129(採用者に委ねる)は変えない
- EV-0345・EV-0477 は本文が新しい挙動と食い違わないので変えていない(取り込み前の拒否の層が無いことと、直接の push を許すことの話)
- `impl:write`・`evidence:write`・lint:impl・lint:evidence・lint:refs・textlint(変えた 2 ファイル)通過。`impl:issues` は issue= を持つマーク 0 件。規則データは変えていない(template:kb は不要)

## 裁定から変えた所

なし。申し送り: IMPL-1128 の note に、出荷の対象のコミットの G-5 が失敗のときは基準5 の欠落と基準8 の成果物の不在が並んで出ること(原因の文は 1 つにまとめない)を書いた。
