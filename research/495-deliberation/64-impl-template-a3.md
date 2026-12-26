# 64 準拠テンプレートの実装 段 A の続き 2: 効力を持つ記録を本人の回答の写しで受ける(束 E2。2026-12-26)

段 A2(`63-impl-template-a2.md`)で残した IMPL-1144 の実装。template の main の上に 1 コミット(`866271c`)を足した(push していない)。退避は `E:/Github/process-compass/tmp/e2/template-a3-1.bundle`。本体の submodule の参照は進めていない。

## 形

新しい様式・欄・記録の種類は足していない。`templates/04` の写し(段 A2 の形)を、効力を持つ記録を入れる**同じ PR** に `docs/gates/` へ置く。

| 記録 | ゲート欄 | 対象の欄 |
| --- | --- | --- |
| 例外承認の台帳の行 | 例外承認 | 行の ID |
| 層1 | 層1 | `docs/quality-assurance-policy.md` |
| 構成の changeLog の決定の記名・規則の承認の記名 | D-0 の決定 | `process.config.json changeLog[番号]` |
| D-0 節15 の受容の行 | D-0 の決定 | `節15` を含む所在 |

停止の解除と前倒しで要る SG の様式は段 A2 で対応済み。

## 受け方

- 記名者本人の操作で裏づく記録は、今までどおり。裏づかないときだけ写しを読む(`material-attribution.mjs` の `recordBacking`)
- 数える写し: 記録と同じ PR で入り、判定者が記名者、結果が「通過」で、IMPL-1142 の形を満たすもの。形を満たさない写しがあっても、本人の操作の裏づけは取り消さない
- 帰属の確認者を置けない体制は自己申告、置ける体制は記名者以外で名義を共有していない人の承認を要する。記名者本人の操作は求めない
- 検査中の PR では、本人の最後のレビューが変更要求なら写しより優先する
- 閾値割れの例外の行は、今までの「対象の PR の上の本人のレビュー」に加え、写しでも数える。作成者・承認者だけでは数えないまま

## 狭くしてある所(議長に見てほしい点)

- 対象の PR の中で足した例外の行は、写しでは裏づけない(`check-pr` は今までどおり本人のレビューを要する)。行と写しは、記録を入れる PR で先に入れる。同じ PR の中の写しを読むと、担い手が自分の PR の例外を自分で通せるため
- 対象の版の一致は確かめない(統制の設定の変更の承認だけ)。記録との対応は「同じ PR」で取る。台帳の行や changeLog の中身が回答の原文と合うかも照らさない
- 記録を後から別の PR で変えると、前の写しは数えない

## 試験

違反と適合の対を `test-control-approval.mjs` に足した(目印 IMPL-1144。128 件通過)。ほかに check-pr、aggregate-records・wiring・drift、performer-account、material-attribution、material-records-more、record-independence、decisions、d0-approval、loosening-decider、roster-conditions、template-copy、direct-commit-rules、exception-expiry、qa-signer、records-history、edition-end、check-delegation、adapter が終了コード 0。全量は流していない。

## 本体

IMPL-1144 を delivered(machine、`test=` は `test-control-approval.mjs`)にし、`issue=497` を外した。`impl:write`・`lint:impl`・`impl:issues`・`lint:provisions`・`test:plan-issues` は通過。#497 を指すマークは無くなった。
