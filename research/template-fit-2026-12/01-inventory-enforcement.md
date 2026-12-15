# 01 準拠テンプレートが課す「止める・拒む・必須にする」もの(強制の層の棚卸し)

対象: `template/`(版 c91c13a)。範囲は workflows 14 本、rulesets 7 本と README、`.claude/` の settings・guard・フック 2 本、`process.config.json`、`profiles/`、`/process-init` の既定。スクリプト(`scripts/gate/`)の中の条件は要点だけで、詳しくは別の担当が見る。

読み方:
- 所在は `template/` からの相対パス。
- 「既定で効く」は、未設定(`configured:false`)の複製の直後と、`/process-init` で構成を生成した後の両方を見て判断した。
- 「1〜2 名の体制で回るか」は、読んだ範囲での判断。実機では動かしていない。
- 事実と推測は区別した。推測には「(推測)」を付けた。

事実として確かめたこと:
- `process.config.json` は `configured:false`。`ruleset` の鍵は無く、init が生成する(`scripts/init/generate-profile.mjs:952,1087`)。
- ルールセットは init が選んで案内するだけで、適用は人が行う(`.claude/skills/process-init/SKILL.md:209-219`、`.github/rulesets/README.md:3`)。
- `profiles/{internal,oss,revenue}/` には `templates/06-project-brief.md` だけがある。止める仕組みは無い。

## 1. ワークフロー(`.github/workflows/`)

