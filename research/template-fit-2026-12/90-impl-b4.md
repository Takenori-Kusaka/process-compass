# 90 束4 の実装の記録(束 D31)

実施: 2026-12-16。template は起点 deade47 から 5 コミット(下記)。bundle は `E:/Github/process-compass/tmp/d31/template-b4-{1,3,5,6}.bundle`(最後の `template-b4-6.bundle` が全部を含む)。本体の規範・`src/data/*`・実装マークは変えていない(変える要が無かった)。記号: [実] 実行で確かめた、[読] 読みで確かめた、[見込] 確かめていない。

## 1. 不具合 6(d0-check の待ち) — 直した

- 事実 [読]: `gate-entry.yml` は `on.pull_request.paths`(D-0・企画書・構成・CLAUDE.md の 4 ファイル)で起動を絞っていた。`d0-check` は `.github/rulesets/safety.json`・`regulated.json` の必須チェック(`required_status_checks` の context)。paths で起動しない PR では、ワークフローが走らず、必須チェックは「待ち」(Expected)のまま残る(GitHub の仕様。同型の注意は `pre-review-responded.yml:19` が既に書いている)。実機では確かめていない [見込]
- 直し: `pull_request` から `paths` を外し、`d0-check`・`g1-check` の両ジョブへ scope のステップを足した。`git diff --name-only <base.sha> HEAD` が同じ 4 ファイルに当たらないときだけ `run=false` とし、`check-d0`・`check-process-rules`・`check-g1` を `if: steps.scope.outputs.run == 'true'` で飛ばす(ジョブは成功で終わる)。schedule・workflow_dispatch は常に走らせる。検査の条件(どのファイルで検査が効くか)は変えていない
- 手元の確かめ [実]: scope のシェルを一時リポジトリで模擬(他のファイルだけの変更 → run=false、CLAUDE.md を含む → true、BASE 空 → true)。試験 test-adoption(124)・test-push-trigger(27)・test-d0-approval(13)・test-base-judge-workflow(133)通過。ワークフローの実機の動作は未確認 [見込]
- 見込として開示: `g1-check` は必須チェックでないが同じ形にそろえた。base.sha を持たない契機(merge_group 等)は使っていない
- template のコミット: 712794b

## 2. 不具合 7(cron で dry-run が効かない) — 直した

- 事実 [読]: 両ワークフローとも `DRY_RUN: ${{ inputs.dry-run }}` を `[ "$DRY_RUN" = "true" ]` で見る。`inputs` は workflow_dispatch にしか無いので、schedule・pull_request_target では空になり、書く側(コメント・ラベル)で走る。ヘッダの「有効化の前に dry-run で確かめる」は手動の起動を指しており、cron が dry-run で走るとは書いていないが、読み誤りうる。review-queue-control の risk-label ジョブ(pull_request_target)も書く側(review-queue-control.yml:90 付近)
- 直し(裁定のとおり): review-queue-control は cron の挙動を変えず、ヘッダへ 1 行「dry-run が効くのは手動の起動(workflow_dispatch)だけ。schedule と pull_request_target の起動は書く側で走る」を足した。flow-observation は 3 で既定を無効にし、同じ旨をヘッダへ書いた
- 試験 [実]: test-review-queue(66)・test-flow-observation(33)通過
- template のコミット: 08c55da(review-queue-control)。flow-observation は 3 のコミット

## 3. K-45(flow-observation・context-drift の既定の無効) — flow-observation だけ直した。context-drift は保留

### 3.1 「定めていない検知」・A-K3 との結びの確認 [読]

- flow-observation: 本体の本文(`src/content/docs/phase4-process-design/` ほか)に名の出る所は無い(ADR と台帳の過去の記述のみ)。`impl-targets.yaml:569-573` の説明は「標準の定めではなく、準拠テンプレートが任意の道具として持つ」。これを降ろし先に持つ実装マーク(`target=flow-observation`)は、現在の本文に 1 件も無い(ADR-0173 の IMPL-0954・0899 の言及は、マークの現物が本文に無い)。附属書の監査の観点 A-K3 は、flow-observation と結ばれていない(滞留期間の観測は 7.10 の前提の劣化の観測の対象に無い)。結びは無し。**無効にした**
- context-drift: **結びがある疑い。無効化を保留する**(議長が裁く)。事実:
  - 前提の劣化の観測の表(`exception-escalation.md:545`)の A-K3 の行に、観測の対象「指示資産、コンテキスト基盤」、劣化とみなす事象の例「陳腐化の検知が一定期間作動していない」がある。「陳腐化の検知」の実装として本体が指すものは context-drift 以外に無い
  - `impl-targets.yaml:366-370` に降ろし先 `context-drift-workflow`(`.github/workflows/context-drift.yml`。「恒久層コンテキストと指示ファイルの最終更新からの経過日数を週次で記録する。PR の必須チェックにしない(第3章 3.11.4 …)」)が登録されている。ただし、これを target とする実装マークは本文に 1 件も無い(`target=context-drift-workflow` を grep で確認)
  - 手引き `phase5-implementation/context-base.md:137-168` が、週次の乖離の集計を「勧める」例(週次ジョブの構成例。「必須チェックにしないことを勧めます」)として載せる。標準の要求事項ではない
  - 3.11.4 の要求事項4(四半期の棚卸し)は検知の常設を求めない。`impl-targets.yaml:597` は「週次の経過日数の記録(context-drift-workflow)は印を運ばない」と書く
