# 72 独立の突合 2 巡目の所見の直し(束 E2)

- 日付: 2026-12-26
- 対象: `70-independent-check-round2.md` の所見
- template のコミット: 7774935 4b5d963 (未 push。bundle は tmp/e2/template-fix2-1・2.bundle)。本体の submodule の参照は進めていない

## 直し

| 所見 | 直し |
| --- | --- |
| H1 | `guard-bash.mjs` の `mergeTargetOf` を許可リストに変えた。長い指定は `--merge`・`--squash`・`--rebase`・`--delete-branch`・`--body`・`--body-file`・`--subject`・`--author-email`・`--match-head-commit`、短い指定は d・m・r・s と値を取る b・F・t・A だけ。束ねと続けて書く値は gh と同じ規則で読む。シェルで読み方が分かれる書き方(引用の外の `$`・`\`・展開の記号、二重引用符の中の `$`・`\`・バッククォート、全角の引用符)は拒否する。違反と適合の場面を `test-guard-bash.mjs` に足した |
| H2 | `material-attribution.mjs` の `copiedControlApproval` で、作成者が席の責任者本人のときは、判定者を席の責任者以外で名義を共有していない名簿の人に限った。帰属の確認はその人を基準にする。1 名の体制と、名義を共有しない別の人がいない体制は本人(レビューの経路と同じ)。作成者を読めず別の人がいる場合は数えない。対の場面を `test-control-approval.mjs` に足し、gate のスキルの手順と IMPL-1141 の note を合わせた |
| M1 | `templates/04-gate-record.md` を `CONTROL_FILES` に足した(陰性の確認は課さず、承認だけ)。IMPL-1142 の note に開示した |
| L1 | 本文と template の手引きの開示(自己試験の絞りで失う見込み)のまま。変えていない |
| L2 | IMPL-1138 の note に、手元の作業ツリーを読むことを足した |

## 残る限界

- H1 の直しは、許した構成でマージを通す条件の話である。引用符で命令の語を割る書き方(`gh pr me"rge"`)などの組み立てによる回避は、フックの冒頭に書いた「抑止の層」の限界のまま
- 許可リストの形により、`$` や `\` を含む件名・本文のマージは拒否する(`--body-file` を使う)

## 試験

guard-bash 141 件、guard-write 63/63、control-approval 134/134、check-pr 328 場面、performer-account 72 件、claude-md-resident、base-judge-workflow 135/135。すべて通過。全量の回帰は流していない。
