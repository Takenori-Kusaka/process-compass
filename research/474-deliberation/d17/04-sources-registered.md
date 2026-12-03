# 出典台帳への登録(束 D17)

登録日 2026-12-04。新規 SRC-1009〜SRC-1034(26 件)。

## メモの題 から SRC 番号

| メモ | 題 | SRC 番号 |
|---|---|---|
| 01 | The SPACE of Developer Productivity | SRC-1009 |
| 01 | DevEx: What Actually Drives Productivity | SRC-1010 |
| 01 | DX Core 4(Introducing the DX Core 4) | SRC-1011 |
| 01 | Velocity(XpVelocity) | SRC-1012 |
| 01 | Don't Compare Team Velocities | SRC-1013 |
| 01 | Yes, you can measure software developer productivity | 未登録(URL 未確認・不正確) |
| 01 | Measuring developer productivity(Part 1) | SRC-1014 |
| 01 | AI Assistant Code Quality 2025 Research | SRC-1015 |
| 01 | How much does AI impact development speed? | SRC-0479 (既存) |
| 01 | The Effects of Generative AI on High-Skilled Work | SRC-0478 (既存) |
| 01 | Measuring and Managing Performance in Organizations | SRC-1016 |
| 01 | Assessing the Impact of Planned Social Change | 未登録(URL 未確認・不正確) |
| 01 | ISO/IEC/IEEE 15939:2017 Measurement process | SRC-1017 |
| 01 | JIS X 0141:2009 測定プロセス | SRC-1018 |
| 01 | GQM+Strategies | SRC-1019 |
| 01 | ISO/IEC 33020:2019 | SRC-1020 |
| 01 | ソフトウェア開発分析データ集 2022 | SRC-1021 |
| 01 | ソフトウェアメトリックス調査 2026 | SRC-1022 |
| 01 | Flow Framework / Project to Product | 未登録(URL 未確認・不正確) |
| 01 | High Output Management | 未登録(URL 未確認・不正確) |
| 02 | Complacency and Bias in Human Use of Automation: An Attentional Integration | SRC-1023 |
| 02 | Model types and levels of human interaction with automation | SRC-1024 |
| 02 | Switching Rules (ISO 2859-1) | SRC-1025 |
| 02 | ISO 2859-1(第 3 版) | SRC-1026 |
| 02 | Embracing Risk | SRC-0418 (既存) |
| 02 | Example Error Budget Policy | SRC-1027 |
| 02 | Good housekeeping for error budgets | SRC-1028 |
| 02 | SR 26-2 Revised Guidance on Model Risk Management | SRC-1029 |
| 02 | Permission modes / Auto mode config | SRC-1030 |
| 02 | Configure automatic code review ほか | SRC-1031 |
| 02 | Governing agents in GitHub Enterprise | SRC-1032 |
| 02 | Don't Disturb Me(bot との対話) | SRC-1033 |
| 02 | AI コードレビュー actions の大規模分析 | SRC-0398 (既存) |
| 02 | ITIL 4 Change enablement の解説 | SRC-1034 |

## 登録しなかったもの

- McKinsey「Yes, you can measure software developer productivity」: URL が「検索結果の mckinsey.com 頁」としか書かれておらず不正確
- Campbell「Assessing the Impact of Planned Social Change」: URL 未確認
- Kersten「Flow Framework / Project to Product」: 原典の URL 未確認(二次の解説のみ)
- Grove「High Output Management」: URL 未確認(二次のブログのみ)

## 既に登録済みで、既存の番号を使ったもの

SRC-0479(Paradis ら)、SRC-0478(Cui ら)、SRC-0418(Embracing Risk)、SRC-0398(AI コードレビュー actions)。URL の一致で見つけた。中身が調査メモの要点と合うかは確かめていない。

## 開いたかの写し方

- readLevel: 開いた = section / 抄録・概要・書誌のみ = abstract / 検索要約のみ = snippet(台帳の規則で知見の根拠に使えない)
- verification.status: 開いた = partial、それ以外 = unverified。`claims` は、原文の抜粋(quote)を持たないため空。人が確かめた印(humanChecked)は false
- SPACE 論文は 403 のため access: blocked
- ISO 2859-1 のプレビュー、SR 26-2 はメモが「未」。abstract / snippet とし、確認済みとは書いていない
- 取得日(accessed)は登録日。調査メモ側の取得日は不明

## lint の結果

`npm run lint:sources`: 検査: 問題なし(既存の注意の行のみ)。`npm run sources:index` を流し、catalog.md ほか 282 調査の集計を再生成した(差分は件数の更新のみ)。作業ツリーの node_modules は E:/Github/process-compass の接合(junction)で、コミットしない。
