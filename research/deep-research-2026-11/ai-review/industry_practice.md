# AI コードレビューのマージ・承認フロー上の位置付け(製品の機能と各社の公開実務、2026-11 時点)

- 調査日: 2026-11-28(取得日はすべて同日)
- 方法: WebSearch・WebFetch・Tavily。WebFetch は要約モデルを通すため、引用は短い語句にとどめた。`code.claude.com` の 2 ページ(approvals-github-rules、approvals-policy)だけは原文がそのまま返ったので逐語で確かめた
- 表記: 〔一次〕= 当事者の公式文書・自社ブログ・原論文、〔二次〕= 報道・第三者の要約、〔自社報告〕= 当事者が測った数値で独立の検証なし、〔ベンダ〕= 販売者の主張、〔未〕= 原典を読めていない・検索結果の抜粋だけ
- 位置付けの 4 類型: (a) 助言のコメントだけ / (b) 阻止できる必須チェック / (c) 必須承認に数える承認 / (d) ある種類の変更で人のレビューを置き換える(自動承認・自動マージ)
- 既存メモとの関係: `research/422-deliberation/survey-422-2-external.md`(2026-11-04)と `research/282-survey-2026-09/themes/TH06-verification-independence.md`(2026-09-30)に既にある内容(Anthropic Code Review は承認しない、Anthropic 社内 SDLC のリスク層別、Meta RADAR、Microsoft、Google eng-practices、Copilot の 2026-09-01 public preview)は再掲しない。**差分だけを書く**

## 問い1: 製品は AI の承認をブランチ保護(必須承認)に数えさせるか。ベンダは何を勧めるか

### Takeaway

2026-11 時点で、主要製品の多くが「AI の承認を必須承認に数える」機能を**既定オフの選択機能**として持つに至った(GitHub Copilot は 2026-10-28 に GA、CodeRabbit・Greptile・Cursor・Anthropic Claude Approvals は提供中)。例外は GitLab Duo(承認はできるが必須承認に数えない)と OpenAI Codex(承認・必須承認の代替をしないと文書に書く)。どのベンダも「全 PR に一律で使う」ことは勧めず、低リスクへの限定・リスク上限・パス除外・人の必須承認は Git ホスト側の規則で課すことを勧める。

### Cited Findings

**GitHub Copilot code review — (a) が既定、(c) を選択可、2026-10-28 GA**

