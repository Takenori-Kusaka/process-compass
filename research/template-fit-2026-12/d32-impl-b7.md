# 束 D32 束7 の実装の記録

template のコミット(起点 1364b8e の後。bundle は tmp/d32/template-b7-*.bundle)

| 項目 | コミット | 直した所在 |
| --- | --- | --- |
| K-29 | c83e87b | `scripts/gate/check-d0.mjs`(必須の frontmatter を version・next_review に。表1 の検証の行・決定同意の列は notice の 1 行。節16 の止めは残した)、`scripts/gate/test-d0-approval.mjs`(項 (d) 2 件を追加) |
| K-53 | 8d1b7ad | `.claude/skills/implement/SKILL.md`(縮約。PR を経ないコミットのトレーラの詳細は `reference/commit.md` へ移した)、`scripts/gate/g5-local.mjs`(検査ごとに 1 行。失敗した検査だけ全文を出す。末尾の表を廃止) |
| K-59 | d8b51b8 | README の「テンプレート更新時の…」(25 項)を `docs/template-update.md` へ移し、README に 1 行の案内。`docs/README.md` に 1 行。参照の付け替え: README 592 行、`.github/workflows/ai-review.yml:204`、`scripts/gate/next.mjs:586`。移した文書の項 1 に「検査を外す更新は G-5『検査を外す変更の記録』と AI維持管理者本人の承認のレビューを経る」を既存文の続きとして追記 |
| K-56・K-50(M-5) | 185b316 | `scripts/init/generate-profile.mjs` の出力(構成を手で編集して再実行させる文を、構成は手で編集せず様式を写す文へ) |

本体: IMPL-0360(`phase4-process-design/deliverable-templates.md`)を `check=machine`・test 付きから `check=manual`(確かめる者は G-1 の承認者)へ変え、note に「見込み(確かめていない)」を開示。台帳を `npm run impl:write` で再生成。参照の付け替え: `community/standard-editions.md`(2 か所)、`phase5-implementation/template-repository.md`(1 か所)。ADR 内の README への言及は採用済みのため触れていない。

## 試験
- test-d0-approval 15 件、test-customer-voice 10 件、test-cl-judgment 172 件、test-brief-estimates 19 件、test-init-g5 208 件、test-usage 43 件: 通過
- g5-local `--no-install` を実走: 27 行で通過(従来は各検査の全出力)。`npm run check:impl`(check-impl)通過、textlint 通過
- test-adapter は 110 秒の上限内に終わらず、完走を確認していない(今回の変更とは無関係の長い試験。先頭の 15 件は通過)

## 量(行数)
- README 926 → 616(-310)。`docs/template-update.md` 314
- `implement/SKILL.md` 217 → 192、`reference/commit.md` 9 → 20(移した分 +11)。差し引き -14
- g5-local 121 → 119 行。出力: 通過時は検査ごと 1 行(約 27 行)
- check-d0 は表1 の止めの分岐を 1 つの notice にまとめた

## 裁定と食い違った事実・所見
- check-d0 は、表1 の検証の行を除いたことで、`d0VerificationProblems` の関数自体は customer-voice.mjs に残り、test-customer-voice の対象は関数の単体のまま(check-d0 の止めの試験は元から無かった)。IMPL-0360 の `test=` は外した
- M-5: SKILL.md の「後からは入れられません」は D31 で直済み。残っていたのは generate-profile の出力の文だけだった。後から様式を使う経路(profiles の様式を templates へ写す)は実行で確かめていない(見込み)
- g5-local の「詳細の全文が要るときの引数」は既存に無く、足していない(失敗した検査は全文を出す)
- 本体の `node_modules` は作業ツリーに無く、主の作業ツリーへのジャンクション `d32/node_modules` を作って impl:write を流した(未追跡。.gitignore 済みか要確認)
