# 文の案 76 の行き先(E5 の対応表が引く)

`../parts/closure-ab.md`・`closure-cd.md` の文の番号ごとに、入れた頁と節を書く。頁の略記: P4 = phase4-process-design、P5 = phase5-implementation、P6 = phase6-operation。

| 文 | 行き先 |
| --- | --- |
| TA-1・TA-6・TC-6・TC-7・TC-8 | P5/ai-environment「使う前に確かめる条件」 |
| TA-2・TC-9 | P5/ai-environment「条件が変わったことに気づく」 |
| TA-3・TC-5 | P5/ai-environment「アカウントと認証情報を分ける」 |
| TA-4・TA-5 | P5/ai-environment「渡す情報を絞る」(マイナンバー・特に配慮を要する個人情報を足した。M2-11) |
| TA-7 | P5/ai-environment「終わるときに片付ける」 |
| TA-8・TA-9・TA-10・TC-38 | P5/ai-environment「委託先が AI を使うとき」(責任と費用を先に決めることを足した。M2-9) |
| TA-11・TC-40 | P6/what-to-do-when「入れてはいけない情報を AI に入れたとき」と表の 3 行。TC-40 の注記の「見本の障害の手引きからも引く」は入れていない(入力の誤りは障害の手順の対象でない) |
| TA-12・TC-41 | P6/operations-catalog 月次「アクセス・権限の確認」 |
| TA-13 | P6/operations-catalog「出荷の後の脆弱性の確かめ方」(E3) |
| TA-14・TA-15 | P5/git-strategy「置き場と、外への共有」 |
| TA-16・TA-17・TC-25・TC-26・TC-27 | P5/test-effectiveness「テストを作らせるときに渡すもの」(TA-17 の既存の動きは「既にあるコードを変えるとき」。TC-25 に業務を知る人の確認を足した。M2-11。TA-16 の「期待値を人が確かめる」は、誤ると影響の大きいものに限った。全件では確認が形だけになるため) |
| TA-18・TC-28 | P5/test-effectiveness「テストのデータ」 |
| TA-19 | P5/nonfunctional-verify「専門家による脆弱性診断」 |
| TA-20・TC-33 | P5/nonfunctional-verify「使える人と、偏り」。第1章 1.2 |
| TA-21・TC-31 | P5/nonfunctional-verify「攻撃の入り口」 |
| TA-22 | P6/debt-payback「候補の拾い方の例」(セキュリティの変更を足した。M2-12) |
| TA-23・TC-37 | P5/company-rules-and-tools「会議での判定」「企画」の見どころ |
| TA-24・TC-35 | P5/ci-gates の許可リストの箇条、「CI に渡す権限と秘密を絞る」(固定は E1) |
| TA-25 | 見本 implement の手順2 |
| TA-26 | 見本 artifacts/05-handover の作成の手順 |
| TA-27 | 見本 artifacts/08-ai-sla の作成の手順 |
| TA-28・TC-45・TC-46・TC-47 | 見本(E1) |
| TC-1・TC-2・TC-4 | P5/ai-environment「段階と操作ごとに分ける」(5.8.6 要求事項11 へつないだ。E2 の申し送り) |
| TC-3 | P5/ai-environment「管理用の設定で下支えする」(E1。読み取りの拒否の行を足した) |
| TC-10・TC-11・TC-12 | P5/ai-environment「外部の道具とのつなぎ方」 |
| TC-13・TC-16・TC-19 | P5/context-base「置いておくと誤りを防ぎやすい中身」 |
| TC-14・TC-15 | P5/context-base「既存の資産からの移行」 |
| TC-17 | P5/context-base「リポジトリ配置」 |
| TC-18 | P5/context-base「要件との対応」の後 |
| TC-20 | P4/developer-guide E.3 |
| TC-21 | P4/developer-guide E.4、P5/test-effectiveness「既にあるコードを変えるとき」、見本 implement の手順2 |
| TC-22 | P4/developer-guide E.7、見本 implement の手順2 |
| TC-23 | P4/developer-guide E.7 |
| TC-24 | P4/ears-guide「書き方の手順の例」 |
| TC-29・TC-30 | P4/review-guide「AI をレビューに使う場合」・パス2 |
| TC-32 | P5/nonfunctional-verify の表「データの移行・変換」 |
| TC-34 | P5/nonfunctional-verify「テーラリング」PoC の行 |
| TC-36 | P5/git-strategy「マージ後の扱い」 |
| TC-39 | P6/incident-response「AI と人の分担」 |
| TC-42・TC-48 | 第3章 3.12.8 要求事項6、見本 CLAUDE.md(E3) |
| TC-43 | 第5章 5.8.6 要求事項11(E2) |
| TC-44 | 第4章 G-7 基準4(E3) |

行き先があることは、DS-930 の項目を全部受けたことを示さない。E5 で、行ごとに原文と照らして「対応する」「一部対応する」を分ける。