- 判断: 標準は陳腐化の検知の常設を要求しない(要求事項に無い)。ただし A-K3 の劣化の例は「陳腐化の検知」が作動していることを前提に読める。既定で無効にすると、採用者の A-K3 の観測で「検知が作動していない」が既定で出る恐れがある(見込。実証なし)。この結びを確かめず無効にしないという裁定の条件(30-ruling §5 K-45・§3a の確かめきれていない点)に従い、**無効化せず、事実だけ書く**。無効にする場合の選択肢(議長が裁く):
  1. 無効にし、A-K3 の観測の例の文言を「(採用者が置いた)陳腐化の検知」と読めるよう本体側で直す(規範の文の変更なので別審議)
  2. 有効のまま残し、K-45 から外す(裁定の一部変更)
  3. 無効にし、無効にした旨を 1.10.2 の表示に出す(裁定 §3a の(ii) と食い違う)

### 3.2 直したこと(flow-observation)

- `.github/workflows/flow-observation.yml` の `on:` から `schedule` を外し、workflow_dispatch だけにした。ヘッダへ「既定では無効。選んで入れるときは `on:` へ `schedule:` と cron の 2 行を足す」と、dry-run は手動の起動だけの旨を書いた(2 と合わせて 5 行増 2 行減)。検査のコード(`scripts/gate/flow-observation.mjs`)・試験・`preflight.mjs` の `TEMPLATE_WORKFLOWS` は変えていない(ファイルは残る)
- 試験 [実]: test-flow-observation(33)・test-adoption(124)通過。ワークフローを無効にしたこと自体を表示する場所は足していない(裁定 §3a の(ii)のとおり、選択はワークフローの起動の条件に出る)
- 本体の impl-targets.yaml:569-573 の説明・実装マークは「既定で有効」と書いておらず、直していない。review-queue-control(IMPL-0681・0979)は既定で有効のまま
- template のコミット: 0267a8a

## 4. 不具合 15(案内が手動の起動を必須チェックの代わりに勧めていないか) — 確かめて欠陥なし

- 読んだ所 [読]: README.md・docs/・.claude/(スキル・ゲートの手引き)・CLAUDE.md・AGENTS.md・PROCESS-PROFILE.md・templates/ を `workflow_dispatch`・手動の起動・手動で起動・`gh workflow run` で検索した。ヒットは README.md:264・266(委任のマージの秘密情報は手動の起動で拾われる旨・手動の起動を Environment が拒むことの確認)、:790・:851(手動の実行ではリスク区分を判定しない・必須にならない旨)、:880(週次の定期実行は手動でも起動できる)、`.claude/skills/gate/gates/G-6.md:80`(別件)、`scripts/gate/adoption-trial.mjs:1887`(出荷の証跡を、gate-g5 の手動の実行から探す順。必須チェックの代わりではなく、証跡の集約の読み順)
- 手動の起動を必須チェックの代わりとして勧める文は無かった。直していない。実機の確かめ(workflow_dispatch の成功が必須チェックを満たすか)は、裁定のとおり EV-0325 の開示のまま

## 5. 追加 A(1 名で自分の判断記録を G-3 に通す経路) — 経路はあった。手引きへ 1 文足した

