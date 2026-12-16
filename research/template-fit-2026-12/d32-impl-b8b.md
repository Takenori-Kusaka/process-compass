# 束 D32 束8b の実装の記録

template のコミット(起点 b8a の e0f65f7 の後。bundle は tmp/d32/template-b8b-*.bundle)

| 項目 | コミット | 直した所在 |
| --- | --- | --- |
| K-03 | ffa6fa6 | `.github/workflows/gate-g5.yml`(contract ジョブへ判定のステップ `scope` を足し、自己試験 82 ステップへ `if: steps.scope.outputs.selftest == 'true'`。`test-results.mjs`(製品の試験)と他のジョブは対象外。`paths` は使わない)、`scripts/gate/self-test-scope.mjs`(新。洗い出し・判定・`--write`)、`self-test-paths.json`(集合。39 件)、`push-trigger.mjs`(pull_request の `paths`・`paths-ignore` を形の不備にした)、`test-push-trigger.mjs`(既存の試験へ 6 件)、`scripts/init/generate-profile.mjs` と `test-init-g5.mjs`(構成 `selfTest.run` = scoped/always。既定は書かない。always から戻すのは緩める向き。PROCESS-PROFILE の行)、`process-change/kinds/settings.md`、README・`docs/template-update.md` の各 1 文 |
| K-51 | 9baf480 | `.claude/skills/spec-write/SKILL.md`(説明の 1 行・見出し・本文を「必須でなく、組織が決める」へ。spec-lint はどの書き方でも掛かると明記)、`templates/01-feature-spec.md` |

本体(コミット aae565de): `scripts/lib/impl-inventory.mjs`(結線の検査 stepDefect が、手順の `if: steps.scope.outputs.selftest == 'true'` だけは不備にしない。絞り以外の `if:` は不備のまま)と `scripts/test-check-impl.mjs`、`src/data/impl-targets.yaml`(降ろし先 self-test-scope)、`impl-untraced.yaml`(self-test-paths.json)、`template-repository.md`(契約検査の節へ 1 段落)。textlint 通過。

## 判定の仕組み
- PR 以外(push・workflow_dispatch・workflow_call)は今のまま常に走る。PR は、(1) 構成の `template` の記録が変わる、または changeLog に種別 intake が足される、(2) 変更が集合に当たる、(3) 構成 `selfTest.run` が always、のどれかで走る。判定に失敗したら走らせる(fail-open)。
- (1) の見分けの根拠: `docs/template-update.md` の取り込みは、`/process-change` の種別 intake が構成の `template`(commit・recordedAt・kbCommit・要約値)を書く。実際の取り込みは強制層のファイル(.claude・.github/workflows・scripts/gate)も変えるので、(2) にも当たる。つまり (1) は (2) に包まれる(取り込みが構成も強制層も触らない場合の保険)。
- 集合の洗い出し: 試験(`test-*.mjs` 83 本)と、そこから相対の import でたどれる全モジュール(config.mjs・generate-profile.mjs ほか。間接の読み)の文字列から、リポジトリ直下の名で始まるパスを集め、直下の単位へ寄せる(ディレクトリは `<名>/**`、ファイルはそのもの)。docs・specs は採用先の記録の置き場なので、試験でないモジュールが名指しするファイルだけ(docs/project-brief.md・D-0-governance.md・adoption-trial/env-check.json など)。結果は `.claude/** .github/** .githooks/** adapters/** context/** profiles/** scripts/** templates/**`、直下のファイル、docs の名指し 19 件ほか。
- 覆いの確かめ: `test-push-trigger.mjs` が、洗い出しの結果と `self-test-paths.json` の一致、主な統制のファイルが集合に当たること、製品・tests・specs の変更が当たらないこと、判定の 5 場面、各ステップの `if` を確かめる。
- 実行での確かめ(1 回): fs の読みを記録するフックを付けて 83 本の試験を実行し、実際に読まれた実ツリーのパス(422 件)と比べた。ツールのディレクトリ・context・直下のファイル・docs の名指しは集合に入る。docs/specs の他の読みは作業ツリーの複製(`copyTemplateTree`)が写すだけのもの。

## 試験(WSL でなく Windows の node 26)
- test-push-trigger 33/33、test-init-g5 214 件、test-base-judge-workflow 133、test-aggregate-wiring 76、test-delegation-wiring 27、test-enforcement-inventory・test-template-copy・test-usage・test-spec-lint・test-adoption 124・test-check-pr 328 通過。
- 本体: lint:impl・lint:refs・lint:scope・lint:evidence・test:template・test:impl・check-impl の試験通過。
- test-g5-aggregate は 61 件中 6 件が落ちる。stash して変更なしでも同じ(Windows での既存の失敗。この束の変更と無関係)。回帰の全量は流していない。

## 量(前後)
- gate-g5.yml: 689 → 780 行(判定ステップ 9 行 + 自己試験 82 ステップの `if` 1 行ずつ)。引いた行は無い(増える分は機械的な `if`)。
- 案内: README と template-update.md は各 1 文の足しのみ(行数は変わらず、文が長くなった)。同じだけ引く対象は見つけられなかった。spec-write の EARS の文: 本文は同量、見出し・説明は字数が減った。

## 裁定と食い違った事実(議長の判断が要る点)
1. **本体の結線の検査(scripts/lib/impl-inventory.mjs の stepDefect)が、手順に `if:` がある自己試験を「条件によって実行されない」不備とし、273 件の実装マークの検査が落ちた**。絞りを裁定どおりステップの `if` で行うには、この検査を変える必要があった。絞りの条件 `steps.scope.outputs.selftest == 'true'` に限って不備にしないよう直した(絞り以外の `if:` は不備のまま)。これにより、実装マークの test= が担う試験(IMPL-0416・0455・0459・0333 ほか)は「毎 PR」でなく「絞りの当たる PR と push」で走る。マークの note に「毎 PR」と書いたものは見つからなかった(grep)。降ろし先 self-test-scope を足し、台帳は再生成済み(差分なし)。この緩めを標準側の表示にどう載せるかは議長が決める。
2. **更新の取り込みの見分け (1) は、実際には (2) に包まれる**(上記)。裁定は 2 つを並べたが、片方は冗長。残した。
3. 集合は、直下の単位(`.github/**` など)と粗い。`.github/ISSUE_TEMPLATE` の変更でも走る。細かくすると洗い出しの漏れが増えるので粗くした(開示済みの見込み)。docs/specs の記録(gate 記録・仕様)の変更では走らない。作業ツリーの複製が写すだけで、試験は中身を照らさないという読み(見込み。確かめていない)。
4. `npm run template:kb` を流すと tailoring-kb.json の生成元コミットだけが変わるため、コミットしなかった(生成元の参照は push の後の束で更新)。
5. 本体の `template` の参照(サブモジュールのポインタ)は進めていない。bundle は tmp/d32/ に退避済み。
6. 実機(GitHub Actions)での動作は確かめていない。`github.base_ref`・`git diff origin/<base> HEAD` が PR のマージコミット(depth=1)で期待どおり働くかは読みで、見込み。
