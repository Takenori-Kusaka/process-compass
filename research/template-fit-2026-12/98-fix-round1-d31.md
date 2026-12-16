# 98 束 D31 の独立の突合 1 巡目の直し(2026-12-16)

`97` の所見を `89` §4 の向きで直した。template のコミットは 3 つ(下の表)。bundle は `E:/Github/process-compass/tmp/d31/template-fix1-{shiprecords,branch,docs}.bundle`。

| 所見 | 直した所在 | template のコミット | 流した試験 | 残したもの |
| --- | --- | --- | --- | --- |
| M-1 | `scripts/gate/ship-records.mjs` に G-7 の 2 条件(省略でない `g7NotOmitted`・有効 `g7Active`)を置き、`aggregate-evidence.mjs`(:4006・:5068)と `next.mjs` が同じ定義から読む。注記は未達の構成で引き継ぎ・負債を求め、欠陥の台帳は求めない。集約の挙動は変えない | 9e574c0 | test-next-records(167)・test-aggregate-records(212)・test-aggregate-drift(31)。test-aggregate-wiring は 120 秒を超え完走を確かめていない | - |
| M-2 | 同ファイル。知財の検査記録・標識の走査記録を `SHIP_RECORDS` から外し、未作成に数えない(注記に「出荷の経路で作られる」と 1 句)。手元で作る 3 件だけを数える。注記は 1 行のまま。定数は集約が引くので残した | 9e574c0 | 同上。試験は 3 件・G-7 の省略・未達の場面を足した | - |
| M-3 | `CLAUDE.md` の「ブランチとコミット」の行へ「タスクのブランチ名は `feature/<機能ID>-task-<N>`(`/pit` が実装中の見分けに使う。当たらなければ実装前に倒れる)」を戻し、`claude-md-resident.json` の CR-076 の核を合わせた。CR-077(commit.md の所在)は戻さず、末尾の「詳細」の行へ「ブランチ名・コミット種別・マージ方式」を寄せた。重複の行「トレーラはメッセージの末尾の段落に書く」と CR-0xx(commit.md と G-5 の行が覆う)を引いた | aac984c | test-claude-md-resident(通過)・test-init-g5(208)。test-edition-end は途中(claimWith の集約が evidence.json を作らず落ちる)で止まるが、変更前の版(9e574c0 の前)でも同じ場所で落ちる(この束の変更によらない) | 字数: CLAUDE.md +2、claude-md-resident.json -98 |
| M-4 | `.claude/skills/process-init/SKILL.md` 手順6 の 8: 「最初の PR(手順8)」を「最初のコミット(手順8)」へ。手順8 の本文は束9 | 720d35c | test-claude-md-resident | - |
| M-5 | 同ファイル: 型の様式を「初日に要るもの」(初回の回答)の側へ移し、「後からは入れられません」と添えた。「問いは足しません」を引いた。「見込み(確かめていない)」は残した | 720d35c | 同上 | 生成の出力(`generate-profile.mjs:7096`)が「回答に q-product-type を書いて、もう一度実行」と案内し、構成の手の編集の禁止と食い違う点は直していない。束7(K-50・量)で扱う |
| L-1 | `gates/G-7.md:9`: 「(remote から引けないときだけ、無いと止まる)」 | 720d35c | - | - |
| L-4 | `implement/SKILL.md:193`: 「足す起案をします(指示資産の行に従う)」 | 720d35c | - | - |
| L-5 | `.github/PULL_REQUEST_TEMPLATE.md:20`: 「確かめていないことは、その旨を添えて書いてよいです」 | 720d35c | - | - |

量(M-4・M-5・L-1・L-4・L-5 の 4 ファイル。字数): 差し引き -34(直しで +35 と、G-7.md の「PR を経ずに入れたコミットには、トレーラ Risk・Verification が要る」の 1 文 -69。`recording.md:192` に同じ内容がある)。

直さなかったもの: L-2・L-3・L-6(引いたまま)、L-7(束9 へ)。M-5 の生成の出力の食い違い(上の表)。
