# 02 準拠テンプレート scripts/gate/ の止める条件の一覧

対象: `template/scripts/gate/` のうち `test-` で始まらない 74 項目(版 c91c13a)。コードを読んだだけで、実行での確認はしていない。担当 3 名(A・B・C)の表に、議長(親担当)が check-d0 の表(D)を足して束ねた。ID の接頭辞は担当を示す。

## 呼ばれ方の分類(grep で確かめた事実)

- **CI で必ず走る**: gate-g5.yml(PR のたび。verify-gate-contract・spec-lint・check-context-refs・coverage-check・adapter・dependency-*・license-scan-record・mutation-pr-context・check-pr)、gate-g5-base.yml(check-pr を既定ブランチ側から)、gate-entry.yml(check-d0・check-process-rules・check-g1。PR のうち D-0・企画書・構成・CLAUDE.md を変えたときと週次)、gate-g5-push.yml(push-trigger)、ship-evidence.yml(タグ push・出荷の PR。aggregate-evidence・seeded-error-scan・evidence-manifest・records)、record-copy.yml(records)
- **選んだときだけ走る CI**: ai-review.yml(ai-review-record)、assurance-period.yml(月次。period-needed・aggregate-evidence)、delegation.yml(check-delegation。常に success を返す)、flow-observation.yml・review-queue-control.yml・pre-review-responded.yml・mutation-weekly.yml(週次または通知。採ったときだけ)
- **手元で人が呼ぶ**: next(/pit)、g5-local(/implement)、preflight(/process-init)、adoption-trial・trial-checklist・enforcement-inventory・review-order・self-heal・python-install・ip-clearance-python
- **部品(他から読まれるだけ)**: config・records・delegation・autonomy・cl-judgment・org-assurance・spec-sections・brief-*・business-days・customer-voice・detection-values・dependency-parse/collect・license-allowlist・claude-md-resident・template-copy・e2e-fixture・stack-coverage 等。止める条件は呼び出し側にあり、各担当の表に「部品」行で示す。`_go-stmt-lines`・`fixtures` は検査ではない
- `.claude/hooks/guard-*.mjs` は scripts/gate を引く拒否だけ表 H に添えた

## 表 A: check-pr と CI 検査群(担当 A)

