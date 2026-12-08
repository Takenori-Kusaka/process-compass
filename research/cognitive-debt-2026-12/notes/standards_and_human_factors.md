# 規格・規制・ヒューマンファクターから見た「AI の成果物を人が理解し続けること」(2026-12-05 時点)

調査範囲: (a) 人が十分に検査できない出力を承認すること(automation bias・追認)、(b) 能力と知識の時間を通じた維持、(c) マイルストーン・定期のレビューで理解と保守性を取り戻すこと。
読めた水準の凡例: 【全文】一次の本文を読んだ / 【抜粋】公式の条文サイト・公式の PDF の一部を読んだ / 【二次】要約・解説・目次だけで本文を読んでいない / 【未検証】調査者の既知の知識で、今回の調査では出典で確かめていない(Gaps に置く)

---

## 1. AI の規制・AI リスクの規格は「人が理解できない出力の承認」をどう扱うか(EU AI Act 第14条・第4条、ISO/IEC 42001、NIST AI RMF / AI 600-1、2025〜2026 の AI 支援コーディングの指針)

### Takeaway
EU AI Act 第14条4項(a)(b)は、監督する人が AI の能力と限界を「理解」でき、automation bias の傾向を「自覚し続ける」ことを、提供者が可能にするよう求めています。NIST AI 600-1 は over-reliance を GAI の 12 リスクの1つ(Human-AI Configuration)と定義し、「人の熟達度の試験を GAI の能力の試験と分ける」行動を挙げています。ただし、これらはどれも「AI システムを監督する人」に向けたものです。AI が書いたコードを開発者が承認する行為を直接に規律する条文は見つかりませんでした。2026 年の NCSC の指針は、リスクに応じて監督の強さを変え、高リスクのコードでは「コードを理解する」ことを求めています。これが最も近い規制当局の発言です。

