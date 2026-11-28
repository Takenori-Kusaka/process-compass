# #474 push の前の回帰の全量(本体 11816759・template b5e3e8f)

- 日付: 2026-11-29。何も直さない・push しない。判定は **push してよい**(この写しの検査の範囲で)

## 対象と環境

- 本体 118167590528efc5fff71ed452f49d2b41b3afc6(枝 Takenori-Kusaka/d8 の HEAD)
- template b5e3e8f1585af6df9b03d2815ff6d5d15cb57bd7(`git ls-tree HEAD template` と一致。template の bundle から clone して `template/` に置いた)
- WSL ubuntu-24.04・node v26.13.1(nvm)・写し `~/p474reg/repo`(bundle から `core.autocrlf=false` で clone)。`npm ci` 成功。名義は本体・template とも `regress`。pit-crew・zenn は未初期化
- `package.json` の `check` の連結 32 検査を、止めずに 1 本ずつ順に流した。通常 → TZ=UTC の順で並列にしていない。ログは `~/p474reg/steps-n|u/<検査名>.log`、要約は `summary.txt`

## 結果

| 通り | 通った数/全数 | 失敗 |
| --- | --- | --- |
| 通常 | 32/32(rc=0) | なし |
| TZ=UTC | 32/32(rc=0) | なし |

検査は `lint:ci` から `build` まで 32 件(`lint:dekimasu`・`test:criteria`・`test:template`・`test:fields`・`test:template-suite`・`test:regress`・`build` を含む)。すべて終了コード 0。

## 落ちた検査

なし。前回(#473)の失敗 3 件(`lint:dekimasu`・`test:criteria`・`test:template-suite`)も出ていない。比較用に ec794ddd の写しを流す必要は生じなかった。

## 確かめていないこと

- 名義なし(GIT_CONFIG_GLOBAL/SYSTEM=/dev/null)の通りは指示になく、流していない
- push の後の CI
- 本体を更に進めた場合、template の複製の `source.commit` の対の更新が要る(#473 の指摘)
