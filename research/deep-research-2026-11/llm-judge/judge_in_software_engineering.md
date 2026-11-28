# ソフトウェア工学における LLM-as-a-judge と AI コーディングエージェントの採点(2026-11-29 時点)

凡例: 【測定】= 論文・一次資料が報告する測定値。【公式文書】= 製品の公式ドキュメント・公式 changelog の記述(性能の主張ではなく仕様)。【ベンダー主張】= 提供元または競合ベンダーのブログ等で、独立の検証を確認していないもの。【二次】= 一次資料を開けず、二次資料・検索要約から得たもの。閲覧日はすべて 2026-11-29。

## 1. コードに対する LLM judge の研究は何を示しているか(実行なしの正しさ判定・レビュー品質・要求適合・文書・テスト・コミットメッセージ)

### Takeaway
「実行なしでコードの正しさを判定する」用途では、最良のモデルでも実行結果との一致は低〜中程度(GPT-4 級で κ 0.10〜0.21、2025 年の推論モデルの対比較で 80% 前後)にとどまり、テストの代替にはならないという結論が複数の独立研究で一致しています。一方、判定を「既知の指摘に当たったか」のような事実照合へ絞ると人間同士の一致に並び、総合点(1〜10 点)の採点は大きく劣ります。

### Cited Findings

