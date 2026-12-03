# 束 D19 見本の側 突合 1 巡目の所見の直し(2026-12-04)

template のコミット: b5b93c8(所見1)・76a9b04(その他)。bundle: `E:/Github/process-compass/tmp/474/d19-tpl.bundle`

| 所見 | 直しの所在 |
|---|---|
| 1 高 | `scripts/init/generate-profile.mjs` の `diffConfig`。規模の基準値(行・ファイル)の null と欄の欠けを既定値(400・15。`config.mjs` の定数)として比べる。反復の上限の null は従来どおり。差分の行は「なし(null。既定値 N で判定)」と出す。同型の残りを grep(`generate-profile`・`config`・`check-pr`・`next`・手引き)で読み、null を緩い側に倒す比較は他に無かった。`check-pr.mjs` の冒頭と 1939 付近の旧い説明のコメントを直した(所見6)。試験: `test-loosening-decider.mjs` 末尾に 4 場面(null → 5000 緩める・null → 300 締める・null → 400 変化なし・ファイル数 null → 50 緩める) |
| 2 中 | 保護するパスの説明の所だけに「確約範囲(SC-M)とコア指定の機能に当たるコードの場所」を戻した: `process-change/kinds/mode.md:31`・`templates/00-d0-governance.md:467`・`README.md` の条件5 の表の行・`delegation.mjs` の未宣言の文と条件5 の表示の名 |
| 3 中 | `README.md` に「25. …(2026-12-04 の更新)」を足した(催促の workflow の削除・基準値の null と assurance・様式 3 欄・語・D-0 節12 の生成区間・検査の文・併記の行と 90 日・CLAUDE.md の CR-124・G-6 の材料)。節 3〜24 の見出しの末尾へ、その節を足したコミットの日付(`git log -S` で求めた)を「(YYYY-MM-DD の更新)」で付けた。23 の重複は解いた。見出しを機械で引く処理は、`next.mjs:583` が節 11 の題を文中で言うだけで、見出しの全文一致は無かった(試験も無し)。IMPL の番号が残る見出し(14・15・16・21・23)は、標準の ADR・Issue の番号でないので触れていない |
| 4 低 | `generate-profile.mjs` の source の飛び先を、第8章は tailoring-guide、第3章 3.5.2 は roles-responsibilities(ROLES_URL)へ |
| 5 低 | 見出し 23 の重複(上記) |
| 6 低 | `check-pr.mjs` のコメント(上記) |
| 7 低 | `.github/workflows/ai-review.yml:204` を「README の「10. AI レビューの指示の読み元の更新を取り込むとき」」へ |
| 8 低 | 「旧い版」類を日付に改めた: `adoption-trial.mjs`(2026-11-05 より前の env-check)・`org-assurance.mjs`(同)・`config.mjs`(事前点検は 2026-10-24 から。2026-10-23 より前の版)・`aggregate-evidence.mjs`(2026-10-23 より前の構成)・`generate-profile.mjs` の「旧い D-0 にはこの欄が無い」を「この欄が無い D-0 では」へ。試験の正規表現 2 か所(`test-env-check.mjs:176`・`test-loosening-decider.mjs:832`)も合わせた。日付は `git log -S` で、その文言・欄を足したコミットの日付(推測を含む: 版を日付で言えるのは確かめた範囲のみ) |
| 9 低 | D-0 節12 の不一致は README の節 25 で開示(旧い生成を一致と受ける分岐は足さない) |
| ADR 例示(低) | `adr-write/SKILL.md:65・93`・`templates/02-adr.md:16` を `ADR-<番号>`・`ADR-MMM の決定 n`・`ADR-MMM(全部)` へ。`check-decisions.mjs` は様式の見出し・状態の行を読み、この例示の文は読まない(先に確かめた) |

## 試験
`node --check` 触った全スクリプト通過。test-loosening-decider(新 4 場面を含め全通過)・test-adoption(124)・test-edition-end(110)・test-check-delegation(83)・test-roster-rules(237)・test-roster-ids(64)・test-coverage-scope(79)・test-check-pr(328)は通過。test-env-check は Windows では省かれ、出力なし(確かめていない。正規表現の更新は読みのみ)。

## 採らなかったもの
なし。ただし未確認: 通しの `generate-profile.mjs --change` 実行・旧い D-0 での `check-d0`・test-env-check(WSL 要)。IMPL 番号を含む README 見出しは上記の理由で据え置き。
