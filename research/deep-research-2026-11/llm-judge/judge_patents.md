# LLM-as-a-judge の特許の状況(2026年11月時点)

調査日: 2026-11-29〜12-02。法的な有効性・侵害の判断は行わず、請求・記載されている内容だけを記す。

**調査の方法と限界(先に読むこと)**

- 照会できたデータベース: Google Patents(検索の内部エンドポイント `patents.google.com/xhr/query` を 2026-11-29 と 2026-12-02 に照会。合計 20 本の照会が成功し、ほかは HTTP 503 で遮断された)。Tavily 経由で Google Patents / Justia の個別ページの一部を取得。WIPO の公開ページ。
- 照会できなかったデータベース: J-PlatPat、WIPO PATENTSCOPE、Espacenet、USPTO Patent Public Search(いずれも直接の照会を行えていない)。Justia の個別ページは HTTP 403、Google Patents の個別ページは WebFetch で HTTP 503。
- したがって、下の一覧の**書誌(番号・題名・出願人・優先日・出願日・公開日)は Google Patents の検索結果の値**であり、要約は「請求項を読めたもの」と「題名と明細書の抜粋だけのもの」を区別して記す。リンクは `https://patents.google.com/patent/<番号>/en` の形式。
- 件数は全文検索の一致数であり、強化学習の "critic model" など無関係な一致を含む。**規模の目安**であって、精査した母集団ではない。

## 1. どの企業が出願しているか・件数と時期

### Takeaway
「LLM」と「judge / evaluator / grader / critic / verifier model」を併せ持つ特許文献は Google Patents で 882 件あり、優先日 2022 年の 10 件から 2025 年の 281 件へ増えた。取得した 611 件の標本では中国(CN)が 6 割を占め、米国では Salesforce・Intuit・Cisco・Oracle が上位で、OpenAI・Anthropic・Meta の存在は薄い。

### Cited Findings

**全文検索の一致数(Google Patents、2026-11-29 照会)**

照会式: `("large language model" OR "LLM") ("judge model" OR "LLM judge" OR "LLM-as-a-judge" OR "judge LLM" OR "evaluator LLM" OR "evaluator model" OR "grader model" OR "critic model" OR "verifier model" OR "critic LLM" OR "verifier LLM")`

