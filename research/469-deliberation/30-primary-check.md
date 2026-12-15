# 30 原文の確認: release と deployment(EV-0451 の見直しの材料)

確認日 2026-12-04。担当: 原文の確認。対象: `overview.md` 1.4 の「配備」「出荷」と、`:::caution[暫定 EV-0451]`。本文は直していない。出典台帳に SRC-1035・SRC-1036 を足し、SRC-0467 へ c3 を足した(`npm run lint:sources` は通る)。

## 1. 文献ごとの結果

| 文献 | 結果 | 読んだ所在 | 要旨 |
| --- | --- | --- | --- |
| ISO/IEC/IEEE 24765:2017(SEVOCAB) | **原文で確かめた**(ただし複写) | NASA ソフトウェア工学ハンドブックの頁に置かれた PDF(SRC-1035)。SEVOCAB の公開検索は、窓口の頁だけ取得でき、語の結果は取れなかった | deployment(3.1113): 「phase of a project in which a system is put into operation and cutover issues are resolved」、cf. release。release(3.3382)は 6 定義。2: 「collection of new or changed configuration items that are tested and introduced into a live environment together」。3: live 環境へ配備された、新規・変更の構成品目の集まり。4: 「software version that is made formally available to a wider community」。1・5・6 は版の利用可能・引き渡し・変更要求の集まり。delivery(3.1101): 「release of a system or component to its customer or intended user」。注記 1: リリース管理は品質水準・承認の権限・手順を含む |
| ISO/IEC 20000-1:2018 | **読めなかった**(題だけ) | VDE の公開プレビュー(SRC-1036)は目次と序文だけ。ISO の OBP・iteh・BSI の対応表は 403 または本文なし | 8.5.3 の題は「Release and deployment management」で、二つを一つの箇条に置く。序文に「removed requirement for a release policy and replaced with a requirement to define release types and frequency」。**8.5.3 の要求文と箇条 3 の release・deployment の定義は読めていない** |
| ISO/IEC/IEEE 12207 | **読めなかった**(題だけ) | 2026 年版の VDE プレビュー(SRC-0491)。2017 年版の原文は見つからない | 目次に 6.4.10 Transition process があるだけ。参考文献に ISO/IEC/IEEE 32675:2022(DevOps。build・package・deployment)。release・deployment の定義は無い。transition の語は 24765 から引いた(下記の c5): 「activities involved in moving a new or changed service, system, or component to or from an environment」 |
| ITIL 4 | **読めなかった** | AXELOS・PeopleCert の公式の頁は WebFetch で本文を取れなかった(題だけ)。検索の要約に「release management は新規・変更のサービスを利用可能にする」「deployment management は新規・変更の hardware・software 等を live 環境へ移す」とあったが、要約の一部で原文ではない | 二次の出典(11-external.md の O'Reilly・BMC)から変わっていない。**一次として確かめていない** |
| DORA | **原文で確かめた**(定義の範囲で) | https://dora.dev/guides/dora-metrics/ (SRC-0467 c3) | deployment を数える。「The number of deployments over a given period or the time between deployments.」変更のリード時間は「committed to version control」から「deployed in production」まで。**release の語はページに現れず、release は定義していない**。deploy を本番へ入れることとして使う |
| Continuous Delivery(Humble・Farley) | **読めなかった**(書籍は読んでいない) | continuousdelivery.com の入口だけ | 入口の頁は deploy と release を定義して分けていない(「make software deployments painless, low-risk events」「fixed costs associated with the release process」の用例のみ)。書籍の deploy と release の区別の原文は未確認 |

注意: 24765 は、NASA の頁に置かれた複写で読んだ。iso.org や IEEE の正規の入手経路ではなく、2022 年の再確認後の版との差は確かめていない。台帳の検証は partial にした。

## 2. 標準の 1.4 との突き合わせ

| 標準の語 | 規格の原文 | 判定 |
| --- | --- | --- |
| 配備: 変更を本番の環境へ入れること。利用者に届くかを問わない | deployment「システムを運用に入れ、切り替えを解く、プロジェクトの局面」。release の定義 2・3 は「live 環境へ入れる」 | **合う**。本番へ入れることを指す点は一致する。24765 の deployment は活動でなく局面で、利用者へ届くかは書かない点も一致する |
| 出荷: 変更の影響が利用者・データ・外部・安全・秘密に及ぶようになること | release の定義 4「より広い共同体へ正式に利用可能にする」、delivery「顧客または意図した利用者へ release する」 | **部分的に合う**。利用者に届く時点を指す語は、規格の中に定義 4 と delivery として在る。ただし、利用者に届かなくても配備した時点で動いて影響を及ぼす変更(データの形・外部への送信など)を出荷とするのは、**規格の語には無い。標準が置く拡張**である |
| 配備と release を分けること | release の定義 2・3 は live 環境へ入れることと結び付き、定義 4 は利用者への公開を指す。**同じ語に両方の意味が併存する** | **規格の語彙は一つに定まっていない**。「配備と release を分ける」は規格の一つの読みであり、規格の定める区別ではない |

食い違いは見つからなかった。ただし、次の点は議長へ上げる。

- 標準は「リリース決裁(G-8)」「リリースの権限」で、release の語を使う。24765 の release 定義 2・3(live 環境へ入れること)で読むと、標準の「配備」に近い。標準の定義は「リリース決裁は、出荷を決める決裁」と置いている(1.4)ので、本文の定義で読める。語を変えるほどではないが、採用者が規格の release を持ち込むと読みが分かれる余地がある。

## 3. EV-0451 の文の案

結論: **範囲を狭めて残す**(外せない)。理由: 「規格の本文で確かめていない」ことの一部は確かめられたが、標準の出荷の中核(影響が及ぶ時点で定める拡張)を支える規格の本文は無く、20000-1 の要求文と ITIL 4 の原文は読めていない。

案(`:::caution` の中。見直しの期日は変えない):

- **対象**: 変更しない
- **根拠の水準**: E1(間接)。変更しない
- **差し替え条件**(案): 「IT サービスの管理の規格(ISO/IEC 20000-1:2018)の 8.5.3 の要求文と、ITIL 4 の release management・deployment management の実践の原文を確かめること。採用組織で、影響を及ぼさない状態で配備した変更のうち、配備した時点で利用者・データ・外部に影響を及ぼしていた件数の観測。」(ソフトウェア技術の語彙の項は確かめたので外す)
- **本文**(案): 「ソフトウェア技術の語彙の規格(ISO/IEC/IEEE 24765:2017)は、deployment を『システムを運用に入れる局面』、release を複数の定義(live 環境へ入れること、より広い共同体へ公開すること)で定めています。配備と release を分ける区別は、規格の定義としては一つに定まっていません。利用者に届く時点を release とする定義は在りますが、影響を及ぼさない状態で配備しても配備した時点で動く変更を出荷として扱う定めは、規格の本文にはなく、本標準が置いたものです。IT サービスの管理の規格の要求文と ITIL 4 の原文は確かめていません。配備した時点で出荷として扱う変更の例は、公開の障害の事例に拠っています。」

「調べた範囲(二次の解説)では…原文は確かめていません」の文は、24765 については原文で確かめた、に改める。ほかの二つは「確かめていない」を残す。

## 4. 本文の語を変える必要

- 1.4 の「配備」「出荷」の定義は、規格の原文と食い違わない。**直さなくてよい**
- 議長へ上げる点(直すかは議長の裁定)
  1. 「リリース決裁」「リリースの権限」の「リリース」を、24765 の release(定義 2・3 は配備に近い)と同じに読まれる恐れ。1.4 の「リリース決裁は出荷を決める決裁」で足りるか。足りないとして語を変えると、G-8 の名・ゲートの名・台帳に及ぶので、今回の束では採らないのが妥当(推測)
  2. 20000-1 の 8.5.3 が release と deployment を一つの箇条で扱うので、採用者の ITSM の組織は両者を一つの管理に置く。標準の「配備」と「出荷」の区別を持ち込むときの手引きの要否は、本束の範囲の外(新しい義務を足さない)
- 採らないと決める案: 24765 の release の定義へ標準の出荷の語を合わせる案(規格の定義が複数あり、どれかに寄せる根拠が無い)

## 5. 確かめたこと・推測・確かめていないこと

- 確かめた: 24765 の項の原文(複写)、DORA のページの定義、20000-1 の目次と序文、12207 の目次
- 推測: 「リリース」の語の読み違いの恐れ、語を変えない方がよいという判断
- 確かめていない: 20000-1 の要求文と箇条 3、ITIL 4 の原文、12207 の Transition の本文、Humble・Farley の書籍、SEVOCAB の公開検索の結果の頁、台帳の `catalog.md` の再生成(`npm run` の索引。必要なら議長が実行)
