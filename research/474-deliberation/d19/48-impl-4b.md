# 実装 4b: 承認する役割の登録・安全リスクアセスメント表の承認・企画書の承認予定者(束 D19)

template コミット: `dc9209e`(本体)・`a595a9b`(試験の補足)。bundle: `E:/Github/process-compass/tmp/474/d19-tpl.bundle`(origin/main..HEAD。4a の 31ecc3f を含む)。本体(`src/`・`scripts/regress/`)は未コミット(議長が行う。template のポインタも含めない)。正本は所有者の回答「問 2 の続き」→ 裁定 `70` → 設計 `61`。

## 作ったもの(template)
- **登録**(裁定 1〜3): 構成 `governance.sraApprover`・`governance.qaPolicySigner`。値は席のロール ID か名簿の id の文字列 1 つ(`config.mjs` の `approvalRoleOf`)。**衝突は実装で確かめた**: 席の ID と名簿の id が同じ文字列なら、指し先を決めず `namingProblems`(契約検査)と `/process-change` の入口が止める。`{seat}/{person}` の形には戻していない。キーが無い = 未登録(既定の指し先なし)。席を指して責任者が未記入なら未登録と同じ。形式の版は上げていない
- **入口**(`generate-profile.mjs`): 指し先が実在する席か、変化点の後の名簿の人であることだけ。`null` は外す。任命権者を拒む規則は足していない。付ける・替える・外す(旧い構成から付けるのも含む)は `appoint` として差分に載り、決定者の記名と理由を要する(作成者が記名なしで自分を指せない)。`/process-init` の問いは増やしていない。`buildConfig` は 2 キーを引き継ぐ
- **体制図**: D-0 節1 の生成区間に「承認する役割の登録(この見本の作り。標準の席ではありません)」の表(役割・指す先・現任者)。**登録があるときだけ**書く(登録が無い構成の生成区間は 1 文字も変わらない)。「要る案件」の列は足していない
- **安全リスクアセスメント表**(`templates/09`・手引き 09): 承認の表は「作成者 / 承認の記録の所在 / 承認した版」。氏名・日付の欄なし。表の下の段落を 1 つ(様式に 1 文の開示)。`profiles/*/` にテンプレ 9 の写しは無かった(ファイルなし)
- **検査**(`cl-judgment.mjs` の `sraApprovalCheck`。`sraApprovalProblems` はその problems): 様式は見出し行で見分ける(所在の列 = 新、承認者・承認日 = 旧)。承認者は登録から読み、`nameProblems(requireRoster)`・作成者と同じ人の拒否(裁定 4。直し方に 1〜2 名の体制での出口)。登録なし = 今の未記入と同じ文(G-1 の前は失敗・後は注意)。所在が空・様式の説明のまま = 未記入(形の条件なし)。旧い様式 × 登録なし = 旧い欄を今の検査で読み直し方 1 行。旧い様式 × 登録あり = 登録から確かめ、旧い欄は読まず直し方 1 行。通ったときは検査の出力に 1 行(確かめた範囲・実際の承認は読まない・出荷判定者が確かめる)
- **`check-g1.mjs`**: 承認日を順序の検査から外し、「確認できない日付」として出す(裁定 7)。企画書の frontmatter の `approver` を必須にしない(旧い `approver` は読まない。失敗も警告もしない)。通過の表示は「G-1 の判定者: <席>の席の責任者(氏名)」(構成の `roles[].gatesOwned` の g1 から)
- 手引き: `process-change/kinds/accountable.md` に登録の節(裁定 12 の指針 1 か所を含む)、`reference/input.md` の `governance` 行、`artifacts/09`。README 節25 に登録・旧い様式の直し方・順序・企画書の `approver` を足し、**R2-1 の見出しの日付を直した**(「3. 開発を始める」「4. 体制が変わったら」から日付を外し、更新の節の 3 に `(2026-10-23 の更新)`、4 に `(2026-10-24 の更新)`)。見出しを引く所は無いことを確かめた(grep)
- 新しい試験 `scripts/gate/test-approval-roles.mjs`(37 場面。`gate-g5.yml` へ追加)。`test-cl-judgment.mjs` に新しい様式の 3 場面(旧い様式の場面は残した)。`test-brief-estimates.mjs`: 企画書の fixture から `approver` を外し、様式 09 の承認日が逆の場面を「順序で比べず、確認できない日付として出す」へ