| ID | 所在 | 何を止める・拒む・必須にするか | 既定で効くか | 外し方 | 本文が示す標準の根拠 | 1〜2 名で回るか |
|---|---|---|---|---|---|---|
| E-001 | gate-g5.yml:636-687(ジョブ gate-g5) | 集約。needs の 11 ジョブのどれかが failure か cancelled なら `exit 1`。構成済みで success 以外(pr-rules の PR 以外の skipped を除く)でも `exit 1`。未設定なら警告で `exit 0`。必須チェック `gate-g5` の実体 | 既定で効く(`pull_request` で起動。ブランチの絞りなし。ルールセットを適用すると必須になる) | 無し(ファイルを消せば必須チェックが Pending のまま残り、全 PR が止まる。推測) | 第4章 G-5。ADR-0123(ジョブ名 gate-g5 の予約) | 回る(1 つの集約。ただし中の各ジョブは下記) |
| E-002 | gate-g5.yml:67-264(ジョブ gate-contract) | `verify-gate-contract.mjs` を実行し、構成と実際の CI・ブランチ保護・アダプタの食い違い、変化点の記録(changeLog)を経ない構成の書き換えで失敗する。あわせて**テンプレート自身の自己試験スクリプトを 81 本**(`test-*.mjs`、gate-g5.yml:99-264)と `check-decisions.mjs` を採用先の PR のたびに実行し、1 本でも落ちれば失敗する | 既定で効く(未設定の複製でも走る。構成の有無を見ない) | 無し(ジョブを消すと集約の needs が壊れる) | 第3章 3.13.5、第4章 G-5「判定のコードの読み元」 | 回る(ただし試験はテンプレート内部の検査で、採用先の変更と無関係な理由でも落ちうる) |
| E-003 | gate-g5.yml:267-320(ジョブ test) | アダプタの test コマンドが落ちれば失敗。test コマンドが空でも失敗(adapter.mjs の方針)。続けて coverage を取り、`coverage-check.mjs` が `ci.coverageThreshold`(既定 80)を変更範囲で測って割れれば失敗。テスト実行の記録を成果物に残す | 構成済みのときだけ(`needs.config` が `configured=='true'`) | `process.config.json` の `ci.coverageThreshold`(統制の設定のため、変更は E-015 の承認を要する) | 第4章 G-5 基準1〜3、「カバレッジの測る範囲と規模」 | 回る(スタックのコマンドが要る) |
| E-004 | gate-g5.yml:321-340(static-analysis) | アダプタの lint と audit。audit は `ci.failOnSeverity`(critical・high)以上の脆弱性で失敗 | 構成済みのときだけ | `ci.failOnSeverity`、アダプタの `commands.lint`・`audit` を空にする(空の任意段は実施せず 0 で通り、証跡に「未実施」が残る) | 第4章 G-5 | 回る |
| E-005 | gate-g5.yml:341-353(spec-lint) | `spec-lint.mjs`。機能仕様(`specs/F-NNN/`)の曖昧語などで失敗 | 既定で効く(構成に依らず常に走る) | 無し | 第4章 G-5 基準4 | 回る(仕様が無ければ対象なし。推測) |
| E-006 | gate-g5.yml:355-370(context-format) | `check-context-refs.mjs`。文脈ファイルの相対リンク・`@path` の参照切れで失敗 | 既定で効く(構成に依らず常に走る) | 無し | 第4章 G-5 基準6 | 回る |
| E-007 | gate-g5.yml:372-397(ip-clearance) | アダプタの licenses コマンドが、`ci.allowedLicenses` の外のライセンスで失敗。実施の記録(license-scan)を残す | 構成済みのときだけ | `ci.allowedLicenses`、アダプタの `commands.licenses` を空にする | 第4章 G-5 基準5 | 回る |
| E-008 | gate-g5.yml:399-421(secret-scan) | アダプタの secretScan(node は secretlint)が秘匿情報を見つければ失敗。コマンドが空でも失敗(必須の段) | 構成済みのときだけ | 無し(必須の段。ADR-0151 で空を通さない) | 第4章 G-5 基準7「台帳記録による通過を認めない唯一の基準」 | 回る |
| E-009 | gate-g5.yml:423-489(mutation) | 段 mutation。必須になるのは、案件の条件(附属書F F.2 の Q1 が「はい」、または CL3)か、その変更が R1 のとき。R1 の判定の入力が読めないと必須の側に倒れる。必須でコマンドが空、または閾値(`ci.mutationThreshold`)を割ると失敗。必須でなければ注意を出して成功 | 構成済みのときだけ走り、必須かは段の中で決まる。既定のアダプタは `commands.mutation` が空 | 条件で必須が外れる。閾値の鍵は `ci.mutationThreshold`(既定の config には無い) | 附属書F F.6、附属書H H.1。ADR-0224・ADR-0244 | 不明(R1 の変更ごとに必須。変異試験の道具の用意が要る) |
| E-010 | gate-g5.yml:491-506(regulatory) | アダプタの regulatory コマンド。構成の回答 q-quality が quality-regulated のときだけ必須(空なら、必須のとき失敗) | 構成済みのときだけ走る。必須は規制業のときだけ | 回答を替える(変化点の記録を要する) | ADR-0224 | 回る(規制業は 1〜2 名では init が拒否。E-056) |
| E-011 | gate-g5.yml:508-545(dependency-diff) | 依存の追加・更新の一覧を出す。**止めない**(`gate-g5` の needs に入っていない。来歴の照会は `continue-on-error`) | 既定で効く(PR のみ)が、止めには効かない | ファイルから削除 | 第4章 G-5 基準8 | 回る |
| E-012 | gate-g5.yml:547-634(pr-rules)、呼ぶのは `check-pr.mjs` | PR 単位の検査。次で失敗する: (1) 本文末尾のトレーラ `Spec: F-NNN / Task-N` が無い・指す仕様や計画が実在しない、(3) 閾値・除外設定と製品コードの同時変更、(3b) 統制の設定の変更で「統制の設定の陰性の確認」の節が無い、(5) リスク区分(R1〜R3)が 1 つに定まらない、(6) 停止の申し立てのラベル、(7) 区分の下限未満と確定者の記名、(7b) 判断記録のトレーラ `ADR` が無い(S0 以外)、(9 の一部) pytest の strict でない xfail。規模超過・承認数の不足・変更要求の形は失敗にしない(区分を R2 へ上げる、警告) | 構成済みの PR のときだけ | 規則データ(`riskFloor`・`decisionRules`)の構成。ファイル削除は集約が失敗にする | 第3章 3.8.1(リスク区分)、第2章 2.6(判断記録)、第4章 G-5、第7章 7.11(停止) | 回らない可能性が高い(推測。PR のたびに本文へトレーラ・リスク区分・陰性の確認などを書く。詳細は scripts/gate の担当が見る) |
| E-013 | gate-g5.yml:17-36(起動) | `pull_request`(opened・synchronize・reopened・edited・labeled・unlabeled)、`workflow_call`、`workflow_dispatch`。未設定の複製では config が `false` になり、E-003・004・007・008・009・010・012 は走らず、E-002・005・006 は走り、集約は警告で 0 終了 | 既定で効く | 無し | 第4章 G-5 | 回る |
| E-014 | gate-g5-push.yml:15-28 | 既定ブランチへの push で gate-g5.yml を呼び、push の直前の構成と比べる。PR を経ない書き換えを検出する。ほかのブランチへの push ではジョブは skipped(名は `default-push`) | 既定で効く | ファイル削除(PR を経ない体制の検出が無くなる) | 第3章 3.13.5。ADR-0123 | 回る(PR を経ない 1 名体制のために置かれている) |
| E-015 | gate-g5-base.yml:42-152(ジョブ gate-g5-base) | `pull_request_target` で既定ブランチのコードと構成を使い `check-pr.mjs --require-control-approval` を実行する。統制の設定(CONTROL_FILES と閾値・除外設定)を変える PR に、AI維持管理者の席の責任者本人の承認レビューを求める(未達なら失敗)。team-core の構成では、コア機能に触れる PR の承認も必須にする。未設定なら判定しない | 構成済みのときだけ。ルールセット適用で必須チェックになる | ルールセットの必須チェックから外す(適用は人。外すと遮断に数えない) | 第4章 G-5「判定のコードの読み元」。ADR-0115 | 条件による。名簿に別の人がいない 1 名体制では自己申告として通る(rulesets/README.md の gate-g5-base の節の最後から 2 番目の項目)。作成者が唯一の責任者なら承認は求められるが自己申告で通る |
| E-016 | gate-entry.yml:27-60(d0-check) | `check-d0.mjs`(D-0 体制図の承認・期限)と `check-process-rules.mjs`(エージェントが起動時に読む文書の構成との乖離)。落ちると失敗。週次の失敗では Issue を起票する | 起動は PR(`docs/D-0-governance.md`・`docs/project-brief.md`・`process.config.json`・`CLAUDE.md` を触るときだけ)、週次(月曜 00:00 UTC)、手動。safety・regulated のルールセットでは必須 | ファイル削除。ルールセットから `d0-check` を外す | 第3章(D-0)。ADR-0035 | 回る |
| E-017 | gate-entry.yml:62-76(g1-check) | `check-g1.mjs`。企画書の品質の約束・指標・閾値・停止条件の空欄や様式の説明の残りを失敗にする。未設定なら 0 終了 | 同上(PR は同じパスの変更時、週次、手動)。ルールセットの必須ではない | ファイル削除 | 第4章 G-1、第6章 テンプレ6 | 回る |
| E-018 | ai-review.yml:56-222(ジョブ ai-review) | **止めない**。`pull_request_target` で既定ブランチの指示 `.github/ai-review/` を読み、差し込まれた AI レビューを動かす(権限は read。`continue-on-error`)。既定の差し込みは「未設定」の注意を出すだけ。フォークからの PR は既定で動かさない | 構成 `aiReview.enabled:true` が既定。実装が未設定のため実質は何もしない | `aiReview.enabled:false`、ファイル削除(変更は統制の設定の変更。E-015) | 第5章 5.8.6 要求事項7、附属書H H.4 | 回る |
| E-019 | ai-review.yml:223-252(ai-review-notice) | **止めない**。PR へ「AI レビューは G-6 の代替ではない」と位置づけの定型の文を書く(書き込みの権限はこのジョブだけ) | `enabled` のとき既定で効く(PR ごとにコメントが付く) | 上と同じ | 同上 | 回る |
| E-020 | assurance-period.yml:24-94 | 委任を使う構成だけ、前月の期間の保証の開示を集約する。開示に対応する G-8 の受容・異議の記録が無いとジョブが失敗する(初回は必ず失敗)。委任を使わない構成は「要らない」で成功 | 既定で効く(毎月 1 日 00:30 UTC・手動)。委任を使わなければ実質何もしない | ファイル削除 | 第4章 G-7・G-8「期間ごとの保証の開示」、第5章 5.5.4 | 回る(委任を使わなければ無関係) |
| E-021 | context-drift.yml:9-58 | **止めない**。180 日以上更新のない文脈ファイルを数え、あれば Issue を起票・追記する。ワークフロー自体が必須にしないと明記 | 既定で効く(毎週月曜 00:00 UTC) | ファイル削除 | (引用なし) | 回る |
| E-022 | delegation.yml:33-103(eligibility) | 委任の範囲への該当を、既定ブランチのコードで判定し、必須でないステータス `delegation-eligibility` を出す。承認は付けない | 既定で効く(PR・gate-g5 の完了・手動で起動)。委任の規則が無ければ「該当なし」(推測) | ファイル削除 | 第5章 5.5.4 | 回る |
| E-023 | delegation.yml:105-139(merge) | 委任の範囲に当たる変更を自動マージする。**既定で無効**。変数 `DELEGATED_MERGE_ENABLED=true` と、Environment `delegated-merge` の秘密情報を用意したときだけ動く | 選んだときだけ | 変数を設定しない | 第5章 5.5.4・5.5.6 | 回る(使わなければ無関係) |
| E-024 | flow-observation.yml:18-60 | **止めない**。開いた Issue の滞留が実測の 85 パーセンタイルや企画書の合意値を超えたら、担当者を記名したコメントを Issue へ 1 回出す。ヘッダに「テンプレート独自の任意の道具。標準の定めではない」「実機で確かめていない」とある | 既定で効く(毎日 00:43 UTC)。**cron の実行では `inputs.dry-run` が空で、ヘッダの dry-run の既定は手動の起動だけに効く(推測。run の分岐 `DRY_RUN = "true"` による)** | ファイル削除 | 標準の定めではない(ヘッダ) | 回る(1〜2 名でも通知が出るだけ) |
| E-025 | mutation-weekly.yml:22-53 | **止めない**。週次の変異試験の測定と記録。コマンドの終了コード異常のときだけ失敗。既定のコマンドは空で、何も測らない | 既定で効く(日曜 18:00 UTC)が実質ノーオペレーション | ファイル削除(ヘッダが「要らなければ消してよい」) | 附属書H H.1(「R2 に変異試験を求めない」と明記)。この見本の選択 | 回る |
| E-026 | pre-review-responded.yml:16-49 | 判定記録(`docs/gates/*.md`)を入れる PR で、意見を聞く担当の応答宣言行が揃っていなければ失敗。記録を含まない PR は 0 終了。**既定では必須にしない**(gate-g5 の needs に入れず、ルールセットにも無い) | 既定で効く(PR 本体では止めに効かない。読み取りの失敗は PR を止めうる) | ファイル削除。必須にしないまま | 意見の応答の揃い(IMPL-0214)。実装の例と明記 | 回る(上程が無ければ無関係) |
| E-027 | record-copy.yml:49-324 | マージ後に、承認レビューの写しを記録用ブランチ `records` へ追記する。既にある写しと食い違うと `exit 1`、署名必須で `records` が無いと `exit 1` | 既定で効く(マージした PR のたび。`contents: write`)。`records` ブランチが無ければ最初のマージで作る | ファイル削除 | 第4章「判定記録を基底ブランチへ入れる操作」。ADR-0070・ADR-0109 | 回る(PR を経ない体制では写しが無い) |
| E-028 | review-queue-control.yml:39-72(review-queue) | **止めない**。レビューの滞留を、期限・同時保有の上限・催促の間隔で見て、PR へコメントと記名で知らせる。ヘッダに「実機で確かめていない」とある | 既定で効く(毎時 17 分)。cron では `inputs.dry-run` が空(E-024 と同じ推測) | ファイル削除 | 第5章(レビューの滞留。IMPL-0680 ほか)。ADR-0200 | 回る(PR が無ければ何も出ない。推測) |
| E-029 | review-queue-control.yml:74-97(risk-label) | **止めない**。PR にリスク区分のラベルが無ければ、区分の下限から一次判定のラベルを付ける | 既定で効く(PR の opened など) | ファイル削除 | 第3章 3.8.1 | 回る |
| E-030 | ship-evidence.yml:92-362(evidence) | タグ `v*` の push か手動で、G-7 の証跡を集約し、判定記録・写しを複製した出荷のブランチ `ship/<日付>` を push する。集約が記録の欠落を見つけると失敗する。**PR は開かない**(人が開く) | 既定で効く(タグ push のとき) | タグを打たない。ファイル削除 | 第4章 G-7、「判定記録を基底ブランチへ入れる操作」。ADR-0070・ADR-0106 | 回らない可能性(出荷の PR の承認は開いた人以外が行う。ruleset が team 系なら 2 人目が要る) |
| E-031 | ship-evidence.yml:364-553(verify、ship-evidence-verify) | `docs/records/**`・`docs/gates/**`・`docs/evidence/**` を触る PR で、複製が `records` ブランチと一致するか検査し、不一致は `exit 1`。基底に `.github/gate-node-version` が無いと `exit 1` | PR のパスが当たるときだけ | ファイル削除 | 同上 | 同上 |

