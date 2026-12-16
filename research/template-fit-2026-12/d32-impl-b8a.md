# 束 D32 束8a の実装の記録

template のコミット(起点 185b316 の後。bundle は tmp/d32/template-b8a-*.bundle)

| 項目 | コミット | 直した所在 |
| --- | --- | --- |
| K-33 | f505fe7 | `scripts/gate/claude-md-resident.mjs`(規則に tier=floor/extended。`[機械]` の行と「テンプレートの運用の規則」の節が extended。`missingResident` は既定で floor だけ、`{all:true}` で全規則。`omitProblems` は reason だけ)、`claude-md-resident.json`(tier を付与・note)、`check-process-rules.mjs`(構成の `claudeMd.residentCheck` を読む。approvedBy の案内を除去)、`scripts/init/generate-profile.mjs`(settings の `claudeMd.residentCheck`: 検証・保持・出力は all のときだけ・緩める向きの差分・PROCESS-PROFILE の行)、`process-change/kinds/settings.md`、試験 `test-claude-md-resident.mjs`・`test-init-g5.mjs` |
| K-58 | 3e6e6e9 | `.claude/skills/graft/`・`.ignore` を削除。CLAUDE.md の「コードの探索」節、常駐の規則の一覧の節と 3 規則、settings.json の許可 8 行・拒否 2 行、generate-profile の standardExternal、.gitignore・AGENTS.md・README(始め方の段・「コードの探索は graft を通す」節を 1 行の案内へ)、scripts の走査除外 'graft' |
| K-34 | e0f65f7 | CLAUDE.md の表の「止める仕組み」の詳細を縮約、トレーラ・ブランチ名の説明を `reference/commit.md`・spec-write へ寄せた。核が変わったのは 1 行(ブランチ名の行)だけで、json の核を合わせた |

本体(コミット fc9433ad): ADR-0296(新規。ADR-0084 決定2 の一部置き換え。EV-0476)、ADR-0084 のステータスに置き換えの注記、`src/data/impl-targets.yaml` の claude-md-resident の説明、`template-repository.md`(常駐の照合の既定・omit・開示の行・graft の 3 行と所在 1 か所)、IMPL-0403 の note(graft の拒否を除き DO_NOT_TRACK だけへ)。`impl:write`・`evidence:write` で台帳を再生成。

## 試験
- test-claude-md-resident 通過(既定と all の対、omit の reason だけの試験を追加)、test-init-g5 210 件通過(claudeMd.residentCheck の 4 件を追加。節数 19→18)、test-adoption 124 件、test-self-heal 42 件、check-process-rules 通過
- 本体: lint:evidence・lint:impl・lint:refs・lint:scope・lint:provisions・lint:skills・test:impl・test:ci-wiring・test:template・test:fields 通過、textlint 通過
- 未完走: test-aggregate-drift・test-aggregate-records(120 秒の上限を超えた。graft の走査除外の語を外しただけ)、test:template-suite(110 秒で打ち切り)、lint:text(全体。編集した md は個別に textlint 済み)

## 量(前後)
- CLAUDE.md: 222 行・34,641 バイト → 217 行・33,382 バイト(K-58 の 5 行と K-34 の縮約。K-34 だけで約 1.2KB)。規則そのものは消していない。規則の文は大半が下限の規則で、所在へ移せる詳細は表の仕組みの列とトレーラの説明に限られた
- claude-md-resident.json: 規則 119 → 116(graft の 3 規則を除く)、節 19 → 18。既定で照らす規則は 119 件中 97 件(floor)、22 件が extended(K-58 の前)
- README: 617 → 596 行

## 裁定と食い違った事実・議長の判断が要る点
- DO_NOT_TRACK は残した。裁定は「graft だけのためなら外す」。generate-profile の注記と IMPL-0403 は、graft に限らず道具の利用統計の送信を既定で止める定めとして書いていた。graft を外したあとは、効かせる対象が他の道具になる。外すなら IMPL-0403 の廃止と test-init-g5 の項目の削除が要る
- 実装マーク `target=claude-md-resident` の `check=presence` は 41 件ある。このうち `[機械]` の行・運用の規則の行を指すものは、既定では照合されなくなった(構成が all のときだけ)。個々のマークの note は直していない。見直しの要否は議長に委ねる
- 構成の `claudeMd.residentCheck` の変更は、他の settings と同じく緩める向き(all から戻す)として差分に出る。preflight(持ち込みの事前点検)は構成の前に動くので、既定(floor)で照らす
- IMPL-0403 の note を graft の拒否を除く形へ直した(事実の一致のための編集)
- 規則の ID は振り直していない(CR-NNN の欠番が出る)
- kusaka-ai-skills の catalog への graft の事実の追記(PR)は出していない(外部の操作)。README に案内の 1 行だけ置いた
- 本体の `template` の参照(サブモジュールのポインタ)は進めていない(push 前の束のため)