**サーベイ・全体像**
- 【測定】He ら "LLM-as-a-Judge for Software Engineering: Literature Review, Vision, and the Road Ahead"(arXiv 2510.24367、2025-10、のち ACM TOSEM 掲載)は 42 件の一次研究をレビュー(2025-08-07 の DBLP 検索)。発表年は 2023 年に初出、2024 年 15 件、2025 年 8 月までに 26 件。対象の成果物は「生成コード 27 件」に偏り、コード要約 8、パッチ 5、テスト 3、要求文書 2、翻訳コード 2、システム仕様 1、ユーザーストーリー 1、バグ報告 1、脆弱性の説明 1、コミットメッセージ 1。コードレビューの区分は無く、リポジトリ規模・長文脈の評価は論じていない — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)
- 【測定】同サーベイが指摘する限界: 評価データが数百件規模と小さい(例: 450 件、420 件、363 件)。単一の正解ラベルを前提にし、評価者間の見解の幅を無視している。位置バイアス・冗長さバイアス・自己中心バイアス・補助情報が誘発するバイアス(solution fixation)。judge は単一モダリティで UML や GUI を直接見られない。意味を保つ改変やバックドア攻撃への耐性はほぼ未調査 — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)
- 【測定】同サーベイ内で結果が対立: コード要約について Wang ら(2025c)は従来指標が LLM judge を上回るとし、Wu ら(2024a)は逆を報告。コード翻訳では LLM judge が人の評点と Pearson 0.81(最良の従来指標 ChrF++ は 0.34)。コード実行ツールを judge に与えると一致が「42% 未満から約 72%」へ上がった(Findeis ら 2025) — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)
- 【測定】同サーベイの前身 "From Code to Courtroom"(arXiv 2503.02246、2025-03)は 16 件のレビューだった。半年で対象が 42 件に増えた — [arXiv 2503.02246](https://arxiv.org/html/2503.02246v1)

**実行なしのコード正しさ判定**
- 【測定】Crupi ら "On the Effectiveness of LLM-as-a-judge for Code Generation and Summarization"(arXiv 2507.16587、2025-07、IEEE TSE 採録・ICSE 2026 Journal-first)。8 モデルが Java 1,405 メソッド・Python 1,281 関数の正しさを判定。最良の GPT-4-turbo でも、テスト結果との Cohen's κ は Java 0.21・Python 0.10。Java では正しい実装の 72% を正しいと判定する一方、誤った実装の 50% を「正しい」と誤判定。Python では正しい実装を正しいと判定できたのは 46%、誤った実装の 35% を正しいと誤判定。意味が等価な書き換えで判定が Java 21%・Python 36% で反転。人が書いたコードを全 judge が過小評価(効果量大)。著者の結論は「コード生成では LLM judge はテストの信頼できる代替ではない」 — [arXiv 2507.16587v1](https://arxiv.org/html/2507.16587v1)
- 【測定】CodeJudgeBench(Jiang ら、arXiv 2507.10535、2025-07、ACL 2026 採録)。4,260 組の対比較、26 モデル。最良の Gemini-2.5-Pro の正答率はコード生成 81.98・コード修復 84.93・テスト生成 79.46(平均 82.12)。最下位は平均 52.92(AceCodeRM-7B)で偶然水準に近い。正解を A/B どちらに置くかで正答率が最大 14% 変動。点数づけ(pointwise)は約 50% が引き分けになり、正しく判定できた割合は QwQ-32B で 46.09%(同モデルの対比較は 76.89)。judge 専用に微調整したモデルは汎用の推論モデルを上回らない。候補コードを書いたモデルによって judge の成績が大きく変わる — [arXiv 2507.10535v2](https://arxiv.org/html/2507.10535v2)、[ACL Anthology 2026.acl-long.888](https://aclanthology.org/2026.acl-long.888/)
- 【測定】SE-Jury(初版の名称は SWE-Judge。arXiv 2505.20854、2025-05、ASE 2025)。5 つの評価戦略を judge とし、動的に組を選んでアンサンブルする。バックボーンは GPT-4o mini。人の評点との相関(Kendall τ / Spearman rs): CoNaLa 60.0/66.9、Card2Code 76.9/83.7、APR-Assess 76.2/76.2、Summary-Assess 33.2/41.5。Cohen's κ(judge 対 人 / 人 対 人): CoNaLa 16.7 / 25.7、Card2Code 41.9 / 30.5、Summary-Assess 1.9 / 15.5。既存指標に対する改善は平均 29.6%〜140.8%。コード要約では人との差が大きく残る。組の選定にデータセットごと 20 件の人手ラベルが要る — [arXiv 2505.20854v2](https://arxiv.org/html/2505.20854v2)
- 【測定】Agent-as-a-Judge の論文内の基準値として、単発の LLM-as-a-Judge が要件充足を判定したときの人の合意との一致は 60.38%〜84.15%(下記 2 節) — [arXiv 2410.10934v2](https://arxiv.org/html/2410.10934v2)

**自然言語の要求・受け入れ条件への適合判定**
- 【測定】Jin & Chen "Uncovering Systematic Failures of LLMs in Verifying Code Against Natural Language Specifications"(arXiv 2508.12358、2025-08、ASE'25。Springer の Automated Software Engineering 誌に "Are LLMs reliable code reviewers? systematic overcorrection in requirement conformance judgement" として掲載)。HumanEval・MBPP・QuixBugs の 700 件超。**正しいコード**を「要求に適合」と認めた割合(RCRR)は、単純な指示で GPT-4o 52.4/63.7/62.5%、Gemini-2.0-flash 59.1/66.5/72.5%、Claude-3.5-sonnet 78.0/56.9/80.0%。つまり正しいコードの 2〜5 割を不適合と誤判定する。説明と修正案を求める 3 段のプロンプトにすると GPT-4o は 11.0/30.9/30.0% まで悪化(過剰修正バイアス)。修正の段を除いた「挙動比較」プロンプトで GPT-4o は 85.4/68.9/90.0% まで回復したが、改善は一様ではなく、モデルとデータセットによっては悪化した — [arXiv 2508.12358](https://arxiv.org/html/2508.12358)、[Springer](https://link.springer.com/article/10.1007/s10515-026-00638-5)

**コードレビューの品質判定**
- 【測定】SWR-Bench(Zeng ら、arXiv 2509.01494、2025-09、PACM SE / FSE 掲載)。Python 12 プロジェクトの検証済み PR 1,000 件(変更あり 500・指摘なし 500)。judge を「正解の変更項目に当たったか」の事実照合に限定した場合、人の選好との κ は 52.8〜62.0 で、人同士(56.3〜62.6)と同水準。1〜10 点の総合採点をさせた judge は κ 31.0〜44.9、BLEU は −35〜−41。評価対象のレビューツール自体は最良でも F1 19.38%(適合率 16.65%)。偽陽性 100 件の原因は文脈理解の不足 48%、変更への過敏 17%、曖昧で実行できない指摘 16%、ドメイン知識の不足 13% — [arXiv 2509.01494](https://arxiv.org/html/2509.01494)
- 【測定】c-CRAB "Code Review Agent Benchmark"(Zhang ら、NUS・SonarSource ほか、arXiv 2603.23448、2026-03)。LLM judge は「プロンプト設計と固有のランダム性に敏感」で、修正内容が異なる 2 つのレビューを同じ指摘と見なした例を挙げ、人のレビューコメントを実行可能なテストへ変換して採点する方式を採る。184 PR・234 テスト。通過率は Claude Code 32.1%、Devin 24.8%、PR-Agent 23.1%、Codex 20.1%。どれか 1 つでも通したテストは 41.5% — [arXiv 2603.23448v2](https://arxiv.org/html/2603.23448v2)
- 【二次】2026 年のレビューコメント整形パイプラインの論文(arXiv 2607.09524)は、礼節・種別の判定で人との κ がほぼ完全、明瞭さは重みなし κ 0.64 と報告(検索要約による。原文未確認) — [arXiv 2607.09524](https://arxiv.org/pdf/2607.09524)
- 【二次】Atlassian の RovoDev Code Reviewer の論文は、人のコメントとの意味的類似の測定に LLM judge を使い、コメントによるコード解決率が 38.70%(人のコメントは 44.45%、2025-07 の 1 週間)と報告(検索要約による) — [ACM DL 10.1145/3786583.3786851](https://dl.acm.org/doi/10.1145/3786583.3786851)

**成果物のアノテーション・コミットメッセージ・コード要約**
- 【測定】Ahmed ら "Can LLMs Replace Manual Annotation of Software Engineering Artifacts?"(arXiv 2408.05534、MSR 2025)。6 モデル × 10 のアノテーション課題(既存 5 データセット)。一部の課題では、人とモデルの一致が人同士の一致に並ぶ(例: 識別子名と値の整合の判定で人同士 0.52、人とモデル 0.49)。モデル同士の一致は、人とモデルの一致の予測に使える(Spearman 0.65)。モデルの確信度で、人を要しない標本を選べる。課題によって適否が分かれ、事前の確認が要る — [arXiv 2408.05534](https://arxiv.org/html/2408.05534v2)
- 【測定】Crupi ら(同上)のコード要約: GPT-4 と人の中央値との Krippendorff's α は、内容の十分さ Java 0.58・Python 0.63(人同士は 0.81・0.69)、簡潔さ 0.40・0.36、流暢さ 0.29・0.44。GPT-3.5 は 0.18・0.17 — [arXiv 2507.16587v1](https://arxiv.org/html/2507.16587v1)
- 【二次】"Evaluating Generated Commit Messages with Large Language Models"(arXiv 2507.10906、2025-07)は、コミットメッセージの What / Why の次元で LLM 評価器と人の相関が人同士の評定者間信頼性に近づくと報告。"An Empirical Study on Commit Message Generation using LLMs via In-Context Learning"(arXiv 2502.18904、2025-02)は、自動指標のうち LLM ベースの評価が人の評価と最も強く相関すると報告(いずれも検索要約による。数値は原文未確認) — [arXiv 2507.10906](https://arxiv.org/html/2507.10906)、[arXiv 2502.18904](https://arxiv.org/html/2502.18904v1)

### Inferences
- 判定の形式が成績を左右する。「事実照合(当たったか)」「対比較」「二値」は比較的安定し、「総合点」「点数づけ」は不安定(SWR-Bench の κ 52.8〜62.0 対 31.0〜44.9、CodeJudgeBench の対比較 76.89 対 点数づけ 46.09 から)。
- 誤りの向きは一方向ではない。Crupi らでは誤ったコードを通す偽陽性(Java 50%)が、Jin & Chen では正しいコードを落とす偽陰性(22〜48%、悪いプロンプトで最大 89%)が支配的。ゲートとして使う場合、偽陽性は欠陥の流出、偽陰性は手戻りと不信を生むので、両方を別々に測る必要がある。
- 「説明させ、修正案も出させる」という一般に良いとされるプロンプトの工夫が、要求適合の判定では逆効果になり得る(Jin & Chen)。
- 研究の多くは関数単位・競技プログラミング系のデータで測っており、実務の PR(複数ファイル・既存コードとの整合)での成績を直接示すものは少ない。

### Gaps
- **テストの十分さ(test adequacy)を LLM judge が判定する精度**について、人または変異解析との一致を測った一次研究は見つからなかった(He らのサーベイで「テスト」を扱う研究は 3 件のみ。CodeJudgeBench のテスト生成課題は「どちらのテストが正しいか」の対比較であり、十分さの判定ではない)。
- **PR の説明文の品質**、**文書と仕様・コードの整合**の判定について、人との一致を数値で示す一次研究は確認できなかった。
- ICE-Score・CodeJudge(2024)の原論文の数値は今回開いていない(SE-Jury が ICE-Score を最良の基準手法として上回ったという間接の記述のみ)。
- "Bias in the Loop: Auditing LLM-as-a-Judge for Software Engineering"(arXiv 2604.16790、2026-04-21、Zhao・Esmaeili・Fard)は PDF 本文を抽出できず、定量の結果は未確認 — [arXiv 2604.16790](https://arxiv.org/pdf/2604.16790)
- 2026 年後半の最新モデル(GPT-5 系・Gemini 3 系・Claude 4.5 以降)で Crupi らや Jin & Chen の実験を再現した結果は見つからなかった。上の数値の多くは 2024〜2025 年前半のモデルによる。

## 2. AI コーディングエージェントはどう採点されているか(実行テスト・LLM / エージェント judge・ルーブリック・Stanford CS329Z)

### Takeaway
コーディングエージェントの最終判定は今も実行テスト(SWE-bench 方式)が主で、LLM judge はコード品質や経過(トランスクリプト)のルーブリック採点という補助の位置にあります。判定者にツールを持たせる Agent-as-a-Judge は、単発の LLM judge(人の合意との一致 60〜84%)を 84〜92% へ引き上げましたが、テストなしのパッチ検証は最新モデルでも正答率 7 割台です。

### Cited Findings

**Agent-as-a-Judge**
- 【測定】Zhuge ら "Agent-as-a-Judge: Evaluate Agents with Agents"(arXiv 2410.10934、2024-10、ICML 2025)。DevAI は 55 課題・365 要件・125 の選好。3 名の人間評価者の合意との一致率(black-box / gray-box)は、Agent-as-a-Judge が MetaGPT 88.52% / 92.07%、GPT-Pilot 83.88% / 86.61%、OpenHands 90.44% / 90.16%。LLM-as-a-Judge は MetaGPT 84.15% / 68.86%、GPT-Pilot 65.30% / 71.85%、OpenHands 60.38% / 70.76% — [arXiv 2410.10934v2](https://arxiv.org/html/2410.10934v2)
- 【測定】同論文: 人間の評価者同士の不一致は対で約 10%〜30%。多数決と合意の差は約 6.01%。費用と時間は Agent-as-a-Judge が 30.58 ドル・118.43 分、LLM-as-a-Judge が 29.63 ドル・10.99 分、人間は 86.5 時間(時給 15 ドルで約 1,297.50 ドル)。Agent-as-a-Judge は人間の費用の 2.29%・時間の 2.36% — [arXiv 2410.10934v2](https://arxiv.org/html/2410.10934v2)
- 【測定】同論文の限界: 記憶モジュールは初期の誤判定が伝播して有害、計画モジュールは不安定。人間の合意は 3 名だけで絶対の正解ではない。gray-box の結果は、実務ではほぼ入手できない手作業収集の軌跡に依存する。なお本文は OpenHands で 92.07% と書くが、表では 92.07% は MetaGPT の値で、OpenHands は 90.16%(論文内の不整合) — [arXiv 2410.10934v2](https://arxiv.org/html/2410.10934v2)
- 【測定】ICML 2025 の要約は「従来の LLM-as-a-Judge の一致率 70% に対し 90%」と表現 — [ICML 2025 poster](https://icml.cc/virtual/2025/poster/45485)

**実行なしのパッチ検証(SWE-bench 系)**
- 【測定】R4P "Scalable Supervision for Software Agents via Patch Reasoning"(Xu ら、CUHK-Shenzhen・ByteDance、arXiv 2510.22775、初版 2025-10、v2 2026-08-26)。テスト・正解パッチ・軌跡・サンドボックスなしで SWE-bench Verified のパッチの正否を判定。正答率 / F1: GPT-5 76.2 / 62.4、Gemini-3.1-Pro 73.8 / 56.5、Gemini-2.5-Pro 72.7 / 56.6、R4P-32B 72.2 / 63.3、Claude-4.5-Sonnet 71.6 / 62.4、o3 71.5 / 57.4、Claude-4-Sonnet 68.4 / 50.0、GPT-4o 61.2 / 43.0。検証は 1 件あたり 1 秒未満(テスト実行は 64 コアのサーバで約 50 秒)。32 回の標本で多数決から外れなかったパッチは 88.8%。Python 中心で、訓練自体が良質なテスト済みパッチに依存するため「良いテストの代替ではない」と著者が明記 — [arXiv 2510.22775](https://arxiv.org/html/2510.22775)
- 【測定】Yadavally ら "Large Language Model Critics for Execution-Free Evaluation of Code Changes"(AWS AI Labs、arXiv 2501.16655、2025-01)。**正解のテストパッチを参照として与えた**場合、claude-3-opus の critic は SWE-bench-Lite(300 件)でテスト単位の合否予測 F1 91.6%・正答率 84.8%、ビルド全体の合否予測 F1 82.1%・正答率 71.4%。参照なし(課題文のみ)の基準手法はビルド合否 F1 47.0〜49.6% にとどまる。クラスの偏りにより、テスト単位ではランダムでも正答率 75% になる — [arXiv 2501.16655](https://arxiv.org/html/2501.16655)
- 【二次】"Agentic Code Reasoning"(arXiv 2603.01896、2026-03)は、正解パッチに照らしてテストを実行せずパッチを検証する LLM 検証器を評価し、強い成績は fail-to-pass のテストパッチが手に入ることに依存すると記す(検索要約による) — [arXiv 2603.01896](https://arxiv.org/pdf/2603.01896)
- 【二次】"Fixing, Breaking, or Faking It? An Execution-Calibrated Evaluation of LLM Vulnerability Patching ... and the Limits of LLM-as-Judge"(J. Cybersecurity and Privacy 6(5):153、2026)。脆弱性パッチの機能的な正しさについて、LLM judge 同士の一致は κ=0.75 だが、実行結果との一致は κ≤0.26。「judge 同士の一致は信頼性を測るが妥当性は測らない」「judge はモデルの順位づけには使えるが正しさの率の定量には使えない」と結論(MDPI の本文は 403 で開けず、文献レビューの表と検索要約による) — [MDPI](https://www.mdpi.com/2624-800X/6/5/153)、[二次の文献レビュー](https://scispace.com/ai-agent-seo/page-files/literature-review-avr-oracles-0baad71o.pdf)
- 【ベンダー主張】Faros AI のブログは、実行なしの judge がベンチマークのテストが落とすパッチに高い点を付けた例と、OpenAI の監査が SWE-Bench Pro の課題の約 30% を不良(主に隠しテストが課題文より厳しい)と見積もったことを伝える。正解側のテスト自体が食い違いの源になり得る — [Faros AI](https://www.faros.ai/blog/openai-swe-bench-pro-audit)

**ルーブリック・採点者の種類(Anthropic の指針)**
- 【公式文書】Anthropic "Demystifying evals for AI agents"(2026-01-09、Grace・Hadfield・Olivares・De Jonghe)。採点者を 3 種に分ける: コードベース(文字列照合・二値テスト・静的解析・結果とツール呼び出しの検証・トランスクリプト解析。速く安く再現可能だが妥当な変種に脆い)、モデルベース(ルーブリック採点・自然言語の表明・対比較・参照ベース・複数 judge の合議。柔軟だが非決定的で費用が高く、人との較正が要る)、人間(専門家のレビュー・抜き取り・A/B。基準となる品質だが遅く高い) — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 【公式文書】同記事のコーディングエージェント向けの記述: 決定的な採点が自然(「コードは動くか、テストは通るか」)。SWE-bench Verified は「失敗していたテストを直し、既存のテストを壊さない場合にのみ合格」。典型の構成は、正しさに単体テスト、コード品質に LLM ルーブリック、静的解析(lint・型・セキュリティ)、ツール利用の評価にトランスクリプト採点。「エージェントがたどった経路ではなく、生み出したものを採点するほうがよいことが多い」 — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 【公式文書】同記事: pass@k(k 回のうち 1 回でも成功)と pass^k(k 回すべて成功)を区別する。1 回の成功率 75% なら pass^3 は約 42% — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

**Stanford CS329Z**
- 【公式文書】CS 329Z "Engineering AI Agents"(Stanford、2026 年秋学期、2026-09-23〜12-02。講師は Diyi Yang・Michael Ryan・John Yang)。公式サイトの日程には 2026-11-11(水)に "LLM-as-Judge & Evaluation Infrastructure" があり、内容は「3 種の採点者、judge プロンプトの設計、既知のバイアス、対比較と点数づけ、非決定性の指標(pass@k 対 pass^k)、ハーネスの設計、Anthropic の 8 段のロードマップ」。読み物は Grace ら "Demystifying Evals for AI Agents"(Anthropic 2026)、Zheng ら "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena"(NeurIPS 2023)、Ryan ら "AutoMetrics"(ICLR 2026)、追加で Zhu ら "AutoLibra"(ICLR 2026)。スライド(lecture15.pdf)と動画へのリンクが公開されている — [cs329z.stanford.edu](https://cs329z.stanford.edu/)、[スライド](https://web.stanford.edu/class/cs329z/slides/lecture15.pdf)、[動画](https://youtu.be/J61-q-mk9y0)
- 【二次】Stanford Online の動画の題名として "LLM-as-a-Judge: How to Grade AI Agents | Stanford CS329Z Lecture 13 with John Yang" が、2026-11-28 付の第三者のダイジェストに新着として載っている — [GitHub issue のダイジェスト](https://github.com/TanayPratapSingh/ml-interview-prep/issues/46)
- 【公式文書】同コースの前後の回: 2026-11-04 "Evaluation Fundamentals & Benchmark Design"(4 部の評価の枠組み・ベンチマーク設計・信頼性)、2026-10-26 ゲスト講義 Terminal-Bench(Laude Institute)、2026-11-16 ゲスト講義 SWE-bench(Carlos Jimenez・Alexander Wettig、"coding evaluations の進化")、2026-11-30 "Coding & Software Agents"(SWE-agent・Claude Code・OpenHands) — [cs329z.stanford.edu](https://cs329z.stanford.edu/)
- 【二次】コースの資料は「報酬の種類と LM-as-a-judge を 3 回の講義で徹底的に扱う」とし、課題 2 はコードベースの採点者と最低 1 つの LLM-as-judge 評価を含む評価スイートの設計を求める(検索要約による) — [cs329z.stanford.edu](https://cs329z.stanford.edu/)

### Inferences
- CS329Z の該当回は、公式サイトのスライドのファイル名では lecture15、動画の題名では Lecture 13 と番号が食い違う。ゲスト講義や対談を数えない通し番号の差と思われるが、確認はできていない。内容の骨格は Anthropic の 2026-01 の記事(3 種の採点者・pass@k / pass^k・8 段のロードマップ)に沿っており、同記事が教育の場でも標準的な参照になっている。
- 「テストなしのパッチ検証」は、2026 年 8 月時点の最上位モデル(GPT-5・Gemini-3.1-Pro)でも正答率 74〜76%、F1 56〜62 である。約 4 件に 1 件を誤る判定者を、単独で合否の最終審に置く根拠は現時点の研究には無い。
- 一方で、正解のテストや正解パッチを参照に与えると成績は大きく上がる(F1 47〜50% → 82〜92%)。judge の実力は「何を参照として与えるか」に強く依存する。受け入れ条件を実行可能な形(テスト)で与えられるなら、judge に読ませるより実行するほうが確実である。
- Agent-as-a-Judge の 90% は「3 名の合意」との一致であり、個々の人同士が 10〜30% 食い違う課題での値である。人ひとりの判定と同等以上の水準という読み方は成り立つが、DevAI の成果物は数百行規模であり、大規模リポジトリへ外挿する根拠は無い。

### Gaps
- CS329Z のスライド(lecture15.pdf)は 10MB を超えて取得できず、動画も視聴していない。講義内の具体の数値・事例・John Yang 個人の主張は未確認。日程表にある骨子だけを記した。
- "An Empirical Study of Automating Agent Evaluation"(arXiv 2605.11378、2026-05)は PDF の大きさの上限で取得できず、内容は未確認 — [arXiv 2605.11378](https://arxiv.org/pdf/2605.11378)
- SWE-Cycle(arXiv 2605.13139)は、ASE 2025 の SE-Jury とは別の「SWE-Judge」を使い、946 件の人手アノテーションで信頼性を確かめたとあるが、一致の数値は確認していない — [arXiv 2605.13139](https://arxiv.org/pdf/2605.13139)
- SWE-bench Verified 等の公式リーダーボードが、LLM judge を合否に用いている例は確認していない(確認できた範囲では実行テストのみ)。

## 3. 人間の開発者・実行結果との一致の測定値と、judge が失敗する場所

### Takeaway
測定値を横に並べると、LLM judge は「順位づけ」「人同士でも割れる主観的な品質」「狭い事実照合」では人並みに達する一方、「機能的な正しさの絶対判定」では実行結果との κ が 0.1〜0.26 にとどまります。失敗は、文脈の不足・表面の違いへの過敏・提示順・生成元モデルへの依存・過剰修正に集中しています。

### Cited Findings

**一致の測定値(一覧)**

| 課題 | 判定者 | 基準 | 値 | 年 | 出典 |
|---|---|---|---|---|---|
| 関数の正しさ(実行なし) | GPT-4-turbo | テスト結果 | κ 0.21(Java)/ 0.10(Python) | 2025 | [Crupi ら](https://arxiv.org/html/2507.16587v1) |
| 脆弱性パッチの機能的正しさ | LLM judge 2 種 | 実行結果 | κ≤0.26(judge 同士は 0.75)【二次】 | 2026 | [MDPI](https://www.mdpi.com/2624-800X/6/5/153) |
| 正誤の対比較(生成・修復・テスト) | Gemini-2.5-Pro | 実行で確定した正解 | 正答率 79.46〜84.93% | 2025 | [CodeJudgeBench](https://arxiv.org/html/2507.10535v2) |
| SWE-bench Verified のパッチ検証 | GPT-5 ほか | テスト結果 | 正答率 61.2〜76.2%、F1 43.0〜63.3 | 2025〜2026 | [R4P](https://arxiv.org/html/2510.22775) |
| 正しいコードの要求適合の認定 | GPT-4o・Gemini-2.0-flash・Claude-3.5-sonnet | 正解(適合) | 52.4〜80.0%(3 段プロンプトで 11.0〜75.0%) | 2025 | [Jin & Chen](https://arxiv.org/html/2508.12358) |
| 要件の充足(AI 開発課題) | LLM judge / Agent judge | 3 名の合意 | 60.38〜84.15% / 83.88〜92.07% | 2024 | [Zhuge ら](https://arxiv.org/html/2410.10934v2) |
| コード生成の評点 | SE-Jury(GPT-4o mini) | 人の注釈 | κ 16.7〜41.9(人同士 25.7〜30.5) | 2025 | [SE-Jury](https://arxiv.org/html/2505.20854v2) |
| コード要約の評点 | SE-Jury / GPT-4 | 人の注釈 | κ 1.9(人同士 15.5)/ α 0.58〜0.63(人同士 0.69〜0.81) | 2025 | [SE-Jury](https://arxiv.org/html/2505.20854v2)、[Crupi ら](https://arxiv.org/html/2507.16587v1) |
| レビューが既知の指摘に当たったか | LLM-Hit-Judge | 人の選好 | κ 52.8〜62.0(人同士 56.3〜62.6) | 2025 | [SWR-Bench](https://arxiv.org/html/2509.01494) |
| レビューの総合点(1〜10) | LLM-Score-Judge | 人の選好 | κ 31.0〜44.9 | 2025 | [SWR-Bench](https://arxiv.org/html/2509.01494) |
| 識別子名と値の整合 | 6 モデル | 人の注釈 | 0.49(人同士 0.52) | 2024〜2025 | [Ahmed ら](https://arxiv.org/html/2408.05534v2) |

**失敗の型**
- 【測定】表面の違いへの過敏: 意味が等価な書き換えで GPT-4 の判定が Java 21%・Python 36% 反転(Crupi ら)。変数名・誤導するコメント・応答の順序の変更で全モデルが不安定(CodeJudgeBench) — [arXiv 2507.16587v1](https://arxiv.org/html/2507.16587v1)、[arXiv 2507.10535v2](https://arxiv.org/html/2507.10535v2)
- 【測定】位置バイアス: 対比較で正解の位置を入れ替えると正答率が最大 14% 変動。RM-R1 32B と Claude 3.7 は一貫して後ろの応答を好む。Gemini-2.5-Pro の偏りが最小 — [arXiv 2507.10535v2](https://arxiv.org/html/2507.10535v2)
- 【測定】生成元への依存: 候補コードを書いたモデルによって judge の成績が大きく変わる(CodeJudgeBench)。全 judge が人の書いたコードを過小評価し、GPT-4 は自分のコードをわずかに過大評価する(有意だが効果量は無視できる程度。Crupi ら) — [arXiv 2507.10535v2](https://arxiv.org/html/2507.10535v2)、[arXiv 2507.16587v1](https://arxiv.org/html/2507.16587v1)
- 【測定】過剰修正: 説明と修正案を求めると、正しいコードを不適合とする誤判定が 20〜40 ポイント増える — [arXiv 2508.12358](https://arxiv.org/html/2508.12358)
- 【測定】文脈・リポジトリ水準の理解の不足: レビューツールの偽陽性の 48% は文脈理解の不足、13% はドメイン知識の不足。指摘すべき項目が多い PR ほど再現率が急落。開発者の意図・コードの文脈・ドメイン知識に弱い(SWR-Bench)。レビューツールは堅牢性とテストを人より強調し、設計・文書・保守性を取りこぼす。著者はリポジトリ固有の文脈の欠如を一因に挙げる(c-CRAB) — [arXiv 2509.01494](https://arxiv.org/html/2509.01494)、[arXiv 2603.23448v2](https://arxiv.org/html/2603.23448v2)
- 【測定】judge 同士の一致は妥当性の証拠にならない(κ 0.75 対 実行との κ≤0.26)【二次】 — [MDPI](https://www.mdpi.com/2624-800X/6/5/153)
- 【測定】テストなしの検証はリポジトリの呼び出しグラフと依存を網羅的にたどる必要があり、検証が生成と同程度に遅くなる、と R4P の著者は論じる — [arXiv 2510.22775](https://arxiv.org/html/2510.22775)
- 【測定】誤判定の伝播: Agent-as-a-Judge の記憶モジュールは、初期の判定の誤りが後続へ伝わり有害だった — [arXiv 2410.10934v2](https://arxiv.org/html/2410.10934v2)
- 【公式文書】Anthropic は自社の Code Review について「AI を使っており、バグ・脆弱性その他の問題を見逃すことがある。指摘が無いことは、コードに誤りが無いことや安全であることを意味しない」と明記。レビューは差分と周辺のコードを読むだけで、コードのビルドも実行もしない — [Claude Code Docs: Code Review](https://code.claude.com/docs/en/code-review)
- 【測定】セキュリティ面: He らのサーベイは、judge へのプロンプトインジェクションは研究されているが、意味を保つ改変やバックドア攻撃はほぼ未調査とする — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)

### Inferences
- 「人との一致」と「実行結果との一致」は別物として扱う必要がある。前者が高い課題(要約・レビューの有用性)は正解が人の判断そのものであり、後者(機能的な正しさ)では judge は一貫して弱い。機能的な正しさを judge の一致率だけで保証する設計は、現時点の測定では支えられない。
- 単純な一致率は偏ったデータで高く出る(Yadavally らではランダムでも 75%)。judge の評価は κ か、偽陽性率・偽陰性率の対で読むべきである。
- 単一モデルの judge を複数並べても、同じ死角を共有する限り妥当性は上がらない(judge 同士 κ 0.75 対 実行 κ≤0.26)。独立性は、別の情報源(実行・静的解析・人)から得る必要がある。
- 2025 年の推論モデルは非推論モデルを明確に上回る(CodeJudgeBench)ので、古い数値(GPT-4-turbo の κ 0.1〜0.2)は現在のモデルの下限とみるのが妥当だが、最上位でも 8 割前後で頭打ちである。

### Gaps
- セキュリティの欠陥(脆弱性の有無)を LLM judge が判定する精度そのものを、最新モデルで測った一次の数値は今回確認できていない(脆弱性**パッチ**の正しさの κ≤0.26 は二次)。
- 長文脈(数万〜数十万トークンの差分・複数リポジトリ)での judge の劣化を定量した SE 分野の研究は見つからなかった。He らのサーベイも論じていない。
- 人間の開発者(現場のレビュアー)と LLM judge の「マージ可否」の判定の一致を、産業の実データで測った独立研究は確認できなかった。

## 4. 産業での実務: LLM の判定をゲートやチェックに使う製品と CI 統合。どれがマージを止められるか

### Takeaway
2026 年 11 月時点で、主要な AI レビュー製品の既定は「助言(コメント)」で、LLM の判定がマージを止める・承認に数えられる機能は、いずれも明示の有効化(オプトイン)と GitHub 側の必須チェック・必須承認の設定を要します。2026 年 9 月以降、GitHub Copilot と Anthropic が「AI の承認を必須承認に数える」機能をプレビューまたはベータで出しており、境界は動いています。

### Cited Findings

**AI コードレビュー製品**
- 【公式文書】Claude Code Review(Team・Enterprise プラン): 結果はインラインコメント・要約・"Claude Code Review" という名の check run として出る。「レビュー単体では、プルリクエストを承認もブロックもしない」「check run は失敗として完了しない」。既定では正しさ(本番を壊すバグ)に絞り、書式やテストカバレッジの不足は指摘しない。複数のエージェントが並列に探し、検証の段が偽陽性を落とす 4 段(Find → Verify → Rank → Post)。指示は `REVIEW.md` を既定ブランチから読み、PR 自身の変更からは決して読まない — [Claude Code Docs: Code Review](https://code.claude.com/docs/en/code-review)
- 【公式文書】Claude Approvals(公開ベータ、Team・Enterprise、Claude Ship の一部): リポジトリの方針ファイル `.claude/approvals.yml` で、パスごとに必要な人数と「Claude が承認してよい場所」を定める。規則の条件は PR の事実(変更行数・作成者・対象ブランチ)と**分類器の答え(変更のリスクなどについてのモデルの判断)**を読める。条件は CI の結果を読めないので「CI は GitHub の独立の必須チェックとして残すこと」。"Claude Approvals" チェックがマージを止めるのは、GitHub でそれを必須チェックにした場合だけで、observe mode では通常止めない。GitHub のブランチ規則が 1 件の承認を求める場合、Claude の承認レビューがその 1 件になり得る。`claude: approves` の規則はそれだけでは Code Review を起動しないため「何もレビューしていない変更を Claude が承認し得る」。`seats: 0` では bot が書いた PR が誰も見ないままマージされ得る、と文書自身が警告 — [Claude Code Docs: Claude Approvals](https://code.claude.com/docs/en/approvals.md)
- 【公式文書】GitHub Copilot code review(GitHub Changelog 2026-09-01、公開プレビュー): すべての Copilot レビューが概要コメントに「承認の評価」を含むようになった。「既定では Copilot はプルリクエストを承認しない」。管理者が有効にすると、Copilot の承認がリポジトリの必須承認の規則に数えられる。「承認の評価だけではマージ要件に数えられない」。エンタープライズ・組織・リポジトリの各水準で制御でき、リポジトリでは Copilot が承認してよいファイルパスを限定できる。承認後に push があれば、人の承認と同じく取り消される — [GitHub Changelog 2026-09-01](https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/)
- 【公式文書】GitHub のルールセットの文書: 帰属の無い Copilot 作成の PR には、設定より 1 件多い承認が求められる(検索要約による) — [GitHub Docs: Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- 【公式文書】CodeRabbit: Request Changes Workflow は既定で無効。`.coderabbit.yaml` の `reviews.request_changes_workflow` で有効にすると、実行可能なインラインコメントがあれば「変更を要求」し、要件が満たされると PR を承認する。承認の条件は、最新コミットのレビュー完了・必須スレッドの解決・Pre-Merge Check の失敗なし。Pre-Merge Checks(自然言語で書くカスタムのチェック)は `error` に設定するとワークフロー有効時にマージを止め、既定の `warning` は止めない。承認は PR をマージせず、Git プロバイダの他のマージ要件は引き続き適用される。新しい changelog では、重大度のしきい値つきの "CodeRabbit Security" チェックを公開し、GitHub で必須にしてマージを止められる(検索要約による公式文書の内容) — [CodeRabbit Docs: Request Changes Workflow](https://docs.coderabbit.ai/pr-reviews/request-changes-workflow)、[Automatic approvals](https://docs.coderabbit.ai/pr-reviews/automatic-approvals)、[Pre-merge checks](https://docs.coderabbit.ai/pr-reviews/pre-merge-checks)
- 【ベンダー主張】Codacy のブログ(競合の比較記事、2026)は「ほとんどの AI レビューツールは安全にマージを止められない」と主張し、Greptile は任意の `statusCheck`(既定 false)でコメントの代わりに GitHub の status check を出せると記す。Azure Repos では、AI レビュアーが出す status とジャンル・名前が一致する status check をブランチポリシーが必須にした場合にだけマージを止められる、という解説もある(いずれも利害のある二次情報) — [Codacy Blog](https://blog.codacy.com/ai-code-review-tools-compared-2026-why-most-cant-safely-block-a-merge-and-what-code-governance-fixes)、[DEV Community](https://dev.to/emilreiter/azure-repos-merge-gating-for-ai-reviewers-the-status-check-policy-1adj)

**評価駆動開発のツール(LLM アプリの出力を CI で採点する)**
- 【公式文書】promptfoo: `llm-rubric` は「カスタムの基準・ルーブリックに照らして LLM が出力を評価する」汎用の採点器。公式の GitHub Action には、成功率が指定の百分率を下回るとジョブを失敗させる `fail-on-threshold` がある。CLI でも `promptfoo eval --fail-on-error` などで CI を落とせる(検索要約による公式文書の内容) — [promptfoo: CI/CD](https://promptfoo.dev/docs/integrations/ci-cd/)、[promptfoo: model-graded](https://promptfoo.dev/docs/configuration/expected-outputs/model-graded)、[promptfoo-action](https://github.com/typpo/promptfoo-action)
- 【ベンダー主張】Braintrust は、評価ファイル・GitHub Actions のワークフロー・基準の実験・しきい値の方針による CI の構成を自社記事で解説(要約のみ確認) — [Braintrust](https://www.braintrust.dev/articles/llm-eval-pipeline-github-actions)
- 【公式文書】Anthropic の指針は、評価の構築順として「決定的な採点者を優先し、必要なところで LLM 採点者を使い、人間の採点者は慎重に使う」とする(8 段のロードマップの第 5 段) — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

**マージを止められるか(確認できた範囲の整理)**

| 製品・機能 | 既定の動作 | LLM の判定がマージを止める / 承認に数えられる条件 | 状態(2026-11) | 出典 |
|---|---|---|---|---|
| Claude Code Review | コメントと、失敗にならない check run | 単体では不可 | 提供中(Team・Enterprise) | [docs](https://code.claude.com/docs/en/code-review) |
| Claude Approvals | observe mode では表示のみ | 方針ファイルで許可し、GitHub でチェックを必須にした場合。Claude の承認が必須承認の 1 件になり得る | 公開ベータ | [docs](https://code.claude.com/docs/en/approvals.md) |
| GitHub Copilot code review | コメントと承認の評価(情報のみ) | 管理者が承認を有効にした場合、必須承認に数えられる。パスで限定できる | 公開プレビュー(2026-09-01〜) | [changelog](https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/) |
| CodeRabbit | コメント | Request Changes Workflow を有効にし、Pre-Merge Check を `error` にした場合。または Security チェックを GitHub で必須にした場合 | 提供中 | [docs](https://docs.coderabbit.ai/pr-reviews/request-changes-workflow) |
| Greptile | コメント | `statusCheck` を有効にし、リポジトリで必須にした場合【ベンダー主張・二次】 | 不明 | [Codacy Blog](https://blog.codacy.com/ai-code-review-tools-compared-2026-why-most-cant-safely-block-a-merge-and-what-code-governance-fixes) |
| promptfoo(Action / CLI) | 評価の実行 | `fail-on-threshold` 等でジョブを失敗させ、そのジョブを必須チェックにした場合 | 提供中 | [docs](https://promptfoo.dev/docs/integrations/ci-cd/) |

### Inferences
- どの製品でも「止める力」は LLM 製品の側ではなく、Git ホストの必須チェック・必須承認の設定にある。LLM の判定をゲートにするかどうかは、導入する組織が明示的に決める構造になっている。
- 提供元自身が既定を「助言」に置き、承認機能をオプトイン・パス限定・push で取り消し・observe mode つきで出していることは、提供元が自社の判定の誤りを前提に設計していることを示す。Anthropic の文書は「誰も見ないままマージされ得る」場合を自ら列挙している。
- 2026 年 9 月以降の動き(Copilot の承認、Claude Approvals の分類器)は、「LLM の判定は助言まで」という 2025 年までの通念から、「低リスクのパスに限って LLM の判定を承認に数える」方向への移行を示す。ただし、いずれもプレビューまたはベータであり、判定の精度についての独立の測定は公表されていない。
- Claude Approvals が「条件は CI の結果を読めないので、CI は別の必須チェックとして残す」と明記していることは、決定的な検査と LLM の判断を別の錠として並べる設計(5 節)を製品の水準で具体化した例である。

### Gaps
- Cursor Bugbot と Graphite の AI レビューが必須チェックとしてマージを止められるかは、公式文書を確認できなかった。
- LangSmith と OpenAI Evals の CI ゲートの仕様は、今回の検索では一次資料を得られなかった。Braintrust は要約のみで、設定の詳細は未確認。
- 各製品のレビューの精度(偽陽性率・見逃し率)について、提供元から独立した測定は c-CRAB(Claude Code 32.1%、Devin 24.8%、PR-Agent 23.1%、Codex 20.1%)と SWR-Bench(最良で F1 約 19〜24%)のほかは確認できなかった。CodeRabbit・Copilot・Greptile の製品版を対象にした独立の測定は見つかっていない。
- 「自然言語で書いた方針を LLM が検査して合否を出す」(policy-as-prompt)型の実例として確認できたのは、CodeRabbit の Pre-Merge Checks と Claude Approvals の分類器、`REVIEW.md` だけである。これらの判定の精度の測定値は公表されていない。
- LLM の判定で実際にマージを止めている組織の割合・運用の実績データは見つからなかった。
- CodeRabbit・GitHub ルールセット・promptfoo の記述は、公式文書のページを直接は開かず、検索結果の要約から取った。文言の細部は原文で確かめる必要がある。

## 5. ハイブリッド設計: 決定的な検査を先に、意味の残りを LLM judge に、人が judge の判定を抜き取る

### Takeaway
研究と提供元の指針は「決定的な検査を先に置き、機械で閉じない意味の部分にだけ LLM judge を使い、judge 自体を人のラベルで較正して定期的に抜き取る」という層構造で一致しています。ただし、この構成全体の効果(見逃し率・手戻りの削減)を実務の開発で測った研究は確認できませんでした。

### Cited Findings
- 【公式文書】Anthropic(2026-01-09): 採点者の設計は「決定的な採点者を優先し、必要なところで LLM 採点者を、人間の採点者は慎重に」。LLM judge は「人間の専門家と密に較正されるべき」。明確で構造化されたルーブリックを使い、**次元ごとに独立した LLM judge** で採点する(1 つの judge に全部をさせない)。judge に「Unknown」を返す逃げ道を与えて幻覚を減らす。仕組みが堅くなれば人のレビューは時々でよい。体系的な人の調査は、LLM 採点者の較正と主観的な出力の評価に取っておく。トランスクリプトを定期的に(たとえば毎週)抜き取り、失敗が公正か・採点者が機能しているかを確かめる — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 【公式文書】同記事: 評価の課題は「2 人のドメイン専門家が同じ判定に至る」ほど曖昧さなく書く。採点者は抜け道に耐えるように作り、合格には問題を実際に解くことが要るようにする。起きるべき場合と起きるべきでない場合の両方を試す均衡のとれた問題集を作る — [Anthropic Engineering](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
- 【公式文書】Claude Approvals: LLM の分類器と Code Review の結果は方針の条件に使えるが、CI の結果は条件に読めないため「CI は GitHub の独立の必須チェックとして残す」。導入は observe mode(方針が何を決めるかを表示するだけ)から始める。リスクの高いパス(例: 課金のコード)は 2 名、定型のパス(例: テストの fixture)は Code Review が通れば 1 名、という段階づけを例示 — [Claude Code Docs: Claude Approvals](https://code.claude.com/docs/en/approvals.md)
- 【公式文書】Claude Code Review 自体が内部で 2 段: 複数のエージェントが候補を探し、検証の段がコードに照らして偽陽性を落とす — [Claude Code Docs: Code Review](https://code.claude.com/docs/en/code-review)
- 【測定】judge に決定的な道具を持たせる効果: コード実行ツールを与えると一致が「42% 未満から約 72%」へ(Findeis ら 2025、He らのサーベイ経由)。正解のテストを参照に与えるとビルド合否の F1 が 47〜50% から 82.1% へ(Yadavally ら) — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)、[arXiv 2501.16655](https://arxiv.org/html/2501.16655)
- 【測定】judge の主観を事実照合へ置き換える効果: レビューの評価を「正解の変更項目に当たったか」に分解すると、κ が 31.0〜44.9(総合点)から 52.8〜62.0(人同士と同水準)へ — [arXiv 2509.01494](https://arxiv.org/html/2509.01494)
- 【測定】judge を実行可能なテストへ置き換える方向: c-CRAB は人のレビューコメントをテストへ変換し、「文面の類似にも LLM の判断にも依らない客観的な最適化の目標」とする。注釈者はテストの 84% に同意(50 件の抜き取り) — [arXiv 2603.23448v2](https://arxiv.org/html/2603.23448v2)
- 【測定】人の手間を減らす抜き取りの根拠: モデル同士の一致が人とモデルの一致を予測する(Spearman 0.65)。モデルの確信度で人を要しない標本を選べる。評定者 1 名を LLM に置き換えて注釈の手間を最大 33% 減らせる課題がある(最後の点は第三者の要約による) — [arXiv 2408.05534](https://arxiv.org/html/2408.05534v2)、[Waterloo の要約](https://plg.uwaterloo.ca/~migod/846/current/summaries/06-Tongwei-CanLLMsReplaceManAnnot-summary.pdf)
- 【測定】少量の人手ラベルによる較正: SE-Jury はデータセットごと 20 件の注釈つき標本で judge の組を選ぶ — [arXiv 2505.20854v2](https://arxiv.org/html/2505.20854v2)
- 【測定】He らのロードマップ(2030 年まで): 短期は包括的なベンチマークとバイアスの分析。長期は 3 本の並行した道で、その 1 つが「外部の SE ツール(形式検証など)との統合と、人の訂正で judge を磨く human-in-the-loop」 — [arXiv 2510.24367v1](https://arxiv.org/html/2510.24367v1)
- 【ベンダー主張】較正の実務の目安(コンサルティング会社のブログ。独立の検証なし): 較正には単純な一致率でなく Cohen's κ を使い、0.6 を許容、0.8 を強いとみる。例として、一致率 92.7% の judge でも κ は 0.68 で、真の失敗率 9.8% の製品に 16.5% を報告する。金標準は 1 ルーブリックあたり最低 300 件(100 件では κ の 95% 区間が約 ±0.22)。judge・ルーブリック・対象のモデルが変わるたびに再較正し、毎月 100〜200 件の新しい本番の標本で漂流を確かめる — [Akmon Data](https://www.akmondata.com/blog/llm-as-a-judge-calibration)

### Inferences
- 研究の結果を合わせると、層の分け方は次のように導ける。(1) 値の一致・存在・構文・テストの合否・静的解析など決定可能な条件は機械の検査で閉じる。(2) 受け入れ条件はできる限り実行可能な形へ変換する(実行できる条件を judge に読ませると、正答率 7〜8 割へ落ちる)。(3) 残る意味の判断(意図との整合・説明の十分さ・設計の妥当性)に judge を使うが、総合点ではなく、次元ごとの二値または事実照合の問いへ分解する。(4) judge の判定を人が抜き取り、偽陽性と偽陰性を別々に測る。
- judge を複数並べる合議は、信頼性(ぶれ)を下げるが妥当性は保証しない。妥当性は、人のラベルまたは実行結果という judge の外の基準との照合でしか確かめられない。
- judge のプロンプトの「改善」は、測らずに入れると悪化し得る(3 段プロンプトで RCRR が 52.4% → 11.0%)。judge のプロンプトの変更は、ラベルつきの標本での回帰確認を伴うべきである。
- judge が読む指示(`REVIEW.md` など)を PR 自身の変更から読まないという Claude Code Review の設計は、被判定者が判定基準を書き換える経路を塞ぐもので、judge をゲートに使う場合の一般的な要件として読める。

### Gaps
- 「決定的な検査 → LLM judge → 人の抜き取り」の層構造を採った開発プロセス全体について、欠陥の流出率・手戻り・レビュー時間への効果を対照つきで測った研究は確認できなかった。指針と部分的な測定があるだけである。
- 人の抜き取りの率(何 % を見ればよいか)や、judge の漂流を検出するのに要する標本数について、SE の課題で実証した一次研究は見つからなかった(上記の 300 件・毎月 100〜200 件はベンダーの目安で、独立の検証を確認していない)。
- judge の判定を人が抜き取るときの自動化バイアス(judge の判定に人が引きずられる度合い)を SE の文脈で測った研究は、今回の調査では確認していない。
- OpenAI・Google の採点者についての公式の指針(OpenAI Evals の graders の文書など)は今回開いていない。
