# 束 D19 実装 2b(論点 2・3・4・6・8。template の中だけ)

template のコミット(`origin/main` の上に 5 件。bundle: `E:/Github/process-compass/tmp/474/d19-tpl.bundle`)

| # | コミット | 論点 |
|---|---|---|
| 1 | 6fa475c | 2 水準の宣言を外す |
| 2 | 6b5d7fd | 3 氏名・日付の欄 3 か所 |
| 3 | e4b7981 | 4 受け皿の文 |
| 4 | 51dfa50 | 6 値の行・README |
| 5 | 537d4fa | 8 外へ渡す開示(試験のみ) |

## 項目 1(論点 2)水準の宣言を外す

- **外したもの**: `config.mjs` の `ASSURANCE_LEVELS`・`assuranceOf`・`DAY_RE`。`sizeLimitsOf` は「正の整数だけ読み、それ以外(null を含む)は既定値」。読まなかった鍵を `ignored` に返す。`check-pr.mjs` の `effectiveSizeLimits` は `(cfg)` だけを受け、null 分岐・`nullApplied`・`assurance` の結果欄・通知の文(担保水準の宣言が成立しない・根拠が実在する・基準なしの定型文 `ASSURANCE_CONTENT_UNCHECKED`)・使われなくなった import を削った。`generate-profile.mjs` は、入力の `task.maxChanged*` の null と `task.assurance` を拒否(「書かずに、既定値で判定する」の 1 文)、差分の向きの水準の節を削除、構成へ `task.assurance` を書かない。手引き 3 本(`process-change/kinds/settings.md`・`gate/gates/G-5.md`・`implement/reference/task-size.md`)から水準の語と節を削除し、「null と task.assurance は読まず既定値で判定する。上げるのは緩める向き」を 1 か所に書いた。
- **残した**: `assurance-period.yml`・`period-needed.mjs`・`test-assurance-period.mjs`、`ev.assurance`、AI 自律レベル。
- **構成に残っていたときの表示**(黙って無視しない): (a) PR の検査の通知に「task.maxChanged… の null(基準なし)は読まない。既定値(400 行・15 ファイル)で判定する」「task.assurance(水準の宣言)は読まない」(`effectiveSizeLimits` の notes)。(b) `/process-change` が既存の構成を引き継ぐとき、`[較正引き継ぎ] ... 読まず、既定値で判定します` と `task.assurance ... 引き継ぎません` を出し、構成からは外す。
- **試験**: `test-check-pr.mjs` の水準・null の 5 場面を 3 場面へ(task.assurance が残る・null と L2 宣言が残る R3 コア外で `size:over` と区分の下限 R2 が出る・null は R2 でも既定値)。`test-adoption.mjs` に引き継ぎの表示の 1 場面、`test-loosening-decider.mjs` に入力の拒否の 2 場面。
- **試験の結果**: `test-check-pr.mjs` は変更の前 330 場面 ok、後 328 場面 ok(場面名の差分は上の 5 → 3 だけ。ほかの場面は名も結果も一致。変更の前後の出力を `diff`)。`test-adoption` 124・`test-loosening-decider`・`test-init-g5`・`test-size-observation` 19・`test-check-delegation` 83・`test-delegation-wiring` 27・`test-control-approval` 74・`test-roster-rules` 237・`test-edition-end` 109 すべて通過。
- **安全の確かめ(変更の前と同じに働く)**: 変更の前後で `test-check-pr.mjs` の次の場面が名・結果とも一致した。
  - 規模の超過が区分の下限を上げる: 「基準値を超え、区分が R2 で確定者がいる → … size:over と R2 の下限が出る」「ファイル数の基準値を超える(1 行ずつ 16 ファイル)→ size:over。R2 なら通る」「ファイル数の基準値を超え、区分が R3 のまま」(失敗)「別集計の抜け道: テスト・fixture が基準行数の 5 倍を超えたら size:over(R3 のままなら失敗)」「文書の置き場に置いたコード(docs/ の .js)は製品として数える」ほか。
  - 承認の数と独立の検査・自己承認の拒否: `test-check-pr.mjs` の「承認者の数: 独立した人の承認 1 名 / 要求 2 名 → 警告」ほか承認系の全場面、`test-roster-rules` 237 件、`test-control-approval` 74 件。
  - 委任の規模の条件: `test-check-delegation` 83 件。委任は `config.mjs` で `task.maxChanged*` を直接読み、水準を読まない(試験で確認)。マージ済みの判定(`measureCommitSize`)の「null(基準なし)は読まず、既定値で判定する」(旧名「…L2 の宣言が無ければ既定値で判定する」。結果は同じ)。
  - 追加した「null と L2 宣言が残る R3 コア外の 450 行」は、変更の前は通り、後は `size:over` と区分の下限 R2 の失敗になる(厳しい側へ倒れる向き。意図した差)。
