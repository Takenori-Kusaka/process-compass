# 束 D19 受付の調査(その2: 見本の欠陥・様式)

対象: `template/`(HEAD ffb3d5c)と本体(`d19` 作業ツリー)。リポジトリ内は何も直していない。実験はスクラッチの複製で行った。
凡例: **[実行]** 実行して確かめた / **[読]** 読み・grep で確かめた / **[未]** 確かめていない。

## 先に: 70 の [写] が古かった点(重要)

- **B2 は見本に既に降りている**(CLAUDE.md・PR の様式・`/implement`・`claude-md-resident.json` の CR-015)。実装マーク IMPL-1050〜1052 も本体で `state=delivered`。B2 は「降ろす」仕事でなく「確認だけ」
- **C2 の「別の方法は読んでいない」は集約に既にある**(下記 C2)。残るのは値の語だけ
- **B10 の「厳しい側」は既に実装されている**(取り込みが本番を直接起動する構成は、範囲の外にしない)。足すのは 1 文だけ
- **C5 の IMPL-0492 は「実装は無い」と書かれているが、入力の記録の成果物(保持 90 日)は見本に有る**
- 70 が引く行番号(6896 など)は `aggregate-evidence.mjs` の行として正しい。ただし `seeded-error-scan.mjs` は「未測定」を出さない(標識の残存の走査。下記 C2)

---

## A1 述べられる名の表示

**[実行]** 試験の道具(`test-edition-end.mjs` の `workspace()`)を、スクラッチの複製の中で流用し、空の構成を `aggregate-evidence.mjs` に通して `evidence/quality-report.md` と `evidence/assurance-disclosure.external.md` を読んだ。スクラッチ: `C:/Users/kokor/AppData/Local/Temp/claude/af8b7a3a0b325986/1d1a25ac-dd83-4504-94ed-0a99287f3fa6/scratchpad/a1/t/scripts/gate/scratch-a1.mjs`(複製。本体は未変更)。

実際に見える形(品質レポート 156 行目前後。組織の外へ渡す開示にも同じ 3 行が出る):

```
- この範囲で述べられる名(第1章 1.10.2): 適用の表明(従う版: 第1版)。理由: docs/handover.md が無く、… / この範囲に記録の欠落などの欠落が 10 件あります。適合の主張を述べられません
- 述べられる名が数えない認証情報の共有(第1章 1.10.2。IMPL-1004。採用者が確かめる): …
- 適用の表明に併記する事項(第1章 1.10.2。値だけ。表明の文は表明する者が書く): 従う版: 第1版。未達のゲート 0 件。記録の欠落など … 10 件。…
```

- 作業中の版では「適用の表明(従う版: 作業中の版(未発行。標準のコミット …))。理由: 従う版が作業中の版です…」と出る
- **「適合の主張」が出る場合は、理由が空なので、名と従う版だけの 1 行になる**: `この範囲で述べられる名(第1章 1.10.2): 適合の主張(従う版: 第1版)`(コード上の形。`blockers` が空なら「。理由: …」が付かない。6897 行の三項)。**この場合を実行では再現できなかった**: 空の構成では記録の欠落が 10〜15 件出て必ず「適用の表明」になる(欠落を全部埋めた構成を作っていない)
- 第7章 7.7(経営層への成果の提示)の記録を読む処理は、見本に無い。`executive`・`IMPL-1114`・`経営層` を含む script は 0 件(templates/00-d0 に 1 件ある語は別の用途。**[読]**)
- 但し書きを足す行の候補:
  1. `aggregate-evidence.mjs` 6896〜6898 行(名の行。末尾に 1 文)
  2. 同 6900 行の「述べられる名が数えない認証情報の共有…」の隣に、同じ形の「述べられる名が読まない記録(7.7 の成果の提示。採用者が確かめる)」の 1 行(この行は既に「数えないもの」を並べる作りで、新しい検査を足さず型が合う)
  3. `scripts/init/generate-profile.mjs` 3763 行・4574 行(PROCESS-PROFILE へ書く「この構成で述べられる名」の行。採用者はここも読む)
- **[未]** 試験の中に「述べられる名の行の文」を固定する場面は無い(`この範囲で述べられる名` を持つ test は 0 件。**[読]**)。文を足しても落ちる試験は無い一方、固定する場面を足すかは別の判断

## A2 旧い頁名「運用メトリクス」

**[読]** 現在の頁名は「計測: 問いと見方」(`src/content/docs/phase6-operation/metrics.md` の title)。残りの全件:

template(採用者が読まないコメント・試験のコメントのみ。6 件):
- `template/scripts/gate/aggregate-evidence.mjs:1421`(コメント)
- `template/scripts/gate/aggregate-evidence.mjs:4860`(コメント)
- `template/scripts/gate/aggregate-evidence.mjs:6925`(コメント)
- `template/scripts/gate/test-defect-stages.mjs:1`(コメント)
- `template/scripts/gate/verification-trace.mjs:383`(コメントの JSDoc)
- (templates/・docs/・.claude/・.github/ には 0 件)

本体(`src/`)の docs 以外:
- `src/data/impl-inventory.yaml:4374`(note「計測の例は手引き(運用メトリクス)にある」)
- `src/data/processes/integrated.yaml:630`(`title: 運用メトリクス`)と 637(同じ項目の description 内)
- `src/data/provision-forms.yaml:162`(`instead:` の文中)
- `src/data/issue-index.tsv:58`(Issue 57 の題。Issue の題そのもので、直さない)

本体の ADR(採用済み。本文は書き換えない決まり。14 ファイルに 43 か所前後): `0059 0072 0073 0074 0079 0081 0092 0094 0095 0098 0102 0137 0159 0286`。0286 は置き換えを宣言した当の ADR。**ADR は対象外が妥当**(新 ADR 以外は書き換えない)。
- `src/content/docs/phase5…/phase6…` などの docs 本文(adr 以外)には 0 件。**[読]**(grep 済み。残りは data と ADR だけ)
- 注意: `processes/integrated.yaml:630` は頁の題として画面に出るデータで、旧い名のまま出る可能性がある(**[未]** 表示までは見ていない)。コメントより優先度が高い

## A3 `/process-change` の緩める手順と 1.7.7

**[読]** 1.7.7 の正本は `src/content/docs/phase4-process-design/overview.md:454`(見出し「1.7.7 値の扱いと、緩める・締める」。小見出し「緩める・締める」が 480 行付近、要求事項は 489〜499 行付近)。読み合わせた見本: `.claude/skills/process-change/SKILL.md`(14・54 行)・`reference/direction.md`・`kinds/settings.md`(15〜32 行)・`kinds/mode.md`(57〜76 行)・`kinds/accountable.md`・`kinds/headcount.md`・`reference/dry-run.md`。

