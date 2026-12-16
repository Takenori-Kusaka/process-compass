# 86 束 D30 の独立の突合 1 巡目(2026-12-16)

実装を書いていない別の文脈として、差分そのもの(template `origin/main..main` の 18 コミット、本体 `origin/main..HEAD` の `src/`)を読んだ。基準は `30-ruling.md` §1 原則2・§5・§10(#37・#46・#47)、`85-ruling-supplement-d30.md`、`41-owner-answers.md`。実装の記録 82〜84 は、所見をまとめた後に照合のためだけに読んだ。

流した試験(すべて通過): test-usage 10・test-brief-estimates 19・test-approval-roles・test-scaffold-todo 7・test-guard-bash 69・test-claude-md-resident・test-adapter 237・test-aggregate-wiring 74・test-defect-stages 13・test-init-g5 208・test-cl-judgment 172・test-next-records 161・test-adoption 124・test-aggregate-records 212。本体の `node scripts/check-template-fields.mjs` は通過。**`node scripts/check-impl.mjs` は失敗**(所見 M1)。

## 所見

### H1(高) 日付の順の検査を外したことが、採用済みの ADR-0291 決定3 を新しい ADR なしに覆している。IMPL-0884 の note は、逆の決定を根拠に挙げている

- 所在: `template/scripts/gate/check-g1.mjs:151`(検査を除いた)、`src/content/docs/phase4-process-design/lifecycle.md:326`(IMPL-0884 の note の「決定の記録: ADR-0289 決定1・決定2、ADR-0291 決定3」)、`src/content/docs/adr/0291-…md:92-99・177`
- 事実: ADR-0291 決定3 は「旧い様式の承認日の逆は、これまでどおり止めます。判定日が企画書より後の逆も、これまでどおり止めます」と決め、「確認できない日付がある」の表示を G-1 の判定者の材料に必ず出すとした(:99)。採らなかった案の表(:177)には「順序の検査を外す」があり、理由は「読める日付の間の逆の検出を失う」である。ADR-0289 決定1 の第2箇条(順序の検査に使う D-0 の日付)も、この検査を前提にしている。本束は検査と表示の両方を除いたが、一部置き換えの ADR は書かれていない(83 項目4 も「ADR-0291 などの履歴の本文は書き換えない」とだけ書く)。直した IMPL-0884 の note は、なお「ADR-0291 決定3」を決定の記録として挙げる
- なぜ問題か: CLAUDE.md「採用済み ADR の本文は書き換えない。決定変更は新 ADR で置き換える」に反する。読み手が決定の記録を辿ると、実装と逆の決定に着く(表示と実態の食い違い)。裁定 §6 S-7 は IMPL-0884 の note の直しを編集の指摘(ed)に分けたが、同じ裁定が K-33 と ADR-0084 では一部置き換えの ADR を要るとした(S-8)。採らなかった案として記録された案を採る変更は、ed ではない。2.8「順序は定めません」との整合という理由は ADR-0291 自身が「この検査は、標準より厳しい見本の選択です」と書いて承知していた
- 直し方の向き: ADR-0291 決定3(順序の検査の部分)と ADR-0289 決定1 第2箇条を一部置き換える ADR を書き、両 ADR のステータスの節に注記する。IMPL-0884 の note の「決定の記録」を新しい ADR へ替える。議長は §6 S-7 の分類を改める

### M1(中) 新設の `scripts/gate/usage.mjs` が実装マークの逆向きの追跡に登録されておらず、`npm run check` が落ちる

- 所在: `template/scripts/gate/usage.mjs`(新設)、本体の `src/data/impl-untraced.yaml`
- 事実: `node scripts/check-impl.mjs` が終了コード 1。問題は 1 件だけで、「テンプレートの scripts/gate/usage.mjs が、降ろし先の登録簿にも除外の一覧にもありません」
- なぜ問題か: push の前の全検査と CI が通らない。83・84 の確かめは `impl:write` の通過だけを見ており、この落ちを拾っていない
- 直し方の向き: `impl-untraced.yaml` へ理由 `library` で登録する

### M2(中) python-uv の licenses に `$(...)` が残り、Windows で不具合 1 と同じ型の偽の失敗が残る

- 所在: `template/adapters/python-uv.json:13`(`--python "$(uv run --locked python -c 'import sys;print(sys.executable)')"`)
- 事実: `adapter.mjs` は `spawnSync(command, { shell: true })` で実行するので、Windows では cmd.exe が `$(...)` を展開しない。単一引用符も cmd.exe では引用にならない。補い §1 は「licenses のコマンドの環境変数」を不具合 1 と同じ型として直したとするが、直したのは node・go だけである。python-uv の audit は直っている
- なぜ問題か: Windows の python-uv の採用者では、G-5 基準8 の段 licenses が利用者の誤りに見える形で落ち続ける。「同じ型を直した」という記録と実態が食い違う
- 直し方の向き: 実行の路を値で置く置換語を足すか、`ip-clearance-python.mjs` の側で実行の路を解くなどで、シェルのコマンド置換に頼らない形へ。直さないなら補い §1 に範囲を書き、残件として開示する

### M3(中) `--help` が先頭のコメントをそのまま出すので、検査の出力に Issue 番号・ADR 番号が出るようになった

- 所在: `template/scripts/gate/usage.mjs:13-21`(`usageText`)、呼ぶ 22 本
- 事実: 22 本の `--help` の出力に、`process-compass` 17 か所、`#288` 8・`#286` 4・`#428`・`#321`・`#315` 各 3、`ADR-0115` 2・`ADR-0244` 1 などが出る(例: `aggregate-evidence --help` の 35・40・45 行目)。`check-pr --help` は 116 行、`aggregate-evidence --help` は 48 行
- なぜ問題か: 束の制約(検査の出力に ADR 番号・Issue 番号を足さない)と、K-60・#468(採用チームに標準の ADR を辿らせない)に反する。これまではコードのコメントにしか無かった番号が、利用者が読む出力の経路に乗った。使い方の量も、案内として長い
- 直し方の向き: `usageText` が番号を落とすか、使い方の行だけを出す(先頭の `node scripts/gate/…` の行とその直後の説明まで)。K-60 の番号の除去(束9)と順序を合わせるなら、その旨を残件として開示する

### M4(中) 不具合 14・#46 は、裁定の向き(CLAUDE.md の文を実態に合わせる)では直っていない。#46 を閉じる根拠にならない

- 所在: `template/CLAUDE.md:43`(「強制層(`.claude/**` 等)」)・`:146`、`template/.claude/skills/pit/reference/handoff.md:51`。直したのは `.claude/guard.json:2` と `README.md:358` だけ
- 事実: #46 の本文の問いは「`.claude/**` を強制層と宣言しているのに、初期化の後も `.claude/skills/**` は遮断されない」ことである。本束の直しは「出荷時は空で、初期化の後に遮断する」という時点の表示で、skills の宣言と遮断の食い違いには触れていない。83 項目6 は「CLAUDE.md は遮断が有効とは書かない」として CLAUDE.md を直さず、#46 を閉じてよいとしている
- なぜ問題か: 裁定 §5 不具合14 と §10 #46 は CLAUDE.md の文を直す向きを決めていた。実装はこれと違う向きを取ったが、その裁定の記録が無い。#46 を閉じると、宣言と遮断の食い違いが開示されないまま残る
- 直し方の向き: 議長が「CLAUDE.md:43・146 の `.claude/**` は承認の経路(needs-platform)の宣言で、遮断の宣言ではない」と裁定して #46 に書くか、CLAUDE.md の該当の行に「`.claude/skills/**` は遮断しない(承認の経路で扱う)」と足す。常駐の規則の照合(claude-md-resident.json)が文を固定しているなら、照合の文も同じ変更で改める

### L1(低) IMPL-0884 の note が、`check=machine` で機械が何を確かめるかを書いていない

- 所在: `lifecycle.md:326`、`template/scripts/gate/test-brief-estimates.mjs:145-149`
- 事実: note は確かめないことだけを書く。試験の `IMPL-0884:ng` は「企画書が無ければ G-1 の入口が失敗する」で、note はこれに触れない。旧い note にあった、安全重要度の判定の記録の追跡先(IMPL-0449)の名指しも落ちた(impl-inventory.yaml の note には残る)
- 直し方の向き: H1 の ADR と合わせて、「機械が確かめるのは企画書の実在。D-0 の承認は IMPL-0679、判定の記録は IMPL-0449、表の承認は IMPL-0453」と書く

### L2(低) 補い §3 の事実の 1 点が不正確。G-7 の手引きの「書く」は §10 #81 の「書いてよい」と違う

- 所在: `85-ruling-supplement-d30.md` §3、`deliverable-templates.md:812・821`、`template/.claude/skills/gate/gates/G-7.md:39`
- 事実: 補いは「確認していない事項の欄は、決断の記録にだけある」と書く。第6章 テンプレ4 の欄の出所の表(:812)と様式の注記(:821)は、確認していない事項をゲートを限らない人が書く欄として挙げている。様式の本文で置き場を持つのが決断の記録だけ、というのが正確である。裁定の結論(欄は足さない。既存の「人が判断する項目」で受ける)は、第4章 :160 と第6章の読みとして成り立つ。手引きの文は「判定者本人が…書く」で、§10 #81 の「義務にしない(書くでなく書いてよい)」と違う。第4章 :160 が「判定者本人が書く」と定めるので新しい義務ではないが、§10 との違いの記録が無い
- 直し方の向き: 補い §3 の事実の文を直し、§10 #81 の「書いてよい」を「書く」(第4章 :160 による)へ改めた旨を記録する

### L3(低) G-4 の記録用ブランチの読みについて、試験の穴と、打ち消しの扱いの非対称が 1 つずつある

- 所在: `template/scripts/gate/aggregate-evidence.mjs:3763-3787`、`test-aggregate-wiring.mjs:520-546`
- 事実: 帰属の強さは G-3 の記録用ブランチの読み(:3858-3862)と同じである。判定者が名簿の人で AI の名義でないことを見て、帰属の裏づけは formAttribution が自己申告として開示する。基底の写しは judgeOk を見ないので、記録用ブランチの側が弱いわけではない。AI の push はフック(guard-bash.mjs:179)と records のルールセットが受ける。偽の G-4 の通過を作れる新しい経路は見つからなかった。一方で、試験には判定者が AI の名義の場面が無い。また `supersededByLater` は打ち消す側の judgeOk を見ないので、名簿の外の者が書いた記録用ブランチの「差し戻し」が正当な通過を打ち消せる。これは欠けを出す側に倒れ、`reviewSupersededByLater` は judgeOk が偽のものを除くので非対称になる
- 直し方の向き: AI の名義の場面を 1 件足す。打ち消しの側でも `judgeOk !== false` を見る

### L4(低) 不具合 18 の直し方の文に試験が無い

- 所在: `template/scripts/gate/verification-trace.mjs:493-499`
- 事実: 手で確かめた。表の行に「既知の欠陥なし」を書いた台帳で、problems に直し方の文が付いた。ただし、これを固定する試験は無い

### L5(低) `{tmp}` の値は確かめずにコマンドへ置かれる

- 所在: `template/scripts/gate/adapter.mjs:150-158`
- 事実: `{licenses}` と `{licensesComma}` は `"`・`$`・バッククォート・`\`・`%`・改行を拒む。`&|<>^` と空白は、二重引用符の中で cmd.exe でも sh でも字のまま通る。試験で、注入の形が置かれずに失敗することを確かめた。`{auditLevel}` は既知の値だけになる。`{tmp}`(RUNNER_TEMP か os.tmpdir)は確かめていない。`%`・`"` を含む一時の置き場の路では壊れる。起きにくい

### L6(低) g5-local の `--base` が無いときの起点は、CI の PR と揃わない

- 所在: `template/scripts/gate/g5-local.mjs:94-95`
- 事実: `--base` が無いと HEAD^ を使う。CI の PR は `origin/<base>` を使う(gate-g5.yml:308-313)ので、複数のコミットを持つ作業ブランチでは測る範囲が違う。注記は「CI の手動の実行と同じ」と正しく書く。不具合 2(引数を渡さず誤った案内が出る)は直っている

## 所見の無かった確かめ

- 不具合 1(audit): node の `{auditLevel}`、python-uv の `{tmp}` は値で置かれる。print の出力にも変数の参照が残らない。`PIT_IN_*` の環境変数も渡し続けるので、採用者の独自のアダプタは壊れない
- 不具合 2: coverage-check へ `--base` を渡す。CI と同じ 3 段の起点のうち、手動の実行の段に揃う
- 不具合 3: PROCESS-PROFILE.md の「次のような質問」は、表を例と読める。問いの数を書かない
- 不具合 4・#47: 出荷の settings.json と generate-profile は、guard.enabled に依らず `gh pr merge` を拒否する(standardReview)。ask には残らない。CLAUDE.md:109「権限設定(常に拒否)」、claude-md-resident.json CR-037(核の文言に権限設定の語を含まない)、rulesets/README.md:57、implement/SKILL.md:183 と食い違わない。test-init-g5 と test-adoption の拒否の期待とも合う
- 不具合 5: 事前点検の止めの条件(@OWNER の有無)は変わらず、文だけが直った。process-init/SKILL.md と README:650 も同じ文になった
- 不具合 8: 回答に q-product-type が無ければ様式を替えず、その旨を出す。既定の revenue は無くなった
- 不具合 9: scaffold の package.json に `type: module` が入る(試験あり)。既にある package.json は上書きしない
- 不具合 12(検査の外し方の形): 検査は丸ごと除かれ、警告や notice への格下げは無い(原則2)。check-g1 のほかの検査(企画書の欄・TBD・安全リスクアセスメント表の承認)は残る。除いた import の取り残しも無い(試験が通る)。D-0 様式 節11 の文も実態に合う。test-approval-roles から除いた 1 件は、順序の表示の期待だけだった
- 不具合 13: 表から外す裁定の扱いのとおり(読みで確かめた。85 §2)
- 不具合 16: 帰属の強さは L3 のとおり。弱くなっていない
- 不具合 17: 空の行 `| | … |` は `parseLedger` が読まない(D-NNN の行だけを読む)。見本は表の外へ出た。記名の例は既存の欄「承認した者」の書き方で、新しい欄ではない
- 不具合 19: known の一覧は、ワークフロー(ship-evidence・assurance-period)・スキル(pit・implement)・試験・e2e-fixture が渡す引数をすべて含む(aggregate: from・to・period-from・period-to・exception-day・previous・repo、g5-local: base・pr・no-install、next: role・pickup・from・scopes・offline・brief・json・remaining-periods・confirmed・today)。知らない引数で止めるのは、検査を強める側に倒れる。`--pickup` の終了コード 2 は、非 0 で着手しない手順と合う。実行したスクリプトかどうかの判定は、既存の isMain と同じ比べ方なので、Windows と Linux の差は増えない。22 本とも `--help` は終了コード 0 で、検査を始めない
- 補い §1 licenses(node・go): 置換の形と注入の拒否は L5 のとおり。試験あり
- #37: README の「隔離と許可する宛先はシェルだけ。WebFetch・ブラウザの道具は外」は、sandbox の設定の範囲の表示として実態と食い違わない
- 束の制約: 新しい欄・様式・ゲートの検査は足していない(新しい自己試験 test-usage を gate-g5 の自己試験に 1 本足した)。承認者の氏名・記名・日付の欄は足していない。様式・スキル・手引きの追加行に ADR 番号・Issue 番号は無い(試験の名の IMPL 番号は既存の対の規約)。G-7.md は 1 行足し、2 か所を縮めた
- 補い §3 の裁定の結論(欄を足さない。標準の文を直さない): 第4章 :156-160 と第6章 :808-893 の読みとして成り立つ(事実の 1 点は L2)
