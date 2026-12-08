# #480 実装 A(標準の本文の規範部分。2026-12-09)

## 変えたファイルと節

- 第3章 `roles-responsibilities.md`: 3.4.3 冒頭の 1 文、要求事項10(新設)、表の後の箇条の差し替え(7 箇条)、3.13.2 の表に 1 行、IMPL-1116〜1126、EV-0470
- 第4章 `gate-criteria.md`: G-7 基準3、G-8 の表の後に 1 文、IMPL-0042 の note
- 第2章 `lifecycle.md`: 2.9 末尾に参照 1 文
- 第1章 `overview.md`: 1.4 に「理解の空白」、1.0 に段落と mermaid。`index.mdx` に同じ段落と図
- 第6章 `deliverable-templates.md`: テンプレ0 に節「理解の空白の棚卸しの記録を書く」(IMPL-1115)と表5 の下の表、生成区間の表の「人が書くもの」、テンプレ3 に `理解の空白:` の書き方
- `src/data/template-fields.yaml`(D-0 の表の登録)、`impl-inventory.yaml`(登録簿)、`issue-index.tsv`(`issues:snapshot` で #480 を取り込み)
- ADR-0293 を新設。ADR-0292 はステータスの節に一部置き換え(決定1・3・4)だけを追記
- 台帳(evidence・implementation)を再生成。scope 台帳は変更なし

## 採った番号

- IMPL-1115〜1126(1115 は D-0 の節に置いた。他は 3.4.3)。EV-0470(新設 A)。ADR-0293
- **EV-0471 を新設 B として予約**(手引き側。次の担当が `metrics.md` か `debt-payback.md` に置く)
- IMPL-0042 の note に「棚卸しの記録の有無は機械が見て、中身は見ない」を追記(IMPL-0042 は 3 行目の judge のまま)

## undelivered にした IMPL(template 実装後に delivered へ)

すべて state=undelivered、plan=scheduled、issue=480、review=2027-06(1126 だけ plan=adopter、decision=ADR-0293)。

| IMPL | 降ろし先 | check | template 実装後の扱い |
| --- | --- | --- | --- |
| 1115 | d0-template | presence | D-0 に表を置いたら delivered(test:fields が通る) |
| 1116 | evidence-aggregation | machine | 集約の gaps へ載せ、G-7 の状態の条件(`aggregate-evidence.mjs:3964`)の外へ置く。試験(:ng・:ok の対)を付け delivered |
| 1117 | evidence-aggregation | machine | 表8 の行から委託の切替・委託先の交代を判別できるかを確かめる。できなければ manual へ下げ note に書く |
| 1118 | gate-skill-g7 | manual | G-7.md の判定記録の書き方 |
| 1119 | gate-skill | manual | G-8.md(G-7 を省く構成のとき) |
| 1120 | gate-skill | manual | G-8 基準2 の手順に 1 文 |
| 1121 | config-standard | presence | 区切りの定めを受ける宣言の登録を特定して、降ろし先を改める(候補 config-gates) |
| 1122 | gate-skill | manual | 適用の終了の記録の降ろし先を特定して改める |
| 1123 | debt-ledger-guide | judge | 03-debt-ledger.md の書き方の手引き |
| 1124 | evidence-aggregation | machine | 持ち越した件数を項目5 へ。試験を付ける |
| 1125 | defect-ledger-template | judge | defect-ledger.md の推奨の書き方 |
| 1126 | process-profile | manual(adopter) | 降ろさない(採用者が置く)。降ろし先は仮 |

## 検査の結果

- 通過: lint:evidence、lint:impl(降りていない 12 件を表示)、lint:scope、lint:refs、lint:provisions、lint:dekimasu、lint:tone、textlint(変更ファイルと ADR-0293)
- **test:fields は落ちる**(想定どおり)。template の `00-d0-governance.md` に表の見出し行と節の見出しが無いため。登録は行った。次の担当が template の D-0 に、`理解の空白の棚卸しの記録(標準 第3章 3.4.3 要求事項10` を含む太字の見出しと、同じ列の表を置くと通る
- `node_modules` が d23 に無かったため、d22 の `node_modules` へのジャンクションを作った(未追跡、コミットしない)

## 裁定から外れた点・判断

- 3.4.3 の表の後の箇条の置換は、元の箇条(「…この状態は保証の開示に表れない」を含む)全体を §3.2 の 7 箇条で置いた。元の箇条の「そのために開発の手を止めるか」「保証の開示に表れない」は、新しい 1 本目と 3 本目へ置き換わった
- IMPL-1115 を、裁定どおり 3.4.3 でなく D-0 の節(deliverable-templates)へ置いた。登録簿(impl-inventory)が節の中のマークだけを数えるため。意味は変えていない
- EV-0470 の根拠の水準の行は書式に合わせ「E0(なし)」とし、実証の有無は同ブロックの段落へ移した。「無作為化比較試験」は textlint の漢字連続のため「ランダム化比較試験」とした
- IMPL-1117 は machine(undelivered)のまま。表8 の種類の判別は template 実装時に確かめる(裁定 §4 のとおり、できなければ manual)
- mermaid は裁定の図をそのまま使った(矢印ラベルの付加はしていない)
- EV-0468・0469 の改め、手引き(debt-payback・metrics・improvement-cycle)は触っていない(次の担当)