**矛盾は見つからなかった。**
- 「人が理由を付けて決める」: direction.md 9 行(緩める向きは記名と理由を受け取るまで適用しない)と一致
- 「AI の了承を数えない」: accountable.md 102〜105 行(AI の名義を拒否)と一致
- 「実績から自動で緩めない」: settings.md 32 行(カバレッジは導出値が上がると自動で追随=締める向き、下がっても自動で下げない)は 1.7.7 の「仕組みが自動で締めることは妨げない」と整合
- 「強制層の検査・遮断を外す・弱めるは緩める向き」: settings.md 15・20 行と一致
- 留意(矛盾ではない): `kinds/mode.md` の「引き上げと登録の判断点」は引き上げの根拠に自組織の実測値を書かせる。1.7.7 の「実績が良いことだけを理由に緩めない」は**自動の更新**と**理由が実績だけ**を禁じるもので、人が実測を理由に決めることは禁じていない。ただし、見本の手順に「実績だけを理由にしない」の語が無い点は、1.7.7 の推奨(緩める前に見るもの・戻す条件)も含めて見本に無い。70 の「降ろさない」の判断と整合
- **[未]** `reference/dry-run.md` の全文は読んでいない(grep の行のみ)

## B1 第2章 S2「全件必須」と G-6 基準3

**[読]**
- 表: `src/content/docs/phase4-process-design/lifecycle.md:238`(行「判断記録(ADR)| G-3 の判定の対象とした選択 | コア機能は必須 | 全件必須」)。表の見出しは 235 行、直後に 242〜 の「暫定 EV-0149」(反復周期の値)
- G-6 基準3: `src/content/docs/phase4-process-design/gate-criteria.md:1384`(「(コア機能、または判断記録の要否の規則に当たる変更。後者は事業ステージ S1 以降)設計意図の記録が完備」)
- 判断記録の要否の規則: `lifecycle.md:194` 見出し「判断記録の要否の規則」(2.6)
- 食い違い: 表は S2 で「全件必須」、G-6 基準3 が完備を確かめるのはコア機能と規則に当たる変更だけ。#457 コメントの指摘どおり(`gh issue view 457`)
- 1 行足す所: **`lifecycle.md:238` の表の直下(239 行の後。表と 242 行の注意書きの間)**に 1 文。例の形: 「S2 の『全件必須』のうち、G-6 基準3 が完備を確かめるのはコア機能と判断記録の要否の規則に当たる変更である(第4章 G-6)」。表のセルへ書くと表が崩れるので表の外が良い。適用範囲は見出しへ併記する書式(scope-marking)に掛かるかは **[未]**

## B2 IMPL-1050〜1052(既に降りている)

**[読]**
- 定め: `src/content/docs/phase4-process-design/human-ai-boundary.md:589`(IMPL-1050 target=claude-md-resident)・590(IMPL-1051 target=pr-template)・591(IMPL-1052 target=implement-skill)。3 件とも `state=delivered`。台帳 `community/implementation-ledger.md:1040-1042`。ADR-0267 が決定
- 見本の今:
  - 常駐: `template/CLAUDE.md:45`(承認済みの範囲内の作業上の選択は自分で決め PR の本文へ。退けた案と外部の制約に従った選択は理由も書く。所在か退けた案で示す。示せなければ推測。作成側の主張で判定の根拠に数えない)と `template/scripts/gate/claude-md-resident.json:154-156`(CR-015)。`.claude/rules` は無い(`.claude/` は guard.json・hooks・settings.json・skills のみ)
  - PR の様式: `template/.github/PULL_REQUEST_TEMPLATE.md:7`(変更の概要の注記。退けた案と従った制約の所在・推測の旨・作成側の主張・確定後は追記・記録先の既定は PR の本文)。新しい欄は足していない
  - `/implement`: `template/.claude/skills/implement/SKILL.md:70`(記録先は PR の本文。Draft の段階から書き足す。途中のコミットのメッセージだけではスカッシュで残らない)・76(依った先の所在を理由に。確かめていない所在には推測の旨)
- **足りない文**: IMPL-1051 の note にある要素はすべて PR の様式に有る(**[読]** で照合)。足りないのは、PR 本文を既定にする**理由(スカッシュ後に残る)**が様式の注記に無いことだけ(`/implement` にはある)。足すかは任意(新しい義務ではない)
- **[未]** CR-015 の試験(presence)を実行していない

## B3 指示資産の版を運ぶトレーラとスカッシュ

**[読]** 見本が使うトレーラ名は **`Agent-Assets`**(指示資産の版の要約値)と `Agent-Run`(実行の識別子。標準は求めない)。
- 書く側: `template/.githooks/commit-msg`(CLAUDE_CODE_SESSION_ID のあるときだけ `git interpret-trailers --if-exists doNothing --trailer Agent-Run:… --trailer Agent-Assets:…`)、`template/scripts/gate/agent-run-record.mjs`(`assets` 副コマンド)
- 読む側: `template/scripts/gate/aggregate-evidence.mjs:1587`(`git log --format='…%(trailers:key=Agent-Run,valueonly,…)%x09%(trailers:key=Agent-Assets,valueonly,…)…'`)、1611・1626 行(`agentAssets`)、5312 行、7045〜7048 行(保証の開示の行)

