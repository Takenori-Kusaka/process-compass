# 70 独立の突合 2 巡目(束 E2・#495 ほか)

- 日付: 2026-12-26
- 担当: 独立の突合(2 巡目。実装した担当と別の文脈)
- 見た範囲: 本体 `git diff a36a8ae0 HEAD -- src/`、準拠テンプレート `git -C template diff origin/main HEAD`(10 コミット。未 push)
- 基準: `30-ruling.md`(§4.1・§4.2・§4.4・§4.5・§4.6 で改めたもの)、`60-template-brief.md`、`research/orchestration/spec-e2.md`「守ること」、`community/implementation-marking.md`
- 書いたのはこのファイルだけ。本文・template は直していない。git の書き込みはしていない(試しの入力の一時ファイルは消した)

## 実行した確かめ

| 確かめ | 結果 |
| --- | --- |
| `node scripts/gate/test-guard-bash.mjs` | 121 件一致 |
| `node scripts/gate/test-control-approval.mjs` | 128/128 |
| `node scripts/gate/test-size-observation.mjs` | 27 件一致 |
| `node scripts/gate/test-loosening-decider.mjs` | すべて通過 |
| `node scripts/gate/test-roster-conditions.mjs` | 50 件一致 |
| `node scripts/gate/test-push-trigger.mjs` | 33/33 |
| フックの判定関数(`mergeTargetOf`・`hostingWriteOf(…, {performerMerge:true})`)に 46 の命令を与えた | 下の H1 の 4 形を除き、期待どおり(`--admin`・`--admin=値`・`--auto`・`--auto=値`・`-R`・`-dR`・`--repo=`・連結・パイプ・`2>&1`・`$(…)`・バッククォート・`GH_REPO=` の前置き・URL・ブランチ名・番号 2 つ・`-- --admin`・`gh api …/merge`・`gh pr review`・`git push origin records` はいずれも拒否) |
| gh 本体の引数の読み方 | `GH_REPO=存在しない/リポジトリ gh pr merge 1 -tA --admin --auto` が「specify only one of --auto, --disable-auto, or --admin」で止まる。`-tA` の後の `--admin` を gh はフラグとして読む(ネットワークに出る前の検証で止まり、外部の操作は起きていない) |
| `controlApprovalBacking` に、作成者が AI維持管理者本人の PR と本人の写しを与えた(下の H2) | `backed: true, how: 'copy'` |

## 所見

### H1(高): 短いオプションの組で `--admin`・`--auto` がフックを通る

- 所在: `template/.claude/hooks/guard-bash.mjs` の `MERGE_VALUE_FLAGS`(`/^(…|-[a-zA-Z]*[bFtA])$/`)と `mergeTargetOf` のループ
- 事実: フックは、短いオプションの組の**末尾**が値を取る文字(b・F・t・A)なら、次の語を値として読み飛ばす。gh(pflag)は、組の**先頭**の値を取る文字の後ろの文字を値として読む。このため次の 4 形は `mergeTargetOf` が `5` を返し、`hostingWriteOf(…, {performerMerge:true})` が null(通す)を返した。許した構成では、残りは `mergeBlockOf`(取り込み先・統制の設定・配備の環境)だけで、迂回の指定は見ない
  - `gh pr merge 5 -tA --admin`(gh は件名を "A"、`--admin` をフラグと読む。上の実行で確かめた)
  - `gh pr merge 5 -bb --admin`
  - `gh pr merge 5 -tb --auto`
  - `gh pr merge 5 -bF -R <別のリポジトリ>`(`-R` で別のリポジトリへ向くと、`mergeBlockOf` が確かめたリポジトリとマージするリポジトリがずれる)
- 表示との食い違い: IMPL-1139(delivered・machine)の note は「ブランチの保護を迂回するマージ(指定に値を付けた書き方を含む)と自動マージの指定は拒否する」、IMPL-0418 は「gh pr merge は…条件を確かめて通す」、template の CLAUDE.md・implement のスキル・rulesets/README は「`--admin`・`--auto` はフックが拒否する」と書く。安全の下限(迂回の拒否)が、許した構成で黙って外れる
- 試験: `test-guard-bash.mjs` の IMPL-1139:ng の場面に、短いオプションの組の形が無い
- 直し方の案: 短いオプションの組を pflag と同じ規則で読む。組を 1 文字ずつ見て、値を取る文字が来たらその後ろを値として組を終え、値を取る文字が組の末尾のときだけ次の語を値にする。値を取る文字より前に R があれば拒否する。より単純には、許した構成では長さ 3 以上の短いオプションの組を拒否する(安全側)。試験の ng に上の 4 形を足す

