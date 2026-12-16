# 87 束 D30 独立の突合 1 巡目の直し(H1・L1・L2 は議長が直す)

template のコミットは bundle を `E:/Github/process-compass/tmp/d30/template-fix1-<名>.bundle` へ退避済み。

| 所見 | 直した所在 | コミット | 確かめた試験 |
| --- | --- | --- | --- |
| M1 | 本体 `src/data/impl-untraced.yaml` に `scripts/gate/usage.mjs` を library で登録 | 本体(本記録と同じコミット) | `node scripts/check-impl.mjs` が終了コード 0 |
| M2 | `template/adapters/python-uv.json` の licenses を `node "{root}/scripts/gate/ip-clearance-python.mjs" --uv` へ。`ip-clearance-python.mjs` が `uv run --locked python` で実行の路を解き、`uvx pip-licenses --python <路>` を引数の配列で呼ぶ(シェルを通さない)。選んだ理由: 置換語は adapter.mjs が uv を起動する必要があり、node・go の値の置換と型が違う。呼ぶ側で解くほうが変更が小さく、cmd.exe でも sh でも同じに動く。`test-adapter.mjs` に、`$(`・バッククォートが無いことと、uv が解けないときに分かる理由(::error::)で失敗することを足した | template c93daf2 | test-adapter 240 件通過 |
| M3 | `template/scripts/gate/usage.mjs` の `usageText` を、1 行目と呼び方の行(`node scripts/` を含む行)だけにし、番号・ADR・process-compass を含む括弧・行を除き、20 行以内に収める。呼び方の行が無ければ `node scripts/gate/<名>` を補う。`test-usage.mjs` に 22 本すべての確かめを足した | template ba4bf4f | test-usage 33 件通過 |
| M4 | `template/CLAUDE.md:43` と `.claude/skills/pit/reference/handoff.md:51` の行を「強制層・指示資産(`.claude/**` 等。書き込みを遮断するのはフックの対象だけで、残りは承認の経路)」へ言い換えた。claude-md-resident.json の照合はこの文を固定していなかったので改めていない | template 40c7a6d | test-claude-md-resident 通過 |
| L3 | `aggregate-evidence.mjs` の `supersededByLater` で、打ち消す側も `judgeOk !== false` に限った。`test-aggregate-wiring.mjs` に、AI 名義の通過は数えない場面と、AI 名義の後の差し戻しが名簿の人の通過を打ち消さない場面を足した | template 86cb754 | WIRING_ONLY=g4records で 6 件通過。全量も直前に通過 |
| L4 | `test-defect-stages.mjs` に、表の行の「既知の欠陥なし」へ直し方の文が付くことの確かめを足した | template b996345 | test-defect-stages 14 件通過 |
| L5 | `adapter.mjs` で、`{tmp}` を使うコマンドのとき、一時の置き場の路に `"`・`$`・バッククォート・`%`・改行があれば RUNNER_TEMP を案内して失敗にする。試験を足した | template ec41a6d | test-adapter 240 件通過 |

残件: python-uv は「コマンドは POSIX のシェルを前提にする」の注記が残る(audit の `&&` 連結などは cmd.exe でも通る形)。M2 の試験は Windows の代役が .cmd のため、uv の実起動までは確かめていない(解けない場合の失敗だけを確かめた)。