- **確かめていない**: 手元で作る既存の構成で `/process-change`(settings 以外の種別)を通しての実行は `test-adoption` の buildConfig の 1 場面だけ。

## 項目 2(論点 3)読む検査の無い 3 か所

- `templates/08-ai-sla.md` 第 15 項「合意」: `| 役割 | 合意の記録の所在 |` へ(標準の様式と同じ文言のコメント付き)。`templates/12-product-principles.md` の記名の行: `記名(技術判断者): <記名の記録の所在。…>`(欄名は変えない)。`templates/09-safety-risk-assessment.md` の節 5: `| Hz | 残留 SR | 受容の理由 | 決裁の記録の所在 |`。補助ファイル: `artifacts/08-ai-sla.md` の 9 項・`artifacts/12-product-principles.md` の 4 項。`profiles/*/templates/` には該当の様式の写しなし(06 のみ)。
- **触っていない**(所有者の回答待ち): D-0 の `approver`・`approved_at`・節 11、テンプレ 9 の「承認」、テンプレ 11 の記名・記名日・連署。
- 試験: 本体 `node scripts/check-template-fields.mjs`(13 様式 278 欄 ok)・`node scripts/test-template-fields.mjs`(11 件 ok)。template の `test-cl-judgment` 134・`test-aggregate-wiring` 55・`test-safety-record` 97 通過。

## 項目 3(論点 4)受け皿の文

- `templates/04-gate-record.md` の冒頭(組織の決裁の仕組みの記録が性質を満たすならそれが受け皿。様式は仕組みが無いときの受け皿。**見本の機械は仕組みの記録を読まない**を太字の 1 段落で)、`gate/SKILL.md`(description・原則 1・手順 3 の「受け皿は 2 つ」を「見本が読む受け皿は 2 つ」へ。受け皿の表へ 1 行)、`gate/reference/recording.md` の同旨(表へ 1 行)、`next.mjs:446` のコメント。新しい表・件数・区分・欄は足していない(既存の表へ行を 1 つ)。
- **実行での確かめ(G-7 を会社の仕組みだけで済ませた構成)**: スクラッチで `e2e-fixture.mjs`(makeRepo・runAggregate)を使い、CL1 の構成・範囲に 1 コミットで実行(`g7-run2.mjs`。スクラッチ)。
  - 判定記録が何も無い: 欠落に「当該出荷の範囲(base..HEAD)で追加されたゲート判定記録(docs/gates/、承認レビューの写し、記録用ブランチの様式)が1件もありません」。
  - 仕組みの所在の参照を `docs/approvals/` に置く(読まれない場所): 上と同じ欠落が出る(「記録なし」の側)。
  - 所在の参照を `docs/gates/` に置く: 上の欠落は**出ない**(ファイルが 1 件あるとして数える)。報告の「ゲート判定記録: 当該出荷の範囲で追加 1 件」「当該出荷の範囲の判定記録の件数: … G-7 出荷判定 0」「参照した D-0 の版の記載がない判定記録: 1 件」が出る。G-7 の欠落は出ない。**黙って通る側の場面が 1 つある**(参照を `docs/gates/` へ置いたとき。G-7 そのものの有無は、集約の時点では判定されない設計で、行は「G-7 出荷判定 成立(構成上。変更ごとの実施は件数による)」。G-7・G-8 の判定記録は集約の後に作られるため)。これは直さず、報告する。文には「件数に数えられず(G-7 は 0 件と出る)」「範囲に 1 件も無いときは欠落」と書いた。`docs/gates/` に置いた場合の件数の扱いは書いていない(要判断)。