**[実行]** スクラッチ `C:/Users/kokor/AppData/Local/Temp/claude/af8b7a3a0b325986/1d1a25ac-dd83-4504-94ed-0a99287f3fa6/scratchpad/b3/r`(空の git リポジトリ。git の実体は手元の版)。feat ブランチに 3 コミット(各 `Agent-Run: sess-N` と `Agent-Assets: sha256:assetN`)を作り、main へ `git merge --squash feat`。
- (a) 既定のメッセージ(`.git/SQUASH_MSG`)には、**トレーラは残る**が、各コミットの本文に**インデントされた引用として**残る(`Squashed commit of the following:` の後、`commit <hash>` ごとに 4 文字下げて `Agent-Run: sess-3` など)
- (b) `git interpret-trailers --parse < .git/SQUASH_MSG` は**空**(拾えない)。そのメッセージでコミットしたあと `git log -1 --format='%(trailers:key=Agent-Assets,valueonly)'` も**空**。つまり集約(上の読む側)は何も拾えない
- 補: PR の本文の末尾の段落に `Agent-Assets: …` を 1 行足し、それをメッセージとしてコミットすると `--parse` も `%(trailers…)` も拾える(`Spec: F-001 / Task-1` と `Agent-Assets: sha256:asset3` の 2 行が末尾の段落)。**[実行]**(ただし GitHub の「PR の題名と本文」設定の挙動は再現していない)
- **[未]** GitHub の画面のスカッシュ(「コミットのメッセージ」を既定にする設定を含む 3 設定)の既定の文は手元で再現できないので確かめていない。EV-0367 の差し替え条件のまま
- 見本の PR の様式に版を書く所は**既に有る形**: `.github/PULL_REQUEST_TEMPLATE.md:144` 「## トレーラ(スカッシュのメッセージの末尾になる。この節を末尾に保つ)」と 148〜149 行の注記(末尾の段落の行がトレーラとして読まれる。Co-Authored-By・Delegated・ADR を足すときもこの段落へ 1 行ずつ)。`Agent-Assets` はこの注記に**名指しされていない**(`Spec` の行だけが置いてある)。集約が読むのは `Agent-Assets` で、これは PR の本文の末尾の段落から引ける形のままである
- 方針(`spec-d19.md`)との対応: 「残らない」(既定のメッセージではトレーラが引用に埋もれる)が観測できた。PR の本文の「トレーラ」節へ寄せる受け皿は既にあり、新しい欄は要らない。**足りないのは、その節の注記に `Agent-Assets` を例として挙げることと、値を人が転記するか機械が写すか**(IMPL-1061 の候補)。機械で写す実装は新しい仕組みになる

## B4 記名・日付の欄と、それを読む検査

### 見本の欄(全件)
**[読]**
- D-0(`template/templates/00-d0-governance.md`): frontmatter 4〜5 行 `approver:`・`approved_at:`(と `last_change_decided_by:`・`approval_scope:`・`next_review:`)、節11 の表 392(承認者)・394(承認日)。ほかの記名は節3・9・13・16 などで、これは「決定者・判定者」の記名(表の行)
- テンプレ8(`08-ai-sla.md`): 220〜224 行 `## 15. 合意` の表「役割 | 氏名 | 日付」
- テンプレ9(`09-safety-risk-assessment.md`): 94〜96 行 `| Hz | 残留 SR | 受容の理由 | 決裁者 | 日付 |`、98〜101 行 `## 承認`「作成者 | 承認者(作成者と別の自然人) | 承認日 | 承認した版」
- テンプレ11(`11-quality-assurance-policy.md`): 21 行「記名(記名者)」・22 行「記名日」・26 行「連署」・30 行「起案者」
- テンプレ12(`12-product-principles.md`): 12 行「記名(技術判断者): <氏名> / 記名日: YYYY-MM-DD」

### 標準側の今の文(所在へ改め済み)
`src/content/docs/phase4-process-design/deliverable-templates.md`:
- D-0: 325 行「承認の記録の所在: …」・260 行(表)
- テンプレ8: 1311〜1317 行「## 15. 合意 / | 役割 | 合意の記録の所在 |」
- テンプレ9: 1919〜1925 行(「決裁の記録の所在」「承認の記録の所在(承認者は作成者と別の自然人) | 承認した版」)
- テンプレ11: 1499 行(「版: v1.0 / 記名の記録の所在: …」)・1501 行(連署の記録の所在)
- テンプレ12: 1637 行「記名(技術判断者): <記名の記録の所在…>」
実装マーク(いずれも `state=undelivered plan=scheduled issue=460`): IMPL-1047(D-0。deliverable-templates.md:594)・1048(テンプレ8。1325)・1049(テンプレ9。1691)・1039(テンプレ11。gate-criteria.md:204)・1040(テンプレ12。205)。IMPL-0453(テンプレ9 の承認の検査。`delivered`、`test-cl-judgment.mjs`)は 1689 行。

### 本体の必須欄 `src/data/template-fields.yaml`
- t9: 865〜870 行。標準側が `'| 作成者 | 承認の記録の所在(承認者は作成者と別の自然人) | 承認した版 |'`、template 側が `'| 作成者 | 承認者(作成者と別の自然人) | 承認日 | 承認した版 |'`。**標準と template の欄名が既にずれており、868 行のコメントが「template 側は旧い欄のまま(IMPL-1049。束 D1 で改める)」と書く**
- t12: 946〜950 行 `記名(技術判断者)`(標準・template とも同名。欄名が両方向で一致している。標準側の文は「所在」を含むが欄の名は同じ)
- t11: 964〜1000 行の `記名者の権限`・`連署` など(標準・template とも同名)。「記名(記名者)」「記名日」は必須欄に載っていない
- D-0: 259〜262 行「11. 承認」は `kind: structure`(節の見出しの存在。`standard: "- 決裁の権限の出所"`)。`approver`・`approved_at` は必須欄に載っていない
- t8: `## 15. 合意` は 841 行(`standard:`)。氏名・日付の列は必須欄の対象でない(**[読]** 841 行付近のみ。全文は未読)

### 読む検査(全件。**[読]**)
| 所在 | 読むもの | 何をしているか |
| --- | --- | --- |
| `scripts/gate/check-d0.mjs:51` | frontmatter の `approver`・`approved_at` ほか | 6 つが空でないこと |
| 同 56〜69 行 | `approver` | **承認が誰のものか**: 表1「体制と運用形態」の決定者の席の責任者(`structureDeciderSeat` と構成の `seats`)の氏名と `approver` が一致するか。`last_change_decided_by` を持つ D-0 では失敗、旧い様式では注意 |
| 同 207 行 | 同上 | 通過時の表示 |
| `scripts/gate/check-g1.mjs:179` | `approved_at` | G-1 前の順序の検査(D-0 の承認日 ≤ 節16 の判定日 ≤ 様式 09 の承認日 ≤ 企画書の最後のコミット日。157〜199 行) |
| 同 44 行 | 企画書の frontmatter の `approver` という文言(エラー文のみ) | 企画書側。D-0 とは別 |
| `scripts/init/generate-profile.mjs:6981〜7001` | `approver`・`approved_at`・`last_change_decided_by` | **書く側**。変化点で版を上げるとき、`approver` を構成の決定者の席の責任者の氏名に固定、`approved_at` を変化点の日付に |
| `scripts/gate/test-brief-estimates.mjs:127〜128` | fixture の frontmatter | 試験の入力(`approver: 承認 花子`・`approved_at: ${approved}`)。欄名を変えると fixture も直す |
| `.claude/skills/process-change/reference/input.md:45` | `approver`・`approved_at` | 説明(変化点の入力 `d0Version` の項) |
| `scripts/gate/cl-judgment.mjs:591〜618` | テンプレ9「承認」の行 | 承認者が記入・作成者と別の名簿の人・AI の名義でない・承認日が YYYY-MM-DD・承認した版が記入。`check-g1.mjs:213` 以降が呼ぶ(IMPL-0453) |
| `scripts/gate/org-assurance.mjs:412〜413, 449〜452, 484` | テンプレ11 の「記名」「記名日」 | 記名者が AI の名義でない・名簿の人か(`checkRoster:false`)・記名日が実在の日・判定日より後でない。**484 行: 層1 の記名者が事業決裁者と同一人物か(`signerIsBizApprover`。成立条件5 の前提)** |
| 同 413・419・459〜470 行 | 連署 | 連署の欄の存在・氏名と日付・AI の名義 |
| `scripts/gate/aggregate-evidence.mjs:5903`・`org-assurance.mjs:516〜537, 1004, 1716` | 受容者・解除の判定者の記名 | `checkAuthority`(席の責任者と同一人物か) |
| テンプレ8 の `## 15`・テンプレ12 の記名 | — | **読む検査は見つからなかった**(`ai-sla` を読むのは `config.mjs:1743〜1769` の価値責任者の行と `aggregate-evidence.mjs:3169` だけ。**[読]** grep 済み)。`principles` を読む script も 0 件 |

