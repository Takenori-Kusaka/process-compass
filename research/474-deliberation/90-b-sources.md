# 束 D11 まとまり B: H.4「基準に照らした AI の判定」の外れ方の出典(一次を開いて確かめた記録)

2026-12-02。担当(調査)。台帳は SRC-0998〜1001 を新設、SRC-0387 は既存を引く。メモ `research/deep-research-2026-11/llm-judge/*.md` は二次。数は原典の本文(arXiv の PDF を pdftotext で抽出、EASA は PDF を取得)で照合した。

## 1. 実行なしの正誤の判定はテストの代わりにならない(SRC-0998 Crupi ら)

- 所在: arXiv 2507.16587 v1(2025-07-22)。§3.1 と Table 2、Fig. 1。査読の有無は v1 から**未確認**(IEEE の様式の原稿。メモは「IEEE TSE 採録・ICSE 2026 Journal-first」と書くが、本文から確かめられない)
- モデルと対象: 8 モデル(最良は GPT-4-turbo)。CoderEval の Java 1,405 個・Python 1,281 個の関数。正解はテストの合否
- 原文: "Cohen's Kappa between the judgments of GPT-4 and the ground truth is 0.21 for Java (with 0.20 being the lower limit at which the agreement can be considered fair) and 0.10 for Python"。"GPT-4 correctly classifies 72% of the correct implementations but misjudges 50% of the wrong ones"(Java)。Python は正しい実装の 46% を正しいと判定し、誤った実装の 35% を正しいと判定
- 著者の結論: "even GPT-4-turbo frequently fails in assessing code correctness, while being a reliable judge of code summary quality"。実用への含意は "This would raise questions about the practical application of LLMs as a judge in e.g., automated code review or bug fixing."
- メモとの差: メモは「テストの代替にはならないという結論」と書く。著者の文は「実用に疑問が出る」まで。**テストの代わりにならないは著者の文として引かない**(ここから導く推論として書く)。メモの κ・72%・50% は本文と一致
- 限界: 2025 年前半までのモデル。正解のテスト自体が完全でないと著者が断る。Java の 50% と Python の 35% は向きが逆(Java は誤りを通す、Python は正しいものを落とす傾向)で、「誤りを通す」の一方向の根拠にはならない。プロンプトは 4 種で κ は Java 0.15〜0.17 / Python 0.05〜0.11(GPT-4)から自動 CoT の 0.21 / 0.10 まで

## 2. 誤りを見逃す側に甘い(SRC-0999 Jain ら、NUS AICET)

