# #488 push 前の回帰(75-regression)

## 環境

- WSL(Ubuntu-24.04)、Linux ファイルシステム上の LF の写し(core.autocrlf=false)、node v26.13.1、`GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null`、`npm ci`
- 写しの渡し方: 本体は `git bundle create tmp/d34-main.bundle HEAD`、template は `tmp/d34-template.bundle` から clone し、写しの `template/` へ置いた。手順は d32-regression.md・9b-regression-d31.md に倣った
- 実行は 2026-12-16 の夜(22 時台)。TZ は既定(JST)と UTC の 2 通り。実行の記録は WSL の `~/d34reg-logs/`

## 版

- 本体: e1336add7c49dc8edd58bf13b7d7d998579974ea
- template: ddc17ecdbd4ed10ee4509aa0440057ec03965d69(6f7532f・93fbae1・ddc17ec の 3 コミットを含む。push していない)

## 結果

| 実行 | 終了コード |
| --- | --- |
| `npm ci` | 0 |
| `npm run check`(既定の TZ) | 0 |
| `TZ=UTC npm run check` | 0 |
| `npm run build` | 0(443 ページ、内部リンクはすべて有効) |

## 失敗と直し

- なし。1 回で全部通った。コミットも直しもない
- 時計に依る偽の失敗も出なかった

## 残したもの

- なし。判断の要る失敗、束の外の失敗は出なかった
- 注意: 写しは origin/main を持たないため、lint:impl の「棚卸し済みの節を未棚卸しへ戻していないかの確認」は限界の表示のまま通った(束 D30〜D32 と同じ)。この確認は push 後の CI で実際に走る
