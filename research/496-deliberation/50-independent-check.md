# 50 独立の突合(束 E1: #496・#498・#499・#500。1巡目・全体。2026-12-26)

- 担当: 実装を見ていない文脈(40-implementation.md は判断の前に読んでいない)
- 基準: 30-ruling.md(末尾の追記を含む)、10-research-e1.md
- 見た差分: `git -C template diff origin/main..e1`(c12526e まで 4 コミット)、`git diff 67e1dfd4..HEAD -- src/`
- 結論: **高 0 件・中 2 件・低 6 件**。裁定の「採る」はすべて実装されている。裁定に無い欄・記録・検査の追加は無い(`self-test-paths.json` の 4 行は試験のソースから導く集合の再生成で、機械的)

## 実行した確認

| コマンド(template の作業ツリー。Windows・node 26.13.0) | 結果 |
| --- | --- |
| `node scripts/gate/test-next-records.mjs` | 174 件一致 |
| `node scripts/gate/test-coverage-scope.mjs` | 85 件一致 |
| `node scripts/gate/test-template-copy.mjs` | 16/16 |
| `node scripts/gate/test-base-judge-workflow.mjs` | 135/135 |
| `node scripts/gate/test-stack-coverage.mjs` | 47 件一致 |
| `node scripts/gate/test-check-pr.mjs` | 328 場面一致 |
| `node scripts/gate/test-push-trigger.mjs` | 34/34 |
| `test-spec-recheck` / `test-delegation-wiring` / `test-edition-end` | 103 / 27 / 116 件一致 |
| WSL(Ubuntu-24.04・node 26.13.1)で `node scripts/gate/test-env-check.mjs` | 77 件一致(Windows では省かれる) |

採用者の状態での再現(Filetto `d880632` を OS の一時領域へ clone し、`scripts/` を e1 の版で置き換え。作業後に削除):

| 試験 | 結果 |
| --- | --- |
| spec-recheck・delegation-wiring・template-copy・coverage-scope・next-records | すべて一致(調査時の NG 13・2・1 件は消えた) |
| edition-end | NG 2 件(「初期化が通る」「旧い構成は…通る」)。原因は Filetto の `CLAUDE.md` が e1 の `claude-md-resident.json` の規則を 1 件欠くこと(版のずれ)。Filetto 自身の `scripts/` では `check-process-rules.mjs` が通る。e1 の `CLAUDE.md` を重ねると 116 件一致。#496 の欠陥ではない(低-1 を参照) |

## 所見

### 中-1 #499: 手引きの表が `pre-review-responded.yml` を「知らせ」と書き、実態と食い違う

- 所在: `template/.github/rulesets/README.md`「公開リポジトリの pull_request_target」の表の最終行。同じ趣旨の `template/README.md`「公開リポジトリの場合」、`template/.claude/skills/process-init/SKILL.md` の追加の行(「AI レビュー・委任の判定・知らせも PR で起動しない」)
- 根拠: 表は `pre-review-responded.yml`・`review-queue-control.yml` をまとめて「PR の起動の知らせが出ない(定期の起動は動く)」「どの構成でも同じ」とする。`pre-review-responded.yml` の冒頭の注記によると、このワークフローは「意見の応答の揃いの確認」(IMPL-0214)の**検査**で、`on:` は `pull_request_target` だけである。定期の起動は無い。採用者が README の「意見の応答の揃いを必須にする」で必須にした構成では、マージが止まる(閉じる側)。必須にしていない構成では、応答の確認が黙って走らない(開く側)。構成ごとの違いもある
- 直し方の案: 行を分ける。`pre-review-responded.yml` は「意見の応答の揃いの確認が走らない。必須にした構成はマージが止まり、必須にしていない構成は確認なしで通る」とする。`review-queue-control.yml` だけを「PR の起動の知らせが出ない(定期の起動は動く)」とする。README と SKILL の列挙にも、応答の確認を足す

### 中-2 #498: 作業の場所が直下(`.`)の構成で、宣言の下にある「スタック不明」の製品のファイルが除外で外れる。IMPL-0477 の note「宣言した作業の場所の中は外さない」と食い違う

- 所在: `template/scripts/gate/stack-coverage.mjs` の `exclusionFor`(`stack` が null なら宣言を見ずに除外を当てる)。`src/content/docs/phase4-process-design/gate-criteria.md` の IMPL-0477 の note の追記(台帳も同じ)
- 実行: node のアダプタ(`projectDir` は直下)で、`src/App.vue`・`src/a.ts`・`src/b.svelte`・`src/run.sh`・`src/data.json` を追跡し、記名つきの行 `{path:'src'}` を置いて `productFiles(X, adapters/node.json, config)` を呼んだ
  - 一覧なし: `[src/App.vue, src/a.ts, src/b.svelte, src/data.json, src/run.sh, …]`
  - `src` を除外: `[src/a.ts, …]`。`.vue`・`.svelte`・`.sh`・`.json` が外れる