- 事実 [読・実]: `check-pr.mjs` の `decisionG3Reach`(1044-1130)は、(ii) 宣言行 `G-3: 通過` を 1 行目に持つレビュー(状態は問わない)で、書き手が名簿の人(appointer でない・AI の名義でない・書き込み権限あり)のものを通過に数える。PR の作成者との照合は無く、作成者本人の COMMENT も数える。試験 `test-check-pr.mjs` に「判断記録の G-3 への到達: 作成者本人の判定者が COMMENT で出した宣言行を数える」(全量の実行で ok を確認)。`/gate` の一般の手引き(`SKILL.md:80`・`reference/recording.md:41`)は「作成者本人は COMMENT でよい」と既に書く。`check-decisions.mjs` は欄の形式の検査で、人の同一性を見ない
- 直し: `gates/G-3.md` の「判定記録の書き方」に 1 項を足した(「起こした人が技術判断者の席も持つとき(1 名の体制など)は、その人が PR へ COMMENT で宣言行 `G-3: 通過` のレビューを出す(`reference/recording.md`)」)。引いたのは、同ファイルの重複の 2 句(「(内容は再掲しない)」(材料の行が既に言う)と「事業影響を金額で定量化しない、記載の検査、」の列挙)。字数: 2,308 → 2,433 字(+125 字)。**同じだけは引けていない**(他は規則の文で、引くと意味が変わる)。議長が量を裁く
- 見込として開示: 標準の G-3 の節(`gate-criteria.md`)に作成者と判定者の分離を求める文は見つからなかった(「作成者」「兼」の grep が 0 件)。自分の判断記録を自分で通すことが標準の趣旨に合うかは確かめていない。機械が数えることと標準が許すことは別 [見込]
- template のコミット: f7457e8

## 6. 不具合 10(手で埋めた直後の D-0 の生成区間の不一致) — 原因を確定し、案内を足した

- 再現 [実]: 試走 04 の構成(1 名・poc・標準の品質・CL0・自社開発・確認者なし・既存ゲートなし・AI 制約なし・F.2 Q1「いいえ」・名義は共有・スタック node・案件 P-001)を、`tmp/d31/trial/`(template の写し。autocrlf=true で CRLF)に作り直した。`templates/00-d0-governance.md` を写し、`generate-profile --answers process.config.json` で生成区間を埋めた直後は、`check-d0` に生成区間のエラー 0 件。**D-0 表10 の「附属書F F.2 の回答」の行(Q1)を手で `<はい / いいえ …>` から「いいえ。…」に書き換えると、`check-d0` が節12 の生成区間の不一致を出した**。再生成で解消した
- 原因 [実]: CRLF ではない(84 の確かめのとおり)。生成区間が、同じ D-0 の手で書く Q1 の欄を読む(`generate-profile.mjs:3598` `readF2Q1Text`。`renderD0Section(..., {q1})`)。Q1 が未記入・様式のままのあいだ、節12 に 1 行「安全関連部: D-0 表10 の F.2 の Q1 を『いいえ』と読めない…委任を案件の全体で止める」(IMPL-0919 の表示)が入る。Q1 を「いいえ」と書くとこの行が不要になり、生成区間が古くなる。再生成の前後の差はこの 1 行だけ(`diff`)。つまり設計どおりの失敗(区間が実際に古い)で、誤検出ではない。エラーの文に既に「附属書F F.2 の回答を改めたときは、生成区間を作り直してください」とあるが、手で埋める側の様式には書かれていなかった
- 直し: `templates/00-d0-governance.md` の節16 の手引きの 1 項へ、「F.2 の回答を書いた・変えたときは、`node scripts/init/generate-profile.mjs --answers process.config.json` で節12 の生成区間も作り直す」を足した(+約 70 字。引いていない)。検査の条件は変えていない。K-29 の「生成区間の一致」は残す止めのまま
- 見込として開示: 手で埋める欄のうち、生成区間を動かすのは Q1 だけと読んだ(`readF2Q1Text` の呼び出しは `generate-profile.mjs` の 3574・3598・3635・3661 の 4 箇所。他の欄の読みは確かめていない)[見込]。Q1 が「はい」の場合の区間の差は確かめていない
- 試験: test-template-copy(12)・test-d0-approval(13)通過。本体の `npm run test:fields` は、この作業ツリーに node_modules が無く(npm install していない)実行できなかった(欄の追加・削除は無い)
- template のコミット: 223c5fe

## 7. 裁定と食い違う事実(議長が補う)

- K-45 の context-drift: 3.1 のとおり、A-K3 の観測例と降ろし先の登録が結びうる。無効化を保留した(裁定は「結ばれていれば保留」の条件つきなので、食い違いではなく条件に当たったもの)
- 追加 A: 標準が作成者本人の G-3 の判定を許すかは未確認(5)
- 不具合 10 の「確かめて直す」: 原因は CRLF でなく Q1 の連動と確定した。裁定の「原因(CRLF)は推測」の推測は誤り

## 8. 流した試験の一覧

test-adoption(124)・test-push-trigger(27)・test-d0-approval(13)・test-base-judge-workflow(133)・test-flow-observation(33)・test-review-queue(66)・test-template-copy(12)・test-check-pr(全量。G-3 の場面を含め ok を確認)。回帰の全量は流していない。実機(GitHub)での動作は 1・2・3 とも未確認 [見込]。
