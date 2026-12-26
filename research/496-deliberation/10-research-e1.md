# 10 内部の調査と実行での確認(束 E1: #496・#498・#499・#500。2026-12-26)

再現の置き場: `E:/Github/process-compass/tmp/e1/`(作業ツリーの外。消える前提)。

- `filetto/`: 採用者 Filetto の main(`d880632`)の読み取り用の複製。書き換えない
- `repro/`: `filetto/` の作業ツリーに、pit-in-template の main(`8804cec`)の `scripts/` を重ねたもの(Filetto は #496・#498 の案を手元で当てているため、テンプレートの元の道具で再現する)

## 1. #496 自己試験の複製が採用者の記録を写す

再現(`repro/` で `node scripts/gate/test-<名>.mjs`。Windows・node 26):

| 試験 | 結果 | 期待と合わない件 |
| --- | --- | --- |
| test-spec-recheck | NG 13 件 | 複製の `specs/` に採用者の F-001〜F-003 が入り、「未確認」の件数が合わない |
| test-delegation-wiring | NG 2 件 | 複製の `docs/project-brief.md`(採用者の企画書)で G-1 の前の検査が先に止まる |
| test-edition-end | NG 6 件 | 複製に採用者の記録・`tests/`・最上位の `NOTICE` ほかが入り、初期化と集約が採用者の状態を拾う |
| test-template-copy | NG 1 件 | 「外した製品のコードが道具の置き場に無い」が、`docs/spikes/**/*.py` で落ちる |

同じ試験は、テンプレート自身の作業ツリーでは全件通る(edition-end 116・template-copy 12)。

所在: `scripts/gate/template-copy.mjs` の `copyTemplateTree` は除外式で、外すのは製品のコード(`isAdopterProductFile`)と初期化が足す基盤のファイル(`scaffoldFiles`)と最上位の `COPY_SKIP` だけ。テンプレートが配る記録の置き場のファイルは 9 件(`git ls-files docs specs context`: `context/_archive/README.md`・`context/decisions/README.md`・`context/glossary.md`・`context/projects/README.md`・`context/standards/review-checklist.md`・`docs/README.md`・`docs/gates/.gitkeep`・`docs/template-update.md`・`specs/README.md`)。テンプレートの配置の最上位は `preflight.mjs` の `TEMPLATE_TOP` が既に持つ。

除外式を選んだ理由(冒頭の注記): 足し忘れた置き場の検査が、緑のまま欠ける向きへ倒れない。記録の置き場の配らないファイルを外しても、試験が要る配るファイルを一覧から落とせば、テンプレート自身の CI で試験が赤になる(閉じる側)。

## 2. #498 カバレッジの検査が除外の一覧を読まない

再現(`repro/` で `productFiles('.', adapters/node.json)`): 製品のコード 20 件のうち、`src/` の外は直下の `NOTICE` と `docs/spikes/**` の 14 件(`.py`・`.sh`)。`docs/spikes` は `.github/stack-exclusions.json` に区分 non-product・理由・記名つきで登録済み。

所在:
- `coverage-check.mjs` の `productFilter` は `isProductCode`(check-pr と同じ分類)とテストの識別だけで、除外の一覧を読まない
- `stack-coverage.mjs` の `parseStackExclusions`(記名を名簿で確かめる)と `matchStacks` は契約検査でだけ使う
- `check-pr.mjs` の `NON_PRODUCT` は `LICENSE`・`LICENSE-docs` を持つが `NOTICE` を持たない。`DOC_NAMES`(文書の置き場の中の拡張子の無い文書の名)は `NOTICE` を持つ

標準の本文(第4章 G-5「製品のすべてのスタック」): 基準1・2・3・5 の対象を製品のすべてのスタックとし、除外の一覧は「製品でないパスを突き合わせから外すためだけに置きます」。除外が効かないものとして挙げるのは基準7 だけ。

アダプタの切り替えの PR が 0 行になる理由: アダプタは閾値・除外設定と同じ扱いで製品のコードと同じ PR にできず、`Spec: setup` の PR は製品のコードを含めない。

## 3. #499 pull_request_target が既定で遮断される

外部の事実(出典台帳 SRC-1059〜1061):
- 2026-12-02 から、すべての公開リポジトリで `pull_request_target` を既定で遮断する。私用・内部のリポジトリは対象外(SRC-1059)
- 許すには、Actions のイベントのポリシーで明示する。リポジトリのポリシーは `POST /repos/{owner}/{repo}/actions/policies`、規則 `restrict_action_events` の `allowed_events`、条件 `workflow_path`(SRC-1061)
- 秘密を要さないワークフローは `pull_request` へ替えることを勧める(SRC-1060)
- run の結論が `startup_failure` になり PR のチェックに出ないことは、頁に書かれていない。採用者の観測(#499)

準拠テンプレートの `pull_request_target` のワークフロー: `record-copy`・`gate-g5-base`・`ai-review`・`pre-review-responded`・`delegation`・`review-queue-control` の 6 つ。

統制の外れ方:
- `gate-g5-base` を必須チェックに置くルールセット(team・team-core・regulated・safety・checks-only-pr)では、起動しないと必須チェックが届かず、マージが止まる(閉じる側)
- 既定の `checks-only`(1〜2 名)は必須チェックを置かず、「`gate-g5-base` の承認の要求も通りません」と README で既に開示している
- `record-copy` はどの構成でも必須でない。起動しなくても PR は通り、写しが置かれない(開く側)。既存の `adoption-trial.mjs env-check` は `record-copy.yml` の直近の実行が成功でなければ不一致(mismatch)として出す(`adoption-trial.mjs` 1341〜1353 行)が、原因(ポリシーの遮断)を示さない。`gate-g5-base` は定義の存在と必須かだけを確かめ、実行を見ない
- 初期化の手順(`process-init` の SKILL の「提示するコマンド」、README の実環境の設定、`.github/rulesets/README.md`)に、Actions のポリシーの作成は無い

## 4. #500 スカッシュが足す共著者の段落

再現: Filetto の `d7523d1`(F-001 Task-1)の本文で `doneTasksOf` は空。

Filetto の既定ブランチの履歴で、GitHub が足した段落の形は 2 つあった:

```
Spec: F-001 / Task-1
ADR: ADR-0004
Co-Authored-By: Claude … <noreply@anthropic.com>

Co-authored-by: Claude … <noreply@anthropic.com>
```

```
Spec: setup
ADR: ADR-0004
Co-Authored-By: Claude … <noreply@anthropic.com>

---------

Co-authored-by: Claude … <noreply@anthropic.com>
```

Task-2(`f0204f1`)は、ブランチのコミットに `Co-Authored-By:` を書かない回避で、段落が足されなかった。

所在: 末尾の段落の読み取りは `check-pr.mjs` の `lastParagraph` が 1 つで持ち、`autonomy.mjs`(手戻り率の `specTrailersOf`)・`next.mjs`(`doneTasksOf`)・`aggregate-evidence.mjs`(G-4 の要否・依存の照合)・`check-pr.mjs`(PR の本文の `Spec:`・`ADR:` の検査)が共有する。自己試験 `test-next-records.mjs` の `midBody`(`Spec:` の段落の後に `Co-Authored-By:` だけの段落)は「数えない」と固定している。この形は、GitHub が足す段落の形そのものに当たる。
