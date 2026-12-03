# 束 D19 受付の調査 その3: 計測の道具と語の改名(T1〜T14・C1)

調査日 2026-12-04。対象は `template/`(HEAD ffb3d5c)と本体(作業ツリー d19)。**リポジトリの中の物は何も直していない**。表記: [読] = ファイルを読んだ、[実行] = 実際に動かした、[未] = 確かめていない。パスは、断りがなければ `template/` 起点。

## 先に読むべき結論(議長向け)

1. **T8 の前提が崩れている**。引き継ぎ(70)は「標準が今も求めていないことを確かめる。D15 は求めていないと記録 [写]」とするが、標準の本文は今も、会議体・工程ゲートの判定の前に「意見を聞く担当を予め決め、その記名の応答が揃うまで判定へ進まない」ことを求めている(`src/content/docs/phase4-process-design/roles-responsibilities.md:1197-1205` の 3.10。ADR-0282 は「残す結果」として残した)。見本の `pre-review.mjs` は、その実装マーク IMPL-0214・0217・0571(delivered)の降ろし先である。外すなら、標準の定めは残ったまま、この 3 件の実装マークと降ろし先を直す判断が要る(節 1)。
2. **T9 は「一部だけ外せる」**。水準の宣言(`task.assurance`・`assuranceOf`)は、安全の歯止め・承認の検査のどれにも分岐していない。唯一の効果は、規模の基準値に `null`(基準なし)を許す条件の 1 つになること(緩める向き)。外すと、基準値は常に既定値(400 行・15 ファイル)で判定され、厳しい側へ倒れる。ただし **`assurance-period.yml`・`period-needed.mjs` は水準の宣言と無関係**で、標準 5.5.4・G-7/G-8 の「期間ごとの保証の開示」の実装である。T9 に束ねて外してはならない(節 2)。
3. **T12 の 5 本は、1 本も 13 の問いに当たらない**。すべて標準の定めの実装(部品)である。「当て直し」ではなく、計測の道具の一覧から外して読む(節 3)。
4. **T3 の「算定できない」が常に出る原因は、企画書の欄を引いたことだけではない**。`--remaining-periods` を渡さない普通の `/pit` では、完了スループットが算定できても区分は必ず「算定できない」と出る(節 4・T3)。
5. **T10**: IMPL-0268 は本体で生きており(5.4.6 の「閾値の設定と較正」へ付け替え済み)、見本の参照は旧くない。旧いのは別の点で、`templates/06-project-brief.md:135` ほか 4 ファイルが「標準 第4章 閾値の設定と較正」と書くが、節は第5章 5.4.6 にある(節 4・T10)。
6. **C1**: 「確約範囲」89 行(26 ファイル)のうち、約 55 行はコードの場所(`delegation.protectedPaths`)を指し改名の対象。約 30 行は計画の層 SC-M で変えない。判別できない 2 行。文字列を照らす試験は 1 ファイル 2 箇所だけ。規則データの複製(`scripts/vendor/tailoring-kb.json`)は、すでに「保護するパス」で、「確約範囲」は 0 件(節 5)。

## 1. T8 会議の前の意見集めの受付

### 1-1 標準の本文は今も求めているか [読]

- `src/content/docs/phase4-process-design/roles-responsibilities.md:1197-1205`(3.10「判定の前に意見を集める」): 会議体の判定は期限を示して意見を集めた後に行う(期限・資料の形・集め方は組織の決まり)。次の 2 点は会議体と人が判定する工程ゲートの両方に掛かる。
  - 認証・認可・暗号・秘匿情報、個人データ、契約・ライセンス・知的財産、確約範囲と公開済みの外部仕様、運用の手順と監視、安全重要度 CL2 以上の構成要素について、意見を聞く担当を予め決める。該当する変更では、区分によらず、その担当の記名の応答が揃うまで判定へ進まない
  - R1 の決定では、ほかに意見を求めた人の応答も揃うまで判定へ進まない。沈黙を同意と読まない。AI の名義を応答に数えない
- `src/content/docs/adr/0282-...md:58`: 「事前の意見集め」から日数の目安・判定資料の 5 項目・全意見への応答・形骸化の指標・短縮の定めを引き、上の結果は**残した**。
- つまり「標準が求めていない」は誤り。求めているのは**定め**で、見本の道具(Issue の様式・定期の通知・応答の揃いの確認)ではない。
- 注: 3.10 の箇条に「確約範囲と公開済みの外部仕様」がある(1201 行)。これは意見を聞く事項の一覧の語で、「保護するパス」への改名の対象かは判別できない(節 5 の判別できない行 A)。

### 1-2 見本の側の全件(`git grep` で全数) [読]

ファイル単位(すべて削除する物):

| ファイル | 行数 | 役割 |
|---|---|---|
| `.github/ISSUE_TEMPLATE/pre-review.yml` | 87 | Issue の様式(ラベル `pre-review`)。`ISSUE_TEMPLATE/` の残りは adr・bug・config・feature |
| `.github/workflows/pre-review.yml` | 70 | 定期の通知(ラベル `pre-review`・`pre-review-material` を `gh label create` で作る) |
| `.github/workflows/pre-review-responded.yml` | 49 | 応答の揃いの確認(ジョブ名 `pre-review-responded`。既定で必須にしない) |
| `scripts/gate/pre-review.mjs` | 821 | 本体(notify・responded) |
| `scripts/gate/test-pre-review.mjs` | 400 | 試験 |