- 2026-09-01 に承認機能が public preview。"By default, Copilot will not approve pull requests." 承認の評価(approval assessment)は全レビューの概要コメントに出るが、"An approval assessment alone does not count toward merge requirements."。承認の提出は enterprise・organization・repository の各水準で有効化し、リポジトリ管理者は承認を許すファイルパスを選べる。push があると "its approval is dismissed just like a human reviewer's"〔一次〕 — [GitHub Changelog 2026-09-01](https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests)
- 2026-10-28 に承認機能が **GA**。有効にすると "that approval counts toward your repository's required approvals"、"behaves like a human reviewer's approval"。"Approvals are off by default."。同時に Max(複数提供元のモデルによる独立のレビューエージェント+集約エージェント)を public preview。Max は認証ロジックや共有ライブラリなど高リスクの変更向けと説明。人のレビューを勧める文言はこのページに無く、目的を "merge with confidence and spend less time waiting on review" と書く〔一次〕 — [GitHub Changelog 2026-10-28](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)
- 製品文書の現行文言(2026-11-28 取得): "By default, Copilot's reviews do not count toward required approvals for the pull request."。Copilot approvals を有効にすると必須承認の規則を満たす承認を出せる。併せて "Supplement Copilot's feedback with a human review."、"Always validate Copilot's feedback carefully." が残る。Copilot code review 自体がマージを阻止するとは書いていない(阻止は GitHub Code Quality の rulesets 側)〔一次〕 — [GitHub Docs: About Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review)
- TH06 が記録した「Docs は算入されないと書き、changelog と食い違う」は、2026-11-28 時点の Docs が「既定では数えない/有効化すれば数える」と両方を書く形になり、**食い違いは解消**している — [GitHub Docs](https://docs.github.com/en/copilot/concepts/agents/code-review)
- GitHub の 2025-07-14 の公式ブログ(Elle Shwer、Senior PM)は "The merge button still needs (and, in our view, always will need) a developer fingerprint."、"AI augments developer judgment; it can't replace it." と書いていた〔一次・ベンダ〕 — [GitHub Blog 2025-07-14](https://github.blog/ai-and-ml/generative-ai/code-review-in-the-age-of-ai-why-developers-will-always-own-the-merge-button/)
- CODEOWNERS・Copilot coding agent が作った PR を Copilot が承認できるか、については両 changelog とも記述なし。第三者の解説も「branch protection・CODEOWNERS との相互作用を GitHub が説明していない」と指摘〔二次〕 — [DevOps.com](https://devops.com/github-puts-copilot-in-the-approval-seat-for-pull-requests/)

**Anthropic — Code Review は (a)、新製品 Claude Approvals が (b)(c)(d) を方針ファイルで選ばせる(2026-11-23、beta)**

- 2026-11-23 に Claude Ship を発表。3 つのエージェント: Code Review(GA)、PR Steward(beta。CI 失敗・競合・レビュー指摘を直す。"designed not to approve or merge pull requests")、Claude Approvals(beta。チームがリポジトリに書いた承認方針を適用し、方針が許せば定型の変更を自分で承認し、特定の場合は人の署名を求める。「賢い CODEOWNERS」と説明)。Team・Enterprise、GitHub のみ。ZDR・HIPAA 構成・顧客管理鍵の組織は対象外。"Teams stay in control of where it runs and which changes need a person."。社内実績として、Claude Code チームのマージ PR は 6 月→9 月で 2 倍超、revert された PR の割合は 40% 超減〔一次・自社報告〕 — [Introducing Claude Ship](https://claude.com/resources/articles/introducing-claude-ship)
- Claude Approvals は PR にチェックを付ける。"The check blocks a merge only where you make it a required check in GitHub, and your branch rules decide what merges."(= (b) は利用者が必須チェックに指定した場合だけ)〔一次・逐語確認〕 — [Claude Approvals and your GitHub rules](https://code.claude.com/docs/en/approvals-github-rules)
- "Claude's approving review can meet a GitHub branch rule that requires one approval."、表でも "GitHub can count Claude's approving review as one approval."(= (c))。勧め: Claude Approvals チェックを必須にする所では GitHub 側の必須承認は 1 以下にし、人数は方針の `seats` で求める〔一次・逐語確認〕 — [approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)
- 人が誰も見ずにマージされうる条件を文書が自ら列挙: "With Approvals on, a pull request can merge with no person but its author looking at it, or with no person at all if a bot wrote it."。原因として `seats: 0`、作者が埋められる `seats: 1`、bot を入れる `from`、機械ユーザー、push の後も席を保つ `reuse`、どの規則も覆わないファイル(GitHub は neutral を通過と数える)、分類器の答えを読む条件(PR の本文が答えを誘導できる)を挙げる〔一次・逐語確認〕 — [approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)
- 方針ファイル `.claude/approvals.yml` の評決は `claude: approves | comments | blocks` と `seats`(必要な人数 0〜16)。出発点の例は `mode: observe` で「変更は 2 人。Claude のレビューが通れば 1 人で足り、Claude が承認する」(`override: if "claude/code_review = pass"`)。**作者は 1 席を埋められる**ので、この例を enforce すると「作者+Claude の承認」でチェックが通る〔一次・逐語確認〕 — [Claude Approvals policy file reference](https://code.claude.com/docs/en/approvals-policy)
- `approves` は "starts no review, so where the rule reads no classifier, Claude can approve a change that no review has read."(分類器を読まない規則では、誰もレビューしていない変更を Claude が承認しうる)〔一次・逐語確認〕 — [approvals-policy](https://code.claude.com/docs/en/approvals-policy)
- 方針と分類器の定義は**既定ブランチから読む**。PR 内の方針の変更は、その PR には適用しない。規則の結合は最も厳しい評決を採る(`blocks` > `comments` > `approves`)。規則が覆うファイルにどの規則も適用されない場合はチェックが失敗(fail-closed)。ただしどの規則も覆わないファイルは neutral(= GitHub 上は通過)〔一次・逐語確認〕 — [approvals-policy](https://code.claude.com/docs/en/approvals-policy)
- 保護ファイル(方針ファイル、`.claude/classifiers/`、ルートの `REVIEW.md`、`CODEOWNERS`、`.gitmodules`、`.gitattributes`、symlink、submodule ポインタ)の変更は通常、書き込み権限を持つ人を 1 人求める(作者でもよい)。`.gitattributes`・symlink・submodule ポインタを変える PR は規則に関わらず Claude は承認しない。それ以外(`.github`、`CLAUDE.md`、`AGENTS.md`、`.mcp.json`)は保護されないので自分で規則を書けと勧める〔一次・逐語確認〕 — [approvals-policy](https://code.claude.com/docs/en/approvals-policy)
- 指摘を閉じる権限: "Closing a finding changes no code, so people can lower `.severity` and pass a failed review with nothing fixed. Keep the lists short."〔一次・逐語確認〕 — [approvals-policy](https://code.claude.com/docs/en/approvals-policy)
- GitHub は自分が開いた PR の承認を許さないので、claude[bot] が開いた PR に Claude は承認を出せない(第 2 のアプリが無い限り)〔二次。検索結果の要約。一次の該当ページは未読〕 — [Work with Claude Approvals on a pull request](https://code.claude.com/docs/en/approvals-pull-requests)
- Code Review 単体は従来どおり承認も阻止もしない(422 メモ §1.1 で確認済み)。したがって Anthropic の製品は「Code Review = (a)」「Claude Approvals = 方針しだいで (b)(c)(d)」の二層になった — [Introducing Claude Ship](https://claude.com/resources/articles/introducing-claude-ship)

**CodeRabbit — (a) が既定、(b)(c) を選択可、リスク上限つき**

- Automatic Approvals は既定オフ。有効にすると、阻止すべき指摘があれば request changes、承認要件がすべて満たされれば approve。"It does not merge the pull request, and your Git provider's other merge requirements still apply."。"CodeRabbit's approval counts toward your Git provider's required approvals."。GitHub・GitLab・Azure DevOps・Bitbucket〔一次〕 — [CodeRabbit Docs: Automatic approvals](https://docs.coderabbit.ai/pr-reviews/automatic-approvals.md)
- 承認の要件: 最新コミットのレビュー完了、必須スレッドの解決、Pre-Merge Check の失敗なし、リスク上限内、チーム・パスの override による無効化なし。`min_blocking_severity`(major / critical)で阻止する重大度の下限を選べる〔一次〕 — [Automatic approvals](https://docs.coderabbit.ai/pr-reviews/automatic-approvals.md)
- リスク上限: `max_merge_risk`(minimal / low / moderate / high / critical)と `max_security_risk`。**既定は上限なし**(他の要件が満たされれば Critical でも承認する)。上限を超えると承認を保留し、以前の自分の承認を取り消す。"CodeRabbit never treats a missing assessment as low risk."。パス・チーム(作者の所属)ごとの override で承認を無効化でき、`approve`・`resolve` コマンドでは迂回できない。変更ファイルの全量やチームの所属を確かめられないときは承認を保留(fail-closed)〔一次〕 — [CodeRabbit Docs: Approval risk limits](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits.md)
- 勧め: 有効化の前に必要な承認数と、高リスクの変更に人の承認を要するかを決める。人のレビューを必須にしたいなら Git ホストのブランチ規則で課す("Withholding CodeRabbit's approval does not block merging.")。作者の自己承認コマンドは `allow_author_approval: false` で止める(既定は true)。設定の出所は、信頼された同一リポジトリの PR では**ブランチ側の `.coderabbit.yaml`** が既定で、既定ブランチ固定にするには別の設定が要る〔一次〕 — [Approval risk limits](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits.md)
- 文書は「どの設定も、CodeRabbit がマージ前に全 PR をレビューすることを保証しない」とも書く〔一次・検索結果の要約〕 — [CodeRabbit Docs: Status check](https://docs.coderabbit.ai/pr-reviews/status-check)

**Cursor — Bugbot は (a) が既定で (b) を選択可、別製品 PR Routing & Approval が (c)(d)**

- Bugbot のチェックの結論は `success` / `neutral` / `failure`。指摘があっても既定は `neutral`。"Requiring the status alone does not block merges on findings because findings default to `neutral`."。fail-on-unresolved を有効にすると未解決の指摘で `failure`。リポジトリ設定は PR の base ブランチから読む("a PR cannot change how Bugbot reviews itself")〔一次〕 — [Cursor Docs: Bugbot](https://cursor.com/docs/bugbot)
- PR Routing & Approval: レビュアを割り当て、"can approve low-risk PRs when your criteria are met. It does not replace a full code review."。リスクスコア、承認方針ファイル、AI レビュアの指摘、設定で判断する。Maximum Risk Threshold が承認できる最高のリスク水準。"If Bugbot or Security Agents report findings that need human review, PR Routing & Approval will not approve the PR."。レビュアの割当ては base ブランチの CODEOWNERS と最近のコミットに根拠がある者だけ〔一次・Tavily の抜粋〕 — [Cursor Docs: PR Routing & Approval](https://cursor.com/docs/approval-agents.md)
- 利用者の報告: 承認エージェントが Cloud Agent の作った PR を承認しない(Bugbot のコメントが無いと方針で阻止)、必須にした Bugbot チェックが merge queue で報告されず待ち続ける〔二次・フォーラム〕 — [Cursor Forum](https://forum.cursor.com/t/approval-agent-wont-approve-cloud-agent-created-prs/163659); [Cursor Forum (merge queue)](https://forum.cursor.com/t/allow-bugbot-to-pass-github-merge-queue/151304)

**Greptile — (c)(d) を beta で提供、低リスクに限れと明記**

- Auto-approve(beta)は、低リスクでバグなし(5/5 のレビュー)と評価した PR を承認する。"We recommend using it only for low-risk changes, not as a universal rule for every PR."、"Do not enable it broadly across all PRs."。リスク上限、自然文のリスク定義、作者・リポジトリ・対象ブランチ・ラベル・キーワード・パスの絞り込み。Low は docs・テスト・スタイル・小さなコード変更向けで、高い水準は「別の人のレビューなしで Greptile が承認してよい場合だけ」。GitHub・GitLab・Bitbucket Cloud・Gitea〔一次・ベンダ〕 — [Greptile Docs: Auto-approve PRs](https://www.greptile.com/docs/code-review/auto-approve-prs.md)

**GitLab Duo — 承認と変更要求はできるが、必須承認には数えない**

- GitLab 19.5 で beta(フラグ `duo_code_review_decisions`、既定オフ)、19.6 で GitLab.com・Self-Managed・Dedicated で有効化。指摘が無ければ承認、あれば変更要求。**"An approval from GitLab Duo does not count toward required approvals."**。一方、Duo の変更要求は人の変更要求と同じくマージを阻止する(後続レビューで Duo が承認するか、利用者が迂回するまで)。= (b) 寄りで (c) ではない〔一次〕 — [GitLab Docs: Code Review Flow](https://docs.gitlab.com/user/duo_agent_platform/flows/foundational_flows/code_review/)
- 開発側の MR(!254981)には「nested counts の設定が有効なときだけ Any approver 規則を満たす」とあり、文書と食い違う〔一次(MR)・検索結果の要約。現行の文書を正とした〕 — [GitLab MR !254981](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/254981)

**OpenAI Codex — (a)。承認の代替ではないと明記**

- 公開文書は Codex のレビューを人のマージ承認の前の信号として位置付け、レビュー規則は "don't replace tests, branch protections, or required approvals" と書く〔一次の引用を第三者経由で確認・検索結果の要約〕 — [OpenAI Developers: Codex code review in GitHub](https://developers.openai.com/codex/integrations/github.md)

**Graphite / Vercel Agent / その他**

- Graphite Agent が自分で承認する機能の文書は見つからなかった。Graphite の文書は人のレビュアと並んで働くものと説明(不在の観察であり、機能が無いことの確認ではない)〔一次・検索結果の要約〕 — [Graphite Docs: AI reviews setup](https://graphite.com/docs/ai-reviews-setup)
- Vercel Agent Code Review の設定に "Under PR Approval, choose whether to auto-approve low-risk PRs or not." がある〔一次・ベンダ〕 — [Vercel KB: Vercel Agent code review](https://vercel.com/kb/guide/vercel-agent-code-review)
- cubic も方針モードとパスの許可リストつきの auto-approval を持つ〔一次・検索結果の要約〕 — [cubic Docs: Auto approval](https://docs.cubic.dev/ai-review/auto-approval)

**製品の比較(2026-11-28 時点)**

| 製品 | 既定 | 承認を出せるか | 必須承認に数えるか | 阻止できるか | 絞り込みの手段 | 設定の出所 |
|---|---|---|---|---|---|---|
| GitHub Copilot code review | コメントのみ | 可(既定オフ、2026-10-28 GA) | 数える | Copilot 自体は記述なし | パス | 管理設定(指示は head ブランチ=TH06) |
| Claude Code Review | コメント+neutral のチェック | 不可 | — | 不可(利用者の CI で) | レビュー水準 | base/既定ブランチ |
| Claude Approvals(beta) | observe から開始を推奨 | 可(`claude: approves`) | 1 承認として数えうる | 必須チェックにすれば可、`blocks` も可 | パス・分類器・PR の事実・席 | 既定ブランチ |
| CodeRabbit | コメントのみ | 可(既定オフ) | 数える | request changes・必須チェック | merge/security リスク上限、パス、チーム | 既定は PR ブランチ側(変更可) |
| Cursor Bugbot / Routing & Approval | neutral | 可(別機能) | 承認レビューとして(明示の文言は未確認) | fail-on-unresolved で可 | リスク閾値、方針プロンプト | base ブランチ |
| Greptile(beta) | コメントのみ | 可 | 承認レビュー(明示の文言は未確認) | 未確認 | リスク上限、パス、作者、ラベル | 管理画面+`.greptile` |
| GitLab Duo | コメントのみ | 可(19.5〜) | **数えない** | 変更要求で阻止 | — | 管理設定 |
| OpenAI Codex review | コメントのみ | 文書上は代替しない | — | — | AGENTS.md | — |

### Inferences

- 「AI レビューは承認ではない」は、2025 年には製品の既定であり主張でもあった(GitHub の 2025-07 のブログ)が、2026-11 には**既定にすぎなくなった**。422 メモの S1(AI レビューを承認とみなさない)は「Anthropic 製品・GitHub の既定が一致」を根拠にしていたが、両社とも 2026-10〜11 に承認を数える機能を出した。S1 を採るなら「業界の既定に合わせる」ではなく「本標準が課す」と書く必要がある
- 製品の設計は 3 点で共通する: (1) 承認は既定オフ、(2) 承認とマージを分ける(承認しても他の必須チェック・保護は残る)、(3) 人の必須レビューは製品ではなく Git ホストの規則で課させる。裏返すと、**人のレビューの必須を保つ責任は利用者の設定にあり、製品は保証しない**(CodeRabbit・Anthropic とも文書で明言)
- 安全側の既定が製品で分かれる。CodeRabbit はリスク上限が既定で無制限、Anthropic の出発点の例は作者+Claude で通る。どちらも「有効にしただけ」で作者以外の人が誰も見ない経路が開く。Anthropic の文書がその経路を列挙して開示している点は、開示の作法として参考になる
- レビュー設定・方針をどのブランチから読むかは改ざん耐性の要点で、Anthropic(既定ブランチ)・Cursor(base)は PR から変えられない設計、CodeRabbit は既定で PR ブランチ側を読み、Copilot の指示は head から読む(TH06)。承認を数えるようになった今、この差は 422 メモ S5 の時点より重い

### Gaps

- Copilot の承認と CODEOWNERS・「最新の push の承認を要求」・Copilot coding agent が作った PR との相互作用: 一次文書に記述を見つけられなかった
- Qodo・Sourcery・Google Gemini(Gemini Code Assist / Jules)のレビューが承認を必須承認に数えるか: 今回の検索では一次資料に当たれなかった。**信頼できる出典なし**
- Claude Approvals の `approvals-setup`・`approvals-classifiers`・`approvals-pull-requests` の各ページは未読(分類器 `claude/code_review`・`claude/diff`・`repo/change_risk` の定義、observe mode の詳細、claude[bot] が開いた PR の扱いの原文)
- Cursor・Greptile の承認が GitHub の必須承認に数えられることの明示の文言は未確認(承認レビューを出す以上、GitHub は数えると推定される)
- 各製品の承認の誤り率(承認した PR の revert・障害率)を、利害関係のない第三者が測った資料は見つからなかった

## 問い2: 公開された各社の実務。誰が、どの種類の変更で、どんな条件で AI レビューに人のレビューを置き換えさせているか

### Takeaway

2026 年に「低リスクの変更は AI の承認で人のレビューを省く」実務を自社ブログで公開した組織は、Meta・Anthropic(既存メモ)に加えて Cloudflare、Vercel、Intercom、Customer.io、Rewind、Ona、Tessl、Duckbill、カウシェ(日本)などに広がった。ただし大半は**ツールを売る側か小〜中規模の SaaS** で、数値は自社報告。Google・Microsoft・Uber・OpenAI(公開文書)・Amazon は AI を助言または追加の層に置き、人の承認を残している。指定された Shopify・Stripe・Atlassian・LinkedIn・メルカリ・サイボウズ・LayerX・DeNA・CyberAgent については、AI に承認させる運用の一次資料を見つけられなかった。

### Cited Findings

**(d) 寄り: 低リスクで AI の承認が人のレビューを置き換える**

- **Cloudflare(2026-04-20)**: OpenCode を使う CI 内の多エージェントレビュー。結果は 4 段で、問題なし・軽微のみは **承認**(approved / approved_with_comments)、警告が複数でリスクの型を示す場合は以前の bot 承認を取り消す(`POST /unapprove`)、critical または本番安全のリスクは変更要求で**マージを阻止**。"The bias is explicitly toward approval."。人が `break glass` とコメントすると AI の所見に関わらず強制承認(288 回、MR の 0.6%)。リスク層は差分の規模で決める(Trivial ≤10 行: 2 エージェント、Lite ≤100 行: 4、Full >100 行または `auth/`・`crypto/` などのセキュリティ上重要なパス: 7 以上)。2026-03-10〜04-09 に 5,169 リポジトリ・48,095 MR・131,246 実行。"This isn't a replacement for human code review, at least not yet with today's models."。**bot の承認が人の必須承認の数に入るかは記事から読み取れなかった**〔一次・自社報告〕 — [Cloudflare Blog: Orchestrating AI Code Review at scale](https://blog.cloudflare.com/ai-code-review/)
- **Vercel(2026-04)**: 最大のモノレポ(週 400 超の PR)で、エージェントが PR の 58% を人のレビュアなしでレビューしてマージ。平均マージ時間 29 時間 → 10.9 時間(62% 減)。認証・決済・インフラの変更は人へ。低リスクとして人のレビューを省いた 671 件の revert は 0。"Merging agent-generated code can be dangerous." と注意書き〔一次だが **原文は 2026-11-28 時点で 404(.md 版も 404)。数値は検索結果の抜粋と第三者の引用による**〕 — [Vercel Blog(404)](https://vercel.com/blog/58-percent-of-prs-in-our-largest-monorepo-merge-without-human-review); 保存版 https://web.archive.org/web/20260407105633/https://vercel.com/blog/58-percent-of-prs-in-our-largest-monorepo-merge-without-human-review ; 引用元: [dainemawer.com](https://www.dainemawer.com/agents-delete-safeguards-in-migrations)
- **Intercom(公開日は未確認、2026-06-01 より前)**: 主要 2 コードベースの PR の 93% 超がエージェント主導。**19% 超(図では 19.2%)が人のレビュアなしで自動承認**、60% を AI が評価。自動承認は安全性を上げると主張〔一次・自社報告・Tavily の抜粋〕 — [Intercom Blog: AI is approving our pull requests](https://www.intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe)
- **Customer.io(公開日の記載なし)**: "We taught AI to approve pull requests for merging."。変更を Routine(文書・設定・軽微。基本の証拠で足りる)/ Structural(複数コンポーネントの改修。強い証拠が要る)/ Critical(アーキテクチャ・インフラ・破壊的変更。人の判断が必須)に分ける。複雑さと品質を別の次元として扱い、触れた領域のうち最も高いリスクを適用。AI が PR の 60% 超を承認、500 件の AI 承認 PR で本番障害 0、マージ時間の中央値 3.5 時間 → 33 分。人のレビューへ回った高リスク PR の承認は約 1 日と基準より遅くなった。"We choose safety over approval rate."。標本検査・停止スイッチ・shadow mode の記述は無い〔一次・自社報告〕 — [Customer.io: How we taught AI to approve pull requests](https://customer.io/learn/how-we-work/how-we-taught-ai-to-approve-pull-requests)
- **Rewind(2026-06-01、Dave North)**: 「慎重に区切った集合」の低リスク変更(typo、依存の更新、設定の微修正、社内 Ruby ライブラリの機械的な gem 更新)を bot が承認。**"Auto-approve is not auto-merge."**(bot は APPROVE を出すがマージしない。CI・ブランチ保護・レビュア数の規則は残る)。承認可否を決めるのはモデルではなく、**決定的で単体試験つきの評決エンジン**。リポジトリごとの方針は CODEOWNERS で保護した YAML。認証・認可・秘密情報・暗号・インフラ・ガバナンスのファイル、「将来の変更を誰が承認できるかを変える変更」は常に人。人でない作者の PR は bot がレビューできるが人なしではマージできない("The bot never both writes and ships alone.")。12 以上の専門レビュア+別ベンダ(Copilot)は助言のみ。1 週間の shadow mode、昇格の門は人との一致 90%(実績は約 99%)。自動承認は PR の約 40%。bot 承認の PR に結び付く revert・障害は 0(小標本と自ら断る)。SOC 2 CC8.1・ISO 27001 A.8.32・ISO 42001 への対応づけと四半期の正式レビュー、13 シナリオのリスク評価、GRC の初期からの関与を記載〔一次・自社報告〕 — [Rewind Blog](https://rewind.com/blog/ai-approve-pull-requests-safely/)
- **Ona(旧 Gitpod、2026-04-09)**: 2026-03-13 に切替。低リスクの条件は 6 つすべて: 変更 1,000 行未満、protobuf の変更なし、DB migration なし、インフラ・CI 設定の変更なし、認証・認可ロジックの変更なし、監査ログ・監視の変更なし。"Automated classification is non-negotiable."(技術者の自己申告は不可)。**"The AI agent can approve the review, but a person always clicks the merge button."**、"Human merge authority is the trust anchor."(SOC 2 上の追跡可能な承認の事象は人のマージ)。評価ロジック・基準・プロンプトの変更は責任者の承認が要り、モデルの入替えは方針の重要な変更として扱う。リードタイム中央値 4.1 時間 → 1.1 時間、最初の承認まで 2 時間 49 分 → 3.8 分、4 週のマージ数 1,316 → 4,149。自動承認した PR の障害率・誤り率は報告していない〔一次・自社報告・ベンダ〕 — [Ona: Auto-approving low-risk PRs](https://ona.com/stories/auto-approving-low-risk-prs)
- **Tessl(2026-10-16)**: 週 1,200 超のエージェント作成 PR。"about 75% of PRs have merged without a human correcting the agent or discussing the engineering"。**この文言は「人の承認なし」とは言っていない**(人が訂正・議論しなかった割合)。8.5% はレビューが 5 巡を超えた〔一次・自社報告・ベンダ〕 — [Tessl Blog](https://tessl.io/blog/75-of-tessls-prs-now-merge-without-human-review)
- **Duckbill Group**(Mike Julian、CEO): リスク基準のレビューへ移行。公開 API/MCP、認証、デザインシステム、追加的でない DB スキーマ、エージェントの skill に触れる変更は人のレビュー。マージ PR 353 → 684、人のレビューなしの PR のマージ時間の中央値 1 時間、ありは 26 時間〔二次: Pragmatic Engineer 2026-09-08 経由〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- **Weaviate**(CTO): "90% is left to agents, with humans in the loop for critical scope decisions and exit criteria."〔二次: 同上〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- **Augment Code(2026-05)**: 自社の Cosmos が各 PR を自動承認/深いレビュー/ペアのレビュアへリスクで振り分ける〔一次・ベンダ・検索結果の要約〕 — [Augment Code Blog](https://augmentcode.com/blog/solving-code-review-with-cosmos)
- **Rootly(2026-11-17、提案のみ・未実施)**: 2026-08-01〜11-05 にマージした 3,661 PR を分析。**90.5% は人のレビューコメントなしで承認**、43.3% は最終 head より前のコミットで承認、人の変更要求は 1.1%、24.4% は 500 行/時で読むより速く承認。リスクラベルの 69% は作者のアカウント(多くはコーディングエージェント)が付けた。作者とレビュアのリスク評価の一致は約 77%、レビュアが高く評価 約 22%。提案する規則: レビュアが確認した `risk:low` + 現在の head でスコア 5 + 機微なパスに触れない。migration・認証と権限・課金・CI とデプロイ設定・依存の変更は常に人。PR を書いたエージェントは承認できない、承認はコミットに結び付け push で無効、revert・7 日以内の修正・障害を監視、月次の人の標本検査、単一の停止スイッチ、重大な障害で方針を停止。より広い規則(スコア 4〜5)なら該当した過去 19 件のうち AI は実質的な問題 3 件を見逃していた。"The historical analysis gives me reasons to test this rule, not enough evidence to turn it on."、"We haven't started shadow mode."〔一次・自社データ〕 — [Rootly Blog](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)

**日本**

- **カウシェ(2026-04、Zenn の自社 Publication)**: "PRの83%が人間のコードレビューを経ずに自動でマージされています"。GitHub Actions 上の Claude Code Action が PR を自動で Approve し、CI が通れば**自動マージ**(= (d)。承認だけでなくマージまで)。前提: toC の EC、1 つのモノレポ、決済・認証など不可逆な領域は人がレビュー、それ以外はロールバックや修正デプロイで迅速に対応できる。人が見る 17% は DB スキーマ・設計判断・アーキテクチャ変更。設計方針の共有は実装前の Design Doc レビューで行う。レビュールールを毎晩自動で改善する仕組み(見逃し・誤判定を計測)。約 4 か月運用。"AIが検出できるのはルール化できるパターンに限られていて、設計のトレードオフやビジネス上の妥当性の判断は人間にしかできません"〔一次・自社報告・Tavily の抜粋。全文は未読〕 — [カウシェ Tech Blog (Zenn)](https://zenn.dev/kauche/articles/e051583461c181)
- **Dependabot の PR を AI レビュー+自動マージする action(Zenn、dev_commune)**: semver ごとに戦略を分ける。patch は開発元の検証(npm provenance)だけで自動マージ、minor は AI がレビューし問題なければ Approve → Merge、それ以外は AI がコメントだけ残し Approve しない〔一次・個別組織〕 — [Zenn: dev_commune](https://zenn.dev/dev_commune/articles/85e6cf7049a4ce)
- **atama plus(Zenn)**: 約 10 名のチームでエージェントが PR を量産し人のレビューが追い付かなくなった問題と解消策〔一次・**本文は未読**。自動承認の有無は未確認〕 — [atama plus techblog (Zenn)](https://zenn.dev/atamaplus/articles/resolve-review-bottleneck)
- メルカリ・サイボウズ・LayerX・DeNA・CyberAgent が AI に承認権限を持たせている、または持たせないと明言する一次資料は、今回の検索では**見つからなかった**(TH06 の FND-0228 が引く「人が diff ではなく AI のレポートで承認を判断する構成」の国内報告は別件)

**(a) にとどめる・人の承認を残す**

- **OpenAI(2025-12-01、Alignment ブログ)**: "within OpenAI every PR is automatically reviewed"。レビュアは "a support tool, not a replacement for careful judgment"、"Over reliance is a serious risk."。再現率をやや下げて適合率を取る("Precision is more important for usability than recall")。Codex が全部を書いた PR の 36% にコメントし、その 46% で作者がコードを変更(人が書いた PR は 53%)。外部では 1 日 10 万超の PR(2025-10 時点)。**承認・阻止についての記述は無い**〔一次・自社報告〕 — [OpenAI: Scaling code verification](https://openai.com/safety-alignment/scaling-code-verification/)
- OpenAI についての二次情報は割れる。The New Stack は Codex のエンジニアリング責任者の話として「セキュリティの指摘は例外なくマージを阻止し、強制に人のレビュアを要しない」と報じ〔二次・検索結果の要約〕、Pragmatic Engineer(2026-09-08)は OpenAI が blast radius によるリスク基準の方式を採ると書く(閾値は不明)〔二次〕 — [The New Stack](https://thenewstack.io/openai-ai-code-review/); [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- OpenAI の harness engineering の記事(2026-02): "our bottleneck became human QA capacity"。Codex が自分の変更をローカルでレビューし、追加のエージェントレビューを依頼し、エージェントのレビュアが満足するまで反復〔一次・検索結果の要約。人の承認の扱いは未確認〕 — [OpenAI: Harness engineering](https://openai.com/index/harness-engineering/)
- **Uber uReview(2025-08-12)**: 週約 65,000 件の diff の 90% 超を分析、コメントの 75% が有用と評価、65% 超が対処された(人のコメントは 51%)。"second AI reviewer" として人のレビュアに届く前に作者が直せる位置に置く。"treats automation not as a substitute for human insight"。阻止・承認の記述は無い(= (a) と読める)〔一次・自社報告〕 — [Uber Blog: uReview](https://www.uber.com/blog/ureview/)
- **Anthropic(Bun の Jarred Sumner の話として)**: 低リスクの変更でも**人がマージしている**。いずれは「別の Claude インスタンス」にマージさせるのが目標。Bun は CodeRabbit・GitHub Code Review・Claude Code Review を併用〔二次: Pragmatic Engineer 2026-09-08〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)。422 メモ §1.2 の一次資料(2026-07-21、低リスク層は自動承認+標本検査)と**部分的に食い違う**: 承認を自動化しても、マージの操作は人に残している、と読めば両立する(Ona・Rewind と同じ形)が、確証は無い
- **Amazon(2026-03-10 報道)**: Financial Times が入手した社内メール(Dave Treadwell、SVP)を基に、"Gen-AI assisted changes" と結び付けられた "high blast radius" の "trend of incidents" を受け、**上級エンジニアを AI 生成コードの人のチェックポイントにした**と報道。若手・中堅の AI 支援の変更に上級者の sign-off を求める。Amazon の公式見解は記事に無い〔二次。原報道(FT)は未読。障害の経緯は媒体間で食い違う〕 — [The Decoder](https://the-decoder.com/amazon-makes-senior-engineers-the-human-filter-for-ai-generated-code-after-a-series-of-outages/); [TechRadar](https://www.techradar.com/pro/amazon-is-making-even-senior-engineers-get-code-signed-off-following-multiple-recent-outages)
- **WeTravel**: ノイズが多すぎるとして AI レビューを採用せず。6 月の再評価でも不足〔二次: Pragmatic Engineer〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- Google(Critique・AutoCommenter)、Microsoft、Meta RADAR は既存メモ(422 §2.1〜2.3)のとおりで、今回新しい一次資料は見つからなかった

**実務の比較**

| 組織 | 公開 | AI の位置 | 人に残す範囲 | マージの操作 |
|---|---|---|---|---|
| Cloudflare | 2026-04-20 | 承認・取消・阻止 | 「置き換えではない」。`break glass` で人が上書き | 未確認 |
| Vercel | 2026-04 | 低リスクは人なしでマージ(58%) | 認証・決済・インフラ | エージェント〔未〕 |
| Intercom | 2026(日付未確認) | 19% 超を自動承認 | 未読 | 未読 |
| Customer.io | 日付なし | 60% 超を承認 | Critical(アーキテクチャ・インフラ・破壊的変更) | 未確認 |
| Rewind | 2026-06-01 | 約 40% を承認 | 認証・秘密・インフラ・ガバナンス、非人間の作者の PR | **人**(承認≠マージ) |
| Ona | 2026-04-09 | 低リスクを承認 | 6 条件のどれかに外れたもの | **人** |
| カウシェ | 2026-04 | 承認+**自動マージ**(83%) | 決済・認証・DB スキーマ・設計・アーキテクチャ | 自動 |
| Meta RADAR | 2026-05(既存メモ) | 承認+着地 | SOX・OSS・追加レビュー対象など | 自動 |
| Anthropic | 2026-07-21(既存メモ)、2026-09 の二次 | 低リスク層を自動承認 | 規制対象・重要なコード | 人(二次情報) |
| OpenAI | 2025-12-01 | 全 PR をレビュー(コメント) | "support tool" | 人(公開文書) |
| Uber | 2025-08-12 | コメント | 人のレビュー | 人 |
| Amazon | 2026-03 報道 | — | AI 支援の変更に上級者の sign-off を**追加** | 人 |

### Inferences

- 置き換えの軸は**どの事例でも「変更のリスク層」**(触れるパス・領域、規模、不可逆性)であり、「PR の中の論点を抜き出して人がそこだけ見る」ではない。422 メモの判定(立場 B が実態)は、新しく見つけた 10 件前後でも変わらない
- 人に残す領域の一覧はほぼ共通: 認証・認可、決済・課金、DB スキーマ・migration、インフラ・CI/デプロイ設定、秘密情報・暗号、公開 API、依存の変更、そして**「誰が承認できるかを決めるファイル自体」**(Rewind、Anthropic の保護ファイル、Ona の評価ロジック)。最後の項目は 2026 年の事例に共通して現れ、422 メモ S5 を裏づける
- 「承認」と「マージ」を分け、マージの操作を人に残す型(Ona、Rewind、Anthropic の二次情報)と、マージまで自動にする型(カウシェ、Vercel、Meta)がある。前者は監査(SOC 2 の変更管理)の説明を人のマージに置いている。本標準が「人が触る場所」を定めるなら、**承認とマージのどちらを人の接点とするか**は別々に決められる
- 公開事例は生存者バイアスが強い。発信者の多くはレビュー製品・エージェント基盤を売る側(Vercel、Ona、Tessl、Augment、Cloudflare は自社スタックの紹介)で、数値は自社報告、比較は切替前後か選択された低リスク群との対比(RADAR と同じ交絡)。Customer.io は高リスク PR の承認がかえって遅くなったと書いており、人の注意が改善したことを示す測定は今回も無い
- Rootly の事前分析(人の承認の 90.5% がコメントなし、43.3% が古いコミットへの承認)は、「人の承認が既に形だけ」という現状の定量的な記録として有用。AI 承認の正当化に使われる典型の論拠(置き換える対象の人のレビューが既に薄い)でもある

### Gaps

- Shopify・Stripe・Atlassian・LinkedIn: AI レビューを承認として数える/数えないと述べる自社の一次資料を見つけられなかった(Atlassian RovoDev は TH06 にコメント品質の数値があるだけ)
- Google・Microsoft・Uber が低リスク変更の人のレビューを省いているかどうか: 公開資料では確認できなかった
- Vercel の原文が 404 のため、リスク分類の方法・停止条件・監査の仕組みは未確認。削除・移動の理由も不明
- Intercom の記事の公開日、除外する領域、ガードレールの詳細は未読
- カウシェの記事の全文(品質担保の前提の節、見逃し数の実測値)は未読。国内大手の事例は見つからず、**国内の公開事例は小規模組織の 1〜2 件に限られる**
- Cloudflare の bot 承認が GitLab の必須承認に数えられているか(承認規則の設定)は記事から読み取れなかった
- OpenAI 社内で低リスク変更が人の承認なしでマージされているか: 一次資料なし。二次情報は割れている

## 問い3: 2025 年から 2026 年にかけて、低リスク変更で AI レビューを承認に数える方向の傾向は見えるか。反例と揺り戻しは

### Takeaway

傾向は明確にある。2025 年は「AI はコメント、承認は人」が製品の既定であり主張でもあったが、2026-03〜11 に主要製品が相次いで承認機能を出し、2026-04〜06 に自動承認の実務報告が集中した。ただし「語られる量は実施の証拠より多い」という独立の観察があり、Amazon の締め付け・GitLab の不算入・OpenAI の文書・不採用の事例という反例も同時期にある。自動承認を一度入れて公式に撤回した事例は見つからなかった。

### Cited Findings

**時系列(公開日順)**

- 2025-07-14: GitHub "The merge button still needs (and, in our view, always will need) a developer fingerprint."〔一次〕 — [GitHub Blog](https://github.blog/ai-and-ml/generative-ai/code-review-in-the-age-of-ai-why-developers-will-always-own-the-merge-button/)
- 2025-08-12: Uber uReview。人の代替ではないと明記〔一次〕 — [Uber Blog](https://www.uber.com/blog/ureview/)
- 2025-12-01: OpenAI。全 PR を自動レビュー、"not a replacement"〔一次〕 — [OpenAI](https://openai.com/safety-alignment/scaling-code-verification/)
- 2026-03-09: Anthropic Code Review。"It won't approve PRs"(422 メモ §1.1)
- 2026-03-10: Amazon が AI 支援の変更に上級者の sign-off を追加と報道〔二次〕 — [The Decoder](https://the-decoder.com/amazon-makes-senior-engineers-the-human-filter-for-ai-generated-code-after-a-series-of-outages/)
- 2026-03-13: Ona が低リスク PR の AI 承認へ切替(公開は 04-09)〔一次〕 — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)
- 2026-04: Vercel 58%〔一次・原文 404〕、カウシェ 83%〔一次〕、Cloudflare(04-20)が承認・阻止する多エージェントレビューを公開〔一次〕 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/); [カウシェ](https://zenn.dev/kauche/articles/e051583461c181)
- 2026-05: Meta RADAR(422 メモ §2.3)、Augment Cosmos〔ベンダ〕
- 2026-06-01: Rewind。Intercom の 19% 超を先行例として引く〔一次〕 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)
- 2026-07-21: Anthropic が社内の低リスク層の自動承認+標本検査を公開(422 メモ §1.2)
- 2026-09-01: GitHub Copilot の承認が public preview〔一次〕 — [GitHub Changelog](https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests)
- 2026-09-03: Craft Conference の講演(Artie Shevchenko)が、小さなチームでコードオーナー自身の低リスク変更は "AI rubberstamps it, and you merge it" でよいと提案。同時に、理解を伴わない受け入れは知識のフィードバックループを壊すと警告(提案であり実施の報告ではない)〔二次〕 — [InfoQ 2026-09-03](https://www.infoq.com/news/2026/09/human-reviews-AI-era/)
- 2026-10-16: Tessl 75%〔一次・ベンダ〕 — [Tessl](https://tessl.io/blog/75-of-tessls-prs-now-merge-without-human-review)
- 2026-10-28: Copilot の承認が GA。必須承認に数える〔一次〕 — [GitHub Changelog](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)
- 2026-11-17: Rootly が自動承認の規則を提案(未実施)〔一次〕 — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)
- 2026-11-23: Anthropic Claude Ship / Claude Approvals(beta)〔一次〕 — [Anthropic](https://claude.com/resources/articles/introducing-claude-ship)

**傾向についての独立の観察**

- Gergely Orosz(2026-09-08): "more talk about dropping human code reviews than there is evidence of this actually happening."。多くのチームは人を残し、たいていは AI のレビューを人がレビューしている。GitHub の PR 数は 3 年で約 5 倍、2025 年末から PR とコミットがほぼ倍〔二次・独立〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- Faros の 2026 年の報告として、**人にもエージェントにもレビューされずにマージされた PR が 31% 増**〔二次・ベンダ。原典は未読〕 — [Keyhole Software](https://keyholesoftware.com/?p=161172)
- Semgrep のブログが引く 2026-07 の調査: PR の量は 3.1 倍、レビュアの人数は 1.5 倍。AI 作成の PR は最初の人のレビューからマージまで約 20% 長い〔二次・ベンダ。原典は未読〕 — [Semgrep Blog](https://semgrep.dev/blog/2026/end-is-nigh-for-code-review)
- CloudBees の 2026 年の報告として、企業の技術責任者の 81% が AI 生成コードに結び付く本番の問題の増加を報告〔二次・ベンダ調査。原典は未読〕 — [CIO.com](https://www.cio.com/article/4207438/the-code-review-crisis-and-how-you-should-rebuild-review-models.html)

**反例・揺り戻し**

- Amazon: 自動化を進める方向ではなく、AI 支援の変更に人の承認を**足した**(2026-03)〔二次〕 — [The Decoder](https://the-decoder.com/amazon-makes-senior-engineers-the-human-filter-for-ai-generated-code-after-a-series-of-outages/)
- GitLab: 承認機能を出したうえで、必須承認には数えないと明記(19.5〜19.6)〔一次〕 — [GitLab Docs](https://docs.gitlab.com/user/duo_agent_platform/flows/foundational_flows/code_review/)
- OpenAI: 公開文書は必須承認の代替ではないと書く〔一次の引用を第三者経由〕 — [OpenAI Developers](https://developers.openai.com/codex/integrations/github.md)
- WeTravel: AI レビュー自体を不採用〔二次〕 — [The Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/what-is-happening-with-code-reviews)
- 個人のブログに、Cursor の承認エージェントが承認の判断を行き来したため、低リスクの PR を承認する前に作者以外の人の Slack での sign-off を必須にした、という部分的な巻き戻しの報告がある〔二次・検索結果の要約。本文は未読〕 — [kurtextrem.de](https://kurtextrem.de/posts/cursor-automated-pr-approval-framer)
- GitHub 自身は 2025-07 の「常に開発者の指紋が要る」から 2026-10 の「Copilot の承認は人の承認と同じに振る舞う」へ移った。これは揺り戻しではなく**逆方向の転換**。ただし「マージの操作」と「承認」は別で、2025 年の文は merge button について、2026 年の機能は approval についてなので、文言上は矛盾しない — [GitHub Blog 2025-07-14](https://github.blog/ai-and-ml/generative-ai/code-review-in-the-age-of-ai-why-developers-will-always-own-the-merge-button/); [GitHub Changelog 2026-10-28](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)

### Inferences

- 傾向の駆動要因は、検出性能の向上の実証ではなく**レビューの律速**である。各社の動機の記述は一様に「待ち時間」「レビュアの容量」で、AI の承認の正しさを独立に測った根拠は示されない(422 メモ S8「検出率を前提にした配分は根拠が弱い」は 2026-11 でも変わらない)
- 2026 年の後半は「自前で組む」(Cloudflare、Rewind、カウシェ、Customer.io は自作)から「製品の設定で有効にする」(Copilot GA、Claude Approvals、CodeRabbit、Greptile、Cursor、Vercel Agent)へ移った。自作の事例が持っていたガードレール(決定的な評決エンジン、shadow mode、四半期レビュー)が、設定ひとつで有効にする製品の利用者に引き継がれる保証は無い
- 「自動承認を入れて障害が起き、公式に撤回した」という公開事例が見つからないことは、安全の証拠ではない。運用が 4〜8 か月と短く、失敗の公開は成功の公開より起きにくい。Amazon の件は自動承認の撤回ではなく AI 支援の変更全般への締め付けで、原報道も未読のため、反証としての重みは限定的
- 承認の自動化と並行して「誰にもレビューされないマージ」が増えているという報告(Faros、TH06 の Duma ほか)は、AI 承認の導入の有無とは別に、人の承認が既に空洞化している状況を示す。標準が比較すべき対照は「人が丁寧に全行を読む」理想ではなく、この現状である、という論拠を導入側は使っている(Rootly、Intercom)

### Gaps

- 自動承認を採用した組織の割合を示す、ベンダでない調査は見つからなかった
- 自動承認の導入後に revert・障害率が上がった/下がったことを、無作為化または独立の第三者が測った研究は見つからなかった(RADAR は観察研究、他は自社の前後比較)
- Faros・CloudBees・Semgrep が引く調査の原典は未読。数値は二次の引用のまま
- Amazon の方針の現在の状態(2026-11 時点で継続しているか)は不明

## 問い4: 採用に伴うガードレール(重大度の閾値、パスの規則、人の標本検査、停止スイッチなど)

### Takeaway

公開事例と製品文書に繰り返し現れるガードレールは約 12 種に整理できる。共通の核は「機械的なリスク分類(自己申告を認めない)」「機微な領域の決定的な除外」「承認をコミットに結び付け push で無効」「方針ファイル自体の保護」「shadow / observe mode からの開始」で、人の標本検査と停止スイッチは事例の一部にしか無い。

### Cited Findings

| # | ガードレール | 実例と出典 |
|---|---|---|
| 1 | **リスク分類を機械に固定し、作者の自己申告を認めない** | Ona "Automated classification is non-negotiable." — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)。Rewind は決定的で単体試験つきの評決エンジンが決め、モデルは決めない — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。Rootly はリスクラベルの 69% が作者側(多くはエージェント)で付いていたと記録し、レビュア側の確認を条件にする — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md) |
| 2 | **機微なパス・領域の除外(常に人)** | 認証・認可、migration、インフラ・CI、秘密・暗号、課金、依存、公開 API — [Ona](https://ona.com/stories/auto-approving-low-risk-prs); [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/); [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md); [カウシェ](https://zenn.dev/kauche/articles/e051583461c181)。製品側: CodeRabbit のパス override(`enabled: false`、コマンドで迂回不可)— [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits.md)、Copilot の承認可能パス — [GitHub](https://github.blog/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals)、Claude Approvals の `paths` と `seats` — [Anthropic](https://code.claude.com/docs/en/approvals-policy) |
| 3 | **リスクの上限と重大度の閾値** | CodeRabbit `max_merge_risk` / `max_security_risk` / `min_blocking_severity` — [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/automatic-approvals.md)。Cursor Maximum Risk Threshold — [Cursor](https://cursor.com/docs/approval-agents.md)。Greptile は 5/5 のレビュー+リスク上限 — [Greptile](https://www.greptile.com/docs/code-review/auto-approve-prs.md)。Cloudflare は critical で阻止、warning の複数で承認取消 — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)。Rootly はスコア 5 のみ(4 は見逃し 3/19 を理由に先送り)— [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md) |
| 4 | **規模の上限** | Ona 1,000 行未満 — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)。Rewind は約 10,000 行超を AI へ送らない — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。Cloudflare は規模でレビューの深さを変える — [Cloudflare](https://blog.cloudflare.com/ai-code-review/)。Claude Approvals は 2,000 ファイル以上で評価不能(Action required)、条件に `pr/diff_lines` を書ける — [Anthropic](https://code.claude.com/docs/en/approvals-policy) |
| 5 | **承認をコミットに結び付け、push で無効にする** | Copilot — [GitHub](https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests)。CodeRabbit(最新コミットのレビュー完了が要件)— [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/automatic-approvals.md)。Claude Approvals は自分の承認の取消を GitHub に依頼するが GitHub が拒むことがあり、"Dismiss stale pull request approvals" の有効化を勧める — [Anthropic](https://code.claude.com/docs/en/approvals-github-rules)。Rootly の実測では人の承認の 43.3% が古いコミットに対するものだった — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md) |
| 6 | **書いたエージェントに承認させない(職務の分離)** | Rewind "The bot never both writes and ships alone."、非人間の作者の PR は人なしでマージ不可 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。Rootly — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。Claude Approvals は `"!pr/authors"` で作者を席から除ける(既定では作者が 1 席を埋める)。作者の判定は GitHub のアカウントで行い、`Co-authored-by` は読まない — [Anthropic](https://code.claude.com/docs/en/approvals-policy) |
| 7 | **方針・レビュー指示の保護(誰が方針を変えられるか)** | 方針を既定/base ブランチから読む(Anthropic、Cursor)— [Anthropic](https://code.claude.com/docs/en/approvals-policy); [Cursor](https://cursor.com/docs/bugbot)。保護ファイルの組み込みの一覧 — [Anthropic](https://code.claude.com/docs/en/approvals-policy)。CODEOWNERS で保護した方針 YAML、bot は自分のプロンプト・方針を編集しない — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。基準・プロンプト・モデルの変更は責任者の承認 — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)。CodeRabbit は PR の説明文から承認設定を変えられない — [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits.md) |
| 8 | **fail-closed(判定できないときは承認しない)** | CodeRabbit "never treats a missing assessment as low risk"、検証できなければ保留 — [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/approval-risk-limits.md)。Rootly は切り詰められた diff・失敗したレビュー・不完全な結果を人へ — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。Claude Approvals は分類器が答えを返さないと rule 側の厳しい評決が適用される("Put the strict verdict on the rule for this reason.")。**ただし覆われないファイルは neutral=通過**で、ここは fail-open — [Anthropic](https://code.claude.com/docs/en/approvals-policy)。Bugbot は内部エラーでも neutral(Origin では failure に変更)— [Cursor](https://cursor.com/docs/bugbot); [Cursor release notes](https://cursor.com/docs/release-notes/bugbot) |
| 9 | **shadow / observe mode から始める** | Claude Approvals `mode: observe`(出発点の例の既定)— [Anthropic](https://code.claude.com/docs/en/approvals-policy)。Rewind 1 週間+人との一致 90% の昇格の門 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。Rootly "record what the bot would approve while keeping human approval required" — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。Anthropic 社内(422 メモ §1.2) |
| 10 | **人による上書き・エスカレーション** | Cloudflare `break glass`(強制承認、0.6%)— [Cloudflare](https://blog.cloudflare.com/ai-code-review/)。Rewind `/request-jedi-review`("A human is always one command away.")— [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。Rootly の human-review ラベル — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。向きが 2 つある点に注意: 人のレビューを**強制する**上書き(Rewind・Rootly)と、AI の阻止を**外す**上書き(Cloudflare) |
| 11 | **事後の監視と人の標本検査** | Rootly: revert・7 日以内の修正・障害の監視、月次の人の標本検査 — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。Rewind: 全評決を記録し障害・事後検証と結び付け、週次の人主導のダイジェスト、四半期の正式レビュー、抑止は 90 日で失効 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)。カウシェ: 見逃し・誤判定を毎晩計測してルールを更新 — [カウシェ](https://zenn.dev/kauche/articles/e051583461c181)。Claude Approvals `max_age`(評価結果の有効期限 1 分〜83 日)— [Anthropic](https://code.claude.com/docs/en/approvals-policy)。Customer.io・Ona は標本検査の記述なし — [Customer.io](https://customer.io/learn/how-we-work/how-we-taught-ai-to-approve-pull-requests); [Ona](https://ona.com/stories/auto-approving-low-risk-prs) |
| 12 | **停止スイッチ** | Rootly: 単一の off-switch、重大な障害で方針を停止 — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)。Claude Approvals: Claude 組織の Owner が GitHub 組織・リポジトリ・全体で Approvals をオフにできる — [Anthropic](https://code.claude.com/docs/en/approvals-github-rules)。CodeRabbit: 機能をオフにしても既存の承認は取り消されず、開いている PR では手で dismiss が要る — [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/automatic-approvals.md) |

**ガードレールの穴として当事者・第三者が挙げるもの**

- PR の本文が分類器の答えを誘導できる。"A pull request's author's text can steer a classifier's answer."。分類器の答えを読む条件で要件を下げる規則は、誘導されると要件が下がる。対策として、どのパスにも作者でない人を 1 人求める規則(分類器を読まない)を併置することを勧める〔一次・逐語確認〕 — [Anthropic: approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)
- PR の差分は信頼できない入力で、AI にマージ権限を持たせるとプロンプトインジェクションでマージされうる。マージの判断は AI ではなく方針(決定的な規則)に置くべき、という主張〔二次・意見〕 — [First AI Movers Radar](https://radar.firstaimovers.com/ai-pull-request-auto-merge-enterprise-guide-2026.md)
- パスによるリスクの振り分けは、エージェントが migration の中で安全装置(監査ログなど)を削除する変更を捕まえない。守るべきものの明示の一覧が要るが、一覧は古くなる〔二次・意見〕 — [dainemawer.com](https://www.dainemawer.com/agents-delete-safeguards-in-migrations)
- 機械ユーザー(エージェントが動かすユーザーアカウント)は「人」として席を埋められる。保護ファイルに要る 1 人にもなれる。除くには login を明示で除外する〔一次・逐語確認〕 — [Anthropic: approvals-policy](https://code.claude.com/docs/en/approvals-policy)
- 自動マージ・merge queue と、人を求めない方針を組み合わせると、誰も操作せずにマージされる〔一次・逐語確認〕 — [Anthropic: approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)
- 既定ブランチへの直接 push にはチェックが付かない(PR の必須化は GitHub 側で)〔一次・逐語確認〕 — [Anthropic: approvals-github-rules](https://code.claude.com/docs/en/approvals-github-rules)

**監査・コンプライアンスへの対応づけ**

- Ona: 人のマージを SOC 2 上の追跡可能な承認の事象とする。正式な監査の結果は記載なし〔一次・自社報告〕 — [Ona](https://ona.com/stories/auto-approving-low-risk-prs)
- Rewind: 職務の分離を道具で強制(SOC 2 CC8.1)、AI 承認の PR にラベルと照会可能な証跡(ISO 27001 A.8.32)、人による上書きの経路の文書化(ISO 42001 A.9.3)、四半期レビューを証拠として保存(ISO 42001 9.1)。**対応づけは当事者の主張で、監査人の判断は示されていない**〔一次・自社報告〕 — [Rewind](https://rewind.com/blog/ai-approve-pull-requests-safely/)
- Rootly: 統制は監査を通っていないと明記〔一次〕 — [Rootly](https://rootly.com/blog/when-should-ai-be-allowed-to-approve-a-pull-request.md)
- Meta RADAR は SOX 対象を除外(422 メモ §2.3)。Claude Ship は ZDR・HIPAA 構成・顧客管理鍵の組織に提供しない — [Anthropic](https://claude.com/resources/articles/introducing-claude-ship)

### Inferences

- ガードレールは 2 層に分かれる。**決定的に閉じる層**(パスの除外、行数、承認とコミットの結び付け、方針を読むブランチ、作者の除外)と、**モデルの判断に依る層**(リスクスコア、レビューの合否、分類器)。事例の成熟したもの(Rewind、Ona、Rootly の提案、Anthropic の文書の勧め)は、後者の出力で要件を**下げる**ことの危険を認め、前者で下限を固定している。本標準の「機械の検査にするのは決定可能な条件だけ」という裁定の作法と同じ切り分けである
- 人の標本検査と停止スイッチは、規範として語られる頻度の割に、実施の記述がある事例が少ない(標本検査: Anthropic 社内・Rootly の提案・Rewind の週次ダイジェスト程度。Customer.io・Ona・Cloudflare には無い)。条項にするなら「業界で一般的」とは書けず、根拠水準の開示が要る
- 「承認を数える」と決めた場合に最低限そろえる構成を、事例の共通部分から抜くと: (1) 既定で承認しない、(2) 機微な領域の決定的な除外、(3) 書いた者(人・エージェントとも)以外による承認、(4) 承認は最新コミットに限る、(5) 方針ファイルの変更は人、(6) observe から始める、(7) 承認の記録を事後に辿れる、の 7 点。これは「採るべき」という提案ではなく、公開事例の交わりの記述である
- Anthropic の文書が示す既定の構成(作者+Claude で通る)と、同社の文書が別に勧める「作者でない人を 1 人」の規則との距離は、**製品の出発点が必ずしも安全側ではない**ことを示す。採用者に製品の既定を前提させる書き方は避けたほうがよい

### Gaps

- 標本検査の標本率・選び方(リスク加重)の具体値を公開した事例は見つからなかった(Anthropic は "a risk-weighted sample" とだけ書く。Rootly は「月次」とだけ書く)
- 停止スイッチが実際に発動された事例の公開は見つからなかった
- 監査人(SOC 2・ISO 27001 の審査側)が AI の承認を変更管理の統制として認めた/認めなかったことを示す一次資料は見つからなかった。Rewind・Ona の対応づけは自己申告
- 分類器・リスクスコアの誤分類率(高リスクを低と判定した率)を公開した事例は、Rootly の作者・レビュア間の一致率(約 77%)と見逃し 3/19 のほかに見つからなかった
- Claude Approvals の分類器の定義(`repo/change_risk` など自作の分類器が読めるもの・変えられるもの)は未読
