# 34 束 D16 の仕上げの記録(2026-12-03)

本体はコミットしていない(議長がコミットする)。template はコミット済み(push していない)。

## 1. template(#469 の分)。先端 `79c4853`

| コミット | 内容 |
|---|---|
| `8e0a62f` | 裁定 §6.5 の食い違う文だけを直した。`CLAUDE.md:113` と `claude-md-resident.json` CR-109 の core(出荷の承認・出荷にならない配備・CL1 以上は全配備が出荷)、`G-6.md:80`(準拠テンプレートは使わない。標準は条件つきで使えるが実装していない)、`README.md:111`(同旨)、`templates/04-gate-record.md:48`、`G-8.md:52-53`(配備を出荷へ) |
| `79c4853` | `npm run template:kb` が変えた `scripts/vendor/tailoring-kb.json` |

- 検出・試験・ship-evidence・G-7.md は触っていない。template の本文には IMPL・EV の番号が元から無いので、番号(IMPL-1111〜1113、EV-0451〜0453)は template へ足していない
- 流した試験: `test-deferred-review.mjs`(139 件通過)、`test-claude-md-resident.mjs`(通過)
- bundle: `E:/Github/process-compass/tmp/474/d16-tpl-b.bundle`(2 コミット目の後)

## 2. 旧い書き方を洗って直した所

- 直した: `src/content/docs/phase5-implementation/ci-gates.md:890`(「出荷の前の確認の使えない構成」を、取り込みが本番への反映を直接起動する構成でも取り込んだ時点で出荷にならない変更には使える(第4章 G-6)、見本は条件を実装しないので形を使わず取り込む前に読む、と改めた)
- 洗った範囲: phase4〜6・community・vision・`src/data/` で「使えない構成」「審議中」「本番環境への反映の承認」「本番反映の人の記名」「直接起動する構成」「この形を使わない」を検索した。残りは次のとおりで、直していない
  - `tailoring-guide.md:641` の「出荷前の形を使えない構成」: 裁定 §1.4 が決めた行の文そのもの(意図どおり)
  - `safety-verification.md:36` の「審議中」(ISO の DIS の話)、`provision-forms.yaml:500-501` の「審議中」(第1章 1.7.2 の別の意味): 無関係
  - `implementation-ledger.md` の IMPL-0593 の旧い文面: 自動生成の台帳。`impl:write` で新しい note に更新済み
- 追加で直した(a): ADR-0141・0184・0275 のステータスの節に足された後継の注記が textlint の「に」の重複で落ちていたので、語順だけ直した(意味は同じ)

## 3. 再生成

`evidence:write`・`impl:write`・`scope:write`・`template:kb`・`criteria:write`(判定基準の複製は変更なし)を流した。`impl:write` は IMPL-1112・1113 が `scheduled`(降りていない)で出ている。

## 4. 検査(Windows の node 26。`build` は流していない)

| 検査 | 結果 |
|---|---|
| lint:ci、lint:tone、lint:evidence、lint:impl、lint:scope、lint:refs、lint:provisions、test:provisions、lint:dekimasu、test:dekimasu、lint:skills、lint:figures、brand:check、lint:sources、lint:citations、test:citations、test:edition、lint:detection-values、test:engine、lint:stage-table、test:impl、test:plan-issues、test:ci-wiring、test:template、test:fields、test:criteria | 合格 |
| lint:text | 3 件落ちた(ADR-0141・0184・0275 の注記)。(a)。直して該当 3 ファイルは再検査で合格。全量は再実行していない |
| test:template-suite | Windows は 560 秒で時間切れ。WSL(LF の素の複製、node 26)では `test-g5-aggregate.mjs`(6/61 件)と `test-adoption.mjs`(add/add の衝突。作業用の git の初期化に依る見込み)が落ちた。(b)と見る。今回の変更に触れていない。WSL の複製が素の clone でないため、議長の全量で確かめること |
| test:regress | Windows: `test-run.mjs` が `gh` の「unknown flag: --regress-probe」で落ちる(b。gh の版)。WSL: 6 組(r3-scen・r3-succession・r3-verify・t288・t288b・trial)が「D-0 の非推奨の兼務の記録の表の置き換えが空振り」で前提が落ちる。**template を 666c236・3f5ef9c・0640ea5 に戻しても同じ**なので、今回の template の直しに由来しない。Windows の CRLF でもない(WSL の LF で再現)。A-1 の記録の「6 組」と同じ組。原因は未特定(生成される D-0 の表の形か、本体側の suite か)。議長の WSL の素の clone で再確認し、再現するなら別の Issue |

## 5. 残った点

- 上の test:regress の 6 組と、test:template-suite の 2 本(議長の WSL の素の clone で確かめる)
- `lint:text` の全量と `npm run build` は未実行(議長の全量で)
- `git status`(本体): ADR 3 本・台帳 3 本・`ci-gates.md`・submodule の参照(template が 666c236 から 79c4853 へ)。template の作業ツリーは clean