### 検査は承認が誰のものかを今どこから読んでいるか(必ず書く点)
1. **D-0**: `approver`(frontmatter の自己申告の氏名)を、**構成 `process.config.json` の決定者の席の責任者**と突き合わせる。構成が正で、frontmatter はそれと一致させた写し。欄を外しても「承認権限者は誰か」は構成から導けるが、**`check-d0` の `approver` と構成の一致検査(56〜69 行)は読む相手を失う**。欄を所在へ改めるなら、(a) 一致検査を所在の参照(PR の承認など)の承認者へ置き換えるか、(b) 検査を外すか、を決める必要がある。検査自体は「失敗」が弱い(`last_change_decided_by` を持つ D-0 のみ失敗、旧い様式は注意)ので、外した場合の弱まりは限定的だが、**D-0 の承認日(`approved_at`)は `check-g1` の順序検査の入力で、外すと順序の検査が `unknown` へ落ちる**(`check-g1.mjs:179, 182`。「確かめていない」表示になる。止めはしない可能性が高いが **[未]** 実行していない)
2. **テンプレ9**: 承認者・承認日の欄を `cl-judgment` が読み、**作成者と別人であること(段1の独立)を氏名の突合で確かめている**。所在へ改めると、作成者と承認者が別人かの検査を、所在の参照の先(PR の承認者・決裁の記録の承認者)から取る必要がある。見本の検査は PR のレビューを読む機構(`introducedBacking`・`formAttribution`)を既に持つので、新設でなく既存機構の接続になる見込み(**[未]** 接続できるかは未実行)
3. **テンプレ11**: 記名者の氏名を `org-assurance.mjs:484` が事業決裁者と同一人物かで比べる。**欄を所在へ改めると、この比較の入力が氏名から消える**。保証の主張の成立条件5(記名者と事業決裁者が別人)に直接効く。ここが最も弱まりやすい
4. **テンプレ8・12**: 読む検査なし。欄を改めても検査は弱まらない(ただし `template-fields.yaml` の必須欄は t12 の「記名(技術判断者)」が名で一致しているので、欄名を変えるなら両側を同時に)

## B5 IMPL-1037・1038・1041〜1044 と見本

**[読]** 定め(すべて `state=undelivered plan=scheduled issue=460`):
- IMPL-1037 `deliverable-templates.md:87`(D-0 に決裁の仕組みの申告の表)
- IMPL-1038 `gate-criteria.md:203`(テンプレ4 の冒頭の記述)
- IMPL-1041 `gate-criteria.md:206`(集約: 所在の参照の存在・形・申請の種別と D-0 の対応表の一致・確認者の条件・宣言行・効力の日)
- IMPL-1042 `gate-criteria.md:1999`(集約: 帰属の裏づけ 4 区分の件数と抜き取りの実施日)
- IMPL-1043 `gate-criteria.md:71`(PR の検査の経路)
- IMPL-1044 `gate-criteria.md:457`(`/gate` の手引き)

70 は「1041・1043・1044 は ADR-0278 で見本の作りになった [写]」と書くが、**マークは今も undelivered のまま**で、標準側は「準拠テンプレートは降ろしていない」と書く。見本の側に決裁の仕組みの語を探した: `template/` の `templates/`・`.claude/`・`scripts/gate/*.mjs`(試験を除く)・`docs/`・`README.md`・`CLAUDE.md` に「決裁の仕組み」は **0 件**。

**「会社の決裁の仕組みの記録を使える」ことが今の様式の文で読めるか → 読めない。** 読めない所:
- `template/templates/04-gate-record.md:3〜5`: 受け皿を「記録用ブランチ `records` の様式」と「判定者本人のレビューの本文」の 2 つとして書く。標準(`gate-criteria.md:144`)は、G-1・G-7・G-8・SG と PR でない例外承認・停止の解除の受け皿を「性質を満たす組織の決裁の仕組みの記録。その仕組みが無い場合に限り、判定記録(様式)」とする。**様式の冒頭は「その仕組みが無い場合の受け皿」と読めない**
- `template/.claude/skills/gate/SKILL.md:12`(原則1)「媒体は 2 つに限る」(判定者本人のレビューの本文と、様式)。標準が認める 3 つ目(組織の決裁の仕組みの記録)を**「限る」で否定している**。これは見本の記述が標準より狭い所で、矛盾に近い
- 同 `SKILL.md:49〜58`(手順3 の「受け皿は 2 つです」)
- D-0 に申告の表(IMPL-1037)・保証の開示に 4 区分の件数(IMPL-1042)は無い。方針(`spec-d19.md` B5: 新しい表・件数・区分を足さない)に従うなら、**足すのは文だけ**: 04 の冒頭 2 文と `/gate` の 1 文
- 集約側: 「帰属の裏づけ」の語は `aggregate-evidence.mjs:980・3973` に有る(様式の帰属。ホスティングの記録で確かめる)。「照合なし」の語は 0 件(**[読]**)
- **[未]** 見本が決裁の仕組みの記録を**機械で**受ける経路が一切無いこと(`gate-g5`・集約の双方)は、grep の範囲での確認。実行はしていない

## B6 `check-pr.mjs` の 20 件の切り捨て

