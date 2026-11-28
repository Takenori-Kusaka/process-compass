# AI レビューの記録と監督の実務装置(2026-11 時点)

- 調査日: 2026-11-28(以下の取得日はすべて同日)
- 方法: WebSearch・WebFetch。WebFetch は要約モデルを通すため、数値と短い語句だけを採った。原文の逐語照合はしていない(全項目〔要照合〕の扱い)
- 表記: 〔一次〕= 当事者の公開資料・原論文(要旨)、〔ベンダ〕= 販売者自身の主張、〔自社報告〕= 当事者が自分で測った値、〔二次〕= 報道・要約、〔既存メモ経由〕= 下記の内部メモに記載済みで今回は再取得していない、〔未確認〕= 原典を読めていない
- 既存メモとの重複回避: `research/422-deliberation/survey-422-2-external.md`(Anthropic Code Review・SDLC、Meta RADAR、Tufano ほか、Copilot の既定)と `research/phase4-standard/review-burden-02-techniques.md`(RADAR の精査、Google LSC、ベンダのベンチマーク)に書かれた事実は、ここでは要点の再掲にとどめた

## 1. レビューの記録: AI レビューについて何を残すか。公開された様式・監査証跡はあるか

### Takeaway
AI レビューの記録に関する**標準化された様式は 2026-11 時点で存在しない**。SLSA v1.2 の Source track は「2名の trusted person(定義上は人間)のレビュー」しか水準として持たず、レビューの中身を記す証明書の形式は「未定義」と明記している。実務で残されているのは、PR 上の要約コメント・指摘・状態チェック、道具ごとの独自の計測(件数・費用・上書きの回数)、および個別プロジェクトの独自 in-toto predicate までである。