### H2(高): 作成者が AI維持管理者本人の統制の設定の変更を、本人の回答の写しで通す

- 所在: `template/scripts/gate/material-attribution.mjs` の `copiedControlApproval`(写しを記録した PR の承認 `introducedOf` で帰属を確かめる枝)
- 基準: 本文 GC「統制の設定の変更の承認」の写しの箇条(a36a8ae0 以後に足した行)「答える者は、承認のレビューを出す者の条件による。AI維持管理者の席の責任者本人とし、**責任者が変更の作成者である場合は席の責任者以外の名簿の人とする**。1名の体制では本人とする」。上位の要求は「変更を push した者と別の者である AI維持管理者」
- 事実: 3 名の名簿(山田・鈴木・佐藤。鈴木が AI維持管理者)で、作成者を鈴木、写しの判定者を鈴木、佐藤の承認を写しの記録を入れた PR(#9)だけに置いて `controlApprovalBacking` を呼ぶと、`backed: true, how: 'copy'`(「PR #9 の作成者が記名者本人(@suzuki)。帰属の確認 @sato」)が返った。同じ条件でレビューの経路(写しなし)は「本人は自分の PR を承認できない。席の責任者以外の名簿の人の承認が PR の先頭に無い」で通らない
  - 佐藤の承認は写しの記録の帰属の確認であって、対象の変更の承認ではない。作成者と答える者が同じ人のまま通る。統制の設定の書き換えは人の手に残るので、人である責任者が自分で書き換え、自分で答え、別の人は記録の PR を承認するだけ、の形になる
- 表示との食い違い: IMPL-1141(delivered・machine)の note はこの限定に触れず、本文の箇条を満たす実装として表示している
- 直し方の案: `copiedControlApproval` で、`author` が AI維持管理者本人(`identifyAccount` で同じ人)かつ名簿に別の人がいるとき、写しの判定者を席の責任者以外の名簿の人(名義を共有しない)に限る。または、その場合は写しを受けず、レビューの経路(PR の先頭への別の人の承認)だけにする。試験に違反と適合の対を足す。直せなければ IMPL-1141 の note に「作成者が席の責任者本人の場合の答える者の限定は確かめない」と書き、state を見直す

### M1(中): 写しの形の確かめが読む様式を、統制の承認なしに変えられ、自己試験も走らない

- 所在: `material-attribution.mjs` の `boilerplateLines()`(`templates/04-gate-record.md` の行を「様式に元からある行」として照合から外す)、`scripts/gate/self-test-paths.json`(`templates/**` を外した)、`check-pr.mjs` の `CONTROL_FILES`(`templates/**` を含まない)
- 事実: `templates/04-gate-record.md` は統制の設定ではなく、自己試験の対象からも外れた。この様式へ行を足す変更は、AI維持管理者の承認も自己試験も経ずに入り(許した構成では担い手がマージできる)、以後その行と同じ文は人が書く欄の照合(IMPL-1142)から外れる。check-pr は既定ブランチの版を読むので、同じ PR の中では効かない。2 段の経路になる
- 直し方の案: 照合から外す案内の文を、スクリプトの中の固定の一覧(または様式の注記の中だけ)に限る。あるいは `templates/04-gate-record.md` を自己試験の対象に戻す。少なくとも IMPL-1142 の note に「様式の変更で照合から外れる行が変わる」と開示する

### L1(低): 自己試験の対象の絞りで、試験が読む指示資産・様式・構成の変更では自己試験が走らない

- 所在: `self-test-paths.json`、`self-test-scope.mjs`、本文 `template-repository.md`・`ci-gates.md`
- 事実: 絞られるのは `test-*.mjs` のステップだけで、判定基準を実装する検査(check-pr・test・static-analysis 等)は外れていないことを `gate-g5.yml` の `if: steps.scope.outputs.selftest` の 83 か所で確かめた。H 相当ではない。失う見込みは本文と template の両方に「見込み。確かめていない」で開示済み。M1 はこの絞りの具体の一例
- 直し方の案: 不要(開示で閉じる)。M1 を直す場合だけ `templates/04-gate-record.md` を戻す

### L2(低): フックの確かめの一部は作業ツリーを読む

- 所在: `guard-bash.mjs` の `mergeBlockOf`(`process.config.json`・アダプタの `thresholdFiles`・`.github/workflows/` を `ROOT` の作業ツリーから読む)
- 事実: コミットしていない手元の変更(配備の workflow を消す、アダプタの閾値のファイルを減らす)で、確かめの結果が変わる。担い手が書いた変更による回避は既存の開示(抑止であり分離ではない)の範囲。gh は `input.cwd` で動き、ファイルは `ROOT` で読むので、別のリポジトリへ `cd` した後の命令ではずれる
- 直し方の案: 配備の判定は `git show <既定ブランチ>:` で読む。既存の開示で受けるなら、IMPL-1138 の note に「手元の作業ツリーを読む」を 1 句足す

## 確かめて問題の無かった点

- **拒否のまま残るもの**: 許した構成でも `gh pr review`(状態を問わない)、`git push origin records`、`gh api`・`curl` によるマージ、認証情報の読み出しを拒否する(実行で確かめた)。`performerMerge` が文字列 "true" のときは許さない。フックの失敗は終了コード 2 で拒否に倒す
- **既定は安全側**: 既定(false・guard.json なし)はマージを拒否。許可は `/process-change` で緩める向きとして決定者の記名と理由を要し、配備の環境を持つ workflow がある構成では拒否する(test-loosening-decider で確かめた)。戻す変更は記名なしで受け、拒否が戻る。初期化は答えが無ければ何も変えない
- **統制の設定を変える PR**: フックは承認の記録を読まずに常に拒否する。本文(承認の記録があれば担い手がマージしてよい)より厳しい側で、IMPL-1139 の note・implement のスキル・CLAUDE.md がその旨を表示している。食い違いではない
- **写しを承認として読む条件**: 帰属の確認者を置けない体制だけ自己申告、置ける体制は記名者以外で名義を共有しない人の承認を要し、記名者本人の操作を重ねて求めない(§4.5 と議長の直しのとおり)。形の確かめ(出所の 3 項目・人が書く欄の文が回答の原文に含まれる)、対象の版が PR の先頭、本人の変更要求の優先、結果が通過、既定ブランチの docs/gates/ からだけ読む、を試験の対で確かめた(H2 の場合を除く)
- **G-6 の差し戻し**: `autonomy.mjs` の `attributeRejection` は `introducedBacking` を写しなしで呼び、自己申告を数えない。写しは委任の判定の差し戻しに数えられない
- **規模の none と委任の上限**: `none` は置かない基準で区分を上げず、両方 none のとき集約が「判定しない」と出す。null・書き忘れは既定値。委任の対象は既定値を超える値を使わない(test-size-observation の IMPL-1143 の対)
- **pre-push**: `pit.prePush` を有効にした人だけで働き、`--no-verify` で外せ、G-5 の証跡にならないと、フックの注記と README に書いてある。必須の検査にはしていない
- **CI**: `delegation` は範囲が無ければ重い取得をしない。`review-queue-control` は日次が既定で、毎時はリポジトリの変数で有効にする。必須のチェックのワークフローに paths は付けていない
- **実装マークの対の試験**: IMPL-1139・1141・1142・1143・1144 は `test=` の試験に `:ok`/`:ng` の目印と違反・適合の場面がある。IMPL-1138・1140 は manual で、手順の所在を note に書いている
- **守ること**: template の追加の行に Issue 番号・ADR 番号の新しい追加は無い(既存の `#429`・`#360` は触っていない)。承認者の氏名・押印・日付の新しい欄、「リスクなし」の文は無い。試験の注記の `IMPL-NNNN` は標準の実装マークの目印で、Issue・ADR 番号ではない
- **本体**: HAB の取り消せない操作に「担い手によるマージ(名義によらない)」、性質2 の例外の明示、媒体と経路の書き分け(M1)、GC:986 の外せない形が写しで成り立たない旨と EV-0493、G-6 の差し戻しの除外(H2)は、§4.5 のとおり入っている

## 実装の記録(61〜64)の「できなかったこと」との照合

- 61 の「写しを承認として受けない」「IMPL-1142 未実装」は、63・64 で実装され、マークも delivered に直っている。61 の記述は経過の記録として残る
- 64 の「対象の PR の中で足した例外の行は写しで裏づけない」は check-pr の実装と合う。D-0 の決定(changeLog の新しい行)は同じ PR の写しを読むが、`process.config.json` は統制の設定で、別に承認を要するので閉じている
- 62 の「判定基準の検査を文書だけの PR で飛ばさない」は gate-g5.yml の実装と合う

## 2 巡目の閉じ方

H1・H2 は表示と実態の食い違いの「高」で、巡の数に関わらず直す対象。M1・L1・L2 は、直すか、IMPL-1142・1138 の note への開示で閉じる。3 巡目は置かず、H1・H2 の直しの差分の確かめは、直した担当と別の文脈で試験の対を流すことで足りる。
