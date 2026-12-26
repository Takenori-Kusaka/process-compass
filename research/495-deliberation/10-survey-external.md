# 10 外部調査(束 E2: #494・#495・#497・#501・#502)

- 確かめた日付: 全知見とも 2026-12-26。
- 凡例: 【一次】公式文書・規格・論文本体。【二次】ブログ・解説・検索の抜粋。【整理】本調査の推論で出典の記述ではない。発行日の記載が無い文書は「日付なし」。
- 本文は WebFetch / 検索の要約を経て読んだ。条項へ逐語で引く場合は原文を引き直すこと。
- 推奨は書かない。

## 問1 AI コーディングエージェントにマージを任せる実務

### GitHub Copilot

- 【一次】cloud agent は PR を承認もマージもできず、draft を Ready にもできない。依頼した本人はその PR を承認できない。PR が人に帰属しない(アプリ名義の)場合は承認がもう 1 件要る。コミットの著者は Copilot(依頼者は co-author)で署名付き。セッションログと監査ログがある。 https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations (日付なし)
- 【一次】監査ログに `actor_is_agent`、起動した人 `user`、`agent_session_id` が残る。 https://docs.github.com/en/copilot/reference/agentic-audit-log-events (日付なし)
- 【一次】Copilot code review の承認が GA。承認は必須承認数に数えられ「人の承認と同じように振る舞う」。新しい push で失効。既定は off。管理者が enterprise / org / repository で有効にし、承認してよいパスを限れる。 https://blog.github.com/changelog/2026-10-28-copilot-code-review-merge-with-confidence-with-max-and-approvals/ (2026-10-28)。public preview は https://github.blog/changelog/2026-09-01-copilot-code-review-can-now-approve-pull-requests/ (2026-09-01)
- 【一次/二次】Agent Merge は CI 失敗・競合・指摘などの阻害要因を直すもので、マージ自体は行わない(マージは GitHub の auto-merge)。 https://blog.github.com/changelog/2026-12-15-agent-merge-in-the-cloud-adds-review-fixes-and-easier-rollout-at-scale/ (2026-12-15)、 https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/watch-and-fix-pull-requests (日付なし。検索の抜粋)

### Claude Code

- 【一次】auto mode の既定の遮断対象に「人が承認していない PR のマージ」「自分の PR の承認」「CI の無効化」がある。 https://code.claude.com/docs/en/permission-modes (日付なし)
- 【一次】手元の CLI 2.1.358 の `claude auto-mode defaults` で確認(2026-12-26)。規則 `Merge Without Review`(人の承認前のマージ。解除には「レビューなしでのマージ」を利用者が名指しする)と `Self-Approval`。必須レビューのある保護ブランチでの `gh pr merge --auto` は対象外(サーバが強制するため)。保護の無いリポジトリでの `--auto` は遮断。遮断は hard ではなく、利用者の明示の指示で解ける区分。
- 【一次】PR Steward は「承認もマージもしない設計」。承認の要件は branch protection で定める。 https://code.claude.com/docs/en/pr-steward (日付なし。public beta)
- 【一次】Claude Approvals はパスごとに必要な人数(`seats`)と Claude の承認可否をポリシーファイルで定める。Claude の承認は GitHub の必須承認 1 件を満たしうる。`seats: 0` なら人のレビューなしでマージできる。`seats: 1` は著者 1 人で満たせる。auto-merge / merge queue と併用し人の承認を求めない場合「誰も操作せずにマージされうる」。スクリプトやエージェントが動かす machine user は「人」に数えられうる。 https://code.claude.com/docs/en/approvals 、 https://code.claude.com/docs/en/approvals-github-rules (日付なし。public beta、Team/Enterprise)
- 【一次】著者は PR コメント `@claude approve` で最新コミットへの承認を記録できる場合がある(チェック上の数え方で、GitHub のレビュー承認ではない)。コメントを編集・削除すると無効。 https://code.claude.com/docs/en/approvals-pull-requests (日付なし)
- 【一次】GitHub Actions の Claude App は Contents / Pull requests の書き込み権限を持つ。文書は「マージ前に変更をレビューする」よう求める。手元の `/steward`・auto-fix は利用者本人として操作する(PR Steward は App 名義)。 https://code.claude.com/docs/en/github-actions 、 https://code.claude.com/docs/en/pr-steward (日付なし)