| ID | スクリプト:行 | 呼ばれ方 | 止める条件(一文) | 既定で効くか | 外し方 | 引く標準の章・節 | 1〜2名の体制で回るか |
|---|---|---|---|---|---|---|---|
| A-001 | check-pr.mjs:1868,1877 | CI 必ず(gate-g5 の pr-rules、gate-g5-base) | PR の基底または既定ブランチを取得できていない(fetch-depth が浅い)と、基準値・名簿を読めず失敗する | 既定で効く | 無し(取得を直す) | 第5章 スタック型 PR | 回る(CI の取得設定の問題) |
| A-002 | check-pr.mjs:1894-1895 | CI 必ず(基底が既定ブランチと同名の PR のみ) | PR のコミットの本文に欠陥注入の標識の行がある、またはコミットを読めない | 既定で効く | 無し(演習用ブランチ宛の PR は対象外) | 第5章 5.6.2 | 回る |
| A-003 | check-pr.mjs:1918 | CI 必ず | 既定ブランチの構成(process.config.json)が未設定なのに PR の基底(スタックの下の層)は設定済み | 既定で効く | 無し(既定ブランチへ初期化を先に入れる) | 第5章 スタック型 PR | 回る |
| A-004 | check-pr.mjs:2027 | CI 必ず(構成が設定済みのとき) | 閾値・除外設定のファイルと製品のコードが同じ PR で変わっている(閾値だけ・初回の設定は通る) | 既定で効く | 無し(PR を分ける) | 第4章 G-5「基準値と除外設定の変更」 | 回る(PR を分ける手間は増える) |
| A-005 | check-pr.mjs:2073 | CI 必ず | 判定記録の写し(docs/records/reviews/)が、技術負債台帳・閾値・構成の ci/task/guard・停止の解除の様式と同じ PR で変わっている | 既定で効く | 無し(写しだけの PR にする) | 第4章 G-5(IMPL-0554) | 回る |
| A-006 | check-pr.mjs:2097 | CI 必ず(構成が設定済み。依存更新 bot の PR は除く) | 統制の設定(CONTROL_FILES・閾値・ワークフロー・フック・ルールセット・コード所有者・検査のスクリプト・知識ベースの複製・アダプタ)を変える PR の本文に「## 統制の設定の陰性の確認」(場面・結果・確かめた者)が無い、結果が「止まらなかった」、確かめた者が AI の名義。「外した」なら外した検査・止めていた場面・外した後に止めるもの・受け入れた者も要る | 既定で効く | 無し(本文に書く。初回の設定は対象外) | 第4章 G-5(ADR-0073・0074) | 回る(人が書く欄。確かめた者は人) |
| A-007 | check-pr.mjs:2125 | CI(gate-g5-base だけ。--require-control-approval) | 統制の設定を変える PR に、AI維持管理者の席の責任者本人のアカウントによる PR の先頭への承認のレビューが無い。本人が作成者なら名簿の別の人の承認を要する。名簿に別の人がいない1名体制は自己申告として受け付ける | 既定で効く | 無し | 第4章 G-5「統制の設定の変更の承認」(ADR-0115) | 1名は回る(自己申告扱い)。2名は作成者でない側の承認が要る |
| A-008 | check-pr.mjs:2155,2161 | CI 必ず(製品のコードを変える PR。依存 bot は除く) | 末尾の段落がトレーラの行だけでない、または `Spec: setup` を、開発の基盤(SETUP_FILES)でない製品のコードを含む PR に書いた | 既定で効く | 製品のコードを変えない PR は対象外 | 第5章 トレーラ | 回る |
| A-009 | check-pr.mjs:714-735,2169,2172 | CI 必ず(製品のコードを変える PR) | 本文の末尾の段落に `Spec: F-NNN / Task-N` が無い・形式違い、または指す specs/F-NNN/spec.md・実装計画のタスクの表の行が無い | 既定で効く | 基盤だけの PR は `Spec: setup` | 第5章 トレーラ | 回る(ただし変更のたびに仕様とタスクが要る) |
| A-010 | check-pr.mjs:2189 | CI 必ず(文書だけの PR・bot の PR も) | 本文に「## リスク区分」の節が無い、または R1/R2/R3 が0個か2個以上残っている | 既定で効く | 無し(雛形から1つ残す) | 第3章 3.8.1 | 回る |
| A-011 | check-pr.mjs:2258 | CI 必ず | 記載した区分が、riskFloor.rules(パスと変更の種類)・規模の基準値超過(構成 task.maxChangedLines 400 行・maxChangedFiles 15 ファイル。超過は下限 R2)・riskFloor/decisionRules/choiceReviewExclusions の変更(下限 R2)から導いた下限より低い。規模の超過そのものでは落とさない | 既定で効く | 台帳に有効な例外承認の行がある PR は規模由来の下限を上げない | 第3章 3.8.1 | 回る |
| A-012 | check-pr.mjs:2220 | CI 必ず | 判断記録の要否の規則(decisionRules)と製品のコードが同じ PR で変わっている | 既定で効く | 無し(PR を分ける) | 第2章 2.6 要求事項6 | 回る |
| A-013 | check-pr.mjs:2358 | CI 必ず(R1・R2 の PR。S2 で人が読む範囲の外の R2 は除く) | 区分 R1/R2 の「確定した者: <氏名>」が無い、AI の名義、名簿の人に対応しない、または作成を指示した者本人である(指示者以外の名簿の人がいる体制のとき) | 体制・プロファイルによる(名簿に指示者以外の人がいると失敗。いなければ注意だけ) | 1名体制は失敗せず「確定していない区分」として開示 | 第3章 3.8.1 要求事項3 | 1名は回る(止まらず未確定のまま開示)。2名は R1・R2 の PR ごとに別の人の記名が要る |
| A-014 | check-pr.mjs:2408 | CI 必ず(decisionRules が当たる変更。事業ステージ S0 は注意のみ) | decisionRules に当たる変更(公開インタフェースなど)で、末尾の段落のトレーラ `ADR: ADR-NNNN` が無い、または指す判断記録が context/decisions/ に無い・保管領域(置き換え済み) | 構成の鍵で選んだときだけ(decisionRules を宣言したとき。パスが当たらない規則は未宣言扱いで止めない) | 事業ステージ S0 は止めない。申告で外す経路は置いていない。規則を狭める PR | 第2章 2.6 | 回る(1名でも ADR を書けば通る) |
| A-015 | check-pr.mjs:2434 | CI 必ず(ADR トレーラが実在するとき。S0 は注意のみ) | 判断記録を入れる PR で、基底の docs/gates/ か記録用ブランチの G-3 の判定記録(結果「通過」・ADR 番号)も、名簿の人の宣言行 `G-3: 通過` のレビューも無い | 体制・プロファイルによる | S0 は止めない。記録を読めない場合は注意のみ | 第2章 2.6 要求事項4(IMPL-0972) | 回らない(判定者として名簿の別の人のレビューか、判定記録を置く人が要る。1名で自分の判断記録を通す経路が不明) |
| A-016 | check-pr.mjs:2443 | CI 必ず | 区分の引き下げの根拠が引く機能仕様の受入基準を変える PR で、D-0 節16 の判定日を同じ PR で改めていない(節の本文の文字列の一致で見る) | 構成の鍵で選んだときだけ(区分の引き下げを使う構成) | 無し | 第8章 軸E(IMPL-0767) | 回る |
| A-017 | check-pr.mjs:2458(roster-ids.mjs:101-113 の関数) | CI 必ず(構成が設定済み) | CODEOWNERS に @OWNER の置き字が残る・所有者が書かれていない・所有者がチームだけ、または変更したパスがどの行の型にも当たらない | 既定で効く | 無し(個人のログイン名を書く) | 第3章 ほか(ADR-0200・IMPL-0211) | 回る |
| A-018 | check-pr.mjs:2469(829-905) | CI 必ず | 受信箱のラベル `state:stop-requested` を付けた履歴のある PR に、基底に成立した解除の記録(層1 の項目4 の権限者の記名と理由。見解を退けるなら上申先と日付)が無い。ラベルを外しただけでは解除にならない | 既定で効く(ラベルを付けたとき) | 解除の記録 | 第7章 7.11 | 回る(権限者が1名と同じ人になりうる。層1 が確かめられない場合は事業決裁者の席の責任者と照合) |
| A-019 | check-pr.mjs:2486,926(decisionRecordFindings) | CI 必ず(構成の変化点 changeLog に追記がある PR) | changeLog に足した記録(緩める向き・任免・名簿の変更)の決定者、前倒しの SG の判定記録の判定者が、その記録を入れる PR の作成者か承認者でない。作成者が記名者なら記名者以外の人の承認を要する | 既定で効く(該当する記録を入れるとき) | 無し(承認後にワークフローを再実行) | 第4章「判定記録を基底ブランチへ入れる操作」(IMPL-0415) | 回らない(緩める向きの決定は、本人以外の承認が要る。1名で作成者かつ記名者だと帰属を確かめられない) |
| A-020 | check-pr.mjs:2549 | CI(gate-g5-base だけ) | 構成が事業ステージ S2(ブランチ保護の必須承認数 0)で、取り込む前に人が読む範囲の PR に、名簿の別の人の承認(reviewerCount 以上)が PR の先頭に無い、またはレビューを読めない | 体制・プロファイル・安全重要度による(G-6 required かつ S2・CL0・quality-standard) | 範囲の外の PR は求めない | 第4章 G-6、第8章 軸B | 回らない(独立した名簿の別人が要る。1名の体制はそもそも G-6 が未達で対象外のことが多い) |
| A-021 | check-pr.mjs:2559 | CI(gate-g5-base だけ) | 構成が事業ステージ S1(core-only)で、コア機能のパスに触れる PR(パス未宣言なら全 PR)に、作成を指示した者と別の名簿の人の承認(品質「高」は 2 名)が無い | 体制・プロファイル・安全重要度による | コア機能のパスを宣言して範囲を絞る。承認の無い変更は出荷の判定で扱う | 第4章 G-6、第8章 軸B・軸C | 回らない(別の名簿の人が要る) |
| A-022 | check-pr.mjs:2690(3137-3194) | CI 必ず | pytest の xfail を strict なしで付けた(印に strict=True も構成の xfail_strict = true も無い、strict=False、pytest.xfail( の呼び出し) | 既定で効く(python の製品のコードがあるとき) | 印に strict=True を書く、または xfail_strict = true | 第5章 5.8.5 | 回る |
| A-023 | check-pr.mjs:2726 | CI 必ず | CLAUDE.local.md・.claude/settings.local.json など個人の作業環境に固有の指示を版管理へ入れた(消す変更は通る) | 既定で効く | 無し(追跡から外す) | 第3章 3.11.5(IMPL-0504) | 回る |
| A-024 | check-pr.mjs:3427 | CI(gate-g5-base だけ) | 取得した PR の先頭が、イベントの PR の先頭と一致しない(検査中に PR が更新された) | 既定で効く | 最新の実行の結果を見る(再実行) | 第4章 G-5 判定のコードの読み元 | 回る |
| A-025 | check-pr.mjs(size 判定・4・4b・4c・4d・8・9) | CI 必ず | 止めない(規模の超過・テストの変更・機械の検出の一覧・G-6 承認者の数・変更要求の形は表示と警告だけ) | - | - | 第4章 G-5・G-6 | 回る |
| A-026 | coverage-check.mjs:441 | CI(test ジョブ。構成が設定済み) | 構成 ci.coverageThreshold(基準値)が無い。参考の値では判定しない | 既定で効く | 無し(/process-change で値を書く) | 第1章 1.7.7、第4章 G-5 基準3 | 回る |
| A-027 | coverage-check.mjs:446,481 | CI 必ず | ci.coverageScope が changed/whole 以外、またはアダプタの coverageFormat が既知でない | 既定で効く | 無し | 第4章 G-5 基準3 | 回る |
| A-028 | coverage-check.mjs:490,495,533 | CI 必ず | カバレッジの集計ファイルが無い・読めない(テストの実行設定の不備は未実施として失敗に数える) | 既定で効く | 無し | 第4章 G-5 基準3(IMPL-0495) | 回る |
| A-029 | coverage-check.mjs:556 | CI 必ず(範囲 whole のとき) | コード全体のカバレッジが基準値(ci.coverageThreshold。組織が定める値)を下回る | 構成の鍵で選んだとき(coverageScope=whole。範囲が無い旧い構成は whole) | coverageScope を changed にする(閾値の変更は A-004・A-006 を通る) | 第4章 G-5 基準3 | 回る |
| A-030 | coverage-check.mjs:565-576,661 | CI 必ず(範囲 changed。新しい構成の既定) | アダプタが行単位の被覆を持たない、行単位の記録・比較の起点が無い、または変更で加えた・変えた行のカバレッジが基準値を下回る(未被覆の行を出す) | 構成の鍵で選んだとき(coverageScope=changed) | coverageScope を whole にする(企画書の記録と揃える。契約検査 A-063 が見る) | 第4章 G-5 基準3 | 回る |
| A-031 | coverage-check.mjs:608-615 | CI 必ず | 変更した製品のファイルが被覆の記録に無く、測れていない(測定対象の設定を直すまで失敗。分母から外して通さない) | 既定で効く | 無し | 第4章 G-5 基準3(IMPL-0259) | 回る |
| A-032 | coverage-check.mjs:781,788 | CI 必ず(none の手書きの要素 stacks を宣言したとき) | 要素ごとの coverageSummary が無い・読めない・基準値を下回る(スタック間で合算しない) | 構成の鍵で選んだとき(複数スタック・アダプタ外の言語) | 無し | 第4章 G-5「製品のすべてのスタック」 | 回る |
| A-033 | coverage-check.mjs:819-827(adapter.mjs:63-71 も同じ) | CI 必ず | アダプタの projectDir が不正、または製品のコードの目印が所在に無く下の階層にある | 既定で効く | projectDir を直す | 第4章 G-5「検査対象が存在しない場合」(#363) | 回る |
| A-034 | adapter.mjs:108-131 | CI 必ず(test・secretScan。lint・audit・licenses・coverage・install は空なら通る) | アダプタの test または secretScan のコマンドが空。mutation・regulatory は必須の段(R1 の変更・案件の条件・規制業)で空 | 既定で効く(test・secretScan)/ 体制・プロファイル・安全重要度による(mutation・regulatory) | 必須でない段は注意で通す。道具の無い言語は外部の記録を照らすコマンドを置く。段が空のままの通過に第7章 7.3 の例外承認は使えない | 第4章 G-5 基準1・7、附属書F F.6・附属書H H.1 | 回る |
| A-035 | adapter.mjs:138 | CI 必ず(secretScan) | リポジトリの直下に .secretlintrc.json が無いのに secretlint のコマンド。基準7 は対象なしを認めない | 既定で効く | generate-profile.mjs --scaffold で作る | 第4章 G-5 基準7 | 回る |
| A-036 | adapter.mjs:192-204 | CI 必ず(各段) | アダプタのコマンド(test・lint・audit・licenses・secretScan・install)の終了コードが 0 でない | 既定で効く | 任意の段(lint・audit・licenses)はコマンドを空にすると実施せず通す(事実は証跡へ残る)。audit の重大度は構成 ci.failOnSeverity(既定 critical・high) | 第4章 G-5 基準1・2・5・7 | 回る |
| A-037 | adapter.mjs:192-201 → mutation-stage.mjs:237-264 | CI(mutation ジョブ。必須の変更だけ走る) | 段 mutation で、出力 `mutation-result: score=… survivors=…` の行が無い・壊れている、案件の条件で ci.mutationThreshold が未設定、スコアが閾値未満(閾値割れは台帳の「例外」行で受けられる。それ以外は失敗) | 体制・プロファイル・安全重要度による(案件の条件 = 附属書F F.2 の Q1「はい」か CL3、または R1 の変更。R2・R3 は止めない) | 週次の型(PIT_IN_MUTATION_MODE=weekly)は合否にしない。閾値割れは第7章 7.3 の台帳行 | 附属書F F.6、附属書H H.1、第7章 7.3(ADR-0224・0244) | 回る(R1 だけ。例外承認の行は承認者本人の宣言行つきレビューが要るため、1名では閾値割れを受けにくい) |
| A-038 | mutation-stage.mjs:166(r1Of。判定の入力が読めないとき) | CI(mutation ジョブ) | R1 かを判定できない(経路不明・変更ファイル取得不可・本文なし)と必須の側に倒れ、A-037 の対象になる | 体制・プロファイルによる | 無し | 附属書H H.1 | 回る |
| A-039 | stack-coverage.mjs:110-137,158-185,271-283 | CI 必ず(契約検査 gate-contract から。g5 が omitted でないとき) | 製品のコードにあるスタックが、構成のアダプタ(宣言)にも .github/stack-exclusions.json の除外にも無い。none.json の stacks の書き誤り・存在しない作業の場所・除外の理由や人の記名の欠け・AI の名義も落ちる。git から一覧を読めないときも失敗 | 既定で効く | 製品でないなら除外へ登録(統制の設定。AI維持管理者の承認を要し、製品のコードと同じ PR では変えられない) | 第4章 G-5「製品のすべてのスタック」(ADR-0121) | 回る(除外の登録は人の記名つきで、承認を要する) |
| A-040 | ip-clearance-python.mjs:231-263 | CI(ip-clearance。python のアダプタ) | 標準入力が空、JSON を読めない、または許可リスト(ci.allowedLicenses と期限の内の暫定の許可)に無いライセンスの依存がある | 構成の鍵で選んだとき(python のアダプタ) | 許可リストへ追加(統制の設定として A-006・A-007 を通る)。期限つきの provisionalLicenses | 第4章 G-5 基準5 | 回る |
| A-041 | python-install.mjs:25-35,planInstall | CI(setup-stack。python アダプタ・pip) | pyproject.toml を読めない、開発用の依存(extras dev か [dependency-groups] dev)が無い、pip install が失敗、requirements*.txt だけの形 | 構成の鍵で選んだとき(python アダプタ) | python-poetry・python-uv のアダプタを選ぶ | 第4章 G-5(#363) | 回る |
| A-042 | verify-gate-contract.mjs:211,221-225,266-271 | CI 必ず(contract ジョブ。PR は基底、push は直前のコミットと比べる) | 基底を解決できない・基底の構成が JSON として不正、変化点の記録(changeLog)に要約値が無い(旧い構成)、要約値の連鎖が切れている、基底の記録が先頭として保たれていない。構成を /process-change を経ずに書き換えた場合に落ちる | 既定で効く | 無し(/process-change を使う) | 第3章 3.13.4 | 回る |
| A-043 | verify-gate-contract.mjs:282-298 | CI 必ず | 知らない版の構成、フックの登録の欠け(.claude/settings.json)、CODEOWNERS に雛形の @OWNER が残る | 既定で効く | --merge-hooks で併合 | 第5章 5.8.5 禁止事項3 | 回る |
| A-044 | verify-gate-contract.mjs:331-348 | CI 必ず | ゲートの状態が不正、知識ベースに無いゲートのキー、G-4・G-5 が required/simplified でない | 既定で効く | 無し | 附属書A、第2章 2.5 | 回る |
| A-045 | verify-gate-contract.mjs:355-374,450-472 | CI 必ず | unmet に reason が無い、unmet と gates.state が不整合、確認者の調達先が AI の名義。ゲートの状態が規則による導出より弱く、unmet[]・deviations[] の宣言が無い(基底と比べ、この変更が弱めたものに限る) | 既定で効く | unmet[] か deviations[](理由・解消の時点・代償措置)で宣言 | 第1章 1.10.2、テーラリングの禁止事項6(IMPL-0772) | 回る(外すには宣言と理由が要る) |
| A-046 | verify-gate-contract.mjs:387-404,480-483 | CI 必ず | deviations に reason・resolveWhen・代償措置が無い、実施していないゲートへの逸脱、CL3 で独立レビュー2名未満(shipBlocked の記録が無い場合)、CL1 以上・規制業を1〜2名で構成して shipBlocked の記録が無い | 体制・プロファイル・安全重要度による(CL1 以上・規制業) | shipBlocked の記録で実態を反映して通す(出荷は証跡の集約が止める) | 第3章 3.5、第8章 軸E、第1章 1.10.2 | 回らない(CL1 以上・規制業・CL3 は2名以上の独立レビューが前提) |
| A-047 | verify-gate-contract.mjs:483-495 | CI 必ず | aiReview.canApprove または aiReview.requiredCheck を true にした | 既定で効く | 無し(規定で禁止) | 第5章 5.5.4 | 回る |
| A-048 | verify-gate-contract.mjs:512-604 | CI 必ず(委任を宣言する席があるとき) | 委任の宣言に責任者・AI の担い手の識別・fallback・委任の規則(delegation.rules)が欠ける、CL1 以上・規制業で delegation.allowed が true、席の上限(modeCeiling)を超える、規則の決定者・承認者が未記入か AI の名義 | 構成の鍵で選んだとき(委任) | 委任を宣言しない(協働のまま) | 第5章 5.5.4・5.5.6、第3章 3.4.2 | 回る(委任を使わなければ不要) |
| A-049 | verify-gate-contract.mjs:622-650 | CI 必ず | 標準変更カタログ・protectedPaths・サンプリングの設定の不備、governance.structureDecider・catalogRegistrar が席のロール ID でない、人の名簿の記名の不備(AI の名義・アカウントの確認の欠け)、AI の担い手の名義の不備 | 既定で効く | 無し | 第5章 5.5.1、第3章 3.5.3 | 回る |
| A-050 | verify-gate-contract.mjs:680-684 | CI 必ず | 3名以上の体制で、兼務禁止の組の席の責任者が同じ人。1〜2名で成立しない兼務の組に deviations[](列挙に無い離脱)の記録が無い | 体制・プロファイルによる | 1〜2名は deviations[] に記録 | 第3章 3.5 | 回る(記録すれば通るが、適合の主張を述べられない範囲が残る) |
| A-051 | verify-gate-contract.mjs:707-709 | CI 必ず | 体制の人数とチーム規模の回答のずれ、回答と名簿・席の矛盾(回答は確認者なしだが席には別の人) | 既定で効く | /process-change で再導出 | 第3章 3.13.1・3.13.5 | 回る |
| A-052 | verify-gate-contract.mjs:686-698(confirmerOnRoster) | CI 必ず | 1〜2名の体制で、独立レビュアの席の責任者が開発者と同一人物、または未記入なのに G-6 が未達(unmet)になっていない | 体制・プロファイルによる | G-6 を unmet にして記録(確認者の調達先を書く) | 第4章 G-6(ADR-0065) | 回る(未達として記録すれば通る。ただし G-6 の独立確認は無いまま) |
| A-053 | verify-gate-contract.mjs:717-762 | CI 必ず | changeLog が無い、日付が実在しない、種別が不正、緩める向きに決定者の記名・理由が無い、決定者が AI の名義、版の切り替え・構成の移行・テンプレート取り込み・適用の終了・AI 不使用期間の記録の必須欄が欠ける、standard.edition の形式が違う | 既定で効く | 無し(/process-change が書く) | 第3章 3.13.3、第1章 1.10.3・1.10.4、第5章 5.5.7 | 回る(決定者の記名は人の名前でよい。別の人は要らない) |
| A-054 | verify-gate-contract.mjs:791,798-820 | CI 必ず(構成が設定済み) | アダプタを読み込めない、プロジェクトの所在が無い、アダプタの test が空、secretScan が空(undetermined・none でも空は不可) | 既定で効く | 無し(licenses が空は注意) | 第4章 G-5 基準1・7 | 回る |
| A-055 | verify-gate-contract.mjs:844-850 | CI 必ず(g5 が omitted でないとき) | coverageScope・coverageFormat の値が不正、言語のアダプタに coverageSummary が無い、範囲 changed なのにアダプタが行単位の被覆(coverageDetail)を持たない | 既定で効く | coverageScope を whole にする | 第4章 G-5 基準3(IMPL-0259・0495) | 回る |
| A-056 | verify-gate-contract.mjs:856,858 | CI 必ず | ci.coverageThreshold が 0〜100 の数値でない。ミューテーション閾値の型・在否の不備(案件の条件では必須、他は任意で定めるなら数値) | 既定で効く | 無し | 第1章 1.7.7、附属書F F.6 | 回る |
| A-057 | verify-gate-contract.mjs:865-874 | CI 必ず(docs/project-brief.md があるとき) | 企画書に記録したカバレッジの基準値・測る範囲が、構成の ci.coverageThreshold・ci.coverageScope と一致しない、または記載から値を読み取れない | 既定で効く(企画書がある段階) | 企画書か構成を揃える | 第4章 G-5 基準3(#296) | 回る |
| A-058 | verify-gate-contract.mjs:886-893(g5-aggregate.mjs:115-160) | CI 必ず | gate-g5.yml が無い、集約ジョブ gate-g5 が無い、needs のジョブの結果を合否に使っていない、基準を実装するジョブ(test・static-analysis・spec-lint・ip-clearance・context-format・secret-scan と規則のジョブ contract・pr-rules・mutation・regulatory)を集約の needs から外した、集約が結果の success を確かめていない(skipped を通す式) | 既定で効く | 無し(基準を外せるのは第8章の調整だけ) | 第4章 G-5「判定基準を実装する検査と集約」(ADR-0074) | 回る |
| A-059 | verify-gate-contract.mjs:898(push-trigger.mjs:107-160) | CI 必ず | gate-g5.yml が push を契機に持つ、workflow_call・pull_request を持たない、gate-g5-push.yml が無い・push 以外の契機・絞りが branches ['**'] でない・ジョブが1つでない・ID と名が gate-g5 でない・条件が既定ブランチ限定でない・secrets 等のほかの鍵を持つ、他のワークフローに ID か名が gate-g5 のジョブがある | 既定で効く | 無し(ワークフローの形を保つ) | 第3章 3.13.5(ADR-0123) | 回る |
| A-060 | verify-gate-contract.mjs:913-944 | CI 必ず(G-6 が required のとき) | config.ruleset が未指定・.github/rulesets に無い、必須の承認数が構成の要求(reviewerCount)を下回る、require_last_push_approval・dismiss_stale_reviews_on_push が true でない、必須ステータスチェックに gate-g5 か gate-g5-base が無い | 体制・プロファイルによる(G-6 required) | G-6 が unmet なら承認の強制を行わない(注意) | 第4章 G-6・G-5 判定のコードの読み元 | 回らない(G-6 required かつ独立承認者の別人が前提。1〜2名は G-6 未達に倒れる構成が多い) |
| A-061 | verify-gate-contract.mjs:967,985-1002 | CI 必ず | .claude の二重エンコード(化け文字)を .md に検出、guard.enabled=false で期限(guard.reviewBy)が無い・不正・過ぎている | 既定で効く(化け文字)/ 構成の鍵で選んだとき(guard.enabled=false) | 期限と理由(guard.reason)を見直す | 第3章 強制層 | 回る |
| A-062 | verify-gate-contract.mjs:121-122(--delegation) | 手元で人が呼ぶ(AI の委任判定の入口) | 比較の起点を解決できない。該当の判定は exit 0=該当、1=非該当 | 構成の鍵で選んだとき(委任) | 無し | 第5章 5.5.4 条件2 | 回る |
| A-063 | roster-ids.mjs:全体 | 手元で人が呼ぶ(提案のみ。CODEOWNERS の関数は A-017) | 止めない(名簿の識別子の提案だけ。名簿を書き換えない) | - | - | 第4章 判定の成立(ADR-0108) | 回る |
| A-064 | self-heal.mjs:247-366 | 手元で人・AI が呼ぶ(implement skill)。.claude/hooks/guard-write.mjs がロックを読んで遮断 | start で既にロックがある、反復が task.selfHealNoProgressLimit(既定 2)回の同一失敗、または selfHealMaxIterations(既定 3)回の連続失敗で保留(held)になり exit 3。保留中はテストへの Edit/Write を hook が拒否し、保留を解く(release)のは名簿の人の氏名つき | 構成の鍵で選んだとき(自己修正ループを使う実装。使えば効く) | ループを使わない。上限は構成の task.selfHealMaxIterations・selfHealNoProgressLimit | 第5章 5.8.5 禁止事項3、第3章 3.12.10 | 回る(release は名簿の人のみ。1名でも自分で解ける) |
| A-065 | material-attribution.mjs:801-805(defaultBranchRulesetProblems) | 部品(試験からのみ。本体からの呼び出しを確認できず) | 既定ブランチのルールセットに bypass actor が1件でもある、PR を課しながら承認の件数が 0(team-core は gate-g5-base 必須なら除く)。実行経路から呼ばれていなければ止めない | 不明 | - | 第4章(IMPL-0416) | 不明(呼び出し元が見当たらない) |
| A-066 | exception-expiry.mjs、material-attribution.mjs(上記以外) | 部品(check-pr・aggregate-evidence・mutation-stage が呼ぶ) | 単独では止めない。例外承認の台帳の行の期限・帰属の判定を返す(帰属はレビューの宣言行つき。承認者が作成を指示した者でないこと) | 構成の鍵で選んだとき(例外承認を使うとき) | 例外承認を使わない | 第7章 7.3、第4章(ADR-0106・0134) | 回らない(例外承認は本人以外の PR 先頭へのレビューを要する。1名では自己承認になり帰属が通らない) |
| A-067 | dependency-collect/parse/diff/provenance.mjs、license-allowlist.mjs、license-scan-record.mjs、mutation-pr-context.mjs、template-copy.mjs、e2e-fixture.mjs、python-install.mjs の部品関数 | 部品(dependency-* は CI の dependency-diff ジョブ。ほかは adapter・自己試験の部品) | 止めない(依存の一覧と来歴の出力は合否を判定しない。--verify も失敗しても exit 0。引数なしの使い方エラー exit 2 のみ。e2e-fixture・template-copy は試験の足場) | - | - | 第4章 G-5 基準8 | 回る |


## 表 B: 証跡の集約と記録群(担当 B。SE = ship-evidence、AP = assurance-period)

# 02 部分担当 B(出荷の証跡の集約と周辺)— 止める条件の一覧

調べた版: template c91c13a。呼ばれ方の略: SE = `.github/workflows/ship-evidence.yml`(タグ `v*` の push・手動・出荷の PR の再検査)、AP = `assurance-period.yml`(月次 cron・手動。period-needed が false なら集約は走らない)、G5 = `gate-g5.yml`。
集約(aggregate-evidence.mjs)は、`gaps` が1件でもあれば `process.exit(1)`(7448 行)。つまり下の B-001〜B-066 は、どれも「出荷の証跡の集約が失敗し、G-7 を通せない」条件である(1 行目の注記は B-001 に集約)。警告だけのもの(未達の表示・宣言と実態のずれ・既定ブランチ外のマージ・規模超過の件数など)は含めない。
行は実行ではなく、コードの読み取りで作った(推測を含む行は「不明」と書いた)。数値の閾値は、規模の基準値だけコードの値(変更 400 行・15 ファイル。`process.config.json:30`、上限は `config.mjs:2674-2680` の DEFAULT)。

| ID | スクリプト:行 | 呼ばれ方 | 止める条件(一文) | 既定で効くか | 外し方 | 引く標準の章・節 | 1〜2名の体制で回るか |
|---|---|---|---|---|---|---|---|
| B-001 | aggregate-evidence.mjs:7444-7448 | SE(タグ push・手動・出荷の PR の再検査)・AP | `gaps` が 1 件でもあると exit 1(以下の行の総和。warn の未達・ずれは止めない) | 既定で効く | 無し(例外承認の記録で個別の行を対応づける行は下記) | 第4章 G-7 | 下の行ごと |
| B-002 | aggregate-evidence.mjs:3190 | SE・AP | 件名に PR 番号を持つコミットがあるのに、PR を引くリポジトリ(--repo / GITHUB_REPOSITORY)を特定できない | 既定で効く(CI では通常特定できる) | `--repo` を渡す | 無し | 回る |
| B-003 | aggregate-evidence.mjs:734-766 | SE・AP | 記録用ブランチ `records` を読めない・前回出荷の先頭を手元で読めない(浅い clone)・履歴を走査できない(前回の出荷で先頭を記録済みの場合) | 既定で効く(records ブランチを使う構成) | fetch-depth: 0 で取得する。記録用ブランチを使わない構成では出ない場合あり | 第4章「判定記録を…」 | 回る |
| B-004 | aggregate-evidence.mjs:3942, 748ff | SE・AP | 記録用ブランチの写しと基底ブランチの複製が食い違う・マージより前に置かれた写し・写しの取り出しの衝突 | 既定で効く | 無し | 第4章 G-7 基準5 | 回る |
| B-005 | aggregate-evidence.mjs:3946 | SE・AP | 写しの不変の欄がホスティングの記録と不一致・写しにだけあるレビュー・ホスティングで照合できない写し(`copy.defects`) | 既定で効く | 無し | 第4章 G-6 条件5 | 回る |
| B-006 | aggregate-evidence.mjs:3967(recordsHistoryGaps 734〜) | SE・AP | 署名を要する構成(規制業・CL2 以上)で、記録用ブランチのコミットが未署名・署名をホスティングで確認できない | 体制・プロファイル・安全重要度による(規制業・CL2 以上) | 構成の回答(署名不要の区分) | 第4章 | 不明(署名の鍵と検証の設定が要る。1名でも設定できるが負担) |
| B-007 | aggregate-evidence.mjs:3974 | SE・AP | G-6 を適用する体制で、承認レビューの写し(`pr-<n>.json`)が記録用ブランチに無く、G-6 の判定記録(様式)も無い PR がある(記録用ブランチを読めるときだけ) | 体制による(G-6 を適用する体制) | G-6 を適用しない構成・独立レビュアが G-6 の様式の記録を残す | 第4章 G-6 条件5 | 不明(G-6 を適用するなら独立した人が要る) |
| B-008 | aggregate-evidence.mjs:3294-3311 | SE・AP | G-6 を適用する体制で、範囲内の PR が独立した人(作成を指示した者でない名簿の人)の確認を経ておらず、対応づく例外承認も無い | 体制による(G-6 適用時) | 技術負債台帳の区分「例外」の行を「対象 PR #n」で書く(状態・承認者・理由・期限)。G-6 を適用しない構成 | 第7章 7.3・第4章 G-6 | 回らない(独立した 2 人目が居ない。例外承認を PR ごとに書くことになる) |
| B-009 | aggregate-evidence.mjs:3311-3318 | SE・AP | リスク区分 R1 の PR が独立した人の確認を経ておらず、例外承認の記録も無い(G-6 を適用しない体制でも R1 は止める) | 既定で効く(R1 の変更) | 例外承認の行 | 第7章 7.3 | 回らない(R1 は 2 人目の確認を求める。例外で回避は可) |
| B-010 | aggregate-evidence.mjs:3607-3625 | SE・AP | PR を経ない直接コミットで、独立した人の確認(G-6 の判定記録)も例外承認も無い(G-6 適用時。R1 は適用外でも) | 体制による | 例外承認の行(「対象」にコミット識別子)・独立した人が G-6 の判定記録を書く | 第7章 7.3 | 回らない(同上) |
| B-011 | aggregate-evidence.mjs:3333 | SE・AP | 取り込む前に人が読む範囲の外の R2 の PR に、確定者(作成を指示した者以外の名簿の人。AI は不可)の記名が無い | 体制による(G-6 を事後へ移す委任の範囲) | PR 本文の「確定した者」か G-6 の判定記録の確定者へ記名 | 第3章 3.8 | 回らない(作成を指示した者以外の名簿の人が要る) |
| B-012 | aggregate-evidence.mjs:3456-3463 | SE・AP | 範囲内の PR の本文に「検証方法と結果」の記載(作成側の検証)が無い | 既定で効く | 無し | 第4章 G-6/G-7 | 回る |
| B-013 | aggregate-evidence.mjs:3467-3474 | SE・AP | G-6 を事後へ移した委任の変更で、開発者の席が協働なのに、開発者の席の責任者(人)の検証の承認が PR に無い | 体制による(委任を使う構成) | 協働へ戻す・委任を使わない | 第5章 5.5.6 | 不明(委任を使う 1〜2 名は少ない。責任者本人の承認 1 件で足りる) |
| B-014 | aggregate-evidence.mjs:3477-3481 | SE・AP | 範囲内の PR の「リスク区分」が未記入(選択肢を残したままも未記入) | 既定で効く | 無し | 第3章 3.8.1 | 回る |
| B-015 | aggregate-evidence.mjs:3489 | SE・AP | 規模の基準値(変更 400 行・15 ファイル。構成の task.maxChangedLines/maxChangedFiles はそれ以下にのみ下げられる)を超えてマージされた PR のリスク区分が R1・R2 でない(例外承認が対応づけば除く) | 既定で効く | 例外承認の行・構成の上限は上げられない | 第4章「基準値を超えた変更の扱い」 | 回る(R2 以上と書けば通る) |
| B-016 | aggregate-evidence.mjs:3516-3530 | SE・AP | PR を経ないコミットに、トレーラ `Verification:` が無い、または `Risk: R1/R2/R3` が無い(コミットは書き換えず判定記録の「対象」へ識別子を書く) | 既定で効く(PR を経ない変更がある場合) | 判定記録(docs/gates)の対象にコミット識別子を書く | 第3章 3.8.1 | 回る |
| B-017 | aggregate-evidence.mjs:3568-3575 | SE・AP | PR を経ないコミットの区分が、変更の対象から導いた下限より低い | 既定で効く | 判定記録で区分を確定する | 第3章 3.8.1 要求事項2 | 回る |
| B-018 | aggregate-evidence.mjs:3579 | SE・AP | 判断記録の要否の規則(decisionRules)の変更と製品のコードの変更が同じコミットに入っている | 既定で効く | コミットを分ける | 第2章 2.6 要求事項6 | 回る |
| B-019 | aggregate-evidence.mjs:3594 | SE・AP | 判断記録が要る変更(技術設計判断)なのに、判断記録も G-3 の判定も無い | 既定で効く | 判断記録を置き G-3 の判定を受ける | 第2章 2.6・第4章 G-3 | 回る(G-3 の判定者が自分でない場合は要確認。不明) |
| B-020 | aggregate-evidence.mjs:3630 | SE・AP | 安全関連部の検証の記録(docs 配下の安全記録)が、適用なのに無い・未記入・手法の表の行が空・HR の手法を「しない」とした理由が空・故障挿入の試験項目の欠け | 安全重要度による(CL2 以上、または Q1「はい」、構成 safetyVerificationRecord=required。判定できなければ適用として扱う) | 構成・CL の回答(CL0/1 かつ Q1 いいえで適用外) | 第8章・附属書F | 不明(記録は 1 名で書けるが、CL2 以上は確認者の段が要る) |
| B-021 | aggregate-evidence.mjs:3634 | SE・AP | 構成の席(seats)に責任者(accountable)が未記入の席がある | 既定で効く | 無し | D-0 節1 | 回る |
| B-022 | aggregate-evidence.mjs:3638-3650 | SE・AP | `Delegated:` トレーラを持つ変更が、委任の条件(範囲外・R3 でない)に反する | 体制による(委任を使うとき) | 該当範囲を協働へ引き下げる | 第4章 G-6 | 回る |
| B-023 | aggregate-evidence.mjs:3202 | SE・AP | 構成の整合の検査(configIntegrityProblems。要約値の連鎖・回答と名簿の食い違いなど)が不整合 | 既定で効く | /process-change で構成を直す | 第3章 | 回る |
| B-024 | aggregate-evidence.mjs:3206 | SE・AP | 受託・委託の構成で、価値責任者が様式 08(docs/ai-sla.md)と構成で食い違う | 体制による(受託・委託) | 様式か構成を揃える | #357/ADR-0127 | 回る |
| B-025 | aggregate-evidence.mjs:3210 | SE・AP | 安全重要度 CL1 以上で、G-6・G-7 が規則より緩いまま残る(未適用の厳格化) | 安全重要度による | 構成を規則に合わせる | 第8章 | 不明(規則どおり厳格にすると独立確認が増える) |
| B-026 | aggregate-evidence.mjs:3222, 3225 | SE・AP | 適用の開始のコミットの前提が欠ける(initFound の検査 pf)・`--exception-day` が日付として読めない | 既定で効く(--exception-day は CI が date を渡すので通常出ない) | 引数を直す | 第1章 1.10.1 | 回る |
| B-027 | aggregate-evidence.mjs:3229 | SE・AP | 例外承認の行が、有効のまま回収の期限を過ぎている(失効の行も) | 既定で効く(例外承認を使うとき) | 状態を返却済・取り下げに直す、期限を延ばす場合は新しい行で承認し直す | 第7章 7.3 | 回る(ただし期限切れが出荷を止め続ける) |
| B-028 | aggregate-evidence.mjs:3234 | SE・AP | 例外承認の返却の目安(期限)を延ばす書き換えが、承認し直しなしで行われた | 既定で効く | 新しい行で承認し直す | 第7章 7.3 | 回る |
| B-029 | aggregate-evidence.mjs:3261 | SE・AP | 期限・行が類似の失効(lapsedSimilar)と読める例外承認がある | 既定で効く | 行を直す | 第7章 7.3 | 回る |
| B-030 | aggregate-evidence.mjs:3263 | SE・AP | ゲートの判定を対象とする例外承認の行が、記入不足で成立していない | 既定で効く(ゲートを例外で通す記録がある場合) | 記入を補うか取り下げ | 第7章 7.3 | 回る |
| B-031 | aggregate-evidence.mjs:3777 | SE・AP | ゲート(G-4)の判定を例外承認で代える行に、対応する G-4 の判定が無い(unjudgedGateExceptions) | 既定で効く(上と同条件) | 判定を残す | 第7章 7.3 | 回る |
| B-032 | aggregate-evidence.mjs:3779 | SE・AP | コミット本文を読めず、トレーラ `Spec:` を数えられない(履歴が大きい・git の不調) | 既定で効く | 直して集約をやり直す | 第4章 G-7 基準5 | 回る |
| B-033 | aggregate-evidence.mjs:3782 | SE・AP | トレーラ `Spec: F-NNN` が指す仕様に、機能仕様承認(G-4)の通過の判定記録が無い(g4 が有効な構成のみ) | 構成の鍵で選んだとき(G-4 を有効にした構成) | G-4 を無効にする構成・G-4 の判定を残す | 第4章 G-7 基準5 | 回る(判定者が自分でない制約は別。不明) |
| B-034 | aggregate-evidence.mjs:3822 | SE・AP | 確定した版(G-4 通過)から仕様 spec の確定した節の本文が変わっているのに、変更後の版の判定記録が無い(spec-recheck の mismatch) | 構成の鍵で選んだとき(G-4 を有効にした構成) | 変更後の版を対象とする G-4 の判定記録を書く。整形だけでも要る | 第4章「確定した版を変える場合」 | 回る(整形の修正でも判定記録が要るため手間。判定者=本人の制約は不明) |
| B-035 | aggregate-evidence.mjs:3881 | SE・AP | 判断記録(ADR)の G-3 で判定した版から本文が変わった(状態の行を除く。decision-recheck の mismatch) | 既定で効く(G-3 の判定を受けた判断記録がある場合) | 置き換える判断記録を起こす(元は残す)。採用前なら変更後の版で G-3 を受け直す | 第6章 様式02・第4章 G-3 | 回る(誤字修正でも置き換えか再判定が要るため手間) |
| B-036 | aggregate-evidence.mjs:3882 | SE・AP | 「置き換える決定」を持つ判断記録に、対象の G-3 の通過が無い | 既定で効く | G-3 を受ける | 第4章 G-3 | 回る |
| B-037 | aggregate-evidence.mjs:3887(619) | SE・AP | G-2/G-3/G-4 の判定(承認レビューの写し)の対象の版(commit_id)が、マージ時の head と一致しない | 既定で効く(承認レビューで判定する構成) | マージした版で判定し直す(宣言行つきレビュー) | 第4章 G-2 | 回る |
| B-038 | aggregate-evidence.mjs:3742 | SE・AP | 範囲内の PR の gate-g5(`gate-g5.yml`)が success でない・結果を引けない・PR イベント以外で走った | 既定で効く | gate-g5 を通す | 第4章 G-5 | 回る |
| B-039 | aggregate-evidence.mjs:1073(3988) | SE・AP | 統制の設定(gate-g5-base など)を変えた PR に、AI維持管理者の席の責任者本人の承認レビューが無い(本文の記名は数えない。規定を取り込む前の PR・1 名の自己申告は除く) | 既定で効く | 無し | 第4章 G-5「統制の設定の変更の承認」 | 回る(1 名の自己申告は欠落に数えず件数を出す) |
| B-040 | aggregate-evidence.mjs:3990(1273) | SE・AP | 技術負債台帳の「理解の空白:」の行に、顕在化の兆候・判断(返却済、または未返却+理由+目安)が無い | 既定で効く(理解の空白を台帳に挙げたとき) | 行を直す | 第3章 3.4.3 要求事項10 | 回る |
| B-041 | aggregate-evidence.mjs:3993-3994 | SE・AP | 運用引き継ぎ文書 docs/handover.md が無い、または 3 項目(運用手順・切り戻し等)のいずれかが様式のまま・空欄・見出し無し | 既定で効く(G-7 の基準4) | 無し | 第4章 G-7 基準4 | 回る |
| B-042 | aggregate-evidence.mjs:3995(1258) | SE・AP | D-0(docs/D-0-governance.md)が無い、または構成の changeLog が空 | 既定で効く | /process-init・/process-change | 第4章 G-7 基準9 | 回る |
| B-043 | aggregate-evidence.mjs:3996 | SE・AP | 技術負債台帳 docs/debt-ledger.md が無い | 既定で効く | 無し | 第4章 G-7 | 回る |
| B-044 | aggregate-evidence.mjs:4000-4008 | SE・AP | 当該出荷の範囲で追加されたゲート判定記録(docs/gates・承認レビューの写し・records の様式)が 1 件も無い | 既定で効く | 無し | 第4章 G-7 | 回る |
| B-045 | aggregate-evidence.mjs:3643(即時通知。3619 付近) | SE・AP | 体制の変化点(changeLog)の、出荷判定者の席の責任者への即時通知の通知先・通知日が未記入 | 既定で効く(通知の対象の変化点があるとき) | /process-change で通知を追記 | 第3章 3.13.6 | 回る(責任者が同一人物の場合の通知先は不明) |
| B-046 | aggregate-evidence.mjs:3728 | SE・AP | 判定記録が参照した D-0 の版が、判定の時点の版と一致しない(体制の変化点の後) | 既定で効く | 改訂後の D-0 で判定し直す | 第3章 | 回る |
| B-047 | aggregate-evidence.mjs:4071-4090 | AP(期間の開示)・SE(期間指定時) | 期間の開示で、期間に対応するリリース決裁(G-8)の判定記録が無い・判定者を受け付けられない・結果が差し戻し/未記入 | 体制による(委任を使う構成のときだけ AP が走る) | 委任を使わない | 第4章 G-8 | 不明(G-8 の受容者=事業決裁者と出荷判定者が別人であることを求める可能性。2名で要確認) |
| B-048 | aggregate-evidence.mjs:4093 | SE・AP | G-8 の決断の記録の「出荷判定者の異議」欄が空・欄が無い(「異議なし」と書けば通る) | 既定で効く(G-8 の記録があるとき) | 無し | 第4章 G-8 | 回る |
| B-049 | aggregate-evidence.mjs:5688 | SE・AP | 開示が理由を要する事項に当たるのに、異議の欄に理由が無い(「異議なし」だけ) | 既定で効く | 理由を書く | 第4章 G-8 | 回る |
| B-050 | aggregate-evidence.mjs:4130-4135 | SE・AP | G-8 の記録の「照らした層1 の版」・「上申」が無い・未記入、異議を退けて受容したのに上申先が無い | 既定で効く | 「層1 なし」「該当なし」と書く | 第4章 G-8 要求事項3・4 | 回る |
| B-051 | aggregate-evidence.mjs:5936-5943 | SE・AP | 成立しない変更を品質保証の対象外として出荷するとき、その受容の記名が無い・受け付けられない | 既定で効く(成立しない変更があるとき) | 記名する | 第4章 G-8 要求事項6 | 回る |
| B-052 | aggregate-evidence.mjs:4100 | SE・AP | 知財潔白性の検査記録(license-scan)が無い(gate-g5 の ip-clearance の成果物が引けない) | 既定で効く | 無し(gate-g5 を通す) | 第4章 G-7 | 回る |
| B-053 | aggregate-evidence.mjs:4103(seeded-error-scan.mjs:95-148) | SE・AP | 欠陥注入の標識(`SEEDED-ERROR` 等)が範囲のコミット本文・差分に残る、台帳がリポジトリ内にある、範囲を読めない、浅い clone | 既定で効く | 台帳をリポジトリの外へ。誤検出は FALSE_POSITIVE_HINT の手順 | 第4章 G-7 項目6 | 回る |
| B-054 | aggregate-evidence.mjs:4155 | SE・AP | 停止の申し立ての解除の記録が成立していない(必須欄の不備) | 既定で効く(解除記録があるとき) | 記録を直す | 第7章 7.11 | 回る |
| B-055 | aggregate-evidence.mjs:5103 | SE・AP | 停止の申し立て(Issue)がある対象のリリースに、成立した解除の記録が無い | 既定で効く(申し立てがあるとき) | 解除の記録を書く(出荷判定者の署名・G-8 の受容では解けない) | 第4章 G-7「停止の申し立ての保留」 | 回る |
| B-056 | aggregate-evidence.mjs:4185(cl-judgment.mjs:556-575) | SE・AP | 安全重要度の判定の記録(D-0 節16)に不備がある。または CL1 以上・規制業・F.2 の Q1「はい」の案件で、確認者の段(1〜4)が求める段に届かない(確認者が AI・判定者本人・名簿に無い、確認日が判定日より前など) | 安全重要度による(記録の不備は CL0 でも止める。旧い構成の CL0 は未達の表示) | 構成の回答。記録の不備は直す | 第8章 軸E・附属書F F.2 | 回る(記録の不備)/不明(CL1 以上の確認者の段。2 名の内の相手は段1 に限る) |
| B-057 | aggregate-evidence.mjs:5022 | SE・AP | 組織継続の状態(単一障害点の受容)の期限が、判定の日を過ぎている | 体制による(単一障害点を受容した場合) | 受容を記名し直す・解消する | 附属書H H.6 | 回る(1〜2 名は単一障害点を挙げるのが前提のため、受容の更新が定期的に要る) |
| B-058 | aggregate-evidence.mjs:5030 | SE・AP | D-0 節7 の有事の決定者(4 事象×3 決定=12 欄)に空欄がある | 既定で効く | 役割名で埋める。「層1 の項目4 による」でも可 | 第6章 テンプレ0・G-7 基準9 | 回る(役割名で埋められる) |
| B-059 | aggregate-evidence.mjs:5039 | SE・AP | 非推奨の兼務(同一人物が複数の席)で記録(理由)が無い | 体制による(兼務があるとき) | 理由を D-0 へ書く | 第3章 3.5・第6章 テンプレ0 表5 | 回る |
| B-060 | aggregate-evidence.mjs:5046 | SE・AP | 企画書の「壊してはならない品質条件」に識別子(QC-NN)を持たない条件がある | 既定で効く(企画書に品質条件があるとき) | 識別子を振る | 第4章 G-7 | 回る |
| B-061 | aggregate-evidence.mjs:5052 | SE・AP | 企画書(docs/project-brief.md)の適用範囲の行が欠ける(briefScopeRowState === gap) | 既定で効く | 行を書く | 第4章 G-7 | 回る |
| B-062 | aggregate-evidence.mjs:5056-5058 | SE・AP | 欠陥の台帳 docs/defect-ledger が無い・読めない(「既知の欠陥なし」と書けば通る) | 既定で効く | 台帳を置く | 第4章 G-7 基準2 | 回る |
| B-063 | aggregate-evidence.mjs:5136(config.mjs:3635 unmetShipGaps) | SE・AP | 構成の未達(設定の未達)・G-2 の価値責任者を置かない委託・範囲の中の併記(cosign)の未達 | 体制・プロファイルによる | 構成を直す | 第3章・第4章 G-2 | 不明(未達の内容次第。G-2 は 2 名では価値責任者の別人が要る場合あり) |
| B-064 | aggregate-evidence.mjs:5425 | SE・AP | 効力を持つ記録(判定記録・変化点)の帰属を確かめられない(記名者本人が作成者・承認者の PR で入っていない) | 既定で効く | 記名者本人の PR で入れ直す | 第4章「判定記録を基底ブランチへ入れる操作」 | 回る(自分で入れた記録は自己申告ではなく帰属として通る。他人名義の代理入力は不可) |
| B-065 | aggregate-evidence.mjs:5733 | SE・AP | 層1 の項目4「AI の利用の拡大」が「委任の登録を認めない」水準なのに、構成に委任の席・規則がある | 体制による(層1 がある組織) | /process-change(種別 mode)で協働へ戻す | 附属書H・第3章 | 回る |
| B-066 | aggregate-evidence.mjs:5015 付近(org-assurance の policy / 退出の予行 / モデル導入) | SE・AP(保証の開示) | 層1・退出の予行・モデル導入記録の不備は、問題として開示に出す。gaps に数えるのは B-057〜B-059・B-065 のみ(policy.valid false は開示の ok を false にするだけ) | 体制による | — | 第3章 3.12.3 | 不明 |
| B-067 | evidence-manifest.mjs:96-176(`changes`・`previous`) | SE(出荷の PR の再検査 526 行。`write` はタグ時) | 出荷の PR が docs/evidence/ の一式を欠く・digest(sha256・バイト数)が一覧と不一致・一覧にないファイル・追加以外の変更・出荷の PR 以外からの変更・recordedAt/evidence.json 無し。ワークフロー自体の改変(upload-artifact・retention-days 明示・write の手順欠落など)も検査 | 既定で効く(出荷の PR を使う構成) | 無し | 第4章 G-7(証跡の保管) | 回る |
| B-068 | seeded-error-scan.mjs:180 | SE(集約の直前の手順) | 上の B-053 の problems が 1 件でもあれば exit 1(集約の前に落ちる) | 既定で効く | B-053 に同じ | 第4章 G-7 項目6 | 回る |
| B-069 | check-decisions.mjs:229-340 | G5(`gate-g5.yml:185`。PR ごと) | 判断記録(context/decisions)で、番号の読めない・重複、状態の行が読めない、「置き換える決定」欄が無い、状態と置き場(効いている=decisions/、置き換え・廃止=_archive/)の不一致、後継の欠落・双方向の参照の不一致、事業影響の欄の形式の欠落 | 既定で効く(CI で必ず走る) | 無し | 第6章 様式02「置き換えと廃止」・第4章 G-3 | 回る(1 名でも通るが、旧記録の移動・参照の双方向の修正が手間) |
| B-070 | content-sampling.mjs:328-382 | 手元で人が呼ぶ(`--quarter` で作る・`--verify` で検査。README と gate skill から) | 四半期が締まる前・記録が既にある(コミット履歴含む)・母集団を数えられない・種が導いた種でない・抽出が再現と不一致・確かめた者か所見が空の行・訂正の記録に理由か記名が無い・2 回以上のコミット | 構成の鍵で選んだとき(内容の抜き取りを行う構成。CI は自己試験のみ。出荷の集約は呼ばない) | 抜き取りを行わない構成 | 第5章 5.7.4 要求事項2 | 不明(手元の手順で、止めるのは自分の記録の検証のみ) |
| B-071 | org-assurance.mjs:1848 | 手元で人が呼ぶ(CLI。層1 の検査) | 層1(組織の品質保証の方針)が無効(policy.valid false)、または D-0 節7 の有事の決定者に空欄がある | 構成の鍵で選んだとき(層1 を置く組織) | 層1 を置かない | 附属書H | 不明 |
| B-072 | period-needed.mjs:31-32 | AP(月次) | `--period-from/--period-to` が実在の日付でない・起点>終点で exit 2(cron が日付を渡すので通常は出ない) | 既定で効く(AP のとき) | 引数を直す | 第5章 5.5.4 | 回る |

## 部品・止めないもの(1 行ずつ)

- agent-run-record.mjs: `.claude/settings.json` の hook(SessionStart 等・PostToolUse の Read)と `.githooks/commit-msg` から呼ばれる。止める条件を持たない(識別子が無ければ「書きません」と出して終える。exit 2 は使い方の誤りだけ)。コミットにトレーラ Agent-Run・Agent-Assets を付ける部品。
- autonomy.mjs / post-hoc-confirmation.mjs / judgement-records.mjs / base-judge.mjs / detection-values.mjs / handover-items.mjs / spec-recheck.mjs / decision-recheck.mjs / model-adoption.mjs / size-observation.mjs / unrun-streak.mjs / records.mjs(`--signature-required` は署名の要否を出力するだけ): 集約・next・check-delegation・check-pr などから呼ばれる計算の部品。自分では exit しない。止める条件は呼び出し側(上の行。handover-items=B-041、spec-recheck=B-034、decision-recheck=B-035・B-036、model-adoption と退出の予行=B-066)。
- size-observation.mjs・unrun-streak.mjs: 観測の表示だけ(`unrun-streak.mjs:4` は「継続が長くても problems・gaps は増えない。ADR-0151 で課さないと決めた」と明記)。
- detection-values.mjs: 値(最小標本数・観測の窓・同時保有の上限・抜き取りの件数・手戻り率)を課さない設計(「定義が無いときは止めずに進め、働いていない検知の名を出す」`:4-6`)。
- check-safety-record.mjs: 単体で exit しない。集約の B-020 の部品。
- aggregate-evidence の `warn`(未達・宣言と実態のずれ・既定ブランチ外のマージ)は止めない。


## 表 C: 入口・委任・レビュー群(担当 C)

| ID | スクリプト:行 | 呼ばれ方 | 止める条件(一文) | 既定で効くか | 外し方 | 引く標準の章・節 | 1〜2名の体制で回るか |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-001 | check-g1.mjs:28 | CI(gate-entry の g1-check。PR で docs/project-brief.md・process.config.json・CLAUDE.md・D-0 を変えたとき・週次・手動) | 構成が設定済みで docs/project-brief.md が無い | 既定で効く(構成が設定済みのとき) | 構成未設定なら exit 0(notice)。他に無し | 第6章 テンプレ6 | 回る |
| C-002 | check-g1.mjs:79-80 | 同上 | 企画書に書いた project_id が構成の projectId と違う | 既定で効く(frontmatter に project_id を書いたときだけ) | project_id を書かない | 第5章 5.7 案件の登録(IMPL-0883) | 回る |
| C-003 | check-g1.mjs:83-87 | 同上 | context/projects/<案件ID>.md が無い(G-1 通過済みなら warn に落ちる) | 既定で効く | G-1 通過の記録を置く(遡って失敗にしない) | 第5章 5.7 案件の登録 | 回る |
| C-004 | check-g1.mjs:49-106 | 同上 | 企画書の表の 8 行(想定する利用者・壊してはならない品質条件・保証範囲と範囲外・この案件に掛かる外枠・AI の利用で期待する成果・AI を使わない場合の基準値・測る範囲の行・基準値の行)のどれかが無い、または空欄・`<…>` のまま(測る範囲と基準値の行は G-1 通過済みなら欠落で止めない) | 既定で効く | 「組織として保証しない」「層1 なし」「基準値なし」の記入は受け付ける。外す鍵は無し | 第4章 G-1・第6章 テンプレ6・第4章 G-5(基準3の測る範囲) | 回る |
| C-005 | check-g1.mjs:110-113(brief-thresholds.mjs:16-32) | 同上 | 企画書に「エスカレーション閾値」の行が無い、または未記入(G-1 通過済みは warn) | 既定で効く | 値の中身は見ない。何か書けば通る | 第7章 7.6・第1章 1.7.7・第4章 G-1 基準4 | 回る |
| C-006 | check-g1.mjs:117-120(brief-thresholds.mjs:60-80) | 同上 | 企画書に「停止条件の値」の行が無い、または未記入(G-1 通過済みは warn。構成の上限と食い違う値は warn のみ) | 既定で効く | 値の中身は見ない | 第3章 3.12.10 要求事項4 | 回る |
| C-007 | check-g1.mjs:125-130(customer-voice.mjs:74-91) | 同上 | 観点3 の裏づけの表がある場合に、行の出所の区分が空欄、または「実在の顧客・利用者の観測/二次資料/AI の生成物」以外、または観測なのに到達先が空・「なし」、または表に行が 0 件(表自体が無い旧様式は warn。G-1 通過済みは warn) | 既定で効く(表を持つ企画書のとき) | 表を作らない(旧様式)と warn になるだけ | 第6章 テンプレ6 観点3 | 回る |
| C-008 | check-g1.mjs:135-141(verification-trace.mjs:80) | 同上 | 「壊してはならない品質条件」の条件に QC-NN の識別子が無い、または識別子が重複 | 既定で効く | 無し | 第6章 テンプレ6・第4章 G-7 | 回る |
| C-009 | check-g1.mjs:144-148 | 同上 | 企画書の表のどこかのセルが TBD・未定・???(件数を出す) | 既定で効く | 無し(G-1 通過後も止まる) | 第6章 テンプレ6 | 回る |
| C-010 | check-g1.mjs:156-203 | 同上 | G-1 の通過記録がまだ無い間に、日付が逆順: D-0 の承認日(旧様式の approved_at)>安全重要度の判定日(D-0 節16)>企画書の最後のコミット日 | 既定で効く(最初の G-1 の前だけ) | G-1 通過後は比べない。読めない日付は notice | 第2章 2.8・第5章 5.7 立ち上げ手順(IMPL-0884) | 回る(ただし D-0 承認が企画書より後になると止まる) |
| C-011 | check-g1.mjs:209-217(cl-judgment.mjs sraApprovalCheck) | 同上 | docs/safety-risk-assessment.md を置いた案件で、承認者が作成者と別の名簿の人で AI の名義でない、を満たさない(G-1 通過済みは warn) | 体制・プロファイル・安全重要度による(表を置いた案件) | 表を置かない(要否は第6章の4条件で人が判定) | 第6章 テンプレ9・第2章 2.8 手順3b | 回らない可能性(承認者が作成者と別の人を要する。1名では満たせない。コードの照合の細部は cl-judgment.mjs で別担当の可能性、未読) |
| C-012 | check-g1.mjs:220-225 | 同上 | 安全リスクアセスメント表に SR4 の危険源が残る(G-1 通過済みは warn) | 体制・プロファイル・安全重要度による(表を置いた案件) | SR4 を解消する以外に無し | 第4章 G-1 前提条件3・第2章 2.8 | 回る |
| C-013 | check-g1.mjs:229-234 | 同上 | G-1 通過済みかを判定記録(基底ブランチの docs/gates/ と records ブランチ)から決められず、上の「G-1 の前なら失敗」になる欠けが 1 つでもある | 既定で効く | 理由に出る原因(記録用ブランチを読めない等)を解く。欄を埋めれば解ける | 第4章(判定記録の正本) | 回る |
| C-014 | check-process-rules.mjs:27-30 | CI(gate-entry の d0-check。同じ契機)・/process-init・/process-change から手元 | CLAUDE.md が無い | 既定で効く | 無し | 第3章 3.11・ADR-0035 | 回る |
| C-015 | check-process-rules.mjs:49-55 | 同上 | CLAUDE.md に生成区間の目印(`<!-- generated:process-rules start/end -->`)が無い | 既定で効く | 無し | ADR-0035 | 回る |
| C-016 | check-process-rules.mjs:62-74 | 同上 | CLAUDE.md の区間の中身が、process.config.json から生成し直した文と一致しない(手で編集、構成を手で書き換え、テンプレートの更新で生成内容が変わった、のいずれも) | 既定で効く | /process-change で再生成。構成未設定時は初期状態に保つ | ADR-0035 | 回る(再生成の手順は出力に出る) |
| C-017 | check-process-rules.mjs:78-92(config.mjs chainStarted) | 同上 | 構成が設定済みで PROCESS-PROFILE.md が無い、または生成し直した内容と違う(要約値の連鎖を持つ構成のとき。持たない旧構成は warn) | 既定で効く(構成が設定済み) | 旧構成は最初の /process-change まで warn のみ | IMPL-0651 | 回る |
| C-018 | check-process-rules.mjs:96-103 | 同上 | scripts/gate/claude-md-resident.json が無い | 既定で効く | 無し | process-compass #306 | 回る |
| C-019 | check-process-rules.mjs:104-112(claude-md-resident.mjs:229-241) | 同上 | 常駐の規則の一覧の omit 項目に reason か approvedBy が無い、または approvedBy が AI の名義 | 既定で効く(omit を使ったときだけ) | omit を使わない | #314 突合 X-12 | 回る(AI維持管理者=人の記名が要る) |
| C-020 | check-process-rules.mjs:113-135(claude-md-resident.mjs:252-272、一覧 json は 690 行) | 同上 | CLAUDE.md に、一覧の節の見出し・本文、または規則の核の文言(同じ節の行に正規化して含まれること)が 1 つでも無い | 既定で効く(一覧は節と規則を数百件持つ。規則の追加は --write-resident、除くには omit に理由と人の記名) | omit(強制層の縮小として state:needs-platform を経る) | 第3章 3.11・process-compass #306・#314・ADR-0084 決定2 | 回る(ただし案件固有の CLAUDE.md を書き換えるたびに核の文言を保つ必要がある。言い換えると落ちる) |
| C-021 | check-context-refs.mjs:161-170 | CI(gate-g5 の context-format ジョブ。構成の設定に依らず常に走り、gate-g5 の集約が success を要する) | CLAUDE.md・AGENTS.md・context/ と .claude/ の Markdown にある、相対リンク・`@path` の取り込み・逆引用符の `.claude/…` `scripts/…` のパスの先が 1 件でもリポジトリに無い(リポジトリ外を指す `../` も同じ。.gitignore に当たるパス・雛形記号を含むパスは除く) | 既定で効く | 参照を直す・消す。HTML コメントとコードブロックの中は読まない。外す鍵は無し | 第4章 G-5 基準6 | 回る(ただし .claude/skills の文書を改めると参照切れで落ちやすい) |
| C-022 | spec-lint.mjs:44-47 | CI(gate-g5 の spec-lint ジョブ。引数なし。構成に依らず常に走る) | scripts/vendor/tailoring-kb.json に検出語(ambiguousTerms)が無い | 既定で効く | 無し | 第4章 G-2 | 回る |
| C-023 | spec-lint.mjs:104-157 | 同上 | specs/F-NNN/ 配下の .md の「受入基準」節で、知識ベースの検出語(曖昧語の表)が 1 語でも出る(行末の `<!-- spec-lint-ok: 理由 -->` で理由つきなら除外。コードブロックは対象外) | 既定で効く(specs/F-NNN/ が無ければ対象なしで exit 0) | 行ごとに理由つきの印。語の一覧は減らせない | 第4章 G-2・G-5 基準4 | 回る |
| C-024 | spec-lint.mjs:62-70,172-173 | 手元(/spec-write・/gate G-2/G-4 の材料。CI は --gate を付けない) | --gate に G-2/G-4 以外、または対象を渡さない、または対象から F-NNN を読めない | 選んだときだけ(手元の引数) | 引数を直す | 第4章 G-2・G-4 | 回る |
| C-025 | spec-lint.mjs:175-191 | 手元(--gate G-2/G-4) | specs/F-NNN/spec.md が無い、または未確定事項の印([NEEDS CLARIFICATION])が 1 件でも残る | 選んだときだけ(--gate を付けたとき。CI は付けない) | 印を閉じる(決める/確かめる/前提の表へ移す) | 第4章 G-2・G-4 前提条件1 | 回る |
| C-026 | spec-sections.mjs(全体) | 部品(spec-lint・check-pr・aggregate-evidence から import。受入基準の見出しの定義 AC_HEADING のみ) | 止める条件を持たない | — | — | 第4章 G-2 | 回る |
| C-027 | check-delegation.mjs:127,350(delegation.mjs:203-381 が条件を判定) | CI(delegation.yml の eligibility ジョブ。PR・gate-g5 完了後・手動)。--status を付ける CI では常に exit 0 | CI では止めない。ステータス delegation-eligibility は常に success で、該当しない変更は「協働として人の承認を待つ」文言になるだけ(必須チェックでない)。手元で --input や --status 無しで呼ぶと、委任の範囲に当たらないとき exit 1 | 選んだときだけ(手元の引数。CI の既定は止めない) | 無し(委任はそもそも構成の delegation.allowed と DELEGATED_MERGE_ENABLED で選ぶ。無効なら全変更が協働) | 第5章 5.5.4 | 回る(止めないため) |
| C-028 | check-delegation.mjs:137-147,153 | 手元・CI | 使い方の誤り(repo・PR 番号が無い、数値でない、コミット識別子の形でない)は exit 2。PR 取得に失敗すると --status 無しなら exit 2(--status ありは 0) | 選んだときだけ | 引数を直す | 第5章 5.5.4 | 回る |
| C-029 | delegation.mjs(全体) | 部品(check-delegation・g5-local・review-queue・config などが import) | 止める条件を持たない。判定の結果を返すだけ(委任の「該当しない」は協働に回る) | — | — | 第5章 5.4.6・5.5.4・5.5.6 | 回る |
| C-030 | ai-review-record.mjs:264-267 | CI(ai-review.yml の記録の手順。continue-on-error の AI の手順の前後) | 使い方の誤り(inputs/findings・--dir 以外)だけ exit 2。指摘の欄の欠けや道具の自己申告の欠けは警告・要約に出すだけで止めない | 選んだときだけ(ai-review.yml を採ったとき) | 無し(必須チェックにしない設計) | 第4章 G-6・附属書H H.4 | 回る |
| C-031 | claude-md-resident.mjs・claude-md-resident.json | 部品(check-process-rules・preflight が import)。条件は C-019・C-020 | 単独では止めない | — | — | #306・#314 | 回る |
| C-032 | config.mjs:3118-3126 | 部品。fail は `::error::` を出すだけ、warn は `::warning::`、notice は `::notice::` を出すだけで、終了コードは変えない | 止めるのは呼び出し側の process.exit(1) と、`problems` を集めて最後に exit 1 にする形。warn・notice は止めない | — | — | — | — |
| C-033 | config.mjs:15-26(loadConfig) | 部品(ほぼ全スクリプトが呼ぶ) | process.config.json が無い、または adapters/<stack>.json が無いと例外を投げ、呼び出し側が catch しなければ非 0 終了になる | 既定で効く | /process-init で構成を作る | 第5章 | 回る |
| C-034 | config.mjs:2835-2890(chainProblems) | CI(verify-gate-contract=契約検査。gate-g5 の contract ジョブ。別担当の呼び出し) | 構成の changeLog の要約値の連鎖が切れている(stateHash 欠落・prevHash 不一致・起点の印が無い)、基底ブランチと構成が違うのに changeLog の追記が無い、連鎖を外した | 既定で効く(連鎖を持つ構成) | /process-change 以外で構成を書き換えない。旧構成は連鎖の開始まで対象外 | IMPL-0651・第3章 | 回る |
| C-035 | config.mjs:1238-1302(performerAccountProblems) | CI(契約検査)・/process-init(generate-profile) | AI の担い手の名義の申告が不正: 専用なのに login か数値の id が無い、専用のアカウントが人の名簿の人と同じ id・login、共有の person が名簿に無い、同じ id が別の login に書かれている、知らない欄がある | 体制・プロファイル・安全重要度による(申告したときだけ。申告しなければ未申告で止まらない) | 欄を書かない(未申告) | 第3章 3.5.3 要求事項1〜3 | 回る |
| C-036 | config.mjs:1594-1604(enforcedApprovalFindings) | 手元(adoption-trial env-check)・次の判定の材料 | G-6 の承認の要求数(review.requiredApprovals と review.reviewerCount の大きいほう)より、ルールセットが実際に求める承認数が少ない | 選んだときだけ(env-check で実環境を読むとき。所見として記録される。呼び出し元の止め方は C-049 の所見の扱いを参照、止めるかは未確認) | ルールセットの承認数を合わせる | 第4章 G-6 | 回らない可能性(承認 2 を構成が要求する体制のとき。構成が 1 なら回る) |
| C-037 | config.mjs:3545-3553(hookRegistrationProblems) | CI(契約検査 verify-gate-contract.mjs:293)・事前点検(preflight)・/process-init | .claude/settings.json の disableAllHooks が true、hooks がオブジェクトでない、または必須フック(guard-write・guard-bash 等)の登録が無い | 既定で効く | --merge-hooks で併合。外す鍵は無し(必須の登録を欠くと 5.8.5 禁止事項3 の遮断が効かない) | 第5章 5.8.5 禁止事項3 | 回る |
| C-038 | customer-voice.mjs:40-69 | 部品(check-d0=別担当が d0VerificationProblems を呼ぶ。check-g1 は briefEvidenceProblems のみ) | 条件は C-007(企画書側)。D-0 側(節3「市場・顧客仮説の検証の実施」の行の欠け・決定/実行の未記入・実行が AI の担い手だけ)は check-d0 の担当 | — | — | 第6章 D-0 | 回る |
| C-039 | brief-estimates.mjs(全体) | 部品(next・flow-observation が import。g1EstimateBlank 等は本体内に呼び出し元が見当たらない) | 止める条件を持たない(閾値・見積りの欄の読み取りだけ) | — | — | 第4章 G-1・G-8 | 回る |
| C-040 | business-days.mjs | 部品(pre-review・review-queue が営業日の計算に使う) | 止める条件を持たない | — | — | — | 回る |
| C-041 | verification-trace.mjs(readBriefQuality:80 ほか) | 部品(check-g1・next・spec-lint・check-pr・aggregate-evidence が import) | 単独では止めない。使う側の条件が C-008・C-025 など。DEFECT_FILE・TEST_RESULTS_FILE の読みは出荷の集約側(別担当) | — | — | 第4章 G-7 | 回る |
| C-042 | preflight.mjs:153 | 手元(/process-init の初期化の前に自動実行。generate-profile が止める項目を 1 件でも見つけると構成を書かない) | git の履歴を読めない(git のリポジトリでない) | 既定で効く(初期化時のみ) | git のリポジトリで実行する | 第1章 1.10.1 | 回る |
| C-043 | preflight.mjs:159-171 | 同上 | CLAUDE.md が無い/既存の CLAUDE.md に生成区間の目印が無い/常駐の規則の一覧(json)が無い・CLAUDE.md に常駐の節・規則が 1 つでも欠ける | 既定で効く(初期化時のみ) | テンプレートの CLAUDE.md の節・規則をすべて含める | 第1章 1.10.1・#306 | 回る |
| C-044 | preflight.mjs:201-212 | 同上 | CODEOWNERS が複数の置き場にある、または雛形の `@OWNER` が残る | 既定で効く(初期化時のみ) | 1 か所にまとめる、所有者を書く | 第1章 1.10.1 | 回る |
| C-045 | preflight.mjs:226-241 | 同上 | .claude/settings.json が無い/フックの登録の欠け/.github/workflows/gate-g5.yml が無い/既定ブランチへの push の契機の形(gate-g5.yml・gate-g5-push.yml)がテンプレートと違う | 既定で効く(初期化時のみ) | --merge-hooks。ワークフローは複製する | 第1章 1.10.1・#362 | 回る |
| C-046 | preflight.mjs:309-315 | 同上 | 既存の統制の資産(既存のワークフロー等)を検出したのに docs/adoption-inventory.md が無い、検出した資産が一覧に無い、扱いが「取り込む/置き換える/残して並存する/対象外とする」以外、確定者の記名が無い | 既定で効く(既存のリポジトリへ持ち込むときだけ) | 無し。技術判断の席の責任者が記名する | 第1章 1.10.1 | 回らない可能性(確定者は技術判断の席の人。採用者が 1 人なら本人が記名すれば足りるかは未確認) |
| C-047 | next.mjs:2258,PICKUP_EXIT:681(pickupCheck:640 付近) | 手元(/pit・CLAUDE.md が `--pickup <ラベル> <対象>` の実行を求める。終了コードが 0 でなければ着手しない) | 受信箱から拾った作業単位に判定記録が無い: 価値責任者の判断の差し戻しが最新(exit 3)・G-3 の通過記録が無い(exit 3)・前のラベルの経路に要る判定記録が無い(exit 3)・類型の判断が無い、--from が無い、記録を読めない(exit 4) | 既定で効く(エージェントが拾う運用のとき。機械は終了コードを返すだけで、着手の停止は指示文) | ラベルを使わない運用なら呼ばない。外す鍵は無し | 第3章 3.5.5 要求事項5・9 | 回る(ただし G-3 を有効にしていると価値判断者・技術判断者の記録が要る) |
| C-048 | next.mjs:2285,2311 | 手元(/pit・セッション開始時の --brief) | --role に構成に無いロールを渡すと exit 2。状態を判定できずに例外になると exit 1(--brief のときは exit 0 で何も注入しない) | 既定で効く | 無し | 第3章 3.5.5 | 回る |
| C-049 | trial-checklist.mjs:142-149 | 手元(/artifact trial-checklist・next.mjs が存在時に読む)。CI の gate-g5 は test-trial-checklist.mjs だけを走らせ、本体は走らせない | docs/trial-checklist.md が無い(exit 1)。ある場合は、様式の項目が消えている、未確認の項目がある、理由の無い「該当なし」、サンドボックス免除の期限が無い・過ぎている、免除の項目に印があるのに表に行が無い | 選んだときだけ(T-1 の限定試行を行うとき) | 該当しない項目は「該当なし: <理由>」と書く | 第8章(免除の期限・署名の意味の置き換え・撤退の条件) | 回る |
| C-050 | adoption-trial.mjs:958-977 | 手元(/artifact adoption-trial の `run`。CI では走らない) | `run` で、構成が未設定、合否の基準(docs/adoption-trial/criteria.md)が未記入・AI の名義の記入者・コミットされていない・コミット後に変更・記入日時がコミットより後・記録名が既存 | 選んだときだけ(導入前の検証を行うとき) | 無し | 附属書I I.11 要件① | 回る(記入者は人) |
| C-051 | adoption-trial.mjs:149-180,272 | 手元(`seal`・`tally`) | 注入の記録がリポジトリの中にある、封じた要約値と一致しない、見つける者の記録(findings-human.json・findings-ai.json)が無い | 選んだときだけ | 無し | 附属書I I.11 要件③ | 回らない(注入する者と見つける者を別にして目隠しを保つため、複数人が要る。1 名の場合は blind:false の記録になり測定値に数えない) |
| C-052 | adoption-trial.mjs:842-903 | 手元(`verify`) | 記録に要約値の節が無い、または再計算した要約値が一致しない | 選んだときだけ | 再実行して記録を作り直す | 附属書I I.11 | 回る |
| C-053 | adoption-trial.mjs:1593-1608 | 手元(`env-check`) | 未知のオプション(exit 2)、構成が未設定、--by が無い、--by が AI の名義 | 選んだときだけ(実環境の統制を確認するとき) | 無し | 附属書I I.11 要件⑦・第3章 3.5.3 | 回る |
| C-054 | enforcement-inventory.mjs:199 | 手元(四半期の棚卸し)。CI の gate-g5 は test-enforcement-inventory.mjs だけ | --quarter の形が違うと exit 2。そのほかは出力するだけで止めない | 選んだときだけ | — | 附属書H | 回る |
| C-055 | flow-observation.mjs:139 | CI(flow-observation.yml の週次・手動) | GITHUB_REPOSITORY が無いと exit 2。通知を Issue へ書くだけで、PR・マージは止めない。gh の読み取りが例外になれば週次の実行が失敗する | 選んだときだけ(週次の実行は既定で入る。止めるのは実行の失敗だけ) | ワークフローを使わない | 第2章(滞留の観測) | 回る |
| C-056 | pre-review.mjs:454-492(respondedCheck:273-340) | CI(pre-review-responded.yml。PR のたび。既定では必須チェックでない。必須にするかは採用者がブランチ保護で決める) | 判定の記録(docs/gates/*.md)を基底ブランチへ入れる PR で、事前レビューの上程(Issue)と結べた記録について、R1 は指名レビュアの全員、必須応答の者を導出できる上程は担当の全員の宣言行(賛否の欄を書いた意見)が判定日までに揃っていない。結べない・読めない・導出できないものは「確かめていない」で exit 0。上程の一覧の読み取りに失敗すると記録を含まない PR でも非 0 | 選んだときだけ(ワークフローは既定で走るが、ブランチ保護の必須にしない限りマージを止めない) | 必須にしない(既定) | 第3章 3.10 | 回らない(R1 の上程は指名レビュアの全員の応答を要する。1〜2 名ならレビュア自身が起案者と重なる。ただし必須にしなければ止まらない) |
| C-057 | review-queue.mjs:352,364-380 | CI(review-queue-control.yml の週次・手動と risk ラベル付与) | GITHUB_REPOSITORY が無いと exit 2。通知コメント・ラベルを書くだけで、マージは止めない。gh の例外で実行が失敗する場合がある | 選んだときだけ(ワークフローを使うとき) | ワークフローを使わない | 第3章(レビュー待ち) | 回る |
| C-058 | review-order.mjs:223 | 手元(/gate がレビュー本文の雛形の項目の順を回すときに呼ぶ) | 引数が不正のときだけ exit 2。合否を持たない | 選んだときだけ | — | 第4章 G-6 | 回る |
| C-059 | g5-local.mjs:48-54,114-117 | 手元(/implement・/process-init が案内。CI の代わりにならない。結果は証跡にしない) | process.config.json を読めない(exit 2)。そのほか CI と同じ検査(verify-gate-contract・各 test-・spec-lint・アダプタの test/coverage/lint/audit/licenses/secretScan・check-pr)のどれかが失敗、または依存の取得の失敗で実施できない検査がある(exit 1)。構成が未設定ならアダプタ系は実施しない | 選んだときだけ(手元で人が呼ぶ。止めるのは CI の gate-g5) | --no-install。--base が無いと check-pr は実施しない | 第4章 G-5 | 回る |

| ID | 拒否の条件(フック・権限・guard.json) | 発動 | 外し方 | 引く標準の章・節 | 1〜2名で回るか |
| --- | --- | --- | --- | --- | --- |
| H-001 | scripts/gate/** への Write・Edit を拒否(guard-write.mjs:204-209。生成される guard.json の protectedPatterns に「scripts/gate/**」。理由「ゲート検証コード。書き換えられると合否判定ロジックの書き換えが可能です」)。permissions.deny にも Edit(./scripts/gate/**)(generate-profile.mjs:7251)。テンプレートの出荷時の guard.json は protectedPatterns が空で、/process-init が埋める | guard.enabled が false でない間(既定は有効) | 構成の guard.enabled の上書き(期限 guard.reviewBy と理由 guard.reason を要する。契約検査が期限を確かめる)。生成物の guard.json を直接書き換えることも拒否される | 第5章 5.8.5・第3章 3.11 | 回る(変更は AI維持管理者(人)が承認する) |
| H-002 | scripts/vendor/** への Write・Edit を拒否(同上、理由「テーラリング規則」) | 同上 | 同上 | 同上 | 同上 |
| H-003 | 自己修正のロック(.claude/.self-heal)を直接書く操作を拒否。案内は `node scripts/gate/self-heal.mjs start|stop`(guard-write.mjs:228) | guard.enabled に依らず常に有効 | 無し(強制層) | 第5章 5.8.5 禁止事項3 | 回る |
| H-004 | ロック中にテスト(guard.json の testPatterns)へ書く操作を拒否(guard-write.mjs:233) | 同上(ロック中だけ) | `self-heal.mjs stop --reason test-change` でループを終える | 第5章 5.8.5 禁止事項3 | 回る |
| H-005 | guard-bash.mjs には scripts/gate を直接引く拒否の条件は見当たらない(grep で scripts/gate の語は 16 行目のコメントのみ)。gh pr merge・承認系の操作の拒否は scripts/gate を引かない(本担当の範囲外) | — | — | — | — |


## 表 D: check-d0.mjs(議長が読んだ。CI は gate-entry の d0-check。D-0・構成・CLAUDE.md を変えた PR と週次)

| ID | スクリプト:行 | 呼ばれ方 | 止める条件(一文) | 既定で効くか | 外し方 | 引く標準の章・節 | 1〜2名の体制で回るか |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D-001 | check-d0.mjs:28-34 | CI(gate-entry d0-check)・/process-init | docs/D-0-governance.md が無い、または frontmatter が無い | 既定で効く(構成が設定済みのとき。未設定なら exit 0) | 無し | 第6章 テンプレ0 | 回る |
| D-002 | check-d0.mjs:59-62 | 同上 | frontmatter の project_id・version・approval_scope・next_review のどれかが空 | 既定で効く | 無し | 第6章 テンプレ0 | 回る |
| D-003 | check-d0.mjs:92-103 | 同上 | 節11 の「承認の記録の所在」が空(旧様式は承認者・承認日の欄が空のとき) | 既定で効く | 無し(氏名・日付は書かせない設計) | 第6章 テンプレ0 | 回る |
| D-004 | check-d0.mjs:113-130 | 同上 | 決定者の席の責任者が構成に未記入、または人の名簿の外・AI の名義 | 既定で効く(旧様式の D-0 は warn) | /process-change で記入 | 第6章 テンプレ0・第3章 3.5 | 回る |
| D-005 | check-d0.mjs:136-142 | 同上 | next_review を過ぎている(出力に「SG の判定を開始できない」とも出る)、または日付として読めない | 既定で効く | D-0 を見直して日付を改める | 第2章 2.8 | 回る |
| D-006 | check-d0.mjs:145-160 | 同上 | version が N.N の形でない、または D-0 の版と構成が追随している d0Version が違う | 既定で効く | /process-change で構成を再生成 | 第3章 3.13.5 | 回る |
| D-007 | check-d0.mjs:166-168 | 同上 | D-0 の生成区間(席・責任者・担い手・運用形態・委任・改訂履歴・版・力量の確認)が構成と一致しない(旧構成は最初の /process-change まで warn) | 既定で効く | 構成から再生成する。手で書き換えると止まる | 第3章 3.4.3 | 回る |
| D-008 | check-d0.mjs:195-205 | 同上 | 表1「市場・顧客仮説の検証の実施」の行と決定・同意の列の記載が欠ける(G-1 通過済みは warn) | 既定で効く | 無し | 第6章 D-0 表1・ADR-0091 | 回る |
| D-009 | check-d0.mjs:216-231 | 同上(--no-cl で省く) | 節16 の安全重要度の判定の欄が欠ける・判定者を決定者の席から導けない(G-1 通過前の旧構成は warn)。確認者の欠落は止めない | 既定で効く | 節16 を書く | 第6章 テンプレ0 表10・第8章 軸E | 回る |
| D-010 | check-d0.mjs:250-254 | 同上 | 本文の表に TBD・未定・??? が 1 件でも残る | 既定で効く | 無し | 第6章 テンプレ0 | 回る |
| D-011 | check-d0.mjs:131-134(warn のみ) | 同上 | 止めない: 構成が追随していない旧構成・project_id の食い違い・有事の決定者の空欄(出荷の集約が止める)・見直し期限 30 日前 | — | — | — | — |

## 表 H: フックの拒否のうち scripts/gate を引くもの(担当 C)

| ID | 拒否の条件(フック・権限・guard.json) | 発動 | 外し方 | 引く標準の章・節 | 1〜2名で回るか |
| --- | --- | --- | --- | --- | --- |
| H-001 | scripts/gate/** への Write・Edit を拒否(guard-write.mjs:204-209。生成される guard.json の protectedPatterns に「scripts/gate/**」。理由「ゲート検証コード。書き換えられると合否判定ロジックの書き換えが可能です」)。permissions.deny にも Edit(./scripts/gate/**)(generate-profile.mjs:7251)。テンプレートの出荷時の guard.json は protectedPatterns が空で、/process-init が埋める | guard.enabled が false でない間(既定は有効) | 構成の guard.enabled の上書き(期限 guard.reviewBy と理由 guard.reason を要する。契約検査が期限を確かめる)。生成物の guard.json を直接書き換えることも拒否される | 第5章 5.8.5・第3章 3.11 | 回る(変更は AI維持管理者(人)が承認する) |
| H-002 | scripts/vendor/** への Write・Edit を拒否(同上、理由「テーラリング規則」) | 同上 | 同上 | 同上 | 同上 |
| H-003 | 自己修正のロック(.claude/.self-heal)を直接書く操作を拒否。案内は `node scripts/gate/self-heal.mjs start|stop`(guard-write.mjs:228) | guard.enabled に依らず常に有効 | 無し(強制層) | 第5章 5.8.5 禁止事項3 | 回る |
| H-004 | ロック中にテスト(guard.json の testPatterns)へ書く操作を拒否(guard-write.mjs:233) | 同上(ロック中だけ) | `self-heal.mjs stop --reason test-change` でループを終える | 第5章 5.8.5 禁止事項3 | 回る |
| H-005 | guard-bash.mjs には scripts/gate を直接引く拒否の条件は見当たらない(grep で scripts/gate の語は 16 行目のコメントのみ)。gh pr merge・承認系の操作の拒否は scripts/gate を引かない(本担当の範囲外) | — | — | — | — |


## 部品・止めないものの一覧(担当 B)


- agent-run-record.mjs: `.claude/settings.json` の hook(SessionStart 等・PostToolUse の Read)と `.githooks/commit-msg` から呼ばれる。止める条件を持たない(識別子が無ければ「書きません」と出して終える。exit 2 は使い方の誤りだけ)。コミットにトレーラ Agent-Run・Agent-Assets を付ける部品。
- autonomy.mjs / post-hoc-confirmation.mjs / judgement-records.mjs / base-judge.mjs / detection-values.mjs / handover-items.mjs / spec-recheck.mjs / decision-recheck.mjs / model-adoption.mjs / size-observation.mjs / unrun-streak.mjs / records.mjs(`--signature-required` は署名の要否を出力するだけ): 集約・next・check-delegation・check-pr などから呼ばれる計算の部品。自分では exit しない。止める条件は呼び出し側(上の行。handover-items=B-041、spec-recheck=B-034、decision-recheck=B-035・B-036、model-adoption と退出の予行=B-066)。
- size-observation.mjs・unrun-streak.mjs: 観測の表示だけ(`unrun-streak.mjs:4` は「継続が長くても problems・gaps は増えない。ADR-0151 で課さないと決めた」と明記)。
- detection-values.mjs: 値(最小標本数・観測の窓・同時保有の上限・抜き取りの件数・手戻り率)を課さない設計(「定義が無いときは止めずに進め、働いていない検知の名を出す」`:4-6`)。
- check-safety-record.mjs: 単体で exit しない。集約の B-020 の部品。
- aggregate-evidence の `warn`(未達・宣言と実態のずれ・既定ブランチ外のマージ)は止めない。


## 気づいたこと

1. **1 名で満たせない条件**: G-6 の独立した人の確認(B-008〜B-011。R1 は G-6 を適用しない体制でも止める B-009)、取り込む前の承認(A-020・A-021・A-060)、緩める向きの決定の帰属(A-019)、G-3 の判定への到達(A-015)、安全リスクアセスメントの承認者が作成者と別の人(C-011)、欠陥注入の担当を分ける(C-051)。抜け道の書き方が 3 通りに分かれる(自己申告 A-007、未確定として開示 A-013、G-6 を未達と記録 A-052)
2. **例外承認が通す道の代償**: R3 以外の変更のたびに例外承認の台帳へ行を足す運用になりうる(B-009・B-010)。規模(400 行・15 ファイル)の超過は失敗でなく区分の下限が R2 になり、R2 は確定者の記名を要する(A-011・A-013)ので、規模が間接に別の人の記名を求める
3. **手直しで止まる再検査**: 確定した版の本文が変わると、整形・誤字でも新しい判定記録か置き換えの判断記録が要る(仕様 B-034・判断記録 B-035)。判断記録は書き換え不可。4 日間の開発では止まりやすい
4. **CLAUDE.md の常駐規則(C-020)**: 数百件の核の文言が一致しないと既定で落ちる。案件が CLAUDE.md を言い換えると止まる。出力は欠けた規則を示すので通し方は分かる
5. **同じことを 2 か所以上で止める**: コア機能・範囲の承認(A-020・A-021・A-060)、G-6 の独立確認(check-pr と集約。B-008〜B-010)、統制の設定の承認(gate-g5-base と集約。B-039)、D-0・changeLog の欠け(check-d0・集約。B-042)、CLAUDE.md の常駐規則(C-020・C-043)、フックの登録(C-037・C-045)、coverage の基準値(A-026・A-056)
6. **何をすれば通るか出力から分からない止め**: A-015(判定記録を置くか宣言行のレビューを出すか)、B-063・B-066、C-010(日付が逆順とだけ出る)、C-013(判定記録を読めない原因が複数)
7. **集約は 1 件の gap で全体が exit 1**: 出荷(タグ push)後に赤くなる。出荷を止めるものと開示だけのものが出力で区別しにくい(未達と欠落が混在)
8. **既定で必ず止まる CI は gate-entry(D・C-001〜C-020)と gate-g5(A・C-021〜C-023)**。止めない設計(delegation・ai-review・review-queue・flow-observation・pre-review-responded は必須チェックでない)が多く、「止める」と「通知する」は分かれている
9. **未確認(担当の残り)**: A-065 の呼び出し元、check-pr の 4b の網羅、aggregate-evidence の開示側と org-assurance の層1 の個別条件、cl-judgment の内部条件。行番号が概数の行がある(B-045・B-066)
