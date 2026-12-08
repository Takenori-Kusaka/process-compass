# #480 IMPL-1115〜1126 の state・check の改め(2026-12-09)

根拠は template/ の実在の記述。lint:impl 0、impl:issues は open の Issue 1 件(#480)だけを名指す。

| マーク | 前 | 後 | 根拠 |
| --- | --- | --- | --- |
| 1115 | delivered/presence | 変更なし | templates/00-d0-governance.md:366-376(棚卸しの記録の表) |
| 1116 | delivered/machine | 変更なし | scripts/gate/aggregate-evidence.mjs:1266-1286・3989 |
| 1117 | undelivered/manual | 変更なし | 委託の切替を判別する値が changeLog に無い |
| 1118 | undelivered/manual | delivered/manual | .claude/skills/gate/gates/G-7.md:52(3点を読む) |
| 1119 | undelivered/manual | delivered/manual | .claude/skills/gate/gates/G-8.md:11 |
| 1120 | undelivered/manual | delivered/manual | .claude/skills/gate/gates/G-8.md:48 |
| 1121 | undelivered/presence | 変更なし | process.config.json・D-0 に区切りを宣言する欄が無い |
| 1122 | undelivered/manual(target=gate-skill) | undelivered/manual(target=process-change-skill) | process-change/kinds/end.md に棚卸しを求める記述が無い。終了の記録を書く入口へ target を改めた |
| 1123 | undelivered/judge | delivered/judge | .claude/skills/artifact/artifacts/03-debt-ledger.md:25(手順8)・:33(レビューの観点) |
| 1124 | undelivered/manual | 変更なし | 台帳に記録の日の欄が無い |
| 1125 | undelivered/judge | delivered/judge | templates/defect-ledger.md:24、artifacts/defect-ledger.md:22(手順8a) |
| 1126 | undelivered/manual(adopter) | 変更なし | 採用者が置く |

## 補足

- 1119・1120 の実装は G-8.md にある。impl-targets.yaml に G-8 の補助ファイルの登録は無い(gate-skill-g6・g7 のみ)。新しい target は登録せず、gate-skill(gates/ を1枚ずつ読ませる入口)のまま delivered とし、note に所在を書いた。target を細かく割るなら gate-skill-g8 の登録を所有者が決める
- 1123 の note は、台帳に「影響」の欄が無く見立ては「顕在化の兆候」へ書く実態に合わせて改めた
- `issue=` が残るのは、undelivered で plan=scheduled の 1117・1121・1122・1124(いずれも #480、open)。plan=scheduled は issue を要するので外せない。delivered になったマークには残っていない