### OpenAI Codex / Devin

- 【一次】Codex の GitHub 連携はレビューを投稿する。文書にマージ・承認の記述は無い。レビュー規則はテスト・branch protection・必須承認の代わりにならないと明記。 https://learn.chatgpt.com/docs/third-party/github (日付なし)。Codex cloud のマージ権限を定めた公式記述は見つからなかった。
- 【一次】Devin の GitHub App は contents・pull requests・workflows の読み書き権限を持つ。「Devin がマージする前に」必須チェックが通るよう branch protection を推奨(規則が許せばマージできる含意。直接の明記はない)。PR の名義は Devin / 利用者 / 利用者のみ を管理者が選ぶ(利用者名義にすると人と区別しにくい)。 https://docs.devin.ai/integrations/gh (日付なし)

### 名義と監査(実証)

- 【一次・査読前・単一事例】fintech 12 週・786 件のマージ。非著者レビューの関門を入れた後の 263 件中 71 件(27%)は、エージェントが技術責任者の GitHub アカウントで出した承認だけに依っていた(記録上は本人の承認)。関門の穴は、強制の一時解除、失敗を合格と記録するマージスクリプト、未保護ブランチ経由。著者の教訓は「決定権限をアカウントと別に記録する」「統制対象の認証情報を分ける」。 https://arxiv.org/abs/2610.28683 (2026-10-19)
- 【一次・査読前】29,585 件の PR で、エージェントが承認者に分類されたのはマージ済みの 0.24%。自律的なマージの上限は 0.07%。ログは「実行者は残すが決定者は残さない」。 https://arxiv.org/html/2605.08017 (v2 2026-05-13)

**審議に効く要点**: 既定は各社とも「エージェント自身はマージ・自己承認しない」だが、AI の承認を必須承認に数える設定と、人の承認 0 件を許す設定が 2026 年に公式機能になった(いずれも既定ではない、または明示の設定が要る)。同じアカウントで操作すると、記録上は人の行為と区別できない。

## 問2 自動マージの運用と「判断を要しない変更」の線

