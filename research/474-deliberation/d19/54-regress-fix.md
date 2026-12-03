# 54 回帰で落ちた 3 場面の診断と直し(束 D19)

対象: 本体 2c2d21a2・見本 89e28c6 の時点で `npm run test:regress` が落とした 3 場面。すべて (ア) 表示の語・文の変更だけで、挙動は同じ。(イ) の欠陥は無い。

| suite | 場面 | 原因 | 別 | 直した所在 |
| --- | --- | --- | --- | --- |
| scenarios | 確約範囲・コア指定のパスを足す(厳しくする向き・記名なし) → 反映 | 差分の見出し語が「確約範囲・コア指定のパス: 追加」から「保護するパス: 追加」へ変わった。反映の可否・向き(厳しくする・記名なし)は同じ | ア | `scripts/regress/suite/scenarios.mjs` の該当 accepted の期待語と changed |
| scenarios | CL1 で3名 → 2名(拒否せず反映) → 反映 | 通知文「出荷できない(第5章 5.5.7、ADR-0028)」から ADR 番号だけが外れた(`template/scripts/gate/config.mjs` 1822・1823)。`origin/main` との差分(`git diff origin/main -- scripts/gate/config.mjs`)で、判定の式・[出荷不可]・出荷できない状態の発生・即時反映の文言は不変と確認。実行出力にも [出荷不可]・「出荷できない状態: なし → あり」が出ている | ア | `scripts/regress/suite/scenarios.mjs` の該当 accepted(期待語を「出荷できない(第5章 5.5.7)」へ) |
| v3 | t5-13 確約範囲の内側を指す規則 → 警告 → 反映 | 警告の文が「確約範囲・コア指定のパスに重なります」から「保護するパスに重なります」へ変わった(`template/scripts/init/generate-profile.mjs` 6444)。警告の条件(規則のパスが保護するパス内)は同じ | ア | `scripts/regress/suite/v3.mjs` 204 行 |

- 期待値を改めた記録は、各場面の `changed`(by `#474・標準 5.5.4`(CL1 の場面は `ADR-0288 決定8・標準 5.5.7`)、on 2026-12-04、from に旧い表示)として残した。名前の「確約範囲」は場面の識別子なので変えていない(expected/scenes と一致を保つため)。
- 場面の名前に旧語が残ることは、採らなかった(改名は expected/scenes の宣言も動かすため、語の改めと別の判断にした)。

## 確かめ(WSL・node 26)
- `node scripts/regress/run.mjs --only scenarios,v3`: scenarios 186 場面・v3 107 場面、落ちた 0、すべて通った。見本は他の担当が編集中の作業ツリーのもの(結果が揺れる可能性あり。この時点では揺れなし)
- `node scripts/regress/check-fixes.mjs`: 引く決定 119 件がすべて実在(by に決定の識別子が要るため、Issue だけの `#474` は落ちた。直して通過)
- 確かめていないこと: 全量の回帰・`npm run check`(議長が流す)。changed を足したため、PR の「変わった場面」の一覧に 3 件が出る