- 試験: `test-aggregate-wiring` 55・`test-spec-recheck` 103 通過。

## 項目 4(論点 6)

- `config.mjs` の `statementFactsLine`: `未達のゲート N 件(G-5・…)`、`記録の欠落など N 件(一覧: 内側の品質レポート evidence/quality-report.md の「欠落」の節)`(0 件のときは所在を付けない)。外へ渡す版にも同じ文が出るが、パスは内側のレポートと明記。`STATEMENT_FACTS_NOTE` の「標準 ADR-0165」を外した(書き換える行の採用者向けの文)。
- 試験: `test-edition-end.mjs`(値の行 3 場面と品質レポートの行 1 場面を新しい文へ。名の場面を含む)109 通過。
- README(AI レビューの位置づけ)へ 1 文: 入力の記録の保持は 90 日まで。残す置き場と期間は各社が決める。`ai-review.yml` のコメントは変更なし(`#358` はコメント)。

## 項目 5(論点 8)

- **実行で確かめた**(`test-deferred-review.mjs` の `history` へ外へ渡す開示の読み出しを足し、WSL の node 26 で実行): 組織の外へ渡す開示には、**確認者の氏名もアカウントも出ない**(`PERSON_TOKENS` による全体の伏せ(`aggregate-evidence.mjs:7165`)が効き、`確認者ごとの件数: (氏名は出さない) 1 件`)。内側は `名簿 丁 1 件`。起案・反対の「読み」の見立て(外へ出る)は実行で外れた。**コードは直していない**。試験 2 場面(内側は氏名つき・外は氏名なし)で固定した。166 件通過(WSL。Windows では集約の場面を省く)。
- 残る点: 確認者が複数のとき、外の版は `(氏名は出さない) 2 件 / (氏名は出さない) 1 件` の形で、個人別の件数の分布(偏り)は氏名なしで残る。氏名は出ないので metrics.md の「個人の評価に使わない・外へ出さない」には反しない、と読んだ(確かめていない。所有者の判断が要るなら、人数と最大件数だけにする案がある)。

## 項目 6