## 承認の検査を弱めない確かめ(実行した。template・Windows node 26)
`test-approval-roles.mjs` 37 場面すべて通過。
- (a) 承認者に作成者と同じ人を登録(名簿の id・席を指して責任者が作成者)→ 拒否。直し方に外部の確認者の出口
- (b) 指し先が実在しない → 承認者を読めず拒否(未登録と同じ)。登録された人が AI の名義(名簿に `Claude`)→ 拒否。席の責任者が名簿に無い名義 → 拒否
- (c) 登録なし・表が要る案件(表がある)→ 「承認者を、体制から読めません」。check-g1 の実行で G-1 の前は失敗
- (d) 登録なし・表を置かない案件 → 承認者の問いも未達の表示も出ない(check-g1 の実行で確認)
- (e) 所在が空・様式の説明(`<…>`)のまま・様式そのまま・承認した版が空 → 未記入
- (f) 旧い様式・登録なし → 旧い欄を今の検査で読む(作成者と同じ氏名・AI の名義・承認日の書き方は今と同じに拒否)+ 直し方 1 行。別の名簿の人なら今と同じく通り注意が 1 行
- (g) 旧い様式・登録あり → 登録から確かめ、旧い欄の `Claude`・不正な日付で失敗しない。登録された人が作成者と同じなら旧い欄が別人でも拒否
- (h) 記名なしで承認者の登録(作成者になりうる人)を付ける変更は通らず、構成を書き換えない。実在しない指し先は記名つきでも拒否。決定者の記名つきなら受理され、構成・変化点の履歴・D-0 の生成区間に載る。`null` で外すにも記名が要る。手で構成を書き換える(変化点の記録なし)と連鎖の不一致として検出される(2 キーは構成の要約値に含まれる)
- 既存: `test-cl-judgment`(137)・`test-brief-estimates`(27)・`test-d0-approval`(13)・`test-loosening-decider`・`test-roster-*`(3 本)・`test-check-delegation`(83)・`test-delegation-wiring`・`test-material-attribution`・`test-aggregate-wiring`(NG 0)・`test-safety-record`・`test-exception-expiry`・`test-adapter`・`test-project-id`・`test-brief-thresholds`・`test-size-observation`・`test-performer-account`・`test-context-refs`・`test-ai-free-practice` が通った

## 本体
- `template-fields.yaml`: テンプレ 9 の承認の欄を標準と同じ(`npm run test:fields` 通過)
- 実装マーク: IMPL-1049 を `state=delivered check=presence`(`plan`・`issue`・`review` を外した)。IMPL-0453 の note を実態へ(登録・所在と版・旧い様式・読まないこと)。IMPL-0874 の note、IMPL-0884(`lifecycle.md`)の順序の式、`gate-criteria.md` の前提条件 3 の括弧を実態へ。`impl:write`・`lint:impl`・`lint:refs`・`test:fields`・`check-fixes`・textlint(変えた md)通過。**`decision=` はどのマークにも付けていない。ADR の番号待ち**(議長が起こす新しい ADR で決定を追記)
- **層1 の側のマーク**(IMPL-0415・0521・0071・1005・0812・1039)は触っていない(`qaPolicySigner` を使う検査は次の担当)
- 回帰: 評価書の承認者の氏名・企画書の `approver` を fixture に持つ場面は、**grep の結果、本体の suite には無かった**(D-0 の `approver` は 4a が書き換え済み)。守る決定を固定する場面を新設した: `t288.mjs` に 3 場面(登録を読めなければ失敗/登録された承認者が別の名簿の人なら通り実際の承認は読まない旨が出る/作成者と同じ人なら拒否。固定する決定 `ADR-0288 決定6`・`ADR-0113 決定3`)、`expected/scenes/t288.txt` を `--write-scenes` で更新。WSL・node 26・LF に正規化した template の複製: v3・scenarios・t288(90)・t288b・stages・verify-n・s5-init-pr がすべて落ちた 0

