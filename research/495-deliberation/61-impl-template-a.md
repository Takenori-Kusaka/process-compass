# 61 準拠テンプレートの実装 段 A(束 E2。2026-12-26)

template(pit-in-template)の main(d780625)の上に 6 コミット。push していない。退避は `tmp/e2/template-a-6.bundle`(元の作業場所 `E:/Github/process-compass`)。本体の submodule の参照は進めていない。

## 変えた所

| 項 | 内容 | 主なファイル |
| --- | --- | --- |
| 1 担い手のマージ | `settings.guard.performerMerge`(既定は拒否。緩める向き)。許すと権限設定の deny から `gh pr merge` だけを外し、guard.json に鍵を置く。フックは「`gh pr merge <番号>` を単独の命令で」だけを通し、`--admin`・`--auto`・`-R`・`--repo`・連結を拒否する。通す前に、取り込み先が既定ブランチか、変更の全ファイルが統制の設定に当たらないか、配備の環境を持つ workflow が無いかを確かめ、確かめられなければ拒否する。`/process-change` は配備の環境を持つ構成で許可を拒む。`--match-head-commit` の手順と 3 条件(確かめる者つき)は implement のスキルと CLAUDE.md(CR-037・CR-095) | guard-bash.mjs、generate-profile.mjs、implement/SKILL.md |
| 2 本人の回答の写し | AI 転記の禁止の文を写しの条件へ置き換えた。受け皿は記録を入れる PR | gate/reference/recording.md、gate/SKILL.md、templates/04 |
| 3 規模の基準値 | `"none"` を明示の値にした。null と書き忘れは既定値。超過は「判定しない」。置かないにする変更は緩める向き。委任の上限は min のまま | config.mjs、check-pr.mjs、size-observation.mjs |
| 4 `/pit` | 判断待ちは「この項目では」と限定し、質問で聞くことと次のコマンドのある項目を同じ出力に出す。後継不在・コア理解・力量の確認は 1 件の束。4 席の外の任命の注意は 1 名では出さない。CLAUDE.md の「迷ったら」(CR-002)と pit のスキルも合わせた | next.mjs |
| 5 初期化 | 1〜2 名に、マージの許可と AI のレビューで取り込む行の案を示して聞く段(6c)。責任者と担い手の区別を 1 文 | process-init/SKILL.md |
| §4.6 | 写しのワークフローが起動しないとき、判定記録を記録を入れる PR で入れる作業は担い手が行ってよい。`records` へ写し(JSON)を置くのは人 | rulesets/README.md、recording.md、adoption-trial.mjs |

## 試験の結果

全量は流していない。関係する試験は通過: guard-bash 121、guard-write 63、loosening-decider、check-pr 328、control-approval 94、size-observation 27、check-delegation 83、adoption 124、init-g5、next-records 174、roster-conditions 50、claude-md-resident、context-refs、performer-account、record-independence、aggregate-wiring、aggregate-drift、template-copy ほか。`check-process-rules` は通過。`test-env-check` は Windows では模擬の gh の場面を省く(WSL で要確認)。

`test-guard-bash` は、許した構成(guard.json の performerMerge が true)に書き換えた状態でも通ることを確かめた。

## できなかったこと(本文より厳しい側)

- **統制の設定を変える PR**: 承認の記録の有無をフックは読まず、常に拒否する。承認のレビューがそろっていても人がマージする。承認の照合には編集者つきのレビューの取得(GraphQL)が要り、フックの上限時間の中では組んでいない。写しは機械が読む形が無い
- **写しを承認として受ける(IMPL-1141)**: 実装していない。`controlApprovalBacking` はレビューの一覧だけを読むことを実行で確かめた。受けるには写しの形を新しく定める必要がある(新しい様式は足さない付託)。1 名の体制では、本人のアカウントのレビューが今も要る。所有者の回答(§4.1・§4.2)は見本の機械に届いていない
- **記録の有無・必須でない検査・配備の環境の外の反映と発行**: 機械は確かめない(スキルと常駐の規則)
- **IMPL-1142**: 未実装
- 依存と設定を兼ねるファイル(`pyproject.toml` など)の閾値の表は、表の中身でなくファイルの変更で拒否する

## 本体の実装マーク

| マーク | 状態 |
| --- | --- |
| 1139・1143 | delivered(試験に目印)。1139 の note に、統制の設定の PR は常に拒否することを書いた |
| 1138・1140・1141・1142 | undelivered のまま。note を事実に合わせた |
| 0418・0419・0255・0491 | note を「許した構成」に合わせた |

## 議長に見てほしい点

- IMPL-1140(manual)は、スキルに手順があるが固定する試験が無いため undelivered にした。1138・1140〜1142 は issue=495・497 を指したままなので、この状態では 2 件の Issue を閉じられない
- IMPL-0255・0491 の note も直した(付託の一覧の外)
- 6c の行の案の文言(人が必ず決める範囲を除く R3 の変更)は、見本で置いた案であり、裁定に文言の指定は無い