**[読]** `.slice(0, 20)` の全件(5 か所): `template/scripts/gate/check-pr.mjs`
- 3318 行 skips(追加行の skip・only・todo)
- 3320 行 xfails(落ちることを期待する印)
- 3322 行 removedAssertions(削除行のアサーション)
- 3324 行 pairs(同じ塊の中の期待値の改め)
- 3369 行 `ia.treeForms`(指示資産のディレクトリの木の図の形。「検証を弱める変更」ではなく指示資産の節)
- 出す関数は `renderG6Material`(3305〜)。各項目の見出し行は `… : ${w.skips.length} 件` と**総数は出す**(20 件を超えても総数は見える)が、**「省略した」旨の表示は 5 か所とも無い**
- 比較: 同じ関数の未完了の語(`incompleteMarks`)は、`opts.incompleteMax` を渡すと件数を切り、**「省いた件数: N 件(ジョブの要約の大きさの上限のため。全件は … にある)」を出す**(3340〜3341 行)。直し方の型は同じ関数内に既にある
- PR 本文の長さの上限を扱う処理: **PR の本文には出さない**。出力先は (1) ジョブの要約(`GITHUB_STEP_SUMMARY`。`SUMMARY_LIMIT_BYTES = 900 * 1024`、3377 行。超えると未完了の語だけ 200 件で切る。3497 行)、(2) PR のコメント(`upsertComment`、3392〜。長さの切り詰めは**無い**。GitHub のコメントの上限(65,536 文字)で失敗すると `warn('既存のテストの変更の一覧を PR へ出せませんでした(…)。ジョブの要約に出しています')`、3506 行。**[読]**)。「PR 本文」という上限は該当しない
- `test-check-pr.mjs` の今の場面: 切り捨てを照らす場面は未完了の語に限る。**542〜558 行付近: 25 件を全件出す(`shown === 25`)・`incompleteMax: 10` で 10 行 + 「省いた件数: 15 件」+ 所在**。skips・xfails・removedAssertions・pairs・treeForms に **21 件以上の場面は無い**(`W(r).skips.length === 2` など小さい数だけ。**[読]**)
- **試験の実行**: `node template/scripts/gate/test-check-pr.mjs` を 120 秒の上限で流したが、完了しなかった(バックグラウンドへ移行)。**[未]** 今の結果の要約 1 行は得られていない。本文末の「追記」に結果を書く(得られた場合)

## B7 「正本は Co-Authored-By・Agent-Run」の文と IMPL-1062