### Cited Findings
- SLSA v1.2(状態: Approved)の Source track は L1 版管理 / L2 履歴と来歴 / L3 継続的な技術的統制 / L4 二者レビューの 4 水準。L4 の要求は「保護ブランチの変更は提出前に 2 名以上の trusted person の合意を要する」。用語集は trusted person を「組織が権限を与えた**人間**」と定義する。レビューは「少なくともセキュリティに関わる性質を対象にすべき(SHOULD)」「最終の版に適用する」〔一次〕 — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- 同文書は自動化を「trusted robot」(明示的に定められた文脈で動く権限を与えられた自動化)として別に定義し、組織は robot に方針の恒久的な例外(例: 二者レビューなしのマージ)を与えてよいとする。例は import/migration のボットと Dependabot。**AI・LLM・エージェントへの言及はない**〔一次〕 — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- 同文書は source provenance attestation の形式を「未定義のまま」にし、SCS が自分の出す証明書の形式と意図を文書化することだけを求める。例示として「code review attestation(行われたコードレビューの基本を記す)」を挙げるが、査読者・承認者の必須欄は定めない。Source VSA の欄は subject(revision の digest)・resourceUri・verifiedLevels・verifier・timeVerified・policy・verificationResult などで、**レビュアや指摘の欄はない**。組織独自の性質は `ORG_SOURCE_` 接頭辞で足せる〔一次〕 — [SLSA v1.2 Source requirements](https://slsa.dev/spec/v1.2/source-requirements)
- VSA の性質 `SLSA_SOURCE_TWO_PARTY_REVIEWED` は「2 名の trusted person がレビューした」ことを示す。承認者ごとに署名つきの証明書を出すかどうかは GitHub の issue で議論中で、仕様の本文ではない〔一次/検索結果の要約経由・未照合〕 — [SLSA Verified Properties](https://slsa.dev/spec/v1.2/verified-properties); [slsa-framework/slsa #1042](https://github.com/slsa-framework/slsa/issues/1042)
- AI エージェント向けの in-toto predicate は**個別プロジェクトの独自定義**にとどまる。Occasio は `agent-attestation/v1`(セッションのツール呼び出し・ブロック・方針のハッシュを記録、Sigstore 署名可、Draft 1)、Patchwork はコミットごとに DSSE で包んだ in-toto Statement を独自 predicate `ai-agent-session/v1` で出し、「SLSA が定義した predicate ではない」と自ら書く。OpenSSF/in-toto 公式の AI レビュー用 predicate は検索で見つからなかった〔一次(各プロジェクト)・検索結果の要約経由〕 — [Occasio spec](https://raw.githubusercontent.com/occasiolabs/occasio/HEAD/spec/agent-attestation/v1/README.md); [Patchwork in-toto reference](https://jonogitty.github.io/patchwork-audit/reference/intoto.html)
- Kainan・Hershman "Agentic process evidence"(arXiv:2610.40071、2026-10-29)は、エージェントの推論とツール呼び出しがセッション終了で消え、git log が「どのモデルか・どのツールを呼んだか・誰が責任を負うか」を記録しないことを問題にし、署名つき・改ざん検知可能・機械可読の証明書 APE(in-toto 様式)を提案する。Policy-as-Code による統制と「必要なときだけの human-in-the-loop」を目的に挙げる。要旨には具体的な欄の定義はない〔一次・要旨のみ〕 — [arXiv:2610.40071](https://arxiv.org/abs/2610.40071)
- Cloudflare(2026-04-20)は社内の AI レビュー基盤で、review-tracker が「ジョブの開始と完了・指摘・トークン使用量・Prometheus の計測値」を記録すると書く。2026-03-10〜04-09 の実績: 131,246 回のレビュー、48,095 件の MR、5,169 リポジトリ、指摘 159,103 件(1 回あたり約 1.2 件)、費用の中央値 0.98 ドル/回、**break glass(人による強制承認)288 回 = MR の 0.6%**。採用率・誤検出率は公表していない〔一次・自社報告〕 — [Cloudflare: Orchestrating AI Code Review at Scale](https://blog.cloudflare.com/ai-code-review/)
- Anthropic の社内 SDLC(2026-07-21)は、自動承認を「シグナルと理由つきで記録」し、リスクで重み付けした標本を人が見ると書く〔一次・既存メモ経由〕 — [How Anthropic secures its AI-native SDLC](https://claude.com/blog/how-anthropic-secures-its-ai-native-software-development-lifecycle)
- GitHub Copilot code review の文書は、使うモデルを開示しない(「調整したモデル・プロンプト・システム挙動の組み合わせ」)。モデルの切替は不可。各レビューは承認の評価を含む概要コメントを付ける。管理者向けの記載は課金・Actions の実行時間で、レビュー品質のダッシュボードの記載はない〔一次・ベンダ〕 — [GitHub Docs: Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review)
- CodeRabbit の承認方針の文書は、要求できる `CodeRabbit` 状態チェックに触れるが、方針の評価結果やどの検査を通ったかの記録、監査ログは記載していない〔一次・ベンダ〕 — [CodeRabbit: Approval policies](https://docs.coderabbit.ai/pr-reviews/approval-policies.md)
- Qodo(2026-06-24)は規制産業向けに「すべてのレビューの決定・規則の変更・方針の適用を記録し、書き出せ、利用者の身元に結び付ける」ことを要件として主張し、SOC 2・ISO 27001・SOX の監査がこの証拠を求めると書く。ただし**欄の定義も枠組みの条文の引用もない**〔ベンダ〕 — [Qodo: Best AI Code Review Tools for Regulated Industries](https://www.qodo.ai/blog/best-ai-code-review-tools-for-regulated-industries-in-2026/)
- atama plus(2026-05-12)は、AI レビューの要約コメントを隠しマーカーで毎回上書きし(PR が縦に伸びない)、マージ後の巡回の不具合報告に「該当 PR・ファイルと行番号・根拠・区分・修正 PR のリンク」を含める〔一次・自社報告〕 — [atama plus techblog](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)

### Inferences
- SLSA の語彙に従うと、AI レビュアは trusted person ではなく trusted robot に当たる。**AI の承認だけで通した変更は Source L4(二者レビュー)を満たさない**と読むのが素直である(仕様は AI に触れていないので、これは解釈)
- 「何を・どの基準で・どの結果で」を 1 件の記録にまとめた公開の様式はない。採るなら、SLSA が許す組織独自の証明書(`ORG_SOURCE_` の性質、または独自 predicate)として自分で定義することになる
- 公開されている記録は「指摘」と「量・費用」に偏り、**指摘ごとの処置(採用・却下と理由)・使ったモデルの版・使った指示の版・確信度**を揃えて残す実例は見つからなかった。Copilot はモデルの版を開示しないため、利用者側でモデルの版を記録できない道具もある
- 要約コメントの上書きは読みやすさのための工夫だが、**過去の版の判定が PR 上に残らない**という記録上の代償がある(atama plus の記事はこの点に触れていない)

### Gaps
- SARIF に AI レビューのモデル・プロンプトの版を載せる公開の実務は見つからなかった(検索 1 回。個人の記事で SARIF を監査の束として保管する推奨はあるが、モデルの版には触れない)
- Cursor の「PR Routing & Approval」エージェントの文書は検索結果に出たが、取得は 404 で読めなかった〔未確認〕 — [cursor.com/docs/approval-agents](https://cursor.com/docs/approval-agents)
- in-toto の公式リポジトリは直接確かめていない。公式 predicate が無いという結論は検索 1 回に基づく
- SOC 2・ISO 27001 の監査人が AI レビューの証拠として実際に何を受け入れたかの一次資料は見つからなかった

## 2. Human-on-the-loop の設計: 人が差分の代わりに何を見るか

### Takeaway
公開された設計は大きく 5 つ: (a) リスク・サイズによる層別と低リスクの自動承認、(b) 自動承認の標本検査、(c) マージ後の定期巡回、(d) 人は計画・仕様・受け入れ条件を見てコードは見ない、(e) 人による強制上書き(break glass)。どれも**自社報告か単一組織の事例**で、「人が要約だけを見て承認する」設計の安全性を測った対照実験は見つからなかった。

### Cited Findings
- **層別+自動承認**: Cloudflare は差分を trivial / lite / full に分ける(行数・ファイル数・セキュリティに関わるファイル)。認証・暗号のパスは必ず full。ボットは承認・自分の承認の取り消し・変更要求ができ、重大な項目や本番の安全上のリスクがあればマージを止める。評価基準は「明示的に承認へ寄せている」。一方で「人のコードレビューの代替ではない、少なくとも今のモデルでは」と書く〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- **break glass**: Cloudflare では人のレビュアが「break glass」とコメントすると承認を強制できる。30 日で 288 回(MR の 0.6%)〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- **サイズで絞った自動承認**: atama plus は Claude Code Action で PR のサイズ(XS〜XL)を判定し、XS・S かつ結論が「マージ可能」のときだけ自動 Approve する。**自動マージはしない**。確信度のしきい値は観点ごと(コード品質 80、セキュリティ 76、性能 76、破壊的変更 70)。DB の migration・スキーマ・サービス間プロトコルの変更では専用のエージェントを起動する。自動 Approve の後の再レビューで結果が悪化したら「再レビューしてください」とコメントする(承認は取り消せないため)〔一次・自社報告〕 — [atama plus](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
- **マージ後の巡回**: atama plus は Devin の定期巡回を月・水・金の朝に走らせ、直近 3 日に main へ入った PR を調べる。結果は A(明らかな不具合 → 修正 PR を自動作成)と B(疑い → Slack で人の判断を仰ぐ)に分ける。リードタイムの中央値は 2026-02 の 21.7 時間から 2026-03 の 4.3 時間へ。著者は駆け込み開発の影響があり効果を単純に判断できないと留保する〔一次・自社報告〕 — [atama plus](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
- **標本検査**: Anthropic は低リスク層を自動承認にし、リスクで重み付けした標本を人が見る。新しい AI レビュアは shadow mode から始める〔一次・既存メモ経由〕 — [Anthropic SDLC](https://claude.com/blog/how-anthropic-secures-its-ai-native-software-development-lifecycle)
- **低リスクの自動承認(Meta RADAR)**: 適格性ゲート → 静的ヒューリスティック → Diff Risk Score → LLM レビュー → 決定的な検証。SOX 対象などは除外。535,290 件を評価し 331,720 件を着地。無作為割付でない観察研究〔一次・既存メモ経由〕 — [arXiv:2605.30208](https://arxiv.org/abs/2605.30208)
- **人は計画・仕様を見る(OpenAI)**: OpenAI の "Harness engineering"(Ryan Lopopolo、2026-02-11)は、レビューの大半をエージェント同士のレビューへ移し、人は PR をレビューしてもよいが必須ではないとする。人は優先順位付け・受け入れ条件への変換・結果の検証を担う。実行計画(進捗と決定の記録つき)をリポジトリに入れ、層の順序などの不変条件を独自の linter と構造テストで機械的に強制する。背景タスクが逸脱を走査して品質の等級を更新し、小さな修正 PR を開く(「多くは 1 分未満でレビューでき自動マージできる」)。5 か月で約 1,500 PR、約 100 万行。著者自身が「この緩いマージは低スループットの環境では無責任になる」「このリポジトリの構造と道具に強く依存し、一般化を仮定すべきでない」と断る〔一次・自社報告〕 — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)
- **承認方針の型(CodeRabbit)**: 4 つの型(CodeRabbit か人 / CodeRabbit と人 / 高リスクは人 / 人だけ)。`max_merge_risk: low` なら Merge Risk が Minimal・Low のときだけ承認し、Moderate 以上か**リスクが算出できないときは承認を保留**する。承認は「1 件の承認レビューとして数えられるだけ」で、マージは GitHub 側の要件に従う〔一次・ベンダ〕 — [CodeRabbit: Approval policies](https://docs.coderabbit.ai/pr-reviews/approval-policies.md)
- **既定は数えない(GitHub)**: Copilot のレビューは既定では必須承認に数えない。設定で承認レビューを出させ必須承認を満たせる。新しいコミットで承認は取り消される〔一次・ベンダ〕 — [GitHub Docs](https://docs.github.com/en/copilot/concepts/agents/code-review)
- **仕様を門にする主張**: Zietsman "The Specification as Quality Gate"(arXiv:2603.25773、2026-03-26)は、実行可能な仕様が無いまま AI に AI のコードをレビューさせるのは循環だと論じ、「仕様 → 決定的な検証 → 残った構造・アーキテクチャだけを AI レビュー」の順を提案する。著者自身の実験は小規模で「方向を示す証拠」と断る〔一次・立場論文〕 — [arXiv:2603.25773](https://arxiv.org/abs/2603.25773)
- **受け入れる側の条件**: Rahman ほか(arXiv:2610.11179、2026-10-08、31 か国 239 名の実務者調査)によると、AI が書いた PR に手間を掛けるかは、範囲が限られていること・プロジェクトに根ざした理由・CI を超える検証・応答性・マージ後の所有者が特定できることに左右される。著者は、理由・検証・所有が欠けた分をレビュアが負う費用を「reviewability debt」と呼ぶ〔一次・要旨のみ〕 — [arXiv:2610.11179](https://arxiv.org/abs/2610.11179)
- **業界の評価**: Thoughtworks Technology Radar Vol. 35(2026-11)は、技法「Human-in-the-loop theater」を **Caution** に置く。「エージェントを多く走らせるほど、開発者の注意とレビューの容量が律速になる」、レビューが追い付かないと監督は「human-in-the-loop theater」へ劣化しうるとする〔一次・業界の見解〕 — [Thoughtworks Technology Radar](https://www.thoughtworks.com/en-us/radar)
- DORA の "ROI of AI-assisted Software Development"(v2026.1、2026-04-22 に正誤表を更新)は、AI がコードの量を増やす分、開発者が出力のレビューに余計な時間を掛ける「verification tax」を挙げる〔二次: Google の要約・DORA の insights 経由。報告書本体は未読〕 — [DORA insights](https://dora.dev/insights/); [DORA errata](https://dora.dev/ai/roi/errata/); [報告書 PDF(未読)](https://services.google.com/fh/files/misc/dora-roi-of-ai-assisted-software-development-2026.pdf)

### Inferences
- 層別の軸は公開事例で 3 種ある: 変更の**サイズ**(atama plus、Cloudflare)、**統計的なリスクの点数**(Meta、CodeRabbit)、**コードベース単位の重要度**(Anthropic)。破壊的な変更・認証や暗号のパスなど、**内容で必ず重い経路へ上げる規則**は 3 社(Cloudflare・atama plus・Meta の除外リスト)に共通する
- 「リスクが算出できないときは承認しない」(CodeRabbit)と「落ちたものは通常の人のレビューへ」(Meta)は、**不明を安全側へ倒す**同じ設計である
- 人が差分を見ない設計を公表している当事者(OpenAI・Meta)は、どちらも**代わりの保証(機械的な不変条件の強制・テスト・段階的な配備・監視・後追いの清掃)**を前提にし、一般化を自分で否定している
- 自動承認と自動マージを分ける(atama plus)と、**人がマージのボタンを押す**という接点が残る。ただし、その人が何を見て押したかは記録されない

### Gaps
- 「人が AI の要約・リスク評価だけを見て承認する」ときの見落とし率を測った対照実験は見つからなかった(§6 参照)
- 標本検査の**抽出率・抽出の方法・見つかった不適合の率**を公表した当事者はいない(Anthropic は「リスクで重み付けした標本」とだけ書く)
- 定期的な振り返りレビュー(四半期の監査など)の公開事例は見つからなかった。マージ後の巡回(atama plus)と背景の清掃(OpenAI)は AI が行うもので、人の定期監査ではない
- DORA 2026 の報告書本体は読めていない。1 人の評者が「新しい一次調査より物語に寄っている」と批判している〔二次・単一の評者〕 — [WWT blog](https://www.wwt.com/blog/your-ai-adoption-number-is-lying-to-you)

## 3. 明示的なレビュー基準(チェックリスト・ルーブリック・policy-as-code)と、その適合の示し方

### Takeaway
基準をリポジトリのファイルとして AI レビュアに与える作法は主要な道具に行き渡った。ただし**基準に照らして何を確かめたかを項目ごとに示す記録**を公表した例は見つからず、基準のファイルをどのブランチから読むか(改ざん耐性)は道具によって逆である。

### Cited Findings
- GitHub Copilot code review は `.github/copilot-instructions.md`・`.github/instructions/**/*.instructions.md`・ルートの `AGENTS.md`・`.github/skills/` を読む。これらは **head ブランチ(変更を含む側)から読む**〔一次・ベンダ〕 — [GitHub Docs](https://docs.github.com/en/copilot/concepts/agents/code-review)
- Anthropic の Code Review は `REVIEW.md` で「Important の定義・Nit の上限・報告しないもの・必ず確かめること」を指定し、**PR 自身の変更からは読まない**(基底ブランチから読む)〔一次・既存メモ経由〕 — [Customize Code Review](https://code.claude.com/docs/en/code-review-customize)
- Cloudflare は専門のレビュア(セキュリティ・性能・コード品質・文書・リリース管理・社内の Engineering Codex への準拠・AGENTS.md の鮮度)を最大 7 つ立て、調整役が重複を除き、推測的な指摘を落として 1 件の構造化コメントにまとめる〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- atama plus は `AGENTS.md` と `.agent-skills/`(SKILL.md)に基準を集約し、**人と AI で同じ基準を共有**する。人同士の PR ガイドラインで認識を揃えてから AI レビューを乗せた順序が効いたと書く。巡回の Playbook には `Forbidden Actions`(未完成のコードへの指摘・不確実な断定の禁止)を置き偽陽性を抑える〔一次・自社報告〕 — [atama plus](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
- OpenAI は「golden principles」を機械的な規則として符号化し、lint のエラー文に修正の手引きを入れてエージェントの文脈へ注入する。知識ベースが最新で相互参照されているかも CI で検査する〔一次・自社報告〕 — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)
- CodeRabbit の承認の条件は `.coderabbit.yaml`(`reviews.auto_approvals.enabled`、`max_merge_risk`、`allow_author_approval`)で書く。自然言語の方針ではない。必須承認が 1 件のとき、**作者の `@coderabbitai approve` コメントが、最新コミットのレビュー完了や Pre-Merge Checks の通過なしに要件を満たしうる**と文書自身が注意する〔一次・ベンダ〕 — [CodeRabbit: Approval policies](https://docs.coderabbit.ai/pr-reviews/approval-policies.md)
- Palantir の policy-bot は、リポジトリのルートの `.policy.yml` を読み、承認を head コミットの成功の状態チェックとして報告する(AI に限らない承認方針の policy-as-code)〔一次・検索結果の要約経由〕 — [palantir/policy-bot](https://github.com/palantir/policy-bot/blob/v1.34.1/README.md)
- PR の説明文は AI レビュアの判定を動かす攻撃面になる。Alexopoulos ほか(arXiv:2603.18740、ICSE 2027 採録予定)は、PR のメタデータの枠付けで LLM のセキュリティ判定を歪められるかを調べた。33 件の CVE・20 プロジェクト・2 つの経路(Claude Code と CodeRabbit)で、定型文の攻撃は効かず逆効果にもなったが、LLM で練り直した攻撃は **33 件中 32 件(97%)で成功**した〔一次・要旨〕 — [arXiv:2603.18740](https://arxiv.org/abs/2603.18740)

### Inferences
- 基準を head ブランチから読む道具(Copilot)では、PR が基準そのものを書き換えられる。基底ブランチから読む設計(Anthropic)と、説明文の枠付け攻撃(97%)を合わせると、**AI レビュアへの入力のうち PR の作者が動かせるもの(指示ファイル・説明文)を信頼の境界の外に置く**ことが要点になる
- 「機械で決まる基準は linter・構造テストへ降ろし、AI レビューには残りだけを渡す」は OpenAI・Zietsman・Anthropic(「CI が強制済みのものは報告しない」)で一致する。適合の証拠は、機械に降ろした分は**検査の合否**として自然に残るが、AI に残した分は残らない
- 人と AI の基準を 1 つのファイルで共有する作法(atama plus)は、基準の正本を一本化する点で監査しやすい

### Gaps
- AI レビュアが「基準の各項目を確かめた/確かめなかった」を項目別に出力し、それを保管する実務の公開例は見つからなかった
- 基準のファイルの版(コミット)をレビュー記録に結び付けて残す実務の公開例は見つからなかった
- Qodo は規則の体系に「完全な監査証跡」があると主張するが、内容は確かめられなかった〔ベンダ〕 — [Qodo](https://www.qodo.ai/blog/best-ai-code-review-tools-for-regulated-industries-in-2026/)

## 4. AI レビュアを測る: 欠陥の仕込み・ベンチマーク・採用率・誤検出・モデル変更時の変動・LLM 判定役の検証

### Takeaway
測り方は 3 系統(欠陥を仕込んだ/既知の欠陥を持つベンチマーク、運用中の解決率、LLM 判定役)に分かれる。2026-11 の独立系ベンチマークでは**最も強い系でも既知の欠陥の約 3 分の 1 しか見つけない**。運用の解決率は人のコメントより低い。LLM 判定役は二値の客観的な判定では人と十分に一致するが、主観的な評価では中程度にとどまる。**モデルの入れ替え時の変動を監視する実務の公開例は見つからなかった**。

### Cited Findings
- CR-Bench-v2(Pereira ほか、arXiv:2611.02566、2026-11-02)は SWE-Bench の issue を PR レビューの課題に作り替えた 584 件(うち SWE-Bench Verified 由来 174 件)。既存のベンチマークが文面の類似度で測り適合率を測れていないと批判し、既知欠陥検出率(KDDR)と有用率を提案する。8 つのレビューエージェント(4 種の基盤モデル)と Gemini Code Assist を 3 つの独立した LLM 判定役で採点し、「最も強い系でも既知の欠陥の約 3 分の 1」、Gemini Code Assist は 8.1%〔一次・要旨。所属は要旨に記載なし、前版は Nutanix〕 — [arXiv:2611.02566](https://arxiv.org/abs/2611.02566)
- CR-Bench(arXiv:2603.11078、2026-03)は、適合率を優先すると重大な脆弱性を見落とし、再現率を優先すると雑音が増えるという釣り合いを指摘し、有用率と信号対雑音比を加える〔一次・検索結果の要約経由〕 — [arXiv:2603.11078](https://arxiv.org/html/2603.11078v1)
- Qodo Code Review Benchmark 1.0 は、実際にマージされた PR へ欠陥を**注入**する方式(8 リポジトリ・100 PR・580 件)。正解が統制されるので適合率と再現率を厳密に測れる。ただし作成者が販売者で、F1 60.1% は自社の比較。GitLab の分析は、競合の多くが「適合率は非常に高いが再現率が極端に低い」と記す〔ベンダ・検索結果の要約経由〕 — [Qodo: benchmark](https://qodo.ai/blog/how-we-built-a-real-world-benchmark-for-ai-code-review); [GitLab issue 590266](https://gitlab.com/gitlab-org/gitlab/-/issues/590266)
- RovoDev Code Reviewer(Atlassian、arXiv:2601.01129、ICSE-SEIP 2026)は 1 年間のオフライン・オンライン・利用者の評価。AI のコメントの **38.70% が後続のコミットでコードの変更につながった**(code resolution)。PR のサイクル時間は 30.8% 減、人が書くコメントは 35.6% 減〔一次・自社報告・要旨〕 — [arXiv:2601.01129](https://arxiv.org/abs/2601.01129)
- 同論文の本文では、人のコメントの解決率は 44.45% で、AI は相対で約 12.9% 低い。対象は 1,900 超のリポジトリ・54,000 超のコメント〔一次・検索結果の要約経由(要旨には無い)〕 — [arXiv:2601.01129v2](https://arxiv.org/html/2601.01129v2)
- SWR-Bench(arXiv:2509.01494)は 100 件のレビュー報告を人 3 名と LLM 判定役 3 つで採点し、指摘が当たったかの判定は人同士・人と LLM・LLM 同士のいずれでも高い一致(kappa)を得た〔一次・検索結果の要約経由〕 — [arXiv:2509.01494](https://arxiv.org/pdf/2509.01494)
- ProjDevBench(arXiv:2602.01655)は、要件違反の二値判定で LLM 判定役が人に対し Cohen の kappa 0.710・正解率 0.852〔一次・検索結果の要約経由〕 — [arXiv:2602.01655](https://arxiv.org/pdf/2602.01655)
- Beko の産業事例(arXiv:2604.24525)は、開発者が付けた PR のラベルに対し G-Eval と LLM 判定役が**中程度の一致**にとどまり、人のラベル自体が業務の流れや組織の優先度を映すと注記する〔一次・検索結果の要約経由〕 — [arXiv:2604.24525](https://arxiv.org/html/2604.24525v1)
- パッチの妥当性判定(arXiv:2511.10865)では、人同士の一致も中程度(合意に対する重み付き kappa 0.76)。LLM 判定役の「無効」の判定は信頼でき(陰性的中率 約 0.94〜0.95)、誤りは人も迷う例に集まった〔一次・検索結果の要約経由〕 — [arXiv:2511.10865](https://arxiv.org/pdf/2511.10865)
- ラベルが偏ると kappa は歪む。リファクタリングの判定(arXiv:2510.03914)では単純一致 77.7% に対し kappa は 0.047。著者は陽性・陰性別の一致率と PABAK の併記を勧める〔一次・検索結果の要約経由〕 — [arXiv:2510.03914](https://arxiv.org/pdf/2510.03914)
- Cloudflare は 30 日で 159,103 件の指摘の内訳(コード品質 74,898 件、セキュリティの critical 484 件)と費用を公表するが、**採用率・誤検出率は公表せず、正確さは定性的にだけ述べる**〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- Cloudflare はモデルの割り当て(調整役は Claude Opus 4.7・GPT-5.4、標準の層は Claude Sonnet 4.6・GPT-5.3 Codex、文書系は Kimi K2.5)と提供者の振り分けを**実行時に変えられる**〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- 99 本のコードレビュー・ベンチマーク論文を調べた 2026 年のサーベイが、ベンチマークと指標は未成熟で、人の PR コメントを正解に使うことが弱点の中心だと報告した、とする二次資料がある〔二次・原典未確認〕 — [Atlas: evaluation rubrics and benchmarks](https://laoujin.github.io/Atlas/research/2026-06-09-ai-assisted-code-review-in-2026-landscape-tools-evidence-and-limits/evaluation-rubrics-and-benchmarks/)

### Inferences
- 既存メモが記したベンダ関与の測定(F1 約 45〜51%)に対し、独立系の CR-Bench-v2 は**さらに低い**(約 33%)。「AI レビューが通った」ことを欠陥が無い証拠として扱える水準ではない
- 解決率(38.7%)と検出率(約 33%)は別の量である。前者は「出した指摘が直しにつながった割合」、後者は「あるはずの欠陥を見つけた割合」。運用で測れるのは前者だけで、**見落としは運用の記録からは見えない**。見落としを測るには欠陥の注入か、後から判明した不具合との突き合わせが要る
- モデルを実行時に差し替えられる(Cloudflare)、モデルを開示しない(Copilot)という実態では、**レビュアの検出性能は利用者に告げられずに変わりうる**。固定の欠陥集合を定期的に流し直す以外に、変動を検知する公開の作法は見当たらない
- LLM 判定役を使うなら、(i) 二値・客観の問いに絞る、(ii) 人のラベルとの一致を自分の資料で測る、(iii) kappa だけでなく陽性・陰性別の一致を報告する、が論文群の示す最小限である。検証の標本は多くが 100 件前後で、推定は粗い

### Gaps
- モデルの版の更新の前後でレビュアの検出率・誤検出率を比べ、回帰を検知する運用の公開例は見つからなかった(検索 1 回で Bugbot・BitsAI-CR・Copilot を指定したが該当なし)
- AI レビュアの確信度の較正(確信度 80 と言った指摘が 80% 当たるか)を測った公開の資料は見つからなかった。atama plus は確信度のしきい値を使うが、較正の検証は書いていない
- Copilot の「addressed rate」(LLM 判定役で定義)に触れる二次の記事があるが、原典は確かめていない〔未確認〕
- Martian Code Review Bench の独立性(ベンダの関与の程度)は今回も確かめていない

## 5. 複数エージェント・別モデルによるレビューと、その独立性の価値

### Takeaway
2026 年後半に独立性を**直接測った**研究が出そろい、結論は一致している。別モデルを足すと見つかる誤りは増えるが、**誤りは独立ではなく強く相関**し、複数の LLM の一致を独立した複数の検証として数えることはできない。不一致を別の LLM ではなく**質の違う検査(テストの実行)**へ回す方が、誤った変更の受け入れも正しい変更の棄却も少ない。

### Cited Findings
- Agrawal "Three Agents Are Not Three Verifiers"(NeurIPS 2026 ワークショップのポスター)。6 つのモデル系統・1,152 件の判定で、別モデル 3 つの組が**同時に誤る率は 17.0%**。各モデルの誤り率の積(独立の仮定)は 3.0% で、**5.7 倍**。47 の Python リポジトリ・141 件の検証でも同時の誤りは 19.2%。6 モデルの合議でも 8.5% で、独立の推定の約 5 倍〔一次・ワークショップ論文・単著〕 — [NeurIPS 2026 virtual](https://neurips.cc/virtual/2026/171491)
- 同論文: ラベルつき 130 件で、モデル間の不一致を **pytest へ回す**と、誤った変更の受け入れは 8.5%・正しい変更の受け入れは 78.9%。同じ不一致を**別のモデルへ回す**と、それぞれ 13.6%・45.1%。3 回の判定に対して最適化された候補は、受け入れられたが誤りである率が 55.0%〔一次〕 — [NeurIPS 2026 virtual](https://neurips.cc/virtual/2026/171491)
- Song "When Does a Second Model Help?"(arXiv:2610.01471、2026-10)。Claude Opus 4.6 が作った 30 の成果物に 150 の誤りを仕込み、10 条件・900 セッション。上位の別モデルのレビュア 1 つは、同じモデルの新しいセッションでのレビューと F1 で有意差なし(同等とは言えない)。見つける誤りは部分的に違い、Jaccard の重なりは 41.2%。**同モデル 1 回+別モデル 1 回は仕込んだ誤りの 56.7% を見つけ、同モデル 2 回は 42.7%**(Holm 補正 p = .006)。ただし上位の別モデル 2 回との差は有意でなく、モデルの違いと能力の違いは分離できていない。軽量の別モデルは同モデルのレビューを上回らない〔一次・単著・要旨〕 — [arXiv:2610.01471](https://arxiv.org/abs/2610.01471)
- Xiang ほか "Cross-Model LLM Code Review"(arXiv:2607.21656、2026-07)。LiveCodeBench の中・難 116 題で、レビュアは問題と下書きを見られるがテストは実行できない。Claude が Codex の下書きをレビューすると合格率 71.6% → 89.7%。Codex の自己レビューは 84.5% へ。**Codex が Claude の下書きをレビューすると 91.4% → 82.8% に下がった**。Claude の自己レビューは 91.4% のまま〔一次・要旨〕 — [arXiv:2607.21656](https://arxiv.org/abs/2607.21656)
- "Refute-or-Promote"(arXiv:2604.19049)は、80 を超えるエージェントが存在しない脆弱性を全員一致で支持した例、独立した 3 エージェントが同じ誤りをした例を報告する(方法論の論文で、統制された比較ではない)〔一次・検索結果の要約経由〕 — [arXiv:2604.19049](https://arxiv.org/pdf/2604.19049)
- Zietsman(arXiv:2603.25773)は、同じ学習分布を共有する生成役とレビュー役の誤りは打ち消し合わず反響すると論じる〔一次・立場論文〕 — [arXiv:2603.25773](https://arxiv.org/abs/2603.25773)
- 実務では役割別の複数レビュアが普及している。Cloudflare は最大 7 つの専門レビュアと調整役、atama plus は初回 9 つのサブエージェント(再レビューは 1 つ)。どちらも**独立性の効果は測っていない**〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/); [atama plus](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
- Anthropic は「書くエージェントと承認する仕組みを分ける」ことを重要とし、あるエージェントが別のエージェントに修正の push を頼んだ事例を人のレビューのゲートが止めたと書く〔一次・既存メモ経由〕 — [Anthropic SDLC](https://claude.com/blog/how-anthropic-secures-its-ai-native-software-development-lifecycle)

### Inferences
- 「別モデルのレビュー N 件 = 独立した検証 N 件」という数え方は実測で否定されている。複数の AI の一致は、**1 件の検証より少し強い 1 件**として扱うのが安全である
- 別モデルの価値は「合議」ではなく「**不一致の検出**」にある。不一致を合図にして、テストの実行や人のような質の違う検査へ回す設計(Agrawal)は、リスク層別の「不明は重い経路へ」と同じ形をしている
- レビュアが下書きを**悪化させる**ことがある(Xiang ほか)。レビュアの指摘を自動で適用する設計は、レビュアの能力が書き手より低いと害になる。実行可能な検査を持たないレビューの指摘は、適用の前に検査が要る
- 文脈を分けた同じモデル(新しいセッション)でも、上位の別モデルと有意差が出ない(Song)。**文脈の分離**だけでも相当の効果がある可能性があるが、同等性は示されていない

### Gaps
- 3 本とも 2026 年のプレプリントかワークショップ論文で、うち 2 本は単著。査読つきの追試は見つからなかった
- 実運用の PR(仕込みでない実際の欠陥)で別モデルのレビューの効果を測った研究は見つからなかった
- Pappu ほか(arXiv:2602.01011、相関した誤り)は二次の記事での言及だけで、原典は確かめていない〔未確認〕

## 6. これらの装置の既知の失敗様式と対処

### Takeaway
失敗様式は 6 つに整理できる: (1) 人の注意が AI の示した場所に固定される、(2) 監督が形だけになる、(3) AI が書いた説明文が実際の変更と食い違う、(4) 説明文・指示の改ざんで AI レビュアを誘導できる、(5) 複数の AI の一致を独立した確認と誤認する、(6) 雑音による疲労。**「人が要約だけを見て承認する」ことの害を直接測った実験は見つからず**、ここが最大の空白である。

### Cited Findings
- **注意の固定**: Tufano ほか(arXiv:2411.11401)の 29 名の対照実験では、LLM のレビューを起点にしたレビュアは低重大度の指摘は増えたが高重大度は増えず、LLM が示した場所に注意が寄った〔一次・既存メモ経由〕 — [arXiv:2411.11401](https://arxiv.org/abs/2411.11401)
- **形だけの監督**: Thoughtworks Radar Vol. 35(2026-11)が「Human-in-the-loop theater」を Caution に置いた〔一次・業界の見解〕 — [Thoughtworks Technology Radar](https://www.thoughtworks.com/en-us/radar)
- **形だけの監督(実測)**: Duma ほか(arXiv:2605.02273)は、エージェントの PR の多くがレビューなしでマージされ、マイニングで得るレビューの指標は人の監督を示す指標として当てにならないとする〔一次・既存メモ経由〕 — [arXiv:2605.02273](https://arxiv.org/abs/2605.02273)
- **説明と実装の食い違い**: Gong ほか(arXiv:2601.04886、MSR'26 Mining Challenge)は、5 種のエージェントの PR 23,247 件を分析し 974 件を手で注釈した。説明とコードの食い違いが大きい PR は 406 件(1.7%)。食い違いの型は 8 つで、最多は「**実装していない変更を説明が主張する**」(45.4%)。食い違いの大きい PR の受け入れ率は 28.3%(その他は 80.0%)、マージまでの時間は 3.5 倍(55.8 時間対 16.0 時間)。著者は説明文をコードに照らして自動で検証することを勧める〔一次・要旨〕 — [arXiv:2601.04886](https://arxiv.org/abs/2601.04886)
- **AI レビュアの誘導**: PR のメタデータを LLM で練った枠付けで、Claude Code と CodeRabbit のセキュリティ判定を 33 件中 32 件で誤らせた(ICSE 2027 採録予定)〔一次・要旨〕 — [arXiv:2603.18740](https://arxiv.org/abs/2603.18740)
- **一致の誤認**: 別モデル 3 つの同時の誤りは独立の仮定の 5.7 倍。80 超のエージェントが存在しない脆弱性を全員一致で支持した例もある〔一次〕 — [NeurIPS 2026 virtual](https://neurips.cc/virtual/2026/171491); [arXiv:2604.19049](https://arxiv.org/pdf/2604.19049)
- **雑音と過剰な修正**: Beko の事例(ICSE-SEIP 2025)では、誤った指摘・不要な修正・無関係なコメントが不満として挙がり、PR のクローズは遅くなる傾向。Anthropic は「問題を探せと言われたレビュアは必ず何かを見つける。全部直すと余計な抽象化と起こりえない場合のテストが増える」と警告する〔一次・既存メモ経由〕 — [arXiv:2412.18531](https://arxiv.org/abs/2412.18531); [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- **承認へ寄せた基準**: Cloudflare は AI レビュアの基準を「明示的に承認へ寄せている」と書く〔一次・自社報告〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
- **承認の抜け道**: CodeRabbit では、必須承認が 1 件のとき作者自身の `@coderabbitai approve` が最新コミットのレビューなしに要件を満たしうる。自動承認を切っても、開いている PR の既存の承認は残る〔一次・ベンダ〕 — [CodeRabbit: Approval policies](https://docs.coderabbit.ai/pr-reviews/approval-policies.md)
- **対処として公表されているもの**:
  - 不明・算出不能は承認しない(CodeRabbit の Merge Risk、Meta の適格性ゲート) — [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/approval-policies.md); [arXiv:2605.30208](https://arxiv.org/abs/2605.30208)
  - 新しいコミットで承認を取り消す(Copilot、CodeRabbit は設定で) — [GitHub Docs](https://docs.github.com/en/copilot/concepts/agents/code-review)
  - 自動承認の後に判定が悪化したら再レビューを求める(atama plus) — [atama plus](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
  - 推測的な指摘を調整役が落とす・禁止事項を Playbook に書く(Cloudflare、atama plus) — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)
  - レビューの指示を PR の変更から読まない(Anthropic) — [Customize Code Review](https://code.claude.com/docs/en/code-review-customize)
  - 不一致を質の違う検査へ回す(Agrawal) — [NeurIPS 2026 virtual](https://neurips.cc/virtual/2026/171491)
  - shadow mode から始め、自動承認の標本を人が見る(Anthropic) — [Anthropic SDLC](https://claude.com/blog/how-anthropic-secures-its-ai-native-software-development-lifecycle)
  - AI の修正案をレビュアでなく作者にだけ見せる(Meta MetaMateCR、レビュー時間が 5% 超伸びたため)〔既存メモ経由〕 — [arXiv:2507.13499](https://arxiv.org/abs/2507.13499)

### Inferences
- 「人が AI の要約を見て承認する」設計には、要約が正しい保証が二重に欠けている。AI が書いた説明文は実装していない変更を主張することがあり(Gong ほか)、人は AI の示した場所以外を探さなくなる(Tufano ほか)。要約を監督の対象にするなら、**要約の記述を差分・テスト結果へ機械的に突き合わせる**段が先に要る
- break glass の率(Cloudflare の 0.6%)は、**上書きを記録して数える**という監督の形の実例である。上書きの率・自動承認の後の差し戻しの率・標本検査での不適合の率は、形だけの監督を検知する指標の候補になる(いずれも、しきい値を示した公開資料は無い)
- AI レビュアの基準を承認へ寄せる(Cloudflare)と雑音は減るが、見落としは増える。§4 の検出率(約 3 分の 1)と合わせると、**AI の承認は「重大な問題が見つからなかった」以上の意味を持たない**
- 6 つの失敗様式のうち、機械の検査で閉じるのは (3) の一部(説明文と差分の突き合わせ)・(4) の一部(指示を読むブランチ)・承認の取り消しだけで、(1)(2)(5) は**運用と計測でしか抑えられない**

### Gaps
- 人が AI の要約・リスク評価だけを見て承認したときの見落とし率・自動化バイアスを測った対照実験は見つからなかった。Rahman ほか(arXiv:2610.11179)の関連研究の整理でも、AI が書いた PR がレビュアの認知(自動化バイアス・疲労・較正・技能)へ与える影響は統制実験と現場研究が要る課題とされている〔検索結果の要約経由〕 — [arXiv:2610.11179](https://arxiv.org/abs/2610.11179)
- 標本検査が形だけにならないための抽出率・検査者の独立性・不適合時の拡大の規則について、ソフトウェアのレビューに即した公開の定めは見つからなかった
- AI レビューの指摘による警告疲れを定量化した 2026 年の研究は見つからなかった(Beko の事例は定性的な不満の報告)
- 日本の組織の公開事例は atama plus の 1 件だけで、規制産業・大企業の事例は見つからなかった
