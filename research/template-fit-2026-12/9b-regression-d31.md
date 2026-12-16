# 束 D31 push 前の回帰(9b)

## 環境

- WSL(Ubuntu-24.04、Linux ファイルシステム上の LF の写し、core.autocrlf=false)、node v26.13.1、`GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null`、`npm ci`
- 写しの作り方: 作業ツリーの worktree は WSL から git として読めないため、Windows 側で本体と template を `--no-checkout` で clone し、WSL へ clone して d31 のブランチと template 1364b8e(submodule の参照と一致)を置いた
- 1 巡目: 本体 ff51c910、template 1364b8e
- 最終: 本体 8cf11b8f、template 1364b8e(template は変えていない)
- 実行は 2026-12-16。時計に依る偽の失敗はなし(TZ は既定と UTC の 2 通り)

## 結果

| 実行 | 1 巡目(ff51c910) | 最終(8cf11b8f) |
| --- | --- | --- |
| `npm run check` | 1(lint:impl で停止) | 0 |
| `TZ=UTC npm run check` | 1 | 0 |
| `npm run build` | 0 | 0 |

## 失敗と直し

1. lint:impl が 2 件を報告した。(a) template の `scripts/gate/ship-records.mjs`(束 D31 で新設。出荷の集約と /pit の次の一手が共有する、記録の置き場と求める条件の定義)が、降ろし先の登録簿にも除外の一覧にも無い。(b) 実装の台帳が最新でない。直し方は機械的に決まるため、`src/data/impl-untraced.yaml` へ `reason: library` で登録し、`npm run impl:write` で台帳を再生成した(本体 8cf11b8f)。標準の規範の文・実装マークは変えていない

## 残したもの

- なし。判断の要る失敗、束の外の失敗は出なかった
- 注意: 登録の理由(library)は、既存の同類(`unrun-streak.mjs`・`evidence-manifest.mjs`)に倣った。ship-records.mjs が追う規定を持つ IMPL があるなら、議長が library でなくマークへの降ろし先へ振り替える判断をする
- 注意: WSL の写しは origin/main を持たないため、lint:impl の「棚卸し済みの節を戻していないかの確認」は限界の表示のまま通った(束 D30 と同じ)
