# 束 D30 束3 の実装の記録(不具合 16・17・18・19・10)

template のコミットは 4 件(束ごとの bundle は `E:/Github/process-compass/tmp/d30/template-b3-<項目>.bundle`)。本体側の変更は無い(実装マークの note・`src/data/*` と食い違う所は見つからず、`impl:write` は流していない)。

## 不具合 16(G-4 の判定記録が records にあると集約が読まない)

- 原因: `scripts/gate/aggregate-evidence.mjs` の `g4Passes`(旧 3759 行)と `g4Judged` が `gateDetails`(docs/gates)と写しだけを読んだ。記録用ブランチの様式は `recordSources.gates` にあるが、G-3 の経路(3841 行付近)でしか使っていなかった
- 直した所在: 同ファイル `g4Pool` を足し、`g4Passes`・`g4Judged` がそれを読む。基底に同名の複製がある様式は二重に数えない。判定者が名簿の人で AI の名義でないもの(`judgeOk`)だけを数える。`recordFromForm` を records.mjs から import
- template のコミット: `f2e4058`
- 確かめ方: `test-aggregate-wiring.mjs` に場面 `g4records`(通過の記録なし=欠落、records にだけある通過=欠落にならない、名簿にいない判定者・差し戻し=数えない)。WIRING_ONLY=g4records 4 件通過。全体 74 件通過。`test-spec-recheck`(103)・`test-aggregate-records`(212)・`test-records`(95)通過
- 選んだ向き: (a) 集約が records も読む。理由: G-7.md 手順3 と recording.md の「G-7 の判定記録は出荷の PR より前」(出荷の PR が records を複製して運ぶ)は、出荷の前に records へ置く手順であり、(b) の案内で「時点」を示すと、手順3 が「欠落を埋めてから判定へ」と書くのと矛盾する。G-3 が既に records の様式を読んでいるので、同じ経路にそろった。帰属の確かめ: 基底の写しの帰属の開示(`attributeForm`)は範囲内の様式にだけ掛かり、欠落には数えない。今回は G-3 と同じ強さ(名簿の人・AI でない)の確かめで足りると判断した。基底の複製が入った後は、従来どおり基底の様式を読み、写しの不一致の検査も残る
- 退けた案: (b) 案内が時点を示す。上の矛盾と、利用者が出荷の PR の前に偽の欠けを見る問題が残るため
- 残した点: records の G-4 様式の帰属(ホスティングの検証)は範囲内の対象でない限り開示されない。G-4 のためだけに新しい検査は足していない

## 不具合 17(技術負債台帳の見本の行)

- 原因: `templates/03-debt-ledger.md:9-11` の表に D-001〜D-003 があり、写すと D-003(期限 2026-10-15)が期限切れの例外になる
- 直した所在: 同様式。表は空の 1 行にし、例は表の外の箇条書き(行の先頭が `|` でない)にした。見本を code fence の表にしなかったのは、`parseLedger` が `|` で始まる行を fence の中でも読むため。欄は足していない
- template のコミット: `4e942f1`
- 確かめ方: 本体 `npm run test:fields`(`check-template-fields`・`test-template-fields`)通過
- 残した点: なし

## 不具合 18(「既知の欠陥なし」を表の行に書いた)

- 原因: `scripts/gate/verification-trace.mjs` `readDefectLedger` の「重大度の無い未解決の行」の文が直し方を持たない(旧 493 行)
- 直した所在: 同所。「既知の欠陥なし」を含む行があるときだけ、「表を空にして、本文に書く」を添える。様式 defect-ledger.md は変えていない
- template のコミット: `611d35c`
- 確かめ方: 該当の台帳を置いて `readDefectLedger` を直接呼び、文が出ることを確認。試験は足していない(既存の `test-results`・`test-plan-trace` は変更の影響なしと見て流していない。残した点)

## 不具合 19(--help)

- 原因: 検査スクリプトに `--help` の処理が無い。引数は各スクリプトが勝手に読む
- 直した所在: 新しい `scripts/gate/usage.mjs`(`usageGuard`)。`--help`/`-h` でスクリプトの先頭のコメント(使い方)を出して終了コード 0。strict にしたのは aggregate-evidence(`--from --to --previous --period-from --period-to --repo --exception-day`)・g5-local(`--base --pr --no-install`)・next(`--brief --json --role --remaining-periods --confirmed --scopes --offline --pickup --from --today`)。知らない `-` 始まりの引数は使い方を添えて終了コード 2。ほかの 19 本(preflight・spec-lint・self-heal・adoption-trial・verify-gate-contract・autonomy・check-d0・check-pr・check-delegation・check-decisions・check-process-rules・content-sampling・review-queue・review-order・org-assurance・enforcement-inventory・period-needed・agent-run-record・check-g1)は `--help` だけを受け、他の引数は従来どおり
- 既存の呼び出しの取りこぼし確認: `.github`・`.claude`・scripts・README の呼び出しと `e2e-fixture.mjs` の `runAggregate` を grep。aggregate は上の 7 つ、g5-local は `--base`、next は上の一覧で全部。`gate-g5.yml` に `test-usage.mjs` を足した
- 前提の引数の欠け: aggregate の `--repo` の欠けは `fail()` で出して処理を続け、欠落は最後に一覧で出るため、「1 つずつ止まる」実装ではなかった(終了コード 1 のまま)。この点は変えていない。起点の欠けは既定(直前のタグ、無ければ全履歴)で止まらない
- template のコミット: `77ef4e1`
- 確かめ方: 新 `test-usage.mjs` 10 件通過。実行で 22 本の `--help` を確認(adoption-trial は先頭の import 位置を直した)。関係する試験通過: aggregate-wiring 74・adoption 124・next-records 161・self-heal 42・spec-lint・template-copy 12・gate-node 29・check-delegation 83・delegation-wiring 27
- 残した点: strict の一覧は手書きで、スクリプトに引数を足したら一覧も直す必要がある(試験は実物の 3 本で `--bogus` だけを確かめる)。他の 19 本で知らない引数を止めるかは見送った

## 不具合 10(手で埋めた直後の D-0 生成区間の不一致)

- 結論: **CRLF が原因という推測は確かめられず、直していない**(裁定と食い違う事実。議長が補ってください)
- 事実: `generate-profile.mjs` の `d0SectionProblems`(3596 行)は比較の前に `\r\n` を `\n` にそろえる(`norm`)。実行で、テンプレートから生成した D-0 の LF・CRLF・生成の区間の境だけ LF の混在の 3 通りとも、問題は 0 件だった
- 節12 だけが一致しなかった事実と整合する別の原因の候補: 節12 の表は `renderAutonomyTable` が F.2 の Q1(D-0 表10。手で埋める欄)を読んで文が変わる(`safetyPartStop(q1)` と `l3ScopeIds`)。Q1 を手で埋めると節12 が構成と食い違い、メッセージは「附属書F F.2 の回答を改めたときは、生成区間を作り直してください」と既に書いている。ただし、委任を許さない構成と、上限が L3 未満の構成では表が Q1 で変わらないため、試走の構成で再現できたわけではない(合成した構成では変わらなかった)
- 残した点: 試走の構成(04 の手順)で F.2 の Q1 を埋める前後に `check-d0` を流して確かめるのが次の一手。確かめるまで、Q1 は原因の候補であり、確定していない