### Cited Findings
- **EU AI Act 第14条1項**【抜粋】: 高リスク AI は、使用期間中に自然人が実効的に監督できるよう設計・開発しなければならない。原文 "effectively overseen by natural persons" — [artificialintelligenceact.eu Art.14](https://artificialintelligenceact.eu/article/14/)
- **第14条4項** は、監督を担う自然人が次のことをできるよう、提供者が配備者へシステムを提供することを求める。原文 "natural persons to whom human oversight is assigned are enabled" — [同上](https://artificialintelligenceact.eu/article/14/)
  - (a) 能力と限界を理解し、稼働を監視して異常・故障・予期しない挙動を検出する
  - (b) **出力へ過度に依拠する傾向(automation bias)を自覚し続ける**。とくに人の判断へ情報や推奨を与える用途で
  - (c) 解釈の道具と手法を使って出力を正しく解釈する
  - (d) 使わない・無視する・覆す・取り消すと決められる
  - (e) 停止ボタン等で介入・停止し、安全な状態へ止められる
- 第14条の適用日について、同サイトは「附属書 III の高リスクは 2027-12-02、附属書 I の高リスクは 2028-08-02(第113条(c))」と表示している — [同上](https://artificialintelligenceact.eu/article/14/)(Digital Omnibus による延期を反映した表示とみられる。Gaps を参照)
- **EU AI Act 第4条(AI リテラシー)**【抜粋】: 提供者と配備者は AI リテラシーの向上を支える措置を取る。"take measures to support the development of AI literacy"。改正後の本文は "does not require ... to guarantee any specific level of AI literacy"(特定の水準の保証は求めない)。適用は 2025-02-02(第113条(a))。同サイトは1項を「amended」、2・3項(欧州委員会と加盟国の支援、Board の勧告)を新設と表示している — [artificialintelligenceact.eu Art.4](https://artificialintelligenceact.eu/article/4/)
- **NIST AI 600-1(GenAI Profile, 2024-07)**【全文の PDF を抽出して該当箇所を読んだ】
  - リスク 7「Human-AI Configuration」の定義は、人と AI の配置・相互作用によって「algorithmic aversion, automation bias, over-reliance, or emotional entanglement」が生じること — [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
  - 2.7 節: GAI が複雑になり信頼性が上がるにつれて「over time, humans may over-rely on GAI systems」。automation bias を "excessive deference to automated systems" と定義する。automation bias は作話(confabulation)や偏りのリスクを増幅しうる — [同上](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
  - MAP 3.4: 運用者と実務者の熟達度(proficiency)の工程を定義・評価・文書化する。下位の行動として次がある — [同上](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
    - MP-3.4-003: 熟達度を試す認定制度を作る
    - **MP-3.4-004**: "Delineate human proficiency tests from tests of GAI capabilities"(人の熟達度の試験を GAI の能力の試験と分ける)
    - MP-3.4-005: 人と GAI の組み合わせの結果を継続して監視する
  - GV-2.1-003: インシデント対応を担う者が「demonstrate and maintain the appropriate skills」できることを確かめる工程を設ける — [同上](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
  - GOVERN 1.5: リスク管理の継続した監視と定期のレビューを計画し、**定期のレビューの頻度を決める** — [同上](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
  - AI 600-1 は任意の枠組みで、行動は義務ではない — [二次の要約(検索結果)](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction)
- **NIST AI RMF 1.0 付録 C**【二次】: 人と AI の相互作用では、AI 側が人の偏りを増幅しうる。条件によっては人単独や AI 単独よりも偏った決定になる — [NIST AIRC Appendix C](https://airc.nist.gov/airmf-resources/airmf/appendices/app-c-ai-risk-management-and-human-ai-interaction)
- **ISO/IEC 42001:2023**【二次。目次と解説だけ】: 箇条 7.2(力量)は、必要な力量を決め、人が備えていることを確かめ、足りなければ処置し、その有効性を評価し、証拠を残すことを求める(解説による要約)。箇条 9.3 はマネジメントレビューで、9.3.1 一般・9.3.2 インプット・9.3.3 結果から成る(目次)。NIST の対応表は 7.2 等を附属書の責任ある利用(B.9.2・B.9.3)へ結び付けている — [NIST AI RMF↔42001 Crosswalk](https://airc.nist.gov/docs/NIST_AI_RMF_to_ISO_IEC_42001_Crosswalk.pdf); [VDE プレビュー](https://www.vde-verlag.de/iec-normen/preview-pdf/info_isoiec42001{ed1.0}en.pdf)
- **英 NCSC「The vibe coding spectrum approach to AI assisted software development」**(ブログ、2026-06-18。更新 2026-07-03。著者は Principal Security Architect)【全文の要約】 — [NCSC blog](https://www.ncsc.gov.uk/blogs/the-vibe-coding-spectrum-approach-to-AI-assisted-software-development)
  - "Different code deserves different levels of oversight."(監督の強さはコードのリスクで変える)
  - 認証・機微データ・秘密情報・安全上重要なコードは手で書く側へ寄せる。そのうえで、生成物をレビューし、脆弱性を確かめ、期待どおりに動くかを検証し、**コードを理解する(understand the code)** ことを求める
  - 監督が最小のままだと、コードベースは "complicated and confusing to understand" になり、後の保守性の問題を生むと警告する
  - 開発者の技能や訓練には直接は触れていない
  - 結び: "Calibrate your approach based on today's reality"(今日の実態に合わせて調整する)
- **英 Defra(環境・食料・農村地域省)の AI toolkit**【二次。検索の抜粋】: AI が生成したコードの人によるレビューは必須で、セキュリティ上重要な経路では2人目のレビューアが要る — [Defra AI toolkit security](https://digital.defra.gov.uk/ai-toolkit/guidance/security)
- **OWASP Secure Coding with AI Cheat Sheet**【二次。検索の抜粋】: レビューのコメントに仕込まれた悪意がコーディングエージェントを誘導しうる。AI は存在しないパッケージ名を提案しがちで、攻撃者がその名前を登録する(slopsquatting) — [OWASP Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet)

### Inferences
- 第14条4項(b)は「automation bias を自覚させる」ことを**提供者の設計の義務**として置いています。人の側の訓練を定めた条文ではありません。人の側については、第4条が「措置を取る」までを求め、水準は保証しない構造です。規制の考え方は「自覚と介入の手段を与える」に留まり、「理解を検証する」までは踏み込んでいないと読めます。
- AI 支援コーディングに第14条を当てはめるのは類推です。開発ツールは通常、高リスク AI に当たりません。それでも (a) 能力と限界の理解、(b) 過度の依拠の自覚、(d) 覆す権限の3点は、AI が作ったコードの承認ゲートを設計するときの参照枠になります。
- NIST MP-3.4-004 の「人の熟達度と AI の能力を分けて試す」は、開発者の「AI 無しでの理解度」を測る仕組みの根拠として最も直接に引ける規格側の文言です。
- NCSC の指針は「承認の前に理解する」を高リスクのコードに限定しています。全コードの完全な理解は求めていません。これは、リスクで階層を分ける設計と整合します。

### Gaps
- 第14条の適用日: 原文(Regulation (EU) 2024/1689)の第113条では高リスクは 2026-08-02 だったと調査者は理解しています【未検証】。2027-12-02 は Digital Omnibus での延期を反映したものとみられますが、EUR-Lex の官報で改正の成立を確かめていません。第4条の「水準を保証しない」の文言も改正後のもので、原文には無かったとみられます【未検証】。
- ISO/IEC 42001 の 7.2・9.3.2 の原文、附属書 A の人による監督の管理策(A.9 系)の文言は読めていません(有償。プレビューは目次だけ)。
- ISO/IEC 23894:2023 は今回の検索の予算内では調べていません。automation bias への言及の有無は不明です。
- 米 CISA の「secure by design × AI コーディング」の専用の指針は、2025〜2026 の範囲で見つかりませんでした(検索 1 回の範囲)。NCSC の CTO が RSAC 2026 で「trust but verify」と述べたという報道はありますが、NCSC の頁では確かめていません — [Infosecurity Magazine](https://www.infosecurity-magazine.com/news/rsac-uk-ncsc-urges-vibe-coding/)

---

## 2. ソフトウェアのライフサイクル・品質の規格は、知識と保守性を定期に保つことを求めているか(ISO/IEC/IEEE 12207、ISO/IEC 14764、ISO/IEC 25010、ISO 9001 7.1.6・9.3、IEC 62304)

### Takeaway
組織の知識の維持(ISO 9001 7.1.6、12207 6.2.6)と、定期のマネジメントレビュー(ISO 9001 9.3、42001 9.3)は確かに要求されています。しかし、どちらも**組織・プロセスの水準**の要求です。「個々の開発者がコードを理解し続けているか」を定期に確かめる要求は、調べた範囲では見つかりませんでした。保守性(25010 の analysability)は**製品の品質特性**として定義されており、定期の評価を義務づけるものではありません。IEC 62304 は他者が作ったソフトウェア(SOUP)を「理解しきれない部品」として扱い、版の特定と公開された不具合一覧の評価を求めます。この構図は、AI が生成したコードの扱いへ類推できます。

### Cited Findings
- **ISO/IEC/IEEE 12207:2017**【二次。目次だけ】: 6.2.6 知識管理プロセスは「組織のプロジェクトを可能にするプロセス」群に属する(本文 36 頁) — [iTeh サンプル PDF](https://cdn.standards.iteh.ai/samples/63712/0bc6d9107eeb46d88dbc7b628b12cf4b/ISO-IEC-IEEE-12207-2017.pdf)。ISO/IEC/IEEE 24748-3:2020 によれば、プロセスの目的と成果は 12207:2017・15288:2015 と同一 — [iTeh 24748-3](https://standards.iteh.ai/catalog/standards/iso/71a606f9-9681-4ef6-b389-fe051c8a83a0/iso-iec-ieee-24748-3-2020)
- **12207 の改版**: IEEE は 12207-2017 を「Superseded」と表示し、後継を 12207-2026 としている — [IEEE SA](https://standards.ieee.org/standard/12207-2017)(2026 年版の条項番号と文言は確かめていない)
- **ISO 9001 の改版**: ISO は ISO 9001:2026 が 2015 年版を置き換えると案内している — [ISO](https://www.iso.org/quality-management/iso-9001-2026)。LRQA は発行予定日を 2026-09-16 と伝えた — [LRQA](https://www.lrqa.com/en-gb/latest-news/iso-9001-revision-update-publication-date-confirmed/)。主な枠組み(プロセスアプローチ等)は 2015 年版を維持するとされる — [DNV](https://www.dnv.com/news/2026/revision-of-iso-9001-progressing-to-final-stage/)
- **ISO/IEC 25010:2023**【二次】: 保守性の副特性は modularity・reusability・analysability・modifiability・testability の5つ。全体は 9 特性・40 副特性 — [Sonar 解説](https://www.sonarsource.com/resources/library/iso-iec-25010-explained/)。analysability は、ソフトウェアがどれだけ容易に理解・診断できるかを決める副特性と説明されている — [arXiv 2602.21074](https://arxiv.org/pdf/2602.21074)
- **IEC 62304(Ed.1.1 = 2006+A1:2015。FDA が認める版)**【二次】: 安全クラス B・C では、7.1.2〜7.1.4(危険な状態の原因の特定)で SOUP の公開不具合一覧を評価する。版の特定がない・要求がない・不具合一覧を見ていない SOUP は、監査で欠落とされる — [62304 チェックリスト](https://www.slideshare.net/slideshow/iec62304checklistpdf/258780350); [Innolitics 監査報告例](https://innolitics.com/files/IEC_62304_Audit_Report.pdf)(条番号は二次資料による。原文で確かめていない)

### Inferences
- 規格群は「知識」を**組織の資産**として扱っています(ISO 9001 7.1.6、12207 6.2.6)。開発者の頭の中の理解は、文書化された知識・力量(ISO 9001 7.2 / 42001 7.2)・レビューという間接の手段で担保される構造です。「理解の負債」を直接に測る概念はありません。
- 定期のものとして明確に要求されているのは、マネジメントレビュー(9.3)と内部監査(9.2)です。対象は QMS/AIMS の適切性・妥当性・有効性で、コードベースの理解度は対象外です。マイルストーンでの「理解の回復レビュー」を作るなら、9.3 のインプット(資源の妥当性、リスクと機会への取組みの有効性)へ接続するのが最も自然な位置付けです。
- IEC 62304 の SOUP は「中身を完全には理解できないが、使うことを正当化する」ための規格上の型です。版の特定、要求の明示、既知の不具合の評価、変更のたびの再評価がそれに当たります。AI が生成したコードを「出自が自組織だが理解は外部並み」の部品として扱う設計の類推元になります。ただし、62304 は AI 生成のコードを SOUP とは定義していません(類推に留まる)。

### Gaps
- ISO 9001 7.1.6 の原文は、OBP が 403 を返したため読めていません。調査者の知識では、2015 年版の 7.1.6 は次を求めます【未検証】。
  - プロセスの運用と適合に必要な知識を決定する
  - その知識を維持し、必要な範囲で利用できる状態にする
  - 変化するニーズと傾向に取り組む場合、現在の知識を考慮し、追加の知識と更新を得る方法を決める
  - 2026 年版での文言・番号の変更は確かめていません。
- ISO 9001 9.3.2 のインプットの一覧も原文で確かめていません【未検証】。
- ISO/IEC 14764(保守)は今回の調査では一次・二次とも読めていません。調査者の知識では、保守性を開発段階から計画すること、保守の種類(是正・予防・適応・完全化)を定めることが要点で、「理解の定期回復」の明示の要求は無いと考えます【未検証】。
- 12207 6.2.6 の目的・成果の原文(知識・技能・知識資産の識別・獲得・維持・共有)は確かめていません【未検証】。2026 年版での変更も未確認です。
- 25010:2023 の analysability の規範の定義の原文は読めていません。

---

## 3. 航空・医療の automation bias / complacency 研究と、その対策(反復訓練・手動操縦の練習・"use it or lose it")

### Takeaway
古典の Parasuraman & Manzey (2010) は、complacency と automation bias が熟練者にも起き、**訓練や指示だけでは防げない**ことを示しました。このため、対策は訓練単独ではなく、設計と運用の工夫に置かれます。航空当局(FAA SAFO 13002 → 17007)は、自動化の常用が手動での回復能力を劣化させうるとして、初期・定期の訓練と路線運航での**手動操縦の熟達度の訓練と評価**を求めています。2025〜2026 には、AI に常に触れた医師の非 AI 時の検出率の低下(観察研究)と、AI 支援でコーディングを学んだ開発者の理解度の低下(RCT)が報告され、技能の減衰はソフトウェア開発でも実証され始めています。

### Cited Findings
- **Parasuraman & Manzey (2010), Human Factors 52(3):381–410**【二次。要旨】 — [PubMed](https://pubmed.ncbi.nlm.nih.gov/21077562/)
  - complacency は熟練者にも未熟者にも見られ、単純な練習では克服できない
  - automation bias も熟練者にも未熟者にも起き、訓練や指示では防げない
  - 両者は重なり合う現象で、中心に注意(attention)がある。complacency は手作業と自動化された課題が注意を奪い合う多重課題の下で起きる
  - 個人・状況・自動化の特性の動的な相互作用から生じる、とする統合モデル。緩和の設計上の選択肢の枠組みを示す
- **FAA SAFO 17007「Manual Flight Operations Proficiency」(2017-05-04。SAFO 13002 の更新)**【二次。検索の抜粋と FAA の PDF の所在】 — [FAA SAFO 17007](https://www.faa.gov/sites/faa.gov/files/2022-11/SAFO17007.pdf); [FAA SAFO 13002](https://www.faa.gov/sites/faa.gov/files/other_visit/aviation_industry/airline_operators/airline_safety/SAFO13002.pdf)
  - 自動化の継続使用は "degradation of the pilot's ability to quickly recover" を招きうる
  - 全カリキュラムに手動操縦の訓練と熟達度の評価を含めること。路線運航と訓練(初期・昇格・定期)の方針で、熟達度を育て維持することを求める
  - FAA はその後、Part 121/135 の運航者がどう採り入れたかの調査を行っている
- **EASA SIB 2013-05R1**(手動操縦の技能の維持)も同趣旨の安全情報として存在する — [EASA SIB](https://ad.easa.europa.eu/blob/EASA_SIB_2013_05_R1.pdf/SIB_2013-05R1_1)(本文は読んでいない)
- **医療: Budzyń ら (2025), Lancet Gastroenterology & Hepatology 10(10):896–903**(多施設の観察研究)【二次】 — [Warwick repository](https://wrap.warwick.ac.uk/id/eprint/191005)
  - AI のポリープ検出の導入前後3か月で、**AI を使わない**大腸内視鏡の腺腫検出を比べた
  - 結論: AI に常時触れることで、非 AI の検査の検出率が下がりうる
  - 二次の投稿によれば、腺腫検出率は 28.4%→22.4%(19 名)。後ろ向きの設計で、一部の著者には製造元との利害関係がある(一次では確かめていない)
  - 2026 年の前向き試験(Pedersen ら、Endoscopy)は有意な変化を認めなかったとの二次情報がある。**結果は割れている**
- **ソフトウェア: Shen & Tamkin (Anthropic, 2026-01-29) の RCT** — [Anthropic research](https://www.anthropic.com/research/AI-assistance-coding-skills); [arXiv 2601.20245](https://www.arxiv.org/pdf/2601.20245)
  - 対象: 新しい Python 非同期ライブラリ(Trio)を学ぶ開発者。n は 51〜52 で、報道により差がある
  - AI を使った群は理解度の小テストで 17% 低かった(約 50% 対 67%。ポイント差とみられる)。作業時間の短縮は有意でなかった
  - 差が最も大きかったのはデバッグの問い。概念の質問をしながら AI を使った者は高得点で、コードの生成やデバッグを丸ごと委ねた者は 40% 未満だった — [InfoQ](https://www.infoq.com/news/2026/02/ai-coding-skill-formation)
  - 小規模・短期の研究だと著者自身が述べている

### Inferences
- Parasuraman & Manzey の知見は、「承認者に注意を促す」「研修する」だけでは追認を防げないことを意味します。EU AI Act 第14条4項(b)が「自覚」を設計側に置いたのも、この限界と整合します。開発プロセスでは、注意に頼らない仕組みのほうが効くと推論できます。例として、レビューの範囲をリスクで絞る(NCSC)、理解を説明で示させる、人の熟達度を AI と分けて試す(NIST MP-3.4-004)があります。
- 航空の対策の構造は次の3つです。(1) 自動化を使わない手動の練習を、路線運航の中に**計画して**入れる。(2) 定期訓練で熟達度を評価する。(3) 運航者の採り入れを当局が追跡する。開発への類推としては、AI 無しで変更・デバッグする機会を定期に設けることと、理解度を節目で評価することが対応します。
- 医療と開発の2つの実証は、「AI と一緒なら成果は保たれるが、AI 無しの能力が落ちる/育たない」という同じ形を示しています。後者は短期・単一の課題で、前者は結果が割れているため、根拠水準は「暫定」です。

### Gaps
- Parasuraman & Manzey の本文の対策の節(どの設計上の選択肢を推すか)は読めていません。
- SAFO 17007 の本文の操作の一覧と、現行での有効性(置き換えの有無)は確かめていません。
- 医療での「AI を外した期間を設ける」等の公式な臨床指針(学会の勧告)は見つけていません。

---

## 4. 「cognitive debt」「comprehension debt」を名指す規格・規制当局はあるか

### Takeaway
**ありません。** 調べた範囲(EU AI Act、NIST AI 600-1 の全文の検索、ISO/IEC の目次・解説、NCSC の指針)では、どの規格・規制当局も "cognitive debt" "comprehension debt" の語を使っていません。これらは、実務者の論考(Osmani、O'Reilly、Stack Overflow の CTO)と研究(Kosmyna らの EEG 研究、Storey の triple-debt モデル)の語です。規制側の最も近い語彙は、automation bias・over-reliance(EU AI Act 第14条、NIST AI 600-1)と、保守性の劣化(NCSC の "complicated and confusing to understand")です。

### Cited Findings
- NIST AI 600-1 の抽出テキストを "automation bias|over-reliance|proficien|skill" で検索した。該当したのは Human-AI Configuration・MAP 3.4・GV-2.1-003 等で、"debt" を含む概念は無かった — [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)(調査者による全文の検索)
- comprehension debt の定義(実務者): コードベースの量と、それを人が真に理解している量との差が広がること — [Addy Osmani](https://addyosmani.com/blog/comprehension-debt/); [O'Reilly Radar](https://www.oreilly.com/radar/comprehension-debt-the-hidden-cost-of-ai-generated-code/)
- Stack Overflow の CTO の論考は、負債の所在をコードではなく人に置く("comprehension lives in the people") — [TechRadar](https://techradar.com/pro/the-rise-of-comprehension-debt-in-the-age-of-ai-coding)
- 学術: arXiv 2611.24216 は、語源を Kosmyna らの EEG によるエッセイ執筆の研究(cognitive debt)と、Storey のチーム水準の cognitive debt(intent debt・technical debt と合わせた triple-debt モデル)に辿っている — [arXiv 2611.24216](https://arxiv.org/pdf/2611.24216)
- 「規制の厳しい領域は、AI 生成コードを理解していた証拠をいずれ求める」という言説は**予測**であり、制定済みの要求ではない — [DZone](https://dzone.com/articles/ai-code-comprehension-debt)
- Thoughtworks Technology Radar が cognitive debt を取り上げたという二次の言及はあるが、Radar の項目自体は確かめていない — [DEV Community](https://dev.to/pvgomes/cognitive-debt-is-the-ai-code-smell-nobody-wants-to-measure-5150)

### Inferences
- 標準が「cognitive debt」を条項に入れる場合、**既存の規格の語彙へ写像する**のが妥当です。写像先は、automation bias(EU AI Act 第14条4項(b))、熟達度(NIST MAP 3.4)、組織の知識(ISO 9001 7.1.6 / 12207 6.2.6)、analysability(25010)の4つです。そのうえで、新しい語であることを明示する必要があります。規格の先例がない語なので、根拠水準マークの対象です。

### Gaps
- ISO/IEC JTC 1/SC 7 や SC 42 の作業中の文書(NWIP・TS)で、この語を扱う動きがあるかは調べていません。
- ISO/IEC 23894、IEEE 7000 系、日本の IPA・AI 事業者ガイドラインでの扱いは今回の範囲外です(未調査)。
