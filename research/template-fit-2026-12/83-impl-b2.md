# 束 D30 束2 の実装の記録

template の識別子は短縮形。bundle は `E:/Github/process-compass/tmp/d30/template-b2-*.bundle`(最後の `-7-sandbox` が全部入り)。本体のコミット: 099c806f。本体の template の参照(submodule の指す先)は進めていない(対の push のとき議長が進める)。

## 項目 1: licenses のコマンドの変数(不具合 1 の続き)

- 原因: adapters/node.json:12 の `"$PIT_IN_ALLOWED_LICENSES"`、adapters/go.json:12 の `$(printf … | tr …)`。cmd.exe は展開しない。ほかのアダプタ(python 系・none・undetermined)に同型は無い(grep)
- 直し: 置換語 `{licenses}`(`;` 区切り)・`{licensesComma}`(`,` 区切り)を scripts/gate/adapter.mjs へ足し、値を直接置く(audit の `{auditLevel}`・`{tmp}` と同じ仕組み)。値に `" $ ` \ % 改行` があれば、置かずに失敗にして直し方を出す(空白・括弧は二重引用符の中に収まる)。環境変数 PIT_IN_ALLOWED_LICENSES は残した(ip-clearance-python.mjs が読む)
- 確かめ: test-adapter.mjs に 3 件(node の空白・括弧を含む値の置換、引用符を含む値で失敗、go の `,` 区切りで printf・tr が残らない)。全 237+3 件通過
- コミット: f7696dd
- 残し: `;` や `,` を値の中に含む場合は区切りと区別できない(SPDX の識別子には出ない)。検査しない

## 項目 2: gh pr merge の ask と deny(不具合 4)

- 原因: .claude/settings.json の ask(69 行)にあるのに、フック guard-bash.mjs は guard.enabled に依らず拒否する。生成(scripts/init/generate-profile.mjs の standardBash)は guard.enabled の構成だけ deny へ入れ、無効の構成では ask のままだった
- 直し: settings.json で ask から deny へ移した。生成は standardBash から standardReview(guard.enabled に依らず残る群)へ移した。CLAUDE.md の行を「権限設定(常に拒否)」へ。test-guard-bash.mjs のコメントの語だけ合わせた
- 確かめ: test-guard-bash 69 件、test-init-g5 208 件、test-claude-md-resident 通過
- コミット: 2a7e520
- #47 との突合(本文を読んだ): #47 の線は「承認済みの門の下流で、承認が対象を一意に特定している発行は実行してよい」。`gh pr merge` の拒否は、AI の担い手による PR のマージ(承認・レビューの門そのもの。標準 第3章 3.5.3、第4章 G-5)に掛かり、承認済みの発行の実行(マージの後の公開の工程)とは別の操作。マージはワークフローが行う。食い違わない。#47 の受け入れ条件は本文に節として無く(現状・問題・根拠・提案の構成)、禁止事項 9 と「不可逆4操作」の書き分けが対象。今回の変更は #47 の範囲に入らない

## 項目 3: 事前点検の順序(不具合 5)

- 原因: scripts/gate/preflight.mjs:212 の直し方が「@OWNER を名簿(people[].accounts)の人の個人のログイン名へ置き換える」。名簿は初期化の後にできる。検出そのものは置き字の有無だけ(既にそのとおり)で、文が名簿を先に求めていた
- 直し: preflight.mjs の直し方、process-init/SKILL.md:31、README.md:650 を「所有者にする人の個人のログイン名へ。名簿との照合は初期化で名簿を決めた後」へ。名簿の照合(roster-ids・check-pr)は元から名簿の後で、新しい義務は無い
- 確かめ: test-adoption 124 件通過
- コミット: 52517d6

## 項目 4: 日付の順の検査 C-010(不具合 12)

- 原因: check-g1.mjs:150-203 が D-0 承認日 ≤ 節16 の判定日 ≤ 企画書の最後のコミットの日付を比べて失敗にしていた。標準 2.8 は順序を定めない
- 直し: ブロックを丸ごと除いた(警告にも格下げしない)。execFileSync・parseClRecord・dateOnly の import を除いた。試験 test-brief-estimates.mjs は順序の期待 13 件ほどを、「日付が逆でも順序で止めず順序の表示も出ない」の 1 件へ。IMPL-0884:ng の目印は、企画書が無いと G-1 の入口が失敗する 1 件で置いた(目印が無いと impl:write が落ちる)。test-approval-roles.mjs の「順序」の 1 件を除いた。templates/00-d0-governance.md:412 の順序の文を「日付の前後は検査しません(標準 2.8 は順序を定めません)」へ。gate-entry.yml のコメントから順序の語を除いた(fetch-depth は変えていない)
- 本体: lifecycle.md:326 の IMPL-0884 の note(日付の前後を比べないへ)と src/data/impl-inventory.yaml:3317 の note を直し、impl:write で台帳を再生成。規範の文は変えていない。state・check の値は据え置き(規範の「そろえること」の実装は IMPL-0679・0453 が追う旨を note に書いた)
- 確かめ: test-brief-estimates 19 件、test-approval-roles 通過、本体 impl:write 通過(降りていない一覧の出力のみ)
- コミット: 54baaab、74355a8(試験の目印)。本体 099c806f
- 注: C-010 は監査の通し番号で、スキル・手引き・知識ベースに引く所在は無かった。本体の worktree には node_modules が無く、主の node_modules へのジャンクション(d30/node_modules)を作った(git に載らない)
- 残し: ADR-0291 などの履歴の本文は書き換えない

## 項目 5: タスクの粒度の矛盾(不具合 13)

- 読んだ結論: 矛盾なし。理由: (1) 「細切れに分割しない」(179 行)は行数に合わせた分割への制止、「関心事で分け直す」は関心事が複数混ざったときの分割で、基準が別。(2) 179 行の「分け直す」の主語は読み切れず差し戻されたレビュアの指摘への対応で、implement/reference/task-size.md:32 が「実装計画へ戻して関心事で分け直す(読み切れるかを確かめるのは G-6 のレビュア)」と書き、レビュアが分けるのではなく差し戻し先の作業が分けると読める。180 行の「自分で細切れにせず人へ伝える」は、大きさが確認を要すると分かった時点の話で、衝突しない。文は変えず、表から外してよい
- 変更なし

## 項目 6: guard.json が空なのに守ると書く(不具合 14・#46)

- 原因: .claude/guard.json:2 の note「エージェントの操作で書き換えられません(guard-write.mjs が protectedPatterns で遮断します)」と、README.md:358「書き込みの遮断(強制層・…)」。出荷時の protectedPatterns は空で、初期化(generate-profile.mjs の guardObj.protectedPatterns)が埋める。CLAUDE.md は遮断が有効とは書かず、強制層の行(43)はラベルの振り分けの表で実態と食い違わない。常駐の規則(claude-md-resident.json:151)が文を固定しているので触らなかった
- 直し: guard.json の note と README の 1 行を「出荷時は空で、遮断は初期化の後。自己修正のロック中のテストの遮断は初期化の前から有効」へ。出荷時から埋める案・skills を遮断に足す案は採っていない
- 確かめ: test-guard-write 63 件、test-claude-md-resident 通過
- コミット: a071e89

## 項目 7: sandbox の範囲(#37)

- 読みの結論: settings.json:125-131 の sandbox の enabled・allowUnsandboxedCommands・network.allowedDomains は、Claude Code の sandbox の仕組みとしてシェル(Bash とその子)にだけ掛かる。WebFetch は権限規則(`WebFetch(domain:…)`)、MCP とブラウザの道具は各ツールの権限で扱われ、sandbox の許可ドメインは及ばない(Claude Code の文書の記述と、README の既存の文「隔離はシェルだけ」から。この環境では文書を取得していない。読みで、実機の確認はしていない)
- 既存の案内(README:408)は「ファイルの道具・MCP・フックは隔離の外」。WebFetch とブラウザの道具の記載が欠けていたので、同じ 1 行の中で足した(「隔離と許可する宛先はシェルだけに掛かります。ファイルの道具・MCP・フック・WebFetch・ブラウザの道具は外です」)
- コミット: 32762d8
- 残し: WebFetch・MCP を宛先で止める設定は足していない(新しい制約は束の範囲外。#37 の受け入れ条件 1 の続きとして議長が扱う)

## 受け入れ条件の確かめ

#37(受け入れ条件 5 つ。本文を読んだ):

| 条件 | 結果 |
| --- | --- |
| 1 外部ホストへの発行が設定を編集せずには実行できない | 一部。シェル経由のネットワークは既定拒否(allowedDomains)。WebFetch・MCP・ブラウザの道具は及ばない(項目 7)。満たさない |
| 2 拒否が denied.log へ記録される | 一部。フック(guard-write・guard-bash)の拒否は記録する。sandbox のネットワーク拒否は記録しない(Claude Code の仕組み。フックを経ない) |
| 3 禁止事項 9 が基準の形 | 一部。CLAUDE.md:70 の行は 5.5.1(c) の基準を引くが、例の列挙(Claude Artifacts・Pastebin)が残る。「止める仕組み」は指示文のまま |
| 4 「不可逆4操作」の語が無い | 満たす(grep で template に 0 件) |
| 5 決裁者へ届く経路が 1 つ以上 | 本束では確かめていない(案件ごとの確認) |

→ #37 は閉じない(1・2・3 が残る)。#27 は本文に受け入れ条件の節が無く、結論が #37 へ移された(標準へ工程を足さない)。#27 は #37 に従う。#46 は項目 6 で表示が実態に合ったが、skills を遮断に足す案は採らないと裁定済みなので、本文の問い(宣言と遮断の一致)は表示の側で解いた。閉じてよい(議長が判断)。#47 は本束の変更と食い違わず、本束の範囲外(禁止事項 9 と不可逆の書き分け)で、残る。

## 試験

回帰の全量は流していない。流したもの: test-adapter、test-guard-bash、test-init-g5、test-adoption、test-claude-md-resident、test-brief-estimates、test-approval-roles、test-guard-write。
