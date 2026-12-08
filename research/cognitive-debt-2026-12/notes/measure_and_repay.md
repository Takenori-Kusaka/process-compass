# 認知負債(comprehension / cognitive debt)の測定と返却 — AI支援開発を中心に(2026-12-05 時点)

証拠水準の表記: 【実証】査読済みまたは査読前の実証研究 /【実証・弱】単一コース・自己申告・小標本 /【ベンダー】利害のある企業の調査・報告 /【規範】フレームワークの公式記述 /【意見】実務家・研究者の論考

## Q1. 測定 — 何で負債を検出できるか、証拠のあるものはどれか

### Takeaway
「人の理解」を直接測る妥当化済みの指標は、2026-12 時点でまだありません。証拠が厚いのは、知識の集中と離職による損失を測るリポジトリ由来の代理指標です(truck factor、放棄ファイル、所有の分散)。理解を直接測る手段は、実験室での理解クイズと変異の発見課題だけです。現場向けには、レトロスペクティブで「誰が説明できるか」を問う質的手法が提案されている段階です。

### Cited Findings
**定義と測定の難しさ**
- 認知負債は Storey が 2025-10 に使い始めた語とされます【意見】。Storey はこれを、チームとプロジェクトの水準の性質で、共有された理解の侵食("erosion of shared understanding across a team")と定義しています。あわせて「意図負債」も提唱しました。意図負債とは、人と AI エージェントが安全に作業するために要る、外に書き出された根拠が欠けていることです。三重負債モデル(技術・認知・意図)を示す概念論文で、実証データはありません【意見/概念】 — [Storey, arXiv:2603.22106 (2026-03-23, v4 2026-04-06)](https://arxiv.org/abs/2603.22106); [LeadDev](https://leaddev.com/ai/ai-coding-creates-two-kinds-of-debt-youre-only-measuring-one)
- Ahmad (EASE 2026) は CD(comprehension debt)を、チームの知っていることと理解すべきことの差と定義しています。その上で「静的解析や自動テストでは検出できず、認知上の要求が理解を上回ったときに初めて見える」と述べます。将来の指標の候補は、説明に要する時間(explanation latency)と変更の難しさです。リポジトリの活動・IDE のログ・統制した理解評価との三角測量も提案していますが、いずれも未実装・未検証です。データは学部の Scrum 授業で 207 名が書いた日誌 621 件です【実証・弱】 — [Ahmad, arXiv:2604.13277 (2026-04-14)](https://arxiv.org/html/2604.13277)
- Ahmad は蓄積の型を4つ挙げます。P1 中身を見ずに受け入れる(ブラックボックス受容)、P2 文脈の不一致、P3 依存による理解力の萎縮、P4 検証の迂回です。P1〜P3 が P4 を起こしやすくします。緩和の型として、コミット前に書き直す・AI を説明役に使う、という使い方も観察されています【実証・弱】 — [同上](https://arxiv.org/html/2604.13277)
- Osmani は、速度の指標・DORA の指標・PR 数・カバレッジがすべて健全に見えても、理解は侵食されうると論じます。新しい指標は提案していません(2026-03-14)【意見】 — [Osmani](https://addyosmani.com/blog/comprehension-debt/)
- Storey は「新しい数値を足す前に信頼できる信号を作れ」と助言しています。そのうえで、レトロスペクティブで次を問う方法を示します。アーキテクチャ図を掲げて各部品を誰が説明できるか(引用: "ask who can explain each component")、各サブシステムを誰が理解しているか、機能がまだ利用者の必要に応えているかを最後に確かめたのはいつか。デプロイの指標では表れない、とも述べます【意見】 — [LeadDev (2026-06-18)](https://leaddev.com/ai/ai-coding-creates-two-kinds-of-debt-youre-only-measuring-one)

**理解を直接測った実験**
- Anthropic の RCT(Shen & Tamkin、2026-01-29)では、参加者 52 名が新しいライブラリ Trio を学びました。AI を使った群はクイズの得点が 17% 低く(50% 対 67%、p=0.01)、完了時間はほぼ同じでした(約 23 分 対 25 分、p=0.391)。差が最も大きかったのはデバッグの問いです。生成を丸ごと任せた人は 40% 未満で、概念を質問する使い方の人は高得点でした。測ったのは作業の直後の理解だけで、長期のスキルは測っていません【実証】 — [Anthropic research](https://www.anthropic.com/research/AI-assistance-coding-skills); [arXiv:2601.20245](https://www.arxiv.org/pdf/2601.20245); [InfoQ](https://www.infoq.com/news/2026/02/ai-coding-skill-formation)
- Oertel・Klünder・Hebig(2026-11-18)は 35 名で交差実験をしました。理解の測定には「注入した変異を見つける」課題を使っています。自分で書いたコードの理解課題は、生成したコードより 20% 速く解けました。36% が「自作のほうが理解できている」と自己申告しています。LLM への依存が高く、作業への関与が低い人ほど、理解は有意に低下しました。LLM を使うと実装は速くなります【実証(小標本)】 — [arXiv:2611.24216](https://arxiv.org/abs/2611.24216)
- Osmani が引く「生成を任せる人は 40% 未満、概念を問う人は 65% 超」という数値は、出典が明示されていません【未検証】 — [Osmani](https://addyosmani.com/blog/comprehension-debt/)

**承認したのに理解していない状態の実態(自己申告)**
- LeadDev Research の調査では、約 70% が「承認する AI 生成コードを完全には理解していない」と答えました。期間は 2026-09-29〜10-17、回答は 377 名(完答 325)、資金は CodeRabbit です。内訳は、意図は分かるが細部は分からない 58%、主に動作とテストの通過だけを確かめる 11% です。アーキテクチャへの影響を判断できる文脈を、レビュアーが日常的に持っていると答えたのは 18% にとどまります。AI 生成コードのレビュー基準が明確で一貫して適用されているのは 14%、書いたのと同じ AI エージェントにレビューさせているのは 47%、PR が大きくなったのは 67% です【ベンダー】 — [SD Times (2026-11-24)](https://sdtimes.com/coderabbit-survey-finds-most-engineers-dont-fully-understand-the-ai-generated-code-they-approve/)

**知識の集中と離職の代理指標(証拠が最も厚い)**
- Truck factor(TF)は、何人が抜けるとプロジェクトが深刻な問題に陥るかの最小人数です。Avelino ら(2016)は GitHub の人気プロジェクト 133 件に推定を適用し、約 65% が TF ≤ 2 でした。67 件の開発者への検証では、TF の担い手が主な作者だという結果に 84% が同意、TF の推定値そのものに肯定的だったのは 53% です【実証】 — [arXiv:1604.06766](https://arxiv.org/abs/1604.06766v1)
- Avelino ら(ESEM 2019)は 1,932 件を分析しました。315 件(16%)で TF の担い手が全員離れており、そのうち 128 件(41%)は新しい中核開発者の参加で存続しました。実装は公開されています(aserg-ufmg/truck-factor)【実証】 — [arXiv:1906.08058](https://arxiv.org/pdf/1906.08058.pdf)。2024 年の追試は 36,464 件を対象にし、新しい TF 開発者を呼び込めたのは 27% でした【実証】 — [arXiv:2412.00313](https://arxiv.org/html/2412.00313v1)
- Rigby・Zhu・Donadelli・Mockus(ICSE 2016、Chrome と Avaya)は、離職者が行の 90% 以上を持つファイルを「放棄ファイル」と定義しました。金融のリスク分析の手法で損失の分布を推定し、期待損失の3倍を超える損失にさらされていることを示しています。単純な truck factor は損失の可能性を誇張する、とも述べます。後継者を推薦できた割合は 34〜48% で、後継者を置くと期待損失が最大 15% 減りました【実証】 — [Rigby ら](https://www.cs.mcgill.ca/~martin/papers/icsme2017.pdf); [dblp](https://dblp.dagstuhl.de/rec/conf/icse/RigbyZDM16.html)。同じグループの実務での追跡研究が ESEC/FSE 2021 にあります(未読) — [Turnover-Induced Knowledge Loss in Practice](https://www.cs.mcgill.ca/~martin/papers/esecfse2021.pdf)
- Bird ら(ESEC/FSE 2011、Windows Vista と 7)は所有の分散を調べました。既知の品質要因を統制しても、マイナー貢献者(コミットの 5% 未満)が多いバイナリほどリリース前後の障害が多くなりました。トップ所有者の所有率が高いと障害は減りますが、効果は小さめです。推奨は、マイナー貢献者の変更を厳しくレビューすることです。2021 年に Test of Time 賞を受けました【実証】 — [Microsoft Research](https://www.microsoft.com/en-us/research/?p=161465); [neverworkintheory](https://neverworkintheory.org/2011/09/05/dont-touch-my-code.html)
- 「AI が書き、誰もコミットの所有者として理解していない」コードは、従来の所有の指標では作者に帰属してしまいます。そのため、上の指標は理解の不在を過小に評価しうる、と推論します(下の Inferences を参照)。
- CodeScene の off-boarding シミュレーションは、特定の開発者が抜けた場合に影響するコードを表示します。主要なホットスポットが一人の頭にあるとき、それをリスクとして自動で検出します。推奨策は、その人と組んでリファクタリングし、知識を分散することです【ベンダー】 — [CodeScene docs](https://codescene.io/docs/guides/simulations/offboarding-simulator.html)

**生産のリズムの代理指標**
- DORA 2025 は約 5,000 名を調べました(調査期間 2025-06-13〜07-21)。AI の採用はスループットの向上と結びつく一方、不安定性は増え続けています。AI は「増幅器」と位置付けられ、AI の出力を「高く信頼する」人は 3% です【実証(調査)/ベンダー】 — [Google blog](https://blog.google/technology/developers/dora-report-2025/); [InfoQ](https://www.infoq.com/news/2025/09/dora-state-of-ai-in-dev-2025)。DORA 2024 では、AI の採用が 25% 増えるごとに、スループットが 1.5%、安定性が 7.2% 低下していました — [同上の要約](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report?e=48754805)
- GitClear(2025-02)は、2020〜2024 年に変更された 2.11 億行を分析しました。2024 年に初めて、コピーペーストの行が移動した行(リファクタリングの代理)を上回りました。2026 年の「Write-Only Mode」報告は、リファクタリングが 70% 減り、重複が 81% 増えたとしています。分析製品を売る企業なので、利害に注意が要ります【ベンダー】 — [GitClear 2026](https://www.gitclear.com/write_only_mode_ai_research); [The New Stack](https://thenewstack.io/ai-coding-duplication-rose/)

### Inferences
- 証拠の水準で並べると、知識集中・離職の指標(TF、放棄ファイル、マイナー貢献者)が最も厚い【実証】。次が実験室での理解クイズと変異の発見【実証・小標本】、その次が自己申告の調査【ベンダー】、最後がレトロスペクティブの質問【意見】です。
- 既存の所有の指標は「コミットした人=知っている人」を前提にしています。AI 生成コードでは、この前提が崩れます。TF や放棄ファイルを使うなら、「説明できると申告・確認された人」を所有者として数え直す補正が要ります。この補正を検証した研究は見つかっていません。
- 障害の復旧時間(MTTR)・オンボーディング時間・「知らないことを知らない」調査を認知負債の代理として妥当化した研究は、今回の調査では見つかりませんでした(Gaps を参照)。DORA の不安定性の増加は、間接的な兆候として扱うのが限度です。

### Gaps
- オンボーディング時間や障害の MTTR を、理解の喪失の代理として検証した実証研究は見つかりませんでした。
- 「unknown unknowns」の調査(理解の自己評価)の信頼性を検証した研究はありません。Infobip では、満足度や NPS が上がる一方で成長が落ちたという事例があり、自己評価の当てにならなさを示唆します。ただしこれは卒業生 96 名の自己申告で、予備的な結果です — [LeadDev](https://leaddev.com/ai/ai-coding-creates-two-kinds-of-debt-youre-only-measuring-one)
- MIT の EEG 研究(Kosmyna ら 2025、「cognitive debt」)は今回は未確認で、文章作成の課題でありコードではありません。

## Q2. 定期的な返却の実務 — マイルストーン単位の「オフシーズン」

### Takeaway
定期の返却枠は、Shape Up のクールダウンや SAFe の IP イテレーションとして規範化されています。ただし、その目的は計画・革新・バグ処理・休息であり、「理解の回復」を明示した枠はありません。Scrum 側は、ハードニングスプリントを「完成の定義が弱いことの徴候」とみなすアンチパターンとして扱います。認知負債の返却を目的とする定期の点検は、2026 年に提案(Storey のレトロスペクティブの質問、Ahmad の walkthrough)が出始めた段階で、効果の実証はありません。

### Cited Findings
- **Shape Up**: 6週のサイクルの後に2週のクールダウンを置き、予定した作業を入れずにバグや積み残しの片付け、次の賭けの決定(betting table)を行います。小さなチームではクールダウンを省いてもよいとしています【規範】 — [Shape Up ch.8](https://basecamp.com/shapeup/2.2-chapter-08); [Appendix](https://basecamp.com/shapeup/4.5-appendix-06)。クールダウンが未完の作業のあふれ先になり、目的を失う、という批判があります【意見】 — [Alex Debecker](https://alexdebecker.substack.com/p/the-uncomfortable-shape-up-cool-down)
- **SAFe の IP イテレーション**: PI ごとに、2週のイテレーション4つの後に IP イテレーションを1つ置きます。目的は見積もりのバッファ・革新・継続教育・PI プランニング・Inspect & Adapt です。この枠で日常の作業を片付けることは「失敗のパターン」とされています【規範】 — [SAFe](https://scaledagileframework.com/innovation-and-planning-iteration)
- **ハードニング/安定化スプリント**: Scrum.org は、Scrum にこのイベントは無いとしてアンチパターンと位置付けます。アジャイルの原則の採用が浅い徴候であり、完成の定義を常に「リリース可能」に保つべきだとします【意見/規範】 — [Scrum.org](https://www.scrum.org/resources/blog/hardening-sprint-fallacy-making-your-scrum-work-2); [Agile Pain Relief](https://agilepainrelief.com/blog/antipattern-hardening-sprint/)。大規模組織でよく見られ、SAFe は容認していると TechTarget は報じます。Nexus は、統合チームでスプリントの中に統合を収め、最後のハードニングに頼らない、と説明されています【意見】 — [TechTarget](https://www.techtarget.com/searchsoftwarequality/feature/Hardening-sprint-Scrum-anti-pattern-or-necessity)。別のアンチパターン集は、IP Iteration をハードニングの別名として挙げています(SAFe 自身の位置付けとは異なります) — [Scrum.org 系の検索結果の要約](https://www.scrum.org/resources/blog/sprint-anti-patterns)
- **Google の Code Health / Readability**: Code Health は、可読性・保守性・安定性・単純さに関わる取り組みの総称です。中核の貢献者は時間の 20% をこれに充てます【ベンダー(自社報告)】 — [Google Testing Blog (2017)](https://testing.googleblog.com/2017/04/code-health-googles-internal-code.html)。Readability は、言語ごとに認定を受けたレビュアーの承認を要する仕組みです。認定を持つ作者の CL は、レビューと提出にかかる時間が統計的に有意に短いと SWE Book は報告します。費用は小さくないことも認めています【ベンダー(自社報告)】 — [SWE Book (abseil.io)](https://abseil.io/resources/swe-book/html/ch07.html)。ただし Readability は変更ごとの統制で、定期の返却枠ではありません。
- **Meta のコード改善の実務**: arXiv:2504.12517 があります(未読。存在のみ確認) — [Code Improvement Practices at Meta](https://arxiv.org/html/2504.12517v2)
- **知識の移転**: Rigby らは、後継者の推薦で期待損失が最大 15% 減るとしました【実証】 — [Rigby ら](https://www.cs.mcgill.ca/~martin/papers/icsme2017.pdf)。CodeScene は、キーパーソンと組んでリファクタリングし、知識を分散することを推奨しています【ベンダー】 — [CodeScene](https://codescene.io/docs/guides/simulations/offboarding-simulator.html)
- **認知負債を目的とする定期の点検(提案のみ)**: Ahmad は、スプリントのレトロスペクティブに「理解を浮かび上がらせる」問いを組み込み、続けてペアプログラミング・walkthrough・文書化を的を絞って行うことを提案しています。口頭での walkthrough、説明に基づく評価、再実装の演習も挙げます。いずれも未評価です【実証・弱/提案】 — [Ahmad](https://arxiv.org/html/2604.13277)。Storey は、レトロスペクティブで図を掲げて「誰が説明できるか」を問う方法を示しています【意見】 — [LeadDev](https://leaddev.com/ai/ai-coding-creates-two-kinds-of-debt-youre-only-measuring-one)
- Storey の事例では、学生チームが7週目に、何かを壊さずには単純な変更もできなくなりました【逸話】 — [Osmani](https://addyosmani.com/blog/comprehension-debt/)。Ahmad の観察も4スプリント(8週)の授業の中で起きています。

### Inferences
- F1 のオフシーズンに当たる「理解の回復を目的とした定期の枠」は、既存の枠(クールダウン、IP イテレーション)の目的に含まれていません。採用する側が目的を明記しないと、Shape Up と SAFe の双方が警告する「あふれ先」に変わるおそれがあります。
- Scrum 側の批判は、変更ごとの完成の定義で済むはずの品質作業を後回しにすることに向いています。理解の回復のうち変更ごとに閉じるもの(説明できること・意図の記録)は、完成の定義に入れられます。システム全体の心的モデルの再構築や所有者の再割り当てのように変更の単位で閉じないものだけが、定期の枠の対象になる、という切り分けが批判と両立します。これは推論で、実証はありません。
- Game day、ADR の追いつき、誰も理解していないコードの書き直し・削除を、理解の回復の手段として評価した資料は、今回は見つかりませんでした。

### Gaps
- ハードニングスプリントや IP イテレーションの効果(欠陥や理解への影響)を測った実証研究は見つかりませんでした。賛否は意見の域を出ません。
- Google の「fixit」の一次資料は見つかりませんでした。
- Game day・ローテーション・モブでのレビューが理解を回復させるという実証は見つかりませんでした。

## Q3. AI 時代に固有の実務(2025〜2026)

### Takeaway
最も具体的なのは、OSS プロジェクトの AI ポリシーです。作者が全部を理解し、デバッグし、所有できる変更だけを出させ、関与の薄い AI 生成 PR は閉じます。企業の実務として公開されている「マージ前に説明させる」「定期の理解監査」の報告は、今回の調査では見つかりませんでした。実証が示唆するのは「使い方」の差です。概念を質問する使い方なら理解は保たれ、丸ごと任せると理解が損なわれます。

### Cited Findings
- Asterisk の AI ポリシーは、デバッグでき、所有できる変更だけを出すよう求めます。生成したコードは細部まで理解するようレビューし、作者の関与がほとんど無く完全に AI 生成に見える PR は、レビューせずに閉じることがあります【規範(OSS)】 — [Asterisk AI Policy](https://docs.asterisk.org/Development/Policies-and-Procedures/AI-Policy/)
- OpenShadingLanguage の AI ポリシーは、機械生成の内容を含む PR を、できるだけ作者以外が承認するよう求めます【規範(OSS)】 — [OSL AI Policy](https://raw.githubusercontent.com/AcademySoftwareFoundation/OpenShadingLanguage/main/docs/dev/AI_Policy.md)
- AI 生成コードを人がレビューすると、人が書いたコードよりレビューの往復が 11.8% 多いという 2026 年の研究が引かれています(一次資料は未確認)【二次引用】 — [検索結果の要約: The New Stack](https://thenewstack.io/ai-code-review-pipelines/)
- 使い方の差: Anthropic の RCT では、概念を問う・追加で質問する使い方の参加者は得点が高く、生成やデバッグを任せた参加者は 40% 未満でした【実証】 — [Anthropic](https://www.anthropic.com/research/AI-assistance-coding-skills)。Oertel らでは、依存が高く関与が低い人ほど理解が低下しました【実証】 — [arXiv:2611.24216](https://arxiv.org/abs/2611.24216)。Ahmad では、コミット前の書き直しと「まず説明させる」プロンプトが緩和の型として観察されました【実証・弱】 — [arXiv:2604.13277](https://arxiv.org/html/2604.13277)
- Osmani は、仕様の先行(spec-first)だけでは足りないと論じます。仕様は暗黙の決定をすべて捉えられないからです。推奨は、コードを書く前に意図を明示すること、検証を構造上の制約にすること(テストは必要だが十分ではない)、システム全体の心的モデルを保つこと、深い文脈を持つ技術者を関与させ続けることです【意見】 — [Osmani](https://addyosmani.com/blog/comprehension-debt/)
- Storey の「意図負債」は、外に書き出された根拠(ADR などの決定の記録)が欠けると、人も AI エージェントも安全に変更できない、という主張です。決定の記録の維持を負債の返済の手段と位置付ける根拠になります【意見/概念】 — [arXiv:2603.22106](https://arxiv.org/abs/2603.22106)
- Infobip は、新人の育成で「まず自分で試し、AI で確かめるのは後」とし、AI 無しの確認点を時々設けています(罰ではなく較正のため)。満足度ではなく成長の軌跡を測ります【実務報告・予備的】 — [LeadDev](https://leaddev.com/ai/ai-coding-creates-two-kinds-of-debt-youre-only-measuring-one)
- GitHub の CODEOWNERS と保護ブランチを使えば、コードの所有者による承認をマージの条件にできます。Copilot の承認をマージの要件に数えるかどうかは、リポジトリ側の統治上の判断です【ベンダー文書の要約】 — [InfoWorld](https://www.infoworld.com/article/4221724/how-to-keep-ai-generated-code-aligned-with-your-standards.html)
- 未レビューの AI コードに量の上限を課した企業の公開報告は見つかりませんでした。CodeRabbit 系の調査では、AI 生成コードのレビュー基準を一貫して適用している組織は 14% です【ベンダー】 — [SD Times](https://sdtimes.com/coderabbit-survey-finds-most-engineers-dont-fully-understand-the-ai-generated-code-they-approve/)

### Inferences
- 「マージ前に説明させる」(explain-back)は、実験の知見(関与が理解を守る)と OSS のポリシー(作者が理解・所有する)から間接に支持されます。ただし、マージの条件として実施した効果の実証はありません。説明の妥当さは自由な文の意味なので機械では判定できず、人の確認になります。
- AI による要約は、人が理解したことの代わりになるという証拠がありません。Anthropic の RCT が示すとおり、課題の完了(成果物)と理解は乖離しうるからです。

### Gaps
- GitHub・Google・Shopify・Stripe・Anthropic の社内で、理解の監査や explain-back を定期に行っているという一次の公開報告は、今回の調査範囲では見つかりませんでした(探し切れていない可能性があります)。
- 11.8% の数値の一次資料は未確認です。

## Q4. 回復できなくなる閾値と、返却が遅れたときの費用

### Takeaway
「未読の承認がここまで溜まると回復できない」という定量的な閾値を示した研究は見つかりませんでした。示唆的な証拠は2つです。担い手が全員抜けた OSS で後継が現れるのは 27〜41% にとどまること、知識の損失の分布は裾が重く期待値の3倍を超えることです。Naur(1985)の「理論が失われたプログラムは死ぬ」という主張は、AI 時代に再評価されていますが、実証ではありません。

### Cited Findings
- TF の担い手が全員離れた OSS のうち、新しい中核開発者を得て存続したのは 41%(2019 年、315 件中 128 件)でした。大規模な追試では 27% です【実証】 — [arXiv:1906.08058](https://arxiv.org/pdf/1906.08058.pdf); [arXiv:2412.00313](https://arxiv.org/html/2412.00313v1)
- 離職による損失は期待損失の3倍を超えうる(裾が重い)とされ、後継者の指名で期待損失は最大 15% 減ります【実証】 — [Rigby ら](https://www.cs.mcgill.ca/~martin/papers/icsme2017.pdf)
- Ahmad は、CD は認知上の要求が理解を上回ったときに初めて見えると述べます。つまり、負債は「必要になった時点」で表に出ます【実証・弱】 — [arXiv:2604.13277](https://arxiv.org/html/2604.13277)。学生チームは7週目に変更できなくなりました【逸話】 — [Osmani](https://addyosmani.com/blog/comprehension-debt/)
- Naur の「Programming as Theory Building」(1985)は 2025〜2026 年に再読されています。理論を持つ人がいなくなるとプログラムは実質的に死ぬ、という解釈です。「9か月目に壊滅的」「保守の費用が2〜3倍」といった主張はブログ筆者の観察で、裏付けはありません【意見】 — [carsten-j (2025-12-17)](https://carsten-j.github.io/2025/12/17/programming-as-theory-building.html); [braindetox](https://braindetox.kr/en/posts/programming_as_theory_building_ai_era_2026.html); [Naur 原文の転写](https://gist.github.com/chrisjrn/4d2cebdd7dbea7fa41ae6c94e046f752)

### Inferences
- 金利の類比は、定量化されていません。言えるのは次の2点です。(a) 損失は事が起きたとき(離職・障害・大きな変更)に非線形に表れる。(b) 担い手を失った後に回復する確率は半分未満である。どちらも、事後の返却より事前の分散(後継者・説明できる人を2人以上にする)が有利であることを示唆します。
- 「未読の承認の累積数」を指標として観測した研究は、存在しないとみられます。採用するなら、根拠水準を開示した暫定値として扱うべきです。

### Gaps
- 未読の承認の割合と、後の障害・変更の費用との関係を測った実証研究は見つかりませんでした。
- 「返却が遅れるほど費用が増える」を理解負債について定量化した研究は見つかりませんでした(技術負債の金利の議論はありますが、今回は範囲外としました)。