## 2. ルールセット(`.github/rulesets/`)

共通: 既定ブランチ(`~DEFAULT_BRANCH`)に `non_fast_forward`(強制 push の禁止)と `deletion`(削除の禁止)を置く。bypass actor は置かない(README:`既定ブランチのルールセットに bypass actor を置きません`)。**どれも既定では適用されない**。人が `gh api ... --input` で適用する。init は選んだ名前と適用コマンドを出すだけ(`SKILL.md:209-219`)。

| ID | 所在 | 何を止める・拒む・必須にするか | 既定で効くか | 外し方 | 本文が示す標準の根拠 | 1〜2 名で回るか |
|---|---|---|---|---|---|---|
| E-032 | rulesets/team.json:全体 | PR を必須にする。承認 1 件、新しい push で承認を取り消し、最後の push の後の承認が要る、レビューのスレッドの解決が要る。必須チェック `gate-g5`・`gate-g5-base`(strict)。選ばれる体制: 独立レビュー(G-6)を適用する通常の構成(3 名以上、2 名の相互の確認、外部の確認者あり) | 選んだときだけ(init が選ぶ:G-6 が必須で、strict でなく、team-core の条件でもないとき。generate-profile.mjs:952) | ルールセットを削除する・適用しない(人の操作。遮断に数えない) | 第3章 3.5.3(人と AI の名義)。README の「なぜここに置くか」 | 回らない(1 名では作成者が自分の PR を承認できない。README の体制表は、1〜2 名で確認者を確かめられないときは checks-only と定める) |
| E-033 | rulesets/team-core.json:全体 | 承認数 0、gate-g5・gate-g5-base を必須にする(承認は gate-g5-base がコア機能に触れる PR にだけ求める)。事業ステージ S1(コア機能に限る)と S2(取り込む前に人が読む範囲に限る)の構成 | 選んだときだけ(init が G-6 の範囲をコア機能に限る、または範囲を限る構成で選ぶ) | 同上 | 第8章 軸B | 条件による(承認者 1 名の構成が前提。1 名体制は E-015 の自己申告) |
| E-034 | rulesets/safety.json:全体 | team に加え、コード所有者のレビュー、署名つきコミットを必須にし、必須チェックに `d0-check` を足す。安全重要度 CL2 または品質が規制業で、承認者 1 名の構成 | 選んだときだけ(strict かつ承認者 1 名) | 同上 | 第8章 軸E | 回らない(CL2 は 1〜2 名で init が拒否。E-056) |
| E-035 | rulesets/regulated.json:全体 | safety と同じで承認 2 件。承認者 2 名の構成(規制業・CL3) | 選んだときだけ(strict かつ承認者 2 名以上) | 同上 | 第8章 軸C・軸E | 回らない(1〜2 名では init が拒否) |
| E-036 | rulesets/checks-only.json:全体 | 承認を強制しない。必須チェック `gate-g5`・`gate-g5-base` を必須にする。**直接の push も止める**(必須チェックを経た変更だけを受け付けるため。README) | 選んだときだけ(`ruleset` が null=G-6 が未達・簡略化・適用しないとき、init が案内する) | 同上 | 第4章 G-5・G-6「未達」 | 回る(1〜2 名の既定。PR を経る運用になる) |
| E-037 | rulesets/records.json:全体 | 記録用ブランチ `records` の強制 push と削除を禁止する | 選んだときだけ(人が適用) | 適用しない。私有リポジトリで使えないプランでは、出荷の集約が事後に検出する | ADR-0109。README「記録用ブランチ」 | 回る |
| E-038 | rulesets/records-signed.json:全体 | `records` に署名を必須にし、強制 push と削除を禁止する。規制業・CL2 以上の構成 | 選んだときだけ | 同上 | ADR-0109 | 回らない(CL2 以上は 1〜2 名で init が拒否) |

