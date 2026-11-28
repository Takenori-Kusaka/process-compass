# 変更のリスク層別と、事業段階・サービス重要度による承認・根拠の厚みの変え方(2026-11 時点)

- 調査日: 2026-11-28(取得日はすべて同日)
- 方法: Tavily の検索と抽出。検索結果の抜粋だけで確かめた箇所は〔抜粋〕と書いた。全文を通読した原典は無い(抽出で該当箇所を読んだものは〔一次〕)
- 表記: 〔一次〕= 当事者の公式文書・規格の本文・自社ブログ・原論文、〔二次〕= 第三者の解説・報道、〔自社報告〕= 当事者が測った数値で独立の検証なし、〔ベンダ〕= 販売者の主張、〔未〕= 原典を読めていない
- 既存メモとの関係: `tmp/deep-research/research_notes/AIレビューの位置付け 2026年11月/industry_practice.md` が製品の機能と各社の事例を扱う。本メモは**リスク層の定義のしかた**だけを抜き、足りない細部を足した。数値・経緯は再掲しない
- ITIL 4 の実務ガイド(AXELOS/PeopleCert)、COBIT 2019、ISO/IEC 20000-1、FISC 安全対策基準の**正規の原典は読めていない**。該当箇所は二次の解説か、非公式に転載された本文による

## 問い1: IT サービスマネジメントと規制の枠組みは、変更をどう層別し、「標準的変更」をどう作り、どう取り消すか

### Takeaway

ITIL 4・COBIT・ISO/IEC 20000-1・FFIEC・SOX ITGC はどれも「変更の種類ごとに承認の経路を変える」ことを求め、種類の定義は組織の方針に委ねる。低リスクの層(標準的変更)の本質は「承認を省く」ではなく、**承認とリスク評価を個々の変更から手順(変更モデル)の側へ前倒しする**ことにある。取り消しの規定は枠組みの本文では薄く、実務(ツールと各組織の手順書)が「失敗した標準的変更はレビューにかけ、型の事前承認を見直す」形で補っている。

### Cited Findings

**ITIL 4 変更実現(change enablement)**

