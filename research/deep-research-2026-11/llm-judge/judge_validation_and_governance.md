# LLM judge の妥当性確認・較正・統治と、規格・規制における AI ベース検証の扱い(2026-11-29 時点)

調査日: 2026-11-29。各所見の末尾に出典の発行日または確認日を付す。
凡例: 【一次】= 規格・規制・論文・ベンダー公式の本文または公式要旨を直接確認。【二次】= 解説記事・ブログ経由で、原文は未確認(有償規格など)。

---

## 1. 妥当性確認の方法(judge と人間の一致、「誰が検証者を検証するか」、criteria drift、メタ評価)

### Takeaway
judge を信頼する根拠は「人間がラベルを付けた標本に対する一致の測定」に尽きる、というのが研究・ベンダー・実務家の共通見解である。ただし、単純一致率や相関では足りず、偶然一致を除いた κ と、見逃し(TPR)・誤警報(TNR)を分けて測ること、そして基準そのものが採点の途中で動く(criteria drift)ことを前提に運用することが求められている。

### Cited Findings
- 【一次】Shankar ら "Who Validates the Validators?"(arXiv:2404.12272、2024-04-18 投稿、UIST 2024)は、LLM が生成した評価器(プロンプトまたはコード)を人間の採点基準へ揃える混合主導インタフェース EvalGen を提示した。質的調査で **criteria drift** を報告している。原文の要点は「採点するには基準が要るが、採点することで基準が定まる」("users need criteria to grade outputs, but grading outputs helps users define criteria")。一部の基準は、見た出力に依存して決まり、事前に独立して定義できない — [arXiv:2404.12272](https://arxiv.org/abs/2404.12272)
- 【一次】Calderon ら "The Alternative Annotator Test for LLM-as-a-Judge"(arXiv:2501.10970、ACL 2025)は、「LLM が人間の注釈者を置き換えてよいかを決める標準的で厳密な手続きが存在しない」と指摘し、少数の注釈済み標本だけで置き換えを統計的に正当化する検定(alt-test)を提案した。10 データセット・6 LLM・4 プロンプト手法で検証し、「LLM は人間を置き換えられる場合がある」「プロンプト手法によって judge の品質が変わる」と報告した — [arXiv:2501.10970](https://arxiv.org/abs/2501.10970)、[ACL Anthology](https://aclanthology.org/2025.acl-long.782)
- 【一次】Eugene Yan "Evaluating the Effectiveness of LLM-Evaluators"(実務家の文献レビュー)は、二値なら分類指標(recall・precision)か Cohen's κ、Likert なら Spearman・Kendall を使うと整理したうえで、「相関指標には懐疑的。偶然一致を考慮せず楽観的になりうる」「本番での性能(悪い応答に対する recall、偽陽性率)へ翻訳しにくい」ため、可能な限り評価器に二値を返させると述べる。引用する研究では、一致率 80% の llama-3-8b の κ が 0.62 にとどまった例を挙げ、κ のほうが保守的で judge 間の差を区別できるとする — [eugeneyan.com](https://eugeneyan.com/writing/llm-evaluators)
- 【一次】Hamel Husain "Using LLM-as-a-Judge For Evaluation: A Complete Guide" は、主たるドメイン専門家 1 名が二値(pass/fail)で判定し、理由(critique)を書き、それを judge のプロンプトへ移す手順を示す。1〜5 の尺度は「行動に移せない」として退ける — [hamel.dev](https://hamel.dev/blog/posts/llm-judge/index.html)
- 【一次】Hamel Husain の evals FAQ は、失敗モードごとに 100〜200 件のラベル付き例を用意し、取り置いたテスト集合で **TPR と TNR の両方**を高くすることを求める。一致しないときに初めて別のモデルを検討する — [hamel.dev/blog/posts/evals-faq](https://hamel.dev/blog/posts/evals-faq)
- 【二次】同氏の手順の解説は、「誤りが 5% しかない場合、常に Pass と答える judge でも一致率 95% になり、失敗を 1 件も捕まえない」ため、一致率ではなく TPR(人間が Fail とした件を Fail とする割合)と TNR を別々に測ること、ラベル付きデータを train/dev/test に分けることを強調する。criteria drift を前提にルーブリックを更新し、影響する例を付け直すことも挙げる — [daily.dev 要約](https://daily.dev/posts/how-to-create-a-good-llm-judge-gvnljbfv9)、[systemdesign.one](https://newsletter.systemdesign.one/p/how-to-build-llm-judge)
- 【一次】NIST AI 800-2(初期公開草案、2026-01)は LLM-as-a-judge を採点手法の 1 つに挙げ、「評価の結果は LLM judge だけで決まるので、judge の設計と品質が評価結果の意味に大きく影響しうる」と書く。[Emerging Practice] として、人間の採点との比較、複数 judge の利用と評定者間一致の算出、judge プロンプトの設計と試験を挙げる。トランスクリプトの審査に judge を使う場合も「judge の判定が人間の判定と一致するかを確かめることを検討すべき」とする — [NIST AI 800-2 ipd](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf?download=1)
- 【一次】"Reliability of LLM Judges for Evaluating Entity Alignment"(arXiv:2610.09554v2、2026-10)は、2 名の盲検の人間注釈の合意を正解として 3 つの judge を比べ、全体の相関は高いが、ラベル別に見ると「一致(Match)の対では人間と LLM の相関が低く、不一致の対では高い」という非対称を報告した。集計値だけでは judge の弱点が隠れる例である — [arXiv:2610.09554](https://arxiv.org/html/2610.09554v2)
- 【二次】"The Geometry of LLM-as-Judge" の紹介は、「LLM 同士の合意は人間との整合を意味しない。共有された訓練・構造から合意が生じうる」「judge は客観的で検証可能な課題のほうが、文化・価値に関わる主観的な課題より成績がよい」と要約する(原論文は未確認) — [LinkedIn 投稿](https://www.linkedin.com/posts/shashank-singh-844b60247_ai-llm-generativeai-activity-7479126533824167936-EhX4)
- 【二次】製造業の属性検査(合否の目視検査)には、人間の検査員を対象とする同型の妥当性確認が既にある。AIAG MSA(第4版、2010)の属性一致分析は、基準の答えが既知の部品を検査員に繰り返し判定させ、有効性 ≥90%(80〜90% は条件付き)、見逃し率 ≤2%(5% 超は不可)、誤警報率 ≤5%(10% 超は不可)、κ ≥0.75 を良好(0.90 以上が望ましい、0.40 未満は不良)とする。判定は検査員ごとに行い、系全体の評価は最も弱い検査員に従う — [Net-Inspect](https://www.net-inspect.com/blog/msa-studies-explained)、[Czasopismo CQPI 論文 表1](https://reference-global.com/download/article/10.2478/cqpi-2020-0017.pdf)、[sixsigmastudyguide](https://sixsigmastudyguide.com/attribute-agreement-analysis)

### Inferences
- 「judge の妥当性確認」は、AIAG MSA の属性一致分析とほぼ同じ形をしている(基準の答えつきの標本、判定者ごとの見逃し率と誤警報率、κ)。judge を「検査員の 1 人」として扱い、同じ指標と閾値の考え方で受け入れを決める設計は、既存の品質管理の語彙で説明できる。
- criteria drift があるので、「基準を先に凍結し、judge をそれに合わせて検証する」だけでは足りない。基準の版・ラベル集合の版・judge の版の 3 つを結び付けて管理し、基準が変わったら再ラベルと再検証を行う手順が要る。
- 集計の一致率が高くても、頻度の低い失敗クラスでは judge が効いていない可能性がある。verdict を担わせる条件は、クラス別(少なくとも Pass 側と Fail 側)の誤り率で書く必要がある。

### Gaps
- alt-test の検定の具体的な閾値(ε の既定値、必要な注釈者数・標本数)は、要旨しか確認していない。本文の数値は未確認。
- JudgeBench などのメタ評価ベンチマークの最新の成績(2026 年のモデル)は、今回の検索では一次情報を得ていない。
- AIAG MSA 第4版の原文(有償)は未確認。閾値は複数の二次資料と、MSA を引用する査読論文の表で一致を確認したにとどまる。
- 人間同士の一致(judge に求める上限の目安)を領域別に示す体系的な値は得ていない。

---

## 2. 統計的な保証(標本監査、PPI、conformal、偏り補正、選択的判定と人間へのエスカレーション、確信度の較正)

### Takeaway
2023〜2026 年に、「偏った judge でも、少数の人間ラベルを併用すれば、集計値に有効な信頼区間を与えられる」「確信度の低い件を人間へ回せば、残りの件で人間との一致率を証明つきで保証できる」という 2 系統の手法が確立した。どちらも**交換可能性(較正集合と本番が同じ分布)**を前提とし、保証の対象は「集計値」または「受理した件の一致率」であって、個々の verdict の正しさではない。

### Cited Findings
- 【一次】Jung・Brahman・Choi "Trust or Escalate: LLM Judges with Provable Guarantees for Human Agreement"(arXiv:2407.18370、ICLR 2025)は、judge の確信度を評価して「信頼するか・上位へ回すか」を選ぶ選択的評価の枠組みにより、**利用者が指定した水準の人間との一致を証明つきで保証**できると示した。確信度推定の新手法 Simulated Annotators で較正を改善し、安価なモデルから始めて必要なときだけ強いモデルへ上げる Cascaded Selective Evaluation を提案。Chatbot Arena の部分集合で、GPT-4 単独ではほぼ 80% の一致に届かないところ、Mistral-7B などを使いつつ 80% 超の一致を約 80% のカバレッジで保証した — [arXiv:2407.18370](https://arxiv.org/abs/2407.18370)
- 【一次】Angelopoulos ら "Prediction-Powered Inference"(Science 2023)は、少数の正解ラベルと大量の機械予測を組み合わせ、予測器の偏りを「rectifier」で補正して有効な信頼区間を得る枠組み。分布シフト(ラベルシフト)への拡張も含む — [論文 PDF](https://www.stat.ubc.ca/~john/papers/AngelopoulosScience2023.pdf)
- 【一次】PRECISE(Divekar ら、arXiv:2601.18777、AI Magazine 2026)は PPI を順位評価指標へ拡張し、「少数の人間ラベル集合と大量の LLM 判定集合」から偏りを補正した推定を作る。PPI++ は補正の強さを予測器の品質に合わせる係数を導入する、と整理する。LLM の関連度スコアは人間ラベルで isotonic regression により較正した — [Wiley AI Magazine](https://onlinelibrary.wiley.com/doi/full/10.1002/aaai.70066)、[alphaXiv 要約](https://www.alphaxiv.org/abs/2601.18777)
- 【一次】同著者らの拡張要旨(arXiv:2606.05308、2026-06)は「PPI は LLM judge の誤りの形に関わらず証明つきで不偏」「大半の先行研究は judge を良くしようとするが、われわれは judge が偏っていることを受け入れ、統計的に補正する」と位置付ける — [arXiv:2606.05308](https://arxiv.org/html/2606.05308v1)
- 【一次】Lee ら "How to Correctly Report LLM-as-a-Judge Evaluations"(arXiv:2511.21140、2025-11-26 投稿、2026-05-31 v4、PMLR v306)は、judge の感度・特異度が不完全だと素朴な推定(judge が Pass とした割合)が偏ることを示し、人間ラベルの較正集合で感度・特異度を推定して補正する plug-in 推定量と、テスト集合と較正集合の両方の不確かさを含む信頼区間を与える。素朴な推定の区間は被覆率がほぼ 0 になる場合があるのに対し、補正後は真値に合う。較正標本を応答の種類へ適応的に配分して区間を縮める方法、judge が十分に正確なら人間だけの評価より分散が小さくなる条件も示す — [arXiv:2511.21140](https://arxiv.org/abs/2511.21140)、[PMLR 掲載 PDF](https://raw.githubusercontent.com/mlresearch/v306/main/assets/lee26bl/lee26bl.pdf)
- 【一次】"Prediction-Powered Inference Across Many Tasks for AI Evaluation"(ICML 2026)は、課題ごとのラベルがわずかしかない状況で、課題をまたいで強さを借りつつ課題ごとの有効性を保つ多課題 PPI を提案。2024 年米大統領選に関する言語モデルの監査を事例に、ラベルが乏しいとき信頼区間の幅を大きく縮められると報告 — [ICML 2026](https://icml.cc/virtual/2026/80049)
- 【一次】Sheng ら "Analyzing Uncertainty of LLM-as-a-Judge: Interval Evaluations with Conformal Prediction"(arXiv:2509.18658、EMNLP 2025 / NeurIPS 2025 掲載情報あり)は、評点型の judge に conformal prediction で予測区間を与える初の枠組み。被覆保証は 1−α ≤ P(y ∈ C) ≤ 1−α+1/(n+1)。区間の幅を不確かさとし、区間の中点を偏りの小さい代替スコアとして提案。較正集合が大きいほど被覆が安定する — [ACL Anthology PDF](https://aclanthology.org/2025.emnlp-main.569.pdf)、[NeurIPS 2025 ページ](https://neurips.cc/virtual/2025/122504)
- 【二次】同論文の解説は、保証が「データの交換可能性の仮定の下で」成り立つこと、幅の広い区間を人間の審査へ回す使い方ができることを挙げる — [alphaXiv](https://www.alphaxiv.org/abs/2509.18658)
- 【一次】"Robust Conformal Consensus"(arXiv:2609.06367、2026-09)は複数 judge の conformal 区間を集約する。データを judge ごとの較正 40%・メタ較正 10%・テスト 50% に分ける — [arXiv:2609.06367](https://arxiv.org/html/2609.06367v1)
- 【一次】監査基準は「標本から母集団の逸脱率を推定し、許容逸脱率と比べる」構造を既に持つ。ISA 530 は、**許容逸脱率**を「監査人が設定する、内部統制手続からの逸脱の率で、母集団の実際の逸脱率がそれを超えないことについて適切な水準の保証を得ようとするもの」と定義し、標本の大きさは「サンプリングリスクを許容できる低い水準へ下げるのに十分」であることを求める(7 項)。統制への依拠が大きいほど、許容逸脱率が低いほど、予想逸脱率が高いほど、標本は大きくなる(付録 2) — [ISA 530 本文 PDF](https://static1.squarespace.com/static/57019a6db6aa607cbb909ab2/t/58dc0fdb20099ebcba61ae80/1490816988050/isa-530.pdf)、[IAASB ハンドブック 2023-2024 版](https://www.ibr-ire.be/docs/default-source/nl/documents/regelgeving-en-publicaties/rechtsleer/normen-en-aanbevelingen/isa-s/isa-en-update-2026/a029_2023-2024-iaasb-hb_isa-530.pdf?sfvrsn=b8847bdf_1)
- 【一次】ISA 530 は、予想逸脱率が受け入れられないほど高ければ「通常、統制のテストを行わないと決める」とし、標本の逸脱率が予想外に高ければリスク評価を引き上げる(A21)としている — [IAASB ハンドブック版 ISA 530](https://www.ibr-ire.be/docs/default-source/nl/documents/regelgeving-en-publicaties/rechtsleer/normen-en-aanbevelingen/isa-s/isa-en-update-2026/a029_2023-2024-iaasb-hb_isa-530.pdf?sfvrsn=b8847bdf_1)
- 【二次】抜取検査(ISO 2859-1 / ANSI/ASQ Z1.4、日本では JIS Z 9015)は、検査が確率的であることを前提に、生産者危険 α(良いロットを不合格にする確率。AQL のロットで約 5%)と消費者危険 β(悪いロットを合格にする確率)を OC 曲線で明示し、成績に応じて検査の厳しさを切り替える規則(なみ・きつい・ゆるい)を持つ — [aqiservice 解説](https://aqiservice.com/iso-2859-1-aql-sampling-inspection-guide)、[sixsigmastudyguide](https://sixsigmastudyguide.com/acceptance-sampling)

### Inferences
- 「judge の verdict を標本で監査する」設計は、ISA 530 の統制テストと同じ形に書ける。許容誤り率(見逃しと誤警報を別々に)を先に決め、標本の大きさをそこから導き、超えたら judge への依拠をやめて人間の全数へ戻す、という規則である。
- PPI 系の保証は**集計値**(合格率など)に対するもので、個々の成果物の合否には効かない。ゲートの合否を 1 件ずつ judge に担わせる用途には、選択的判定(確信度が低い件を人間へ回す)か、judge の見逃し率の上限を標本で押さえる方法のほうが合う。
- すべての保証は「較正に使った標本と、本番で判定する対象が同じ分布から来る」ことに依存する。成果物の種類・リスク区分・生成したモデルが変われば、保証は自動的には引き継がれない。再較正の引き金(judge の版、対象の種類、基準の版)を条件として書く必要がある。
- ISO 2859 の切替規則(成績が悪化したら検査を厳しくする)は、judge の監査率を動的に上げ下げする設計の先例になる。

### Gaps
- conformal risk control(リスクの期待値を直接制御する変種)を judge に適用した一次研究は、今回の検索では特定できなかった。確認できたのは conformal prediction(区間)と選択的評価(Trust or Escalate)である。
- 選択的判定の保証が、プロンプトインジェクションなど敵対的な入力の下でも成り立つかを扱った研究は確認していない(交換可能性が破れるので、成り立たないと考えるのが自然だが、出典はない)。
- ISO 2859-1 は 2026 年版の存在を示すプレビュー([iTeh](https://cdn.standards.iteh.ai/samples/iso/iso-2859-1-2026/82891cb8edcf41d28d2b3ad02502ce20/iso-2859-1-2026.pdf))を見たが、本文(有償)は未確認。JIS Z 9015 の現行版との対応も未確認。
- judge の確信度(言語化した確信度・logprob)の較正誤差(ECE)を 2026 年のモデルで測った体系的な値は得ていない。

---

## 3. 運用の実務(モデル版の変更による judge drift、回帰スイート、golden set、誤り率の監視、ベンダーと実務家の手引き)

### Takeaway
ベンダー各社の公式の手引きは「決定的な検査を使える所では使い、judge は必要な所だけ、かつ人間のラベルで較正してから」で一致している。2026 年の実務の焦点は judge 自身の drift で、judge を版つきの依存物として固定し、人間ラベルつきの固定アンカー集合を judge の版が変わるたびに流し直すことが定石になっている。

### Cited Findings
- 【一次】Anthropic "Demystifying evals for AI agents"(2026-01-09)は、モデルベースの採点器の弱点を「非決定的・コードより高価・正確さのために人間の採点者との較正が要る」と挙げ、「可能な所では決定的な採点器、必要な所では LLM の採点器、追加の検証に人間の採点器」を勧める。LLM judge は「人間の専門家と密に較正すべき」、次元ごとに独立した judge で採点する、幻覚を減らすため「LLM に逃げ道を与える」(情報が足りなければ "Unknown" と返させる)、曖昧なルーブリックは一貫しない判定を生む、とする。また「多くの試行のトランスクリプトと採点を読まない限り、採点器がうまく働いているかは分からない」と述べ、eval スイートを所有者つきの「生きた成果物」として保守することを求める — [anthropic.com/engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 【一次】OpenAI "Evaluation best practices" は、強い judge から始め、「コストや遅延を最適化する前に、人間のラベルとの一致を検証する」「LLM judge が人間の注釈と一貫して一致する段階に達してから拡大する」とする。アンチパターンに「自動指標を人間の評価で較正しないこと」を挙げ、原則に "Maintain agreement: Use human feedback to calibrate automated scoring" を置く(2026-11 確認) — [OpenAI API docs](https://platform.openai.com/docs/guides/evaluation-best-practices)
- 【一次】Databricks / MLflow は judge の整合を製品機能にしている。手順は「judge で初期評価 → ドメイン専門家が判定を審査・訂正 → `align()` で人間の評価に整合した新しい judge を作る」。最低 10 件のトレースを推奨、MLflow 3.14.0 以上。既定の最適化器は MemAlign で、取り置いたトレースで整合前後の人間との一致を比べる例を示す — [Databricks docs](https://docs.databricks.com/aws/en/mlflow3/genai/eval-monitor/align-judges)、[MLflow docs](https://mlflow.org/docs/latest/genai/eval-monitor/scorers/llm-judge/alignment)
- 【一次】Databricks のブログは、judge と専門家がずれる理由を「judge は一般的なベストプラクティスで評価するが、専門家は事業目的・社内方針・障害の教訓で形作られた領域固有の基準で評価する」と説明する — [Databricks Blog (MemAlign)](https://www.databricks.com/blog/memalign-building-better-llm-judges-human-feedback-scalable-memory)
- 【一次】Microsoft Foundry は、モデルベースの採点器(`label_model`、`score_model`)と決定的な採点器(`string_check`、`text_similarity`)を並置し、LLM judge なしの決定的な検査を選べるようにしている — [Microsoft Learn](https://learn.microsoft.com/azure/ai-foundry/concepts/evaluation-evaluators/azure-openai-graders?view=foundry-classic)
- 【一次】NIST AI 800-2 草案に対する CDT の意見(2026-03)は、「LLM ベースの judge は実装の細部に非常に敏感」「得点水準ごとの例を与えるといった一般的な足場は、信頼性を必ずしも改善しない」と自らの研究に基づいて述べ、CAISI に judge の限界と緩和策の詳しい手引きを求めた — [CDT コメント](https://cdt.org/wp-content/uploads/2026/03/NIST-800-2-Automated-Benchmark-Evaluation-Comments-2.pdf)
- 【一次】"Same Papers, Different Verdicts: Tracing Version Drift in LLM Peer Review"(arXiv:2611.20608、2026-11)は、モデルの版による判定の変動を実測した。「評点 3 未満を旗付けする」規則は、Opus 4.6 では 22 本中 4 本、Opus 5.5 では 24 本中 21 本を旗付けした。結論として「LLM のスコアを使う場はモデルの版を固定して報告する必要がある」「閾値は版ごとに現在の人間の判断に対して妥当性を確認し直す」「人間ラベルつきの固定アンカー集合を新しい版ごとに採点し直せば、変化を judge に帰属できる」とする — [arXiv:2611.20608](https://arxiv.org/html/2611.20608v1)
- 【二次】実務記事(2026-04)は、judge の drift への対処を「judge をスナップショット ID で固定する・構成を被評価側と並べて版管理する・judge 対 judge の較正を定期に行う・不一致を平均で消さずに仕分ける・judge の不連続をまたいで経時の線を引かない」とまとめる。再固定の手順は、旧 judge と新 judge を同じデータ(本番トレース・eval 集合・取り置きのメタ評価集合)へ並行して流し、カテゴリ別の一致を測ること。提供者が版を上げずに挙動を更新する場合があるとも述べる — [tianpan.co](https://tianpan.co/blog/2026/04/23/llm-judge-drift-evaluator-upgrade-phantom-regression)
- 【二次】別の実務記事は、固定の人間ラベルつきアンカー集合を定期に再採点し、judge と人間の差の変化を監視して警報を {なし・システム・judge} に帰属させる方法を紹介する(Xu ら arXiv:2606.15474 を引用。60 回中 60 回を judge の drift と正しく帰属したとするが、原論文は未確認) — [behavioralstatedecay.com](https://behavioralstatedecay.com/blog/llm-judge-drift)
- 【二次】Arize の手引きは、「決定的な検査・LLM judge・人間の較正・トレースの文脈」を組み合わせ、judge のモデルを変えるときは固定のカナリア集合を流し直し、候補の judge を同じラベル付き検証集合で人間との一致・失敗の種類別の不一致・遅延・1 件あたりの費用で比べる、とする — [arize.com](https://arize.com/blog/how-to-build-llm-as-a-judge-evaluators-that-hold-up-in-production)
- 【二次】モデルの drift に関する実務記事は、「版を固定した」だけでは足りない例として、提供者側の基盤の不具合による品質変化を挙げる(固定で防げるのは別名の差し替えだけ) — [testmuai.com](https://www.testmuai.com/blog/model-drift-llm-agents)

### Inferences
- judge は「較正証明つきの測定器」として扱うのが実務の収束点である。測定器としての管理項目は、(a) モデルのスナップショット ID・プロンプトのハッシュ・温度などの構成の記録、(b) 人間ラベルつきアンカー集合、(c) 版が変わるたびの再検証、(d) 定期の再検証(版が変わらなくても挙動が変わりうるため)、(e) 不合格のときの扱い(依拠の停止)。これは ISO 9001 の監視・測定資源の校正の考え方と同型である(ISO 9001 の該当条項の本文は今回未確認)。
- アンカー集合は judge のプロンプト調整に使った例と分ける必要がある(train/dev/test の分離)。分けないと、検証の一致率が過大になる。
- 「決定的に検査できる条件は決定的な検査へ、judge は自由文の意味など決定的に閉じない所だけ」という振り分けは、Anthropic・OpenAI・Microsoft の手引きに共通する。

### Gaps
- Google(Vertex AI の judge model の評価・較正の手引き)の公式文書は、今回の検索では取得できなかった。
- judge の運用費用(1 件あたり・人間ラベルの維持費)を比べた信頼できる公開値は得ていない。
- 提供者が版を上げずに挙動を変える頻度の一次データは得ていない(実務記事の主張にとどまる)。
- 定期の再検証の適切な周期(週・月・四半期)について、根拠つきの推奨は見つからなかった。

---

## 4. セキュリティと独立性(判定対象による judge の操作、同一モデルの相関、緩和策)

### Takeaway
judge は判定対象の文面そのものから操作されうる(プロンプトインジェクション)。また、生成側と同じ・似たモデルを judge にすると、自己選好と誤りの相関によって見逃しが系統的に増える。モデルが強くなるほど誤りが似てくるという報告があり、「別系統のモデルを使えば独立」という前提は弱まっている。

### Cited Findings
- 【一次】"Adversarial Attacks on LLM-as-a-Judge Systems: Insights from Prompt Injections"(arXiv:2504.18333、2025-04)は、judge へのインジェクション攻撃を体系的に測った。構成の異なるモデルを混ぜた合議は同一構成の合議より有意に頑健で、7 モデルの合議で攻撃の成功率は 10.2〜19.3% まで下がった(最も巧妙な攻撃でも 19.3%)。コードレビューの課題は、人間の選好の課題より攻撃の成功率が 15〜17 ポイント低かった — [arXiv:2504.18333](https://arxiv.org/html/2504.18333v1)
- 【二次】同論文に基づく脆弱性データベースの記載では、最も脆弱なモデルで平均成功率 65.9%、「System-Prompt」型の攻撃で最大 73.8% とされる。影響は「スコアの水増し、比較順位の改変」 — [promptfoo LM Security DB](https://www.promptfoo.dev/lm-security-db/vuln/judge-llm-prompt-injection-af4c4b6a)
- 【二次】JudgeDeceiver(Shi ら、2024、CCS 2024)は、judge の判定過程を狙った最適化ベースのインジェクションで、敵対的な文字列を自動生成して評価を狙い通りに操作する — [@llm_sec による紹介](https://x.com/llm_sec/status/1775486316332937701)、[概説](https://www.emergentmind.com/topics/llm-as-judge-mechanism)
- 【二次】同概説は、Raina ら(2024)の結果として、絶対評価のゼロショット構成の judge が特に脆弱で、学習した敵対的な句がモデルをまたいで転移すると要約する(原論文は未確認) — [emergentmind](https://www.emergentmind.com/topics/llm-as-judge-mechanism)
- 【一次】Panickssery ら "LLM Evaluators Recognize and Favor Their Own Generations"(NeurIPS 2024)は、最先端の LLM が自己選好(自分の出力を人間の注釈より高く採点する)と自己認識の能力を持つことを示し、微調整で自己認識を変えると自己選好が線形に変わるという因果の証拠を示した — [Alignment Forum 掲載版](https://www.alignmentforum.org/posts/CeCKzsKABGKt9aabb/llm-evaluators-recognize-and-favor-their-own-generations)
- 【一次】Goel ら "Great Models Think Alike and this Undermines AI Oversight"(arXiv:2502.04313、ICML 2025)は、誤りの重なりに基づく類似度 CAPA を提案し、「judge のスコアは judge に似たモデルを優遇する」ことを自己選好の一般化(親和性バイアス)として示した。39 モデルを MMLU-Pro で評価し、正解率を統制しても偏りが残る。例として Qwen2.5-72B の judge は、より能力の低い Qwen2.5-7B を 71% 正解、より能力の高い Llama-3.1-70B を 67% 正解と評価した。さらに「**モデルの能力が上がるほど誤りが似てくる**」傾向を観測し、相関した失敗のリスクを指摘する — [arXiv:2502.04313](https://arxiv.org/html/2502.04313v2)、[ICML 2025 proceedings](https://dl.acm.org/doi/10.5555/3780338.3781101)
- 【一次】"Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge"(CALM)は、位置・自己強化・バンドワゴン(「多数は B が良いと考える」と添えると判定が覆る)など、judge の偏りを分類して定量化した — [プロジェクトページ](https://llm-judge-bias.github.io)
- 【一次】ACL 2026 Findings の論文は、敵対的ではない、意味の等しい指示文の言い換えに対しても judge の判定が変わる(プロンプトへの敏感さ)ことを対象に頑健性を評価している — [ACL Anthology](https://aclanthology.org/2026.findings-acl.1929.pdf)
- 【一次】EASA NPA 2025-07(B) の提案 DS.AI は、適用範囲から「**AI が生成した成果物の検証に関わる AI ベースの検証ツール。ただし、その検証ツールのすべての出力を人間の利用者が独立に検証する場合を除く**」を除外している(原文: "AI-based verification tools involved in the verification of AI-generated artefacts, unless all outputs of the AI-based verification tool are independently verified by a human user")。規制の提案が「AI が作り、AI が検める」構成を独立性の欠如として名指しで扱った例である — [EASA NPA 2025-07 (B)](https://www.easa.europa.eu/en/downloads/142701/en)

### Inferences
- 判定対象(成果物・PR の説明文・コードのコメント)は judge にとって信頼できない入力である。成果物の作り手(人間でも AI でも)が verdict に利害を持つ工程では、judge 単独の verdict は改ざんに対して閉じていない。緩和策(異構成の合議、入力の区切り、決定的な検査との併用、標本の人間監査)は成功率を下げるが、0 にはしない。
- 「生成と同じモデルを judge にしない」は必要条件だが十分条件ではない。別系統でも誤りが相関するという報告があるので、独立性は仮定せず、**人間ラベルに対する見逃し率を、生成モデルごとに**測る必要がある。
- EASA の提案は、「AI の検証ツールが AI の生成物を検める」場合に限って全数の人間検証を求めている。人間が作った成果物を AI が検める場合や、AI が作った成果物を決定的なツールが検める場合とは区別されている。この区別は、工程設計で使える線引きである。

### Gaps
- 2026 年の最新モデルに対するインジェクション攻撃の成功率の一次データは得ていない(確認できたのは 2024〜2025 年の研究)。
- コードレビューやゲート審査の judge に対する、実環境でのインジェクション事例(事故報告)は確認していない。
- 自己選好による水増しの大きさを「10〜25 ポイント」とするベンダー記事があるが、一次出典を確認できなかったので所見から除いた。

---

## 5. 規格と規制(AI を検証ツール・品質工程の検査者として使うことの扱い)

### Takeaway
2026-11 時点で、「LLM を検証者として使ってよい条件」を定めた発行済みの国際規格は確認できなかった。あるのは、(a) 既存のツール認定の枠組み(DO-330、ISO 26262-8、IEC 61508-3)を ML ツールへ当てはめる議論、(b) 航空分野の規制提案(EASA NPA 2025-07)が AI ベースの検証ツールに認定水準を割り当て、AI が AI の成果物を検める構成を原則除外したこと、(c) 監査・医薬・AI 評価の各分野で「人間の判断との照合」「用途ごとの信頼性の立証」「自動化バイアスへの注意」を求める文書である。

### Cited Findings

**ツール認定(機能安全・航空)**
- 【二次】ISO 26262-8 の 11 節は、ツールの影響 TI(ツールが誤りを入れる、または検出し損なう可能性があるか)と、ツールの誤りの検出 TD(周囲の工程でその誤りを捕まえられる確からしさ)から、ツール信頼水準 TCL1〜3 を決める。TI1、または TD1(高い確信度で検出できる)なら TCL1 で認定不要。TD2 → TCL2、TD3 → TCL3 で認定が要る。**同じツールでも使い方が変われば TCL が変わる** — [itemis](https://www.itemis.com/en/glossary/tool-qualification)、[Siemens Verification Horizons](https://blogs.sw.siemens.com/verificationhorizons/2022/04/13/clearing-the-fog-of-iso-26262-tool-qualification)、[Renesas](https://www.renesas.com/en/blogs/renesas-fusa-support-automotive-4-confidence-use-software-tools-aiml-development)
- 【二次】同 11.4.6 の認定方法は 4 つ: 1a 使用実績による確信の増加(11.4.7)、1b ツール開発工程の評価(11.4.8)、1c ソフトウェアツールの妥当性確認(11.4.9)、1d 安全規格に従った開発。ASIL C・D かつ TCL3 では 1c・1d が強く推奨される — [Synopsys ホワイトペーパー](https://www.synopsys.com/content/dam/synopsys/solutions/documents/automotive-tool-confidence-iso-26262-wp.pdf)、[useblocks](https://safety.useblocks.com/usage/approach_iso26262.html)、[Heicon](https://heicon-ulm.de/en/iso-26262-confidence-in-the-use-of-softwar-tools-a-feasible-strategy)
- 【二次】IEC 61508-3:2010 の 7.4.4 はオフライン支援ツールを T1〜T3 に分類させる(定義は IEC 61508-4)。T2(検証ツールなど、誤りを見逃しうるもの)と T3 には、挙動と使用上の制約を定めた仕様か文書、ツールへの依拠と故障の仕組みの評価、緩和策が要る。T3 には仕様への適合の証拠(類似環境での使用実績とツールの妥当性確認の適切な組み合わせ)が要り、同じ証拠を T2 の結果の正しさの判断にも使える — [GSAS 解説](https://gsasindia.com/compliance/iec-61508)、[SS-EN 61508-3 目次プレビュー](https://elstandard.se/documents/preview/917201)
- 【一次】Liu ら(DASC 2025、Collins Aerospace 系 Loonwerks 掲載)は、ML ベースのツールの DO-330 による認定を論じた。結論は「**低重要度(TQL-5 など)の ML ベースのツールは、既存の DO-330 の枠組みで認定できる**。TQL-5 の認定はツールの開発工程に要求を課さず、使用と運用に焦点を当てるからである。ML の特性(非決定性、汎化誤差)は認定のなかで注意深く考慮しなければならない」。また「ML モデルは未知の入力に対して 100% の正確さを保証できない。汎化誤差の確率は常に存在する。だからツールの誤りの検出と緩和が不可欠になる。しかし **DO-330 はツールの誤りの検出・緩和についての手引きを与えていない**」とし、DO-330 の拡張を提案する。事例は、アビオニクス表示ソフトの試験で人間の目視確認を置き換える ML ツール。基準 3 のツール(誤りを検出し損なう可能性があるもの)は常に TQL-5 — [liu2025dasc.pdf](http://loonwerks.com/publications/pdf/liu2025dasc.pdf)
- 【一次】EASA NPA 2025-07(B)(AI trustworthiness の詳細仕様 DS.AI の提案。意見募集は 2026-03-10 まで延長。未採択)の表 4 は、AI ベースのツールに保証水準と認定水準を割り当てる。開発ツール: H3 → AL3/TQL3、H4 → AL4/TQL4、H5 → AL6。**検証ツール: H3 → AL5/TQL5、H4 → AL5/TQL5**。適用除外の (d)(4) は上記 4 節のとおり — [EASA NPA 2025-07 (B)](https://www.easa.europa.eu/en/downloads/142701/en)、[EASA NPA ページ](https://www.easa.europa.eu/en/document-library/notices-of-proposed-amendment/npa-2025-07)
- 【一次】EASA の発表は、この提案がレベル 1(AI による支援)とレベル 2(人間と AI の協働)を対象に、教師あり・教師なしの機械学習を扱い、「枠組みは将来、強化学習・知識ベース・ハイブリッド・**生成 AI** へ拡張される」とする。RMT.0742 の第 2 の NPA を 2026 年に予定 — [EASA ニュース](https://www.easa.europa.eu/en/newsroom-and-events/news/easas-first-regulatory-proposal-artificial-intelligence-aviation-now-open)
- 【二次】解説記事(2026-11-08)は、NPA の説明文書が除外の理由を「開発時の人間の監督を保ち、AI ツールによる開発と検証の二重化を避けるため」とし、「生成 AI ツールと汎用モデルはまだ完全には扱われていない」と記すと紹介する。また、言語モデルのコーディングツールを DO-330 で認定した公開事例は、どの水準でも見つからなかったとする — [Kealu](https://www.kealu.com/blog/design-assurance-level-ai-generated-code)
- 【二次】EASA の運用ツール向けの考え方の解説は、判断の流れを「(1) ツールが承認範囲の工程を削減・自動化・排除するか → (2) **AI のすべての出力を、誤りを検出・緩和できるよう訓練された人間が独立に検証するか**(するなら正式な認定を回避できる) → (3) しないなら運用上の安全評価を行い、リスクがあれば TQL を割り当てる」と要約する — [aeroirene.substack](https://aeroirene.substack.com/p/ai-based-operational-tools-whats)
- 【二次】ISO/IEC TS 22440(AI — 機能安全と AI システム)は委員会原案の段階で、発行は 2027 年前半〜半ばの見込み。安全関連制御系のなかの AI、それを支援する AI に加えて、**安全関連の開発で使う AI ベースのソフトウェアツール**を扱う。ISO/PAS 8800(自動車、2024 年末)とは異なり産業を問わない — [SRES](https://sres.ai/responsible-ai/iso-iec-ts-22440-the-emerging-direction-for-functional-safety-and-ai-systems)、[automate.org](https://www.automate.org/robotics/news/the-emerging-direction-of-iso-iec-ts-22440)
- 【二次】ESREL 2026 の論文は、ISO 26262 の開発工程へ AI を組み込む際の課題として「AI ツールが概して良い結果を出すと、人間の検証・妥当性確認が時間とともに疎かになりうる」「**AI ツールの明確な認定手続きが存在しない**」を挙げる — [ESREL 2026 論文](https://cmsweb.com.sg/rps2prod/esrel2026/epro/pdf/esrel26-p26368.pdf)
- 【二次】Validas の解説は、高リスク AI の開発・試験に使う訓練・検証ツールにも ISO 26262 のツール信頼の考え方(TI・TD・TCL)を当てはめる方向を示す — [Validas](https://www.validas.de/resources/blog/tool-qualification-for-high-risk-ai-applications)

**AI マネジメント・品質・評価の規格**
- 【二次】ISO/IEC 42001 附属書 A.6.2.4 は AI システムの検証と妥当性確認の統制で、関連規格は ISO/IEC 5338:2023(AI システムのライフサイクルプロセス、2023-12-20 発行)と ISO/IEC TS 42119-2:2025(2025-11-03 発行)。42001 は AI マネジメントシステムの要求で、「どう試験するかは述べない」 — [GAICC の状況一覧](https://gaicc.org/blog/iso-42000-standards-family)、[examcaliber](https://examcaliber.com/en/blog/ai-testing/iso-iec-42119-ai-testing-standards)
- 【二次】ISO/IEC TS 42119-2:2025 の範囲は「ISO/IEC/IEEE 29119 シリーズを AI システムの試験へ適用するための要求と手引き」。対象は **AI を試験すること**で、AI を試験者として使うことではない — [examcaliber](https://examcaliber.com/en/blog/ai-testing/iso-iec-42119-ai-testing-standards)、[SGS](https://www.sgs.com/en-gb/news/2026/01/announcing-the-iso-iec-42119-series-a-new-era-for-ai-testing-and-assurance)
- 【一次】ISO/IEC TS 42119-3(AI システムの検証・妥当性確認の分析。形式手法・シミュレーション・評価)は発行手続き中(段階 60.00、発行予定 2026-11) — [iso.org](https://www.iso.org/standard/85072.html?browse=ics)
- 【一次】ISO/IEC TS 25058:2024 は「AI システム品質モデルを用いた AI システムの評価の手引き」で、改訂が始まっている(段階 90.92、後継 ISO/IEC AWI 25058) — [iso.org](https://www.iso.org/standard/82570.html?browse=tc)
- 【一次】NIST AI 800-2 "Practices for Automated Benchmark Evaluations of Language Models" は 2026-01-30 に初期公開草案として公表、意見募集は 2026-03-31 まで。ページの最終更新は 2026-02-10 で、最終版は確認できない。judge に関する記載は 1 節のとおり(人間の採点との比較、複数 judge、評定者間一致) — [NIST ニュース](https://www.nist.gov/news-events/news/2026/01/towards-best-practices-automated-benchmark-evaluations)、[草案 PDF](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.800-2.ipd.pdf?download=1)
- 【二次】2026-07 時点でも NIST は 800-2 を初期公開草案として掲載していたとする解説がある。同解説は、LLM judge を使ったなら「judge のモデル・プロンプト・位置の無作為化の手順・**妥当性確認の証拠**を開示すべき」とまとめる — [TAIRC](https://www.tairc.com/insights/when-benchmark-scores-hide-the-conditions)

**EU AI Act**
- 【一次】第 14 条は高リスク AI システムに人間による監督を求める。監督者が (b) 出力へ自動的に依拠・過度に依拠する傾向(**自動化バイアス**)を意識し続けること、(c) 出力を正しく解釈すること、(d) 個々の状況でシステムを使わない、または出力を無視・覆す・取り消すと決められること、(e) 停止ボタンなどで介入できること、を可能にする設計を求める — [AI Act Service Desk(欧州委員会)](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14)、[artificialintelligenceact.eu](https://artificialintelligenceact.eu/article/14)
- 【二次】高リスクの義務の適用は Digital Omnibus で延期された。欧州委員会が 2025-11-19 に提案、2026-04-28 の三者協議は不調。2026-06 の ECNL の分析は、最終合意が附属書 III のシステムを 2027-12-02 まで、附属書 I を 2028-08-02 まで延期すると記す(官報での確認は未実施) — [DLA Piper](https://knowledge.dlapiper.com/dlapiperknowledge/globalemploymentlatestdevelopments/2026/The-Digital-AI-Omnibus-Proposed-deferral-of-high-risk-AI-obligations-under-the-AI-Act)、[ECNL 2026-06](https://ecnl.org/sites/default/files/2026-06/AI-Omnibus-analysis%20June%202026.pdf)

**監査基準**
- 【一次】PCAOB AS 2201 の B28 は「完全に自動化されたアプリケーション統制は、一般に、人間の失敗による破綻を受けない。この特徴により、監査人はベンチマーキングの戦略を使える」とする。B29: プログラム変更・アクセス・運用の全般統制が有効で、検証し続けており、基準を確立した時点から統制が**変わっていないことを監査人が検証**すれば、前年の具体的な試験を繰り返さずに有効と結論してよい。B32: 変更の可能性が遠い場合(購入ソフトでソースを変更できないなど)に特に有効 — [PCAOB AS 2201](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201)、[旧 AS5 付録 B](https://pcaobus.org/oversight/standards/archived-standards/pre-reorganized-auditing-standards-interpretations/details/Auditing_Standard_5_Appendix_B)
- 【一次】PCAOB は AS 1105 と AS 2301 を改正し、電子情報の技術支援分析を用いる監査手続の責任を明確にした(2024-06 採択、SEC 承認 2024-08、2025-12-15 以後に始まる事業年度の監査から適用)。PCAOB は、この改正が技術支援分析一般を対象とし、AI 固有ではないと明示した — [PCAOB 実施資料](https://pcaobus.org/oversight/standards/implementation-resources-PCAOB-standards-rules/amendments-related-to-aspects-of-designing-and-performing-audit-procedures-that-involve-technology-assisted-analysis-of-information-in-electronic-form)、[SEC 発表](https://www.sec.gov/newsroom/press-releases/2024-100)
- 【一次】PCAOB スタッフの Spotlight(2024-07)は、監査での生成 AI の利用状況の聞き取りの結果を報告し、指針や基準改正が必要かを評価する研究プロジェクトが進行中とする — [PCAOB Spotlight](https://pcaobus.org/documents/generative-ai-spotlight.pdf)
- 【二次】CalCPA の記事は、PCAOB の検査報告に AI 関連の不備(仕訳テストで AI 支援の異常検知を使ったが、**アルゴリズムの較正方法・使用データ・偽陽性の評価方法を文書化していなかった**)が現れており、AS 1105 の下では「AI の出力が結果的に正しかったかに関わらず」不備になると述べる。生成 AI の利用は事務・調査に集中し、実証手続での本格利用は初期段階。正式なセーフハーバーは無い — [CalCPA](https://www.calcpa.org/whats-happening/articles/ai-standard-setting-regulation-in-audit-part-1)
- 【二次】IAASB は 2026-08-05 に ISA 330・500・520 の改訂案を公表(意見募集は 2026-12-15 まで)。"automated tools and techniques" を "technological tools" に置き換え、例に RPA と AI 技術を挙げる。監査人が警戒すべき偏りに**自動化バイアス**を挙げ、「技術は資源・道具であって、それ自体が手続ではない」「技術は専門的判断を助けるもので、置き換えるものではない」とする — [ChatFin 解説](https://chatfin.ai/blog/iaasb-isa-500-audit-evidence-exposure-draft-comments-december-15)、[IAASB 公式 LinkedIn](https://www.linkedin.com/posts/iaasb_audit-technologyinaudit-auditingstandards-activity-7511058548181848065-X_I9)、[IAASB Technology ページ](https://www.iaasb.org/focus-areas/technology)
- 【一次】IAASB の技術に関する論点集(2026-04)は、「IAASB の基準は専門家が人間であること、少なくとも人間の関与を伴うことを前提にしている。AI や RPA は人間の関与を減らし、場合によっては無くすよう設計されている。理事会はこの前提を引き続き検討すべき」という指摘を載せる — [IAASB Technology Position 論点集](https://ifacweb.blob.core.windows.net/publicfiles/2026-04/IAASB-Technology-Catalog-of-Issues-Proposed-Actions.pdf)

**医薬(参考)**
- 【二次】FDA の草案ガイダンス「医薬品・生物製剤の規制上の意思決定を支える AI の利用に関する考慮事項」(2025-01-06、Docket FDA-2024-D-4689、意見募集 2025-04-07 まで)は、**用途(context of use)ごと**に AI モデルの出力の信頼性(credibility)を立証する 7 段階のリスクベースの枠組みを示す。信頼性は「モデル一般の性質ではなく、1 つの用途についての、証拠に支えられた信頼」。不足するときの対応は、他の証拠を足してモデルの影響を下げる・信頼性の活動を強める・リスク統制を足す・手法を変える・用途を却下または見直す。2026-11 時点でも草案のまま — [bgasoft(2026-11-05 確認)](https://bgasoft.com/blog/fda-ema-ai-credibility-framework)、[DLA Piper](https://www.dlapiper.com/en-us/insights/publications/2025/01/fda-releases-draft-guidance-on-use-of-ai)、[qlogix](https://qlogix.ai/blog/fda-ai-credibility-framework)

### Inferences
- ツール認定の 3 つの枠組み(ISO 26262-8、IEC 61508-3、DO-330)は共通して、「検証ツールの誤りは見逃しとして現れる」ことを前提に、**ツールの誤りを周囲の工程が捕まえられるか**で要求の重さを変える。judge を verdict に使う場合、これを当てはめると、(a) judge の後ろに別の検出手段(人間の標本監査、決定的な検査、後工程の試験)があれば TD が上がって要求が軽くなる、(b) judge が最後の砦なら最も重い妥当性確認が要る、となる。これは解釈であって、いずれの規格も LLM について明示していない。
- ISO 26262-8 の 1c(ツールの妥当性確認)と IEC 61508-3 の T2/T3 の「仕様への適合の証拠」は、どちらも決定的なツールを暗黙に想定している。非決定的な judge に対しては「適合」を統計的な誤り率で言い換える必要があるが、その言い換えを認めた発行済みの規格文は確認できなかった(Liu らの論文が DO-330 の拡張として提案している段階)。
- PCAOB AS 2201 のベンチマーキングは、「自動化された統制は人間の失敗で破綻しない」+「変わっていないことの検証」を条件に再試験を省く。judge はこの 2 条件を満たしにくい。出力が非決定的で、提供者が挙動を変えうるからである。judge に同じ省略を認めるには、版の固定と変更検知(アンカー集合の再採点)が「変わっていないことの検証」に当たる、という構成が要る。
- EASA の提案、EU AI Act 第 14 条、IAASB の改訂案、FDA の草案は、分野が違うが、(1) 用途を限定して信頼性を立証する、(2) 人間が出力を覆せる状態を保つ、(3) 自動化バイアスを名指しで警戒する、という 3 点で一致している。「将来、機械で検証できる」を規定するなら、この 3 点を条件として持つのが現行の規制の方向と整合する。
- EASA の表 4 が検証ツールに開発ツールより軽い水準(TQL5)を割り当てているのは、DO-330 の基準 3 の扱い(検証ツールは常に TQL-5)と同じ考え方である。ただし、AI の生成物を AI が検める場合だけは軽い扱いから外している。

### Gaps
- ISO 26262-8、IEC 61508-3/-4、DO-330、ISO/IEC 42001、ISO/IEC 5338、ISO/IEC TS 42119-2 の本文は有償で、今回は読んでいない。上の記載は公式の要旨・目次プレビュー・複数の二次解説の一致によるもので、条番号と要求の正確な文言は未確認。
- ISO/IEC 42001・5338・TS 25058 が「AI を検証ツールとして使うこと」に触れているかは、本文を読めていないため断定できない。公式の要旨と二次解説の範囲では、いずれも「AI システムを評価・試験・管理すること」を対象としており、「AI に検証させること」を扱う記述は見つからなかった。
- EASA NPA 2025-07 の説明文書(A)は直接確認していない。(B)の適用除外 (d)(4) と表 4 は抽出したテキストで確認したが、TQL の定義や、H5 の検証ツールの扱い(抽出が崩れていた)は未確認。採択の見通しと第 2 の NPA の公表状況も未確認。
- ISA 315(2019 年改訂)の自動化された統制と IT 全般統制に関する本文は、今回は取得していない(PCAOB AS 2201 で代替した)。
- NIST ARIA プログラムと AI RMF 本体が、judge または AI ベースの検証に触れているかは確認していない。NIST AI 800-2 の最終版が 2026-11 までに出たかも、発行の証拠が見つからなかったというだけで、未発行と断定はできない。
- ISO/PAS 8800、ISO/IEC TR 5469 が AI ベースの開発・検証ツールの信頼について具体的に何を書いているかは未確認。ISO/IEC TS 22440 は原案段階で内容が変わりうる。
- FAA の「AI を用いた機上システム開発に関する政策メモ」は、二次資料によれば公表版が見つからない。IPA・JIS など日本の機関の該当文書は今回調べていない。

---

## 6. 「誤り率を測り、上限を押さえれば、非決定的な検査者に依拠してよい」という認められた原則はあるか

### Takeaway
この原則は、人間の検査員(AIAG MSA)、抜取検査(ISO 2859)、監査の統制テスト(ISA 530)では確立しており、いずれも「誤りがあることを前提に、誤り率を測り、許容水準と比べ、超えたら依拠をやめる」構造を持つ。LLM judge については、研究(Trust or Escalate、alt-test、偏り補正)が同じ構造の手法を与え、航空分野の研究と規制提案が ML ツールへ広げ始めた段階で、**発行済みの規格が LLM judge に対してこの原則を明文で認めた例は確認できなかった**。

### Cited Findings
- 【二次】人間の検査員: AIAG MSA の属性一致分析は、検査員を誤りうる測定系として扱い、見逃し率 ≤2%・誤警報率 ≤5%・有効性 ≥90%・κ ≥0.75 を受け入れの目安とする。不合格のときの対処は、たいてい個人ではなく手順の側にある(基準の明確化、限度見本、照明など) — [Net-Inspect](https://www.net-inspect.com/blog/msa-studies-explained)、[CQPI 論文](https://reference-global.com/download/article/10.2478/cqpi-2020-0017.pdf)、[fabrico](https://www.fabrico.io/sr/blog/attribute-agreement-analysis)
- 【二次】抜取検査: ISO 2859-1 は、合否の誤り(生産者危険・消費者危険)を OC 曲線で定量化したうえで検査結果への依拠を認める。安全に関わる致命的な欠陥には AQL 0(統計的なリスクを受け入れない)という扱いがある — [aqiservice](https://aqiservice.com/iso-2859-1-aql-sampling-inspection-guide)
- 【一次】監査: ISA 530 は、標本に基づく結論が誤るリスク(サンプリングリスク)を「許容できる低い水準へ下げる」ことを求め、0 にすることは求めない。許容逸脱率を監査人が決め、実際の逸脱率がそれを超えないことの保証を得る — [ISA 530](https://static1.squarespace.com/static/57019a6db6aa607cbb909ab2/t/58dc0fdb20099ebcba61ae80/1490816988050/isa-530.pdf)
- 【二次】機能安全のツール: ISO 26262-8 は、ツールの誤りを周囲の工程が高い確信度で検出できる(TD1)なら、ツール自体の認定を求めない(TCL1)。ツールが完全であることではなく、**誤りが捕まること**を条件にしている — [itemis](https://www.itemis.com/en/glossary/tool-qualification)
- 【一次】ML ツール: Liu ら(DASC 2025)は、ML ツールには汎化誤差の確率が常にあるので「ツールの誤りの検出と緩和が不可欠」とし、そのうえで低重要度(TQL-5)なら既存の DO-330 で認定できると結論する。置き換える工程と「同等」であることが求められる — [liu2025dasc.pdf](http://loonwerks.com/publications/pdf/liu2025dasc.pdf)
- 【一次】LLM judge(研究): Trust or Escalate は、利用者が指定した人間との一致の水準を証明つきで保証する。alt-test は、LLM が人間の注釈者を置き換えてよいことを統計的に正当化する手続きを与える。Lee らは、judge の感度・特異度を較正集合で推定して偏りを補正し、有効な信頼区間を与える — [arXiv:2407.18370](https://arxiv.org/abs/2407.18370)、[arXiv:2501.10970](https://arxiv.org/abs/2501.10970)、[arXiv:2511.21140](https://arxiv.org/abs/2511.21140)
- 【一次】規制提案(航空): EASA NPA 2025-07 は、AI ベースの検証ツールに TQL5 を割り当てて依拠の道を開く一方、AI が生成した成果物を AI の検証ツールが検める場合は、すべての出力を人間が独立に検証しない限り適用範囲から除く — [EASA NPA 2025-07 (B)](https://www.easa.europa.eu/en/downloads/142701/en)
- 【一次】監査(自動化された統制): PCAOB AS 2201 がベンチマーキングを認める根拠は「完全に自動化された統制は人間の失敗で破綻しない」ことと、統制が変わっていないことの検証である。決定的であることと不変であることが、依拠の条件になっている — [PCAOB AS 2201](https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201)
- 【二次】否定的な見解: 「LLM は機能安全の認証(IEC 61508、DO-178C、ISO 26262)を受けられない」と論じる総説(2026)がある。認証の枠組みが検証可能で有界な挙動を求めることを根拠とする(掲載誌の査読の水準は未確認。対象は LLM を安全機能に組み込む場合で、検証ツールとしての利用とは別の論点) — [American Impact Review](https://americanimpactreview.com/article/e2026066)
- 【二次】監査の現場: PCAOB の検査で、AI 支援の手続の不備は「出力が正しかったか」ではなく「較正・データ・偽陽性の評価を文書化したか」で指摘されている、とする報告がある — [CalCPA](https://www.calcpa.org/whats-happening/articles/ai-standard-setting-regulation-in-audit-part-1)

### Inferences
- 既存の 3 つの先例(検査員・抜取・監査)から抽出できる、依拠の共通条件は次の 6 つである。(1) 誤りの種類を分けて許容水準を先に決める(見逃しと誤警報)。(2) 基準の答えつきの標本で誤り率を測る。(3) 標本の大きさを許容水準と求める確信度から導く。(4) 結果を記録し、判定者ごと(judge の版ごと)に評価する。(5) 条件が変わったら測り直す。(6) 許容水準を超えたら依拠をやめる、または検査を厳しくする。「将来、機械で検証できる」という表現を標準に置くなら、この 6 条件を満たした状態を指すと定義するのが、既存の品質・監査の原則と整合する。
- ただし先例と judge には 3 つの違いがあり、条件を足す必要がある。(a) **敵対的な入力**: 部品や取引は検査員を騙そうとしないが、成果物は judge を操作しうる(4 節)。(b) **誤りの相関**: 検査員の誤りは作り手の誤りと独立に近いが、judge と生成モデルの誤りは相関する(4 節)。(c) **不変性**: 検査員の技量や自動化された統制と違い、judge は提供者の更新で予告なく変わりうる(3 節)。
- 先例はいずれも、重大度に応じて許容水準を変える(安全特性では κ ≥0.90、致命欠陥では AQL 0、依拠が大きいほど標本を増やす)。judge への依拠も、変更のリスク区分に応じて、依拠を認めない区分・標本監査つきで認める区分・全面的に認める区分に分けるのが先例に沿う。
- 規制の現状は「人間が覆せること」「自動化バイアスへの対処」を条件に AI の出力の利用を認める方向で、AI に最終の verdict を無条件に担わせることを認めた文書は確認できなかった。2026-11 時点で judge に verdict を担わせる規定を置くなら、実証を欠く判断として開示し、見直しの時期を付すのが妥当である。

### Gaps
- 「非決定的な検査者に、誤り率の上限つきで依拠してよい」と LLM judge について明文で述べた発行済みの規格・規制は、今回の調査では見つからなかった。見つからなかったことは、存在しないことの証明ではない(有償規格の本文と、2026 年後半の各国規制当局の文書は網羅していない)。
- 人間のレビュー(コードレビュー、文書審査)の見逃し率の実測値と judge の見逃し率を、同じ課題で比べた研究は今回集めていない。「人間と同等以上なら置き換えてよい」という論法を使うには、人間側の基準値が要る。
- ISO 9001 の 7.1.5(監視・測定のための資源)や ISO/IEC 17025 の測定の不確かさを、judge に当てはめて論じた文献は確認していない。3 節の Inference での対応付けは調査者の解釈である。
- ソフトウェア開発プロセスの規格(ISO/IEC/IEEE 12207、29119、IEEE 1012 など)が、検証の実施者として AI を認めるかを論じた 2026 年の改訂・解釈文書は、今回調べていない。