**[読]**
- 見本: `template/.github/PULL_REQUEST_TEMPLATE.md:24〜26`(「## AI 関与範囲 / - 正本はコミットのトレーラ `Co-Authored-By`・`Agent-Run`。この欄への導出は未実装。人は記入しない」)
- **見本にもう 1 か所ある**: `template/.github/workflows/ship-evidence.yml:328`(`printf '## AI 関与範囲\n\n- 正本はコミットのトレーラ Co-Authored-By・Agent-Run です(この欄への導出は未実装。ワークフローの機械の複製)\n\n'`)。出荷の複製 PR の本文を機械が書く文なので、PR の様式を直すときに同時に直す
- 本体 `src/content/docs/phase5-implementation/pr-workflow.md`: 72 行(様式の写し)・94 行(「「AI 関与範囲」欄は…トレーラが正本である。…実装マーク IMPL-1062」)・105 行(表の「AI 関与範囲 | 自動 | コミットのトレーラ、エージェントの実行記録」)
- IMPL-1062: `src/content/docs/phase4-process-design/human-ai-boundary.md:1226`(`target=pr-template state=undelivered plan=scheduled issue=464 review=2027-05`)。台帳 `community/implementation-ledger.md:144` と 1052。`src/data/impl-inventory.yaml:2963`
- ADR-0279(AI の名・実行の識別子を求めない)で導出の元が標準の要求でなくなった、との 70 の読みは、`agent-run-record.mjs:1` の「標準は実行の識別子を求めない」と一致(**[読]**)

## B8a・B8b 採用者が読む文の ADR 番号

### 方針と除いたもの
除外(採用者自身の ADR を指す。標準の ADR ではない): `templates/02-adr.md`(全体)・`.claude/skills/adr-write/**`・`docs/adr/`(見本に無し。`docs/` は README.md と `gates/` のみ)。**加えて、採用者の ADR の例示の番号**(標準の ADR ではなく、例文): `templates/03-debt-ledger.md:10`(ADR-0004)・`templates/g2-sample-gate-record.md:35`(ADR-0003)・`.claude/skills/gate/reference/recording.md:52`(ADR-012)・`.claude/skills/process-init/SKILL.md:273`(ADR-001)・`templates/02-adr.md:16`。除いた理由は、読者が自分の ADR の番号の書き方を学ぶ例だから。
検出: `ADR-?[0-9]{3,4}`(B8a は grep。B8b は node の走査。**限界**: 複数行の template literal の中の行は行頭の記号で判定するため、コメントと文字列を取り違える行がありうる。**[未]** 全行の目視はしていない)。

### (a) md と yml(標準の ADR 番号を指す全件)
**.md(様式・スキル・docs・README。32 か所前後)**
- `template/README.md`: 50, 392, 438, 500, 516(ADR 無しなら除外。**[未]** 516 は番号を含むか要確認), 613, 682, 699, 704, 714, 718, 732, 733, 737, 739, 768, 772, 783, 815, 817, 865, 870 ほか(計 27 行が一致。上の grep の出力が全件。README は更新履歴の節を持ち、番号が多い)
- `template/templates/00-d0-governance.md`: 113, 170, 206, 262, 263, 478
- `template/templates/04-gate-record.md`: 26
- `template/.claude/skills/gate/gates/G-1.md:26`・`G-2.md:41`・`G-3.md:52`・`G-4.md:23`・`G-6.md:20, 51`・`G-7.md:42`・`SG.md:23`
- `template/.claude/skills/gate/reference/recording.md:20, 69, 88, 175`
- `template/.claude/skills/gate/reference/exception-paths.md:30, 43, 51, 52`
- `template/.claude/skills/artifact/artifacts/06-project-brief.md:21`・`adoption-trial.md:36`
- `template/.claude/skills/pit/reference/boundaries.md:83`・`handoff.md:124`
- `template/.claude/skills/process-change/kinds/mode.md:75`・`performer.md:61`
- `template/.claude/skills/implement/reference/commit.md:8`(本文は `Spec:` の説明。番号は例示かもしれない。**[未]** 要読)
- `template/.claude/skills/graft/SKILL.md:34`
- `template/.github/PULL_REQUEST_TEMPLATE.md:128`(ADR-0023)
- `template/.github/rulesets/README.md`: 33, 53, 76, 80, 146

**.yml(`.github/workflows/`。すべて `#` のコメントの行で、採用者の画面に出る文字列ではない)**: `gate-g5.yml`(33 行)・`ship-evidence.yml`(10)・`record-copy.yml`(8)・`review-queue-control.yml`(2)・`pre-review.yml`・`pre-review-responded.yml`・`gate-g5-push.yml`・`gate-g5-base.yml`・`gate-entry.yml`・`flow-observation.yml`・`ai-review.yml` が各 1。全行の位置は `.github/workflows/` で `grep -n "ADR-"` した結果と同じ(`gate-g5.yml` 13, 24, 33, 103, 109, 118, 122, 124, 131, 133, 135, 165, 167, 202, 211, 219, 222, 226, 228, 233, 236, 238, 241, 244, 252, 415, 431, 486, 519, 559, 594, 611, 631。`ship-evidence.yml` 20, 34, 120, 134, 163, 220, 273, 286, 510, 525。`record-copy.yml` 1, 8, 41, 56, 118, 129, 238, 290)。**yml のコメントは採用者が読む文ではないので、B8a の対象にするかは議長の判断**(70 の定義は md と yml を含めたが、コメントは 8b の「コメントだけ」と同じ扱いが自然)

件数: md 系の行 約 95、yml のコメント 約 65(grep の行数の合計 127)。**70 の「39 か所・25 ファイル」とは対象の範囲が違う**(70 は README と rulesets と yml を含めなかったと読める。**[未]** 70 の数え方は未確認)。

### (b) スクリプトの出力の文字列(コメント行を除く。36 行)
走査: `scripts/**`・`.claude/hooks/**` の 154 ファイル。ADR 番号を持つファイル 103。コメントだけの行(試験を除く)407 行・試験の行 258 行は件数のみ。出力の文字列の候補 **36 行**:

| 所在(行) | 番号 | 出力の種別 | 同じ番号を含む試験 |
| --- | --- | --- | --- |
| `gate/adoption-trial.mjs:1989` | 0115 | 表の値の文(確かめていない旨) | `test-base-judge-workflow.mjs`・`test-control-approval.mjs`・`test-env-check.mjs` |
| `gate/check-g1.mjs:135` | 0091 | G-1 の失敗の文 | (不明。0091 は `test-customer-voice.mjs`) |
| `gate/check-pr.mjs:2022` | 0200 | PR の注意の文 | `test-check-pr.mjs` |
| 同 2244 | 0058 | 区分の下限の理由(PR へ出る) | `test-check-pr.mjs` |
| 同 2655 | 0108 | 名簿の識別子の案内の文 | `test-check-pr.mjs` ほか 4 試験 |
| `gate/cl-judgment.mjs:384, 387, 389` | 0171 | G-1 前の導出の食い違いの文 | `test-cl-judgment.mjs` |
| 同 558, 560 | 0113 | 旧い構成の扱いの文 | `test-cl-judgment.mjs` |
| `gate/config.mjs:225` | 0165 | `STATEMENT_FACTS_NOTE`(**集約の「適用の表明に併記する事項」の行の末尾。A1 の実行出力に出ている**) | `test-edition-end.mjs`・`test-g5-missing.mjs` |
| 同 1577 | 0067, 0088 | 承認数の上回りの文 | `test-roster-rules.mjs` ほか |
| 同 1822, 1823 | 0028 | 出荷できない理由の文 | (見つからず。**[未]**) |
| `gate/customer-voice.mjs:45, 48, 49` | 0091 | D-0 節3 の欠落の失敗の文 | `test-customer-voice.mjs` |
| `gate/dependency-diff.mjs:47` | 0151 | 依存の導入の理由の文 | `test-license-scan.mjs` ほか |
| `gate/exception-expiry.mjs:317, 323` | 0153, 0243 | 例外承認の注意の文 | `test-exception-expiry.mjs`・`test-adapter.mjs` |
| `gate/flow-observation.mjs:156` | 0173 | 通知の log | (見つからず) |
| `gate/next.mjs:1567, 1751` | 0057, 0173 | `/pit` の表示・算定できない理由 | (見つからず) |
| `gate/stack-coverage.mjs:119` | 0121 | 構成の制約の文 | `test-stack-coverage.mjs`・`test-init-g5.mjs`・`test-check-pr.mjs` |
| `gate/verify-gate-contract.mjs:442, 447, 744, 748` | 0088, 0085 | 契約検査の文 | `test-adoption.mjs`・`test-env-check.mjs` |
| `init/generate-profile.mjs:298, 521, 573, 3769, 4482, 4880, 6691, 7296` | 0067, 0028, 0029, 0147/0165, 0053/0078, 0124, 0054, 0050 | PROCESS-PROFILE.md へ書く文・初期化の log | `test-init-g5.mjs`(0050) ほか(多くは見つからず。**[未]**) |

- `.claude/hooks/guard-bash.mjs`・`guard-write.mjs` は、番号が**コメントだけ**(出力の文字列には無い)。70 の「`guard-*.mjs` の出力も同じ [確: 番号あり]」は、コメントの番号であって出力ではない。**[読]**(`guard-bash.mjs:4`・`guard-write.mjs:12, 214`)
- 試験の列は「同じ番号の文字列を含む試験のファイル」で、**アサーションで文字列を照らしているかは [未]**(コメントだけの言及のこともある)。直す前に各試験の該当行を読む必要がある
- 文字列の番号を外す場合、表示の出所を示す `source: 'ADR-0028(未達と省略の区別)'`(`generate-profile.mjs:521`)・`source: '第3章 3.5.2 / ADR-0029'`(573)は、**PROCESS-PROFILE.md の「出所」欄に出る**と読める(**[未]** 実出力は見ていない)

## B9 #469 の切り替えの箇条

**[読]**
- 本文: `src/content/docs/phase4-process-design/human-ai-boundary.md:605`(「本番へ入っている変更を利用者へ届くようにする操作(届く先を広げる操作を含む)は、変更として扱う。その区分は…最も高いもの…操作ごとの区分の確定の記名と判定記録は求めない。…操作の前に…人の確認と出荷の承認(5.4.3 の不変条件2)を経ていなければならない。…届く先を狭める・止める操作は待たせない」)
- 実装マーク: **IMPL-1112**(同 609 行。`target=claude-md-resident state=undelivered check=manual plan=scheduled issue=474 review=2027-03`。note「準拠テンプレートは切り替えの仕組みを持たず、CLAUDE.md にもこの旨の行が無い」)。関連: IMPL-0985(gate-criteria.md:2145。`plan=adopter`)・IMPL-1111(同 1664。取り込みが本番を直接起動する構成。`plan=adopter`)・IMPL-1113(roles-responsibilities.md:1054。区分の常駐の行は採用者が置く)
- 見本の今: 常駐の規則 `template/CLAUDE.md` に、**切り替えを変更として扱う旨の語は無い**(「届く」「切り替え」「本番に入って」で grep。`CLAUDE.md:36` が「取り消せない操作」の (c)、`:113` が「出荷の承認は人の記名で行う」)。`template/.claude/skills/gate/gates/G-6.md` にも無い。`scripts/gate/claude-md-resident.json` にも無い
- 足す所: `template/CLAUDE.md:36`(取り消せない操作の (c) の隣)か `:113`(出荷の承認の箇条の直後)。同じ文を `claude-md-resident.json` の核へ置く(CR- の新しい項目か既存の CR の追記。**[未]** json の構造は読んでいない)。`G-6.md` は取り込み前の確認の手引きで、切り替えは出荷の承認(G-8)側の話。**G-6.md には足さず、`gates/G-8.md` が既にあるかを確かめるのが先**(**[未]** G-8.md は読んでいない)
- 方針(`70`): 新しい検査・手段の指定は足さない。IMPL-1112 の `plan=scheduled` を実装後に `delivered` へ。台帳は再生成

## B10 出荷の前の確認と本番直結の構成

**[読]**
- 「出荷の前の確認」は、見本では**取り込む前に人が読む範囲の外の変更を、取り込んだ後(出荷判定の前)に読む形**を指す(S2・CL0・標準の品質・委任なしの構成。`G-6.md:74〜`)。判定は `aggregate-evidence.mjs:2756〜2790`(`deferredReviewOf`)
- **取り込みが本番への反映を直接起動する構成は、範囲の外にしない(=取り込む前にすべて読む)実装が既にある**: 2761 行のコメント、2775 行(`deployWorkflowsOf(parentTracked, …)`)、2788 行(`preRead: hits.length > 0 || deploy.length > 0`)。PR の側の同じ関数は `check-pr.mjs:1524`(`deployWorkflowsOf`)・2321 行
- 採用者が読む説明: `template/.claude/skills/gate/gates/G-6.md:78`(「準拠テンプレートは、取り込みが本番への反映を直接起動する構成では、この形を使わない(標準はこの構成でも、取り込んだ時点で出荷にならない変更に限り、区分の下限の規則の条件つきで使えるとするが、準拠テンプレートはその条件を実装していない)。取り込む前にすべての変更を読む。…」)。IMPL-1111 の note と一致
- `.github/workflows/ship-evidence.yml` に「出荷の前の確認」の語は **無い**(grep 0 件)。同ワークフローは出荷の証跡を集約する側で、確認の時点は決めない。70 が挙げた `ship-evidence.yml` は、時点の判断の場所ではない
- 「標準の求めより早い時点で確かめる例である」と 1 文置く所: **`G-6.md:78` の同じ箇条の末尾**(既に「この形を使わない…取り込む前にすべての変更を読む」と書いてあり、1 文を足せる)。補助として `aggregate-evidence.mjs:2761` のコメントと `check-pr.mjs:1524` の JSDoc(採用者向けではない)
- 方針 B10(厳しい側を例として残す・条件分岐を足さない)は**今の作りと一致**。足すのは 1 文だけ

## C2 注入の記録が無いときの表示

**[読]** `seeded-error-scan.mjs` は**検出能力の「未測定」を出さない**(標識の残存の走査。出す文: `STATEMENT_FAILED`「走査が成立していない(理由は failures)」(30 行)・`LEDGER_OFF`「台帳と照合していない」(32 行)・`limits`(92 行。「標識の残存がないことだけを示す」)・`走査: … 。${record.statement ?? '走査できていない'}`(177 行)。`PR_MARKER_HINT`(35 行))。

「未測定」を出すのは `aggregate-evidence.mjs`:
- `UNMEASURED = '未測定'`(4168)
- AI の層・人の層の値: 5190〜5194, 5198〜5200。注入の記録が無いとき**「未測定(欠陥注入の記録がない。この見本は欠陥注入の記録だけを読む。ほかの方法で確かめた結果は読み取らない)」**(5194・5200)
- 失効・条件未確認・目隠し不成立の各値(5190〜5193, 5199)
- 保証の開示の項目6 の注記: 6999 行「測定の記録の出所: …。見本は欠陥注入の記録だけを読み、ほかの方法で確かめた結果は読み取りません。「未測定」は、見本がその結果を読めないことを示す表示で、確かめていないという意味ではありません」
- その他: 5608・5806・6927・6928(「確定した欠陥の検出工程: 未測定(…)」)・6965・7018・7334(カバレッジ)
- `next.mjs:1580, 1589`(失効の説明)・`adoption-trial.mjs:1100`(`**未測定**(目隠しを確かめられない)`)・`unrun-streak.mjs`(前置き一致で数える。語を変えると**継続の数え方が変わる**: 15 行 `startsWith('未測定')`)
- `org-assurance.mjs:223, 431`: 層1 の印 `[未測定]` は**標準の語**(条件の印)

方針(「確かめていない」と読める言い方をやめる)に対し、**値が「未測定(…)」で始まる点は、`unrun-streak.mjs` の前置き一致と層1 の印 `[未測定]` に結ばれている**ので、値の頭の語を変えると継続の数え方と条件の照合が変わる。直すなら括弧の中の文だけ。表示の「ほかの方法で確かめた結果は読み取らない」は既にある。**足りない点は、6999 行の説明が項目6 の本文にしか無く、値の行(5194・5200)の括弧が「記録がない」で始まり、読み手には「確かめていない」と読める余地が残ること**。**[未]** 実出力での見え方は流していない

## C3 `template/README.md` の冒頭 30 行

**[読]** 全文は上の読みで確認(1〜30 行)。要点:
- 1 行目: `# ピットイン方式 準拠テンプレート`
- 3 行目: 「ピットイン方式(…)に沿って開発するためのプロジェクトテンプレートです」(**「実装の一例で、使うだけでは標準に従ったことにならない」の表示は無い**)
- 5 行目: 引用「マシンは人間より速い。それでも、決められた場所では必ず人間が触る。」
- 7 行目: F1 のピット作業の比喩
- 11 行目: `## 始め方`(5 手順。1 は Use this template、2 は Claude Code で開く、3 は `/pit`、4 は `/process-init`、5 は人の判断待ち)
- 22 行目: 「以下は、各段階の中身の説明です。」・24 行目 `## まず何をするか`・26 行目 `### 1. このテンプレートからリポジトリを作る`
- 表示を置く所: **3 行目の直後(4 行目)**か、5 行目の引用の後。現在は 4 行目が空行

## C5 IMPL-0492・1063・1096

**[読]**
- **IMPL-0492**(`human-ai-boundary.md:564`。`target=ai-review-workflow state=undelivered check=machine plan=adopter decision=ADR-0284`): 入力の記録を、抜き取りの監査の時点まで取り出せる状態で残すこと。保管の置き場と期間は採用者に依る。「実装の例に実装は無い」。**見本の今**: `template/.github/workflows/ai-review.yml:144〜165` が `scripts/gate/ai-review-record.mjs inputs` で `inputs.json` を作り、`actions/upload-artifact@v4`(`retention-days: 90`)で上げる。コメント 157〜158 行が「四半期の抜き取りまで残ることは、この手順では保証しない(記録の保持は IMPL-0492)」と書く。**つまり入力の記録の成果物は有るが、保持が 90 日まで(監査の時点まで残る保証が無い)**。標準側の note の「実装は無い」は、保持の点に限ればそのとおり。**無いもの: 90 日を超える保持**
- **IMPL-1063**(同 382 行。`target=delegation-workflow state=delivered check=manual`): 実機で未確認(注記の PR での見え方、記録用ブランチの読み取り)。**delivered だが「実機で未確認」の表示付き**(C4 の 7 件に含まれる)。何が無いか: 実機の確認
- **IMPL-1096**(同 787 行。`target=evidence-aggregation state=undelivered check=machine plan=adopter decision=ADR-0284`): 適用の表明に、未達のゲートの名と、記録の欠落の一覧の所在を併記すること。**見本の今**: `config.mjs:226` の `statementFactsLine` は未達のゲートの**件数**と記録の欠落の**件数**を出す(`未達のゲート 0 件。記録の欠落など(集約の欠落の一覧) 10 件`。A1 の実行出力)。**名**は `aggregate-evidence.mjs` の別の行(「未達のゲート: …」。節5)に有る(1 行にまとまっていない)。**無いもの: 併記の行の中の未達のゲートの名と、欠落の一覧の所在の指示**(「集約の欠落の一覧」と言うだけで、どのファイルかは示さない)
- 方針(`spec-d19.md`): 1 件ずつ要否を問う。上の「無いもの」を、採用者が「要る」と言えるかは**議長・会議体の判断**

## C6 IMPL-1045 と試行前チェックリスト

**[読]**
- 定め: `src/content/docs/phase4-process-design/gate-criteria.md:1641`(`target=trial-checklist state=undelivered check=judge plan=adopter decision=ADR-0284`)。note「既存規程が出荷判定者の署名の意味を定める組織で、案件を始める前に、その条項を G-7 へ置き換え、置き換えた文書を記録すること。…実装の例の試行前チェックリストは、この記録の行を持たない」
- 見本: `template/templates/trial-checklist.md`(全文を読んだわけではない。1〜30 行と grep)。「署名の意味」「出荷判定者の署名」で 0 件。前提条件の節(20〜24 行)に「既存規程の免除を要する場合、サンドボックス申請が承認され、免除の期限が記録されている」はあるが、署名の意味の置き換えの行は無い。免除の表(45 行付近: 免除する既存規程の条項・免除の期限・承認の記録の所在・延長の決定)にも無い。**確認済み: 見本に該当の行は無い**(70 の「未確認」を解消)
- 70 の C6「見本に行を足す予定は外す」と整合する(note が既に「実装の例の…行を持たない」と明記)。残る作業は、マークの `plan=adopter` の維持か、`state=undelivered` を外すかの判断のみ

## 第8章の「統制を弱める向き」の語

**[読]** 70 が「2 か所」とした箇所を grep した結果(本文。ADR を除く):
1. `src/content/docs/phase4-process-design/tailoring-guide.md:845`(表の行 8「決定の記録の所在と見直しの期日 | 統制を弱める向きの決定の記録の所在(既存の決定者の記名と理由)と、次に見直す日」)
2. (tailoring-guide.md には**これ 1 か所だけ**。2 か所目は他の章: `deliverable-templates.md:1039`(第6章。「統制を弱める向きの決定の記録の所在と、次に見直す日」)と `human-ai-boundary.md:1201`(第5章。「減らす向きは、統制を弱める向きとして、…」)。第8章に限れば 1 か所。**spec-d19 の「2 か所」は、第8章(845)と、845 の写しである第6章(1039)を指す可能性がある。[未] 確定は議長へ**)
- 1.7.7 が使う語: 「**緩める**」「**緩める向き**」。`overview.md:487`(定義: 「**緩める**は、人の確かめを軽くすること」)、`overview.md` 全体で「緩める向き」6 回。**「弱める」は 1.7.7 の動詞でなく、「統制を弱めない値」(467 行)の形で別の意味(値が統制を弱めるかどうか)に使われている**。置き換えるなら 845 は「統制を緩める向きの決定の記録の所在…」。意味は変わらない
- tailoring-guide.md の他の「緩める向き」は 84・91・94・95・104・105・109・111・144・574・576 などで、1.7.7 の語と揃っている

## 追記: B6 の試験の実行結果

**[実行]** `node template/scripts/gate/test-check-pr.mjs` は完了した(120 秒を超えた。本体の作業ツリーの template で実行。終了コード 0)。要約 1 行: 「PR の検査の試験: 324 場面と付随の確認が、期待と一致しました」。上の B6 の「完了しなかった」は、前景の上限に達してバックグラウンドへ移っただけで、結果は上のとおり全件一致。

## 確かめていないこと(まとめ)
- A1: 「適合の主張」が出る構成の実行(空の構成では欠落が 10 件以上出て必ず「適用の表明」になる)
- B3: GitHub の画面のスカッシュの既定の文
- B4: 欄を所在へ改めた後の検査の組み替え(設計案の実行はしていない。B4 の「弱まる所」は読みによる)
- B8: 試験が各文字列をアサーションで照らしているか(行を読んでいない)・走査の取り違え
- B9: `gates/G-8.md`・`claude-md-resident.json` の中身
- 全体: `graphify query` は使っていない(フックの助言は出たが、今回の問いは行番号が明確で、grep と Read で足りたため)