- 所在: arXiv 2510.11822 v2(2025-12-24 版)。Abstract、§3 の Figure 4 の段落、Table 1、§4、§6 Limitations。NUS AICET の頁(https://aicet.comp.nus.edu.sg/llm-as-a-judge-bias)は紹介で、論文は上記。査読は**確認できない**(preprint として扱う)
- モデルと対象: 14 の LLM の検証役が、366 件の高校の Python 課題への「フィードバックの当否」を判定。人が注釈した 6 つの生成役の出力で TPR/TNR を測る
- 原文: "True Positive Rate > 96%" と "True Negative Rate < 25%"(Abstract)。本文は "True Positive Rates consistently exceeded 96% across most validators"。"Its highest TNR (53.5%) comes at the cost of the lowest TPR (83.8%)"。無効な出力は全体の約 7.5%(Table 1)なので全体の正確さは高く見える。多数決の TNR は 19.2%
- メモ・頁との差: AICET の頁は「over 96%」と全体に言う。本文は「大半の検証役」で、Gemini 2.5-Pro の TPR は 83.8%。**本文の言い方を採る**。頁の著者の並びは Ahmed が先頭、PDF は Jain が先頭(依頼の「Jain ら」は PDF の並び)
- 限界: 判定の対象は「コードの正誤」ではなく「学生向けフィードバックの当否」。単一の課題領域。2025 年のモデル。著者は主観的な課題への当てはまりを未検討と書く

## 3. 同系統・高性能のモデルどうしの誤りの相関(SRC-0387 Kim ら。既存を引く)

- 所在: arXiv 2506.07962(2025-06-09)、ICML 2025 の採録(論文の頭書き "Proceedings of the 42nd International Conference on Machine Learning, 2025" で確認)。§1(3)、§4 Case Study: LLM as judge、Figure 2。台帳 SRC-0387 の c1〜c3 は既存で、今回の抽出でも本文と一致を確かめた(HELM の同じ誤答 約 60%、"judges overinflate the accuracy of models that are less accurate than it—especially for models of the same provider or architecture")
- モデルと対象: 350 超のモデル。多肢選択の HELM・Hugging Face の問い、履歴書の選別
- 限界: 判定の例は多肢選択の問いで、コードや要求の判定ではない。判定役は「同じ提供元・構造で最も精度が高いモデル」を選んだ設定。新たな登録はしない

## 4. 事実の照合の形の問いは、総合の採点より人と揃う(SRC-1000 SWR-Bench)

- 所在: arXiv 2509.01494 v2。Proc. ACM Softw. Eng. 3(FSE), FSE137(2026-07)、DOI 10.1145/3808144。**査読あり**。§5 評価手法の検証、Figure 6c
- モデルと対象: 判定はすべて Gemini-2.5-Flash。1,000 組のレビュー報告の対で、人 3 名が良い方を選ぶ選好との κ
- 原文: "LLM-Hit-Judge achieved substantial agreement with human preferences, with Cohen's Kappa scores ranging from 52.8 to 62.0"(人同士 56.3〜62.6)。"the baseline LLM-Score-Judge showed significantly lower agreement with humans (Kappa range: 31.0 to 44.9)"。BLEU は −35〜−41
- メモとの差: メモの κ 52.8〜62.0 対 31.0〜44.9 は本文と一致。ただし κ は百分率の表記。要旨の「90% 一致」は κ とは別の尺度で、混ぜない
- 限界: 比べたのは「対比較の選好」で、1 件ごとの正誤の判定ではない。Hit は正解の変更点の一覧を前提にし、一覧を作る手間を含まない。1 つの対象(コードレビュー)、1 つのモデル。だから「照合の形は総合点より揃う」までは言えるが、人と同じ水準で外れないとは言えない

## 5. 検証に AI を使うことを認めた発行済みの規格(SRC-1001 EASA NPA 2025-07(B))

- 所在: https://www.easa.europa.eu/en/downloads/142701/en を取得して本文を読んだ。DS.AI.010 Scope (d)(4)、Table 4。意見募集の文書で採択済みではない。採択のその後は今回確かめていない。公開日は本文から取れなかった
- 原文: "(4) AI-based verification tools involved in the verification of AI-generated artefacts, unless all outputs of the AI-based verification tool are independently verified by a human user." これは**適用範囲から除く**条項。Table 4 は検証ツール(H3・H4)へ "AL5/TQL5"、H5 へ "AL6" を割り当てる
- メモとの差: メモ(judge_validation_and_governance.md)は表 4 を「依拠の道を開く」と読む。本文の (d)(4) は、AI の出力を人がすべて独立に検証しない限り範囲外とする。**AI の判定だけに依る検証を認めた条項は、この提案にも無い**。表 4 は検証ツールの保証水準を置くまでで、AI の判定に依って検証を終えることを許していない
- 書き方: 「見つかっていない」は調査の範囲の文で、出典の文ではない。台帳の原文は上の 2 つだけ。発行済みの規格の網羅は、メモの調査(二次)の範囲

## 6. 使い方の注意(H.4 の文へ引くとき)

- 引ける: 実行なしの正誤の判定は、2025 年のモデルの実測で、最良でも誤りの半分を通す例がある(SRC-0998)。誤りを見逃す側に甘い(SRC-0999)。同系統の判定役は誤りを共有する(SRC-0387)。事実の照合の形は総合点より人と揃う(SRC-1000)
- 引けない: 最新のモデルでの再現。コード以外(要求・設計)の判定での値。「テストの代わりにならない」を著者の結論として
- いずれも**対象も条件も違う別々の実測**で、H.4 の「当たり外れを別の人が抜き取る」の必要を支えるが、外れ率の値は示さない