- 書き換えた行の採用者向けの文: `STATEMENT_FACTS_NOTE` の ADR-0165 を外した。手引き・様式の書き換えた行に ADR 番号・Issue 番号は無い。
- `.github/workflows/pre-review-responded.yml:8` の `ADR-0123` は**コメント**(ヘッダ)なので残した。同じ形の `ADR-0123` のコメントが ほかの workflow(`flow-observation.yml`・`review-queue-control.yml`・`gate-g5*.yml`・`ship-evidence.yml`)・script のコメントにもある。論点 7(#468)で扱う。
- 触れなかった採用者向けの文の ADR 番号(論点 7・B8a/b の担当へ): `README.md` の 394・440 行ほか。

## 本体側で直すべき点(本体は書いていない)

- **マークの note と state**(`npm run impl:write` で台帳を再生成):
  - IMPL-1048(テンプレ 8 の合意の表): `state=delivered`、`plan`・`issue`・`review` を外す。note は「合意の記録の所在の欄へ改めた。氏名・日付の欄は持たない」。IMPL-1040(テンプレ 12 の記名): 同じく delivered。
  - IMPL-1049(テンプレ 9): note を「残留リスクの受容の表は決裁の記録の所在へ改めた(降りた)。承認の欄(承認者・承認日)は、検査(check-g1)が氏名・日付を読むため残す。所在の参照を読む経路は降りていない」へ(undelivered のまま `plan=adopter` とするかは裁定のとおり)。IMPL-1047・1039 も同じ扱い(触っていない欄)。`src/data/template-fields.yaml:868` のコメント(「template 側は旧い欄のまま…束 D1 で改める」)は「検査の入力として氏名・日付を残す」へ。
  - IMPL-1038・1044: `state=delivered`、note は「テンプレ 4 の冒頭と /gate が置く。見本の機械は所在の参照を読まない」。**1044 は**反対の委員が「照合の手順を書くには読む仕組みが要る」と指摘した。裁定は delivered。手順そのものは `/gate` に書いていない(標準の箇条を引く形にしていない)。note の「照合の手順」を、実際に置いた文(受け皿の位置づけと読まないこと)に合わせて狭める要がある。
  - IMPL-1037・1041・1042・1043: `state=undelivered plan=adopter`、`issue`・`review` を外す。note に「準拠テンプレートは降ろさない(採用者が自分の仕組みで行う)。実装の例は所在の参照を読まない」。
  - IMPL-1096: `state=delivered check=machine test=template/scripts/gate/test-edition-end.mjs`、`plan`・`decision` を外す。note は「未達のゲートの名と記録の欠落の一覧の所在(内側の品質レポートの「欠落」の節)を値の行に併記する。表明の文は表明する者が書く(manual)」。IMPL-0120 の note の「未達のゲートの件数」を「名と件数」へ。
  - **IMPL-0267**(`gate-criteria.md:1490`): note の「規模の基準なし(null)を効かせない」を外す。**注意**: 「追跡中のファイルに 1 件も当たらないパスを宣言に数えない」の `check-pr` での通知は、null の分岐の中にしか無かったため、**`check-pr` からは消えた**(`aggregate-evidence.mjs`・`next.mjs`・`generate-profile.mjs` は `corePathsOf` を今も使う。`check-pr.mjs:906` 付近の別の「規則のパスが追跡中のファイルに1件も当たらない(typo)」は残る)。note の「当たらないパスを結果と保証の開示に出す」のうち check-pr の分を現状に合わせる。`test-check-pr.mjs` の `// IMPL-0267:ok` / `:ng` は、新しい場面(null が読まれない)の上に残してある(note を直すときに付け替える)。
  - IMPL-0049 ほかの note の「基準なし」「担保水準」: `grep -rn "task.assurance\|基準なし\|担保水準" src/content/docs/phase4-process-design/gate-criteria.md`(1490 行のみ当たった)。
  - 論点 6 の `overview.md` の表(742・753 行)を 773 行に合わせる件は、議長が担う。
- **`ci-gates.md:921`**: 「基準値を置かない場合は構成の値を null にする」「構成の `task.assurance` の宣言(見本の作り)は…」の 2 文を、「超過は `size:over` として記録する。基準値を置き換えるときは構成の値を正の整数にする(1.7.7)」へ。
- 論点 8: ruling は「外へ渡す開示に氏名つきの件数が出るなら直す」だった。実行では出なかったので、**本体にも直す点は無い**。

## 確かめていない点

- 全量の回帰・`npm run check`・`lint:refs`・`lint:impl`・textlint は流していない(議長)。本体の台帳との整合(`IMPL-0267` の試験の対の印など)は本体の検査で出うる。
- `test-adoption.mjs` の追加場面と `test-loosening-decider.mjs` の追加場面以外の、`/process-change` の settings の全経路を通した実行。
- 水準の宣言を使っていた実際の採用者の構成での移行の実行(スクラッチの構成のみ)。
- 時計に依る場面の再実行(落ちた場面は無かった)。
- GitHub の実機での通知の表示。
- 作業ツリーでの改行: 変更のあったファイルは CRLF の作業ツリー(index は LF)。`git diff` は行の単位で出る。
