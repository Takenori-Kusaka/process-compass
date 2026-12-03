# 束 D19 実装 2c(本体のマークと文。論点 1〜6 と残り)

template は読んだだけで書いていない。コミットしていない。

## 直したもの

| 論点 | 所在 | 内容 |
|---|---|---|
| 1 | `roles-responsibilities.md` の IMPL-0214・0217・0571、`impl-targets.yaml`(`pre-review-automation` の名と説明)、`impl-untraced.yaml`(`pre-review.yml` の行を削除)、`impl-inventory.yaml` 3.10 の note、`phase5-implementation/pre-review-automation.md` | 自動の起票・催促は持たず、応答の揃いの検査・担当の導出は持つ。既定で必須にしない。実機で未確認の点を note の先頭へ。頁は「会社が選べる手引き。標準が求めるのは応答の揃いまで」と読めるようにし、通知の行を人・会社の仕組みへ、見本の節を実態へ。意見の欄の注意は見本が持たないと 1 文 |
| 2 | `ci-gates.md:921`、IMPL-0267 | `task.assurance` と null の文を外し「基準値を置き換えるときは正の整数」へ。0267 の note から null を外し、当たらないパスの出力先を現状へ。本体の `src/` に ほかに `task.assurance`・担保水準・null の基準値を見本が持つと書く所は無し(grep。`safety-verification.md` の「(null)」は別の意味) |
| 3 | IMPL-1048・1040 | delivered。plan・issue・review を外す。1049 は note の末尾に「2026-12-04 時点: 残留リスクの受容の表は決裁の記録の所在へ改めた。承認の欄は未了」だけを足した(state・plan・issue=460 は据え置き。1039・1047 は触らず)。`template-fields.yaml:868` のコメントを実態へ |
| 4 | IMPL-1038・1044 | delivered。note に「見本の機械は会社の仕組みの記録を読まない」。1037・1041・1042・1043 は `plan=adopter decision=ADR-0278`、issue・review を外す。note は「準拠テンプレートは、会社の決裁の仕組みの記録を機械で読まない。採用者が自分の仕組みで行う」。定めの文は変えていない |
| 5 | IMPL-1061、EV-0367 | `plan=adopter decision=ADR-0278`。note に、まとめて取り込むとトレーラが引用に埋もれる・末尾の段落なら引ける・準拠テンプレートは PR の様式の注記に例だけで写す仕組みは持たない・GitHub の画面は未確認。EV-0367 の文は、手元の実行で分かった範囲を足して「GitHub 上では観測していない」へ狭めた |
| 6 | IMPL-1096、`overview.md` | 1096 は delivered(`check=machine test=test-edition-end.mjs`、plan・decision を外す)。IMPL-0120 の note は「未達のゲートの名と件数」。`overview.md` の表の 1 行目(742 行)に「件数に加えて、未達のゲートの名と、記録の欠落の一覧の所在を併記する」を足した(773 行に合わせた語の追加)。753 行の箇条(件数を併記しない表明を適用の表明として扱わない)は、773 行が名と所在を欠く表明の扱いを定めないと書くので、件数のままにした(名と所在まで求めると新しい定めになる)。inventory の 1.10.2 の note の「IMPL-1096 は undelivered」を直した。IMPL-0492 は触らず |

## 確かめ

- `npx textlint`(変えた md 4 本): 通過
- `npm run lint:refs`・`test:fields`(278 欄 ok・11 件 ok)・`test:impl` 59 件・`test:plan-issues` 22 件・`lint:evidence`・`lint:scope`: 通過
- `npm run impl:write`・`evidence:write`(363 件)・`scope:write`: 台帳を再生成
- `npm run impl:issues -- --issue N`: 457・464・469・474 は 0 件(閉じてよい)。**460 は 3 件**(IMPL-1047・1049・1039。所有者の回答待ちで、指示どおり残した)
- **`npm run lint:impl` が落ちる(1 件、2 行)**: IMPL-1096 を `check=machine` の delivered にしたが、`template/scripts/gate/test-edition-end.mjs` に `// IMPL-1096:ok`・`// IMPL-1096:ng` の目印が無い。原因は template 側の目印の欠け(本体の誤りではない)。template の担当が、値の行の新しい場面(名と所在を出す・0 件のとき所在を付けない)の上へ 2 つの目印を足すこと。足されるまで `check` は落ちる。代案は 1096 を `check=manual` にすることだが、機械の試験が既にあるので採らなかった

## 直さなかったもの・申し送り

- IMPL-1049 の note の前半(「承認の欄と残留リスクの受容の表を改め…準拠テンプレートは…決裁者・日付の欄を持ち」)は、指示どおり触っていないので、残留リスクの表の分は古い。足した 1 文が事実を示す。承認の欄の回答が出たときに、まとめて書き直す
- decision の ADR は、同じ型の既存マーク(IMPL-0492・0963 が ADR を引く)に合わせ、準拠テンプレートを実装の例とする ADR-0278 を引いた。決定の実体は本束の裁定(`20-ruling.md`)で、ADR に起こすかは議長が決める
- `pre-review-automation.md` の「意見の様式の機械検査」の 2 項目目(複数の論点の分割を促す)は手引きとして残した。見本は持たない旨は 1 項目目に足した
- IMPL-0120 の inventory の note「表明の様式の出力は undelivered(IMPL-0120)」は、マークが delivered なので古い。本束の範囲外のため触らず
- ADR-0200 決定4・ADR-0223 など採用済み ADR は書き換えていない
- 本体 `pr-workflow.md` の AI 関与範囲の欄(40-impl-1a.md が挙げた件)は、本件の指示に無いので触らず
