# 認知負債(cognitive debt)とその隣接概念 — AI支援開発で「読んでいない変更を承認する」ことの定義と証拠(2026-12 時点)

凡例(根拠水準): 【RCT】無作為化比較試験 / 【実験】非RCTの対照実験 / 【観察】調査・リポジトリ採掘・日誌等 / 【概念】立場・概念論文(実証なし) / 【実務者意見】ブログ・エッセイ / 【ベンダー】自社製品に利害のある組織の報告 / 【背景】2025年より前
注: 本メモの arXiv 論文の多くは、この調査では**抄録ページのみ**確認(本文未読)。査読の有無は各項に記す。

## 1. 誰がどの語を使っているか(定義・初出・日付)

### Takeaway
「認知負債」は MIT Media Lab の論文(2025-06、LLM での作文。ソフトウェアではない)で一般化し、ソフトウェア工学では Storey(2026-02 ブログ → 2026-03 arXiv の Triple Debt Model)が「チームの頭の中にある負債」として定式化しました。「理解負債(comprehension debt)」は Jason Gorman(2025-09、二次情報のみ)が名付け、Addy Osmani(2026-03)が広めたとされます。「認識論的負債(epistemic debt)」は 2026 年の研究論文で使われています。「knowledge debt」「understanding debt」がこの文脈で使われた主要な用例は見つかりませんでした。いずれの語の思想的な源流も Naur(1985)の「プログラミングは理論の構築」です。

