# 63 準拠テンプレートの実装 段 A の続き: 本人の回答の写しを機械が読む(束 E2。2026-12-26)

段 A(`61-impl-template-a.md`)で実装しなかった IMPL-1141・1142 の実装。template の main の上に 2 コミットを足した(push していない)。退避は `E:/Github/process-compass/tmp/e2/template-a2-2.bundle`。本体の submodule の参照は進めていない。

## 写しの形

新しい様式と記録の種類は足していない。`templates/04` の判定記録に節を足し、宣言行と同じ書き方で出所を書く。

```
## 出所(本人の回答の写し)
質問の文: ...
回答の原文: ...
対象の版: <コミットの識別子(先頭 7 桁以上)>
```

統制の設定の変更の承認は、ゲート欄「統制の設定の変更の承認」、対象 `PR #<番号> / <先頭>`、判定者は AI維持管理者の席の責任者、結果「通過」。記録を入れる PR で `docs/gates/` へ入れる。`check-pr` は既定ブランチだけから読む。

## 受け方

| 場面 | 扱い |
| --- | --- |
| 帰属の確認者を置けない体制 | 自己申告の承認(`how: copy`)。レビューの操作を求めない |
| 置ける体制 | 当該の PR の先頭への確認者の承認か、記録を入れた PR の確認者の承認を要する。記名者本人の操作は求めない |
| 出所の 3 項目が無い、人が書く欄の文が回答の原文に無い | 承認と帰属に数えず、理由を出す。集約は欠落に数える |
| 対象の版が先頭でない、結果が差し戻し、本人の最後のレビューが変更要求 | 承認に数えない |
| 停止の解除・前倒しで要る SG の様式 | 同じ扱いで帰属を読む |
| 委任の判定が数える G-6 の差し戻し | 写しを渡さない(`autonomy.mjs` は変えていない) |

主なファイル: `scripts/gate/material-attribution.mjs`(`answerCopyOf`・`controlApprovalBacking`・`introducedBacking`)、`check-pr.mjs`、`aggregate-evidence.mjs`(写しの件数を保証の開示に出す)、`.claude/skills/gate/reference/recording.md`。フックは変えていない。

## 試験

通過: control-approval 115(違反と適合の対を追加。目印 IMPL-1141・1142)、check-pr 328、aggregate-records 212、aggregate-wiring 76、aggregate-drift 31、performer-account 72、material-attribution 62、material-records-more 53、record-independence、check-delegation、guard-bash、next-records、template-copy、roster-conditions、loosening-decider、d0-approval、decisions、claude-md-resident、context-refs。`check-context-refs`・`check-process-rules` も通過。全量は流していない。

## 本体の実装マーク

| マーク | 状態 |
| --- | --- |
| 1138・1140 | delivered(manual)。手順と確かめる者がある |
| 1141 | delivered。範囲を統制の設定の変更の承認(停止の解除・SG の様式を含む)に絞った。試験を指すため check は machine にした(manual のマークは test= を持てない) |
| 1142 | delivered(machine) |
| 1144(新設) | undelivered(scheduled、issue=497)。1141 から分けた残り。`impl-inventory.yaml` に登録 |

`lint:impl`・`impl:issues`・`test:plan-issues`・`lint:provisions`・`lint:evidence` は通過。

## できなかったこと

- **例外承認の台帳の行・層1・D-0 の決定の写し**(IMPL-1144): 台帳の行と構成の changeLog に、出所を併記して行と対応づける形が無い。記録の PR を本人のアカウントで開く体制では今も自己申告として通るが、担い手が専用の名義の体制では本人の操作が要る
- 人が書く欄の照合は、確認した項目・差し戻しの理由・挙動要約の節と、主な表の行に限る。比較した選択肢の表などは照らさない
- 出所の節を置かずに人の欄を書いた様式は、写しと見分けられない(承認には数えない)
- 対象の版の一致は、統制の設定の変更の承認でだけ確かめる

## 議長に見てほしい点

- IMPL-1141 の分割(1144)の当否。1144 が issue=497 を指すため、#497 は閉じられない。issue=495 を指すマークは無くなった
