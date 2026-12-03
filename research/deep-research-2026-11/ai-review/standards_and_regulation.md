# 規格・規制・監査の枠組みは AI/自動のレビューを「レビュー・検証・承認」に数えるか(2026-11 時点)

- 調査日: 2026-11-28(取得日はすべて同日。各出典の発行日・更新日は行内に記す)
- 読みの区分: **[一次]** = 規格・規制当局・規格団体の本文または公式プレビュー/公式ブログ、**[二次]** = 解説・ベンダー・実務家の記事、**[未読]** = 本文が有償で、二次の要約だけを見た
- 逐語の引用は 15 語未満に切っている。引用符の中は原文の一部で、条項の全文ではない
- 既存の内部メモ(`research/282-survey-2026-09/themes/TH06-verification-independence.md`、`research/373-deliberation/survey-373-2-external.md`)に既出の事項(IEEE 1012 の 3 要素、NASA-STD-8739.8B、ISO 26262-2 表1 の I0〜I3、COSO 2026-02-23、in-toto PR #603、GitHub の Copilot 承認の算入)は繰り返さず、必要な箇所で参照だけする
- 全体の見取り図(本メモの整理。根拠は各節):
  - **型1: 人を明記する** — SLSA Source L4、OpenSSF Scorecard Code-Review、PCI DSS 6.2.3.1(手動レビューを選んだ場合)、IEEE 1028、ISO 9001 8.5.6(承認者の記録)、EU AI Act 14 条(高リスク AI に限る)、EASA NPA 2025-07(案)
  - **型2: 担い手を書かない(結果と記録を求める)** — SOC 2 CC8.1、ISO/IEC 27001 A.8.25〜8.32、NIST SSDF PW.7、PCI DSS 6.2.3、ISO 9001 8.3.4
  - **型3: ツールが検証の功績(credit)を取る条件を定める** — DO-178C 12.2/DO-330、ISO 26262-8 箇条 11、IEC 61508-3 7.4.4、EN 50128/50716 6.7

## 一般のソフトウェア開発の規格・枠組みは、人のレビュア/承認者を求めるか、独立・適格なレビューであればツールでも足りるか

### Takeaway
枠組みは 2 つに割れます。SLSA Source L4 と OpenSSF Scorecard は「人」を定義に書き込み、ボットや AI のレビューを数えないと明記しています。一方、SOC 2 CC8.1・ISO/IEC 27001 Annex A・NIST SSDF PW.7・PCI DSS 6.2.3 は担い手を書かず、自動の手段を明文で許すか(SSDF・PCI)、沈黙しています(SOC 2・ISO 27001)。ただし PCI SSC は 2025-09 の指針で、パイプライン全体の完全自動化と、承認の責任を AI に負わせることを「すべきでない」としました。

### Cited Findings

**SLSA(Source track)**
- [一次] SLSA v1.2 Source 要件(状態 Approved、ページに発行日の記載なし、フッタ © 2026)。Trusted person の定義は "A human who is authorized by the organization"(変更の提案と承認を許された人)。Trusted robot は別の役割として "Automation authorized by the organization" と定義され、身元とコードベースが一方的に左右されないことを条件とする — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- [一次] Source L4 の Two-party review: 保護ブランチの変更は "agreed to by two or more trusted persons prior to submission"。組合せは「アップロード者とレビュア」または「レビュア 2 名」で、いずれも trusted person(=人)。最終版への承認、文脈ごとの承認、Informed Review(受け入れた結果を明確に示す)を課す — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- [一次] 同じ行の [Trusted Robot Contributions]: 組織は Trusted Robot に方針の "perpetual exception" を与えて**よい**(MAY)。例は移行ボットと Dependabot。つまりロボットは「レビュアの 1 人」になるのではなく、**二者レビューの例外**として扱われる — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- [一次] SLSA の脅威の章(draft)は、ロボット作成の変更にも二者レビューを求める緩和策("even changes authored by robots")を挙げ、ボットのアカウントと個人アカウントの両方を握る攻撃への対処として、ボットにレビューや寄与をさせないか、人のレビューを増やすことを挙げる — [SLSA Threats & mitigations (draft)](https://slsa.dev/spec/draft/threats)
- [一次] 記録: SCS は Named Reference の変更を「いつ・誰が・新しい Revision ID」で記録しなければならない(MUST)。活動は認証された身元に帰属させるべき(SHOULD)。**レビュアの身元を provenance に記録する明文の MUST は、当該ページには見当たらない**(取得した要約による) — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- [二次] SLSA の導入課題の研究(arXiv 2409.05014v2)は、ペアプログラミング・モブプログラミング・**自動レビュー**が二者レビューに当たるかを実務者が疑問視していると報告 — [arXiv:2409.05014](https://arxiv.org/html/2409.05014v2)
- 既存メモに既出: in-toto のレビュー attestation の提案(PR #603、2026-09-29、未審査)は、既定でエージェントの承認を独立と数えない — `research/282-survey-2026-09/themes/TH06-verification-independence.md`(内部メモ、SRC-0618)

**OpenSSF Scorecard**
- [一次] Code-Review チェックの説明は「人のコードレビュー」を要件に置く("requires human code review")。同じ節に、AI/ML を含むボットのレビューは "do not count as code review" と明記。理由は、変更を理解する第二の「人」がいる確信を与えないこと。ボットの解析は SAST の基準を(一部)満たし得るとも書く — [ossf/scorecard docs/checks.md](https://github.com/ossf/scorecard/blob/main/docs/checks.md)(2026-11-28 取得、main ブランチ)
- [一次] 採点: 直近約 30 コミットを見る。ボット由来の変更が未レビューなら −3、人の変更が未レビューなら −7(複数ならさらに −3)。直近がボットの活動だけなら判定不能 — [ossf/scorecard docs/checks.md](https://github.com/ossf/scorecard/blob/main/docs/checks.md)

**PCI DSS v4.0.1(2024-06)**
- [一次] 6.2.3 の適用注記: "Code reviews may be performed using either manual or automated processes"(または両方の組合せ)。自動だけのレビューを明文で許す — [PCI DSS v4.0.1 SAQ D (2025-01)](https://services.udel.edu/TDClient/32/Portal/Shared/FileOpen?AttachmentID=eeae1391-b43c-4b70-ad27-72f2291c54d8&ItemID=232&ItemComponent=47&IsInline=0)、[PCI DSS v4.0.1 本文の写し](https://www.middlebury.edu/sites/default/files/2025-01/PCI-DSS-v4_0_1.pdf)
- [一次] 6.2.3.1 は**手動レビューを行う場合に限る**条件付きの要件("If manual code reviews are performed")。その場合、変更は "Reviewed by individuals other than the originating code author"(かつレビュー技法と安全なコーディングの知識を持つ者)で、"Reviewed and approved by management prior to release" — [PCI DSS v4.0.1 本文の写し](https://www.middlebury.edu/sites/default/files/2025-01/PCI-DSS-v4_0_1.pdf)
- [一次] 6.2.3.1 の適用注記: management とは、リリース統制の説明責任を正式に与えられ、作成者でもレビュアでもない "An individual"。カスタマイズドアプローチの目的は、手動レビューが "cannot be bypassed" であること — [PCI DSS v4.0.1 本文の写し](https://www.middlebury.edu/sites/default/files/2025-01/PCI-DSS-v4_0_1.pdf)
- [一次] v3.2.1→v4.0 の変更概要(2022-05): 旧 6.3.2 を 6.2.3 と 6.2.3.1 に分け、一般のレビューと「手動レビューを行う場合に要るもの」を分離した — [PCI SSC Summary of Changes v3.2.1→v4.0](https://listings.pcisecuritystandards.org/documents/PCI-DSS-v3-2-1-to-v4-0-Summary-of-Changes-r1.pdf)
- [一次] PCI SSC ブログ「AI Principles」(2025-09-11、拘束力のない指針): 人が端から端までの工程に関与し責任を持つべきとし、AI は作成・テスト・デプロイの個々の行為を担えるが "the entirety of the creation and deployment pipeline should not be fully automated"。また "an AI system cannot assume responsibility" としつつ、AI が承認の判断に入力を与えることは妥当とする。責任ある人の承認は、リスク分析に基づき包括承認から個別承認まで幅があり得る — [PCI SSC: AI Principles](https://blog.pcisecuritystandards.org/ai-principles-securing-the-use-of-ai-in-payment-environments)
- [一次] PCI SSC は情報補遺「Security Considerations for AI Systems」を公表(ブログ記事。2026-09〜10 と二次が伝える)。義務ではなく、PCI 標準と食い違えば標準が優先。AI は適用要件の判定で他の技術と区別しない — [PCI SSC: Just Published](https://blog.pcisecuritystandards.org/just-published-security-considerations-for-ai-systems)
- [二次] 同補遺の報道(2026-10-09): レビューの工程は AI の出力への過度の信頼を考慮すべき、平文のカード情報に対するエージェントの行為には人の承認を勧める — [Help Net Security](https://www.helpnetsecurity.com/2026/10/09/pci-ssc-payment-environments-ai-security-guidance)
- [二次] QSA 系の解説(2026-09 更新)は、6.2.3.1 の意図は「自動ボットを人のレビューの唯一の証拠とすること」では満たされないと読む。別の解説は、自動だけの体制は 6.2.3.1 を発動させないが、ツールだけで新しい脆弱性や論理の欠陥を見つけることの立証責任は事業者にあると読む — [pcidssguide.com](https://pcidssguide.com/how-to-perform-code-reviews-for-pci-requirements)、[pcidss.in](https://pcidss.in/blog/pci-dss-requirement-6-2-secure-code-review)
- [二次] ControlCase のウェビナー(日付不明、書き起こし)は「AI は自らの出力をレビューできない」「AI が書いたコードは適格な人がレビュー」と説明。PCI DSS の条文ではなく評価機関の解釈 — [ControlCase webinar](https://www.youtube.com/watch?v=NJLWHBd5n1o)

**NIST SSDF(SP 800-218 v1.1、2022-02)と SP 800-218A(2024-07-26)**
- [一次] PW.7.1(SP 800-218A に再掲された SSDF の文言): code review は "a person looks directly at the code to find issues"、code analysis は "tools are used to find issues in code"(完全自動または人と併用)。どちらを使うかは "and/or" で、"as defined by the organization" — [NIST SP 800-218A](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf)
- [一次] PW.7 の説明は自動の手段の利用が検出の労力と資源を下げると書く。PW.7.2 は、発見した問題と推奨の是正を、開発チームのワークフローか課題管理に**記録しトリアージする**ことを求める — [NIST SP 800-218A](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.pdf)
- [一次] SP 800-218A の RV.1.2 の勧告 R2: 継続のスキャンとテストは "Rely mainly on automation" とし、必要に応じて human-in-the-loop を関与させる(対象は AI モデルの脆弱性の発見) — [NIST SP 800-218A ipd](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218A.ipd.pdf)
- [二次] SP 800-218A の対象は生成 AI・基盤モデルの**開発**で、AI コーディング支援の**利用**ではないとする解説が複数。SSDF v1.2 の草案が出ている(PO.6・PS.4 の新設)が、PW.7 の変更は当該解説に記載なし — [OX Security](https://www.ox.security/academy/governance-compliance/nist-ssdf-for-appsec-teams-what-sp-800-218-actually-requires)、[nhimg.org](https://nhimg.org/nist-secure-software-development-framework-guide)
- [二次] 「SP 800-218A は人が書いたコードと AI が生成したコードを区別しない」とする引用が実務家の記事にある。NIST 本文での照合は本調査ではしていない — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)

**SOC 2(AICPA Trust Services Criteria 2017、着眼点 2022 改訂)CC8.1**
- [二次・基準の引用] CC8.1 は変更を「承認し、設計し、…テストし、承認し、実装する」ことを求める。承認の着眼点は "A process is in place to approve system changes prior to implementation"。**承認者を名指ししない**。"peer review" の語は基準に無い — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)(2026-09-23 更新)、[Greywing Security](https://www.greywingsecurity.com/blog/ai-code-review-soc2-change-management)
- [二次] CC5.1 は、両立しない職務の分離が実際的でない場合、経営者が代替の統制活動を選ぶとする — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)
- AICPA の基準本文は本調査で直接は読んでいない(二次の引用に依る)

**ISO/IEC 27001:2022 Annex A 8.25〜8.32**
- [未読・二次] 管理策はどれも AI を扱わず、手段を指定しない。A.8.28(セキュアコーディング)はツールや実践を名指しせず、A.8.32(変更管理)は承認の方法を言わない。「コードレビュー」は名指しでは要求されない — [Codacy](https://blog.codacy.com/iso-27001-checklist-for-engineering-what-auditors-check)、[CybeDefend](https://www.cybedefend.com/en/blog/iso-27001-secure-coding-ai-agents)(出典を 2026-10-27 に確認と記載)
- [二次] ISO/IEC 27002 の手引きは、変更が計画・リスク評価・テストされ、"authorized party" に承認され、記録されることを期待する、との要約 — [Axipro](https://axipro.co/ai-generated-code-soc-2-iso-27001-change-management)
- [二次] 実務家の読みは「作成者と承認者は同じ人であってはならない」「第二の人による承認」(A.8.32 の要求としてではなく、監査で指摘される運用として) — [Truvo Cyber](https://truvocyber.com/blog/iso-27001-a-8-32-change-management)(2026-11-07 確認)、[SQwaire](https://sqwaire.com/en/controls/8-32-change-management)

**ISO 9001:2015 8.3.4・8.3.6・8.5.6・8.6**
- [一次・ISO の手引き] ISO/TC 176/SC2/N1286 は保持すべき記録として、8.5.6 に "the persons authorizing the change"、8.6 に "traceability to the authorizing person(s)"、8.7 に不適合の処置を決めた権限者の識別を挙げる — [ISO: Guidance on documented information](https://www.iso.org/iso/documented_information.pdf)
- [二次・条文の写し] 8.3.4 は b) レビューの実施、c) 検証活動、d) 妥当性確認、f) 記録の保持を求めるが、**誰が行うかを書かない**。注記は、レビュー・検証・妥当性確認を別々にも組合せでも行えるとする。8.3.6 は変更の記録として「レビューの結果」「変更の承認(authorization)」を求める — [Wilkshire Consulting](https://wilkshireconsulting.com/blog/iso-9001-clause-8-3-design-and-development-of-products-and-services)
- [二次] 8.5.6 は様式・署名の数・変更管理委員会を規定しない — [iso9001expert.com](https://iso9001expert.com/blog/iso-9001-clause-8-5-6-control-changes-checklist)

**ISO/IEC 20246:2017・IEEE 1028-2008**
- [一次・公式プレビュー] ISO/IEC 20246 の定義は人を前提に書かれる。3.2 author check は "informal review performed by the author"、3.3 buddy check は作成者の "colleague" が独立に行う非公式のレビュー。適用範囲は役割を持つ人(管理者・開発者・テスター等)を読み手に挙げる。**ツールや自動のレビューをレビューに数えるかの記述は、プレビューの範囲に無い** — [ISO/IEC 20246 preview (IEC)](https://www.normservis.cz/download/view/iec/info_isoiec20246%7Bed1.0%7Den.pdf)、[ISO 標準ページ(2017-02 発行、確認済み 90.93)](https://www.iso.org/standard/67407.html)
- [二次] ISO/IEC 20246 の役割(Review Leader・Author・Reviewer・Facilitator 等)は利害関係者=人が担うものとして説明され、計画の段で "the people performing the review" を選ぶ — [Stuart Reid, Software Reviews using ISO/IEC 20246 (2018)](https://www.stureid.info/wp-content/uploads/2018/01/Software-Reviews.pdf)
- [一次・抄録] IEEE 1028-2008 の「体系的なレビュー」の属性は "Team participation"、結果の文書化、手順の文書化 — [IEEE Xplore 1028-2008](https://ieeexplore.ieee.org/document/4601584)
- [非公式の写し] IEEE 1028-2008 の 4.2・5.2 は役割を人で書く("The decision maker is the person for whom" レビューを行う者)。1 人が複数の役割を兼ねられるが全役割は兼ねられない — [dokumen.pub の写し](https://dokumen.pub/ieee-std-1028-2008-standard-for-software-reviews-and-audits-978-0-7381-5768-9-978-0-7381-5769-6.html)

**CISA Secure by Design**
- [一次] Secure by Design の共同指針(2023-04 初版、改訂版あり)は、製造者が顧客のセキュリティの結果に責任を持つ等の 3 原則を掲げる。コードレビューの担い手(人か AI か)を定める記述は、取得できた範囲に無い — [CISA Secure-by-Design](https://www.cisa.gov/resources-tools/resources/secure-by-design)
- [二次] CISA の自己証明様式(2024-03)は SSDF の実践を対象とし、AI がコードを生成したかを問わない — [Augment Code](https://www.augmentcode.com/guides/ai-generated-code-security-governance)

### Inferences
- 「人を求めるか」は枠組みの目的で分かれる。**内部者の単独の改変を防ぐ**ことを目的にする枠組み(SLSA L4、Scorecard)は人を定義に入れ、ボットを数えない。**欠陥の発見**を目的にする条項(SSDF PW.7、PCI 6.2.3)は自動を許す。同じ「レビュー」の語でも、守ろうとするものが違う
- PCI DSS は「レビュー(自動可)」と「手動レビューを選んだ場合の人の条件+管理者の承認」を分けた唯一の明文例。AI レビュアが 6.2.3 の「自動の手段」か 6.2.3.1 の「individuals」のどちらに当たるかを、条文は決めていない。PCI SSC の 2025-09 の指針は、承認の責任は人、AI は入力、という線を引いた
- SLSA は AI レビュアを「二者のうちの 1 人」に数える道を用意していない。あるのは「Trusted Robot への恒久の例外」で、これは方針に書いて名指しした自動化に限る
- ISO 9001 は担い手を書かないが、記録の側で「承認した person(s)」を残させる。承認の記録の単位が人である点は、SOC 2・ISO 27001 より明確

### Gaps
- ISO/IEC/IEEE 12207:2017 の検証プロセス・レビューの条文は本調査で取得できなかった(検索結果に本文なし)。担い手の文言は未確認
- IEEE 1012 の独立性(技術・管理・財務)の本文は未読。既存メモ(TH06、FND-0225)の NASA 経由の定義に依る
- AICPA の TSC 本文、ISO/IEC 27001・27002 の本文は有償で未読。二次の引用だけ
- SLSA v1.2 の発行日と、source provenance にレビュアの身元を載せる要件の有無(attestation の仕様側)は未確認
- CISA が AI レビューの位置付けを述べた文書は見つからなかった

## 安全・規制の領域(IEC 62304/FDA、ISO 26262、IEC 61508-3、DO-178C/DO-330、EN 50128/50716)は、どの条件でツールに検証活動の功績を認めるか

### Takeaway
安全規格は「ツールは検証者になれない」とは書かず、**出力を別の手段で検証するか、ツールを認定(qualify)するか**の二択で功績を認めます。条件は、用途の特定、ツールの仕様、版ごとの認定、失敗の仕方の分析、記録です。LLM のレビュアをこの枠で認定した公開例は見つからず、EASA の規則案(未採択)は「AI が作った成果物を AI のツールが検証する」構成を、人が全出力を独立に検証しない限り範囲外としました。

### Cited Findings

**DO-178C 12.2/DO-330(航空)**
- [RTCA 発行の解説] 認定が要るのは、DO-178C の工程がツールにより "eliminated, reduced, or automated" され、かつその出力が検証されない場合。ツールを目的への適合の立証に使わないなら認定は不要 — [RTCA FAS Topic Paper FTP1055](https://www.rtca.org/wp-content/uploads/2020/12/FTP1055_3.pdf)
- [二次・NASA 委託報告 2017] 3 基準: 基準 1 は出力が機上ソフトの一部になるツール。基準 2 は検証を自動化し、**かつ**その出力で他の検証・開発の工程の削除や削減を正当化するツール。基準 3 は意図した用途の範囲で "could fail to detect an error" なツール。TQL は基準とソフトウェアレベルで決まり、基準 3 は全レベルで TQL-5、基準 2 はレベル A・B で TQL-4 — [NASA/CR-2017-219371](https://shemesh.larc.nasa.gov/fm/FMinCert/NASA-CR-2017-219371.pdf)、[Rapita Systems](https://www.rapitasystems.com/do-330)
- [二次・査読論文 2017] 認定の目的は、ツールが置き換えた工程と "confidence at least equivalent" を与えること。認定は文脈に依存し、別のシステムで使うなら再認定。未認定のツールの出力を認定済みのツールで検査する「2 ツール」方式は DO-330 FAQ D.7 が扱う — [Wagner et al., Qualification of a Model Checker](https://kind.cs.uiowa.edu/papers/WMTCS+17.pdf)
- [二次] TQL-5 の目的は 14 件(TQL-1 は 76 件)。ツールの開発過程の成果物は要らず、ツール運用要求(TOR)の定義と、その検証・妥当性確認が中心 — [RTCA FTP1055](https://www.rtca.org/wp-content/uploads/2020/12/FTP1055_3.pdf)、[Ibrahim & Durak, CEUR 2814](https://ceur-ws.org/Vol-2814/paper-A4-4.pdf)
- [二次] 基準 2・3 のツールの例に「標準に対するコードレビュー・設計レビューを自動化するツール」が挙がる — [Ibrahim & Durak, CEUR 2814](https://ceur-ws.org/Vol-2814/paper-A4-4.pdf)
- [二次・2026] AI のレビュアを検証の目的に数えれば、それは認定の要る検証ツールになる。人が完全なレビューを独立に行い功績を取る場合にだけ、AI レビュアは認定の外に留まる、との読み — [Bloomfilter](https://bloomfilter.ai/writing/do-178c-ai-coding-agents)
- [二次・2026-11-08] 言語モデルのコーディングツールを DO-330 で認定した公開の記録は、どの水準でも見つからなかったとの報告。FAA Order 8110.49A(2018)は認定を、特定の機上システムの文脈でツールに "certification credit" を得るための過程と定義 — [Kealu](https://www.kealu.com/blog/design-assurance-level-ai-generated-code)
- [一次] EASA NPA 2025-07(A) 説明文書(AI trustworthiness、意見募集は 2026-03-10 まで延長と二次が伝える。**未採択**): 範囲からの除外の理由の 1 つに、生成 AI の技法を使う際に "human oversight at development time" を確保し、AI ツールによる開発と検証の二重化を避けること、を挙げる — [EASA NPA 2025-07 (A)](https://www.easa.europa.eu/en/downloads/142702/en)、[EASA ニュース](https://www.easa.europa.eu/en/newsroom-and-events/news/easas-first-regulatory-proposal-artificial-intelligence-aviation-now-open)
- [二次・EASA 文書の引用] NPA 2025-07(B) は「AI が生成した成果物の検証に関わる AI ベースの検証ツール」を範囲から除く。ただし全出力が "independently verified by a human user" なら除かない。生成 AI のツールは "not yet fully covered"。AI ベースの開発ツールに危害の区分ごとの AL/TQL を割り当てる表を持つ — [Kealu](https://www.kealu.com/blog/design-assurance-level-ai-generated-code)
- [二次] EASA の今後の手引きは、組織の承認の枠内で使う AI ツールについて、全出力を訓練された人が独立に検証するなら正式な認定を省ける、という判定を置く見込みとの解説 — [AeroIrene (Substack)](https://aeroirene.substack.com/p/ai-based-operational-tools-whats)

**ISO 26262-8:2018 箇条 11(自動車)**
- [二次・条項番号つき] 11.4.5 はツールを TI(ツールの誤りが安全要求の違反を入れる/見逃すことがあり得るか)と TD(その誤りを防ぐ/検出する確信の度合い)で分類し、TCL を決める。TI1 は常に TCL1。TI2 で TD1→TCL1、TD2→TCL2、TD3→TCL3。TCL1 は認定不要。TCL は**ツールそのものではなく用途の文脈**で決まる — [Siemens Verification Horizons (2022-04-13)](https://blogs.sw.siemens.com/verificationhorizons/2022/04/13/clearing-the-fog-of-iso-26262-tool-qualification)、[Renesas](https://www.renesas.com/en/blogs/renesas-fusa-support-automotive-4-confidence-use-software-tools-aiml-development)
- [二次] 11.4.6 の認定方法は 4 つ(使用実績による確信、ツール開発プロセスの評価、ツールの妥当性確認、安全規格に従った開発)。ASIL と TCL で推奨が変わり、高 ASIL×TCL3 では妥当性確認か安全規格準拠の開発が推される — [itemis](https://www.itemis.com/en/glossary/tool-qualification)、[Synopsys white paper](https://www.synopsys.com/content/dam/synopsys/solutions/documents/automotive-tool-confidence-iso-26262-wp.pdf)
- [二次] TD の評価は、ツール内部の手段(監視)と外部の手段(指針・テスト・**レビュー**)の両方を考慮する(ISO/DIS 26262-8 11.4.3.2 の引用) — [MathWorks: Qualifying Software Tools According to ISO 26262](https://www.mathworks.com/content/dam/mathworks/tag-team/Objects/m/61793_CMR10-16.pdf)
- [二次・実務家、発行日の記載なし] LLM の起草支援は TI2。4 つの認定方法はどれも合いにくい(ホスト型モデルは版が変わる、提供者の開発過程に立ち入れない、非決定の出力と入力空間の広さで妥当性確認が高くつく、安全規格で開発された主流の LLM は無い)。現実的な道は、モデルの誤りを検出する検証で TD1 を立証し TCL1 にすること。条件は、用途の文書化、モデル名・版・設定の記録、出典に遡るレビュー、欠落の検査、モデルの判断に頼らない検査、自動化バイアスの対策(レビュアの交代、既知の誤りの混入)、誰が何をレビューしたかの記録 — [embedded.com: LLMs Under ISO 26262 Part 8](https://www.embedded.com/llms-under-iso-26262-part-8-qualify-the-tool-or-prove-the-review)
- [二次] TÜV SÜD の比較: ISO 26262 は直接の影響を持つツールを工程の手段だけ(TD1)で認定なしに使えるが、IEC 61508 は T3 に認定と工程の手段の両方を求める — [TÜV SÜD webinar (2018-01-16)](https://www.tuvsud.com/-/jssmedia/global/pdf-files/webinar-presentations/tuev-sued_webinar_2018-01-16_finding-the-right-software-tools-for-functional-safety-projects.pdf)
- [二次] AI ツールの認定を扱う周辺文書として ISO/TR 5469、ISO/PAS 8800 が挙がる。ISO/PAS 8800 はツールの確信について ISO 26262 を参照する — [Validas](https://www.validas.de/resources/blog/tool-qualification-for-high-risk-ai-applications)
- 既存メモに既出: 確認措置の独立性 I0〜I3 は「人」「部門」で定義され、組織上の独立を指す(ISO 26262-2 表1、GB/T 草案) — `research/373-deliberation/survey-373-2-external.md`

**IEC 61508-3:2010 7.4.4/IEC 61508-4 3.2.11**
- [一次・注釈版] オフライン支援ツールの T2 は、設計や実行コードのテスト・検証を支援し、"errors in the tool can fail to reveal defects" だが実行ソフトに直接誤りを作れないもの(例: 静的解析ツール)。7.4.4.3 選定の正当化、7.4.4.4 T2・T3 は挙動と使用上の制約を明確に定めた仕様か製品文書を持つ、7.4.4.5 T2・T3 について "the level of reliance placed on the tools" と故障の仕方を評価し緩和策を取る(注の例: 出力の検査、同じ目的に多様なツール) — [IEC 61508 Commented Version (ANSI 配布)](https://share.ansi.org/Shared%20Documents/News%20and%20Publications/Other%20Documents/IEC%2061508%20Commented%20Version.pdf)
- [二次] 仕様への適合の証拠(使用実績か妥当性確認)は T3 に必須で、T2 にも使える。妥当性確認の記録(7.4.4.7)は、製品マニュアルの版、確認した機能、テストケースと結果、期待との食い違い。新しい版ごとに認定(7.4.4.18) — [AbsInt](https://www.absint.com/qualification/iec.htm)、[VTT-R-03820-14](https://sarjaweb.vtt.fi/julkaisut/muut/2014/VTT-R-03820-14.pdf)
- [二次] T2・T3 の定義は IEC 61508-4 3.2.11 にある — [TÜV SÜD webinar](https://www.tuvsud.com/-/jssmedia/global/pdf-files/webinar-presentations/tuev-sued_webinar_2018-01-16_finding-the-right-software-tools-for-functional-safety-projects.pdf)、[61508.org (UL, 2024-11)](https://61508.org/wp-content/uploads/2024/11/09B-IEC-61508-Why-tool-qualification_V2_cut.pdf)

**EN 50128:2011/EN 50716(鉄道)6.7**
- [二次・条文の引用] 6.7.1 の目的は、ツールの故障が、ツールの外の "technical and/or organisational measures" に検出されないまま出力へ悪影響を与えないという証拠を示すこと。T2 は検証・妥当性確認の結果に誤りを生み得るツールで、要求は識別(6.7.4.1)・選定の正当化(6.7.4.2)・仕様/マニュアル(6.7.4.3)・版の管理(6.7.4.10、6.7.4.11) — [AdaCore: CENELEC EN 50128](https://learn.adacore.com/booklets/adacore-technologies-for-railway-software/chapters/cenelec.html)
- [二次] EN 50716 は 6.7 を引き継ぎ、SIL 1〜4 で使う T2・T3 の選定の正当化を求める — [QA Systems](https://www.qa-systems.com/blog/from-en-50128-to-en-50716-railway-software-compliance)

**IEC 62304/FDA(医療機器)**
- [二次・FDA 文書の引用] FDA は検証を、ある段階の出力が入力の要求を満たすことの "confirmation by objective evidence" と定義し、手段にテスト、ソースコードの評価(インスペクション、ウォークスルー)、設計レビュー等を挙げる(2023-06 の市販前申請ガイダンス §IV)。**誰が/何が行うかは定義に無い** — [Kealu: IEC 62304 safety classes](https://www.kealu.com/blog/iec-62304-software-safety-classification)
- 既存メモに既出の一次: 同ガイダンス §VI.C(3) はリスクマネジメントファイルが "the appropriate personnel" に評価されたことの立証を求める — `research/373-deliberation/survey-373-2-external.md`
- [二次] IEC 62304 の安全クラスは誰/何がコードを書いたかに依らない。エージェントが生成した項目には、エージェント自身が行ったのではない検証が要る、との読み。FDA の AI ガイダンス(2025-01-06 の草案)は機器**内**の AI を対象とし、開発に使う AI は品質システムを通じて統制される。コーディングエージェントが品質システムのソフトウェア(ISO 13485 の妥当性確認の対象)に当たるかは "not settled" — [Bloomfilter: IEC 62304 and FDA](https://bloomfilter.ai/writing/iec-62304-fda-ai-coding-agents)、[Kealu](https://www.kealu.com/blog/iec-62304-software-safety-classification)
- [二次] FDA の Computer Software Assurance の最終ガイダンスは、製造・品質システムのソフトウェアに "a risk-based approach" を置く。**発行時期は出典間で食い違う**(Bloomfilter は 2025-09、Kealu は 2026-02)。QMSR(ISO 13485:2016 の参照取込み)は 2026-02-02 に発効 — [Bloomfilter](https://bloomfilter.ai/writing/iec-62304-fda-ai-coding-agents)、[Kealu](https://www.kealu.com/blog/iec-62304-software-safety-classification)
- [二次] FDA はコードそのものを受け取らず、文書・トレーサビリティ・検証の証拠を審査する、との実務家の説明 — [Innolitics](https://innolitics.com/articles/ai-generated-code-fda-clearance)

### Inferences
- 4 分野の規格は共通して、ツールを「検証の担い手」ではなく「検証活動を自動化・削減する手段」として扱う。功績を認める条件は (a) 出力を別の手段(人のレビュー、多様なツール、認定済みの検査器)で検証する、または (b) 用途を限ってツールを認定する、のどちらか。既存メモ(FND-0226)の「出力の独立検証か認定かの二択」は、DO-178C に限らず ISO 26262(TD1 か認定)、IEC 61508(緩和策か証拠)でも同じ形
- AI レビュアをこの枠に当てると、**レビュアは T2/基準 3/TI2 のツール**(欠陥を見逃し得る)に当たる。認定なしで使うには、AI レビュアの見逃しを別の手段が高い確信で捕まえることを示す必要がある。「AI の成果物を AI が検証し、人は検証しない」構成は、EASA 案が明示して除いた形
- 認定は「版ごと・用途ごと」。ホスト型モデルが予告なく変わることは、IEC 61508-3 7.4.4.18(新しい版ごとの認定)、DO-330(文脈ごとの再認定)、ISO 26262 の使用実績の方法と直接ぶつかる
- 独立性(I0〜I3、IV&V の 3 要素)は人と組織について定義され、ツールの確信(TCL/TQL/T クラス)は別の箇条で扱われる。規格は「独立した検証者」と「検証ツール」を別の概念として持ち、後者を前者に数える条文は見当たらない(不在の観察)

### Gaps
- DO-178C・DO-330・ISO 26262-8・IEC 62304・EN 50128/50716 の本文は有償で未読。上は二次と公開の注釈版(IEC 61508)に依る。DO-178C の独立性の定義(6.2 節付近とされる)の文言は未確認
- LLM/ML の検証ツールを実際に認定した事例(TÜV 等の証明書、DO-330 の TQL-5)の一次情報は見つからなかった。「見つからなかった」とする二次が 1 件あるだけ
- EASA NPA 2025-07(B) の本文(DS.AI、AMC1 AI.130、表 4)は直接読んでいない。Kealu の引用に依る。2026 年に予定された 2 本目の NPA の状況は未確認
- FAA の AI Safety Assurance Roadmap が開発ツールとしての AI をどう扱うかは未調査
- ML ツールの認定を論じた査読論文は本調査で取得できなかった(検索に掛かったのはベンダー・実務家の記事)

## AI ガバナンスの法令・規格・国内指針は、開発に使う AI の出力に人のレビューを求めるか

### Takeaway
EU AI Act 14 条の人による監督は高リスク AI システムの要件で、コードを書く/レビューする AI は通常これに当たらないとする解説が一致しています。ISO/IEC 42001・NIST AI RMF・日本の AI 事業者ガイドライン(第1.2版、2026-03-31)は、人の関与を**リスクに比例**して求め、開発工程のレビューを人に限る条文は持ちません。国内の指針には「AI 同士の相互監視」を今後の検討として開く記述と、人の確認の適正を保つために「他の AI によるダブルチェック」を挙げる記述があります。

### Cited Findings

**EU AI Act(Regulation (EU) 2024/1689)14 条**
- [一次の写し] 14(1): 高リスク AI システムは、使用期間中 "effectively overseen by natural persons" となるよう設計・開発する。14(5): Annex III 1(a)(遠隔生体識別)では、識別結果に基づく行為の前に "at least two natural persons" による別個の検証と確認を要する。**二者の自然人による検証を法文が求めるのはこの用途だけ** — [artificialintelligenceact.eu Article 14](https://artificialintelligenceact.eu/article/14)
- [一次の写し・食い違いあり] 適用日: 同サイトは Digital Omnibus を反映し、14 条は Annex III の高リスクで 2027-12-02、Annex I で 2028-08-02 に適用と表示。2026-08-02 適用と書く二次(更新の古いもの)が複数残る — [artificialintelligenceact.eu Article 14](https://artificialintelligenceact.eu/article/14)、[heed.io](https://heed.io/resources/eu-ai-act-article-14-human-oversight)
- [二次] コードの作成・レビュー・リファクタリング・デバッグに使う AI コーディング支援は、Annex III のどの区分にも表面上は当たらない。高リスクになるのは、開発者の評価・監視に使う場合(Annex III 4)や、その AI 自体が Annex I の製品・安全部品である場合。**AI が書いたコードの行き先(医療機器、重要インフラ)だけでは、支援ツールは高リスクにならない** — [Augment Code](https://www.augmentcode.com/guides/eu-ai-act-2026)、[Vigilia](https://aivigilia.com/blog/eu-ai-act-ai-code-assistants-compliance-guide)、[Bloomfilter](https://bloomfilter.ai/writing/eu-ai-act-software-teams)
- [二次] 高リスク AI システムを**作る**側には、品質マネジメントシステムが、エージェントの行う工程を含めて構築の仕方を覆う必要がある、との読み — [Bloomfilter](https://bloomfilter.ai/writing/eu-ai-act-software-teams)
- [一次] EASA は NPA 2025-07 を AI Act の高リスク要件に沿う技術指針と位置付ける。開発時の人の監督を理由に AI による開発と検証の二重化を避ける(前節) — [EASA ニュース](https://www.easa.europa.eu/en/newsroom-and-events/news/easas-first-regulatory-proposal-artificial-intelligence-aviation-now-open)

**ISO/IEC 42001:2023**
- [未読・二次、**管理策番号は出典間で食い違う**] 人による監督は、AI システムのリスクの水準に比例して定める(高リスクほど出力の人によるレビューを多く)。該当の管理策を A.7.2 とする記事、A.9(AI システムの利用)とする記事、A.8.3 とする記事があり、本文で照合できていない — [CertPro](https://certpro.com/hub/iso-42001/controls/iso-42001-controls-list)、[Balanced Security](https://blog.balancedsec.com/p/nist-ai-rmf-or-iso-42001)、[Glocert](https://www.glocertinternational.com/resources/guides/iso-42001-annex-a-controls-explained)
- [二次] ISO/IEC 27001 は 42001 を要求しない。27001 の審査員はエージェントの利用を 27001 の管理策で評価する — [CybeDefend](https://www.cybedefend.com/en/blog/iso-27001-secure-coding-ai-agents)
- [二次] 42001 の審査でよく出る不備は、介入点が文書にだけあり、システム側の強制と結び付いていないこと。上書きの理由が記録されず、記録が見直されない — [SureCloud](https://www.surecloud.com/resource-hub/iso-42001-annex-controls)

**NIST AI RMF 1.0(2023-01)/AI 600-1 生成 AI プロファイル(2024-07-26)**
- [一次・初期公開草案] 生成 AI は異なる水準の監督や人と AI の構成を要し得るとし、組織の利用は "additional human review, tracking and documentation" を要し得ると書く。GV-1.3-001 はリスク階層の要素に "Human review of GAI system outputs" を挙げる — [NIST AI 600-1 ipd](https://airc.nist.gov/docs/NIST.AI.600-1.GenAI-Profile.ipd.pdf)
- [二次] AI 600-1 は任意で、認証の制度は無い。12 のリスク区分の 1 つ Human-AI Configuration は、過度の依存と監督の設計不良を扱い、監督を用途のリスクに合わせる(固定の基準は無い) — [aigovernance.com](https://aigovernance.com/policy/nist-ai-600-1-generative-ai-profile)、[DSALTA](https://www.dsalta.com/resources/ai-compliance/nist-ai-600-1-generative-ai-profile-12-risks-explained)

**日本: AI 事業者ガイドライン(総務省・経済産業省、第1.2版 2026-03-31)**
- [一次] 本編の共通の指針 3) 公平性 ②: AI に単独で判断させるだけでなく「適切なタイミングで人間の判断を介在させる利用を検討する」。その際、人の判断が自動化バイアスに左右されない対策を講じるべき — [AI事業者ガイドライン 第1.2版 本編 (METI)](https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf)
- [一次] 本編の脚注 31: 「プログラムコードを生成するAIを活用する場合は、生成したコードの安全性やセキュリティ面への配慮が重要」。**コードのレビューを人に限る記述ではない** — [同 本編](https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_1.pdf)
- [一次] 別添の脚注 13: AI エージェントの自律性が高まると人による監視のみでは対応が困難になる場合が想定され、「AIシステム間の相互監視等」の新たな安全確保のアプローチの検討が期待される — [AI事業者ガイドライン 第1.2版 別添 (総務省)](https://www.soumu.go.jp/main_content/001064286.pdf)
- [一次] 別添は便益の例に「コーディングアシスタント(コード生成、不具合の自動修正等)」を挙げ、過度な依存(自動化バイアス)をリスクに挙げる — [別添 概要 (METI)](https://www.meti.go.jp/shingikai/mono_info_service/ai_shakai_jisso/pdf/20260331_4.pdf)、[別添 (総務省)](https://www.soumu.go.jp/main_content/001064286.pdf)
- [二次・報道] 改定案(2026-03-12 の有識者会合)は、AI の出力や動作で大きな影響・被害が生じ得る場合に、人間の判断を介在させる仕組み(ヒューマン・イン・ザ・ループ)の設計・構築を求めた。ガイドラインに法的拘束力は無い — [日経クロステック](https://xtech.nikkei.com/atcl/nxt/column/18/00001/11580)
- [一次・旧指針] 総務省「AI利活用ガイドライン」(2019。AI 事業者ガイドラインに統合された前身)の脚注 19: 人が確認する AI の判断の適正性を確保するため、「他のAIを利用したダブルチェック」等の措置の検討が望ましい — [AI利活用ガイドライン (総務省)](https://www.soumu.go.jp/main_content/000624438.pdf)

**日本: 金融庁・FISC**
- [一次] 金融庁「AI ディスカッションペーパー(第1.0版)」(2025-03-04): 生成 AI のユースケースに「システム開発/テスト」を挙げる。ハルシネーションの影響はゼロにならないため「人間がチェックするプロセスの導入」が重要とする一方、AI に極めて高精度の要求水準を課すことは適切でないとも考えられる、と書く — [金融庁 AIDP 第1.0版](https://www.fsa.go.jp/news/r6/sonota/20250304/aidp.pdf)、[概要資料](https://www8.cao.go.jp/cstp///ai/ai_kankeishoutyou/2kai/shiryo2.pdf)
- [二次] 第1.1版は 2026-03-03 公表。DP は監督上の着眼点でも、金融機関に求める具体的な対応でもないと自ら断る — [Askhub](https://askhub.jp/blog/knowledge/financial-ai-guidelines)、[PwC Japan](https://www.pwc.com/jp/ja/services/data-analytics-ai/responsible-ai/ai-risk-management-for-financial-institutions.html)
- [一次] FISC「金融機関による AI の業務への利活用に関する安全対策の観点からの考察」(2024-09-24): 安全対策基準に AI の基準項目を追加する改訂を予告 — [FISC 考察](https://www.fisc.or.jp/document/public/file/ai_opinion_20240924.pdf) 保存版 https://web.archive.org/web/20250430212746/https://www.fisc.or.jp/document/public/file/ai_opinion_20240924.pdf
- [二次] 同考察の対応策②は、AI のアウトプットの妥当性・法令適合性・正確性の確認方法の規定を求める。モニタリングについて「人手による十分なモニタリングは困難」と認める — [Claude Media](https://claude-media.com/articles/claude-fisc-financial-ai-safety-considerations)
- [二次・未読] FISC 安全対策基準は第13版(2025-03-21)で AI の基準小項目を新設、第14版でも AI の安全対策が改訂対象。**本文は有償で、外部からは検証できない** — [TIMEWELL](https://timewell.jp/columns/financial-institutions-generative-ai-data-location-2026)(2026-09-06)

### Inferences
- AI ガバナンスの枠組みが求める「人による監督」は、**AI システムの出力が人や社会に及ぼす影響**を対象にしており、開発工程の内側で AI がレビュー役を務めることを直接は規律しない。開発での AI の利用を縛るのは、製品側の規制(医療機器・航空・決済)と変更管理の統制
- 「リスクに比例」は AI Act(高リスクだけ)、42001、AI RMF、AI 事業者ガイドライン、COSO(既存メモ)に共通。**すべての変更に人の承認を求める AI ガバナンス文書は見つからなかった**
- 日本の指針は、人の監視の限界(速度)と AI 間の相互監視を明文で開いている点で、EU・米の文書より AI による検証に開かれた書き方。ただし「検討が期待される」に留まり、認める条件は書かれていない
- AI Act が「二者の自然人」を法文で求めるのは遠隔生体識別だけで、ここから他の用途の二者検証を導くことはできない

### Gaps
- デジタル庁(行政の生成 AI の調達・利活用の指針)と IPA の、開発での AI 出力の人によるレビューに関する記述は、今回の検索では一次を取得できなかった
- AI 事業者ガイドライン第1.2版の、AI エージェントについて人の判断の介在を求める本文の箇所(節番号・逐語)は未特定。報道と概要に依る
- ISO/IEC 42001 の附属書 A の本文(人の監督の管理策の番号と文言)は未読。二次の番号が互いに食い違う
- AI Act の適用日の変更(Digital Omnibus)の成立状況は EUR-Lex で確認していない
- 金融庁 AIDP 第1.1版の、システム開発・コード生成に関する記述の有無は本文で未確認

## SOC 2・ISO 27001 の監査人は 2025〜2026 年に AI レビュアを「ピアレビュー」の統制としてどう扱っているか

### Takeaway
AICPA も ISO も AI レビュアの位置付けを公式に示しておらず、監査人は既存の基準(CC8.1、A.8.32)を当てています。公開されている見解は「基準は人を名指ししないので、方針に書いて運用と証跡が一致すれば通り得る。ただし最終の承認と責任は人に置くのが大勢」で一致し、AI だけの承認で SOC 2 Type 2 を通した監査法人名つきの事例は見つかりませんでした。出典はほぼすべてベンダーと準備支援の事業者で、監査意見ではありません。

### Cited Findings
- [二次] AICPA は AI レビュアについて権威ある指針をどちらの方向にも出していない、とする記述が 2 件 — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)(2026-09-23 更新)、[Axipro](https://axipro.co/ai-generated-code-soc-2-iso-27001-change-management)
- [二次・当事者] Augment Code の GRC 責任者の記事: 現行の Type 2 の期間にエージェントのレビュアを含むが、**監査人の判断の結果は書かれておらず、監査法人名も無い**。「最初の会議で論点になった」とだけ記す。独立性の設計として、レビュアの設定を版管理に置き PR の作成者が書き換えられない、レビュアは読み取りだけの非人間の身元で動く、未解決の指摘でマージを機械的に止め**最終のマージは人が所有する**、高リスクの変更は人の関所へ回す、全判断を入力とともに記録する、既知のバグでの適合率・再現率と承認の抜き取りの人による再読で試す、を挙げる — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)
- [二次] 「CC8.1 は人のレビューを求めない。ただし統制の記述が『別のエンジニアがピアレビューする』なら、AI レビューは統制を記述どおりに運用していないことになる」「多くの場合、承認は人が持つべき。会社が自動承認の過程を正式に定義し試験した場合を除く」 — [Workstreet](https://www.workstreet.com/blog/can-ai-agents-satisfy-soc-2-code-review-requirements)
- [二次] 監査人が突くのは "AI" の語ではなく職務の分離(作成者と承認者の同一化)。同じエージェントが書いて通す、作成者がレビュアの指摘を解決済みにして承認させる、が崩れ方。方針が自動レビュアを定義していなければ、それは統制ではない。GitHub では「コメント」と「承認」は別の操作で、製品により後者を行わない — [heygrc](https://heygrc.com/blog/soc-2-never-said-a-human-approves-your-prs)
- [二次・食い違い] 逆の見解: 「CC8.1 では人のレビューと承認が必要」(自動テストだけでは足りない) — [Crash Override](https://crashoverride.com/resources/knowledge-base/compliance/soc-2-ai-coding-tools)。「AI は自分の承認の当事者になれないので、人の承認の要件は厳しくなる」 — [Axipro](https://axipro.co/ai-generated-code-soc-2-iso-27001-change-management)。「ブランチ保護で AI の承認を必須レビューに数えさせない。Humans approve. AI advises.」 — [LinkedIn 記事 (LJ Morris)](https://www.linkedin.com/pulse/ai-code-pipeline-what-means-soc-2-compliance-lj-morris-f54ec)
- [二次] 監査人が抜き取りで見る証跡: 承認の時刻(1,500 行の AI 生成の差分が 3 分で承認され、コメントも修正要求も無ければ、統制は運用されていないと扱う、との記述)、変更ごとの承認・テスト・デプロイの記録 — [Axipro](https://axipro.co/ai-generated-code-soc-2-iso-27001-change-management)
- [一次・ベンダー] Vanta「監査人が AI エージェントについて見たい 9 点」: 監査人は機微な行為への人の承認、明確なエスカレーション、エージェントを上書き・停止する能力を期待する。行為の記録(何が・いつ・どの入力で・なぜ)を求める。発行日は取得できず — [Vanta](https://www.vanta.com/resources/ai-agent-audit-preparation)
- [一次・利用者の投稿] Vanta Community に、変更の一部の階層で人の承認者なしの AI レビューへ移る検討をする利用者が、統制の記述・Vanta の PR 承認テストの設定・監査人の反応を尋ねる投稿がある。**回答の内容は取得できていない**(問いが立っていることの証拠に留まる) — [Vanta Community](https://community.vanta.com/x/grc/msg_1Y7mC29K6p5d/ai-only-code-reviews-and-soc-2-change-management-e)
- [二次] ISO 27001 の審査員は、どのエージェントがコードを書いたかを問わず、方針がエージェントの変更の承認方法を決め、抜き取った PR が方針と一致するかを確かめる — [CybeDefend](https://www.cybedefend.com/en/blog/iso-27001-secure-coding-ai-agents)(2026-10-27 確認)
- [二次] 監査法人 Sensiba(2024)の手引きは最終承認者を "typically someone other than the change developer" と書く(YSecurity の引用) — [YSecurity](https://ysecurity.io/blog/agentic-sdlc-code-review-soc-2)
- [二次] 実測の引用: 1 社・802 人・196,212 PR(2024-01〜2026-04)で、人のコメントつきレビューが約 39%→約 21% に下がり、無言の承認がほぼ倍増(準備支援の事業者の記事が引く研究。原典は未確認) — [Greywing Security](https://www.greywingsecurity.com/blog/ai-code-review-soc2-change-management)
- [二次] PCI の評価側: PCI SSC「Integrating Artificial Intelligence in PCI Assessments – Guidelines v1.0」は、AI は評価を補助できるが評価者に代われず、最終の責任は人の評価者にあるとする — [Clone Systems](https://www.clone-systems.com/blog/ai-expanding-role-pci-dss)
- [二次] 監査法人自身の AI 利用について、英 FRC が生成・エージェント型 AI の指針(2026-03)、IESBA が技術利用の倫理の解説(2026-06-11)を出した。エージェントは複数の作業を調整できるが、人の関与が指示・承認・レビューし得る、との整理(被監査会社の統制の話ではない) — [Booke AI](https://booke.ai/hub/research/ai-accounting-statistics-current)
- 既存メモに既出: GitHub は 2026-09-01 から、管理者が有効化すれば Copilot の承認を必須承認に算入できる(既定は無効、Docs と changelog が食い違う) — `research/282-survey-2026-09/themes/TH06-verification-independence.md`(内部メモ、SRC-0179/SRC-0176)

### Inferences
- 公開の見解は「基準の文言」より「自社の統制の記述」を決定的とみる。SOC 2 は自社が定義した統制を、記述どおりに期間を通じて運用したかを試すので、**方針に AI レビュアを定義せずに AI に承認させること**が最も確実な不備になる
- 収束している設計は「AI がレビュー(指摘)、人が承認(マージの所有と説明責任)、高リスクは人の関所、AI の設定は作成者から隔離」。AI だけの承認を通した実例が公開されていない以上、これは「監査で受け入れられた実務」ではなく「受け入れられると当事者が期待する設計」
- 監査人の関心は担い手より証跡へ移っている(承認までの時間、コメントの有無、設定の変更管理)。人の承認でも、読んでいない承認は統制として機能していないと扱われ得る

### Gaps
- AICPA の公式の見解、Big Four の SOC 2 の実務指針(AI レビュアを統制の実施者として扱う可否)は見つからなかった
- 監査法人が AI レビュア/AI 承認を含む統制に無限定の意見を出した、名指しの事例は見つからなかった
- Drata の指針は検索に掛からなかった。Vanta Community の投稿への回答は未取得
- ISO 27001 の認証機関(BSI、DNV 等)の見解は未調査
- この節の出典はほぼすべて利害のある事業者(AI レビュー製品、準備支援、GRC ツール)。独立の調査や監査人の一次の文書は無い

## SOX ITGC の職務の分離で、AI エージェントは第二の当事者になれるか

### Takeaway
COSO の 2026-02 の指針は、人の関与(レビュー・承認・職務の分離)を用途のリスクに応じて調整するとし、財務報告に重要な出力には「適切な人の監督」を求めます。PCAOB や SEC が AI エージェントを職務の分離の一方の当事者と認めた文書は見つからず、公開の実務解説は「AI は起票し、名のある人が承認する」「同じエージェントに作成と承認をさせない」で一致しています。

### Cited Findings
- [一次・発表] COSO は 2026-02-23 に「Achieving Effective Internal Control Over Generative AI (GenAI)」を公表。ICIF の 5 要素を生成 AI 向けの実務に当てはめる。読み手に外部監査人を含む — [PR Newswire / Yahoo Finance](https://finance.yahoo.com/news/coso-releases-practical-roadmap-managing-140000408.html)
- [二次・Deloitte の要約] 同指針の要点: 用途ごとの判断の枠組みで、レビュー・承認・職務の分離を含む "the level of human involvement" を、用途のリスクと出力が意思決定や自動処理を動かす度合いに応じて調整する。財務諸表の重要な金額や、仕訳・照合・見積り(経営者のレビュー統制を含む)に影響し得る出力には "appropriate human oversight" と証拠を確保する。生成 AI を使う統制の十分かつ適切な証拠が何かを、**内部・外部の監査人と早期に調整する** — [Deloitte (WSJ CFO Journal)](https://deloitte.wsj.com/cfo/coso-releases-generative-ai-internal-control-guidance-e007beea)、[Deloitte blog](https://www.deloitte.com/us/en/services/audit-assurance/blogs/accounting-finance/coso-ai-framework-internal-controls-for-generative-ai.html)(Heads Up は 2026-04-03)
- [二次] 同指針の統制の例: HITL をリスクに比例(高リスクは全件の再実施、定型はリスクに基づく抜き取り)、確信度の閾値を超えた出力だけ自動処理し残りは人のレビューへ、プロンプト・閾値・検索の設定を構成管理の対象に、職務の分離は「AI の設定をする人と、出力を承認・レビューする人を分ける」 — [Becker](https://www.becker.com/blog/cpe/what-to-know-about-coso-ai-guidance)
- [二次] KPMG は 2026-04 に COSO の指針の解説を公表(自社の「AI and automation in financial reporting」の手引きと併用する位置付け)。内容の詳細は取得していない — [KPMG Defining Issues](https://kpmg.com/us/en/frv/reference-library/2026/coso-releases-roadmap-internal-control-over-generative-ai.html)
- 既存メモに既出: COSO の同指針は、AI 関連の変更への独立した検証手順を「人または自動」とし、職務分離の担い手が人か AI かを書かない。独立した複数の AI モデル間の出力比較を HITL と並ぶ手法に挙げる — `research/282-survey-2026-09/themes/TH06-verification-independence.md`(内部メモ、SRC-0535)
- [二次] 職務の分離は連鎖の全体に掛かる。エージェントを設定する人、エージェント自身、出力の承認者が 1 つの主体に潰れてはならず、"one agent must not both prepare and approve"。証拠はエージェントの自己要約ではなく、身元に結び付いた改ざん検知つきのシステムの記録から取る。対応する基準として PCAOB AS 2201 .42 と「COSO 2026 human oversight」を挙げる — [NHI Mgmt Group](https://nhimg.org/ai-agents-and-sox-controls-guide)
- [二次] 「作成した同じシステムによる自動承認は、職務の分離の不備」「作成と承認の両方ができるサービスアカウントは、職務の分離を 1 つの資格情報に潰す」。「人がレビューする」だけでは統制にならず、定義されたレビュー・閾値・記録が要る — [Rework](https://resources.rework.com/libraries/ai-for-finance/ai-and-internal-controls)
- [二次] 「AI エージェントは、名のあるレビュアが仕事を承認する若手の起票者として扱う」「AI は作業を準備し、承認はしない」 — [Kissflow](https://kissflow.com/low-code/ai-low-code-sox-controls-testing)
- [二次] AS 2201 のもとで監査人は、統制を誰が行うか、レビュアが重要な誤りを見つけるだけの能力と精度を持つか、職務の分離が適切かを評価する(特に経営者のレビュー統制) — [LinkedIn 投稿 (N. Jha)](https://www.linkedin.com/posts/navneet-jha-73171935_sox-pcaob-itgc-activity-7417734096854110208-nW0T)
- [二次・**未検証**] 「改正 AS 2201 が 2026-12-15 以後に始まる事業年度から適用され、完全に自動化されたアプリケーション統制のベンチマーキングを広げる。論理が変わらず ITGC が有効なら、前年の運用評価を繰り返さずに済む。決定的な自動化には有利、モデル更新で挙動が変わる確率的な AI には不利」とのベンダーの主張。PCAOB の一次文書で照合していない — [Kognitos](https://www.kognitos.com/blog/sox-auditor-questions-ai-automation)
- [二次] PCAOB の 2026 年の検査の優先事項は、監査人が被監査会社の AI・自動ツールの利用(AI システムへの ITGC の十分性、AI の出力に依拠する場合の監査証拠)をどう評価するかへの注目を示した、との要約。SEC は ICFR の経営者責任が AI を含むあらゆる技術に及ぶとする — [Uniqus](https://uniqus.com/internal-controls-over-generative-ai)
- [二次] 監査法人自身の側では、Big Four が貸借対照表の監査の独立した手続に AI エージェントを使う準備を進める一方、責任は人に残る、との報道の要約(Handelsblatt 2026-06-16) — [StrategyBridgeAI](https://www.strategybridge.ai/resources/ai-agents-in-auditing-the-big-four-are-moving-fast-and-liability-stays-human)

### Inferences
- SOX の文脈では、統制の実施者の**能力・権限・独立**を監査人が評価する(AS 2201)。AI エージェントを承認者に置くと、「権限を与えられ説明責任を負う主体か」という問いに答える枠組みが現状の公開文書に無い。PCI SSC の「AI は責任を引き受けられない」(第 1 節)と同じ論点
- 一方、AI を**自動化された統制**(application control)として扱う道はある。その場合の条件は人の統制のそれではなく、ITGC(変更管理・アクセス)の有効性と論理の不変であり、モデルやプロンプトの変更が構成管理の対象になる。「AI が第二の当事者になる」のではなく「人の承認を自動統制で置き換える」設計として監査されることになる
- COSO が「人または自動」と書き、Deloitte の要約が「リスクに応じて人の関与を調整」と書く以上、低リスクの変更で自動の検証に寄せる余地は COSO の枠内にある。財務報告に重要な領域では人の監督が明文で求められる
- 公開の実務は、エージェントに作成と承認を兼ねさせないこと、設定者と承認者を分けることで一致している。**別のエージェント(別モデル・別運用者)なら第二の当事者に数えられるか**に答えた規範文書は見つからなかった

### Gaps
- PCAOB・SEC が AI エージェントを職務の分離の当事者・統制の実施者としてどう扱うかを述べた一次文書は見つからなかった
- AS 2201 の改正(ベンチマーキングの拡張、2026-12-15 以後の適用)は、ベンダー 1 社の記述しかなく未検証。PCAOB の発表での確認が要る
- COSO の指針の本文は本調査で直接読んでいない(Deloitte・Becker・発表の要約と、既存メモの抜き書きに依る)
- Big Four が被監査会社の「AI を承認者とする変更管理の統制」に依拠できるとした実務指針は見つからなかった
- 日本の J-SOX(実施基準の IT 全般統制)と AI エージェントの関係は未調査
