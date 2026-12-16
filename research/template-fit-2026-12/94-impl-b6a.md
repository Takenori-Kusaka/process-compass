# 94 束 D31 の束6a の実装の記録(2026-12-16)

template のコミット(ローカル main。束4・束5 の上に積んだ): `de016fe`(K-49)・`8a3a199`(K-55)。bundle は `E:/Github/process-compass/tmp/d31/template-k49.bundle`・`template-k55.bundle`。

## 1. K-49 /pit の注記
- 事実: 集約(aggregate-evidence.mjs)は走らせると本体が動くスクリプトで import できず、求める記録の所在が文字列で散っていた(handover・debt-ledger・license-scan・seeded-error-scan。欠陥の台帳は verification-trace.mjs の DEFECT_FILE)。
- 直したもの: `scripts/gate/ship-records.mjs` を新設(置き場と作る手引きの 1 か所の定義と、1 行の要約を作る関数 `missingShipRecordsNote`)。集約はそこから置き場の定数を import(挙動は変えない。リテラルの置換のみ)。`next.mjs` は、G-4 の通過の後の段(`done === null` の判定の手前に達した機能がある)で、出荷済みの早期 return に当たらない場合だけ注記へ 1 行を足す。止めない。G-7 を省く構成は引き継ぎ・負債・欠陥の台帳を求めない(集約の `isActive('g7')` と同じ条件)。
- 注記の形: 「出荷の前に要る記録 N 件のうち M 件が未作成(止めない): 名 所在(作る手引き) / …」。知財の検査記録と標識の走査記録は出荷の経路で作る記録のため、手引きに作る経路を書いた。
- 試験: `test-next-records.mjs` へ 4 場面(全部未作成・G-7 省略・揃っている・一部)。161 → 165 件通過。`test-aggregate-drift`(31)・`test-aggregate-records`(212)・`test-aggregate-wiring`(76)通過。`next.mjs --offline` は構成なしで動作を確認(G-4 通過後の実機の場面は試験していない)。
- 前後: 新規 ship-records.mjs 約 1.9 KB。next.mjs 約 +7 行。見込み(確かめていない): 早い段で気づける効果。

## 2. K-55 /gate の手引き
- G-7.md: 「材料の集め方」の冒頭に、`--repo`・起点 `--from`・PR を経ないコミットのトレーラ(Risk・Verification)を 1 段落で置いた。同じ内容の手順 3 の 1 項(トレーラ欠落)を引いた。コマンド例に `--repo <owner/name>` を足した。19,788 → 19,989 字(+201)。
- 様式の使う節: 各ゲートの手引きは示していなかった。様式を使うのは G-1・G-7・G-8・SG のため、共通の `reference/recording.md` の「様式の届け方」へ 1 項(欄 14 と表 3 本、差し戻しのときだけ差し戻しの理由、「適用:」の節は当たるときだけ)を足し、重複していた 1 項(机上の「機械が出す欄は…」)を引いた。26,646 → 26,944(+298)。G-1・G-8 に 1 行の指し先を足した(各 +75)。G-7・SG は recording.md を既に引く。レビューで判定する G-2〜G-6 は様式を使わない。
- 量: 合計 +649 B(約 +350 字相当)。同じだけは引けなかった。束4 の G-3(+125 字)・recording(+47 字)・#83(+116 字)等の相殺と合わせ、手引きの縮約(束6 の残り)で約 700 字以上を引く必要がある。
- 試験: `test-claude-md-resident.mjs` 通過。

## 3. #42 の確かめ(コードは変えていない)
- 一時の写し(scripts・.claude・context・CLAUDE.md)の CLAUDE.md の末尾へ `- 追加: @context/foo.md（説明）` を足し `check-context-refs.mjs` を実行: 「参照切れ: @context/foo.md（説明） の先(context/foo.md（説明）)がリポジトリにありません」で失敗(終了 1)。全角括弧は語の一部として読まれ、解決先の不在として捉えられる。
- 写しにはもともと 4 件の失敗(gitignore 対象の .claude/settings.local.json の参照など、写しに無いファイル)があった。差の 1 件が今回の足した行で、検出は確かめられた。一時の写しは削除した。
- 裁定どおり、読み込みの実測(`claude -p` の probe)は採らない。#42 は却下の理由(版で変わる挙動・#85 A と同じ)を書いて閉じられる。

## 4. 裁定と食い違う事実
なし。集約が import できない構造だったため、「集約のモジュールから export」でなく共通の小さな定義ファイルを新設した(裁定の「二重に書かない」を満たす向き)。