- 合計 882 件。優先日の年ごと: 2020 年 0、2021 年 0、2022 年 10、2023 年 45、2024 年 214、2025 年 281、2026 年(1 月以降)225 — [Google Patents 検索](https://patents.google.com/?q=(%22large+language+model%22+OR+%22LLM%22)+(%22judge+model%22+OR+%22LLM+judge%22+OR+%22LLM-as-a-judge%22+OR+%22judge+LLM%22+OR+%22evaluator+LLM%22+OR+%22evaluator+model%22+OR+%22grader+model%22+OR+%22critic+model%22+OR+%22verifier+model%22))
- 語 `"LLM-as-a-judge" OR "LLM as a judge" OR "LLM judge" OR "judge LLM"` だけに絞ると 357 件 — [Google Patents 検索](https://patents.google.com/?q=%22LLM-as-a-judge%22+OR+%22LLM+as+a+judge%22+OR+%22LLM+judge%22+OR+%22judge+LLM%22)
- 上の 2 照会から取得できた重複なしの 611 件の標本(検索結果の上位。全件ではない)の内訳 — 同上の検索結果を集計
  - 公開年: 2023 年 4、2024 年 37、2025 年 155、2026 年 415
  - 優先日の年: 2022 年 1、2023 年 51、2024 年 177、2025 年 208、2026 年 159、不明 15
  - 公開番号の国コード: CN 366、US 164、WO 43、KR 13、JP 8、EP 7、GB 5、RU 2、NL・CA・DE 各 1
  - 付与日のあるもの 72 件(うち US の B 公報 25 件)
- 標本の出願人の上位(件数。同じ族の US/WO を別に数える): Salesforce 15、Intuit 14、iFlytek(科大讯飞)9、Cisco 9、浙江大学 9、Oracle 9、上海人工智能创新中心 8、Huawei 8+3(英語名と中国語名)、Qomplx 8、苏州元脑智能科技(Inspur 系)7、Tencent 7、中国科学院自动化研究所 5、Baidu 5、Google 5(ほかに GDM Holding 3、X Development 2)、NVIDIA 5、Zscaler 5、Microsoft 4、Amazon 4、中国电信 4、招商银行 4、OpenAI 3、Dell 3、Capital One 3(+EP 2)、JPMorgan 3、NTT 3(+NTT 東日本 1、NTT コミュニケーションズ 1)、KT 3、Alipay 3 — 同上の検索結果を集計
- 2026 年の優先日を持つ一致の多くは中国の出願で、出願から 3〜4 か月で公開されている(例: CN122734022A は優先日 2026-06-12・公開 2026-09-11、CN121683726B は優先日 2026-02-12・付与公告 2026-05-08) — [CN122734022A](https://patents.google.com/patent/CN122734022A/en)、[CN121683726B](https://patents.google.com/patent/CN121683726B/en)

**題名から評価・判定が主題と読める文献(標本から。書誌は Google Patents の検索結果)**

| 公開番号 | 出願人 | 題名 | 優先日 / 出願日 / 公開日 | 状態 |
| --- | --- | --- | --- | --- |
| [US12579378B2](https://patents.google.com/patent/US12579378B2/en) | Databricks | Using LLM functions to evaluate and compare large text outputs of LLMs | 2023-10-16 / 2023-11-22 / 2026-03-17 | 付与(2026-03-17)。継続出願 US20260187383A1(2026-02-24 出願)あり |
| [US12645945B1](https://patents.google.com/patent/US12645945B1/en) | Intuit | Multi-tiered hierarchical language model judging system for efficient and accurate model evaluation | 2025-07-31 / 2025-07-31 / 2026-06-02 | 付与(2026-06-02) |
| [US20260004141A1](https://patents.google.com/patent/US20260004141A1/en) | Intuit | Hierarchical auto evaluation of generative AI systems | 2024-06-26 / 同 / 2026-01-01 | 係属 |
| [US20260017254A1](https://patents.google.com/patent/US20260017254A1/en) | Intuit | End-to-end automated large language model evaluation and deployment | 2024-07-09 / 同 / 2026-01-15 | 係属(2026-08-20 に最終拒絶の通知) |
| [US20250335816A1](https://patents.google.com/patent/US20250335816A1/en) | Intuit | Benchmark creator - an artificial intelligence-based approach to evaluating the … | 2024-04-30 / 同 / 2025-10-30 | 係属 |
| [US12387049B2](https://patents.google.com/patent/US12387049B2/en) | Intuit | Semantic aware hallucination detection for large language models | 2023-08-30 / 同 / 2025-08-12 | 付与 |
| [US12554626B2](https://patents.google.com/patent/US12554626B2/en) | Microsoft | Quality assurance for digital technologies using large language models | 2023-04-03 / 同 / 2026-02-17 | 付与。継続出願 US20260111350A1、英国 [GB2644596A](https://patents.google.com/patent/GB2644596A/en) |
| [US20250315719A1](https://patents.google.com/patent/US20250315719A1/en) | Microsoft | Performance evaluation of generative question-answering systems | 2024-04-05 / 同 / 2025-10-09 | 係属(2026-09-08 に非最終の拒絶理由) |
| [US20260111752A1](https://patents.google.com/patent/US20260111752A1/en) | Microsoft | Techniques for self-assessing a generative language model | 2024-10-23(インド優先)/ 2024-12-18 / 2026-04-23 | 係属 |
| [US20260228214A1](https://patents.google.com/patent/US20260228214A1/en) | IBM | Evaluating generative artificial intelligence output using diverse systems | 2025-02-06 / 同 / 2026-08-06 | 係属(2026-06-11 に最終拒絶の通知) |
| [US20260289105A1](https://patents.google.com/patent/US20260289105A1/en) | Salesforce | Systems and methods for an artificial intelligence evaluator of generative models | 2025-03-20 / 同 / 2026-09-24 | 係属 |
| [US20260080251A1](https://patents.google.com/patent/US20260080251A1/en) | Salesforce | Systems and methods for automatic evaluation of neural network generated text | 2024-09-16 / 2025-01-31 / 2026-03-19 | 係属 |
| [US20260220166A1](https://patents.google.com/patent/US20260220166A1/en)、[US20260220451A1](https://patents.google.com/patent/US20260220451A1/en) | Salesforce | Systems and methods for verifying text-generating neural network models | 2025-01-27 / 2025-11-18・2025-01-27 / 2026-07-30 | 係属 |
| [US20260300631A1](https://patents.google.com/patent/US20260300631A1/en) | Salesforce | Systems and methods for question answering scoring in large language models | — / 2025-10-23 / 2026-10-01 | 係属 |
| [US20260228446A1](https://patents.google.com/patent/US20260228446A1/en)、[US20260228103A1](https://patents.google.com/patent/US20260228103A1/en)、[US20260228750A1](https://patents.google.com/patent/US20260228750A1/en) | Salesforce | Large language model (LLM) benchmark for CRM / benchmarks for AI agents | 2025-01-31 / 同 / 2026-08-06 | 係属 |
| [US12353469B1](https://patents.google.com/patent/US12353469B1/en) | Amazon | Verification and citation for language model outputs | 2024-06-28 / 同 / 2025-07-08 | 付与 |
| [US20250095641A1](https://patents.google.com/patent/US20250095641A1/en)、[WO2025059235A1](https://patents.google.com/patent/WO2025059235A1/en) | Amazon | Large language model (LLM)-based correction based on a multi-tool prompt | 2023-09-15 / 2023-09-15・2024-09-11 / 2025-03-20 | 係属 |
| [US20260278401A1](https://patents.google.com/patent/US20260278401A1/en) | NVIDIA | Systems and methods for automatic evaluation, monitoring, and root cause analysis for generative AI applications | 2025-03-13 / 同 / 2026-09-17 | 係属。ドイツ出願 DE102026109792A1 |
| [US20250291698A1](https://patents.google.com/patent/US20250291698A1/en) | NVIDIA | Multi-benchmark platforms for evaluation of machine learning models | 2024-03-18 / 2025-03-17 / 2025-09-18 | 係属 |
| [US20250328786A1](https://patents.google.com/patent/US20250328786A1/en) | Dell | Towards automated and reliable LLM evaluation: a framework to evaluate LLMs and find suitable automatic metrics to reduce the human in the loop | 2024-04-22 / 同 / 2025-10-23 | 2026-08-18 に許可通知 |
| [US20260220187A1](https://patents.google.com/patent/US20260220187A1/en) | Dell | Trust scoring of LLM-based KG with expert in the loop | 2025-01-28 / 同 / 2026-07-30 | 係属 |
| [US20260203504A1](https://patents.google.com/patent/US20260203504A1/en) | Oracle | Language Model Evaluation Using Key-Phrase Extraction And Text Summarization | 2025-01-10 / 同 / 2026-07-16 | 係属(2026-07-29 に非最終の拒絶理由) |
| [US20260187055A1](https://patents.google.com/patent/US20260187055A1/en) | Oracle | Detection and correction of inaccurate numeric comparisons in LLM responses | 2024-12-30 / 同 / 2026-07-02 | 係属 |
| [US20260244553A1](https://patents.google.com/patent/US20260244553A1/en) | Cisco | Techniques to facilitate large language model (LLM) hallucination detection … | 2025-02-17 / 同 / 2026-08-20 | 係属 |
| [WO2026155825A2](https://patents.google.com/patent/WO2026155825A2/en) | Cisco | Multi-agent framework for synthetic data generation and verification | 2024-11-27 / 2025-11-27 / 2026-07-23 | 係属 |
| [WO2025087518A1](https://patents.google.com/patent/WO2025087518A1/en) | Huawei | Automatic evaluation of alignment with human preferences | 2023-10-25 / 同 / 2025-05-01 | PCT(中国の国内段階 CN122070548A) |
| [US20260119850A1](https://patents.google.com/patent/US20260119850A1/en)(WO2026092024A1) | Huawei | Artificial intelligence (AI) judge systems employing search-driven constitution-based framework … | 2024-10-31 / 2025-09-16 / 2026-04-30 | 係属 |
| [US20250209276A1](https://patents.google.com/patent/US20250209276A1/en) | JPMorgan Chase | Method and system for evaluating artificial intelligence models via perturbations | 2023-12-26 / 同 / 2025-06-26 | 係属 |
| [US20250370721A1](https://patents.google.com/patent/US20250370721A1/en) | JPMorgan Chase | Method and system for improving code generation quality of large language model … | 2024-05-28 / 同 / 2025-12-04 | 係属 |
| [US20260134294A1](https://patents.google.com/patent/US20260134294A1/en) | Q2 Software | Systems and methods for quality assessment for LLMs based on consistency quantification | 2024-11-08 / 2025-11-04 / 2026-05-14 | 係属 |
| [US20260093595A1](https://patents.google.com/patent/US20260093595A1/en) | Expression Networks | Language model response evaluation and enhancement | 2024-10-01 / 2025-10-01 / 2026-04-02 | 係属 |
| [US20250138991A1](https://patents.google.com/patent/US20250138991A1/en) | Nikhil Sharma(個人) | Darwinian Elo frameworks for chatbot evaluation | 2023-10-26 / 2023-12-06 / 2025-05-01 | 係属 |
| [US20260148653A1](https://patents.google.com/patent/US20260148653A1/en) | Texas A&M University System | Multi-LLM Assessment System with Dynamic Rubric Modification and Batch Re-Evaluation Capabilities | 2024-11-26 / 2025-11-26 / 2026-05-28 | 係属 |
| [US20260140858A1](https://patents.google.com/patent/US20260140858A1/en) | Swept.AI | Systems and methods for analyzing artificial intelligence systems | 2024-11-20 / 2025-11-18 / 2026-05-21 | 係属 |
| [US20250348759A1](https://patents.google.com/patent/US20250348759A1/en) | Simbian | Content verification systems and methods | 2024-05-10 / 同 / 2025-11-13 | 係属 |
| [US20260195532A1](https://patents.google.com/patent/US20260195532A1/en) | Drexel University | Systems and methods for corpus-based verification of AI-generated content | 2025-01-08 / 2026-01-08 / 2026-07-09 | 係属 |
| [EP4617945A1](https://patents.google.com/patent/EP4617945A1/en)、[WO2025190564A1](https://patents.google.com/patent/WO2025190564A1/en) | British Telecommunications | Grounding responses from a large language model | 2024-03-13 / 2024-03-13・2025-02-05 / 2025-09-17・18 | 係属 |
| [US20250335701A1](https://patents.google.com/patent/US20250335701A1/en) | Coinbase | Content generation using enhanced actor-critic models | 2024-04-25 / 同 / 2025-10-30 | 係属 |
| [US12694128B1](https://patents.google.com/patent/US12694128B1/en) | HeadMind Partners AI | Cybersecurity compliance assessment | 2025-10-27 / 同 / 2026-07-28 | 付与 |
| [WO2026122984A1](https://patents.google.com/patent/WO2026122984A1/en) | Otsuka America Pharmaceutical | Natural language processing and machine learning models for non-compliance … | 2024-12-06 / 2025-12-05 / 2026-06-11 | 係属 |
| [KR20260066932A](https://patents.google.com/patent/KR20260066932A/en) | KT | Apparatus, method and program for evaluating response text based on prompt-… | 2024-11-05 / 同 / 2026-05-12 | 係属 |
| [KR20260062061A](https://patents.google.com/patent/KR20260062061A/en) | OnelineAI(원라인에이아이) | Automatic Verification System and Method for Language Model Table Analysis … | 2024-10-28 / 2025-10-24 / 2026-05-06 | 係属 |
| [KR20260077615A](https://patents.google.com/patent/KR20260077615A/en)、[WO2026111479A1](https://patents.google.com/patent/WO2026111479A1/en) | LG 経営開発院 | Prompt recommendation and evaluation (judgment) system and method | 2024-11-21 / 2025-11-20・21 / 2026-05-28 | 係属 |
| [RU2862210C1](https://patents.google.com/patent/RU2862210C1/en) | Cloud Technologies LLC(ООО «Облачные технологии») | Method and device for generating test dataset of synthetic data for evaluating … | — / 2025-12-17 / 2026-05-18 | 付与 |

- OpenAI の一致は 3 件で、評価が主題のものは題名からは見当たらない: [US12406207B2](https://patents.google.com/patent/US12406207B2/en)(Systems and methods for generating customized AI models、付与 2025-09-02)、[WO2025072369A1](https://patents.google.com/patent/WO2025072369A1/en)、[US12671713B1](https://patents.google.com/patent/US12671713B1/en)(Utilizing a multi-layer security architecture for agent reinforcement fine-…、付与 2026-06-30)
- Google 系の一致は対話・推薦・画像生成が主題のものが中心: [WO2024177735A1](https://patents.google.com/patent/WO2024177735A1/en)、[WO2025085059A1](https://patents.google.com/patent/WO2025085059A1/en)、[US20250363381A1](https://patents.google.com/patent/US20250363381A1/en)(GDM Holding、Multi-turn reinforcement learning for generative ML models)。Google の幻覚の検出の出願として [US20250225337A1](https://patents.google.com/patent/US20250225337A1/en)(Detection of hallucinations in large language model responses、優先日 2024-01-09、公開 2025-07-10)が US12387049B2 の被引用の一覧に載っている — [US12387049B2](https://patents.google.com/patent/US12387049B2/en)

**出願人を指定した照会(2026-12-02)**

- Anthropic: 照会式 `"language model" (evaluate OR evaluating OR grader OR judge OR verifier)`・優先日 2022 年以降・出願人 Anthropic の一致は 1 件だけで、評価が主題ではない: [US12585862B2](https://patents.google.com/patent/US12585862B2/en)(Training data for training artificial intelligence agents to automate …、優先日 2024-03-20、付与 2026-03-24)
- OpenAI: 同種の照会(critic を追加)の一致は 50 件。上位 15 件の題名に評価・判定を主題とするものはなく、近いのは [US20240362421A1](https://patents.google.com/patent/US20240362421A1/en)(Systems and methods for language model-based content classification、出願 2023-04-27、公開 2024-10-31、係属)。ほかは文の挿入・編集、音声認識、UI、API など(例: [US11886826B1](https://patents.google.com/patent/US11886826B1/en)、[US12737534B2](https://patents.google.com/patent/US12737534B2/en)、[US12443803B2](https://patents.google.com/patent/US12443803B2/en))
- 幻覚の検出に第 2 のモデルを使う文献: 照会式 `("large language model" OR "LLM") hallucination ("second language model" OR "second LLM" OR "second large language model" OR "verifier model" OR "verification model")`・優先日 2022-06 以降で 730 件。上位の例: Amazon [US20250111220A1](https://patents.google.com/patent/US20250111220A1/en)(Sampling large language models with equivalence checking、出願 2023-09-29、公開 2025-04-03)、Intuit [EP4517554A1](https://patents.google.com/patent/EP4517554A1/en)(Confidence generation for managing a generative AI model、優先日 2023-07-25、公開 2025-03-05)、北京有竹居(ByteDance 系)[CN119513854A](https://patents.google.com/patent/CN119513854A/en)(Method, apparatus, device and medium for verifying output data of a processing …、出願 2023-08-24、公開 2025-02-25)、之江实验室 [CN120104765A](https://patents.google.com/patent/CN120104765A/en)(大規模言語モデルの幻覚の検出の方法、出願 2025-05-08)、浙江大学 [CN119066183B](https://patents.google.com/patent/CN119066183B/en)(付与 2025-05-13)

### Inferences
- 件数は 2023 年を境に立ち上がり、優先日 2024 年で前年の約 5 倍、2025 年でさらに約 1.3 倍。2025 年・2026 年の優先日の出願は未公開分(出願から 18 か月)が残るため、実数はこれより多い。
- 米国の上位は基盤モデルの開発企業ではなく、LLM を業務へ組み込む側(Salesforce・Intuit・Cisco・Oracle・金融機関)である。評価の仕組みが「製品へ載せるための前提の設備」として出願されていると読める。
- 中国は件数で最多で、大学・研究機関・通信事業者・銀行が広く出願している。早期公開と実用新案に近い速い付与が件数を押し上げている。

### Gaps
- Meta・GitHub・JetBrains・Databricks(1 件を除く)・ServiceNow・富士通の出願は確認できなかった。存在しないことの確認ではない。Google・Microsoft・IBM・中国の大手を出願人に指定した照会は 503 で実行できなかった。Anthropic と OpenAI は出願人を指定して照会し、評価が主題の出願は見当たらなかった(上記)。
- 882 件の全件の精査(無関係な一致の除去)はできていない。標本の題名を見る限り、評価が主題と読めるものは一部で、残りは明細書の中で judge / critic に触れるだけである。
- 中国の個別の出願(Tencent・Baidu・Huawei・iFlytek など)の題名と請求の内容は、個別ページを取得できず未確認。

## 2. 何が請求されているか

### Takeaway
請求の型は、(a) 評価用の LLM が出力に点を付けて UI や運用へ渡すもの、(b) 第 2 のモデルが第 1 のモデルの応答を検証し、落ちたら再生成または人へ回すもの、(c) 判定役を階層・合議にして費用と精度を両立させるもの、(d) 判定役そのものを人の評点との相関で評価するもの、の 4 つに大別できる。

### Cited Findings

**請求項または明細書の該当箇所を読めたもの**

- **Salesforce US20260220166A1**(検証役のモデル): 第 2 の言語モデルが第 1 の言語モデルの応答について評価の報告(評点とその説明)を生成する。従属項は、評価の指標を完全性・事実性・根拠づけ・一貫性・**方針の遵守**・課題の解決とし、各指標に合否の範囲を持たせること、不合格なら検索の深さや推論の段数を更新すること、所定の回数を経ても不合格なら**問い合わせを人の担当者へ送る**ことを記す — [US20260220166A1](https://patents.google.com/patent/US20260220166A1/en)
- **Databricks US12579378B2 / US20250124236A1**(評価用の LLM 関数): 評価用の LLM が生成された応答ごとに幻覚の点数を計算し、幻覚と判定した語の位置などを UI の要素へ渡す。評価の関数の例は、キーワードの類似・有害性の検出・幻覚の検出で、正解(期待する出力)を要するものもある — [US20250124236A1](https://patents.google.com/patent/US20250124236A1/en)
- **Huawei WO2025087518A1**(判定役の評価): 請求項 15 は、項目ごとの評点と、採点モデルが付けた評点を取得し、両者を**相関させ、その相関に依って採点モデルを評価する**方法。題名は「人の選好との整合の自動の評価」 — [WO2025087518A1](https://patents.google.com/patent/WO2025087518A1/en)
- **Microsoft US20250315719A1**(判定役の混成): 明細書は、テレメトリの質問・回答の組へ汎用の評価プロンプトを「mixture of judges」の全ての判定役で適用し、その結果で代理の回帰モデルを訓練し、推論時は代理モデルが関連度の点を予測する手順を示す — [US20250315719A1](https://patents.google.com/patent/US20250315719A1/en)
- **Salesforce US20260080251A1**(判定役の出力から応答を推定): 明細書は、LLM の判定役への指示・AI モデルへの入力・判定役の評価から、元の応答を推定させるプロンプトを、単独の評点と一対比較の両方について示す — [US20260080251A1](https://patents.google.com/patent/US20260080251A1/en)
- **Salesforce US20260289105A1**(判定役のモデル): 明細書は、判定役のモデル(SFRJudge、Skywork-Critic、Prometheus、Themis など)を一対比較・単独の評点・批評の対応の有無で比べる表を含む — [US20260289105A1](https://patents.google.com/patent/US20260289105A1/en)
- **幻覚の検出(出願人は未確認)US20260228500**(公開 2026-08-06): 第 1 の応答に対して第 2 のプロンプトを同じ AI または別の AI へ送り、第 2 の応答から第 1 の応答が幻覚を含むか・その確率を判定し、結果を反映した第 3 の応答を生成する — [Justia 20260228500](https://patents.justia.com/patent/20260228500)
- **幻覚の検出(小さなモデルで照合)US12505311B2**: 回答の文と文脈の文の類似を文の埋め込み(生成用より安価な第 2 の言語モデル)で測り、しきい値に満たない文を幻覚と標識する — [US12505311B2](https://patents.google.com/patent/US12505311B2/de)
- **LLM 以外の仕組みで事実を確かめる型 US12073180B2**(Unlikely AI): LLM の出力を、機械可読な構造化表現を使う処理系が解析して事実を確かめ、確かめた版を利用者へ返す方法 — [US12073180B2](https://patents.google.com/patent/US12073180B2/en)
- **第 2 の機械学習モデルで関連度を採点 US20250086235A1**: LLM が生成した応答へ第 2 の訓練済みモデルを適用して関連度の点を求める — [US20250086235A1](https://patents.google.com/patent/US20250086235A1/en)
- **エージェントの批評役 US20250165890A1**: 多数のエージェントによるソフトウェア開発の枠組みで、Critic Agent が計画やコードへの批評を出し、UI を通じて人(管理者・主任の開発者)へ示す — [US20250165890A1](https://patents.google.com/patent/US20250165890A1/en)

**題名だけから型を読めるもの(請求項は未確認)**

- 階層の判定: Intuit [US12645945B1](https://patents.google.com/patent/US12645945B1/en)(多層の階層の言語モデルの判定の仕組み。付与)、Intuit [US20260004141A1](https://patents.google.com/patent/US20260004141A1/en)(階層の自動評価)
- 合議・多様な系: IBM [US20260228214A1](https://patents.google.com/patent/US20260228214A1/en)(多様な系による生成 AI の出力の評価)、Texas A&M [US20260148653A1](https://patents.google.com/patent/US20260148653A1/en)(複数の LLM による採点・採点基準の動的な変更・一括の再評価)
- 評価から配備まで: Intuit [US20260017254A1](https://patents.google.com/patent/US20260017254A1/en)(LLM の評価と配備の端から端までの自動化)
- 人の関与を減らす自動の指標の選定: Dell [US20250328786A1](https://patents.google.com/patent/US20250328786A1/en)
- 運用の監視: NVIDIA [US20260278401A1](https://patents.google.com/patent/US20260278401A1/en)(生成 AI の応用の自動評価・監視・原因分析)
- 自己評価: Microsoft [US20260111752A1](https://patents.google.com/patent/US20260111752A1/en)
- 遵守の確認: HeadMind Partners AI [US12694128B1](https://patents.google.com/patent/US12694128B1/en)(サイバーセキュリティの遵守の評価。付与)、Otsuka America Pharmaceutical [WO2026122984A1](https://patents.google.com/patent/WO2026122984A1/en)(不遵守の検出)
- 攻撃の判定役: Robust Intelligence [US20250181836A1](https://patents.google.com/patent/US20250181836A1/en)(ブラックボックスの LLM の脱獄)、University of Pennsylvania [US12705345B2](https://patents.google.com/patent/US12705345B2/en)(脱獄への防御。付与 2026-08-11)

### Inferences
- 「LLM が LLM を採点する」こと自体は既に周知の手法(Zheng ほか 2023 が複数の出願で先行文献として引かれている)であり、出願は周辺の工夫(階層化・代理モデルへの蒸留・判定役の相関による評価・不合格時の経路)へ移っている。
- 人へ回す経路(Salesforce)と、判定役を人の評点との相関で評価する構成(Huawei)が請求に現れており、判定役を無条件に信頼しない設計が出願の段階で前提になっている。

### Gaps
- 上の「題名だけ」の群は請求項を読めていない。階層の中に人の層があるか、配備が判定の結果で止まるかは未確認。
- 判定役を人のラベルで**較正**する(しきい値や重みを合わせる)ことを独立項に持つ出願は特定できていない。

## 3. コードの変更の自動の承認・ゲート、人の抜き取りによる監査

### Takeaway
LLM によるコードレビュー(指摘の生成・試験の有無の確認)の出願は Microsoft と Siemens を中心に確認できたが、**AI が pull request を承認して統合まで決める**ことを請求する出願と、**AI の判定を人が抜き取って監査する**ことを主題とする出願は、今回の調査では特定できなかった。

### Cited Findings
- **Microsoft US20240311272A1 / WO2024191674A1**(Test checking of pull request changes using large language model): pull request の変更を取得し、LLM へ課題の説明・変更・回答の形式を含むプロンプトを与えて変更が試験に値するかを予測させ、値するなら pull request がその変更を覆う試験を含むかを確かめ、結果を pull request へ返す方法 — [US20240311272A1](https://patents.google.com/patent/US20240311272A1)、[WO2024191674A1](https://patents.google.com/patent/WO2024191674A1)(優先日 2023-03-16、PCT 出願 2024-03-06、公開 2024-09-19)、欧州 [EP4681081A1](https://patents.google.com/patent/EP4681081A1/en)(公開 2026-01-21、係属)
- **Microsoft EP4726535A1 / US20260099326A1**(Multi-agent code review comment generation): 優先日 2024-10-08、欧州出願 2025-10-02、公開 2026-04-15、係属 — [EP4726535A1](https://patents.google.com/patent/EP4726535A1/en)
- **Microsoft US20250103325A1 / WO2025064100A1**(Code review comment generation via instruction prompting with intent、優先日 2023-09-23、公開 2025-03-27)と **US12487819B2**(AI-driven pull request summarization)が、Microsoft の関連の文献の一覧に載っている(個別ページは未取得) — [US20240311582A1 の関連文献](https://patents.google.com/patent/US20240311582A1/en)
- **Siemens WO2026176008A1 / EP4797077A1**(GenAI-based context-aware merge requests review system and method): 優先日 2025-02-21、PCT 出願 2026-02-19、公開 2026-08-27、係属。非特許の引用に「LLM と静的解析を組み合わせたコードレビューの生成」(2025-02)を含む — [WO2026176008A1](https://patents.google.com/patent/WO2026176008A1/en)
- **U.S. Bancorp US12602308B1**(LLM-assisted hierarchical code review system。出願 2025-09-04、付与 2026-04-14): merge request を検索拡張の生成の部と LLM で処理し、組織の階層の複数の水準(アプリケーション・領域・全社)のレビュー基準を順に適用して自動のレビューの指摘を生成する。指摘は出所の水準・重大度の分類・修正の提案つきで整形される — [US12602308B1](https://patents.google.com/patent/US12602308B1/en)
- **題名にコードレビュー・pull request・merge request を含み LLM / 生成に触れる文献**は、US・WO・EP・JP に限ると優先日 2022-06 以降で 3 件だけだった(Microsoft の EP4681081A1・WO2024191674A1 と U.S. Bancorp の US12602308B1)。全文で `("large language model" OR "LLM" OR "generative model") ("code review" OR "pull request" OR "merge request") (approve OR approval OR "review comment")` に一致する文献は 513 件あり、上位は中国のコード生成・多エージェント開発の出願(Baidu [CN122152289A](https://patents.google.com/patent/CN122152289A/en)、阿里云 [CN121187570A](https://patents.google.com/patent/CN121187570A/en)、Bilibili [CN121996220A](https://patents.google.com/patent/CN121996220A/en))と、DevOps のパイプラインでの業務コードの監査(深圳市佑荣信息科技 [CN120315987B](https://patents.google.com/patent/CN120315987B/en)、付与 2025-10-24) — [Google Patents 検索](https://patents.google.com/?q=(%22large+language+model%22+OR+%22LLM%22)+(%22code+review%22+OR+%22pull+request%22+OR+%22merge+request%22)+(approve+OR+approval+OR+%22review+comment%22)&after=priority:20220601)
- **自動の承認・自動の統合の語を含む文献**: 照会式 `("large language model" OR "LLM") ("pull request" OR "merge request" OR "code change") ("automatically approve" OR "automatically approving" OR "auto-approve" OR "automatically merge" OR "automatically merging" OR "auto-merge")`・優先日 2022-06 以降の一致は **12 件**にとどまる。上位 10 件の題名: Microsoft [US12487819B2](https://patents.google.com/patent/US12487819B2/en)(AI-driven pull request summarization、優先日 2023-07-31、付与 2025-12-02)、Salesforce [US20250370744A1](https://patents.google.com/patent/US20250370744A1/en)(Large language model (LLM) for modifying pull requests、出願 2024-05-31、公開 2025-12-04、係属)、Microsoft [US20260147546A1](https://patents.google.com/patent/US20260147546A1/en)(Automated codebase deprecation for reducing system vulnerability、出願 2024-11-27)、愛奇芸 [CN122733343A](https://patents.google.com/patent/CN122733343A/en)(Software development flow scheduling method、出願 2026-05-21)、網易 [CN122756656A](https://patents.google.com/patent/CN122756656A/en)(Code processing method、出願 2026-06-15)、阿里云系 [WO2026130394A1](https://patents.google.com/patent/WO2026130394A1/en)(Large language model-based code development method、優先日 2024-12-20)、Prewitt Ridge [US20250298783A1](https://patents.google.com/patent/US20250298783A1/en) ほか。いずれも題名は要約・修正・開発の流れであり、**AI による承認を主題とする題名は無い**(請求項は未確認) — [Google Patents 検索](https://patents.google.com/?q=(%22large+language+model%22+OR+%22LLM%22)+(%22pull+request%22+OR+%22merge+request%22+OR+%22code+change%22)+(%22automatically+approve%22+OR+%22auto-approve%22+OR+%22automatically+merge%22+OR+%22auto-merge%22)&after=priority:20220601)
- **判定役と人の点検・較正・抜き取りの語を併せ持つ文献**: 照会式 `("LLM judge" OR "judge model" OR "evaluator model" OR "evaluator LLM" OR "judge LLM") ("human review" OR "human reviewer" OR "human annotator" OR "human label" OR "human labels") (calibration OR calibrate OR calibrating OR "random sample" OR sampling OR audit)`・優先日 2022-06 以降の一致は **24 件**。上位 10 件の題名に、判定の抜き取りの監査や較正を主題とするものは無い(DoorDash [US20260064781A1](https://patents.google.com/patent/US20260064781A1/en) LLM framework for large scale applications、Articul8 AI [US20260288496A1](https://patents.google.com/patent/US20260288496A1/en) Human-AI co-creation system、Palo Alto Networks [US20260023980A1](https://patents.google.com/patent/US20260023980A1/en) Reinforcement learning with LLM feedback、Workday [US20250238433A1](https://patents.google.com/patent/US20250238433A1/en)、中安网脉 [CN122196138A](https://patents.google.com/patent/CN122196138A/en) 検索拡張の多段の品質評価 など) — [Google Patents 検索](https://patents.google.com/?q=(%22LLM+judge%22+OR+%22judge+model%22+OR+%22evaluator+model%22+OR+%22evaluator+LLM%22)+(%22human+review%22+OR+%22human+annotator%22+OR+%22human+label%22)+(calibration+OR+sampling+OR+audit)&after=priority:20220601)
- **UST Global US20260111343A1**(Systems and methods for comprehensive software code evaluation and ranking using large language models): 優先日・出願日 2024-10-23、公開 2026-04-23、係属 — [US20260111343A1](https://patents.google.com/patent/US20260111343A1/en)
- **Huawei US20260119850A1**(AI judge systems … constitution-based framework): 明細書の略語の表に Software Engineering・Foundation Model・LLM・Chain of Thought を含む。ソフトウェア工学の成果物を対象にした判定役と読めるが、請求項は未確認 — [US20260119850A1](https://patents.google.com/patent/US20260119850A1/en)
- **統合の衝突の解消 US12688033**(付与 2026-07-21。出願人は未確認): 型の解決器で解けない衝突を LLM へ渡し、提案された解決について正規化した乖離の距離の指標を計算してしきい値と比べ、妥当かを決める。LLM の提案の検証を LLM ではなく決定的な指標で行う構成 — [Justia 12688033](https://patents.justia.com/patent/12688033)
- **人の承認を前提とする記載の例 US12455736B1**: LLM で標準化したコードが試験を通り、**レビューと承認の過程を経た後に**統合されると記す。標準の型を熟練者が事前に吟味することで、熟練者がレビューの隘路にならないとする — [US12455736B1](https://patents.google.com/patent/US12455736B1/en)
- **LLM 以前の先行の例**: Microsoft US11720804B2(Data-driven automatic code review、深層学習でレビューの関連度を採点)、US11645188B1(Pull request risk prediction for bug-introducing changes)、US9201646B2(Automatic code review and code reviewer recommendation) — [US11720804B2](https://patents.google.com/patent/US11720804B2/en)、[US11645188B1](https://patents.google.com/patent/US11645188B1/en)、[US9201646B2](https://patents.google.com/patent/US9201646B2/en)
- **人の関与を残す周辺の出願**(題名のみ): Dell [US20260220187A1](https://patents.google.com/patent/US20260220187A1/en)(専門家を輪に入れた信頼の採点)、Cognizant [US20260147682A1](https://patents.google.com/patent/US20260147682A1/en)(System and method for selective disengagement of artificial intelligence …)

### Inferences
- 確認できた出願は、LLM を「指摘を出す者」「試験の有無を確かめる者」として請求しており、承認と統合の決定は人または既存の手続きに残している。自動の承認を請求しないのは、技術の限界というより、出願人が製品をそう設計していることの反映と読める。
- LLM の提案の検証を決定的な指標で行う構成(US12688033)は、機械で閉じる条件だけを機械の検査にするという設計と同じ向きである。

### Gaps
- 自動の承認(12 件)と人の抜き取り・較正(24 件)の一致は、上位 10 件の題名を見ただけで、残りと請求項は読めていない。「主題とする出願を特定できなかった」は「存在しない」を意味しない。判定役と CI/CD・リリースのゲートを併せた照会は 503 で実行できなかった。
- GitHub・GitLab・JetBrains・Atlassian・Google・Amazon の LLM によるコードレビューの出願は未確認。
- US12688033・US20260228500 の出願人は未確認。

## 4. 付与と係属、法域、日本の出願

### Takeaway
標本 611 件のうち付与日を持つものは 72 件で、多くは係属中である。法域は CN が最多、次いで US、PCT。日本は標本で 8 件と少ないが、NTT 東日本と Citadel AI が「LLM-as-a-judge」を明細書で名指しした特許を早期審査とみられる速さで取得している。

### Cited Findings
- 標本の国コード: CN 366、US 164、WO 43、KR 13、JP 8、EP 7、GB 5。付与日のあるもの 72 件、US の B 公報 25 件 — [Google Patents 検索](https://patents.google.com/?q=%22LLM-as-a-judge%22+OR+%22LLM+as+a+judge%22+OR+%22LLM+judge%22+OR+%22judge+LLM%22)
- 米国の審査の経過の例: Databricks US12579378B2 は 2025-11-24 に許可通知・2026-03 に特許。Microsoft US12554626B2 は 2026-02 に特許。Intuit US12645945B1 は出願(2025-07-31)から約 10 か月で特許(2026-06-02)。一方、Intuit US20260017254A1 と IBM US20260228214A1 は最終拒絶の通知を受けている — [US12579378B2](https://patents.google.com/patent/US12579378B2/en)、[US12554626B2](https://patents.google.com/patent/US12554626B2/en)、[US12645945B1](https://patents.google.com/patent/US12645945B1/en)、[US20260017254A1](https://patents.google.com/patent/US20260017254A1/en)、[US20260228214A1](https://patents.google.com/patent/US20260228214A1/en)

**日本の出願・日本の出願人**

- **NTT 東日本 JP7763987B1**(モデル評価装置、モデル評価方法、及びモデル評価プログラム): 出願 2025-05-16、登録公報 2025-11-04、存続中。請求項は、テキスト生成モデルが生成した回答が正解に含まれる情報を**網羅している度合い**を示す第 1 指標と、クエリに**関連しない情報を含む度合い**を示す第 2 指標に基づいて回答の評価結果を生成し出力する装置・プログラム。明細書は、生成 AI の回答を LLM が評価する LLM-as-a-judge が近年用いられており、Ragas・RAGChecker などが開発されていると述べる。審査の引用は Baidu の CN117474097A(模型评估方法) — [JP7763987B1](https://patents.google.com/patent/JP7763987B1/ja)
- **Citadel AI JP7809399B1**(情報処理装置、プログラム及び情報処理方法): 優先日 2025-03-26、出願 2025-04-23、登録公報 2026-02-02、存続中。明細書は、生成 AI を用いる AI システムの評価の指標の少なくとも一部が、別の AI に評価・分析をさせるプロンプト(「LLM as a judge」)であるとし、差の大きい指標とデータ点の原因を生成 AI に分析させる差分分析のプロンプトを独自の指標として扱う。正解の注釈を持たない場合は、検証用の別の生成 AI の応答との比較で妥当性を評価するとする。審査の引用は RevelAi の US20240394176A1(Chatbot Evaluation System and Method) — [JP7809399B1](https://patents.google.com/patent/JP7809399B1/ja)
- **NTT WO2026154685A1**(検査装置、検査方法及び検査プログラム): 優先日・出願日 2025-01-20、公開 2026-07-23。学習済みモデルが不適切な応答を生成しているかを、脱獄の危険の評価のために学習した**評価用 LLM** で評価する。人の手による検査でも評価できると記す — [WO2026154685A1](https://patents.google.com/patent/WO2026154685A1/en)
- **NTT WO2026172519A1**(メッセージ評価装置、方法及びプログラム): 出願 2025-02-17、公開 2026-08-20。Zheng ほか(2023)の LLM-as-a-judge を先行技術として挙げ、それは応答の適切さと一貫性の評価にとどまり、受け手の行動の変容を起こす可能性は評価できないとした上で、利用者の特徴とメッセージの特徴からプロンプトを作り、メッセージ評価用の LLM へ入力する — [WO2026172519A1](https://patents.google.com/patent/WO2026172519A1/en)
- **NTT WO2026159897A1**(生成装置、生成方法及び生成プログラム): 出願 2025-01-27、公開 2026-07-30(内容は未確認) — [WO2026159897A1](https://patents.google.com/patent/WO2026159897A1/en)
- **NEC WO2026163409A1**(レビュー生成装置、レビュー生成方法及び記録媒体): 出願 2025-02-03、公開 2026-08-06。生成したレビューと正例の類似度として ROUGE・BERTScore のほか、LLM に類似の度合いを評価させる点数を挙げ、LLM-as-a-Judge の方法を適用してよいと記す — [WO2026163409A1](https://patents.google.com/patent/WO2026163409A1/en)
- **野村総合研究所 JP7923886B1**(セキュリティ監視システム、出願 2025-12-05、登録公報 2026-09-18)、**JP7925152B1**(セキュリティ診断システム、出願 2025-11-14、登録公報 2026-09-25): 検索に一致。judge の使い方は未確認 — [JP7923886B1](https://patents.google.com/patent/JP7923886B1/en)、[JP7925152B1](https://patents.google.com/patent/JP7925152B1/en)
- **トヨタ自動車 JP2026089484A**(情報処理装置、出願 2024-11-20、公開 2026-06-01)、**JP2026100421A**(情報処理システム、出願 2024-12-09、公開 2026-06-19)、**US20260093917A1**: 検索に一致。内容は未確認 — [JP2026089484A](https://patents.google.com/patent/JP2026089484A/en)、[JP2026100421A](https://patents.google.com/patent/JP2026100421A/en)
- **日立製作所 [JP2026119873A](https://patents.google.com/patent/JP2026119873A/en)**(計算機システム、大規模言語モデルの性能の評価支援方法、及びプログラム): 出願 2025-01-08、公開 2026-07-21、係属。題名から LLM の性能の評価の支援が主題と読める(請求項は未確認)。同社 [JP2026023788A](https://patents.google.com/patent/JP2026023788A/en)(情報処理システム、情報処理方法、及びプログラム、出願 2024-08-01、公開 2026-02-13)も検索に一致
- **楽天グループ [JP2025161931A](https://patents.google.com/patent/JP2025161931A/en)**(優先日 2023-10-31、公開 2025-10-24)、**AGC [JP7903798B2](https://patents.google.com/patent/JP7903798B2/en)**(優先日 2024-07-17、登録公報 2026-08-12)、**ソフトバンクグループ [JP7857983B2](https://patents.google.com/patent/JP7857983B2/en)**(出願 2024-02-16、登録公報 2026-05-13)、**日産自動車 [JP2025079667A](https://patents.google.com/patent/JP2025079667A/en)**(出願 2023-11-10、公開 2025-05-22): 判定役の語(LLM-as-a-judge・judge model・評価用 LLM など)の照会に一致。題名は「情報処理システム」などで、判定役の使い方は未確認
- 日本の公報に限った判定役の語の照会 `("LLM-as-a-judge" OR "LLM as a judge" OR "judge model" OR "評価用LLM" OR "評価用の大規模言語モデル" OR "判定用の言語モデル")` の一致は **62 件**。ただし取得した 25 件には 2005 年以前の無関係な公報が 6 件混じっており(機械翻訳の文の "judge model" への一致)、実数はこれより少ない — [Google Patents 検索](https://patents.google.com/?q=(%22LLM-as-a-judge%22+OR+%22LLM+as+a+judge%22+OR+%22judge+model%22+OR+%22評価用LLM%22)&country=JP)
- **NTT コミュニケーションズ JP2025034904A**(情報提供装置ほか、出願 2023-08-31、公開 2025-03-13)、**個人 JP7766995B1**(コンテンツ生成システム、出願 2025-07-28、登録公報 2025-11-04): 検索に一致。内容は未確認 — [JP2025034904A](https://patents.google.com/patent/JP2025034904A/en)、[JP7766995B1](https://patents.google.com/patent/JP7766995B1/en)
- **NEC Laboratories Europe WO2026180082A1**(Method and system for automated information leakage detection in LLM-based …、優先日 2025-02-27、公開 2026-09-03) — [WO2026180082A1](https://patents.google.com/patent/WO2026180082A1/en)
- 日本の特許庁は 2024-03-13 に「AI 関連技術に関する事例の追加について」を公表し、大規模言語モデルへ入力するプロンプトの生成方法の進歩性の事例(単なる生成 AI の適用は進歩性が否定され、適用上の特徴があれば肯定される)を示した — [特許庁 審査基準 WG 資料](https://www.jpo.go.jp/resources/shingikai/sangyo-kouzou/shousai/kijun_wg/document/17-shiryou/003.pdf)

### Inferences
- 日本の 2 件の登録(NTT 東日本・Citadel AI)は、出願から 6〜9 か月で登録公報に至っている。「LLM に評価させる」ことではなく、指標の組み方(網羅と無関係な情報の 2 指標)や評価の後段(差の原因の分析)に特徴を置いて権利を得ている。
- 日本の出願人は、判定役の一般的な仕組みよりも、特定の用途(RAG の回答の評価、脱獄の検査、メッセージの効果の評価、セキュリティの診断)へ寄せている。

### Gaps
- J-PlatPat を照会できていない。日本語の広い語(大規模言語モデル・生成AI × 評価・判定・検証 × 評価モデル・ハルシネーションなど)による Google Patents の照会は 3,911 件に一致したが、上位は要約・分類・採用支援など評価と無関係な出願で、件数の目安として使えない。日本の判定役の出願の実数は不明。富士通の出願は未確認。
- EP の付与(B 公報)は標本に見当たらなかったが、全件を確認していない。

## 5. 特許の状況の報告書・集計

### Takeaway
生成 AI 全体については WIPO の集計があり、公開された特許の族は 2023 年の約 1.4 万から 2025 年の 3.7 万超へ増え、2025 年の LLM の族は 14,100 である。ただし「生成 AI の評価」や「LLM-as-a-judge」を独立の区分として数えた公的な報告書は見つからなかった。

### Cited Findings
- WIPO の 2024 年の報告書(Patent Landscape Report: Generative AI)は、2014〜2023 年に公開された生成 AI の特許の族を 54,358 件と数え、2023 年だけで 14,080 件とした(AI 全体は 2023 年に約 23 万件) — [WIPO Patent Landscape Report - GenAI](https://www.wipo.int/web-publications/patent-landscape-report-generative-artificial-intelligence-genai/en/key-findings-and-insights.html)
- 同報告書の 2014〜2023 年の上位の出願人: Tencent 2,074、Ping An Insurance 1,564、Baidu 1,234、中国科学院 607、IBM 601、Alibaba 571、Samsung Electronics 468、Alphabet 443 — [WIPO 報道発表 2024](https://www.wipo.int/pressroom/en/articles/2024/article_0009.html)
- WIPO の 2026 年の更新(Technology SPARK: Patent Trends Update in GenAI)は、公開された生成 AI の族が 2023 年の約 14,000 から 2025 年に 37,000 超へ増え、2024〜2025 年の 2 年で 56,000 超(それ以前の 10 年の合計を上回る)とした。生成 AI は AI の族の 8.7%(2023 年は 6.1%) — [WIPO SPARK executive summary](https://www.wipo.int/web-publications/spark-patent-trends-update-in-genai/en/executive-summary.html)
- 同更新: 2025 年の LLM の族は 14,100、GAN は 5,200。SoftBank が約 3,000 族(ほぼ 2025 年に公開)で首位の出願人になった。中国は 2024〜2025 年に 43,000 超。年平均の伸びは米国 92%、日本 210%、ドイツ 85%。ソフトウェア・コードは伸びの速い小さな区分の 1 つ — [WIPO SPARK executive summary](https://www.wipo.int/web-publications/spark-patent-trends-update-in-genai/en/executive-summary.html)
- 同更新の要旨は、エージェント・評価・安全を独立の話題として扱っていない — [WIPO SPARK executive summary](https://www.wipo.int/web-publications/spark-patent-trends-update-in-genai/en/executive-summary.html)

### Inferences
- 今回の全文検索の一致(882 件)は、2025 年の LLM の族(14,100)に比べて 1 桁以上小さい。判定役は LLM の出願の中では小さな区分だが、2023 年から 2025 年の伸び(優先日で約 6 倍)は LLM 全体の伸びと同じ向きである。
- 日本の伸び率 210% は SoftBank の大量の出願によるところが大きいと読める(WIPO は SoftBank の族がほぼ 2025 年の公開であると述べている)。

### Gaps
- 法律事務所・分析会社による「生成 AI の評価」「LLM の判定役」に絞った集計は見つからなかった(探索は検索 1 回にとどまる)。
- WIPO の更新の本文(章ごとの数)は読めておらず、要旨の数だけを記した。2024 年単年の値は要旨に明記がない。
