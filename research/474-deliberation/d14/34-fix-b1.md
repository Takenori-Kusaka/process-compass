# 束 D14 まとまり B 突合 1 巡目の所見への直し(2026-12-03)

全件(高 2・中 6・低 5)を、所見の「直した文」「直し」のとおりに反映した。読みが違った所は無い(M6 は相手の ADR を開いて確かめた)。

- H1: tailoring-guide の「規程を持つ組織に限って、次を適用します」の段落を引き、免除の段落を「既存の…規程を持つ組織が、その規程を免除するときも、免除は…」へ。撤退の条件は規程の有無に掛からない
- H2: 回帰を WSL の node 26 で `--write-scenes --template-ref HEAD` により流し直し(全 28 スクリプト通過)、expected/scenes の差分を機械で取った。差は r3-scen 3 行(j の 2 行を消し、n の名を直す)と t288b 1 行だけで、所見の 4 行と一致。ほかの食い違いは無い。作業ツリーの template は CRLF のため、D-0 の表の置換が空振りして落ちる(環境の差。LF の版では通る)
- M1: overview 1.7.7 の直前の箇条を「最後の箇条を除き、本標準の記述にだけ掛かる」、新しい箇条を「本標準を適用する者は、…」へ
- M2: model-adoption.mjs の注記・performer.md を所見の文へ。欄は足さない。試験の正規表現を合わせた
- M3: `change` を任意にし、欠けに数えない(model-adoption.mjs・performer.md の見本・試験に「change が無くても欠けにしない」を追加・IMPL-0405 の note から「差し替えの変更の記録」を除く)。org-assurance.mjs の 2 か所の表示を「3.12.3 で決めた記録を確かめられない」「3.12.3 で決めていないモデルを席の確認の対象にしない」へ
- M4: next.mjs と trial-checklist.mjs の文を所見のとおりに。試験 2 件の期待を合わせた
- M5: proposal-template の 2 文を所見の文へ(130 行は H.8 を指す 1 文と例の導入に整理)
- M6: ADR-0282 の表へ ADR-0013 決定2(IMPL-1002 の根拠。6f629291 で消えたのを確認)・ADR-0074 決定9 の (b)(附属書B のチェックリストを引いたのを確認)・ADR-0086 決定5・ADR-0217 決定13・ADR-0265 決定3(署名の時点の文書で読む。本文から消えたのを確認)を足した。5 件のステータスの節へ既存の書き方で注記を足した。「引いて失うもの」から退出の予行の句を消した
- L1: lifecycle の「(3.10.1)」を消した
- L2: task-size.md の文・outage.md・next.mjs の 2 語を所見のとおりに
- L3: provision-forms.yaml の「登録簿の RC-05」を消し、proposal-template の「別の提供者で試して」へ
- L4: vision/04-traceability の行を「第2章 2.9、第3章 3.10・3.12、第8章」へ
- L5: IMPL-0896 の note(lifecycle.md)を、設計の判断は「記録と AI を見ない状態で」、ほかは「AI の助けを借りずに」へ本文と合わせた

## 引いた語の洗い直しで足した直し
- 節の名が変わった後も、フェーズ5 の頁の題と 4 か所の引きが「事前レビュー期間の自動化」のままだった。「意見を集める場の自動化」へ(スラッグは変えない)
- impl-inventory の理由の「能力依存の定数の再評価の契機は第3章 3.12.12 側で追う」を消した
- template/templates/adoption-trial-criteria.md の例「基準集合の失敗の増加」を「試すための材料の失敗の増加」へ

## 残した語(理由)
- 3.12.12・3.12.13 の「欠番」の見出し、IMPL・台帳の欠番の記述: 番号を保つための欠番(裁定)
- 適合性評価(assurance-case・safety-verification・tailoring-guide・規則データ・roles の規格の引用): 法令・認証の意味で、引いた節とは別
- 回帰の仕掛けの「基準集合」「eval-baseline」(lib-r3・r3-succession・t288・t288b): 試験が作る利用側の記録の中身と、場面の名。標準の語として名乗らない
- issue-index.tsv: 過去の Issue の題

## 検査
textlint(変えた md)・lint:impl・evidence・scope・provisions・dekimasu・tone・citations・check-template-drift・test:fields は通った。lint:refs は test-failure-projection(CRLF)だけで落ちる。template の試験は model-adoption 32・trial-checklist 28・next-records 159 が通った。

## 2 巡目(`35-check-b2.md`。高 0・中 4・低 5)の扱い(議長)

9 件とも「直した文」のとおりに反映した。N2 の EV-0356 は、対象を残した定めに合わせて第8章へ戻した。突合は 2 巡で閉じる。
