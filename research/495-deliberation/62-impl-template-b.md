# 62 準拠テンプレートの実装 段 B(CI と常駐の規則)

template のコミット 814152a(main の上。未 push)。退避 `E:/Github/process-compass/tmp/e2/template-b-1.bundle`。

## 変えた所

| 項 | 内容 |
| --- | --- |
| 6 paths | 変更なし。必須のチェック(gate-g5・gate-g5-base・d0-check)のワークフローは、もともと `paths` を持たない(gate-g5 は `test-push-trigger` が固定、gate-entry はジョブ内の scope で早く終える)。`ship-evidence.yml` の `paths` は必須でないので残した |
| 6 対象の有無 | `dependency-diff`: 依存の定義が変わらない PR では、依存の取得と来歴の照会をせず、0 件の一覧だけを出す。数えられなければ進む |
| 7 | `review-queue-control`: 時刻の起動は既定で日次(22:17 UTC)。毎時の起動はリポジトリの変数 `REVIEW_QUEUE_HOURLY=true` のときだけジョブが動く(それ以外は skipped) |
| 8 | `delegation`: 浅い checkout で委任の範囲(`allowed` と `rules`)を見て、無ければ全履歴の取得と判定をしない。ステータスも出さない。`merge` は出力が空なので動かない |
| 9 | `self-test-paths.json` を検査の部品(`scripts/**`・`adapters/**`・ワークフロー・手元の action・Node の版・フック・`settings.json`)に固定し、試験の読みからの洗い出し(`--write`)をやめた。PR に加えて push も同じ規則で絞る(直前のコミットとの差分)。`g5-local` も同じ規則で自己試験を飛ばす |
| 10 | `.githooks/pre-push`(`g5-local.mjs --no-install`)。`git config pit.prePush true` のときだけ働く。AI の実行が `core.hooksPath` を自動で立てるため、置くだけでは動かない形にした。git の位置の変数を外してから流す。README に使い方 |
| 本体 | `ci-gates.md` に見本の形、`template-repository.md`・`impl-targets.yaml`・`impl-untraced.yaml` の自己試験の説明を直した。実装マークの追加・変更は無し(自己試験・滞留の起動・pre-push を指すマークは無い。IMPL-1138〜1143・0418・0419 は段 A の内容) |

## 項 9 の実行の確認(gate-g5-push の `['**']`)

`gh run list -R Takenori-Kusaka/pit-in-template --workflow gate-g5-push.yml` で、PR ブランチへの push は skipped(1 秒)、main への push は 6〜9 分。PR ブランチでは走らず、直す対象は既定ブランチへの push の側だった(PR を任意にする体制では、毎回の変更で自己試験の全量が走っていた)。変更後の GitHub 上の実行は確かめていない。

## 試験

通過: push-trigger 33、delegation-wiring 27、check-delegation 83、review-queue 66、claude-md-resident、dependency-diff 48、usage 43、adapter 246、base-judge-workflow 135、trial-checklist 28、enforcement-inventory、agent-run-record 34、ship-evidence-steps、init-g5 226。全ワークフローの YAML の構文、pre-push の通し実行(構成が未設定の状態)、`lint:impl`・`impl:issues`、直した 2 頁の textlint。全量の回帰は流していない。

## しなかったこと

- **文書だけの PR で test・static-analysis・ip-clearance などを飛ばすこと(#502 の提案 1)**: これらは G-5 の判定基準を実装する検査で、判定の対象の版で走らせる定め(第4章 G-5)。試験や解析が文書を読まないことは構成から決定できない。「対象なし」は、対象が存在しない場合(アダプタが扱う)に限る。`mutation`・`regulatory` は必須かの判定が段の中にあり、依存の取得は走るままである
- **11 常駐の規則**: 変えていない。生成の区間(CLAUDE.md の目印の間)は構成の要約だけで、規則を 1 件も出さない(要約の行は、すでに構成で出し分ける)。拡張の規則はすべて区間の外の手書きで、初期化も `/process-change` も書き換えない。条件が決定できそうなものは CR-036(委任を許さない構成)と CR-083(PR を必須にする構成)の 2 行ほどで、出し分けるには規則を区間へ移して一覧の照合の形を変えることになる。一覧から規則を除くのは強制層の縮小の扱いであり、2 行の削減に見合わないので残した。下限の規則と `check-process-rules` は変わらない
- 滞留の日次の起動では、時間で数える期限(G-3 の 48 時間など)の超過に気づくのが最大で約 1 日遅れる。毎時の起動の実行の一覧には skipped が並ぶ(実行機は使わない)

## 本文の実装マークで直しが要る所

無し。