ファイルの中の行(直す物):

- `.github/workflows/gate-g5.yml:254`(コメントの括弧内「事前レビュー」と #443・#325 等の番号)・`:258`(`run: node scripts/gate/test-pre-review.mjs`)
- `scripts/gate/preflight.mjs:41`(`TEMPLATE_WORKFLOWS` の `'pre-review.yml', 'pre-review-responded.yml'` の 2 要素)。`scripts/gate/test-adoption.mjs:99` はこの一覧と実在の workflow を突き合わせるので、削除と一覧の修正を同時にしないと落ちる
- `README.md:566-575`(節「意見の応答の揃いを必須にする」。前後の `---` を含む)
- `.claude/skills/gate/SKILL.md:125`(「意見を聞く担当を判定資料に載せるとき: `reference/required-responders.md`」の 1 行)
- `.claude/skills/gate/reference/required-responders.md`(ファイル全体。標準 3.10 の説明と CODEOWNERS から必須応答を導く手引き。`pre-review-responded` を必須にする旨が 16 行)
- `.claude/skills/gate/gates/G-6.md:26` は grep に当たったが別件(コメントへの応答は反映の義務でない。IMPL-0877)。**参照ではない**
- `config.mjs`・`/pit`・ほかのスキルからの参照は**ない**(`pre-review` を含む行は上の物だけ)。`process.config.json`・`docs/`・`context/`・`specs/`・`profiles/`・`templates/` にもない
- ラベルの定義ファイルは見本にない(ラベルは workflow が実行時に作る)
- 見本の中の他の道具が `pre-review.mjs` を import していない [読]。`pre-review.mjs` が使う `review-queue.mjs`(`escalationTarget`・`BOT_LOGIN`)・`business-days.mjs`・`roster-ids.mjs`(`parseCodeowners`)・`config.mjs`(`CODEOWNERS_PLACES`・`aiAccountCheck`・`dedicatedSeatOf`)は、ほかの道具も使うので、削除で孤立する物はない [読]

本体側(直す物) [読]:

- `src/content/docs/phase4-process-design/roles-responsibilities.md:1206`(IMPL-0217、delivered、check=manual、note に pre-review.mjs・test-pre-review.mjs)・`:1210`(IMPL-0214、delivered、check=machine、test=template/.../test-pre-review.mjs)・`:1212`(IMPL-0571、delivered、check=machine、同上)
- `src/data/impl-targets.yaml:378-382`(降ろし先 `pre-review-automation`。path は `scripts/gate/pre-review.mjs`)
- `src/data/impl-untraced.yaml:140-145`(`pre-review.yml`・`pre-review-responded.yml` の 2 件。why に IMPL-0571・0210・0213・0215・0216・0214 を引く。0210・0213・0215・0216 は本体の本文にもう無い番号)
- `src/data/impl-inventory.yaml:4255-4263`(節 3.10 の `ids`: IMPL-0217・0211・0214・0571 と note)。IMPL-0211 は CODEOWNERS の定義を確かめる `check-pr.mjs` の物で、別件
- `src/content/docs/phase5-implementation/pre-review-automation.md:85`(節「準拠テンプレートの見本」。`pre-review.yml`・`pre-review-responded.yml` を持つと書く)と、同頁全体の位置づけ。`src/content/docs/phase5-implementation/overview.md:54,79`・`src/content/docs/phase4-process-design/roles-responsibilities.md:1975`・`src/content/docs/vision/04-traceability.md:55` が同頁へリンクする。`src/data/scope-exempt.yaml:61`(同頁の例外)
- 生成物(手で直さない): `src/content/docs/community/implementation-ledger.md:353,354,646`・`evidence-ledger.md:207`(EV-0338。応答の宣言行の検査を既定の必須にしないこと)
- 履歴として残す(書き換えない): ADR-0013・0019・0023・0075・0076・0096・0178・0200・0223・0281・0282。ADR-0200 決定4・ADR-0223 決定6 は「既定で必須にしない」と決めた記録
- `src/data/tailoring/`・`src/data/template-fields.yaml`・`scripts/vendor/tailoring-kb.json` に参照は**ない**。本体の `scripts/*.mjs`・`package.json` にも**ない** [読]

### 1-3 外すと何が消えるか(標準との関係) [読]

- **消える機械**: ①判定資料の Issue の草案の自動起票 ②締切の通知と未応答への通知 ③CODEOWNERS の行の所有者を「意見を聞く担当」として上程へ記載する導出(IMPL-0217 の機械の分) ④判定の記録の PR で、R1 の指名レビュア全員(と、導出した担当の全員)に応答の宣言行が揃ったかを確かめる検査(IMPL-0214)
- **④は既定で必須でない**(workflow は走るが、採用者が `pre-review-responded` をブランチ保護に加えたときだけ「判定へ進めない」になる。README:572・IMPL-0214 の note)。既定の見本は、止める強制をしていない。外しても、既定の構成の強制は弱まらない。採用者が必須にしていた場合は、その強制が消える
- **標準の定めは残る**ので、外した後は、3.10 の「担当の記名の応答が揃うまで判定へ進まない」を誰が確かめるかが、実装マークの上で空く(IMPL-0214 は check=machine なので machine でなくなる。IMPL-0217 は manual のまま機械の分が消える。IMPL-0571 は見本そのもの)
- 議長の判断が要る点: (a) 3 件のマークを adopter か undelivered へ直すか、削るか。(b) 外す決定の根拠(D15 の「外す」)は、標準が求めていないという前提に立っていたか。立っていたなら、決定の前提が違う。これは「軽」で足りる編集ではなく、安全(CL2 以上・認証・個人データ)に触れる定めの降ろし先を外すので、重へ上げるかの判断に当たりうる [推測]
- [未] D15 の記録(`d15/`)が「求めていない」と書いた文脈。D18 の 70 の記述は [写] のまま

## 2. T9 水準の宣言

### 2-1 読んだ中身 [読]

- `scripts/gate/config.mjs:2586-2606` `assuranceOf(config, {exists, today})`: `task.assurance.level` が L1・L2 のとき、根拠 `basis` のパスの実在と見直し日 `reviewAt` が今日以後かだけを確かめる。満たさなければ L0。返す値は `{declared, level, valid, basis, reviewAt, problems}`。「宣言は記録であり、緩和を自動で与えない」(コメント)
- `.github/workflows/assurance-period.yml` と `scripts/gate/period-needed.mjs`: **水準と無関係**。期間ごとの保証の開示(標準 第4章 G-7・G-8「期間ごとの保証の開示」、第5章 5.5.4)を出すかを、委任の席・承認済みの委任の規則・期間中のトレーラ `Delegated` の有無で決める。`task.assurance` を読まない。名の「assurance」(保証の開示)が同音なだけ [読]

### 2-2 `assuranceOf`・`task.assurance` を読む・呼ぶ全ての所 [読]

| 所 | 内容 |
|---|---|
| `scripts/gate/check-pr.mjs:1862`(`measureCommitSize`。出荷の集約が呼ぶ)と `:1969`(PR の検査) | `assuranceOf` を呼び、結果を `effectiveSizeLimits` へ渡す |
| `scripts/gate/check-pr.mjs:1767-1795` `effectiveSizeLimits` | **分岐は 1 つだけ**。基準値が `null` のときに限り、`assurance.level !== 'L2'` を「効かない理由」に数える。ほかの理由(コア指定が未宣言・R3 でない・区分の下限が R3 でない・コアのパスに触れる)と全て満たしたときだけ null が効く |
| `scripts/gate/check-pr.mjs:1996,2029,2032,2034,2942-2944` | 通知の文: 宣言が成立していない注意、`size:over` のとき「担保水準 L1/L2 の宣言に根拠が実在する。読む範囲を根拠の範囲に限ってよい」、null が効いた PR へ「根拠の中身は機械で確かめていない」。いずれも**通知の文だけ**で、合否・区分・承認数を動かさない |
| `scripts/gate/check-pr.mjs:~2000` の `size.assurance` | 結果に `{declared, level, problems}` を載せる。読む側は見つからない(試験以外) [読] |
| `scripts/init/generate-profile.mjs:2503-2510` | 設定の変更の差分で、L0→L1・L2 を「緩める向き(記名と理由を要する)」に数える |
| 同 `:5660-5682` | `/process-change` の入力検査: `task.maxChangedLines/Files = null` は L2 と実在する根拠が要る。`task.assurance` の形(level・basis・reviewAt・declaredAt・declaredBy)と、declaredBy が AI の名義でないこと |
| 同 `:1124,5993` | 構成の組み立てで `task.assurance` を通す |
| `.claude/skills/process-change/kinds/settings.md:17,19,49-68`、`.claude/skills/gate/gates/G-5.md:24,30`、`.claude/skills/implement/reference/task-size.md:34-35` | 手引き |
| `src/content/docs/phase5-implementation/ci-gates.md:921`(本体) | 「構成の `task.assurance` の宣言(見本の作り)は、根拠の実在と見直し日だけを機械が確かめる」「基準値を置かない場合は構成の値を null にする」 |

### 2-3 (a) 安全の歯止め・(b) 承認の検査が、水準の宣言の値で分岐しているか [読]

- **安全重要度 CL・リスク区分 R の判定・強制層・出荷の前の人の確認・承認の数・独立性・自己承認の拒否**: これらを扱うコード(`check-pr.mjs` の承認・独立性、`aggregate-evidence.mjs`、`delegation.mjs`、`autonomy.mjs`、`config.mjs` の強制層・`NEVER_DELEGATED`)に、`task.assurance`・`assuranceOf`・`ASSURANCE_LEVELS` を読む箇所は**ない**(`git grep` の全件が上の表に尽きる)。`ev.assurance`(集約の出力の「保証の開示」の枠)は別物で、同じ語だが水準の宣言と無関係 [読]
- **唯一の分岐 = 規模の基準値の null**(2-2 の表の 2 行目)。外した場合:
  - 水準の宣言を消すと null は常に効かない → 基準値は既定 400 行・15 ファイルで判定。超過は `size:over` として区分の下限を R2 へ上げ、G-6 の確認が掛かる。**厳しい側へ倒れる**
  - 水準の宣言を残して null の許可を消す、は意味がない。null を残して水準だけ消すと null が不能になるので、両方を一緒に引く
- 一方、委任(自動マージ)の規模条件は、本体の ADR-0058 決定により null でも既定値で縛るので、委任の経路は影響を受けない [読 ADR-0058:75]
- 本体の標準: ADR-0283(`:62,155`)が「引いたもの: 担保水準 L0〜L2 と宣言、行数の上限が成立しない類型」と決めている。標準の本文に「保証の水準」「担保水準」を定める文は**もう無い**(`src/content/docs`・`src/data` の grep)。`phase4-process-design/assurance-case.md:743`・`gate-criteria.md:1940` の「保証の水準を等級で表さない」は等級を作らない定めで、別件。**唯一の残り**は `phase5-implementation/ci-gates.md:921` の 1 文(本体側の直し)

### 2-4 関係する試験 [読]

- `scripts/gate/test-check-pr.mjs:217-261`(シナリオ 5 件: L1 の根拠が実在 / L2 の宣言が成立しない / null が効く / 基準なし条件の欠け)。これが水準に依る唯一の試験
- `scripts/gate/test-assurance-period.mjs`: 水準でなく**期間の開示**の試験。外してはならない(`gate-g5.yml:146` が実行)
- `test-check-delegation.mjs` の `L1`・`L2` は AI 自律レベルで別物(取り違え注意) [読]

### 2-5 結論

**一部だけ外せる。** 外せるのは水準の宣言とそれに依る基準値 null(`assuranceOf`・`ASSURANCE_LEVELS`・`task.assurance`・generate-profile の検査 3 か所・通知の文・手引き 3 本・試験 5 シナリオ・本体 `ci-gates.md:921`)。外すと厳しい側(既定値で常に判定)に倒れ、安全の歯止めにも承認の検査にも触れない。**外せないもの**: `assurance-period.yml`・`period-needed.mjs`・`test-assurance-period.mjs`(期間ごとの保証の開示。標準の定めの実装)。判断が要る点: 採用者の既存の `process.config.json` に `task.assurance` が残っている場合の扱い。`generate-profile.mjs:5508` は設定の既知のキーの一覧で未知を拒む [読]が、`task` の中の未知キーの扱いは [未]。

## 3. T12 5 つの道具を 13 の問いに当てる

13 の問い(`metrics.md` の表): 経営層 5(導入の前と比べて良くなったか / 費用に対して何を得たか / どの種類の仕事で効いたか / いま一番の詰まりはどこか / 危なさは増えていないか)、責任者 5(どこで待ちが生じているか / 手戻りと見逃しは、どの工程が拾い損ねたものか / 人の確認は効いているか / AI に任せる範囲は合っているか / いまの測り方は、まだ判断の役に立っているか)、チーム 3(次に何を直すか / 約束した範囲に届く見込みか / いまの進め方で無理が出ていないか)。[読]

| 道具 | ヘッダ・主な処理 | 当たる問い | 標準の条項 |
|---|---|---|---|
| `customer-voice.mjs`(92 行) | D-0 表1「市場・顧客仮説の検証の実施」の行の有無・決定と実行の欄の空欄・AI だけの指名と、企画書の観点3 の出所の区分と観測の記録への到達先を返す。記述の中身は判定しない | **当たらない**(計測でなく様式の検査の部品) | 第6章 D-0 表1「表1 の列の決まり」・テンプレ6 観点3(IMPL-0360・0397)。`check-d0`・`check-g1` が使う。`impl-untraced.yaml:44` が library と記す |
| `unrun-streak.mjs`(68 行) | 保証の開示 項目4・6 の未実施・未測定の継続期間の純関数。「継続期間は表示の材料で、合否に使わない。閾値も課さない」 | **当たらない**。強いて言えば「危なさは増えていないか」の周辺だが、問いに答える値でなく、未実施を隠さない開示の補助 | 第4章 G-5「構成で選んだ未実施」(IMPL-0993。`gate-criteria.md:1963`) |
| `detection-values.mjs`(104 行) | 最小標本数・観測の窓・同時保有の上限・事後の抜き取りの件数・手戻り率の基準値を構成から読み、未定義なら「働いていない検知の名」を出す。「標準は一律の既定値を課さない」 | **当たらない**(計測の道具でなく、検知条件の値の読み取り)。「AI に任せる範囲は合っているか」の値を読む部品ではあるが、測る道具でない | 第5章 5.4.6 の値の扱い(IMPL-1068)。`autonomy.mjs`・`review-queue.mjs`・`aggregate-evidence.mjs`・`next.mjs` が使う |
| `handover-items.mjs`(134 行) | 運用引き継ぎ文書の 3 項目(監視項目・障害時の連絡先・復旧手順)の置き場の有無と様式の初期の文のままでないか。純関数 | **当たらない** | 第4章 G-7 基準4 の記録(IMPL-0989。`gate-criteria.md:1856`) |
| `period-needed.mjs`(約 80 行) | 期間の開示が要るか(委任の席・承認済みの規則・トレーラ Delegated)を GITHUB_OUTPUT へ出す | **当たらない**(節 2 のとおり水準の宣言と無関係) | 第4章 G-7・G-8「期間ごとの保証の開示」、第5章 5.5.4(IMPL-0048・0566 が追う) |

- 結論: 5 本とも**計測の道具ではなく標準の定めの実装**。位置づけの文を「問いに答える測り方の 1 例」と書き直す対象ではない。「尋ねる」へ上げる物は**ない**(5 本とも、当たる問いが無い理由が「標準の定めの部品である」ことで確かめられている)。成果物の変更も要らない
- 5 本とも `impl-untraced.yaml` に library か infra として登録済み [読]
- [未] `customer-voice.mjs` の行(IMPL-0360・0397)の本文は、`deliverable-templates.md:302-303` のマークで確認した範囲。降ろし先の `d0-template` との対応の全件は読んでいない

## 4. T1〜T7・T10・T11 各道具の位置づけの文

採用者が読む説明(README・docs・スキル)に、これらの道具の位置づけを書いた文は**ほぼ無い**(`flow-observation`・`brief-estimates`・`size-observation`・`approval-pace` を `README.md`・`docs/`・`.claude/`・`profiles/`・`templates/`・`context/` から引く行が 0 件。`review-queue` は `.claude/skills/gate/SKILL.md:114` の 1 行、`mutation-weekly` は `README.md:873` の 1 項)。位置づけはヘッダのコメントと workflow の先頭にだけある [読]。

| 番号 | 道具 | 今の位置づけの文(所在) | 書き直す行 |
|---|---|---|---|
| T1 | `flow-observation.mjs`・`.github/workflows/flow-observation.yml` | mjs:1「滞留期間の観測と通知(テンプレート独自の任意の道具。標準の定めではない)」。yml:1 同文。yml:2-7 は通知の仕様 | mjs:1 と yml:1。85 パーセンタイル超過の通知: `percentile`(mjs:35)・p85Ms(:77)・通知の文(:105)・`postComment`(:154)・cron の yml:`schedule`(`43 0 * * *`)と `node ... flow-observation.mjs`(yml:55-57)。**知らせは例と明記する行**は mjs:3-5(コメントを 1 回だけ出す)と yml:2-5 |
| T2 | `brief-estimates.mjs` | :1「企画書の完了の条件と単位期間・当初の見積りの保存・見積りと実績の差の記録を読む補助(任意の道具。標準は求めない)」。内訳の表を置いた会社だけ読む(:2) | :1 の括弧 |
| T3 | `next.mjs`(`completionThroughput` :1749・`reachForecast` :1779・`flowReportText` :1860・`flowSection` :2046・`renderFull` の「フロー(表示のみ。合否に使わない)」 :2126)。`test-reach-forecast-record.mjs` | :1724-1727 の節見出し・:1779 の「到達の見込み(任意の道具)」・:1730-1733 | 「到達の見込み」の位置づけの文。`/pit` の SKILL.md に節「フロー」の説明は**無い** [読]。フローを説明する採用者向けの頁は見本にない |
| T4 | `size-observation.mjs` | :1「規模の観測(#295 / ADR-0058。保証の開示の観測。上限へは自動で反映しない)」、:9「この見本の選択。標準は観測を求めない」 | :1・:9 |
| T5 | `review-queue.mjs`・`.github/workflows/review-queue-control.yml`・`test-approval-pace.mjs` | mjs:1-4「合否を持たない。必須チェックにしない」。yml:1-3 同趣旨。`test-approval-pace.mjs` は承認までの時間と規模の比の**通しの試験**で、集計道具ではない(集約 `aggregate-evidence.mjs`・`size-observation.mjs` を動かす) | mjs:1-4・yml:1-3。個人別の数は `aggregate-evidence.mjs:1239`(確認者ごとの件数) |
| T6 | `verification-trace.mjs`・`aggregate-evidence.mjs`(検出工程 :4860・出力 :6925-6932)・`test-defect-stages.mjs` | verification-trace.mjs:1-12 は標準の条項への降ろし先の一覧(G-7 基準1・2、G-4 基準6 ほか)。「欠陥の検出工程」は運用メトリクス(#413) | 位置づけの文は無い。標準の定めの実装(第4章「確定した欠陥と検出した工程」)なので、書き直しでなく「測り方の例」の対応を足すかは別 |
| T7 | `seeded-error-scan.mjs` | :1「出荷の範囲に、欠陥注入の標識が残っていないかを走査する(標準 第5章 5.6.2 の第3層・第4層)」。**走査であって、演習の記録ではない**。:15-18 に「流出がない」と記録しないと書く | 70 の要約(「欠陥を混ぜた演習の記録」)は実態と食い違う。標識の残存の走査は標準 5.6.2 の降ろし先で、見逃しの確かめの結果を読む道具ではない。C2 の議論の前提に影響 |
| T11 | `.github/workflows/mutation-weekly.yml`・`README.md:873` | yml:1「標準の要求ではなく、この見本の選択です。標準は R2 の変更に変異試験を求めず、行う場合も合否条件にしません」・yml:2「要らなければ、このファイルを消してかまいません」。README:873 同旨。R1 の段 `mutation-stage.mjs` は別(yml:7 以降で同じ段を週次の型で呼ぶ) | 既に「選択・消してよい」と書いてある。足りないのは「問いに答える測り方の 1 例(替えてよい)」だけ。値の水準(閾値 `ci.mutationThreshold`)を各社が決める旨は yml の「スコアが閾値を下回っても」の行に近い |

T1 補足 [読]: `flow-observation.mjs` は、企画書の欄「滞留と判定する経過時間」に合意した値があれば p85 より先にそれを使い、通知する(標本 0 件でも)。合意が無く標本が少ないと「算定できない」で通知しない(yml:4-6)。通知は Issue へのコメント 1 回で、担当者と価値責任者を記名する(mjs:3-5)。**この workflow は実際の GitHub 上で実行して確かめていない**(yml:10)。

### T3 実行結果 [実行]

`/pit` の節「フロー」の本体は `flowSection`(`next.mjs:2046`)。`completionThroughput` と `reachForecast`・`flowReportText` を、試験用の入力で直接呼んだ。**未構成のままの `node scripts/gate/next.mjs --offline` は、構成が未設定のため節「フロー」自体が出ない**(出力は「構成が未設定」だけ)。

「算定できない」と出る条件(`next.mjs:1749-1791`・`2046-2095`):

1. 企画書(`docs/project-brief.md`)が無い
2. 企画書の欄「作業単位の完了の条件」が既定の文(`brief-estimates.mjs:89`「既定ブランチへ取り込んだ PR が closes で結び付き、完了の理由で閉じた作業単位」)と一致しない(ステージ移行ゲートの通過後は、最新の通過記録の同欄を読む)
3. 欄「単位期間の長さ」を「N日」「N週間」で読めない
4. `--offline`・GitHub を読めない
5. 窓の中の単位期間が 3 個未満(`FORECAST_MIN_PERIODS`)
6. **未完了の SC-M のラベルの Issue が 0 件 → 「対象外」**(算定できないではない)
7. **`--remaining-periods N` を渡していない → 区分が必ず「算定できない」**。スループットが算定できても、普通の `/pit` ではこの引数を渡さないので、区分の行は常に「算定できない」になる

→ 区分の行が「ほぼ常に」算定できないのは、(2) の企画書の欄よりも (7) の入力の欠けが大きい。ただし**要る入力**は、(a) 企画書の欄 2 つ(完了の条件が既定の文、単位期間の長さ)、(b) GitHub へ読みに行ける環境、(c) ラベル `SC-M` を付けた Issue、(d) 実行時の引数 `--remaining-periods N`(任意で `--confirmed YYYY-MM-DD`)。

実際の表示(同じ入力で 4 種):

- 企画書が無い: `実測スループット: 算定できない(企画書(docs/project-brief.md)が無い)` / `残る作業単位(未完了の SC-M): 読めない` / `区分(期間の組): 算定できない(企画書(docs/project-brief.md)が無い)。費用の組は採用者の入力が無いため算定しない`
- 完了の条件が既定でない: `実測スループット: 算定できない(完了の条件が既定の文と一致しない。算定できない(一致する案件でだけ算定する。ADR-0173))`。**文の途中で「算定できない」が二重に出る。採用者の読む出力に ADR 番号が出る**(`next.mjs:1751`)
- 算定可・`--remaining-periods` なし: スループットは期ごとの個数まで出るが、`残る期間の見込み: 遅い側 — / 速い側 1 期。比べる残り (入力なし)`・`区分(期間の組): 算定できない(比べる残りの期間の入力が無い、または読めない(--remaining-periods には 0 以上の整数だけを渡す。...))`
- 全入力あり: `区分(期間の組): 乙(遅い側の端は残りを超えるが、速い側の端は収まる)`

(1 つ目の表示は `/pit` の SKILL.md にも README にも説明が無く、採用者は `--remaining-periods` の存在を出力の最後の括弧書きでしか知らない [読]。)

### T5 実行結果 [実行]

`queueActions`(`review-queue.mjs:156`)へ、試験と同じ D-0・構成と、4 件の PR(同じレビュア `rev1` への 4 件の未応答の指名。上限 2)を渡した。通知の実物(PR のコメントとして貼られる文):

- 同時保有の上限: `@rev1 への未応答の指名が 4 件あり、同時保有の上限(2)を超えています。指名先を確保できないときは、起案者へ差し戻します(/gate の手引き)。指名は外していません。`(上限を超えた 2 件目以降の PR に 1 件ずつ)
- 応答の催促: `@rev1 さん、指名から 2 営業日(2026-11-18 まで)を過ぎても応答がありません。レビューの応答をお願いします。自動の再割り当ては行いません。`
- 2 倍の超過: `@boss @rev1 への指名が、応答の期限の2倍(2026-11-20 まで)を過ぎても未応答です。D-0 節6「ゲート判定・会議体の決定が期限を超過」の対応をお願いします。`
- 判定の期限: `@boss この PR は G-6 の判定の期限(3 営業日)を過ぎても判定が付いていません。D-0 節6 の宛先として、代理の判定者の指名をお願いします。... 指名は人が行います。自動承認はしません。`

個人別の順位に見える所があるか: **順位・比較・集計表は出ない**(通知は PR ごとのコメント)。ただし、(a)「@rev1 への未応答の指名が 4 件」は**特定の個人の件数を PR のコメントに公開する**。metrics.md の「レビュアごとの依頼件数・応答時間・差し戻しの差は、チームの中の配り直しにだけ使い、外へ出さない」と、PR のコメントが誰に見えるかとの関係は、判断が要る点(PR の閲覧者はチームの外にも及びうる) [推測]。(b) `aggregate-evidence.mjs:1239` は保証の開示に「出荷の前の確認を済ませた確認者ごとの件数: 名前 n 件」を出す(「特定の確認者への偏りは、人が見る。比率の閾値は置かない」)。外へ渡す版でどう扱われるか [未](README:319 に外へ渡す開示の説明があるが、この行の扱いは読んでいない)。通知は workflow を GitHub 上で実行して確かめていない(yml:15)。

### T10 旧い参照 [読]

- IMPL-0268: 本体の台帳(`implementation-ledger.md:398`)に**生きている**。内容は「第5章 5.4.6『閾値の設定と較正』の観測の窓と最小標本数を、準拠テンプレートが一発承認率にも掛ける」。ADR-0286(`:25,:82,:198`)が「IMPL-0268 は 5.4.6 へ付け替えた。ADR-0172 決定2 は置き換えない」と記す。見本の参照(`aggregate-evidence.mjs:148`、`autonomy.mjs:218,300,422,551,1017`、`test-check-delegation.mjs:520`)は**旧くない** — 番号も指す先も、今の本体と合っている
- 本当に旧い参照: 標準の節の名の所在。`templates/06-project-brief.md:135`・`profiles/internal/templates/06-project-brief.md:126`・`profiles/oss/templates/06-project-brief.md:124`・`profiles/revenue/templates/06-project-brief.md:135` が「(標準 第4章 閾値の設定と較正 要求事項1)」と書く。今の節は**第5章 5.4.6 の中の「閾値の設定と較正」**(`human-ai-boundary.md:201,244,291`)。第4章にはその名の節が無い(第4章 `gate-criteria.md:1873` は「第5章 5.4.6『閾値の設定と較正』要求事項1」と書く) [読]。直すなら 4 ファイルとも
- 5.4.4・5.4.6 の見本の引き(`autonomy.mjs:1-7`・README:233 ほか)は、今の 5.4.4(リスク区分による上限)・5.4.6(レベルの引き下げ)と整合する [読]。`06-project-brief.md:135` の「IMPL-0268」は、その行に出ない(指示の「135 行」は IMPL でなく標準の節の名)
- [未] 旧い節番号が他にあるか: `5.4.4`・`5.4.6`・`IMPL-` を見本の全体で grep した範囲のみ(`templates/` に IMPL 番号は 0 件)

## 5. C1 「確約範囲」→「保護するパス」

### 5-1 本体の今の使い分け [読]

- 「保護するパス」: `src/content/docs/phase4-process-design/overview.md:145`(第1章 1.4 の定義の行)「委任の対象にせず、コア機能の判定にも使うために、組織がコードの場所として宣言するパス(第5章 5.5.4)。製品の性格や安全の水準を表す語ではない」。`human-ai-boundary.md:733`・`ci-gates.md:1002`・`gate-criteria.md:1490`(IMPL-0267)・`src/data/tailoring/rules-quality.yaml:18` が使う
- 「確約範囲(SC-M)」: 計画の層(`lifecycle.md:382,384,386,388`・`exception-escalation.md:253,282`・`deliverable-templates.md:374-399,1012-1017`・`roles-responsibilities.md:805,957`・`tailoring-guide.md:1025,1045`)。欠くとステージのゴールに届かない範囲
- 本体にも**両方を並べた箇所が残る**: `human-ai-boundary.md:729`(条件5「確約範囲(SC-M)とコア指定の機能に触れない」。標準の条件の見出しの文言)・`:733`・`tailoring-guide.md:398`・`ci-gates.md:1002`(「5.5.4 条件5 確約範囲とコア指定に触れない」)・`roles-responsibilities.md:1201`(3.10 の意見を聞く事項の一覧「確約範囲と公開済みの外部仕様」。節 1-1 注)。標準の条件5 の見出しは今も「確約範囲(SC-M)とコア指定の機能」で、その場所を宣言する語が「保護するパス」。見本の `delegation.mjs:310-319` の条件 5 の表示は、この見出しの語をそのまま使った文 [読]
- 規則データ: 本体の `src/data/tailoring/` に「確約範囲」は **0 件**。見本の複製 `scripts/vendor/tailoring-kb.json` も **0 件**(`保護するパス` は 1 件、`:793`)。複製は再生成の必要なし [読]
- 見本の README は既に橋渡しを書く: `README.md:194,246,272,546`「確約範囲とコア指定のパス(本体の標準でいう「保護するパス」)」

### 5-2 見本の全件(89 行 = 26 ファイル。`git grep -n 確約範囲` の全数)

**識別子(変数名・キー・ファイル名)になっている所: 0 件**。キーは `delegation.protectedPaths` で、日本語の語はキーに無い。`PRE_READ_ROWS.core` の値(`check-pr.mjs:1333`)は文字列の値で、キーでない。

**文字列を照らす試験**: `scripts/gate/test-deferred-review.mjs:294`(正規表現 `/コア機能・確約範囲のパス/`)と `:490`(同じ語を含む表示の照合)。照らされる側は `check-pr.mjs:1333` の `core: 'コア機能・確約範囲のパス'`。**この 3 行は同時に直す**。ほかの試験の「確約範囲」は題名・コメントだけ(`test-check-delegation.mjs:121`〔表の題名〕・`:256`・`:262`・`:266`〔check の題名〕、`test-check-pr.mjs:258`〔scenario の題名〕)。ただし `test-check-delegation.mjs:266` の `/宣言済み/` は文言の一部で、`delegation.mjs:318` の「確約範囲・コア指定なし」と宣言済み の語を、`.label` で照らす [読]。「宣言済み」の語は変えないので影響しない

**規則データの複製**: 影響なし(上記)。

**分類**(A=コードの場所を指す・改名する、B=計画の層・変えない、C=判別できない)。表記は `ファイル:行`。

#### B 計画の層(SC-M)。変えない(約 30 行)

- `.claude/skills/gate/gates/SG.md:21`
- `profiles/internal/templates/06-project-brief.md:114,119`、`profiles/oss/templates/06-project-brief.md:112,117`、`profiles/revenue/templates/06-project-brief.md:123,128`、`templates/06-project-brief.md:123,128`
- `templates/00-d0-governance.md:200,206,253`
- `templates/11-quality-assurance-policy.md:62`
- `scripts/gate/next.mjs:1730`(`SC_M_LABEL`のコメント)
- `scripts/init/generate-profile.mjs:4479`(段階1 のスコープ)

#### A コードの場所を指す。改名する(約 55 行)

- スキル・手引き: `.claude/skills/gate/gates/G-6.md:55`、`.claude/skills/implement/reference/task-size.md:35`、`.claude/skills/pit/SKILL.md:47`、`.claude/skills/process-change/kinds/mode.md:31,75`、`.claude/skills/process-change/kinds/settings.md:17`、`.claude/skills/process-change/reference/apply.md:36`、`.claude/skills/process-change/reference/dry-run.md:9`
- README(橋渡しの文): `README.md:194,246(2 箇所),272(2 箇所),546`。改名した後は「本体の標準でいう『保護するパス』」の橋渡しの括弧が不要になる(括弧ごと直す)
- `scripts/gate/aggregate-evidence.mjs:1880,1963,4291,4306,4468,4653`
- `scripts/gate/autonomy.mjs:203`
- `scripts/gate/check-delegation.mjs:26,27`
- `scripts/gate/check-pr.mjs:35,1333(**識別でなく表示の文字列。試験が照らす**),1601,1762,1764,1778(2 箇所),1782,2032`
- `scripts/gate/config.mjs:2299,2492,2582,2630,2632,2650`(2582・2632 はコメント内の「確約範囲・コア指定なし」)
- `scripts/gate/delegation.mjs:13,14,145,148,151,307,310,317,318,319`(310・317・318 は条件5 の表示の文言。標準の条件 5 の見出し「確約範囲(SC-M)とコア指定の機能に触れない」の写しで、直すと標準の見出しとずれる。**議長の判断が要る**: 見本の表示を「保護するパスに触れない」にするか)
- `scripts/gate/next.mjs:1687`
- `scripts/gate/org-assurance.mjs:1673`
- `scripts/gate/verify-gate-contract.mjs:130,607,627`
- `scripts/init/generate-profile.mjs:708,2319,2325,2330,2331,2336,3459,3464,4213,4218,4605,5665,5667,6432,6460`
- `templates/00-d0-governance.md:466,467`(委任の規則の登録の注意。`delegation.protectedPaths` を名指す)
- 試験(題名・コメントのみ。上の A のコードと同時に): `scripts/gate/test-check-delegation.mjs:121,256,262,266`、`scripts/gate/test-check-pr.mjs:258`
- 試験(**文字列を照らす**): `scripts/gate/test-deferred-review.mjs:294,490`

#### C 判別できない(2 行)

- `scripts/gate/delegation.mjs:145`: 「確約範囲(SC-M)とコア指定のパス(delegation.protectedPaths)が…」。括弧に SC-M と `protectedPaths` を併記しており、計画の層とコードの場所を同時に指す。A として改名し、「(SC-M)」の付記を落とすのが整合的だが、書いた者の意図 [未]
- `scripts/gate/check-pr.mjs:1333` の `core: 'コア機能・確約範囲のパス'`(表示の見出し)は A に入れたが、「コア機能 = 保護するパスと区分の下限の規則のパス」であり、本体の `rules-quality.yaml:18` の語(保護するパス・コア指定のパス)に合わせるのが筋 [推測]

注: 機械的な件数は 89 行だが、A の内訳の小計は ±2 行の幅がある(1 行に複数の語がある所を 1 行に数えた)。C は 2 行。改名後の再検査は `git grep 確約範囲` の結果が B の約 30 行だけになることで確かめられる。

### 5-3 確かめていないこと

- 試験・生成物(CLAUDE.md・PROCESS-PROFILE.md の生成文)が、改名後の語を期待する構成の外の文書(採用者の既存の `CLAUDE.md` など)を持つか [未]
- `generate-profile.mjs` が生成する文(3459・4213・4605)を照らす試験が、本体側(`src/`・`scripts/`)や `template/scripts/gate/test-*` のほかにあるか。見本の試験は grep したが、`generate-profile` の出力を日本語の固定文で比べる試験は「確約範囲」を含まなかった [読]
- 採用者の既存の構成ファイルのコメントなどに旧い語が残る問題は、見本の範囲外

## 6. 確かめたこと・確かめていないこと(総括)

確かめた [読]: T8 の全参照(見本と本体)、標準 3.10 と ADR-0282・0283・0058、T9 の呼び元の全件、C1 の全 89 行と本体の語の定義、T12 の 5 本のヘッダ、T1〜T7・T11 のヘッダ。[実行]: `next.mjs` の `completionThroughput`/`reachForecast`/`flowReportText` を試験の入力で直接呼んだ結果(T3)。`queueActions` を試験と同じ D-0・構成で呼んだ結果(T5)。`node scripts/gate/next.mjs --offline`(構成が未設定の見本では節「フロー」が出ない)。試験は流していない(誰も変更していない)。

確かめていない [未]: 上の各節の [未]。加えて、①`pre-review.mjs` が GitHub 上で動くか(見本も未確認と明記)、②T9 の採用者の既存の構成の移行、③本体の `npm run lint:refs`・impl 台帳の検査が、マークを直した後に通るか(直していない)、④`seeded-error-scan.mjs`・`verification-trace.mjs` の全文(ヘッダと呼び元のみ)。