- 影響: `.vue`・`.svelte` は `NODE_MEASURABLE` の外にある。このため、分母の割合は変わらない。変わるのは 2 つである。「測っていない製品のファイル」の開示(`wholeNotMeasurable`)から外れること。そして、測定 0 行のときの「製品のコードがある」の失敗の根拠から外れることである。裁定の項 6 は「除外の下の `.sh`(スタック不明)は外れる」を求めている。ただし、試験の場面は `docs/spikes` で、宣言の場所の中の `src` ではない。裁定の「作業の場所の除外を受けない線で広がりを塞ぐ」の意図からは、宣言の場所の中の製品のファイルが外れる点が残る
- 直し方の案(議長の裁定を要する): 次のどちらかを裁定で選ぶ
  - (a) カバレッジの除外では、宣言の場所の中のファイルを、スタックに関わらず外さない。この案は、直下の構成で `docs/spikes/*.sh` も外さなくなる。裁定の項 6 の場面と衝突するので、裁定を直す必要がある
  - (b) 挙動を保ち、note を「宣言したスタックのファイルは外さない。スタックを判別できないファイル(.vue・.sh など)は、宣言の場所の中でも外す」に直して開示する

### 低-1 #496: 手引きの「自己試験の前提は崩れません」が、残る崩れ方を言い切りで覆う

- 所在: `template/docs/template-update.md` の節 30「自己試験の複製」
- 根拠: 裁定の項 2 のとおり、`CLAUDE.md` など、配るが採用者が書き換えるファイルはそのまま写る。上の再現では、採用者の `CLAUDE.md` が道具の版に追いついていないと、`test-edition-end` が 2 件落ちた。`template-copy.mjs` の冒頭の注記は「採用者の状態がすべて外れるわけではない」と正しく書いている。一方、手引きは「案件の仕様や判断記録があっても…崩れません」と書く。「仕様や判断記録があっても」に限れば正しいが、読み手が全体の保証と取り違えうる
- 直し方の案: 「書き換えた配布ファイル(`CLAUDE.md` など)は書き換えたまま写るため、取り込みの途中では落ちうる」を 1 文足す

### 低-2 #500: GitHub の形の本文で、コミット列の最後のコミットの `Spec:` を数える

- 実行: `node --input-type=module -e "import {doneTasksOf} …"` で次の本文を確かめた
  - `feat (#3)\n\n* a\n\nSpec: F-001 / Task-1\n\n* b\n\nSpec: F-001 / Task-2\n\n---------\n\nCo-authored-by: C <c@x.com>` は `["F-001/Task-2"]`
- 根拠: 足された段落が無い同じ形は、既存の IMPL-0517 の試験(`squashBody`)が「末尾の段落の Task-2 だけを数える」と固定している。今回の変更はこれと一貫しており、新しい穴ではない。途中の `Spec:`(Task-1)は数えない
- その他の本文はすべて期待どおりだった。区切りだけ、区切りが 2 つ、引用の `> Spec:`、区切りが同じ段落にある形、大文字形の `Co-Authored-By:`(`midBody`)、大文字形と小文字形が混ざる段落、共著者の段落だけ、の 7 形は数えない。CRLF の本文・末尾の空白・題名の無い `Spec:` の段落は数える
- 開示の案: 30-ruling.md の「残る取り違え」に、この形(足された段落の手前がコミット列の最後のコミットのトレーラ)も数えることを足す

### 低-3 #500: `%(trailers)` の読み手のうち、`aggregate-evidence.mjs` と `period-needed.mjs` の GitHub の形は試験が無い

- 所在: `template/scripts/gate/test-next-records.mjs` の追加の試験は、`readPostHocRecords` だけを実際の git で確かめている
- コードを読んで確かめたこと:
  - GitHub の形でない本文では `hostedTrailers` が null を返し、3 か所とも従来の git の読み方のままになる(挙動は変わらない)
  - `post-hoc-confirmation.mjs` は書式に `%x1f%B` を足した。分割は 3 要素で、`trailer` の値は従来と同じである
  - `aggregate-evidence.mjs` は、本文の読み出しが失敗(null)すると `hostedOf` が空になり、git の読み方へ戻る
- 裁定の項 3 は「`%(trailers)` の読み手は、GitHub の形の本文で `Delegated:` を読めること」を求める。読み手ごとの試験までは明記していない。そのため低とした

### 低-4 #498: 宣言の不備のときに何も外さない場面(追記 3)に試験が無い

- 所在: `template/scripts/gate/test-coverage-scope.mjs`
- 根拠: 試験があるのは、一覧の不備(記名なし・AI の名義)と、構成が無い場面だけである。`declaredStacks(adapter).problems` があるとき(例: none 以外のアダプタに `stacks`)の場面が無い。コード上は `decl.problems.length` で何も外さない

