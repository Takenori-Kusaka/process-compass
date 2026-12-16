# 40 標準の本文への実装(#488。a-1〜a-4、b-1〜b-3。2026-12-16)

c(所有者の答え待ち)・b-4〜b-6(template)は触っていない。

## 直した所在

GC = src/content/docs/phase4-process-design/gate-criteria.md、RR = 同 roles-responsibilities.md。

| 項目 | 所在 | 内容 |
| --- | --- | --- |
| b-1 | GC:836 | 「規則を持ちません。」の後に、PR を経ない経路と、PR を必須にしない構成の PR を、取り込みの前に止める検査の対象にしない旨を足した |
| a-1 | GC:962 の IMPL-0457 の note | 件数と一覧だけで欠落に数えない旨(controlDirectChanges)と、台帳の例外承認を対応づけない旨を足した |
| a-2 | GC:964(IMPL-1127) | 降りていない部分のマーク(undelivered、plan=scheduled、issue=488、review=2027-06、check=machine) |
| a-3 | GC:1013(IMPL-0202)・GC:1019(IMPL-0134)・GC:1032(IMPL-0143)の note | 「PR の検査でだけ確かめる。PR を経ないコミットは確かめない」を足した。undelivered のマークは立てていない(下記) |
| a-4 | RR:1382 の IMPL-0227 の note | PR を経ない指示資産の変更は承認を照らさず件数と一覧だけ。3.11.5 の手段を直接のコミットについて標準が定めていないことを足した |
| b-2 | GC:1841 の箇条、GC:1843 付近の根拠水準マーク | 出荷の対象のコミット 1 点の、取り込みを契機にした G-5 の成功を読む箇条。EV-0478(暫定、見直し 2027-06) |
| b-3 | GC:1855 の IMPL-0238 の note、GC:1856(IMPL-1128) | note へ追記。b-2 の undelivered のマーク(target=evidence-aggregation) |

行番号は編集後のもの(git diff で確かめる)。

## 足したもの

- IMPL-1127(a-2)・IMPL-1128(b-3)。EV-0478(b-2)
- src/data/impl-inventory.yaml に 2 節の ids を登録(統制の設定の変更の承認の節に IMPL-1127、変更の要求を経ないコミットの節に IMPL-1128)
- src/data/issue-index.tsv を `npm run issues:snapshot` で更新(issue=488 を lint:impl が通すため)
- 台帳(implementation-ledger・evidence-ledger)を再生成

## 流した検査

- `npm run impl:write`: 台帳を再生成。通過
- `npm run evidence:write`: 台帳を再生成(379 件)
- `npm run scope:write`: 変更なし(適用範囲の注記は足していない)
- `npm run lint:impl`: 終了コード 0
- `npm run lint:evidence`: 通過(期限到来 0 件)
- `npm run lint:scope`: 通過
- `npm run lint:refs`: 18 件の試験が通過、終了コード 0
- `npm run lint:provisions`: 違反なし
- textlint(gate-criteria.md・roles-responsibilities.md): 違反なし
- 全量の `npm run check` は流していない(指示による)

## 裁定の文言から変えた所と理由

- a-3: 裁定は「足りなければ undelivered のマークを立てる」とした。3 つの note に降りていない部分を明記したので、マークは立てなかった。マークは規定ごとに付けるので、独立に追わせるなら実装の段の突合で足す
- b-1: 裁定の引用符「『…』」を、本文の書式に合わせて鉤括弧「…」にした。「後掲『判定のコードの読み元』」は実在の見出しなので、そのまま使った
- b-2: マークの置き場は、箇条書きの途中に入れない。箇条の後・次の段落の前に置いた
- b-3: IMPL-1128 の check は machine(undelivered)とし、「決定可能な条件」(gate-g5-push の結論が success)と「確かめる者」を書いた。裁定は manual か machine かを指定していないため
- a-2: 同様に check=machine(undelivered)。条件は「統制の設定に触れ、承認も台帳の例外も対応づかない PR を経ないコミットが 0 件」
- 同じ作業ツリーの未追跡ファイル 31-chair-decision-q2.md(議長が問2 を選択肢 1 で決めた記録)は、c の範囲なので反映していない。この決定を採るなら、a-2 のマークは c-1 の実装で delivered へ移る
- node_modules が作業ツリーに無かったので、d32 の node_modules への junction を作った(git の管理外)
