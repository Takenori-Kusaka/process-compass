# 44 古い参照の掃除と検査(束 D18 B)

## 直した頁(意味を変えない付け替え)
- phase5-implementation/ci-gates.md 275: 「運用メトリクス『採用しない指標』」→ 計測の頁の「量を測らないもの」(同頁に検査装置の量を指標にしない節がある。当たると読んで付け替え)
- ci-gates.md 926: 「レビューの負荷の偏り」の節名 → 計測の頁の問い(人の確認は効いているか・どこで待ちが生じているか)の見方
- phase5-implementation/context-base.md 285: 運用メトリクスの規定 → 第7章 7.7(計測の数字を個人の評価に使わない)。計測の頁は手引きの頁で、lint:provisions が本文の所在を求めるため
- phase6-operation/incident-response.md 132、risk-catalog.md 115(警戒サイン → 「数字が歪むとき」)・242、process-audit.md 222、tool/requirements.md 123: 名を「計測」へ
- vision/04-traceability.md 67: 「三識メトリクス、ゲートの健全性」→ 問いと見方・測り方の例・数字が歪むとき
- phase4/deliverable-templates.md 1119: 手戻り率の引き先の名
- phase4/lifecycle.md 117: 7.7 の新しい題に合わせた
- phase4/assurance-case.md 266・286: 引用符の問い名が見出しに無いと lint:refs が落ちたため、括弧書きへ
- phase4/human-ai-boundary.md 1017: 「参照してください」(lint:provisions の違反)→「にあります」
- 外した参照: 無し(宛先がすべて当たった)

## 直さなかった所
- gate-criteria.md 2544・2548 の「警戒サイン」: 欠陥の検出工程の判断を述べる語で、旧頁の節を引かない。規範の語の変更になるので触らない
- improvement-cycle.md 116 の「警戒サイン」列: 新しい頁の「見方の例」の表の列名で、頁の中の語
- phase6-operation/metrics.md 231(lint:provisions 違反。「〜とする」): 他の担当の頁。直していない
- phase4/roles-responsibilities.md 948(lint:dekimasu。「材料にできます」が登録簿に無い): 別の担当の直し。許容なら src/data/dekimasu-registry.yaml へ登録、でなければ文を直す
- impl-inventory-baseline.yaml: 触っていない(基準の記録)。lint:impl は通った

## 5.4.6 の確かめ(human-ai-boundary.md)
- 既にあった: 差し戻し率の分子は判定基準の番号を引いた差し戻しだけ・窓(組織が定める値。名目 2 か月)・手戻り率の母数と分子(変更の単位・タスクの単位)・「やり直し」の定義
- 無かったので足した(1 項目、値なし): 手戻り率(タスクの単位)の母数は期間内に完了したタスク、分子は「やり直し」のタスク、同じ母集団で数える。レビューで変更を求められた変更の比率は差し戻し率の量で、手戻り率に含めない
- 足さなかった: 旧頁の「AI が実装したタスク(Co-Authored-By トレーラ付き)に限る」。5.4.6 の変更の単位の数え方は AI の関与で絞らず、足すと範囲が変わるため。議長の判断を要する
- 旧頁の G-6 の「Changes requested の付いた PR 比率」は、5.4.6 の「判定の宣言の無い承認レビューは数えない」と食い違う。5.4.6 を正とし、足していない

## C
- impl-targets.yaml committee-operation の description: 5 指標の列挙を、3.9.4 の「会議体が機能しているかを見る問い」へ改めた

## 検査(Git Bash)
- evidence:write・impl:write・scope:write: 0(台帳を再生成。impl:write は IMPL-1113・1114 の未降ろしを表示のみ)
- lint:ci・tone・evidence・impl・scope・refs(直して 0)・skills・figures・sources・citations・detection-values・stage-table: 0
- lint:provisions: 1(metrics.md 231 のみ。他の担当の頁)
- lint:dekimasu: 1(roles-responsibilities.md 948。上記)
- lint:text: context-base 285 の助詞の重なりを直して 0 を確認(該当頁の textlint)。全量の再走は未
- test:fields・impl・plan-issues・ci-wiring・citations・dekimasu・edition・criteria: 0
- test:provisions: 1(99/101。lint:provisions の同じ違反に由来する可能性。確かめていない)
- 走らせていない: build・test:regress・test:template-suite・test:engine・test:template・brand:check
- ADR-0286 が無いことで落ちた検査: 無し(IMPL-1114 は adopter で表示のみ)
- 台帳(evidence)の再生成後に本文を触ったので、議長が最後に evidence:write・impl:write・scope:write をもう一度走らせるのが安全
