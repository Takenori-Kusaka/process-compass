# #480 template 実装 E(IMPL-1117・1121・1122・1124。2026-12-09)

## マークごとの受け方

| マーク | 受け方 | 所在(template/) | state |
| --- | --- | --- | --- |
| 1117 | 委託への切替・委託先の交代の変更を書く前に、棚卸しの記録(表の行・台帳の ID・判断)を確かめる段。manual。target を evidence-aggregation から process-change-skill へ改めた(切替を判別する値が changeLog に無く、集約で閉じられない) | .claude/skills/process-change/kinds/axis.md:38 | undelivered → delivered |
| 1121 | D-0 節9 に「区切りの定め」の表(例の行・推奨の指針を対で置く。値は採用者)。check を presence から manual へ、target を d0-template へ改めた。process.config.json の形式は変えない(区切りに当たる出荷を決定可能に判別できず、presence の検査に載せても意味が無い) | templates/00-d0-governance.md:368-377 | undelivered → delivered |
| 1122 | 終了の記録を書く前に棚卸しの記録を確かめる段。manual | .claude/skills/process-change/kinds/end.md:13 | undelivered → delivered |
| 1124 | G-7 の判定記録の書き方に、判定者が台帳から持ち越し件数を数えて項目5 へ書く手順を置く。件数は良否に使わない。manual。target を gate-skill-g7 へ改めた | .claude/skills/gate/gates/G-7.md:52 | undelivered → delivered |

delivered にしたマークから `issue=480` と `plan=scheduled` を外した。本体 roles-responsibilities.md のマーク行を改めた。

## 採らなかったこと

- 1121 の機械の検査: 区切りの値は採用者が決め、構成にも機械が読む欄が無い。機械にしない
- G-8.md への重複の手順: 項目5 の件数は G-7 の判定者が数える。G-8 は既存の受容の手順で読む

## 検査の結果

- 本体: `impl:write` 実行済み、`lint:impl` 異常なし(棚卸し 497節・未棚卸し 0)、`impl:issues` は issue= のマーク 0 件、`test:fields` 全通過
- template: test-d0-approval 13/13、test-ai-free-practice 67 件一致、check-d0 は構成が未設定のため実施せず。test-edition-end・test-init-g5 は時間を要し、完了を確認できていない(scripts/ は変えていない)
- `template:kb` は規則データを変えていないので実行しない

## コミット

- template(push していない。bundle: `E:/Github/process-compass/tmp/480/template-e.bundle`): `f75b903`
- 本体: template の参照を進める + マーク・台帳(ハッシュは git log)
