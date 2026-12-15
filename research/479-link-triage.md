# 週次リンク検査(#479)の 4xx の棚卸し

- 実施日: 2026-12-16
- 入力: #479 の Errors 84 件。4xx は 15 件(404 が 11、401 が 3、402 が 1)と、書き方の誤りで 5xx・接続失敗に見えた 4 件(下記)。残りの 5xx・接続失敗・タイムアウト 83 件は扱わない(一時的なもの。#405・#437・#451・#453・#475 と同じ方針。件数だけ記録)
- 確かめた方法: 検査と同じ UA(ブラウザ)の curl で状態を取り直した。保存版は Wayback の available API で調べ、併記した保存版の URL は curl で 200 を確かめた(併記した 4 件すべて)
- 扱い: 編集の指摘として直した(会議体は開かない)

## 書き方の誤り(5 URL)

URL の直後に全角・半角の括弧や閉じ括弧が続き、URL の一部として読まれていた。URL と後続の間に半角空白を入れた。直した後の URL は curl で 200(dora.dev・jmis-web.org・newswitch.jp・inspect.aisi.org.uk)。mckinsey.com は curl が接続できず(000)、調査メモ自身が「URL 未確認・不正確」と書いた URL であるため、空白だけ直し、扱わない(接続失敗)。

| ファイル | URL |
| --- | --- |
| research/469-deliberation/30-primary-check.md:13 | dora.dev/guides/dora-metrics/ |
| research/406-roles-estimation/survey-external.md:20 | jmis-web.org/articles/1579 |
| research/473-deliberation/external-02.md:62 | newswitch.jp/p/37955 |
| research/474-deliberation/d14/11-tool-b.md:9 | inspect.aisi.org.uk/scorers.html |
| research/474-deliberation/d17/01-external-metrics.md:134 | mckinsey.com/capabilities/software-engineering |

## 消失(404)・取得拒否で保存版を併記し、.lycheeignore へ足したもの(4 URL。ほかに fda の IDE 頁 1 件)

| URL | 状態 | 所在 | 保存版の日付 |
| --- | --- | --- | --- |
| cs.ubc.ca/~rtholmes/papers/emse_2022_chowdhury_preprint.pdf | 404 | research/282-survey-2026-09/verification.md:191・research/473-deliberation/external-02.md:64・research/deep-research-2026-11/risk-graded-evidence/ の report.md:129・tests_and_complexity_scoring.md:153 | 2026-10-09 |
| juse.jp/sqip/symposium/detail/day1 | 404 | research/282-survey-2026-09/views/japan.md:254 | 2026-11-11 |
| usatoday.com/…/fastest-f1-pit-stop-formula-one/71155604007 | 402(自動の取得の拒否) | research/cognitive-debt-2026-12/ の notes/f1_cadence_and_limits.md:25・認知負債とF1に学ぶ周期.md:44 | 2025-02-17 |
| fda.gov の QMSR の頁 | 401(lychee)・404(curl) | research/282-survey-2026-09/verification.md:151 | 2026-12-09 |

- fda.gov の IDE 承認の頁(research/355-deliberation/b13-research-external.md:56)も同じ扱いで、保存版は 2026-10-12(元の URL の直後へ併記した)。#451 で、fda.gov は検査の環境にだけ拒否を返す例があった。今回は curl も 404 だが、保存版が直近に取れており、頁は実在していたと読む。実在の裏づけは保存版だけである(未確認:現在の状態)
- research/sources/catalog.md の同じ URL は自動生成のため手で編集していない(#475 と同じ)

## 消失(404)で保存版が無く、.lycheeignore へ足したもの(4 URL)

- mlit.go.jp/jidosha/content/001913915.pdf(research/355-deliberation/b13-research-external.md:135)。同じ行の別 PDF は無事
- designgurus.io/answers/detail/how-do-you-run-shadow-traffic-and-dark-launches(research/469-deliberation/11-external.md:32)
- gosh.nhs.uk/node/2398(research/cognitive-debt-2026-12/notes/f1_learning_and_people.md:96)。本文の主な出典は doi で、URL は補助
- fda.gov/media/73141/download(research/355-deliberation/b20-research-external.md の 3 か所。catalog.md:534 も同じ URL)。保存版は無し。401(lychee)・404(curl)

## 仮の版の URL だけが消えたもの(1 URL)

github.blog/changelog/2026/04/27/github-copilot-is-moving-to-usage-based-billing/(research/294-deliberation/survey-294-2-external.md:234)は 404。同じ記事は news-insights/company-news/ 配下の URL で 200(research/phase4-standard/124-finops-kill-gate.md:133 が使う)。調査メモは取得時の記録として直さず、旧 URL だけ除外した。

## 扱わない

- 5xx・接続失敗・TLS・タイムアウト(522 mountaingoatsoftware、502 jisc.go.jp、ERROR 多数など)。一時的な状態で応答が変わるため、除外すると本物の消失を見逃す
- 公開ページ(src/)のエラーは、今回の入力に 0 件
- 除外は URL を指定した先頭一致で、ドメイン全体は除外していない。juse の 1 件だけ末尾 `$` で、`…/detail/day1/` など別の頁を巻き込まないようにした。gosh.nhs.uk には `$` が無く、別の節番号に当たり得るが、現在は該当が無い
- 採らない案: 調査メモ中の URL を新しい URL へ置き換える案(取得時の記録を書き換えることになるため採らない)。週次の検査の仕組みを変える案(#475 と同じく採らない)
- 未確認: 併記した保存版 URL を lychee が通すかは、次回の run で確かめる