## 3. Claude Code の設定(`.claude/`)

| ID | 所在 | 何を止める・拒む・必須にするか | 既定で効くか | 外し方 | 本文が示す標準の根拠 | 1〜2 名で回るか |
|---|---|---|---|---|---|---|
| E-039 | .claude/settings.json:31-39(deny) | `.env`・`.env.*`・`*.pem`・`*.key`・`id_rsa*`・`.aws/`・`.ssh/` と `context/_archive/**` の読み取りを拒む | 既定で効く | settings.json を編集(ask の対象。E-041) | 第3章 3.5.3 | 回る |
| E-040 | .claude/settings.json:40-51(deny) | `graft build --deep`・`blast --name`、`gh pr review`、`gh auth token`、`gh api` の POST・PUT・PATCH・DELETE(`-X`・`--method`)を拒む | 既定で効く | 同上 | 第3章 3.5.3(ADR-0107。人と AI の名義) | 回る |
| E-041 | .claude/settings.json:53-72(ask) | 確認を求める: `npm publish`・`wget`、強制層の編集(`settings.json`・`guard.json`・`hooks/**`・`rulesets/**`・`workflows/**`・`.githooks/**`・`process.config.json`・`adapters/**`・`scripts/gate/**`・`scripts/vendor/**`)、`git push --force/-f`、`gh pr merge`、`gh api repos/*/rulesets`、`gh api graphql` | 既定で効く(コミットされた版は ask)。init 後は、強制層の編集が deny に移り、guard.json の protectedPatterns にも入る(generate-profile.mjs:7237-7320) | settings.json を編集 | 第8章 軸B。ADR-0050 | 回る |
| E-042 | .claude/settings.json:126-132(sandbox) | サンドボックスを有効にし、許可していないコマンドの外出しを拒み、ネットワークは `registry.npmjs.org`・`github.com`・`api.github.com` だけ | 既定で効く | 鍵を変更 | (引用なし) | 回る(外部のドメインを使う作業は許可の追加が要る。推測) |
| E-043 | .claude/settings.json:74-125(hooks) | SessionStart で `scripts/gate/next.mjs --brief` と `agent-run-record.mjs record`、Read の後に `agent-run-record.mjs read` を実行する(止めない。起動の記録と次の一手の表示)。Edit/Write の前に guard-write、Bash の前に guard-bash を呼ぶ | 既定で効く | フックを削除(ask の対象) | 第5章 5.8.2(指示資産の版) | 回る |
| E-044 | .claude/hooks/guard-write.mjs:146-238 | Edit・Write・MultiEdit・NotebookEdit を拒む(終了コード 2): (1) `guard.json` の `protectedPatterns` に当たるパス(強制層)、(1b) `appendOnlyPatterns` の既存ファイルの上書き、(2) 自己修正ロック中(`.claude/.self-heal`)の `testPatterns` への書き込み、ロックファイル自体の書き込み。大文字小文字・NTFS の別の綴り・8.3 の短い名前を同じに扱う。拒否は `.claude/denied.log` に残す | **コミットされた guard.json の `protectedPatterns` は空**(guard.json:3)。そのため (1) は init を実行するまで何も守らない。(2) は guard.enabled に依らず常に有効 | init が guard.json を書く。`process.config.json` の `guard` の上書き(期限 `guard.reviewBy` と理由 `guard.reason` が要る。generate-profile.mjs:7219 付近)で (1)(1b) を一時緩和 | 第8章 軸B(ADR-0050)、附属書E E.7、第5章 5.8.5 禁止事項3 | 回る |
| E-045 | .claude/hooks/guard-bash.mjs:146-222 | Bash を拒む(終了コード 2): `gh pr review`・`gh pr merge`、書き込みの形の `gh api`(`-X`・`--method`、`-f`・`-F`・`--input`、GraphQL の mutation、ファイルから渡す GraphQL)、`records` ブランチへの `git push`、認証情報の読み出し(`gh auth token`・`GH_TOKEN`・`GITHUB_TOKEN`・`printenv`)、`curl`・`wget`・`xh`・PowerShell による GitHub API への書き込み。`bash -c`・`eval`・`pwsh -c` の中も同じ規則で見る | 既定で効く(guard.enabled に依らない。緩める対象にしない) | フックを settings.json から外す(ask の対象) | 第3章 3.5.3、ADR-0107。ヘッダが「抑止の層であり名義の分離ではない」と明記 | 回る(人が自分で gh を打つ分には影響しない。AI の担い手に `gh pr merge` をさせたいと止まる) |
| E-046 | .claude/guard.json:1-26 | 強制層の設定。`testPatterns`(自己修正のロック中に書けないテストのパス)、`protectedPatterns`(空)、`selfHealLockFile`、`denyLog`。ファイル自体を guard-write が守る(init 後) | `testPatterns` と `selfHealLockFile` は常に有効。`protectedPatterns` は init 後 | init が書き換え | 附属書E E.7、第5章 5.8.5 | 回る |
| E-047 | .githooks/commit-msg:1-10 | **止めない**。Claude Code のセッションのコミットにだけ、実行の識別子と指示資産の版をトレーラとして足す(人の端末のコミットには足さない) | `core.hooksPath` を `.githooks` に向けたときだけ(推測。向けるコマンドは未確認) | 向けない | 第5章 5.8.2 | 回る |
| E-048 | process-init スキル:`SKILL.md:128`(不変条件の拒否) | 1〜2 名で安全重要度 CL1 以上、または 1〜2 名で規制業を選ぶと、init が理由つきで**拒否**する。拒否されたら回答を勝手に変えてはならない(スキルの禁止事項) | 既定で効く(`/process-init` の実行時) | 体制を確保するか対象を外す(回答を変えない) | 第8章 調整の規則 | 回らない(1〜2 名の安全重要度 CL1 以上・規制業は進めない。設計どおり) |

