# 氏名の欄の作り替え 2 巡目の所見の直し(束 D19。2026-12-04)

見本コミット eeb9014(bundle: E:/Github/process-compass/tmp/474/d19-tpl.bundle)。本体はコミットしていない。

| 所見 | 直しの所在 |
|---|---|
| R1 | 見本 README の移行の説明(評価書の段・品質方針の段)と `.claude/skills/process-change/kinds/accountable.md` の承認する役割の登録に 1 文。本体 ADR-0289「残る点」に止めすぎを開示。出す直し方は、順序の検査の出力(D-0 → 判定 → 評価書 → 企画書)に合わせ、判定の確かめ直しと判定日の改めとした(実行で再現済みの記録は 77 による。今回の出力の再確認はしていない) |
| R2 | 見本 README「これまでと変わる表示」を、成立条件1 の理由と帰属を確かめられない層1 の表示が両方出る旨へ |
| R3 | ADR-0289 決定1 の箇条と IMPL-1047 の note(deliverable-templates.md)から「名簿が記入されていれば」を消し、名簿が空なら照合できず失敗と書いた |
| R4 | ADR-0289 残る点の 2 つ目を「付け替え済み」へ |
| R5 | ADR-0289 の最後の歯止めと統制の閉じ方で、D-0 は承認の判定者が確かめる、へ |
| R6 | ADR-0289 決定1 と IMPL-0884 の note(lifecycle.md)を「版を上げた変化点の記録が履歴に無いとき」へ |
| R7〜R9 | ADR-0289 残る点へ 1 行ずつ |

確かめ: `impl:write`・`lint:impl`・`lint:refs` 通過、変えた md の textlint 通過(README・手引きは docs 外で未実行)、見本の test-adoption 124 件・test-approval-roles 全通過・test-qa-signer 58/58。`evidence:write` は要らず(マークを変えていない)。`template:kb` は流していない。
