# 実装 3a(語の改名)の記録

- 改名: 見本の「確約範囲(・コア指定)のパス」を「保護するパス」へ。A 判定 63 行(19 ファイル)。1 行ずつ前後を読んで選んだ行番号の一覧に限り、語形ごとの置換表で直した。
- 補足: README の橋渡し(本体の標準でいう「保護するパス」)は不要になったため外した。mode.md:75 は ADR 番号を外した。`コア機能・確約範囲のパス` は `コア機能・保護するパス`(check-pr.mjs:1329 と test-deferred-review.mjs:294,492 を同時に)。
- 規則データの複製は変更なし(確約範囲 0 件)。
- 確かめ: test-deferred-review 139 件・test-check-delegation 83 場面・test-adoption 124 件が通過。主要 mjs の構文検査 OK。test-check-pr は 120 秒で終わらず止めた(未確認。変更は表示の語だけ)。
- 残した 15 行はすべて計画の層(SC-M)で変えない: SG.md:21、profiles/{internal,oss,revenue}/templates/06-project-brief.md と templates/06-project-brief.md の表の行と実績の行、templates/00-d0-governance.md:200,206,253、templates/11-quality-assurance-policy.md:62、next.mjs:1730(SC_M_LABEL のコメント)、generate-profile.mjs:4480(段階1 のスコープ)。
- 判別できない行は無かった。条件5 の表示(delegation.mjs)は、コードの場所を指すので「保護するパスに触れない」へ。本体の条件5 の見出しが「確約範囲(SC-M)とコア指定の機能」のままなら、標準側との語の差が出る(要確認。bundle: E:/Github/process-compass/tmp/474/d19-tpl.bundle)。
