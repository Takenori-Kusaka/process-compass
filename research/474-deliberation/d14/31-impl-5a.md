# 場所 5a 実装の記録(第2章 2.9 担当の交代)

## 引いたもの
- 「ゲート」の名と H-1・H-2・H-3 の記号、2.9.3(3つのゲートの表と図)
- 予告期間の定義と日数の区分(2.9.5 の 4 区分の表)、短い予告のときの書き戻しの優先順位、H-1 の記録の欄(通知日・交代日・前任者の関与の延長の 4 項目)、H-1 の期限(3 営業日)
- 統計の :::caution(転居を伴う異動の予告)、自己申告と実測の対照実験の引用、2.9.7(準備段階の AI 利用の勧め。「勧めます」で残すと推奨の残置になる)、2.9.2 の「2.7 と同型」の説明、導入の「定期的な人事異動が…」の趣旨文
- 実装マーク IMPL-0887・0888・0892・0893・0894・0895(台帳の再生成で消える)

## 残したもの(裁定の文を 4 つの段落へ)
- 適用範囲(A・文脈オーナー・理解保持者 1 名以下)と完了の定義、確かめる人・事柄・方法・結果の記録、前任者がいる間の書き戻しと理解保持者 2 名以上、受け持ち・空席の禁止・人事評価に使わない・組織の決まりへの委任
- 裁定の文から変えた所: textlint の「一文に同じ助詞 2 回」を避けるため、文を割り、語を入れ替えた(意味は変えていない)。節の見出しに適用範囲を併記(lint:scope が地の文の限定を拾うため)
- マークは IMPL-0885・0886・0889・0890・0891・0896・0898 を残し、note を新しい文に合わせた。0891 の基準は 3.4.3 要求事項8 へ張り替えた
- 部門間移管: 2.9 の中に別の事柄を定める文は無かった。2.7 末尾の「2.9 のコンテキスト移管ゲートを併せて適用」を「2.9 の担当の交代」へ張り替えただけ(2.7 の条文は変えていない)

## 張り替え(参照だけ)
- 第3章 3.4.3 要求事項6・8・注記(H-3 の記録 → 2.9 の確かめの記録)、3.13・3.4 の 2.9 を引く文 3 か所
- 第1章 overview の用語行、integrated-process の「移管ゲート」、adoption-guide(証拠・根拠の条項・Q 表の「移管ゲートを通る」)、deliverable-templates の注記、developer-guide、human-ai-boundary 5.5 の引用、enablement、vision/04(H 記号の行を削除)、phase1 workforce-mobility と phase3 summary
- データ: impl-inventory(2.9 の鍵を 1 件へ)、impl-targets の説明 2 件、dekimasu-registry の K-002・K-004・K-005 を削除、regress fixture の文字列(H-3 理解の実証 → 交代の確かめ。機械は読まない)

## template(コミット 8b7bdb5、bundle: tmp/474/d14-tpl-5a.bundle)
- skills/process-change/kinds/accountable.md: 節を「交代に続く引き継ぎの確かめ」へ。3 ゲートの表と日程を引く
- skills/artifact/artifacts/05-handover.md: 節を「交代の確かめの記録の書き方」へ。欄は 確かめた人・確かめた事柄・方法・結果 だけ
- templates/05-handover.md、adr-write の参照、next.mjs の文言、vendor/tailoring-kb.json(template:kb。scope の注記の写し)
- scripts の H-1〜H-3 は、残りすべて「突合 H-n」(独立の突合の所見の番号)や連番で、2.9 とは無関係。変えていない
- 記録のファイル名・構成の鍵: 2.9 の記録を読む検査は無く(様式も無い)、採用者の既存の記録が読めなくなる所は無い。変更なし

## 確かめ
- textlint(lifecycle ほか)、lint:evidence・scope・provisions・dekimasu・tone・citations 通過。lint:impl に 2.9 関係の問題は無い
- 残る失敗は場所 2 の作業(3.12 の見出し、観点26・27、template の IMPL-0709・0710・0980 ほか)で、本件と無関係
- 試験: test-next-records・test-check-delegation・test-handover-items・test:fields・check-template-drift 通過。regress は Windows では gh の代役が動かず実行できない(fixture は文字列の置換だけ)

## 気づいた食い違い・ADR に書くべき置き換える決定
- ADR-0022(予告期間を基準にした引き継ぎの期限)を置き換える(2.9 の日程・予告期間の区分・H-2 の期限と範囲・関与の延長 4 項目)。phase1 workforce-mobility は ADR-0022 の引用を外した
- 引いた定めの E0 の根拠(統計 21.5%/56.4%)は研究ページ側に残る
- IMPL-0882(2.7 の移管記録)の予定の降ろし先 context-transfer-record は残した(2.7 は範囲外)
