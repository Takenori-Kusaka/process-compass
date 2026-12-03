# 週次リンク検査(#475)の 4xx の棚卸し

- 実施日: 2026-12-04
- 入力: #475(run 46340559162。2026-11-30)の Errors 152 件のうち 4xx の 19 件(404 が 17、401 が 2)。残る 133 件(5xx 42・接続失敗などの ERROR 91)と Errors の外のタイムアウト 43 件は扱わない(一時的なもの。#405・#437・#451・#453 と同じ方針。件数だけ記録)
- 確かめた方法: 検査と同じ UA(ブラウザ)の curl で、リダイレクトを追って状態を取り直した。保存版は Wayback の available API で調べた。WebFetch は使っていない(未確認)
- 扱い: 編集の指摘として直した(会議体は開かない)

## 書き方の誤り(4 件・4 URL)

URL の直後に全角の句点・半角の括弧が続き、URL の一部として読まれていた。URL と後続の間に半角空白を入れた(文意は変えていない)。直した後の URL は curl で 200 を確かめた(ship-quality-report の 1 件を除く。下の消失を参照)。

| ファイル | URL | 直した後 |
| --- | --- | --- |
| research/454-deliberation/external.md:95 | st.cs.uni-saarland.de/…/schuler-icst-2011.pdf | 200 |
| research/473-deliberation/external-02.md:50 | vda-qmc.de/…/Automotive-SPICE-PAM-v40.pdf | 200 |
| research/473-deliberation/external-02.md:52 | cs.ubc.ca/~rtholmes/papers/icse_2014_inozemtseva.pdf | 200 |
| research/361-deliberation/trial/go/ship-quality-report.md:166 | github.com/Takenori-Kusaka/pit-in-trial-go-tmp/actions/runs/45781697348 | 404(下記) |

## 消失(404)で保存版を併記し、.lycheeignore へ足したもの(5 URL・10 件)

curl でも 404 が続く。保存版(web.archive.org)がある。調査メモの元の URL の直後へ併記した。kuglermaag.com は https の証明書の検証が curl で通らず(終了コード 60)、http で取ると 404 を返す。lychee も 404 と報告しており、消失と読む。

| URL | 所在 | 保存版の日付 |
| --- | --- | --- |
| juse.jp/sqip/…/B1-3_happyou.pdf | research/282-survey-2026-09/verification.md:162・views/japan.md:190・research/sources/catalog.md:810(下記) | 2025-08-06 |
| kuglermaag.com/functional-safety/fsa/ | research/318-deliberation/survey-318-2-external.md:47・research/373-deliberation/survey-373-2-external.md:44 | 2024-08-12 |
| kuglermaag.com/functional-safety/hara/ | research/373-deliberation/survey-373-2-external.md:41・200 | 2024-06-20 |
| vercel.com/blog/58-percent-of-prs-… | research/466-deliberation/external.md:166・research/deep-research-2026-11/ai-review/industry_practice.md:112 | 2026-04-07 |
| fisc.or.jp/…/ai_opinion_20240924.pdf | research/deep-research-2026-11/ai-review/standards_and_regulation.md:179 | 2025-04-30 |

- research/sources/catalog.md:810 は自動生成(`node scripts/research-ledger.mjs index`)。手で編集しない。同じ URL を `.lycheeignore` で除外するため、台帳の側は直していない

## 消失(404)で保存版が無く、.lycheeignore へ足したもの(3 件・3 URL)

- research/deep-research-2026-11/risk-graded-evidence/tests_and_complexity_scoring.md:72 の lhpes.com/blog/coverage-closure-metrics-field-defects。Wayback に保存版が無い
- research/phase4-standard/111-112-ai-platform-roles.md:241 の github.com/quora/model-deprecation-tracker。リポジトリが消えている(404)。Wayback に保存版が無い
- research/b28-deliberation/research-ext-1.md:95 の github.wyh1030873310.workers.dev/…(ミラー)。調査メモ自身が「公式で要照合」と書いた第三者のミラーで、ホストが 404 を返す。公式の `github.com/go-gremlins/gremlins/pull/281` は 200 で生きている。ホスト指定で除外した(調査メモは取得時の記録として直していない)

## 削除済みの一時リポジトリ(1 件)

research/361-deliberation/trial/go/ship-quality-report.md:166 の `…/pit-in-trial-go-tmp/actions/runs/45781697348` は、書き方を直しても 404。一時リポジトリの実行記録で、削除済み。#437 と同じく、先頭一致で `.lycheeignore` へ足した。

## 自動の取得の拒否(2 件・1 URL)

`deloitte.wsj.com/cfo/coso-releases-…`(research/deep-research-2026-11/ai-review/report.md:79・standards_and_regulation.md:236)は、curl でも 401。自動の取得を拒む相手と読み、URL を指定して `.lycheeignore` へ足した。

## 扱わない

- 公開ページの 1 件: `src/content/docs/community/contributing.md:18` の `https://github.com/Takenori-Kusaka/process-compass/blob/main/LICENSE`(503)。取り直すと 200(2026-12-04)で、`LICENSE` はリポジトリの直下に実在する。一時的な 503 であり、リンク先も文も直さない。**公開ページのエラーを一過性だからと見過ごす例にしない**。公開ページに 5xx が出たときは、実在を確かめて記録を残す(この 1 件はその記録)。ただし、これで検査の例外へ足すことはしない
- 4xx 以外の 133 件(5xx・接続失敗・TLS など)とタイムアウト 43 件は、一時的なものとして扱わない。サイトの側の状態で応答が変わるため、除外すると本物の消失を見逃す
- 除外は URL を指定した先頭一致であり、ドメイン全体は除外していない。例外は書き誤りのミラー `github.wyh1030873310.workers.dev` と実行記録 `pit-in-trial-go-tmp/actions/runs/` で、前者は第三者の別ホスト、後者は一時リポジトリ全体が消えたための範囲指定である
- 前回の閉じ(#453。2026-11-26)の後に書かれた調査メモ(454・466・473・b28・deep-research-2026-11)から、今回の 404 が出ている。次の週次でも新しい調査メモに同じ型が出る。この棚卸しでは仕組みを変えない
- 未確認: 直した後の保存版 URL の到達は、Wayback の available API の応答(status 200)までで、ブラウザでは開いていない。lychee が保存版の URL を通すかは、次回の run で確かめる