## 4. 構成と既定値(`process.config.json`、`profiles/`)

`configured:false` のあいだは、構成を読む各ジョブ(E-003・004・007〜010・012・015)は走らず、`gate-g5` の集約も警告で通る(gate-g5.yml:671-676)。下の値は init が導出して書き換えるまでの雛形の値。

| ID | 所在 | 何を止める・拒む・必須にするか | 既定で効くか | 外し方 | 本文が示す標準の根拠 | 1〜2 名で回るか |
|---|---|---|---|---|---|---|
| E-049 | process.config.json:3(`configured:false`) | 未設定のあいだ、構成に依存する検査を飛ばす。全検査の入口 | 複製の直後はこの状態。init で `true` に変わる | `/process-init` を実行する | (引用なし) | 回る |
| E-050 | process.config.json:12-19(`gates.g1〜g8.state`) | 8 ゲートすべて `required`。判定の記録・承認・独立レビューを前提にする。init が未達・省略へ変える | 雛形は全て必須。init の導出で変わる | init の回答。未達は `unmet` に書く(省略と区別。ADR-0028) | 第4章 G-1〜G-8 | 回らない可能性(1〜2 名は初期化直後に G-6 が未達で始まる。SKILL.md:166) |
| E-051 | process.config.json:23(`ci.coverageThreshold: 80`) | カバレッジの下限 80%。変更範囲で測り、割れれば E-003 が失敗。CI を強める構成では導出値が 90 | 構成済みのとき効く | `ci.coverageThreshold`(変更は E-012 の 3・3b と E-015 の対象) | 第4章 G-5 基準3 | 回る(変更範囲の測り。ただしカバレッジの出力設定が要る) |
| E-052 | process.config.json:24(`ci.failOnSeverity`) | audit で critical・high を失敗にする | 構成済みのとき効く | 鍵の値 | 第4章 G-5 | 回る |
| E-053 | process.config.json:25(`ci.allowedLicenses`) | 許可リスト外のライセンスで E-007 を失敗にする | 構成済みのとき効く | 鍵の値 | 第4章 G-5 基準5 | 回る |
| E-054 | process.config.json:28(`review.requiredApprovals:1`、`reviewerCount:1`) | 承認 1 名。init がルールセットの選択(E-032〜E-036)と G-6 の承認数の検査に使う | 構成済みのとき効く | init・`/process-change` | 第8章 軸C・軸E | 回らない可能性(`team.json` の承認 1 件は 1 名で満たせない) |
| E-055 | process.config.json:29(`aiReview`) | AI レビューを有効(`enabled:true`)、承認しない(`canApprove:false`)、必須チェックにしない(`requiredCheck:false`) | 既定で効く(E-018) | 鍵の値 | 第5章 5.8.6 | 回る |
| E-056 | process.config.json:30(`task.maxChangedLines:400`、`maxChangedFiles:15`) | PR の規模の基準。**超えても失敗にしない**。リスク区分の下限を R2 へ引き上げ、`size:over` を結果に出す | 構成済みのとき効く | 鍵の値(基底の構成から読む) | 第3章 3.8.1。ADR-0058 | 回る |
| E-057 | process.config.json:30(`selfHealMaxIterations:3`、`selfHealNoProgressLimit:2`) | 自己修正ループの反復の上限(3 回)と、進まない回数の上限(2 回)。上限で受入基準へ戻る | 自己修正を使うとき効く(`scripts/gate/self-heal.mjs`) | 鍵の値 | 附属書E E.7、第5章 5.8.5 | 回る |
| E-058 | profiles/{internal,oss,revenue}/templates/06-project-brief.md | 企画書の様式の差し替えだけ。止める仕組みを持たない | 選んだときだけ | 無し | 第6章 テンプレ6 | 回る |

