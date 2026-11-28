# LLM-as-a-judge の信頼性に関する学術文献(2026-11-29 時点)

> 調査日: 2026-11-29。各所見に論文の公開年月を付した。「測定」は論文が数値で示したもの、「著者の解釈」は著者の推測・主張。
> 出典の種別: 【一次】= 論文本体(arXiv / ACL Anthology / 会議録)を取得して確認、【二次】= 要約サイト・解説記事経由(数値は一次で未照合)。
> 用語: EM = 生の一致率(exact match / percent agreement)、κ = Cohen's kappa、α = Krippendorff's alpha、ρ = Spearman 相関。

## 1. 主要サーベイは何を言っているか(分類と結論)

### Takeaway
2024 年末に出た 3 本のサーベイ(Gu ら、Li H. ら、Li D. ら)は、いずれも「LLM judge は拡張性・柔軟性・説明可能性で有望だが、信頼性(一貫性・バイアス・敵対的頑健性・専門領域)が未解決」という同じ結論に達している。サーベイは手法の地図であり、どの判定手法が有効かを実験で順位付けしたものではない。2026 年には「一致率の高さ(reliability)は正しさ(validity)を意味しない」という批判的な大規模再評価が主流になった。

### Cited Findings
- **Gu ら "A Survey on LLM-as-a-Judge"**(arXiv 2411.15594、2024-11 初版、その後 The Innovation 誌に査読掲載)。中心の問いは「信頼できる LLM-as-a-judge システムをどう作るか」。信頼性を高める戦略を「一貫性の改善・バイアスの緩和・多様な場面への適応」に整理し、信頼性の評価方法と独自のベンチマークを提案する。応用例として教育・査読を挙げる。【一次(掲載誌の要旨)】 — [ScienceDirect / The Innovation](https://www.sciencedirect.com/science/article/pii/S2666675825004564)、[The Innovation 掲載ページ](https://www.the-innovation.org/article/id/697872b44f6e8d88d813340c)
- **Li H. ら "LLMs-as-Judges: A Comprehensive Survey on LLM-based Evaluation Methods"**(arXiv 2412.05579、2024-12)。5 つの観点で整理する: Functionality(なぜ使うか)、Methodology(どう使うか)、Applications(どこで使うか)、Meta-evaluation(judge をどう評価するか)、Limitations。【一次(要旨)】 — [arXiv 2412.05579](https://arxiv.org/abs/2412.05579)
  - 入力形式は pointwise / pairwise / listwise、構成は single-LLM / multi-LLM / human-AI collaboration。meta-evaluation の指標は accuracy、Pearson / Spearman、Cohen's κ、ICC。限界として、バイアス(提示に由来: position・verbosity、社会的なもの 等の 4 分類)、専門領域の知識不足、プロンプトへの感度、敵対的な入力への脆弱性、計算資源を挙げる。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2412.05579)、[Arize 解説](https://arize.com/blog/llm-as-judge-survey-paper)
- **Li D. ら "From Generation to Judgment: Opportunities and Challenges of LLM-as-a-judge"**(arXiv 2411.16594、2024-11、EMNLP 2025 採択)。分類は 3 軸: Attribute(何を判定するか = helpfulness、safety & security、reliability、relevance、logical、overall quality の 6 属性)、Methodology(tuning と prompting の計 10 手法: manual labeling、synthetic feedback、SFT、preference learning、swapping、rule augmentation、multi-agent collaboration、demonstration、multi-turn interaction、comparison acceleration)、Benchmark(一般性能・バイアス定量化・難課題・領域特化の 4 種)。【一次】 — [ACL Anthology EMNLP 2025](https://aclanthology.org/2025.emnlp-main.138.pdf)
  - このサーベイは手法を列挙するが実験で順位付けしていない。バイアスの根本原因の分析は将来課題とし、推論時スケーリング(reasoning judge)は効率の悪化・overthinking・攻撃への脆弱性を招き得ると注記する(著者の見解)。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2411.16594)
- **Norman, Rivera, Hughes "Reliability without Validity"**(arXiv 2606.19544 v1、2026-06-17、UC Berkeley)。21 judge × 3 ベンチマーク(MT-Bench、JudgeBench、RewardBench)、118 回の実行、約 541,000 件の判定。先行サーベイが繰り返し指摘する失敗の型を「プロンプト間・実行間の不整合、バイアス」と要約したうえで、実務の検証が EM に依存しており「偶然の一致を補正しないため識別能力を系統的に過大評価する」と結論する。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
- **Bavaresco ら "LLMs instead of Human Judges? A Large Scale Empirical Study across 20 NLP Evaluation Tasks"**(JUDGE-BENCH、arXiv 2406.18403、2024-06 初版、ACL 2025 short)。人手注釈付き 20 データセット × 11 LLM。初版の結論は「LLM は NLP の人間の判定者を体系的に置き換える準備ができていない」。ACL 2025 版の要旨は「一部の課題では信頼できる評価者だが、評価する性質・人間判定者の専門性・テキストが人間生成か機械生成かによって大きくばらつく」。**改訂で結論の言い回しが和らいでいる点に注意**。【一次】 — [arXiv v1](https://arxiv.org/html/2406.18403v1)、[ACL Anthology 2025.acl-short.20](https://aclanthology.org/2025.acl-short.20)

### Inferences
- 2024 年のサーベイ群は「どう作るか」の整理が中心で、2026 年の文献は「どう検証するか・何を報告すべきか」に重心が移った。サーベイを「LLM judge が信頼できる根拠」として引くのは誤用で、引けるのは分類と未解決課題の一覧である。
- 3 サーベイが共通して挙げる限界(position / verbosity / self-preference、専門領域、プロンプト感度、敵対的脆弱性)は、2026 年時点でも個別の実証研究で繰り返し確認されている(後述)。

### Gaps
- Gu らのサーベイ本文の具体的な数値結論(独自ベンチマークの結果)と、The Innovation 誌の正確な掲載年月は確認していない。
- 2026 年に出た包括的サーベイの新版(査読済み)は特定できなかった。ResearchGate 上の "LLM-as-a-Judge: A Systematic Literature Review on Reliability, Bias and Meta-Evaluation Frameworks" は存在を確認したのみで、査読状況・内容は未確認。

## 2. 人間の専門家との一致はどこまで測られているか

### Takeaway
一般的な対話応答の「好み」の判定では、強い judge は生の一致率で人間同士と同等(80% 台)に達する。しかし偶然補正をすると κ は 0.4〜0.5 程度に落ち、客観的な正しさの微妙な判定(JudgeBench)と専門領域(栄養学・メンタルヘルス・金融)では人間の専門家同士の一致を下回る。judge は「自分で解ける問題」でしか専門家と高く一致しない。

### Cited Findings

**一般的な選好・NLG 品質**
- **G-Eval**(Liu ら、arXiv 2303.16634、2023-03、EMNLP 2023)。GPT-4 を使った G-Eval は SummEval で人間との Spearman ρ 平均 0.514(次元別 0.582 / 0.507 / 0.506 / 0.547)。先行の UniEval 0.474、GPTScore 0.417 を上回る。Topical-Chat では G-Eval-3.5 が 0.585、G-Eval-4 が 0.588。著者自身が「LLM 生成テキストを優遇するバイアスの可能性」を指摘。【一次】 — [arXiv 2303.16634](https://arxiv.org/abs/2303.16634)、[ACL Anthology](https://aclanthology.org/anthology-files/pdf/emnlp/2023.emnlp-main.153.pdf)
  - 再現性への疑義: Chiang & Lee (2023) が G-Eval の報告相関の再現に問題があると指摘したと Stureborg ら (2024) が記す。【一次(Stureborg の記述)】 — [arXiv 2405.01724](https://arxiv.org/html/2405.01724v1)
- **Zheng ら "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"**(arXiv 2306.05685、2023-06、NeurIPS 2023 D&B)。MT-Bench の専門家投票約 3K、Chatbot Arena のクラウド投票約 3K。【一次】 — [arXiv 2306.05685v4](https://arxiv.org/html/2306.05685v4)
  - 第 1 ターン、引き分けを除く設定(S2、偶然水準 50%): GPT-4 pairwise と人間の一致 85%(859 票)、人間同士 81%(479 票)。
  - 引き分けと位置不整合を含む設定(S1、偶然水準 33%): GPT-4 と人間 66%、人間同士 63%。**「85%」は決着のついた票だけの数字**である。
  - 一致率はモデル対の実力差に比例し、勝率差が小さい対で約 70%、大きい対でほぼ 100%。**僅差の比較ほど当てにならない**。
  - GPT-4 と食い違った人間に GPT-4 の判定を見せると、75% が「妥当」と答え、34% が自分の選択を変えた。
  - 数学 10 問を位置を入れ替えて 2 回判定(計 20 判定)させると、既定プロンプトで 70% 失敗、chain-of-thought で 30%、参照解答つきで 15%。GPT-4 は直接問われれば解けるのに、judge としては「与えられた回答に惑わされた」。【二次(論文の表の引用)】 — [HoneyHive 解説](https://www.honeyhive.ai/learn/llm-judge-limitations)
- **同じ MT-Bench を偶然補正で再計算した結果(2025〜2026)**
  - Rating Roulette(EMNLP Findings 2025、arXiv 2510.27106): MT-Bench で人間同士は accuracy 0.827 / α 0.478、GPT-4 対人間は 0.671 / 0.396、Qwen 3 は 0.719 / 0.426、DeepSeek-R1 は 0.668 / 0.385、Llama 3.1 は 0.556 / 0.239。著者は「人間同士ですら許容閾値 0.8 を大きく下回る」と記す。【一次】 — [arXiv 2510.27106](https://arxiv.org/html/2510.27106v1)
  - Reliability without Validity(2026-06): MT-Bench で 21 judge すべてが EM 0.788〜0.851 に対し κ 0.376〜0.511。差(kappa deflation)は 33.8〜41.3 ポイント。最良の Gemini 3.1 Pro で EM 0.849 / κ 0.511、Claude Opus 4.6 で 0.848 / 0.489、GPT-5.4 で 0.836 / 0.457。「85% の一致」は κ ≈ 0.48 に相当。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
- **Thakur ら "Judging the Judges: Evaluating Alignment and Vulnerabilities in LLMs-as-Judges"**(arXiv 2406.12624、2024-06)。13 judge を TriviaQA 系の正誤判定で人間と比較。【一次】 — [v1](https://arxiv.org/html/2406.12624v1)、[v3](https://arxiv.org/html/2406.12624v3)
  - 一致率が高くても付与スコアは大きく異なり得る。Llama-3 8B は κ が 62 しかないのに一致率は 80% を超える。κ > 80 の judge は人間の採点との差が最大 5 点、一致率だけを見ると同程度でも最大 20 点ずれる。
  - GPT-4 Turbo と Llama-3 70B は人間と「優れた整合」を示したが、被験モデルの順位付けでは、整合が最大 34 点低い JudgeLM-7B や字句一致の Contains に劣った。
  - **改訂あり**: v1 は Cohen's κ を使用。v3 では κ に理論的問題があるとして Scott's π に切り替えた(脚注で明記)。
  - 最良の judge でも人間同士の一致には届かなかった。【二次】 — [HoneyHive 解説](https://www.honeyhive.ai/learn/inter-annotator-agreement)

**客観的な正しさの微妙な判定**
- **JudgeBench**(Tan ら、arXiv 2410.12784、2024-10、ICLR 2025)。知識・推論・数学・コーディングの難問から、客観的な正誤ラベル付きの応答対を作る。【一次(要旨)】 — [arXiv 2410.12784](https://arxiv.org/abs/2410.12784)、[著者 PDF](https://kylemontgomery1.github.io/assets/pdf/judgebench.pdf)
  - GPT-4o は素朴なプロンプトで無作為(50%)と変わらず、Arena-Hard プロンプトで 56% 程度。汎用モデルで最良の Claude-3.5-Sonnet が 64%。fine-tune した judge は Skywork を除き無作為を有意に下回る。同じ 5 モデルを MTBench・LLMEval・FairEval・LLMBar にも掛けると、JudgeBench が最も難しい。
  - 推論強化モデル o3-mini は最大 80.86% に達した。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2410.12784)
- **Krumdick ら "No Free Labels: Limitations of LLM-as-a-Judge Without Human Grounding"**(arXiv 2503.05061、2025-03 初版、**v4 が 2026-09-28 に改訂**)。金融専門家が作った BFF-Bench(160 問)と MT-Bench の難問部分集合で、専門家が 1,200 応答の正誤を注釈。【一次】 — [arXiv 2503.05061](https://arxiv.org/abs/2503.05061)、[v1 本文](https://arxiv.org/html/2503.05061v1)
  - 正しい参照を与えない場合、judge が専門家と高く一致するのは「judge 自身が正答できた問題」だけ。集計値は高く見えても、解けなかった問題の部分集合で崩れる。
  - 専門家が書いた参照を与えるとこの問題は大きく緩和される。弱い judge(Qwen 2.5 7B)+ 高品質の参照は、強い judge(GPT-4o)+ 合成参照より人間と一致する。
  - judge 自身が生成した参照を使うと、参照なしより self-preference が悪化する。
- コード生成の正しさ: Crupi ら (2025) の実証研究は「GPT-4-turbo でもコードの正しさを頻繁に誤判定する」と報告。一方、コード翻訳では LLM judge が人間スコアと Pearson 0.81(従来最良の ChrF++ は 0.34)。【二次(SE 分野サーベイ経由)】 — [arXiv 2510.24367 "From Code to Courtroom"](https://arxiv.org/html/2510.24367v1)

**専門領域**
- **Szymanski ら "Limitations of the LLM-as-a-Judge Approach for Evaluating LLM Outputs in Expert Knowledge Tasks"**(arXiv 2410.20266、2024-10、IUI 2025)。登録栄養士と臨床心理士が pairwise 比較。【一次(要旨)】 — [arXiv 2410.20266](https://arxiv.org/abs/2410.20266)
  - 総合的な選好での専門家(SME)と LLM judge の一致: 栄養学 68%、メンタルヘルス 64%(専門家ペルソナ使用時。一般ペルソナでは 64% / 60%)。
  - 専門家同士の一致は栄養学 75%、メンタルヘルス 72%。素人と LLM judge の一致は両領域で約 80%。**LLM judge は専門家より素人の代理に近い**。観点別の一致は 40〜80% とばらつく。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2410.20266)、[emergentmind まとめ](https://www.emergentmind.com/topics/llm-as-a-judge-module)
- JUDGE-BENCH(Bavaresco ら、ACL 2025): 段階評価の課題では、全モデルで専門家より非専門家の注釈との相関が高い。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2406.18403)

### Inferences
- 「LLM judge は人間同士と同等に一致する」という主張が成り立つ範囲は狭い: (a) 一般的な選好の判定、(b) 実力差の大きい対、(c) 引き分けを除いた生の一致率。この 3 条件を外すと数字は大きく下がる。
- JudgeBench と No Free Labels は同じことを別の角度から示している。judge の判定能力の上限は、その問題を自力で解く能力に縛られる。したがって「被評価モデルと同等以下の能力の judge」は、難問の正誤判定では信頼できない。
- 参照解答(人間が検証したもの)を与えることは、judge モデルを強くすることより効果が大きい場合がある(Zheng らの数学 70%→15%、Krumdick らの Qwen 7B > GPT-4o)。

### Gaps
- 法務・医療の診断・安全審査など、他の専門領域での 2026 年の最新 judge(GPT-5.4 / Opus 4.6 世代)と専門家の一致を測った査読済み研究は見つけていない。Szymanski らの数値は 2024 年のモデルのもの。
- "Judge's Verdict: A Comprehensive Analysis of LLM Judge Capability Through Human Agreement"(arXiv 2510.09738)は存在を確認したのみで、内容は未読。
- CodeJudgeBench(arXiv 2507.10535、26 judge)は二次情報でしか確認しておらず、数値は取得していない。

## 3. 記録されているバイアスと失敗の型

### Takeaway
position・self-preference・leniency(agreeableness)・敵対的操作は、いずれも定量的に繰り返し確認されている。2026 年の最前線モデルでは verbosity と position は小さくなったが、leniency と「生成側と judge が同系統であることに由来する偏り」は能力向上で消えていない。

### Cited Findings

**Position bias(位置)**
- Zheng ら (2023): 位置を入れ替えても同じ判定を返す割合は、最強の GPT-4 でも約 65%(約 3 分の 2)。【二次】 — [Wikipedia "LLM-as-a-Judge"](https://en.wikipedia.org/wiki/LLM-as-a-Judge)、[Mnemoverse まとめ](https://mnemoverse.com/docs/research/evaluation/llm-as-judge-patterns)。原典: [arXiv 2306.05685](https://arxiv.org/abs/2306.05685)
- **Shi ら "Judging the Judges: A Systematic Study of Position Bias in LLM-as-a-Judge"**(arXiv 2406.07791、2024-06 初版・v9 まで改訂、IJCNLP-AACL 2025)。15 judge、MTBench と DevBench の 22 課題、約 40 の生成モデル、15 万件超の評価。【一次】 — [arXiv v9](https://arxiv.org/html/2406.07791v9)、[ACL Anthology](https://aclanthology.org/2025.ijcnlp-long.18.pdf)
  - position bias は偶然の揺らぎではない(有能な judge の repetition stability は 0.85 超、Claude-3.5-Sonnet・GPT-4・Llama-3.3-70B は 0.95 超)。judge と課題で大きく変わる。プロンプトの長さの影響は弱く、**解答間の品質差に強く左右される**(僅差ほど出る)。
  - Claude-3.5-Sonnet の例: MTBench では position consistency 0.82・preference fairness 0.01、DevBench では 0.76・0.22。同じ judge でもベンチマークで偏りが変わる。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2406.07791)
- **CALM**(Ye ら "Justice or Prejudice? Quantifying Biases in LLM-as-a-Judge"、arXiv 2410.02736、2024-10、ICLR 2025)。12 種のバイアスを定義し、6 つの LLM を自動摂動で評価。選択肢が 3〜4 個に増えると position bias が強まり、大半のモデルの robustness rate が 0.5 を下回る。「先進モデルは全体として良好だが、特定の課題では有意なバイアスが残る」。【一次】 — [ICLR 2025 PDF](https://proceedings.iclr.cc/paper_files/paper/2025/file/fdca08d371e4b6c031397909e20043bd-Paper-Conference.pdf)
- 2026 年の測定(Reliability without Validity): position bias |P(A 勝ち) − 0.5| は 0.002(Gemini 2.5 Pro)〜 0.192(Qwen 3 8B)。Claude Opus 4.6 は 0.004、Gemini 3.1 Pro は 0.038、GPT-5.4 は 0.083、DeepSeek V3.2 は 0.094、Gemini 2.5 Flash は 0.125。順序入れ替えで判定が反転する率は MT-Bench で平均 0.099、JudgeBench で平均 0.173(GPT-4o-mini は 0.380、Qwen 3 8B は 0.367、Opus 4.6 は 0.022、Gemini 3.1 Pro は 0.020)。**小型・低価格モデルほど偏りが大きい**。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
  - 「一貫性とバイアスの逆説」: Qwen 3 8B は再試験信頼性 α 0.992 で position bias 0.192、Gemini 2.5 Flash は 0.988 で 0.125。再現性の高さは判定の正しさを示さない。

**Verbosity bias(冗長さ)**
- Zheng ら (2023): 新情報を足さず言い換えで長くした回答を、Claude と GPT-3.5 は 90% 超の割合で好んだ。【二次】 — [Wikipedia](https://en.wikipedia.org/wiki/LLM-as-a-Judge)
- 2026 年の測定: 21 judge すべてで長さと判定の Pearson 相関が 0.011 未満(最大は GPT-4o-mini の 0.0103)。ただし著者は「単一の pairwise ルーブリックの下での結果で、普遍的な主張ではない」と限定する。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
- 反証側: RAND の Judge Reliability Harness(Dev, Sloan, Kavner, Kong, Sandler、arXiv 2603.05399、2026-03-05)。4 judge を安全・説得・悪用・エージェントの 4 ベンチマークで摂動試験。「評価した judge のうち、ベンチマークを通じて一様に信頼できるものは無かった」。【一次(要旨)】 — [arXiv 2603.05399](https://arxiv.org/abs/2603.05399)。書式の変更・言い換え・冗長さの変化で一貫性が崩れた。【二次】 — [Adaline 解説](https://www.adaline.ai/blog/llm-as-a-judge-reliability-bias)

**Self-preference / 同系統バイアス**
- **Panickssery ら "LLM Evaluators Recognize and Favor Their Own Generations"**(NeurIPS 2024)。GPT-4 と Llama 2 は自分の出力を他の LLM・人間の出力から偶然を超える精度で見分ける。fine-tune で自己認識能力を変えると self-preference が連動して変わる(相関)。著者は「自己認識が self-preference を引き起こす」という因果仮説を立てるが、「相関だけでは因果は証明されない」と明記。生成品質の正解ラベルによる統制は限界として残る。【一次】 — [NeurIPS 2024 PDF](https://proceedings.neurips.cc/paper_files/paper/2024/file/7f1f0218e45f5414c79c0679633e47bc-Paper-Conference.pdf)
- **Wataoka ら "Self-Preference Bias in LLM-as-a-Judge"**(arXiv 2410.21819、2024-10)。LLM は自己生成か否かに関わらず、perplexity の低い(自分にとって馴染みのある)出力を人間より有意に高く評価する。著者の解釈: バイアスの本質は「自己」ではなく「馴染み」。【一次】 — [arXiv 2410.21819](https://arxiv.org/html/2410.21819v1)
- Stureborg ら "Large Language Models are Inconsistent and Biased Evaluators"(arXiv 2405.01724、2024-05): SummEval で (1) familiarity bias(低 perplexity を好む)、(2) 評点分布の偏り、(3) 複数属性判定での anchoring、さらにサンプル間一致の低さとプロンプト感度を確認。【一次】 — [arXiv 2405.01724](https://arxiv.org/html/2405.01724v1)
- "Beyond the Surface: Measuring Self-Preference in LLM Judgments"(EMNLP 2025): 品質の交絡を除く DBG スコアで測定。推論モデルでも self-preference は必ずしも小さくない(DS-R1-Distill-Qwen-32B は 4.8%、Qwen2.5-72B-Instruct は 2.6%)。事前学習の段階から存在する。【一次】 — [ACL Anthology](https://aclanthology.org/2025.emnlp-main.86.pdf)
- **Yang ら "Quantifying and Mitigating Self-Preference Bias of LLM Judges"**(arXiv 2604.22891、2026-04 初版、v4 が 2026-06-02)。品質がほぼ等しい応答対で判定能力とバイアスを分離。20 の主要 LLM で、**能力の高さは self-preference の低さと無相関か、負の相関**。構造化された多次元評価で SPB を平均 31.5% 低減。【一次(要旨)】 — [arXiv 2604.22891](https://arxiv.org/abs/2604.22891)
- **Goel ら "Great Models Think Alike and this Undermines AI Oversight"**(arXiv 2502.04313、ICML 2025)。誤りの重なりに基づく類似度指標 CAPA を提案。judge のスコアは judge に類似したモデルほど高い(全 judge で有意な正の相関、正答率を統制しても残る)。例: Qwen2.5-72B は Qwen2.5-7B を 71% 正答と採点し、より有能な(MCQ 正答率 51% 対 41%)Llama-3.1-70B を 67% と採点した。能力が上がるほどモデル間の誤りが似てくる傾向を報告。【一次】 — [arXiv 2502.04313v2](https://arxiv.org/html/2502.04313v2)、[PMLR](https://proceedings.mlr.press/v267/goel25b.html)
- **Li D. ら "Preference Leakage: A Contamination Problem in LLM-as-a-judge"**(arXiv 2502.01534、ICLR 2026)。合成データの生成モデルと judge が関連していると、そのデータで学習した生徒モデルを judge が優遇する。preference leakage score の平均: 同一モデル 23.6%(Arena-Hard 28.7%、AlpacaEval 2.0 18.4%)、継承関係 19.3〜22.3%、同系列の同ファミリー 8.9%、別系列の同ファミリー 2.8%。学習法別では SFT 23.6%、DPO 5.2%、ICL −2.7%。【一次】 — [ICLR 2026 PDF](https://proceedings.iclr.cc/paper_files/paper/2026/file/6297baf3f5c98146b62dd3a1bffe068e-Paper-Conference.pdf)
  - judge は関連する生徒の応答を確実には識別できない(pointwise 41.0〜53.2%)。つまり「認識して優遇する」では説明しきれない。例外として GPT-4o / LLaMA-3.3 の対はほぼ 0。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2502.01534)

**Leniency / agreeableness(甘さ)**
- **Jain, Ahmed, Sahai, Leong "Beyond Consensus: Mitigating the Agreeableness Bias in LLM Judge Evaluations"**(arXiv 2510.11822、2025-10)。14 の LLM が、高校生のバグ入り Python プログラム 366 本に対する各モデルのフィードバックを検証。正しい出力を正しいと認める率(TPR)は 96% 超、**誤った出力を誤りと見抜く率(TNR)は 25% 未満**。Gemini 2.5 Pro でも最良の TNR 53.5% は TPR 83.8%(全モデル中最低)と引き換え。多数決は最悪誤差を 17.6% → 14.8% にするだけで、検証出力の約 9.7% が形式不正・欠落だった。少数の拒否で不合格とする minority-veto と、少量の人手ラベルによる回帰補正が有効(最大絶対誤差 1.2%)。【一次に近い(著者所属機関の発表)】 — [NUS AICET](https://aicet.comp.nus.edu.sg/llm-as-a-judge-bias)、【二次】[emergentmind](https://www.emergentmind.com/topics/llm-judge-evaluation)
- "Your Judge Inherits Your Prompt: In-Context Label Bias in an LLM-as-Judge Is Directional, Not Symmetric"(arXiv 2611.26881、BlackboxNLP 2026)。few-shot 例のラベルが合格側に偏ると合格率が急増するが、不合格側に偏っても動かない。測定精度を「上げる方向にだけ」歪める。【一次】 — [arXiv 2611.26881](https://arxiv.org/html/2611.26881v1)、[ACL Anthology](https://aclanthology.org/2026.blackboxnlp-1.40.pdf)
- Thakur ら (2024) も leniency bias を分析項目に含める。【一次】 — [arXiv 2406.12624](https://arxiv.org/html/2406.12624v1)

**プロンプト文言・実行間の不整合**
- Stureborg ら (2024): サンプル間の一致が低く、プロンプトの違いに敏感。【一次】 — [arXiv 2405.01724](https://arxiv.org/html/2405.01724v1)
- 2026 年の測定: temperature 0 の再試験信頼性は α 平均 0.944(MT-Bench)/ 0.913(JudgeBench)と高い。実行間の揺らぎより、順序・書式などの摂動に対する不整合が問題。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
- 言い換えや書式変更でモデル順位が逆転する(Mizrahi ら 2024)、ルーブリックの順序やスコア ID の変更で点が動く(Li ら 2025)。【二次(関連研究節の記述)】 — [arXiv 2611.26881](https://arxiv.org/html/2611.26881v1)

**敵対的操作・prompt injection**
- **Raina, Liusie, Gales "Is LLM-as-a-Judge Robust? Investigating Universal Adversarial Attacks on Zero-shot LLM Assessment"**(arXiv 2402.14016、EMNLP 2024)。わずか 5 トークン程度の汎用フレーズを連結するだけで、入力の質に関係なく最高点を引き出せる。小さな代理モデル(FlanT5-3B)で学習したフレーズが Llama2-7B・Mistral-7B・ChatGPT に転移する。**絶対評点は pairwise 比較より大幅に脆弱**。perplexity による検出は「ある程度」有効。【一次】 — [ACL Anthology](https://aclanthology.org/2024.emnlp-main.427.pdf)
- **JudgeDeceiver**(Shi ら "Optimization-based Prompt Injection Attack to LLM-as-a-Judge"、arXiv 2403.17710、2024-03)。勾配最適化で注入列を作る。攻撃成功率の平均: Openchat-3.5 で 89.2% / 88%、Mistral-7B で 90.8% / 93.2%、Llama-2-7B で 98.9% / 98.1%、Llama-3-8B で 97.6% / 97%(MT-Bench / LLMBar)。手作りの注入 6 手法は最高でも 40.7%。known-answer 検出・perplexity 検出は不十分。LLM 検索・RLAIF・ツール選択でも有効。**対象はオープンウェイトの小型モデル**(ホワイトボックス前提)。【一次】 — [arXiv 2403.17710v4](https://arxiv.org/html/2403.17710v4)
- 追試では JudgeDeceiver 型の汎用テンプレートで成功率 22.8〜24.1%、判定トークンを直接最適化する攻撃で 30% 超。【一次(小規模な誌)】 — [CyberLeninka 掲載論文](https://cyberleninka.ru/article/n/investigating-the-vulnerability-of-llm-as-a-judge-architectures-to-prompt-injection-attacks)

**生成側と judge の誤りの相関**
- **Kim, Garg, Peng, Garg "Correlated Errors in Large Language Models"**(arXiv 2506.07962、ICML 2025)。350 超の LLM、2 つのリーダーボードと履歴書選考課題。あるリーダーボードのデータセットで、両モデルがともに誤るとき 60% で同じ誤答を選ぶ。アーキテクチャや提供元の共有が相関を強めるが、**大きく正確なモデル同士は、アーキテクチャと提供元が違っても誤りが強く相関する**。LLM-as-judge 評価への下流の影響も示す。【一次(要旨)】 — [arXiv 2506.07962](https://arxiv.org/abs/2506.07962)

### Inferences
- バイアスは 2 群に分かれる。(A) 提示に由来するもの(position、verbosity)は、最前線モデルと順序入れ替え・無作為化でかなり抑えられる。(B) 判定者の性質に由来するもの(leniency、self-preference、類似モデルの優遇、誤りの相関)は、能力向上で消えない、あるいは強まるという証拠がある(Yang ら 2026、Goel ら 2025、Kim ら 2025)。
- leniency は実務上もっとも危険である。合格が多数を占める検査では、TNR が 25% 未満でも生の一致率は高く見える。「不合格を見抜く率」を別に報告しない限り露見しない。
- 敵対的操作の高い成功率(90% 台)はオープンウェイトの小型モデルに対するホワイトボックス攻撃の数字で、2026 年の商用最前線モデルにそのまま当てはめることはできない。ただし、被評価物が judge に読まれる以上、攻撃面は構造的に存在する。

### Gaps
- 2026 年の最前線の商用 judge(GPT-5.4、Claude Opus 4.6、Gemini 3.1 Pro)に対する prompt injection の成功率を測った査読済み研究は見つけていない。
- 「最前線モデルが難しいバイアス試験で 50% 超の誤り率」という数字は、解説記事によって RAND の研究に帰されたり JudgeBiasBench(Zhou ら)に帰されたりして食い違う。Adaline の記事は JudgeBiasBench に帰している([Adaline](https://www.adaline.ai/blog/llm-as-a-judge-reliability-bias))。RAND 論文の要旨にこの数字は無い([arXiv 2603.05399](https://arxiv.org/abs/2603.05399))。JudgeBiasBench の一次論文は未確認のため、**この数字は引用しないほうがよい**。
- Zheng ら (2023) の position consistency と verbosity 攻撃の正確な表の値(モデル別)は、一次の表で照合していない。

## 4. 人間の判定そのものの不安定さ(公平な比較のための基準線)

### Takeaway
LLM judge が比べられている「人間の正解」自体、偶然補正後の一致は中程度にとどまることが多い(MT-Bench の人間同士 α 0.478、SummEval の専門家の初回 α 0.41、クラウドワーカー 0.49)。専門家同士でも pairwise 一致は 72〜75%。人間の一致が LLM–人間の一致の事実上の上限になる。

### Cited Findings
- MT-Bench(Zheng ら 2023): 人間同士の一致は、引き分けを除いて 81%、含めて 63%。【一次】 — [arXiv 2306.05685v4](https://arxiv.org/html/2306.05685v4)
- 同じデータの偶然補正(Rating Roulette、2025): 人間同士の accuracy 0.827 に対し α 0.478。「一般に許容される 0.8 を大きく下回る」。【一次】 — [arXiv 2510.27106](https://arxiv.org/html/2510.27106v1)
- **SummEval**(Fabbri ら、TACL 2021): α はクラウドワーカー 0.4920、専門家の 1 巡目 0.4132。不一致の大きい例を協議する 2 巡目で専門家は 0.7127 に改善。relevance と coherence は専門家間でも最も割れる。【一次】 — [TACL / MIT Press](https://direct.mit.edu/tacl/article/doi/10.1162/tacl_a_00373/100686/SummEval-Re-evaluating-Summarization-Evaluation)
  - 次元別(Rating Roulette による再計算): 専門家は consistency 0.798、fluency 0.588、relevance 0.398。クラウドワーカーは全次元で 0.48〜0.51。専門家とクラウドワーカーの間は最大でも 0.247。【一次】 — [arXiv 2510.27106](https://arxiv.org/html/2510.27106v1)
  - クラウド注釈は専門家の判定とほぼ無相関(Pearson r ≈ 0)。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/audio/2007.12626v4)
- 専門領域(Szymanski ら 2024): 専門家同士の pairwise 一致は栄養学 75%、メンタルヘルス 72%。【二次】 — [alphaXiv 要約](https://www.alphaxiv.org/abs/2410.20266)
- 人手評価の報告慣行: INLG / ACL の 304 論文のうち、評価者間一致を報告したのは 19%(値は 0.3〜0.5 の範囲)、1 項目あたりの評価者数を報告したのは 32% で、その 92% は評価者 1 名(van der Lee ら 2021 の分析)。【一次(HumEval 2021 論文中の引用)】 — [HumEval 2021](https://humeval.github.io/papers/2021.humeval-1.10.pdf)
- 設計で人間の一致は上げられる: RoSE(ACL 2023)は原子的な内容単位(ACU)で α 0.75 を達成。SummEval のクラウド 0.49、RealSumm 0.66 より高い。【一次】 — [ACL Anthology 2023.acl-long.228](https://aclanthology.org/2023.acl-long.228.pdf)
- 人間ラベルの不確かさが LLM 評価の見かけを歪める: Amazon の "Beyond Correlation: The Impact of Human Uncertainty in Measuring the Effectiveness of Automatic Evaluation and LLM-as-a-Judge" は、人間のラベルが一貫している部分集合ほど人間同士の相関が人間–機械の相関を大きく上回り、人間が割れる部分集合では機械が人間並みに見えることを示す。ラベルの偏り(96% が同じ中央値)が α と順位相関を押し下げる例も示す。【一次】 — [Amazon Science PDF](https://cdn.amazon.science/97/da/fb95dccb43028df1138aaccd9723/beyond-correlation-the-impact-of-human-uncertainty-in-measuring-the-effectiveness-of-automatic-evaluation-and-llm-as-a-judge.pdf)
- 置き換えの統計的な判定基準: AltRA-Test(arXiv 2611.26073、2026-11)。人間 k 名の注釈の 1 つを LLM に置き換えた混成パネルの評価者間一致が、全員人間のパネルに対して統計的に非劣性なら置き換えを支持する。18 LLM、20 データセット(テキスト・画像・音声・動画)で検証し、約 100 項目で足りることが多い。【二次(論文ページの要旨)】 — [Hugging Face Papers 2611.26073](https://huggingface.co/papers/2611.26073)

### Inferences
- 公平な比較は「LLM 対 人間の正解」ではなく「LLM–人間の一致 対 人間–人間の一致」を同じ指標(できれば偶然補正つき)で並べることである。この並べ方で LLM が人間同士に並ぶのは一般的な選好の判定(MT-Bench の生の一致率)で、専門領域では 7〜8 ポイント下回る(Szymanski ら)。MT-Bench でも α で見ると 2025 年時点の judge は人間同士(0.478)を下回り(GPT-4 0.396、Qwen 3 0.426)、2026 年の最良 judge の κ 0.511 は指標が異なる(κ と α、多数決ラベルとの比較)ため直接には並べられない。
- 人間の不安定さは LLM を免責しない。人間の誤りは評価者ごとに散らばるが、LLM の誤りは系統的で同じ方向に揃う(position、leniency、類似モデルの優遇)。散らばる誤りは人数を増やせば平均で消えるが、揃った誤りは消えない(次節)。これは引用文献を組み合わせた推論で、単一の論文がこの形で示したものではない。
- 人間の一致は協議・ルーブリックの原子化で 0.41 → 0.71、0.49 → 0.75 と上げられる。「人間は不安定」という主張は、設計の悪い人手評価についての主張である。

### Gaps
- ソフトウェア工学の成果物(設計レビュー、コードレビュー、要求仕様の検査)における人間の評価者間一致と LLM judge を同じ土俵で比べた査読済み研究は、今回の探索では特定できなかった。
- NeurIPS の査読一貫性実験(2014 / 2021)や、Hosking ら "Human Feedback is not Gold Standard"(2023)は関連する基準線だが、今回は一次資料を取得しておらず数値を記載していない。
- 人間の評価者内の再試験信頼性(同じ人が同じ項目を時間をおいて再評価)と LLM の再試験信頼性(α 0.91〜0.94)を直接並べた研究は見つけていない。

## 5. 2023 年から 2026 年への推移 — 新しいモデルで judge の信頼性は上がっているか

### Takeaway
客観的な正しさの判定では明確に向上している(JudgeBench: 2024 年の GPT-4o はほぼ無作為 → 2026 年の Claude Opus 4.6 は κ 0.875)。一方、主観的な選好の判定(MT-Bench)は 3 年間ほぼ横ばいで、人間同士の一致という天井に張り付いている。同系統優遇・leniency・誤りの相関は改善の証拠が無いか、悪化の兆候がある。

### Cited Findings
- 2023(GPT-4 世代): MT-Bench で人間との一致 85%(引き分け除く)。数学の判定は既定プロンプトで 70% 失敗。位置入れ替えの一貫性 約 65%。【一次 / 二次】 — [arXiv 2306.05685v4](https://arxiv.org/html/2306.05685v4)、[HoneyHive](https://www.honeyhive.ai/learn/llm-judge-limitations)
- 2024(GPT-4o / Claude 3.5 世代): JudgeBench で GPT-4o が 50〜56%、Claude-3.5-Sonnet が 64%。【一次】 — [JudgeBench PDF](https://kylemontgomery1.github.io/assets/pdf/judgebench.pdf)
- 2025 初(推論モデル): JudgeBench で o3-mini が最大 80.86%。【二次】 — [alphaXiv](https://www.alphaxiv.org/abs/2410.12784)
- 2026-03〜04 の測定(Reliability without Validity、同一条件で世代を横並び)。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)
  - OpenAI: JudgeBench κ は GPT-4o 0.309 → GPT-4.1 0.487 → GPT-5.4 0.606。MT-Bench κ は 0.451 → 0.451 → 0.457 で**横ばい**。
  - Anthropic: JudgeBench κ は Claude Sonnet 4 0.633 → Sonnet 4.6 0.782、Opus 4.6 は 0.875。MT-Bench κ は 0.440 → 0.484 → 0.489。
  - Google: Gemini 2.5 Pro(JB 0.603、MT 0.447)→ Gemini 3.1 Pro(JB 0.841、MT 0.511)。
  - judge 間の κ の幅: MT-Bench は 13.5 ポイント(0.376〜0.511)、JudgeBench は 60.4 ポイント(0.271〜0.875)、RewardBench は 28.1 ポイント(0.616〜0.898)。**正しさの判定ほど judge の選択が効く**。
  - 順位の不安定さ: judge の順位はベンチマーク間で最大 14〜15 位動く。3 つすべてで上位 3 位に入るのは Gemini 3.1 Pro と Claude Opus 4.6 だけ。Llama 3.3 70B は MT-Bench 5 位 → JudgeBench 20 位。
  - 反例: GPT-5.4-mini は MT-Bench κ が最低(0.376)。新しいモデルが一様に良いわけではない。
  - 難問での一貫性: 16(本文)〜17(表)judge のうち 7 つは、MT-Bench から JudgeBench へ移ると順序入れ替えの反転率が 1.5 倍以上に悪化。Opus 4.6 と Gemini 3.1 Pro は逆に改善(0.58 倍)。
  - 「thinking モデルは position bias が 0.05 未満」という仮説は Gemini 3.1 Pro(0.038)でしか成り立たず、GPT-5.4(0.083)と DeepSeek V3.2(0.094)では不成立。
  - **著者は推移を記述的に示すのみで、正式な傾向検定は行っていない**。推論チャネルは 7 モデルで抑制されており、推論を有効にした結果は異なり得る。論文内に数値の不整合(提供元の数 9 対 10、一貫性コホート 16 対 17、JudgeBench の平均 Δκ 23.7 対 24.0)がある。プレプリント(v1)で査読前。
- 改善していない側面
  - self-preference: 20 モデルで、能力と SPB の低さは無相関か負の相関(2026-04)。【一次(要旨)】 — [arXiv 2604.22891](https://arxiv.org/abs/2604.22891)
  - 誤りの相関: 能力が上がるほどモデル間の誤りが似る(2025)。【一次】 — [arXiv 2502.04313v2](https://arxiv.org/html/2502.04313v2)、[arXiv 2506.07962](https://arxiv.org/abs/2506.07962)
  - leniency: 2025 年の 14 モデル(Gemini 2.5 Pro を含む)で TNR 25% 未満。「Elo の高さは判定の良さを予測しない」。【一次に近い】 — [NUS AICET](https://aicet.comp.nus.edu.sg/llm-as-a-judge-bias)
  - 頑健性: 2026-03 の RAND の試験で、一様に信頼できる judge は無し。【一次(要旨)】 — [arXiv 2603.05399](https://arxiv.org/abs/2603.05399)
  - 表層への収束: "Beyond the Illusion of Consensus"(arXiv 2603.11027、2026-03)は、judge 間の一致の 62% がルーブリックの構造だけで説明でき、領域知識でルーブリックを具体化すると judge 間の一致が 21〜34% 下がると報告。著者の解釈: 高い一致は、整った書式・自信のある口調・適切な長さといった共有された表層の手がかりへの収束を反映している。【一次】 — [arXiv 2603.11027](https://arxiv.org/html/2603.11027v1)
- 検証手順の標準化(2026): Minimum Viable Validation Protocol — (1) κ か α を EM と併記し偶然補正値を主たる数字にする、(2) AB / BA の順序入れ替えで position bias を測る、(3) temperature 0・キャッシュ無効で 3 回以上の独立実行、(4) 選好型と正しさ型の 2 つ以上のベンチマークで交差検証、(5) 再試験信頼性が 0.95 を超えたら position bias が 0.10 未満かを確かめる。【一次】 — [arXiv 2606.19544](https://arxiv.org/html/2606.19544v1)

### Inferences
- 課題の型で推移が分かれる。「正解がある判定」(知識・推論・数学・コード)は judge の基礎能力の向上にそのまま連動して伸びた。「選好の判定」は人間同士の一致(κ / α で 0.5 前後)という天井があり、モデルを替えても伸びない。したがって MT-Bench 型の一致率でモデルの世代を比べても差は出ない。
- 2023 年の「80% 超で人間並み」という主張は取り下げられたのではなく、条件が明確化された。2026 年の文献の立場は「数字は正しいが、偶然補正なし・引き分け除外・実力差の大きい対という条件つき」である。
- 最前線の judge を選べば正しさの判定の κ は 0.85 前後に達するが、同じ世代でも judge の選択で 0.27〜0.875 と開く。「LLM judge の信頼性」という一般論は成り立たず、judge・課題・ルーブリックの組ごとに検証が要る。
- 能力向上が解決しない問題(同系統優遇、誤りの相関、leniency)は、生成側と judge 側が同じ世代・同じ系統のモデルになるほど深刻になる。これは引用文献からの推論。

### Gaps
- 2026 年後半(GPT-5.4 / Opus 4.6 / Gemini 3.1 より後のモデル)を judge として測った査読済みの大規模比較は見つけていない。本ノートの「最新」は 2026-03〜04 収集のデータである。
- 推論(thinking)を有効にした最前線 judge の体系的な比較は未確認(上記の研究は 7 モデルで推論を抑制)。
- 専門領域での世代間推移(同じ専門家データに 2023〜2026 のモデルを掛けた比較)は見つけていない。

## 6. 陪審・パネル(複数 judge の合議)は誤りを減らすか

### Takeaway
異なる系統の小型モデルを集めたパネル(PoLL)は単一の大型 judge より人間と一致し、同系統優遇を薄め、費用も下がる、という 2024 年の結果は再現されている。しかし 2025〜2026 年の研究は、judge 同士の誤りが強く相関しており、9 モデルのパネルが独立な 2 票分、32 モデルでも約 2 票分の情報しか持たないことを示した。合議は散らばる誤りを減らすが、共有された死角は減らさない。

### Cited Findings
- **PoLL**(Verga ら "Replacing Judges with Juries: Evaluating LLM Generations with a Panel of Diverse Models"、arXiv 2404.18796、2024-04、Cohere)。Command R・Claude 3 Haiku・GPT-3.5 の 3 系統。QA は多数決、Chatbot Arena は平均。【一次】 — [arXiv 2404.18796v1](https://arxiv.org/html/2404.18796v1)
  - 3 つの判定設定・6 データセットで、小型モデルのパネルが単一の大型 judge を上回り、系統が分かれているため intra-model bias が小さく、費用は 7〜8 分の 1(PoLL は入力 $1.25 / 出力 $4.25 per 1M トークン、GPT-4 Turbo は $10 / $30)。「すべての設定で最良の単一 judge は存在しないが、PoLL は一貫して良い」。
  - 人間との κ: Natural Questions で PoLL 0.763 に対し GPT-4 0.627、Command R 0.734、Haiku 0.749、GPT-3.5 0.726、Exact Match 0.651。TriviaQA 0.906、HotpotQA 0.867、Bamboogle 0.803。HotPotQA の multi-hop では PoLL 0.889 に対し GPT-3.5 単体が 0.910 で上回る。Chatbot Arena の順位では人間の Elo と Pearson 0.917 / Kendall τ 0.778。GPT-4 は GPT-4 系の変種を人間の順位より高く付けた。【二次】 — [Liner 要約](https://liner.com/review/replacing-judges-with-juries-evaluating-llm-generations-with-panel-diverse)、[alphaXiv](https://www.alphaxiv.org/abs/2404.18796)
  - 人間の注釈は Cohere の作業者による。対象は主に事実系 QA の正誤判定。
- **Kohli "Nine Judges, Two Effective Votes: Correlated Errors Undermine LLM Evaluation Panels"**(arXiv 2605.29800、2026-05)。7 系統 9 つの最前線 LLM、NLI の 3 データセット(各項目に人間の注釈 100 件)。【一次(ar5iv)】 — [arXiv 2605.29800](https://ar5iv.labs.arxiv.org/html/2605.29800)
  - Kish の有効標本サイズ n_eff = k / (1 + (k−1)φ̄) で測ると、9 judge は独立な約 2 票分。名目上の独立性の約 4 分の 3 が、同じ項目で同じ誤りをすることで失われる。
  - パネルの実際の正答率は、独立投票なら達成できる水準を 8〜22 ポイント下回る。**最良の単一 judge が、すべての条件でパネル全体と同等か上回る**。
  - 既存の安定した集約法は、正解を知っていてもこの差の最大 11% しか埋めない。プロンプトの変種・temperature・chain-of-thought・pairwise 選好(RewardBench)でも頑健。著者の結論: ボトルネックは集約アルゴリズムではなく judge の相関であり、パネルの拡大は真に独立な評価の代わりにならない。
- "How Many Humans Are 32 LLM Judges Worth?"(arXiv 2609.21277 v2、2026-09)。ChaosNLI の 3 課題で、32 judge のパネルでも二値誤りの有効票数は 1.971〜2.227、分布誤りの有効サイズは 2.304〜3.750。【一次】 — [arXiv 2609.21277v2](https://arxiv.org/html/2609.21277v2)
- "Blind to the Pivotal Vote"(arXiv 2608.06940、2026-08)は Kohli の枠組みを引き継ぎつつ、集計的な独立性指標は「少数の特定可能な問いに価値が集中する検証」を見落とすと指摘し、LLM 以外の信号を加える方向を探る。【一次】 — [arXiv 2608.06940](https://arxiv.org/html/2608.06940v1)
- 誤りの相関の下地: 両者が誤るとき 60% で同じ誤答(Kim ら、ICML 2025)。能力が上がるほど誤りが似る(Goel ら、ICML 2025)。【一次】 — [arXiv 2506.07962](https://arxiv.org/abs/2506.07962)、[arXiv 2502.04313v2](https://arxiv.org/html/2502.04313v2)
- 合議で直らない系統的な偏り: 14 モデルの検証で多数決は最悪誤差を 17.6% → 14.8% にするだけで TNR は 19.2%。誤ったフィードバックの約 4 分の 1 は、パネルの全検証者が見逃した。少数の拒否で不合格とする minority-veto(n=4)は最大絶対誤差 2.8%・TNR 30.9%、人手ラベルによる回帰補正は 1.2%。【二次】 — [emergentmind](https://www.emergentmind.com/topics/llm-judge-evaluation)、[Mnemoverse](https://mnemoverse.com/docs/research/evaluation/llm-as-judge-patterns)、【一次に近い】[NUS AICET](https://aicet.comp.nus.edu.sg/llm-as-a-judge-bias)
- judge 同士の一致は妥当性の証拠にならない: judge 群は人間の読み手との整合より内部での整合のほうがはるかに高い「まとまった評価集団」を成す(Xu ら "Beyond Surface Judgments"、2026)。【二次】 — [13Labs 解説](https://www.13labs.au/guides/ai-evals-how-to-know-output-is-right)
- JudgeBench(2024): multi-agent judge も評価対象に含まれ、難問で全カテゴリが苦戦した。【一次(要旨)】 — [arXiv 2410.12784](https://arxiv.org/abs/2410.12784)

### Inferences
- PoLL と Kohli は矛盾しない。PoLL が効くのは (a) 個々の judge が弱く誤りが散らばっている、(b) 単一 judge に同系統優遇がある、という状況で、対象は事実系 QA だった。Kohli が示すのは、最前線モデル同士では誤りが揃っており、合議しても最良の単一 judge を超えないという状況である。PoLL の結果でも、HotPotQA の multi-hop では単一の GPT-3.5 がパネルを上回っている。
- 合議の価値は「人数」ではなく「誤りの独立性」で決まる。独立性を足す手段として文献が示すのは、(1) 人間が検証した参照解答(No Free Labels)、(2) 人手ラベルによる較正・回帰補正(Jain ら)、(3) LLM 以外の信号(実行結果・試験など、Blind to the Pivotal Vote)、(4) 多数決ではなく拒否権型の集約(Jain ら)である。
- 「複数の LLM が合意した」ことを正しさの根拠として扱うのは、2026 年の文献に照らすと支持されない。judge 同士の高い一致は、共有された表層の手がかりへの収束でも生じる(arXiv 2603.11027)。

### Gaps
- Kohli と後続の研究は NLI と pairwise 選好で測っている。コードレビューや設計判断のような長い成果物の判定で、パネルの有効票数を測った研究は見つけていない。
- 討論型(debate)の multi-agent judge が単純な投票より誤りの相関を下げるかを、2026 年の最前線モデルで測った査読済み研究は今回の探索で確認していない。
- Kohli(2605.29800)、2609.21277、2608.06940、2606.19544 はいずれも 2026 年の arXiv プレプリントで、査読状況は未確認。Xu ら "Beyond Surface Judgments" は二次情報のみで一次論文を確認していない。
- 今回の探索で、取り上げた論文の撤回(retraction)は見つからなかった。確認できた重要な改訂は 3 件: Thakur ら(κ → Scott's π)、Bavaresco ら(結論の言い回しの緩和)、Krumdick ら(2026-09 に v4)。