- 3 種類: 標準的変更(低リスク・事前承認・よく理解され文書化済み。追加の承認なしで実施でき、しばしば自動化)、通常の変更(計画・評価・承認が要る。リスクは低〜高)、緊急の変更(できるだけ早く実施。承認は要るが迅速化され、評価・文書化は実施後でもよい)〔二次・原典未読〕 — [OpenExamPrep: ITIL 4 Foundation Guide](https://open-exam-prep.com/study-guides/itil-4-foundation/core-practices-i/change-enablement); [itsm.tools](https://itsm.tools/change-enablement)
- 標準的変更では「リスク評価と承認は、手順を作成・変更するときに行い、実施のたびには行わない」。低リスクの通常の変更の変更権限者(change authority)は「迅速に決められる者で、しばしば自動化を使う」。変更権限者は人・チーム・**自動化された規則**のいずれでもよく、CAB はその一形態にすぎない〔二次。ITSM.tools 経由の ITIL 4 の引用。原典未読〕 — [changeriskintel.com](https://changeriskintel.com/posts/itil-4-change-enablement-explained); [SmartSuite](https://www.smartsuite.com/what-is/what-is-change-enablement)
- 実務の割当て: 標準的変更は型(モデル)の水準で事前承認、低リスクの通常の変更は同僚レビュー・チームリード・パイプラインのゲート、高リスクまたはチームをまたぐ通常の変更だけが CAB、緊急は指名された緊急権限者で事後レビュー。Stuart Rance の観察として「多くの顧客は複数グループに及ぶ大きな変更の議論に CAB を残し、大半の変更の権限は作業する者へ委ねている」〔二次〕 — [changeriskintel.com](https://changeriskintel.com/posts/itil-4-change-enablement-explained)
- 通常の変更をさらに minor / significant / major に分け、CAB へ上げるのは significant と major だけ、という運用が一般的〔二次〕 — [ServiceCore](https://www.servicecore.app/blog/change-management-process)
- 標準的変更について残す証拠の例(同サイトの勧め): 型の承認記録、実行ログ、次回の再認定日。低リスクの通常の変更: 承認記録、試験結果、ロールバック計画〔二次・ベンダの勧め〕 — [changeriskintel.com](https://changeriskintel.com/posts/itil-4-change-enablement-explained)

**標準的変更になる条件と、取り消し**

- 標準的変更の申請には、同じ変更を繰り返して予測どおりの結果が出ることの証拠(過去の成功・失敗率、起こした障害の統計)を求めるのがよい〔二次・実務家〕 — [ITILfromExperience](http://www.itilfromexperience.com/How+to+implement+Standard+Changes)
- ServiceNow の実装(ワシントン州 WaTech の手順書、2024-12): 標準的変更の型(テンプレート)は、**「不成功」と記録されていない既存の変更**からだけ提案できる。変更管理チームが審査して標準的変更カタログへ公開する。型から起こした変更は承認を求めずに Scheduled へ進む(承認は型の上で済んでいる)が、サービスオーナーには通知する〔一次(組織の手順書)〕 — [WaTech: Change Management Process Guide](https://watech.wa.gov/sites/default/files/2024-12/ITSM%20-%20Change%20-%20Process%20Guide.pdf)
- 「標準的変更は承認後も変更管理の管轄にあり、障害を起こし始めたら変更管理が再審査にかけて変更を求められる」〔二次・ServiceNow コミュニティの投稿〕 — [ServiceNow Community](https://www.servicenow.com/community/itsm-forum/difference-between-normal-change-and-standerd-change/td-p/803007)
- Yale 大学の手順書は、正式な実施後レビュー(PIR)を検討する条件に **"Failed Standard Change"** を、承認なしの実施・計画どおりでない実施・切り戻し・緊急の変更と並べて挙げる。同書は「影響とリスクの緩和が進めば、significant の変更の型を minor として、さらに標準的変更の候補として扱える」とも書く(型は実績で降格していく)〔一次(組織の手順書)〕 — [Yale ITS: Change Management Training Manual](https://its.yale.edu/sites/default/files/ServiceNow_Change_Management_v0.3.pdf)
- GxP(医薬)向けの実装例は、標準的変更が失敗するか障害を起こすたびに品質部門による型の再適格性確認を行うとする〔二次・ベンダ・抜粋〕 — [ProcessX](https://processx.com/guides/gxp-standard-and-emergency-change-on-servicenow)
- Info-Tech Research の主張: 成熟した変更管理は審査と承認の活動を最小にする。経験が積まれるとリスク水準が下がり、大半の変更が「事前承認」になる〔二次・調査会社〕 — [Info-Tech: Optimize IT Change Management](https://www.infotech.com/research/ss/optimize-it-change-management)

**ISO/IEC 20000-1:2018**

- 8.5.1.1 は変更管理方針に、(a) 変更管理の統制下に置く構成要素、(b) **変更のカテゴリ(緊急変更を含む)とその管理方法**、(c) 顧客またはサービスに**重大な影響を与えうる変更を判定する基準**、を定めることを求める。8.5.1.2 は、重大な影響を与えうる新規・変更サービスと、方針が指定したカテゴリの変更を「サービスの設計及び移行(8.5.2)」という重い経路へ回すと定める。承認の決定はリスク・事業上の便益・実現可能性・財務影響を考慮する(8.5.1.3)〔規格本文の非公式な転載による。正規の原典は未読〕 — [SlideShare 上の転載](https://www.slideshare.net/slideshow/iso-200001-2018pdf/256142752); 要約は [Glocert](https://www.glocertinternational.com/resources/guides/iso-20000-1-requirements-explained)
- 規格は「標準的変更」という語でなく、カテゴリと「重大な影響」の基準を**組織が方針で決める**形をとる(上の転載の範囲で確認)

**COBIT 2019 BAI06(Managed IT Changes)**

- 目的の記述: 事業プロセス・アプリケーション・基盤に関する**標準的変更と緊急の保守を含む**すべての変更を統制された方法で管理する。変更の標準と手順、影響評価、優先順位づけと承認、緊急変更、追跡、報告、終了、文書化を含む〔二次(SFIA が COBIT の記述を転載)〕 — [SFIA: COBIT 2019 と SFIA の対応](https://sfia-online.org/en/tools-and-resources/sfia-views/cobit-2019-governance-objectives-and-sfia)
- 管理実践は BAI06.01(評価・優先順位づけ・承認)、BAI06.02(緊急変更の管理。事後に適切に評価・承認されたことを確かめる)、BAI06.03(状況の追跡と報告)、BAI06.04(終了と文書化)〔二次〕 — [REALTECH](https://www.realtech.com/smart-itsm/change-management-it-compliance-it-governance?lang=en)

**SOX ITGC**

- 監査の着眼: 財務上重要なアプリケーションの変更はすべて記録され、作業前に承認される。**変更は standard / normal / emergency に分類され、それぞれに適切な承認経路がある**。本番変更の母集団を完全に抽出できる。緊急変更とデータ修正には事後の承認とレビューがある。よくある指摘は「『軽微』な変更・設定変更に試験や事前承認の証拠が無い」「開発者が本番に常時書き込める」〔二次・監査実務の解説〕 — [CyberSigma: SOX ITGC](https://cybersigmacs.com/knowledge-center/sox-itgc)
- 範囲決めはリスク基準: SEC の ICFR の手引きと PCAOB AS 2201 はトップダウンのリスク基準で、財務報告リスクに関わる ITGC だけを対象にする(全システム一律ではない)〔二次〕 — [MBP Global: ITGC Audit Checklist](https://www.mbpgloballlp.com/insight-and-news/itgc-audit-checklist-sox)
- パイプライン実装の解説は「SOX は速いデプロイを禁じない。実証できる統制を求める」とし、低リスク・十分に試験済み・**可逆**な変更に事前承認の変更テンプレートを置くことで要件と速度を両立できると述べる〔二次・実務家〕 — [systemshardening.com](https://www.systemshardening.com/articles/cicd/sox-compliant-deployment-pipeline)

**FFIEC(米国の金融検査)**

- 「開発・調達・保守(DA&M)」冊子(2024-08-29。旧「開発・調達」冊子を置換)は、定型・計画的な変更に加えて緊急・予定外の変更を変更統制に含め、切り戻し計画を求める。緊急変更は、可能なら配備前に試験する(未試験の変更は元のリスクより大きな損害を起こしうる)、**緊急を宣言できる者と承認できる者をあらかじめ指名する**、すべての緊急変更を事後に検証する〔一次・抜粋〕 — [FFIEC IT Handbook: DA&M](https://ithandbook.ffiec.gov/media/m21ni0b3/ffiec_itbooklet_developmentacquisitionmaintenance.pdf)
- 変更の種類を routine(軽微な更新。あらかじめ定めた承認のワークフロー)/ major(詳細な計画・影響分析・試験)/ emergency に分ける、という整理は第三者の解説による(冊子の本文での確認は未了)〔二次〕 — [NETBankAudit](https://www.netbankaudit.com/resources/ffiec-development-acquisition-and-maintenance-booklet)

**日本(FISC・金融庁・IPA)**

- FISC 安全対策基準は第9版(2018-03)でリスクベースアプローチを導入した。すべてのシステムに一律の基準を当てるのでなく、個々のシステムのリスク特性に応じて対策を決める。ただし「重大な外部性」(為替・預金など、障害が他の金融機関や顧客へ広く及ぶ)や機微性を持つシステムには、社会的に合意された指針に基づく「高い安全対策」を求める〔二次・原典未読〕 — [SHIFT: FISC 安全対策基準の解説](https://service.shiftinc.jp/column/7738); [Fujitsu Cloud Direct](https://clouddirect.jp.fujitsu.com/cloudnavi/beginner/fisc.html); [e-Words](https://e-words.jp/w/%E9%87%91%E8%9E%8D%E6%A9%9F%E9%96%A2%E7%AD%89%E3%82%B3%E3%83%B3%E3%83%94%E3%83%A5%E3%83%BC%E3%82%BF%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%81%AE%E5%AE%89%E5%85%A8%E5%AF%BE%E7%AD%96%E5%9F%BA%E6%BA%96%E3%83%BB%E8%A7%A3%E8%AA%AC%E6%9B%B8.html)
- 同じ解説は、導入の動機として「基幹系以外のシステムにも基幹系と同じ水準を設定しておけば安心、という一律の選択」への懸念を挙げる〔二次〕 — [SHIFT](https://service.shiftinc.jp/column/7738)
- FISC の現行版: 2025-03 に第13版が公表されたとする解説がある一方、「第14版の要点」と題する記事もあり、**2026-11 時点の最新の版数は確認できていない** — [日本のIT全史](https://it.miyazaki.tv/fisc-system-audit-guidelines); [フリコン](https://freelance-concierge.jp/articles/detail/937)
- 金融案件の現場の実態(募集要項と参画者の話に基づく解説): 本番環境の作業は申請・承認・立会いが一組で、数営業日前までに申請、二人以上で実施、作業ログを報告。**緊急でも手順は省けない**。「実装だけなら1日の設定変更が、申請・レビュー・記録を含めると数日」〔二次・単一の解説〕 — [フリコン](https://freelance-concierge.jp/articles/detail/937)
- 金融庁「中小・地域金融機関向けの総合的な監督指針」II-3-4-1-2 の着眼点: 開発案件の企画・開発・移行の**承認ルールが明確**か、テスト計画を作りユーザー部門も参加して十分に試験しているか、開発担当者と運用担当者の分離など相互牽制の体制があるか、顧客の重要情報は**重要度判定とリスク評価を行い、重要度・リスクに応じた**管理ルールを定めているか。変更の種類ごとの承認経路までは規定していない〔一次〕 — [金融庁 監督指針 II 銀行監督上の評価項目](https://www.fsa.go.jp/common/law/guide/chusho/02c.html)
- IPA「非機能要求グレード 2018」は、最初に 3 つのモデルシステムから 1 つを選ばせる: 「社会的影響が殆ど無いシステム」(ごく小規模のインターネット公開システム/特定部門の限られた利用)、「社会的影響が限定されるシステム」(企業活動の基盤。停止が取引先・顧客にも及ぶ)、「社会的影響が極めて大きいシステム」(国民生活・社会経済活動の基盤。不特定多数が利用)。選んだモデルが重要項目 92 件の初期値を決める(238 メトリクス)。稼働率の基準値は順に 99% / 99.99% / 99.999%、RTO は 1 営業日以内 / 12 時間以内 / 2 時間以内〔一次(IPA の講義資料)と二次(基準値の表)〕 — [IPA: 非機能要求グレードの講義](https://www.ipa.go.jp/archive/files/000072715.pdf); [issoh.co.jp](https://www.issoh.co.jp/tech/details/8441)

### Inferences

- 既存の枠組みに共通する構造は 3 点。(1) 変更の種類ごとに承認の経路を変える、(2) 低リスクの層は「型」を事前に承認し、個々の実施では承認しない(証拠は型の承認記録と実行の記録へ移る)、(3) 緊急の層は承認を省かず順序を入れ替える(事後の評価を必須にする)
- 「低リスク」の中身を枠組みは定めない。ISO/IEC 20000-1 は「重大な影響を与えうる変更の基準」を方針で定めよと言うだけで、ITIL も組織に委ねる。層の線引きは採用する組織の責任、という作りが国際的な既定である
- 標準的変更は**実績で得て、失敗で失う**地位として運用されている(成功した変更からしか型を提案できない/失敗した標準的変更は PIR の対象/障害を起こせば再審査)。ただし取り消しの発動条件を数値で定めた公的な規定は見つからなかった
- 日本の金融の実務は、枠組み(FISC のリスクベースアプローチ)が層別を認めているのに、現場では「緊急でも省けない」一律の重い手順として現れている、という二次の記述がある。枠組みが許す層別と現場の運用の間に差がある可能性を示すが、単一の解説に依る

### Gaps

- ITIL 4 Change Enablement 実務ガイドの原文(変更モデルの定義、標準的変更の見直しの規定): 有償で未読。引用はすべて二次
- COBIT 2019 BAI06 の活動(activity)水準の記述、ISO/IEC 20000-1 の正規の本文: 未読
- FISC 安全対策基準の変更管理の基準項目の番号と本文、最新の版数: 未確認。**信頼できる一次の出典なし**
- 標準的変更の地位を取り消す数値の閾値(失敗 N 回など)を定めた規格・規制: 見つからなかった
- 主要行向け監督指針・金融庁「金融機関の IT ガバナンスに関する対話のための論点・プラクティスの整理」に変更の層別の記述があるか: 未確認

## 問い2: SRE と大手の実務は、サービスの重要度とロールアウトの設計で、マージ前の精査をどう置き換えているか

### Takeaway

大手の公開資料は、変更ごとの承認を厚くする代わりに、(a) サービスの重要度の層、(b) エラーバジェットという数値の門、(c) 影響範囲を絞った段階的な展開と自動ロールバック、(d) 可逆性(two-way door)の判定、で根拠の厚みを決めている。人のレビューは「最後の人手の工程」として薄く 1 段だけ残し、安全の大半をパイプラインへ移す形が共通する。

### Cited Findings

**サービスの重要度の層**

- Atlassian(Jira Service Management の文書): サービス層はそのサービスが事業の運営にどれだけ重要かを示すラベル。Tier 1 = 障害が顧客または収益に重大な影響、Tier 2 = 顧客体験を目に見えて劣化させるが利用は妨げない、Tier 3 = 軽微で気づきにくい影響、Tier 4 = 顧客体験に有意な影響なし。**大小を問わず全サービスに層を割り当てる**。層で自動化を起動できる〔一次・ベンダ文書〕 — [Atlassian Support: What are service tiers?](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-service-tiers)
- 同じ尺度の解説(Lee Atchison): Tier 1 の例はログイン・カード決済・権限・注文受付。「低〜中の重大度の Tier 1 の問題は、高い重大度の Tier 4 の問題より重要でありうる」(重要度の層と事象の重大度は別の軸)〔二次〕 — [The New Stack](https://thenewstack.io/how-service-tiers-can-help-to-avoid-microservices-disasters/)
- Google SRE: 開発チームが SRE に運用の引き受けを求めると、SRE は**サービスの重要度**と SRE チームの空きを測り、値すると判断すれば本番準備レビュー(PRR)を始める。PRR は「サービスの信頼性の要求を、その固有の詳細に基づいて特定する過程」〔一次〕 — [Google SRE Book: Evolving SRE Engagement Model](https://sre.google/sre-book/evolving-sre-engagement-model/); [USENIX ;login:](https://www.usenix.org/publications/loginonline/production-readiness-reviews-surprisingly-versatile-practice)
- 準備レビューを層で変える勧め: 「全部が重大」の罠を避け、マーケティングページの更新に決済処理の変更と同じ厳格さを当てない。サービスの重要度に応じた準備の層を設ける〔二次・ベンダ〕 — [DX: Production readiness checklist](https://getdx.com/blog/production-readiness-checklist)

**エラーバジェットを門にする**

- Google の方針例: サービスが SLO 以上なら、リリースはリリース方針どおり進む。直近 4 週間の窓でエラーバジェットを超えたら、P0 の問題とセキュリティ修正を除く**すべての変更とリリースを止める**。方針は罰ではなく、信頼性に集中する許可を与えるもの。停止の例外(全社的なネットワーク障害、他チームのサービスが原因、SLO の対象外の利用者による消費)も定める〔一次〕 — [Google SRE Workbook: Error Budget Policy](https://sre.google/workbook/error-budget-policy/)
- Google の実務者の補足: リリースの凍結は「最後の手段」で、反射的に凍結することが常に適切とは限らない。データに基づいて決める〔一次〕 — [Google Cloud Blog: Good housekeeping for error budgets](https://cloud.google.com/blog/products/devops-sre/good-housekeeping-error-budgetscre-life-lessons)
- カナリアは、時間と母集団の大きさで限られた、エラーバジェットのごく一部だけを危険にさらす。十分に小さいカナリアなら止めずに続けられる(「これがエラーバジェットの使い方」)〔一次〕 — [Google SRE Workbook: Canarying Releases](https://sre.google/workbook/canarying-releases/)

**影響範囲を絞った展開(マージ後の統制)**

- Amazon(Builders' Library): 本番の各波は one-box 段から始める(1 台・1 コンテナ・ごく一部の呼び出し。通常はそのリージョンまたは AZ の要求の高々 10%)。悪影響が出ればパイプラインが自動でロールバックし先へ進めない。典型のパイプラインは、one-box の後に 1 時間以上、最初のリージョンの波の後に 12 時間以上、以降の波ごとに 2〜4 時間以上待つ(bake time)。待つ間に、指標の所定のデータ点数(例: Create API へ 100 件以上の要求)を要求する。大半のデプロイは誰も見ていないので既定は保守的で、全リージョンへ約 4〜5 営業日。「より大きい、または重要度の高いサービスは…」と続く(抜粋はここで切れており、続きは未読)〔一次・抜粋〕 — [AWS Builders' Library: Automating safe, hands-off deployments](https://aws.amazon.com/builders-library/automating-safe-hands-off-deployments)
- 同じ仕組みを Amazon の社員は「安全はパイプラインにあり、誰かの午後にあるのではない。コードレビューは**最後の人手の工程**」と要約する〔二次・社員の投稿〕 — [LinkedIn 投稿](https://www.linkedin.com/posts/baskarada_automating-safe-hands-off-deployments-activity-7480100518959386626-PXuE)
- Meta の Diff Risk Score(2025-08-06): 微調整した Llama で、コード変更が本番障害(SEV)を起こす確率を予測する。主要なコードフリーズをなくし、機微な期間でも低リスクの変更を着地させた。2024 年のある大きな催事では、従来は凍結されていた 10,000 件超の変更を、本番への影響を最小にして着地させた〔一次・自社報告〕 — [Engineering at Meta: Diff Risk Score](https://engineering.fb.com/2025/08/06/developer-tools/diff-risk-score-drs-ai-risk-aware-software-development-meta)
- DRS の閾値は百分位で表す(P5 = 最も安全な 5% だけ通す、P50 = 安全な 50%)。「差分の 10% に印を付けて、障害を起こす変更の 60% を捕まえる」ような再現率に最適化。約 20 のリスク認識機能(accept-to-ship、コードフリーズの管理、レビュア推薦)を支える。RADAR は閾値を P25 → P50 へ緩めて承認率を 60.31% にした〔一次・原論文(arXiv)・抜粋〕 — [arXiv 2605.30208: RADAR](https://arxiv.org/html/2605.30208v1)
- 先行する論文は、閾値を**チームまたは組織が設定**し、それを超える差分の着地を止める仕組みとして記述する(厳格な凍結から「code chill」へ)〔一次・原論文〕 — [arXiv 2410.06351](https://arxiv.org/html/2410.06351v1)
- Rootly(2026): 安全の境界を「マージ」から「ロールアウト」へ移した。重要な機能はすべてフラグの後ろで出荷し、チーム → 少数の顧客 → 10% → 全員へ広げる。10% で壊れたらまずフラグを切る。ただし**状態を持つ変更には本物のロールバック計画が要る**。行数の規則をやめ、リスクのラベルに置き換えた(5,000 万行の表の索引を変える 12 行の PR は `risk:high`)〔一次・自社報告〕 — [Rootly: Why we got rid of our small-PR rule](https://rootly.com/blog/why-we-got-rid-of-our-small-pr-rule)

**レビューの権限の構造(Google)**

- 変更には 3 種の承認「ビット」が要る: 別の技術者の LGTM(正しさと理解しやすさ)、コードオーナーの承認(そのディレクトリにふさわしいか)、言語の readability の承認(様式)。1 人が 3 つを兼ねてよい。オーナーで readability を持つ技術リーダーは別の 1 人の LGTM だけで提出でき、権限のないインターンは同じ変更にオーナーかつ readability 保持者の承認を要する〔一次〕 — [Software Engineering at Google, ch.9](https://abseil.io/resources/swe-book/html/ch09.html)
- 通常は 1 人のレビュアで所有権と readability の要件を満たす。オーナーであっても自分のコードはレビューを受ける〔一次・原論文〕 — [Sadowski et al., ICSE-SEIP 2018](https://sback.it/publications/icse2018seip.pdf)

**可逆性(one-way / two-way door)**

- Bezos の株主への手紙(2016 年版、一次): 「画一的な意思決定の過程を決して使わない。多くの決定は可逆的な two-way door で、軽い過程を使える」〔一次〕 — [About Amazon: 2016 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders)
- 2015 年版の該当箇所(二次の引用): Type 1(不可逆またはほぼ不可逆)は「方法的に、慎重に、ゆっくり、熟慮と協議をもって」決める。Type 2(変更・取り消しできる)は「判断力の高い個人または小さな集団が素早く」決めてよい。大きな組織は Type 2 の決定に重い Type 1 の過程を当てがちで、遅さ・無思慮なリスク回避・実験の失敗を生む、という警告が主旨〔二次。原文は未読。引用元の Business Insider は「1997 年の手紙」と書くが、他の解説はすべて 2015 年版とする〕 — [Business Insider](https://www.businessinsider.com/amazon-jeff-bezos-letter-reversible-decisions-1997-hq2-new-york-2019-2); [RCM ThinkLabs](https://rcmlabs.io/blog/one-way-door-two-way-door-type-1-type-2-decisions)

### Inferences

- 大手の実務で根拠の厚みを決める軸は少なくとも 4 つあり、互いに独立である: サービスの重要度(層)、そのサービスの現在の健全さ(エラーバジェット)、変更の影響範囲(展開の段)、変更の可逆性。「変更のリスク」を 1 本の尺度にまとめる製品(問い4)は、この 4 軸のうち主に 3 つ目と 4 つ目しか見ていない
- エラーバジェットは**同じ変更でも時期によって通る/通らないが変わる**門である。層別を静的な分類表としてだけ持つ設計には無い性質
- 段階的な展開が精査の代わりになるのは、可逆な変更に限られる。Rootly は状態を持つ変更を、Amazon の仕組みは自動ロールバックを前提にしており、不可逆な変更(スキーマ・データ移行)が各社の「常に人」の一覧に入る理由と整合する
- Google の 3 ビットは、承認の厚みを変更の種類でなく**作者の資格**で変える設計である(同じ変更でも作者によって要る承認の数が違う)。AI 時代の方針(問い4)で「エージェントが書いた PR は人なしでは通さない」とする規則と同じ型

### Gaps

- Google・Meta・Amazon・Netflix・Uber がサービス層(tier 0〜3)ごとに課す要件の違い(デプロイ方針、レビュアの数、bake time)を具体的に示す一次資料: 見つからなかった。Amazon の「重要度の高いサービスは…」の続きは未読
- Netflix・Uber の変更安全の実務(Kayenta の自動カナリア分析など)は検索結果の二次の言及だけで、一次は未読
- Microsoft の Safe Deployment Practices(リング展開): 今回は当たれていない
- エラーバジェットによる凍結が実際にどの程度発動されているかの独立の調査: 見つからなかった

## 問い3: 事業の段階・利用者の規模・任務の重要度で、過程の厳格さを変えることを定めた公開の指針

### Takeaway

「厳格さを重要度で段階づける」ことを要求水準の表まで落として定めているのは安全・公共の分野(NASA、ESA/ECSS、英国 GDS、IPA)で、どれも分類を先に決め、分類が適用する要求の数と深さを決める。商用ソフトウェアの世界では同じ考え(Kent Beck の 3X、Fowler の犠牲的アーキテクチャ、GDS の alpha の使い捨て)が**指針・随筆の水準**にとどまり、PoC と 1,000 万人規模の本番で承認の閾値をどう変えるかを数値で示した公開資料は見つからなかった。

### Cited Findings

**NASA NPR 7150.2D(ソフトウェア工学要求)**

- 要求の適用は NASA 全体のソフトウェア分類で決める。分類の根拠は 5 つ: (1) システム内での使われ方、(2) 主要計画にとってのシステムの重要度、(3) **人がそのシステムに依存する程度**、(4) 開発・運用の複雑さ、(5) 機関の投資の大きさ。Class A〜E が工学系、Class F が業務・IT 基盤。「要求対応表(Requirements Mapping Matrix)を使い、低いクラスほど適用する要求の数と厳格さを減らす」〔一次〕 — [NPR 7150.2D Appendix D](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_7150_002D_&page_name=AppendixD)
- 複数のクラスに当たるように見えるときは**高いほうを割り当てる**。分類の争いは工学と安全・任務保証の二系統の技術権限で解き、最終は NASA 主任技師〔一次〕 — [NPR 7150.2D Appendix D](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_7150_002D_&page_name=AppendixD)
- Class A = 有人宇宙システム、Class B = 無人宇宙システムまたは大型航空機。Class E = 設計概念・研究・技術・汎用: 「設計概念や仮説を探るために開発し、運用中または建造予定の Class A〜C のシステムの**決定には使わない**ソフトウェア」。Class E の欠陥は 1 人か小集団の生産性に響くだけ。**Class E は安全上重要(safety-critical)であってはならず、安全上重要なら Class D 以上にする**〔一次〕 — [NPR 7150.2D Appendix D](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_7150_002D_&page_name=AppendixD)
- 分類の決定、要求対応表、独立の分類評価の結果は、計画の存続期間にわたり記録を保つ(SWE-176)。分類そのものが要求(SWE-020)〔一次〕 — [NPR 7150.2D Appendix C](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_7150_002D_&page_name=AppendixC)
- 版による差: 2A・2B 版は Class A〜H(F〜H が業務・IT)の 8 クラスだった。現行の 2D は A〜F の 6 クラス〔一次〕 — [NPR 7150.2B](https://nodis3.gsfc.nasa.gov/displayAll.cfm?Internal_ID=N_PR_7150_002B_&page_name=ALL); [NPR 7150.2D Appendix C](https://nodis3.gsfc.nasa.gov/displayDir.cfm?Internal_ID=N_PR_7150_002D_&page_name=AppendixC)

**ESA / ECSS(ECSS-Q-ST-80C Rev.2、2025-04-30)**

- ソフトウェアの重要度区分 A〜D は、関わる機能の区分(I〜IV)と**補償手段の有無**で決まる。区分 I の機能に関わり補償手段が無ければ A、補償手段(ハードウェア実装・別のソフトウェア実装・運用手順)があれば B へ下がる(補償に使うソフトウェア側は上の区分になる)。附属書 D の適用表が、条項ごとに区分 A〜D への適用(Y/N/条件つき)を定める。**セキュリティは重要度と独立に適用しうる横断の活動**と明記〔一次・抜粋〕 — [ECSS-Q-ST-80C Rev.2](https://ecss.nl/wp-content/uploads/2025/05/ECSS-Q-ST-80C-Rev.2(30April2025).pdf)
- 第三者による独立の検証・妥当性確認(ISVV)は区分 A・B に要求。独立性の緩和(同じ組織内の独立チームなど)は**顧客の専権**〔一次(ハンドブック、2012)〕 — [ECSS-Q-HB-80-03A](https://ecss.nl/wp-content/uploads/handbooks/ecss-q-hb/ECSS-Q-HB-80-03A26January2012.pdf)
- コード網羅率の目標(ECSS-E-ST-40C、Rev.1 に基づく表): 文網羅・判定網羅は A・B で 100%、C・D は顧客との合意。MC/DC は A だけ 100%〔二次・ベンダの要約〕 — [LDRA: The ECSS Series](https://ldra.com/ecss-series)
- 区分 A は稀にしか適用されず、通常は人命の喪失につながりうるソフトウェアに限られる〔二次〕 — [SEAC](https://seac-space.com/ecss-software-assurance)

**英国 GDS のサービス標準(段階 × 規模)**

- alpha: 試作を作り、最も危うい前提を試す。「本番品質のコードではなく、考えを試すのに足りるだけの複雑さのものを作る。**alpha の終わりにはコードを捨てるつもりでいる**」。alpha のサービスは公衆が使えてはならない〔一次〕 — [GOV.UK Service Manual: How the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works)
- 試作のコードは本番のコードと同じ基準を満たさなくてよい(安全である必要も、大量の通信で動く必要もない)。「**試作のコードをそのまま本番へ写してはならない**」〔一次〕 — [GOV.UK Service Manual: Making prototypes](https://www.gov.uk/service-manual/design/making-prototypes)
- 評価の時点: alpha の終わり、private beta と public beta の間、public beta と live の間。中央政府の取引型サービスは(職員だけが使う内部用でも)評価が必須〔一次・省の手引き〕 — [GOV.UK: Check if you need to meet the Service Standard](https://www.gov.uk/service-manual/service-assessments/check-if-need-to-meet-service-standard); [Defra](https://digital.defra.gov.uk/service-assessments)
- 規模による閾値: 年 **100,000 件超**の取引が見込まれるか、複数の組織の職員が使うなら省庁横断の評価団。それ未満は自省の評価団(**基準は同じ、評価する者が変わる**)。認定された様式作成基盤を使い年 **10,000 件未満**なら評価は不要〔一次〕 — [GOV.UK: Check if you need to meet the Service Standard](https://www.gov.uk/service-manual/service-assessments/check-if-need-to-meet-service-standard)
- 経緯: 2014 年、GDS は年 10 万件超のサービス(180 余り、政府のオンライン取引の 99% 超)だけを自ら評価し、それ未満は各省の自己評価へ委ねた。「評価の基準と道具は大きいサービスと同じ」〔一次〕 — [GDS Blog 2014-06-17](https://gds.blog.gov.uk/2014/06/17/meeting-the-standard-regardless-of-size/)
- 2026-04-01 にデジタル・技術の支出統制が置き換えられ、各省が大半の支出を自ら決めるようになった、との記述がある〔二次・研修事業者。一次は未確認〕 — [Government Agile Training](https://government-agile-training.co.uk/guides/discovery-alpha-beta-live)

**商用ソフトウェアの指針(随筆・モデル)**

- Kent Beck の 3X(Explore / Expand / Extract): 探索は安い無相関の実験を数多く、拡大は当たった 1 つに集中して障害を順に越える、抽出は再現できる手順と規模の経済。「コードの書き方、プロジェクトの進め方、採る人、組織の形は 3 つの段階でまったく違う」。Facebook が大きく、成長し、革新的でいられた理由を、段階ごとに案件を違う流儀で扱ったことに求める〔一次(本人の発言の書き起こし)・二次(要約)〕 — [The Pragmatic Engineer: Kent Beck](https://newsletter.pragmaticengineer.com/p/how-kent-beck-shapes-the-software); [YouTube 書き起こし](https://www.youtube.com/watch?v=ddHQQtjIOpw)
- 3X の聞き手の要約では、探索の段階は「長期の持続性がまだ目標でないので、手早く粗い解が許される」、抽出の段階で「リファクタリングや自動試験のような長期の投資が価値を持つ」〔二次・個人の要約〕 — [LinkedIn 投稿](https://www.linkedin.com/posts/kentbeck_3x-explore-expand-extract-kent-beck-activity-7155980267646541824-xpIm)
- Martin Fowler「犠牲的アーキテクチャ」: 数年後に今作っているものを捨てることを今受け入れる。**ただし内部品質を捨てることではない**(内部品質の犠牲は置き換えの時期より早く跳ね返る)。良いモジュール境界が要る。既存システム内の新機能にも当てはまり、一部の利用者だけに出して犠牲的に作ってよい〔一次〕 — [martinfowler.com: SacrificialArchitecture](https://martinfowler.com/bliki/SacrificialArchitecture.html)
- 同記事が引く Jeff Dean の目安: 現在の約 10 倍の成長に向けて設計し、約 100 倍の前に書き直す計画を立てる(「X で正しい設計は 10X・100X ではまったく誤りでありうる」)〔二次〕 — [InfoQ 2014-11](https://www.infoq.com/news/2014/11/sacrificial-architecture/)
- IPA 非機能要求グレードの 3 モデル(問い1 に記載)は、利用者の広がり(特定部門 → 取引先・顧客 → 不特定多数)で要求水準の初期値を変える日本の公的な例 — [IPA](https://www.ipa.go.jp/archive/files/000072715.pdf)

### Inferences

- 安全・公共の分野の共通の作り: **分類を先に、要求を後に**。分類は記録され、争いの裁定者が決まっており、迷えば高いほうへ寄せる。低い区分は「要求を減らす」と明文化され、減らした後に残る最小限(NASA Class E でも分類と記録は要る)がある
- 「探索用のソフトウェアは軽くてよい」には、どの枠組みも**出口の条件**を付けている: NASA は「運用システムの決定に使わない」「安全上重要でない」、GDS は「公衆が使えない」「本番へ写さない」。軽い層の定義は性質(探索的)でなく**境界(誰が使えるか・何の決定に使うか)**で書かれている。PoC が本番へ滑り込む経路を塞ぐのは、この境界の条件である
- GDS の閾値は「規模が大きいと基準が上がる」のではなく「**基準は同じで、評価者の独立性が上がる**」設計。規模に応じて変えるものを、要求の中身でなく検証の独立性にする選択肢がある(ECSS の ISVV も同じ軸)
- ECSS の補償手段による区分の引き下げは、「別の統制があれば重要度を下げてよい」を規格として認めた例で、問い2 の「段階的な展開があればマージ前の精査を薄くしてよい」と同型。ただし ECSS は引き下げの条件を別規格の条項で縛り、緩和の権限を顧客に置く
- 商用の指針(3X・犠牲的アーキテクチャ)は段階で流儀を変えよと言うが、**段階の移行をいつ・誰が宣言するか**を定めない。Fowler は「捨てる時期を決めるのは書いたチーム」とするだけである

### Gaps

- 「PoC」と「利用者 1,000 万人規模の本番」で承認・証拠の閾値をどう変えるかを数値で示した公開資料: **見つからなかった**。スタートアップの段階モデルと工学実務の厳格さを結ぶ、査読のある研究にも当たれていない
- Thoughtworks(Technology Radar など)・DORA・Team Topologies が「過程の厳格さを製品の成熟度に合わせよ」と明示的に書いた箇所: 今回の検索では一次資料を特定できなかった(DORA は問い5 のとおり重い承認一般を否定するが、段階依存の記述は未確認)
- NASA のクラスごとの適用要求数、NASA-HDBK-2203 のテーラリングの詳細: 未読
- ESA の区分 I〜IV の機能区分の定義(ECSS-Q-ST-30 / 40): 未読
- IEC 62304・ISO 26262・DO-178C など他分野の安全度水準は、今回の範囲では調べていない

## 問い4: 2025〜2026 年に公開された AI の自動承認・自動マージの方針は、リスク層をどう定義しているか

### Takeaway

低リスクの定義は 5 つの型の組合せに収まる: (1) パスの許可・除外、(2) 規模の上限、(3) 変更の種類(文書・試験・依存の更新など)、(4) モデルによるリスクの評定、(5) 常に人へ回す領域の一覧(認証・課金・データ移行・インフラ・承認の仕組み自体)。**利用者に見える振る舞いの変化**を層の境界に使う例は Anthropic の分類器の例と Cursor の雛形にある。**既存の設計決定(ADR・Design Doc)に沿っていることを低リスクの条件にする方針は、今回見つからなかった**(設計文書は「人が握るもの」として除外側に置く例だけがある)。サービスの重要度や事業の段階を層に織り込む製品も見つからず、織り込みは「どのリポジトリで有効にするか」という利用者の選択に任されている。

### Cited Findings

**製品が提供する層の定義**

- **Claude Approvals(Anthropic)**: 条件が読めるのは PR の事実(変更行数、開いた者、対象ブランチ)と分類器の答え(モデルの判断)。CI の結果は読めない。文書の自作分類器の例 `change_risk` の定義は「**high: サインイン・課金・データ移行に触れる。medium: 利用者に見える振る舞いを変える。low: それ以外。2 つ当てはまるなら高いほう**」。使い方の例は「2 人。リスクが低ければ 1 人で足りる」(`repo/change_risk = low` で `seats: 2` → `1`。Claude は `comments` のまま = 承認しない)〔一次・抽出で本文を確認〕 — [Claude Approvals classifiers](https://code.claude.com/docs/en/approvals-classifiers); [Claude Approvals](https://code.claude.com/docs/en/approvals)
- 同文書は、PR の作者の文章が分類器の答えを誘導しうること、誘導された答えが必要な人数を下げうることを自ら書く〔一次〕 — [approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)
- **Cursor(公式の雛形「Assess PR risk and assign reviewers」)**: 5 段。Very Low(即承認・レビュア不要: typo・コメント・文書のみ、ログ文字列、試験のみ、振る舞いを変えない小さな内部リファクタ、軽微な UI の文言、共有面に影響しない範囲の明確なバグ修正、main へ入った変更の revert、既存の表への列の追加だけの DB 移行)/ Low(不明確でなければ承認)/ Medium(レビュー必須: 共有サービス・中核ライブラリ、**認証・課金・権限のロジック**、多くの利用者が使うフロー、本番コードの振る舞いの変更)/ Medium-High(ジョブキュー、インフラ、共有 SDK、データモデル。専門家を割り当て、自分では承認しない)/ High(承認しない)。**内部専用のツール(管理画面、開発者用ユーティリティ)の定型の保守は Low か Very Low**。ただし新しいセキュリティ境界・認証や権限の変更・中核インフラは例外。不明なら人へ寄せる。PR の内容は敵対的なものとして扱う。CODEOWNERS のレビューが要るなら承認しない〔一次・ベンダの雛形〕 — [Cursor: Assess PR risk and assign reviewers](https://cursor.com/workflows/autonomous-agents/assign-pr-reviewers)
- **CodeRabbit の Merge Risk**: その PR が**持ち込むか悪化させる具体的なリスク**を数える(正しさ、データ完全性、セキュリティ、可用性、実行時・デプロイ時の振る舞い、権限、**ロールバックの難しさ**、レビューが覆えなかった部分)。**数えないもの: 触れたコードの重要さ**、ロールアウト一般の不確かさ、以前からの設計負債、意図した設計上の取引、未発見のバグの可能性。重要さを数えさせるには利用者が指示を足す(例: 課金の変更を高リスクと記す)。別に Triage の Risk(Low/Medium/High)があり、両者は食い違いうる(Triage で Low の PR が Merge Risk では Moderate のことがある)〔一次・ベンダ文書〕 — [CodeRabbit: Merge Risk](https://docs.coderabbit.ai/pr-reviews/merge-risk); [CodeRabbit: Choose an approval policy](https://docs.coderabbit.ai/pr-reviews/approval-policies)
- CodeRabbit は作者の所属チームで上限を変えられる(例: platform-leads・sre は Moderate まで、contractors は Minimal だけ、その他は Low)〔一次〕 — [CodeRabbit: Approval risk limits](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits)
- **GitHub Copilot**: 層の手段は**パスだけ**。1 行 1 glob で最大 15。変更された**全ファイル**がどれかの glob に合うときだけ承認が数えられる。空欄は全ファイル。「承認を出させる」と「承認を必須承認に数える」は別の切替え〔二次(第三者の検証記事)。GitHub の文書での上限値の確認は未了〕 — [DEV Community](https://dev.to/pwd9000/copilot-can-now-approve-pull-requests-should-it-count-toward-your-branch-protection-2b78); [Keyhole Software](https://keyholesoftware.com/ai-pull-request-approval-copilot)
- GitHub コミュニティの助言: パスは最初は狭く(文書・試験・UI の文言)。`.github/`、`CODEOWNERS`、移行、IaC、ビルド・導入スクリプト、エージェントの指示ファイル(`AGENTS.md`、`.github/copilot-instructions.md`、`.claude/`)は人へ〔二次・利用者の投稿〕 — [GitHub Community Discussion #211010](https://github.com/orgs/community/discussions/211010)
- **Greptile**: 5/5 の信頼度と低リスクの分類を要し、認証・秘密情報・課金に触れる変更は常に除外〔二次〕 — [Keyhole Software](https://keyholesoftware.com/ai-pull-request-approval-copilot)
- **Macroscope**: 自動承認してよいもの(文書、試験、単純な修正、機械的な編集)と決してしないもの(認証、課金、セキュリティ、インフラ、破壊的なスキーマ変更、**レビューの設定**)を方針ファイルに書く。正しさのレビューで MEDIUM 以上の指摘があれば承認しない。有効化は「**低リスクのリポジトリ(文書サイトや内部ツール)から。決済サービスからではない**」〔一次・ベンダ〕 — [Macroscope](https://macroscope.com/content/how-to-speed-up-pull-request-approvals-safely)

**組織が公開した層の定義(既存メモに無い細部)**

- **Reddit**(公開日は未確認。添付の図は 2026-10 までの障害数を含む): モデルが付けたラベルを**決定的な方針コード**へ渡し、すべての門を満たすときだけ承認。門: モデルの評定が低リスクかつ複雑さが低〜中、中・高の重大度の指摘が 0、作者・リポジトリ・**SOX 準拠**・機微なパスによる人のレビュー必須の制限に当たらない。「モデルは証拠を出すが、その証拠が承認に足るかは方針が決める」。全社の障害数は自動承認の効果を分離しないと自ら断る〔一次・自社報告・抜粋〕 — [r/RedditEng](https://www.reddit.com/r/RedditEng/comments/1y3wbkw/we_let_ai_approve_prs_at_reddit_heres_what)
- **カウシェ**: 人へ回す領域 — DB スキーマ・Proto 定義の変更(**ロールバックが難しい、クライアント互換性**)、Terraform(plan を人が見てから apply)、認証・決済フロー、**実装計画・Design Doc(「実装の方向性を決めるものなので人間が握る」)**、大規模なアーキテクチャ変更・複数サービスにまたがる変更。原則は「不可逆な変更や手戻りコストの高い領域」。前提として**危険度マップ**(決済フローは critical、補助機能は low など)が要る、「これがないと AI はすべての変更を同じ優先度で扱ってしまう」〔一次・抽出で本文を確認〕 — [カウシェ Tech Blog](https://zenn.dev/kauche/articles/e051583461c181)
- **Intercom**: 規模・複雑さ・範囲が大きい PR は承認せず分割を求める(小さく刻む動機づけ)。どの技術者もいつでも人のレビューを求められる(自動承認は強制しない)。出荷した者が本番の挙動を見てロールバックに備える責任は変わらない。監査法人(Schellman)と拡大の前に協議〔一次・自社報告〕 — [Intercom Blog](https://www.intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe)
- **Ona**: 6 条件(1,000 行未満、protobuf・DB 移行・インフラと CI 設定・認証認可・監査ログと監視の変更なし)。条件は、人のレビュアが承認以外に何も足さなかった PR を 2 週間追って見つけた型から書いた。技術者は自分で低リスクと分類できない〔一次・自社報告〕 — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)
- **Rootly**: リスクのラベルの 69% は作者(多くはコーディングエージェント)が付けていた。作者とレビュアの評定の一致は約 77%、レビュアが高く付けたのが約 22%。`risk:low` を medium へ上げられた PR は後追いの修正を要することが多かった。Rewind は約 10,000 行超の差分を人へ回す(レビュー能力の都合)〔一次・自社データ〕 — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request)
- 既存メモにある定義(再掲しない): Cloudflare(行数 ≤10 / ≤100 / >100 と `auth/`・`crypto/` のパス)、Customer.io(Routine / Structural / Critical。触れた領域の最高リスクを適用)、Rewind(決定的な評決エンジン、「誰が承認できるかを変える変更」は常に人)、Vercel(認証・決済・インフラは人。原文は 404)、Meta RADAR(DRS の百分位) — `industry_practice.md` 問い2

**利用者の割合についての独立の指摘**

- 「ほぼ全 PR(95% など)が低リスク」という前提を支える公開の出典は見つからない。公表された実績はそれよりかなり低い: Intercom 約 19%、Rewind 約 40%、Customer.io 60% 超。数値には選択の偏りがある(自動承認は既に低リスクと判定された変更にだけ適用される)〔二次・独立の解説〕 — [Keyhole Software](https://keyholesoftware.com/ai-pull-request-approval-copilot)

**層の定義の比較**

| 方針 | パス | 規模 | 変更の種類 | 利用者に見えるか | モデルの評定 | 常に人の領域 | サービス重要度・段階 |
|---|---|---|---|---|---|---|---|
| Claude Approvals(例) | 規則の `paths` | 行数を条件に読める | — | **medium の定義** | 自作分類器 | サインイン・課金・データ移行(例)、保護ファイル | なし(リポジトリ単位) |
| Cursor(雛形) | CODEOWNERS | 複数ファイル = Medium | 5 段の例示 | 多くの利用者のフロー = Medium | あり | 認証・課金・権限、インフラ、データモデル | **内部専用ツールは低く扱う** |
| CodeRabbit | override | — | — | — | Merge Risk 5 段 | 利用者が指示で足す | **コードの重要さは数えない**(既定) |
| GitHub Copilot | glob 15 本まで | — | — | — | — | パスの外すべて | なし |
| Reddit | 機微なパス | — | — | — | リスク + 複雑さ | SOX、作者・リポジトリの制限 | リポジトリの制限 |
| カウシェ | 危険度マップ | — | 日常の開発は対象 | — | あり | スキーマ・Proto・Terraform・認証決済・Design Doc | 事業の性質を前提に明記 |
| Ona | 6 条件 | 1,000 行未満 | — | — | 自動分類 | 移行・インフラ・認証・監査ログ | なし |

### Inferences

- 層の境界に使われている判定基準は、突き詰めると 3 つ: **不可逆性**(スキーマ・データ移行・公開インタフェース)、**信頼の境界**(認証・権限・秘密・承認の仕組み自体)、**金銭**(課金・決済)。規模の上限は「レビューの能力」の代理、パスはこの 3 つの代理として使われている
- 「利用者に見える振る舞いを変えるか」は、Anthropic の例では low と medium を分ける唯一の基準になっている。ただし評定するのはモデルで、PR の文章で誘導できると同じ文書が書く。決定可能な条件(パス・行数)と、モデルの判断に頼る条件(利用者に見えるか・リスク)は、改ざん耐性が違う。Reddit・Rewind は後者を証拠にとどめ、可否は決定的なコードに決めさせている
- CodeRabbit が「触れたコードの重要さを数えない」と明記していることは重要な設計上の分岐点。製品の既定の「リスク」は**変更の出来**(欠陥を持ち込んだか)を測り、**対象の重要度**(壊れたら何が起きるか)を測らない。問い1〜3 の枠組みが層別の主軸に置くのは後者である。対象の重要度は、利用者がパス・指示・危険度マップで自分で持ち込まないと層に入らない
- 事業の段階・サービスの重要度は、どの製品でも「どのリポジトリで有効にするか」「上限をどこに置くか」という設定に畳まれており、PoC と大規模な本番で既定が変わる仕組みは無い。組織の方針でも明示は稀で、カウシェが「toC の EC で、決済・認証以外はロールバックで迅速に対応できる」という事業の前提を書いている程度(既存メモ)
- 既存の設計決定との結び付きは、見つかった範囲では**逆向き**にしか現れない(設計文書の変更は人へ)。「承認済みの設計の範囲内の実装だから低リスク」という条件は、検証が自由な文の意味の照合になり、機械で閉じにくい。方針に現れない理由の 1 つと推定される(推定であり、出典は無い)
- Ona の条件の作り方(人のレビュアが何も足さなかった PR の型から帰納)と、ITIL の標準的変更の作り方(成功の実績がある変更から型を作る)は同じ手続きである。一方、失敗したときに型の地位を見直す仕組みは、AI の方針の側では Rewind(門を満たさなくなれば展開を止める)と Rootly の提案(重大な障害で方針を停止)にあるだけで、製品の機能としては見つからなかった

### Gaps

- 既存の設計決定(ADR・RFC・Design Doc)への適合を低リスクの条件にする AI 承認の方針・製品: **見つからなかった**(検索語: design doc / ADR / RFC / already approved。不在の観察であり、存在しないことの確認ではない)
- Vercel のリスク分類の方法: 原文が 404 のまま。Vercel Agent の設定には「低リスクの PR を自動承認するか」の選択があるが、低リスクの定義は文書から読み取れなかった — [Vercel KB](https://vercel.com/kb/guide/vercel-agent-code-review)
- Reddit の記事の公開日、適用範囲(自動承認の割合)、SOX の制限の中身: 抜粋だけで未読
- Copilot の glob の上限(15)と「全ファイル一致」の条件: GitHub の一次文書では未確認(第三者 2 件が一致)
- モデルによるリスク評定の正確さ(低リスクと評定された変更の事後の障害率)を第三者が測った資料: 見つからなかった

## 問い5: 重い変更承認は障害を減らすか(有効性の証拠)

### Takeaway

独立の証拠は 2 系統あり、同じ向きを指す。DORA(調査・相関)は、チーム外の承認機関による重い承認が速度を落とし、変更失敗率の低さとは結び付かないと報告する。英国の金融規制当局 FCA(規制対象の企業のデータ)は、CAB が審査した大きな変更の 90% 超を承認していたと報告し、保証の仕組みとしての有効性に疑問を呈した。ただしどちらも観察研究で、因果は示さない。DORA が勧めるのは承認の廃止ではなく、同僚レビューと自動化への置き換えである。

### Cited Findings

- **DORA 2019**(State of DevOps Report): CAB や上級管理者など外部の機関の承認を重要な変更に求める組織の回答者は、低パフォーマーである確率が **2.6 倍**。より正式な承認過程が変更失敗率の低さと結び付くという仮説を「支持する証拠は見つからなかった」。承認が増えると過程が遅くなり、より大きなバッチをより低い頻度で出すことになり、本番への影響が大きくなる、という仮説は**データに支持された**。一方「明確に理解された変更過程」は速度と安定性を高め、燃え尽きを減らす〔一次・調査研究(自己申告の横断調査)〕 — [2019 Accelerate State of DevOps Report](https://dora.dev/research/2019/dora-report/2019-dora-accelerate-state-of-devops-report.pdf)
- 同報告の勧め: 外部の変更承認から離れ、開発過程の中の**同僚レビューに基づく承認へ「左へ寄せる」**。自動化(継続的な試験・統合、監視と可観測性)で悪い変更を早く検出・防止・修正する。「継続的デリバリーは従来の変更管理より優れたリスク管理の手法」〔一次〕 — [State of DevOps 2019](https://services.google.com/fh/files/misc/state-of-devops-2019.pdf); [DORA: 2019 report](https://dora.dev/research/2019/dora-report/)
- DORA の現行の手引き(Streamlining change approval): 落とし穴として「**本番の安定性の問題に、過程と重い承認を足して応じること**」を挙げ、リードタイムとバッチを膨らませて悪循環を作ると警告。代わりに変更を速く安全にする投資を勧める〔一次〕 — [DORA: Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/)
- **Accelerate(2018、Forsgren・Humble・Kim。2014〜2017 年の調査データ)**: 4 つの承認の形(外部の機関/高リスクの変更だけ承認/同僚レビュー/承認なし)を比べた。外部の承認はリードタイム・デプロイ頻度・復旧時間と負の相関、**変更失敗率とは相関なし**。「実のところ、変更承認の過程をまったく持たないより悪い」。勧めは、同僚レビューに基づく軽い承認とデプロイパイプラインの組合せ〔一次の引用を二次経由で確認。書籍は未読〕 — [Wikipedia: Change-advisory board](https://en.wikipedia.org/wiki/Change-advisory_board); [Octopus Deploy](https://octopus.com/blog/change-advisory-boards-dont-work); [Harness](https://www.harness.io/blog/change-advisory-board-really-needed)
- **FCA「Implementing Technology Change」(2021、複数企業の横断レビュー、2019 年のデータ)**: 企業が「major」とした変更は、他の種類の変更より障害に至る確率が **2 倍超**(複雑さと、小さく分けられないことが理由とされた)。大きな変更の主要な保証の統制は CAB だったが、**CAB は審査した大きな変更の 90% 超を承認し、2019 年に 1 件も却下していない企業もあった**。「保証の仕組みとしての CAB の有効性に疑問が生じる」、多くの CAB は保証でなく「航空管制」の役をしている可能性。**小さく頻繁なリリースの企業は、長いリリース周期の企業より変更の成功率が高く**、アジャイルを効果的に使う企業は変更による障害が少ない。障害に至る変更の割合が最も低い企業は IT 予算の 50〜75% を変更の活動に充てていた。緊急変更に起因する障害の節もある〔一次・規制当局の調査〕 — [FCA: Implementing Technology Change](https://www.fca.org.uk/publications/multi-firm-reviews/implementing-technology-change)
- 同レビューについての法律事務所の解説: CAB は効果的な異議なしに「判を押す」傾向。企業の自己評価(大きな変更のリスクを評価・承認する能力に自信がある)は回答の偏りを含む可能性が高く、FCA の所見と合わない〔二次〕 — [Osborne Clarke](https://www.osborneclarke.com/insights/fca-publishes-analysis-risks-impact-new-technology)
- 反対の主張(ベンダ): よく機能する CAB は変更の成功率を高め障害を減らす、とするが、**数値も出典も示していない**〔ベンダ〕 — [Freshworks](https://www.freshworks.com/freshservice/change-advisory-board/)
- AI 承認の文脈での類似の観察(既存メモ): Rootly の自社データでは人の承認の 90.5% がレビューコメントなし — `industry_practice.md` 問い2。Intercom は「過去の障害はすべて人が承認した変更で起きた」と述べる〔自社報告。Rewind のブログ経由〕 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)

### Inferences

- 2 系統の証拠が否定しているのは「**チームの外の機関による、個々の変更の事前承認**」であって、承認一般でも層別でもない。DORA は同僚レビューを残し、Accelerate が比べた 4 つの形には「高リスクの変更だけ承認」が含まれるが、その形の成績は今回読めた引用の範囲では報告されていない
- FCA の 2 つの所見を並べると、層別の設計に直接効く含意がある: (1) 大きな変更は実際に危ない(層を分ける根拠はある)、(2) しかしそこへ置いた重い承認(CAB)はほぼ全件を通していた(承認の重さは保証にならない)、(3) 成績が良いのは変更を小さく頻繁にした企業(リスクを下げたのは承認でなく変更の刻み方)。「高リスクの層には重い承認を」という対応は、(2) を踏まえると、承認者が何を見て何を却下するかを定めない限り根拠が弱い
- 人の承認の 90% 超が素通りという観察は、FCA(2019 年、CAB)と Rootly(2026 年、PR)で独立に出ている。承認の率が高いこと自体は無効の証明ではない(事前の準備が良ければ却下は減る)が、**却下も指摘も記録に残らない承認は、機能しているかどうかを後から確かめられない**
- DORA の証拠は自己申告の横断調査の相関で、2019 年以前のデータに基づく。AI が書く変更の量が増えた 2025〜2026 年に同じ関係が成り立つかは、今回の範囲では確かめられていない

### Gaps

- 変更承認の重さと障害率の因果を示す研究(無作為化・自然実験): 見つからなかった。DORA・FCA とも観察研究
- Accelerate の「高リスクの変更だけ承認」の形の成績: 書籍が未読のため未確認
- DORA の 2024・2025 年版が変更承認について新しい所見を出しているか: 未確認
- 層別した承認(低リスクは軽く、高リスクは重く)を、一律の承認と比べて障害率を測った独立の研究: **見つからなかった**。AI の自動承認の事例の数値はすべて自社報告で、低リスクと判定済みの群だけの成績(選択の偏り)である
- 日本の金融機関・公共系での変更承認の有効性を測った公開の調査: 見つからなかった