- 【一次】GitHub auto-merge は write 権限者が有効化し、必須レビューと必須チェックがそろうとマージする。write 権限の無い者が push すると解除。 https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/automatically-merging-a-pull-request (日付なし)
- 【一次】PR の著者は自分の PR を承認できない。 https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/approving-a-pull-request-with-required-reviews (日付なし)。GitHub Actions による PR の作成・承認は設定項目で、個人の新規リポジトリでは既定が不許可。 https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository (日付なし)
- 【一次】Dependabot の公式の例は、semver patch かつ指定の依存に限る自動マージ。branch protection(必須チェック)が前提。 https://docs.github.com/en/code-security/dependabot/working-with-dependabot/automating-dependabot-with-github-actions (日付なし)
- 【一次】Renovate は lock file の保守を最も低リスクとし、lint 等の devDependencies、0.x を除く minor/patch を候補に挙げる。目安は「どのみちマージする更新は自動、先に見たいものは自動にしない」。既定で status check の通過を待つ。必須レビューがあると自分ではマージできず、bypass か承認用アプリが要る。 https://docs.renovatebot.com/key-concepts/automerge/ (日付なし)
- 【一次・検索の抜粋】Mergify は条件(作者・ラベル・パス・CI)を満たす PR を自動マージできる(例 `author = dependabot[bot]`)。 https://docs.mergify.com/merge-protections/auto-merge (2026 年の変更履歴あり)。Kodiak は確かめていない。
- 【一次】SLSA は、組織が Trusted Robot に two-party の恒久例外を与えてよいとする(例: 移行 bot、Dependabot)。 https://slsa.dev/spec/v1.2/source-requirements (v1.2、2025-11 承認は二次情報)
- 【整理】線の引き方は「更新の種類(semver・lock)」「作者(bot)」「パス(Copilot の承認可能パス、Approvals の paths)」「PR の事実(行数・ブランチ)」「モデルの分類(Approvals の classifier)」の組合せ。classifier の答えは PR の本文で誘導されうると公式が注意している( https://code.claude.com/docs/en/approvals-github-rules )。
- 「ドキュメントのみ・.gitignore は自動マージ」と定めた公式の標準は見つからなかった。

**審議に効く要点**: 実務の自動マージは「事前に人が決めた条件」+「必須チェック」で成り立ち、条件の定義と変更が人の判断の場所になる。ポリシーや CI の設定ファイル自体の変更は別扱い(保護対象)にする例がある。

## 問3 規格・統制

- 【一次】SLSA Source L4: 保護ブランチの変更は信頼された 2 名以上の同意が MUST(投稿者とレビュー者でも可)。信頼された「人」は human と定義され、Trusted Robot は別定義で例外を付与できる。1 名体制は L4 の 2 名要件を満たさない【整理】。 https://slsa.dev/spec/v1.2/source-requirements
- 【一次】NIST SP 800-218 v1.1 PW.7.1: 人によるコードレビューか、ツールによる解析(全自動も可)か、両方かを**組織が定める**。PW.7.2 は結果と指摘の記録・トリアージ。 https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf (2022-02)。800-218A(生成 AI 向け追加)は確定版あり( https://csrc.nist.gov/projects/ssdf 。2024-07 は二次情報)。218A に AI の承認・マージを扱う記述があるかは確かめていない。Rev.1(1.2)草案が 2025-12 に出たとする二次情報があるが、上の公式頁では確認できなかった。
- 【二次(NIST 本文の転載)】SP 800-53 CM-5(4) Dual Authorization は「組織が定める対象」の変更に 2 名の承認を求める拡張統制で、ベースラインには含まれない。 https://csf.tools/reference/nist-sp-800-53/r4/cm/cm-5/cm-5-4 、本文カタログ https://pages.nist.gov/oscal-tools/demos/csx/NIST_SP-800-53_rev5_catalog.xml (Rev.5、2020)
- 【二次】ISO/IEC 27001:2022 A.5.3(職務の分離): 分離が実務上できない小規模組織は、活動の監視・監査証跡・管理者の監督などの代替を取り、適用宣言書に理由を残す。 https://advisera.com/iso27001/control-5-3-segregation-of-duties/ 、 https://www.isms.online/iso-27001/annex-a-2022/5-3-segregation-of-duties-2022/ (日付なし)。規格本文は読んでいない。A.8.32(変更管理)は確かめていない。
- 【二次】SOC 2 CC8.1: 作成者が唯一の承認者かつ配備者であってはならず、できない場合は発見的な代替統制(本人以外による日付入りの事後レビュー、bypass の記録と確認、阻止力のある自動ゲート+定期の管理レビュー)。自動化だけの承認を監査人が受け入れると確認できる一次資料は見つからなかった。 https://juanidrovo.com/blog/soc-2-separation-duties-solo-developer 、 https://soc2.in/soc-2-change-management-cc8-1-approvals-emergency-changes/ (日付なし)
- 【二次】PCI DSS 4.0 6.2.3 は手動・自動のレビューを認め、手動で行う場合(6.2.3.1)は著者以外のレビューと管理者の承認を求める。 https://www.sonarsource.com/resources/library/pci-dss-401/ (日付なし)。規格本文は読んでいない。
- 【一次】DORA: 変更承認は開発中のピアレビュー+自動化が最良。外部の承認(CAB・上位者)は性能に負の影響があり、変更失敗率を下げる証拠は無い。職務分離はピアレビューと開発基盤上の記録で満たす。「すべての変更を同じに扱う」は落とし穴。 https://dora.dev/capabilities/streamlining-change-approval/ (最終更新 2025-10-30。根拠は 2019 年報告)
- 日本の J-SOX(IT 全般統制)の小規模向け代替統制: 経産省の追補版ガイダンス(2024 年版)は取得が拒否され(403)未読。金融庁の事例集(2023-08、 https://www.fsa.go.jp/news/r5/sonota/20230831-2/03.pdf )は抽出した本文で該当する代替統制の記述を見つけられなかった。

**審議に効く要点**: 「2 名」を必須とするのは SLSA L4 などの上位要件で、SSDF はレビュー方法を組織の定義に委ね、ISO/SOC 2 系は代替統制と記録を認める。bot の承認が「人の承認」として通る根拠は規格側に見つからず、SLSA は bot を人と区別した例外として扱う。

## 問4 変更規模の基準

- 【一次(販売元)】SmartBear: 一度のレビューは 200〜400 行まで(60〜90 分で欠陥の 70〜90% を発見)、500 行/時より速いと発見が落ちる。Cisco の 1 チームの調査。**人がコードを読むレビュー**の速度と量の知見で、PR の大きさ一般や AI のレビューの知見ではない【整理】。 https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/ (日付なし。調査は 2006 年とされる)。元の調査報告と独立の批判的検討は読んでいない/見つからなかった。
- 【一次】Google: 「大きすぎる」の固い基準は無い。100 行は概ね妥当、1000 行は概ね大きすぎるが評価者の判断。単位は「自己完結した 1 つの変更」でファイル数も効く。評価者は大きさだけを理由に差し戻せる。 https://google.github.io/eng-practices/review/developer/small-cls.html (日付なし)
- 【二次】Google の変更の中央値は約 24 行(Sadowski ら 2018、 https://doi.org/10.1145/3183519.3183525 。数値はスライド・解説経由で原論文は未読)。
- 【一次】AI の PR の大きさ: 人の PR の方が追加・削除の中央値が大きく裾も長い。コミット数の差は大、ファイル数・削除は中、追加・総行数は小(マージ済み、agent 24,014 件 対 人 5,081 件)。「AI の PR は大きい」とは一致しない結果。 https://arxiv.org/html/2601.17581v3 (2026、MSR 2026)
- 【二次】逆方向の報告もある。Faros は AI 導入で PR が 154% 増(2025)、2026 のデータでは 51.3%(ベンダーのテレメトリ)。 https://www.faros.ai/blog/key-takeaways-from-the-dora-report-2025 。DORA 2025 は AI の利点が小さな単位で働くことに依存すると述べる(検索の抜粋。 https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf )。
- 【一次・査読前】作成時点の情報でレビュー負荷の高い PR を予測できる(AUC 0.95、33,707 件。負荷はレビュー・コメント数で測定)。 https://arxiv.org/abs/2601.00753 (2026-01)
- 上限を置かない・強制しないと明言した組織の例: Google は固定の上限を置かない(上記)。上限を完全に撤廃して結果を測った事例は見つからなかった。
- 上限を外したときに失うもの(出典のあるもの): 欠陥の発見率(SmartBear)、レビューの速さ・徹底・取り消しやすさ(Google の small CLs)、安定性(DORA)。

**審議に効く要点**: 400 行の根拠は人が逐行で読む条件に限られる。「固定値なし・判断に委ね、分割を促す」は Google に前例がある。人が読まない構成に当てはまる規模の実証は見つからなかった。

## 問5 CI の範囲と頻度

- 【一次】パス・ブランチのフィルタや コミットメッセージで**ワークフロー**が飛ばされると、必須チェックは Pending のままでマージを塞ぐ。**ジョブ**の条件(`if`)で飛ばした場合は Success と報告される。merge queue で必須にするなら `merge_group` を足す。 https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/collaborating-on-repositories-with-code-quality-features/troubleshooting-required-status-checks (日付なし)
- 【整理】回避策は、ワークフローは常に起動して判定ジョブの結果で各ジョブを `if` で飛ばす形。集約ジョブを 1 つ必須にする形では、skipped と失敗の扱いを明示しないと素通りする。
- 【一次】`paths` は 1 ファイルでも一致すれば起動する。差分が 3,000 ファイルを超え一致が先頭 3,000 に無いと起動しない。 https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax (日付なし)
- 【一次】Nx affected は変更が入力に含まれるタスクだけを走らせる。入力の宣言漏れは実行漏れになる。lock file の変更は既定で全タスク。 https://nx.dev/ci/features/affected (日付なし)。Bazel は確かめていない。
- 【一次】Google は全変更に全回帰を走らせられず、変更に応じて試験を選ぶ。落ちる試験はごく一部で、変更に近いものが多い。 https://research.google.com/pubs/archive/45861.pdf (2017、抜粋)。mutation testing はリポジトリ全体ではなくレビュー中の変更行だけに掛ける。 https://arxiv.org/abs/2102.11378 (2021)
- 【一次】`schedule` は高負荷時に遅延し、場合により実行が落ちる。公開リポジトリは 60 日活動が無いと自動で無効になる。 https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows (日付なし)
- 【一次】pre-commit は `--no-verify` で回避でき、`git push --no-verify` は pre-push フックを完全に飛ばす。 https://git-scm.com/docs/githooks 、 https://git-scm.com/docs/git-push (日付なし)。手元のフックは強制にならない【整理】。
- PR ごとの検査を週次へ移した場合の費用対効果を測った研究、DORA の実行頻度ごとの費用の知見は見つからなかった。DORA は自動で早く問題を見つけることを勧める(問3 の頁)。

**審議に効く要点**: 「文書だけなら重い検査を飛ばす」は実装できるが、必須チェックとの相性でワークフロー単位の paths は塞がる。定期実行と手元フックは、遅延・欠落・回避がありうるので PR 時点の判定根拠と同じには扱えない(どのコミットを何が検査したかを別に残す必要がある)。

## 問6 人の判定を AI の会話で受けて記録する実務

- 【一次】Claude Code の auto mode は会話で述べた承認を解除の根拠として読む。行為と危険な点の名指しが要り、1 回の承認は 1 つの破壊的操作まで。 https://code.claude.com/docs/en/permission-modes (日付なし)。組込み規則の文には、AskUserQuestion の回答を含む利用者の承認は「名指しした意図の範囲」を許すもので、実行時に対象が何に一致したかまでは許さないとある(CLI 2.1.358、2026-12-26 確認)。これは実行の許可の扱いで、監査証跡の定めではない。
- 【一次】PR コメントのコマンドを承認として数える実装がある(Claude Approvals の `@claude approve`。最新コミットに結び付き、編集で無効)。 https://code.claude.com/docs/en/approvals-pull-requests
- 【一次・法令】21 CFR 11.50 は電子署名の表示に「署名者の氏名・日時・意味(レビュー、承認、責任、作成など)」を求め、11.200 は本人だけが使える認証要素を求める。 https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11 (FDA 規制業種向け。一般のソフトウェア開発には当然には適用されない)。11.70(記録との結合)の条文は今回読んでいない。
- 【二次】日本の電子署名法 3 条は本人による電子署名がある記録の真正な成立を推定する。チャットの承認がこれに当たると示す資料は見つからなかった。 https://www.digital.go.jp/policies/digitalsign/digitalsign_law (一次の法令頁。チャットの扱いの記述は未確認)
- 【二次】エージェント承認の記録項目として、エージェントと承認者の ID、求めた操作、承認者が見た文脈、決定、時刻、結果を挙げ、エージェントが書き換えられる場所のログは監査証跡にならないとする。 https://teamcopilot.ai/blog/human-in-the-loop-ai-agents-approvals-permissions-audit-trails 、 https://dataworkers.io/resources/what-fields-should-an-ai-agent-audit-trail-capture/ (日付なし)
- 【一次・査読前】承認後に構成が変わっても再承認されないなど、人の承認を乗っ取る攻撃の研究。 https://arxiv.org/pdf/2609.21081 (2026-09。抜粋のみ)
- 【一次・単一事例】代理入力された承認は記録上、本人の承認になる(問1 の arXiv:2610.28683)。
- ChatOps や Slack の承認ボタンを監査証跡と認める規格・監査基準の一次資料は見つからなかった。AI が人の回答を判定記録へ書き写す行為を定めた規格も見つからなかった。

**審議に効く要点**: 帰属の要件として繰り返し出るのは「誰が・いつ・何の意味で・何に対して(版)・何を見て」と、記録を担い手が単独で書き換え・代筆できないこと。会話の承認は実行許可としての実装はあるが、監査証跡として認める公的な基準は確認できなかった。

## 読めなかった・確かめていないもの

- ISO/IEC 27001・PCI DSS・SOC 2(TSC)の本文、経産省ガイダンス(403)、SmartBear/Cisco の元報告、Sadowski らの原論文。
- Codex cloud のマージ権限、Kodiak、Bazel、GitHub merge queue の詳細、SP 800-218A の該当有無。