### 低-5 #498: IMPL-0477 の `test=` が、追記した note の挙動を確かめる試験を指さない

- 所在: `gate-criteria.md` の IMPL-0477 の `test=template/scripts/gate/test-stack-coverage.mjs`
- 根拠: 追記した「カバレッジも同じ受け付けた行だけを使う」を確かめるのは `test-coverage-scope.mjs` である。IMPL-0994 は同じ形の食い違いを「test= には含めない」と明記している。それに倣うなら、note に 1 句で足すのがよい

### 低-6 標準の 1 文と「ためだけに置きます」の並び

- 所在: `gate-criteria.md` 861 行
- 根拠: 「突き合わせから外すためだけに置きます。除外したパスは、基準3 の製品のコードにも数えません。」と並ぶ。「だけ」の直後に別の効果を足しているので、読み手が矛盾と読みうる。裁定は、これを「製品のスタックを外す区分を置かない趣旨」と整理済みである。図(ノード E「突き合わせから外す(基準7 は外さない)」)と基準7 の箇条とは矛盾しない。図は基準3 に触れないが、裁定は図を変えないとした
- 直し方の案(編集): 「除外の一覧は、製品でないパスを示すためだけに置きます。除外したパスは突き合わせから外し、基準3 の製品のコードにも数えません。」のように、「だけ」の掛かり先を区分の趣旨へ寄せる

## 項目ごとの確認の結果(所見の無かった点)

1. 裁定の採否: #496 の項 1〜3・#498 の項 1〜6・#499 の項 1〜3・#500 の項 1〜4 と、追記の 4 点がある。「採らない案」の実装は無い。たとえば、試験の側で置き場を空にする案、0 行の場面だけ通す案、記名を見ずにパスで外す案、env-check がポリシーを API で読む案、`gate-g5` が別のワークフローを読む案、大文字小文字を問わない案は、いずれも入っていない
2. #500: 外すのは「末尾の段落の全行が `Co-authored-by: 名 <メール>`(大文字小文字を区別)」「直前の区切りの段落(ハイフン 3 文字以上)」「残りの末尾の段落の全行がトレーラの形」の 3 つを満たすときだけで、外すのは 1 回だけ。IMPL-0517 の `midBody` は数えないまま(試験と自分の実行の両方)
3. #498: 確かめた点は次のとおり。中-2 のスタック不明のファイルを除けば、穴は塞がっている
   - 直下の構成で `src` を除外しても、node のファイルは外れない(試験と実行)
   - 記名の無い行・AI の名義の行・一覧の不備・構成なし・一覧が読めないときは、何も外さない
   - `NON_PRODUCT` に足したのは `NOTICE` だけ。`NON_PRODUCT` の照合は直下のパスで、`src/NOTICE` は数える(試験と実行)
   - `matchStacks` の順序の入れ替えは、宣言を先に見る従来の振る舞いと等価(`test-stack-coverage` 47 件一致)
4. #496: テンプレート自身の作業ツリーで、複製を使う試験が通る。テンプレートが追跡する最上位の名はすべて `TEMPLATE_TOP` にある(差は `.ignore`・`evidence`。追跡していない側)。配る記録の 9 件は `git ls-files docs specs context` と一致する(試験で確かめている)
5. #499: 確かめた点は次のとおり(中-1 を除く)
   - `actions-policy.json` の `workflow_path.include` 6 件は、`pull_request_target` を持つワークフローと一致する。`allowed_events` の 4 つは、6 つの `on:` の事象(`pull_request_target`・`workflow_run`・`workflow_dispatch`・`schedule`)をすべて含む
   - 雛形の形(name・enforcement・conditions.workflow_path.include/exclude・rules[].type/parameters.allowed_events)は、GitHub の REST の頁(SRC-1061)の記載と合う。ただし、列挙しない事象を遮るかは頁に書かれていない。手引きの「実機での適用は確かめていません」で開示されている
   - env-check の 2 か所の文は「可能性がある」「人が適用する」で、原因の候補として示す
   - 基底から読む判定は、`startup_failure` のとき「満たさない」になる(WSL の試験)
   - `BLOCKED_HINT` は関数の外で後に宣言している。呼び出しはモジュールの評価の後(`isMain`)なので、TDZ にはならない
6. 出力・試験名・手引きに新しく入った ADR 番号・Issue 番号は無い(`git diff … | grep "^+"` で確かめた)。承認者の氏名の欄・記名欄を求める箇所は無い。AI の名義を責任者の欄へ書く箇所は無い(`Claude` は記名を拒む場面の入力としてだけ使っている)
7. 標準の 1 文は、図と基準7 の箇条と矛盾しない(低-6 は語の並びの指摘)
