# 束 D30 push 前の回帰(88)

## 環境

- WSL(Linux ファイルシステム上の LF の写し、core.autocrlf=false)、node v26.13.1、`GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null`、`npm ci`
- 1 巡目: 本体 474264ca、template ec41a6d
- 最終: 本体 e93d5bbf、template deade47(TZ は JST と UTC の 2 通り)
- 実行は 2026-12-16 の昼間。時計に依る偽の失敗はなし

## 結果

| 実行 | 1 巡目(474264ca) | 最終(e93d5bbf) |
| --- | --- | --- |
| `npm run check` | 1(lint:evidence で停止) | 0 |
| `TZ=UTC npm run check` | 1 | 0 |
| `npm run build` | 0 | 0 |

1 巡目は lint:evidence で止まり、以後の検査が走らなかった。直した後に全量を流し直し、2 通りとも通った。

## 失敗と直し

1. ADR-0295 の EV-0475 に必須項目(対象・根拠の水準・差し替え条件)が無かった。本体 39dafd90 で追記し、台帳を再生成した
2. template の `test-edition-end`・`test-init-g5` が失敗した。原因は template の CLAUDE.md の強制層の行の書き換え(40c7a6d)に、`scripts/gate/claude-md-resident.json` の CR-014 の核の文言が追随していなかったこと。核の文言を新しい行に合わせた(正規化で消える `**` は除く)。template 476198c と 42f5069。末尾の deade47 は tailoring-kb の複製元コミットの印の更新。本体の参照は e93d5bbf で進めた。bundle は `E:/Github/process-compass/tmp/d30/template-resident-cr014.bundle`

## 残したもの

- なし。標準の規範の文に関わる失敗、束の外の失敗は出なかった
- 注意: CR-014 の核の文言は標準の本文でなく template 側の一覧の値だった。標準の条項は変えていない