## 気づいたこと

1. **d0-check の必須化と起動の絞りの食い違い(推測)**。safety.json・regulated.json は `d0-check` の required_status_checks に `d0-check` を置く。しかし gate-entry.yml:11-17 は `pull_request` にパスの絞りを置く。pre-review-responded.yml:19 が「パスの絞りで実行されなかった必須チェックは Pending のまま残り、PR がマージできなくなる」と明記している問題と同じ形に見える。実行して確かめていない。
2. **gate-g5 の contract ジョブに、テンプレート自身の自己試験 81 本が入っている**(gate-g5.yml:99-264)。採用先の PR のたびに走り、採用先の変更と無関係な理由で止まりうる。採用先が必須にするのは gate-g5 の集約だけで、中身の増減は採用先の統制の設定の変更(E-015)になる。
3. **`gh pr merge` の二重**。settings.json:69 は ask だが、guard-bash.mjs:182 が常に拒否する。ask は、人が許可しても効かない。`gh pr review` も deny(settings.json:42)とフックで二重になっている。
4. **コミットされた guard.json は空の保護**(guard.json:3 `protectedPatterns:[]`)。強制層の保護は init 後に初めて効く。それまでの強制層の編集は、settings.json の ask にだけ頼る。
5. **cron の既定が書き込み側**。flow-observation(毎日)と review-queue-control(毎時)は、ヘッダが「有効化の前に dry-run で確かめる」と言う一方で、cron の実行では `DRY_RUN` が `"true"` にならず、Issue・PR へ書く側で走る(workflow の run 分岐から読んだ。実機は未確認)。ヘッダ自身が「実機で確かめていない」としている。
6. **実機で確かめていないと自己申告する仕組みが既定で動く**。flow-observation・review-queue-control・pre-review-responded・delegation・assurance-period・ship-evidence・record-copy(署名経路)・ai-review(モデルの実行)。ファイル削除だけで外せるが、外すと検査(contract)の結線の試験が落ちる可能性がある(推測)。
7. **既定で効いても何もしない仕組み**: mutation-weekly(アダプタの mutation が空)、ai-review(実装が「未設定」の注意を出すだけ)、delegation の merge(無効)。ai-review-notice だけは PR ごとに定型コメントを書く(E-019)。
8. **README の「`process.config.json` の `ruleset` が指す」に対し、雛形の config には鍵が無い**(init が書く)。ルールセットは init が選んで案内するだけで、適用は人。適用が漏れると、必須チェックの強制は「出荷の集約が事後に検出する」だけになる(README)。
9. **1〜2 名の体制は、既定の選択が checks-only に倒れる**(README の体制表)。`team.json` は 1〜2 名で確認者を確かめられない構成では使えない。checks-only は直接の push も止めるので、1 名でも PR を経る運用になる。
10. **E-012 の pr-rules が最も重い**。PR 本文へトレーラ(Spec・ADR)・リスク区分・確定者・陰性の確認を書くことを機械で要求する。1 名体制では確定者の要求だけが「確定していない区分として出す」に緩む。詳しい条件は scripts/gate の担当に委ねる。