### Cited Findings
- **【背景】Peter Naur「Programming as Theory Building」(1985)**: プログラムの本質は開発者の頭の中にある「theory(理論)」であり、コードと文書には完全には移せないとする論考です。Storey は自分の論の源流としてこれを引き、"a program is a theory" と要約しています — [Storey 2026-02-09](https://margaretstorey.com/blog/2026/02/09/cognitive-debt/)(書誌 Microprocessing and Microprogramming 15(5), 1985 は記憶に基づくもので、今回は原典を取得していない)
- **【実験・プレプリント】MIT Media Lab, Kosmyna ほか8名「Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task」**(arXiv:2506.08872、2025-06-10 投稿、cs.AI): 54名を LLM・検索エンジン・道具なし(brain-only)の3群に分けて作文させ、EEG で計測しました。脳の接続性は道具なし群が最も強く、LLM 群が最も弱いという結果です。LLM 群は自分の文章への所有感が最も低く、自分の文章を引用できない人が多くいました。第4セッションを終えたのは18名だけです。**対象は作文で、ソフトウェアではありません**。「cognitive debt」という語を広めたのはこの論文です — [arXiv](https://arxiv.org/abs/2506.08872), [MIT Media Lab](https://www.media.mit.edu/publications/your-brain-on-chatgpt/)
- **【実務者意見】Margaret-Anne Storey(Univ. of Victoria)ブログ「How Generative and Agentic AI Shift Concern from Technical Debt to Cognitive Debt」(2026-02-09)**: 正式な定義は置いていません。認知負債を、開発者の頭の中にあり("lives in the brains of the developers")、速く変えるという開発者の能力に効く負債として描き、技術負債(コードの中にある負債)と対比しています。語の起源としては MIT 論文へリンクしています。学生チームの事例(後述)と、軽減策「各 AI 変更を少なくとも1人の人間が完全に理解してから出荷する」を示しています — [Storey blog](https://margaretstorey.com/blog/2026/02/09/cognitive-debt/)
  - Simon Willison はこの記事を、cognitive debt の説明として "the best explanation" と評しました(2026-02-15)。Willison 自身も、実装をレビューせずに機能をプロンプトで作り、"getting lost in my own projects" と述べています。これは逸話です — [Willison](https://simonwillison.net/2026/feb/15/cognitive-debt)
- **【概念・プレプリント】Storey「From Technical Debt to Cognitive and Intent Debt: Rethinking Software Health in the Age of AI」**(arXiv:2603.22106、単著、v1 2026-03-23 / v4 2026-04-06、cs.SE、掲載先の記載なし、実証研究なし): Triple Debt Model を提案しています。
  - 技術負債 = コードの中
  - 認知負債 = "the erosion of shared understanding across a team"(チームの共有理解の侵食)。チーム・プロジェクト水準の性質で、システムを安全に変えるための共有メンタルモデルが不足した状態
  - 意図負債(intent debt) = "the absence or erosion of explicit rationale, goals, and constraints"(明示された根拠・目標・制約の欠如と侵食)。外在化された知識の負債で、人と AI エージェントの双方に効きます
  - 主張: 生成AIは技術負債を減らしうる一方で、コードがチームの理解より速く作られるため、認知負債と意図負債を加速させます — [arXiv](https://arxiv.org/abs/2603.22106)
- **【実務者意見】Jason Gorman(Codemanship)「comprehension debt」(2025-09-30 とされる)**: 定義は "the extra time it takes to understand code so that we can change it without breaking it" とされます。**原典は今回取得できていません**。日付と定義は二次情報(graphify blog ほか)によるもので、「coined by Jason Gorman in 2025 and popularized by Addy Osmani in 2026」という記述も二次情報です — [graphify blog](https://graphify.com/blog/comprehension-debt)
- **【実務者意見】Addy Osmani「Comprehension debt」(2026-03-14)**: 定義は "the growing gap between how much code exists in your system" と、そのうち人が実際に理解している量との差です。cognitive debt と同義として扱い、MIT 論文へリンクしています。造語者には言及していません。技術負債は摩擦として表に出ますが、理解負債は "breeds false confidence" とし、誰も決めないまま積もると論じています。O'Reilly Radar にも転載されました — [Osmani](https://addyosmani.com/blog/comprehension-debt/), [O'Reilly](https://www.oreilly.com/radar/comprehension-debt-the-hidden-cost-of-ai-generated-code/)
  - 注意: Osmani は「委譲した開発者は理解度テストで40%未満、概念的な質問に使った開発者は65%超」と "research suggests" の形で**出典なしに**書いています。この数値は Anthropic 研究の相互作用パターン(n=2〜7 の小群)と一致しますが、その研究名は示されていません。
- **【観察・プレプリント】Muhammad Ovais Ahmad「Comprehension Debt in GenAI-Assisted Software Engineering Projects」**(arXiv:2604.13277、2026-04-14): 学部生207名の日誌621件(8週間)を質的に分析しました。理解負債を "the growing gap between what a development team knows about its codebase" と、保守に必要な理解との差として定義し、技術負債とは異なって「チームの集合的認知」の中にあるとしています。蓄積の4つのパターンとして、AI をブラックボックスとして受け入れる、文脈の不一致、依存による萎縮、検証の省略(verification-bypass)を挙げています。軽減のパターンは1つで、AI を理解の足場として使うことです。抄録ページに Gorman への帰属はありません — [arXiv](https://arxiv.org/abs/2604.13277)
- **【概念・学会論文】Zhang & Nickerson「When AI Codes Faster Than Workers Can Verify: Epistemic Debt in Vibe Coding」(ICIS 2026)**: epistemic debt を、人間とAIの協働の中で**人が検証を先送りした成果物のストック**と定義しています(検索の抜粋のみ確認、本文は未読) — [AIS eLibrary](https://aisel.aisnet.org/icis2026/fow/fow/22/)
- **【概念・プレプリント】「Epistemological Debt: A Conceptual Framework for AI-Dependent Software Engineering」**(arXiv:2604.26855): 生成コードがテストを通ることと、保守者がそのコードを理解していることの差を負債として扱います。保守者の「理論」(状態空間・故障モード・推移的依存)が構築されていないか、変更後に実態と合わなくなっている状態です。Naur の系譜に当たります(検索の抜粋のみ確認、著者と日付は未確認) — [arXiv PDF](https://arxiv.org/pdf/2604.26855)
- **【実験・プレプリント】Sankaranarayanan「Mitigating "Epistemic Debt" in Generative AI-Scaffolded Novice Programming using Metacognitive Scripts」**(arXiv:2602.20206、2026-02-22): 結果は §2 に記載します — [arXiv](https://arxiv.org/abs/2602.20206)
- 「knowledge debt」「understanding debt」: AI 生成コードの文脈で使った主要な文献は、今回の検索では見つかりませんでした(検索結果がこれらの語を含まないことを確認)

### Inferences
- 語の系譜は次のとおりです。「cognitive debt」は認知科学寄りで、個人の脳の関与の低下(MIT)を指していましたが、それが Storey によってチームの共有理解へ転用されました。「comprehension debt」は実務寄りで、コード量と理解量の差を指します。「epistemic debt」は検証の先送りを指し、承認の問題に最も近い語です。
- 「人が読まずに承認する」問題に最も正確に対応するのは、Zhang & Nickerson の epistemic debt(検証を先送りした成果物のストック)と、Storey の intent debt(根拠が記録されていない状態)です。cognitive debt と comprehension debt は、その結果として生じる状態を指します。
- 標準の用語としては、Storey の三分法(コード/頭/外在化された意図)が最も構造化されていて、引用しやすい形です。ただし査読を経ていない立場論文です。

### Gaps
- Gorman の Codemanship 原典(2025-09-30)は取得できず、造語者と日付は二次情報に留まります。
- Storey の arXiv 論文本文(診断と軽減の具体策)と Zhang & Nickerson の本文は未読です。
- Naur 1985 の書誌は今回原典で確認していません。
- MIT 論文の査読の状況(2026-12 時点で掲載されたか)は未確認です。方法への批判(n の小ささ、作文課題)は二次情報でしか見ていません。

## 2. AI 支援が理解・レビューの深さ・技能を下げるという実証(2024〜2026)

### Takeaway
最も強い証拠は、Anthropic の RCT(2026-01、n=52)で AI 群の理解度テストが 17 ポイント低かった(d=0.74、デバッグで差が最大)という結果と、Sankaranarayanan の実験(n=78)で AI 遮断下の保守課題の失敗率が 77% 対 39% だったという結果です。ただし、どちらも新しいライブラリや課題を学習している場面で、直後に測定しています。**既存のコードベースを長期に保守する中で理解が下がることを直接測った RCT は見つかりませんでした**。METR(2025)は理解ではなく速度の研究ですが、自己評価と実測が食い違う(主観は速くなったと感じるのに、実測は 19% 遅い)ことを示しました。この結果は「理解したつもり」の危険を間接的に支持します。

### Cited Findings
- **【RCT】Anthropic, Shen & Tamkin「How AI assistance impacts the formation of coding skills」**(2026-01-29、arXiv:2601.20245):
  - 対象と設計: 主に若手の技術者52名に、未経験の Python ライブラリ Trio で2機能を35分で実装させ、25分の理解度テストを行いました。AI 群が AI を使えたのは実装の間だけです。
  - 理解度テスト: AI 群 50%、手書き群 67%(本文中の図では約65%と、若干の食い違いがある)。Cohen's d=0.738、p=0.01 で、差が最大だったのはデバッグの設問です。
  - 速度: AI 群が約2分速かったものの、有意ではありませんでした(p=0.391)。
  - 相互作用のパターン(質的分析で因果ではない。各 n=2〜7): 全面委譲・段階的な依存・AI によるデバッグ反復の3パターンは平均40%未満でした。生成後に理解の質問をする・説明付きで生成させる・概念の質問だけをするの3パターンは65%以上でした。
  - 著者が述べる限界: 標本が小さいこと、直後の測定で持続性は不明であること、Claude Code のようなエージェント型の道具では効果がより大きい可能性があること。
  - [Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills), [arXiv](https://arxiv.org/abs/2601.20245)
- **【実験・プレプリント】Sankaranarayanan(arXiv:2602.20206、2026-02)**: N=78 の被験者間実験で、手書き・無制限 AI・足場付き AI(説明関門 = LLM 判定による teach-back)の3条件を比べました(Claude 3.5 Sonnet、Cursor のプラグイン)。機能の達成度では AI の2群が手書きを上回りました(p<.001。2群間は p=.64)。その後の AI を遮断した30分の保守課題では、無制限 AI 群の **77% が失敗**し、足場付き群は 39% でした。著者はこれを "Fragile Experts"(機能の成果の高さが修正能力の低さを隠す人)と呼んでいます。抄録に効果量の記載はなく、各群の n も未記載です。被験者は初学者で、Prolific 等で募集されています — [arXiv](https://arxiv.org/abs/2602.20206)
- **【RCT】METR「Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity」**(2025-07-10、arXiv:2507.09089): 経験豊富な OSS 開発者16名が、自分のリポジトリの実際の課題246件を課題ごとの無作為割付で解きました。AI を許可すると **19% 遅く**なりました。事前の予想は 24% 速くなるで、事後の自己評価でも 20% 速くなったと答えています。METR 自身は "point-in-time measurement" と位置づけ、多くの開発者で遅くなるとは主張していません。理解度は測っていません — [METR](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), [arXiv](https://arxiv.org/abs/2507.09089)
- **【観察】Lee ほか「The Impact of Generative AI on Critical Thinking」(CHI 2025, Microsoft Research)**: 知識労働者319名の調査で、事例は936件です。生成AIへの信頼が高いほど批判的思考が少なく、自己への信頼が高いほど批判的思考が多いという相関がありました。批判的思考の中身は、情報の検証・応答の統合・タスクの管理(stewardship)へ移ります。相関であり因果ではなく、自己申告です。CMU との共同という報道もありますが、Microsoft の著者一覧では確認できませんでした — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=1135061), [The Register](https://www.theregister.com/2025/02/11/microsoft_study_ai_critical_thinking/)
- **【観察・ベンダー】GitClear「AI Copilot Code Quality 2025」**(2025-02): 2020〜2024 の変更行2億1100万行を分析しました。2024年に5行以上重複したブロックが8倍に増え、コピペ行が移動行(リファクタリングの代理指標)を初めて上回りました。リファクタリングは 2021 年の 25% から 2024 年には 10% 未満に下がっています。2026 年版(6億2300万件)では「12か月以上前のコードのリファクタリング」が 2023 年比で 74% 減ったと報じられています。限界として、重複は品質の弱い代理指標であり、GitClear は分析製品を売るベンダーです。DORA 2024 は逆に、AI の採用でコード品質が 3.4% 改善したと報告しています。**これは技術負債の側の証拠で、理解の証拠ではありません** — [DevClass](https://www.devclass.com/ai-ml/2025/02/20/ai-is-eroding-code-quality-states-new-in-depth-report/1626250), [GitClear 2026](https://gitclear.com/the_ai_code_quality_maintainability_gap), [TechCrunch](https://techcrunch.com/2025/02/21/report-ai-coding-assistants-arent-a-panacea)
- **【観察】Ahmad(arXiv:2604.13277)**: 学生の日誌から「検証の省略」「ブラックボックスとしての受け入れ」が蓄積のパターンとして観察されました(§1)。出現頻度の数値は抄録にありません — [arXiv](https://arxiv.org/abs/2604.13277)
- **【実験・背景外】MIT Kosmyna ほか(2025)**: 作文課題で、LLM 群は自分の文章を引用できない人が多く、所有感が低い結果でした(§1)。ソフトウェアへの外挿は推論に当たります — [arXiv](https://arxiv.org/abs/2506.08872)

### Inferences
- 証拠は「AI に**委譲する使い方**をすると、直後の理解と修正能力が下がる」という方向で一貫しています(Anthropic と Sankaranarayanan)。どちらも「使い方」で差が出ており、使うこと自体ではなく関与の仕方が変数だと示唆されます。teach-back を求める関門(説明関門)には、失敗率を約半分にする効果が1件の実験で観察されています。
- METR の主観と実測の乖離と、Lee らの「AI への信頼が高いほど批判的思考が減る」という相関は、承認者が「理解した・確認した」と自己評価しても当てにならないという推論を支えます(間接的な証拠です)。

### Gaps
- 職業開発者が**自分のコードベース**で、数か月以上にわたって理解を失うことを縦断的に測った研究は見つかりませんでした。
- Uplevel(2024、Copilot 利用でバグが 41% 増えたとされる)は、今回の検索では一次資料を確認できず、採っていません。
- Anthropic の研究のエージェント型の道具(Claude Code 等)版の追試は未確認です。

## 3. 読まずに承認するとどう積もるか — ラバースタンプ、LGTM、大きな差分、レビューの容量

### Takeaway
レビューの容量の目安(一度に200〜400 LOC、1時間あたり約500 LOC 未満、60〜90分)は、2006 年前後の SmartBear/Cisco の事例研究(ベンダー、背景)に由来し、査読付きの一次論文は確認できませんでした。AI が作る PR は大きく、レビューが遅いことが MSR 2026 の研究で報告されています。しかし「AI 生成の PR を中身を読まずに承認する率」を直接測った研究は見つかりませんでした。代わりに、議論なしで扱われる AI の PR(4,762件)や、AI が AI をレビューする PR の急増(約24.9万件)が観察されています。

### Cited Findings
- **【背景・ベンダー】SmartBear / Cisco MeetingPlace の事例研究**: 10か月で2,500件のレビュー、320万行を対象にしています。一度に 200〜400 LOC が上限の目安で、それを超えると欠陥の検出率が落ちます。60分前後で集中が落ち、90分を超えないことが推奨されています。1,000 LOC/時を超える速度では "probably isn't actually looking at the code"、つまり実質的に読んでいないとされます。200〜400 LOC を 60〜90 分で見れば欠陥の 70〜90% を発見できるとしています。**出典は SmartBear の白書とマーケティング資料で、査読付きの原典は確認できず、閾値の細部も資料によって揺れます** — [SmartBear best practices](https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/), [CM Crossroads](https://cmcrossroads.com/article/largest-case-study-code-reviews-ever)
- **【観察・学会】Chowdhury ほか「From Industry Claims to Empirical Reality: An Empirical Study of Code Review Agents in Pull Requests」(MSR 2026, arXiv:2604.03196)**: AIDev データセットの PR 19,450件と、コードレビューエージェント(CRA)13種を分析しました。CRA だけがレビューした PR のマージ率は 45.20% で、人だけがレビューした PR(68.37%)より 23.17 ポイント低い結果です。閉じられた CRA のみの PR の 60.2% は、信号の比率(有益な指摘の割合)が 0〜30% でした。業界の「80% の PR は人のコメント不要」という主張と対比しています — [arXiv](https://arxiv.org/abs/2604.03196)
- **【観察】AI の PR に関する 2026 年の採掘研究(検索の抜粋のみ確認、本文は未読)**:
  - コメントも議論もない AI エージェントの PR(silent PR)4,762件(5エージェント、Python の人気リポジトリ)が分析されました。議論が無いので、採否の理由が説明できないと指摘しています — [arXiv 2601.13754](https://arxiv.org/pdf/2601.13754v1)
  - AI が関与した PR は大きく、修正の往復によってレビューが遅くなる傾向があります(MSR 2026) — [検索の抜粋。出典の特定は未確認: arXiv 2601.21102 または 2602.19441](https://arxiv.org/html/2602.19441v1)
  - AI が帰属する PR のうち約24.9万件が、少なくとも1件の AI のレビューを受けました。四半期あたりの AI 同士のレビューは、2025 年初めの100件未満から第3四半期には8.2万件超へ増えています(ESEM 2026 の速報) — [検索の抜粋。出典の特定は未確認: arXiv 2605.22534 または 2606.13468](https://arxiv.org/html/2605.22534)
  - レビュアーは AI が生成した貢献に対して、人の貢献より中立的・肯定的な感情を示す傾向があります(MSR 2026) — [検索の抜粋。出典の特定は未確認](https://arxiv.org/abs/2601.21276v1)
- **【実務者意見】Osmani(2026-03)**: レビューは "What used to be a quality gate is now a throughput problem" になったと述べています。「レビューされたコード = 理解されたコード」という前提は崩れ、理解されないまま承認されたコードが暗黙の保証を帯びます。テストは "necessary. They are not sufficient." とし、負債は「見た目は良い・テストは通る・次の PR が待っている」というレビューの積み重ねで蓄積すると論じています — [Osmani](https://addyosmani.com/blog/comprehension-debt/)
- **【実務者意見】Thoughtworks Technology Radar「Complacency with AI-generated code」**: AI 生成コードへの慢心を注意すべき技法として掲載しています(今回は内容を確認していない) — [Thoughtworks](https://www.thoughtworks.com/radar/techniques/complacency-with-ai-generated-code)

### Inferences
- 蓄積の仕組みは次のように推論できます(根拠の水準は推論です)。生成の速度が SmartBear の容量の目安(1時間あたり数百 LOC)を大きく超え、AI の PR は大きくなります(MSR 2026)。そうなるとレビューは速度か深さのどちらかを犠牲にします。承認の記録は残りますが理解は残らず、承認がコードに「理解済み」の外観を与えます(Osmani)。この「検証を先送りした成果物」が積み上がったものが epistemic debt です(Zhang & Nickerson)。
- 承認の有無(機械で確かめられる事実)は、理解の有無(機械で確かめられない)の代理になりません。Anthropic の研究と Sankaranarayanan の実験は、理解を確かめる手段として、説明させる(teach-back)・デバッグさせるという**作業の実行**を示唆しています。

### Gaps
- 「AI の PR が中身を読まれずに承認された率」「LGTM のみの承認率」を人と AI で比べた査読付きの定量研究は見つかりませんでした。
- SmartBear/Cisco の数値の一次報告書(Cohen, *Best Kept Secrets of Peer Code Review*, 2006 とされる)は未確認です。
- 「レビュー疲れ」と差分の大きさの関係を AI 時代に測り直した研究は見つかりませんでした。

## 4. 技術負債との区別 — コードの中の負債か、チームの頭の中の負債か

### Takeaway
主要な論者の区別は一致しています。技術負債は**コード(成果物)の中**にあり、ツールで測れ、摩擦として表に出て、多くは意図して借りるものです。認知負債と理解負債は**人・チームの頭の中**にあり、ダッシュボードに映らず、表面上はきれいなコードと通るテストの陰で偽の安心を生み、誰も決めないまま積もります。Storey はさらに、外在化された根拠の欠如を「意図負債」として分け、AI は技術負債を減らしつつ他の2つを増やしうると論じています。

### Cited Findings
- 【概念】Storey の三分法では、技術負債はコードに、認知負債はチームの共有理解に、意図負債は外在化された根拠・目標・制約にあります。3つは相互作用し、生成AIはその相対的な重要度を変えます — [arXiv:2603.22106](https://arxiv.org/abs/2603.22106)
- 【実務者意見】Storey の学生チームの事例(7〜8週目に単純な変更もできなくなった): 当初は技術負債を疑いましたが、実際には設計判断の理由と部品の関係を誰も説明できなかったことが原因でした。「技術負債より速く認知負債を積んだ」と診断しています(1事例で逸話) — [Storey blog](https://margaretstorey.com/blog/2026/02/09/cognitive-debt/)
- 【実務者意見】Osmani: 技術負債は "announces itself through mounting friction"、つまり摩擦として表に出ます。意図的なトレードオフとして返済の計画が立てられます。理解負債は気付かれずに積もり、偽の自信を生み、現在の計測体系には映りません — [Osmani](https://addyosmani.com/blog/comprehension-debt/)
- 【観察】Ahmad: 理解負債はコードベースではなくチームの集合的認知にある点で、技術負債と異なります — [arXiv:2604.13277](https://arxiv.org/abs/2604.13277)
- 【実務者意見】Gorman(二次情報): 理解負債を「変更して壊さないために、コードの理解に余分にかかる時間」として、時間のコストで定義しています — [graphify blog](https://graphify.com/blog/comprehension-debt)
- 【背景】Naur(1985): プログラムの理論は開発者の中にあり、文書では完全には移せません。認知負債をコードの品質の改善で返済しきれないという主張の理論的根拠です — [Storey blog 経由](https://margaretstorey.com/blog/2026/02/09/cognitive-debt/)
- 【観察・ベンダー】GitClear のデータ(重複の増加、リファクタリングの減少)は技術負債の側の指標で、理解の指標ではありません — [GitClear 2026](https://gitclear.com/the_ai_code_quality_maintainability_gap)

### Inferences
- 区別の軸は「負債の所在」(成果物の中か、人の中か、記録の中か)と「可視性」(ツールで測れるか、作業させないと現れないか)の2つです。前者は機械の検査で閉じられますが、後者は人の作業(説明させる・デバッグさせる・設計判断を記録させる)でしか確かめられません。
- 「承認の記録はあるが、根拠の記録がない」状態は intent debt に当たります。承認の際に変更の理由と制約を書かせることは、認知負債そのものではなく意図負債を減らす統制として位置づけられます(推論)。

### Gaps
- 認知負債を測る確立した尺度は見つかりませんでした(提案段階の概念に留まる)。Storey の論文本文の診断法は未読です。
- ISO/IEC/IEEE 等の規格に、cognitive debt・comprehension debt に当たる用語の定義は見つかりませんでした(今回は規格を検索していない)。