## 前より狭くなる確かめ(裁定の N1〜N11 のうち、実装して確かめたものと、実装して分かったもの)
1. 文書が承認者を名指さない。機械が確かめるのは登録された役割の人までで、実際にその人が承認したかは所在の先(検査の出力と様式に 1 文ずつ書いた)
2. 承認日: 表が持たず、順序の検査に使わない(「確認できない日付」)。D-0 と節16 の順序の逆は引き続き失敗にする
3. 所在は記入の有無だけ(関係のない記録を書いても通る)
4. 登録の後に人が替わっても、過去の文書がだれの承認だったかは登録から読めない(所在の先と構成の変更の履歴で辿る)。席を指した登録では、責任者の交代でその席の新任が作成者と同じなら、G-1 の前は偽の失敗(登録か作成者の見直しで解ける)
5. **旧い様式 × 登録なしの間は、承認者の自己申告(旧い列)を読み続ける。期限は付けていない**(裁定 6)。旧い様式 × 登録あり: 旧い列の承認者が登録と食い違っても見ない(読まない設計)
6. 旧い企画書の `approver` は読まない(承認予定者の表示は席から引くため、書いてあっても無視)
7. 登録は最大 2 つで、案件を跨いだ食い違いは機械が見ない(`qaPolicySigner` は次の担当の使う側の検査で扱う)
- **強まる点**: 名簿が空でも登録された人は名簿の人に限る(`requireRoster`)。書き手が承認者の名を選べず、登録の変更は決定者の記名を要する。所在の記入を求める

## 設計と裁定のとおりに作れなかった所・体制から読めなかった所
- なし(新しい欄・記録で埋めた所は無い)。以下は報告のみ
  - **次の担当へ**: `qaPolicySigner` は登録の仕組みだけ作った(入口・差分・D-0 の表)。使う検査(`org-assurance`・`material-attribution` ほか)・`templates/11`・層1 の側の実装マーク・README の `qaPolicySigner` の記述は未着手。README 節25 の登録の文は `sraApprover` だけに書いた(入力の表 `reference/input.md` には両方を書いた)
  - **`/pit`(`next.mjs`)に承認者の未登録の注記は足していない**(裁定 5: 検査の出力の直し方で足りる)
  - **W10(企画書の様式に frontmatter が無いのに検査が `project_id`・`version`・`status` を必須にする食い違い)は残る**。`approver` の食い違いだけ解いた。別の Issue へ(裁定どおり)
  - 登録を付ける変更の拒否の文は既存の「席の責任者の任免」の文を共用する(`承認する役割「…」の登録: A → B` の行が付くので読めるが、文頭は任免の言い方)。直すなら別の文を足す
  - 登録された席の責任者が AI の名義・名簿に無い名義のときは、登録の入口でなく使う側(check-g1)が拒否する(裁定 2 のとおり)。契約検査(`namingProblems`)の席の責任者の検査も別に効く
  - 文書の改行: 作業ツリーの template は CRLF/LF が混在(`47` と同じ)。回帰は LF へ正規化した複製(`tar` で写して `sed 's/\r$//'`)で流した
  - 試験の書き方の教訓: Bash のヒアドキュメントで書いたパッチは `\\n` が実際の改行に化けた(記憶の「Git Bash の罠」)。`test-cl-judgment.mjs` の様式の写しは直した。ほかの場所は `node --check` と試験で確かめた
- 確かめていないこと: GitHub 上の実物での `check-g1` の実行(gate-entry.yml)。全量の `npm run check`・`npm run test:regress` の全 suite(議長が流す)。textlint は本体の変えた md だけ(template の md は対象外)
