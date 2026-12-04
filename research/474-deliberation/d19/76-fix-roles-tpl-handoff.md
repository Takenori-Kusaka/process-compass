# 見本・suite への渡された残りの直し(2026-12-04)

- F2: templates/11 の13行目を「版と5項目を写し、記名は写さず、記名の記録の所在に既存の文書の記名の記録を書く」へ。profiles/ に写しは無い。様式を読む検査・試験で、この文を照らすものは無い(grep 済み)
- F5: IMPL-0453 の :ng/:ok を test-cl-judgment.mjs の登録から読む経路(sraNew × registered)の場面へ移した。IMPL-0415 は test-material-records-more.mjs に登録から読む経路(新しい様式 × qaPolicySigner)の対を足して移した(旧い様式の場面は目印なしで残した)。lint:impl は exit 0
- F7: check-d0.mjs の決定者の席の責任者の照合に requireRoster: true を付け、評価書・品質方針と揃えた。見本の初期の状態(席も名簿も空)は、今も「席が未記入」で落ちるので変化なし。/process-init は名簿と席を同じ変化点で出す。名簿が空で席だけ埋まる構成は手書きだけ。test-d0-approval(13)・test-init-g5(208)・test-trial-checklist・test-cl-judgment・回帰 v3(110)・acquire・stages・t288・trial(WSL・node 26・LF 複製)がすべて通った。**IMPL-1047 の note「名簿が空の構成では照合しない」は実態と食い違う。議長が「名簿の人であること(名簿が空でも要る)」へ直すこと**(本体の deliverable-templates.md・ADR-0289 決定1・impl-inventory)
- 補い 7: check-g1.mjs は、changeLog の init 以外で d0After が d0Before と違う最後の記録の日を使い、無ければ旧い様式の approved_at、それも無ければ確認できない日付として出す。確かめた(実物)。直し不要
- suite F6: v3.mjs 80 行と expected/scenes/v3.txt の場面名から「(決定者の席が空なら通らない)」を削った(場面は席が埋まった状態で ok を見るだけ)。v3 は 110 場面・落ち 0
