# 受付(束 D29。2026-12-16。議長)

依頼: `research/orchestration/spec-d29.md`。発端: 所有者の懸念(2026-12-16)「標準が大きく変わったのに、準拠テンプレートが現場に合わない強い制約やルールのままで、使いづらいままではないか」。

## 重さ: 重

理由: 採用チームに効く「止める・拒む・必須にする」ものの総見直しで、安全の歯止め(強制層・取り消せない操作のゲート)を外す候補を含む。外すと、採用者が受けていた保護が変わる。重の手順(内部・外部の調査を並列 → 5 委員の会議体 → 議長の裁定 → 独立の突合)で行う。

外部の調査は、新しい義務を課す裁定を出さない前提で、範囲を限る。既存の規格の線(実装の自由・下限だけを定める)は #474 の調査(`research/474-deliberation/01-external-standards-line.md`・`02-external-spec-vs-implementation.md`)を引き継ぎ、新しく調べるのは「テンプレート・スターターの採用の障壁と、強制の既定値の置き方」の業界の実務に限る。

## 対象(template c91c13a。2026-12-16 の origin/main の先端)

- `.claude/`(settings.json・guard.json・hooks・skills 12 本)
- `.github/`(workflows 14 本・rulesets)
- `scripts/gate/`(試験を除く 74 本)・`scripts/init/`
- 様式 `templates/`・常駐の指示 `CLAUDE.md`・`AGENTS.md`・`README.md`(926 行)・`PROCESS-PROFILE.md`・`process.config.json`
- pit-in-template の open Issue 28 件(#26〜#49・#78〜#82)

## 物差し(10-inventory の列)

1. 標準の下限(安全・法令・人が必ず決める範囲・取り消せない操作のゲート・1.10.2 の適合の主張の条件)から来ているか。来ているなら条項
2. 1.7.8 の線の外(値・手順・道具・書式・動く実装の固定)か
3. その後の標準の変更(#478〜#482、ADR-0292〜0294)と食い違っていないか
4. 現場の案件で実際に障害になったか(振り返り #483〜#486、template #79〜#82 の事実)
5. 小さな体制(1〜2 名、人 1 名と AI)で回るか

## 段と担当

| 段 | 担当 | 模型 | 出力 |
|---|---|---|---|
| 調査 1 検査の目録(ワークフロー・hooks・guard・rulesets・init) | 担当 | sonnet | `01-inventory-enforcement.md` |
| 調査 2 検査の目録(scripts/gate の止める条件) | 担当 | sonnet | `02-inventory-gate-scripts.md` |
| 調査 3 常駐の指示・スキル・様式の必須 | 担当 | sonnet | `03-inventory-docs-skills.md` |
| 調査 4 実行(手元に写して始める) | 担当 | sonnet | `04-trial.md` |
| 調査 5 Issue と振り返り・標準の変更 | 担当 | sonnet | `05-issues-and-changes.md` |
| 調査 6 外部(採用の障壁と強制の既定値の実務) | 担当 | sonnet | `06-external.md` |
| 目録の統合 | 議長(案は担当) | opus | `10-inventory.md` |
| 会議体 5 委員 | 担当 | sonnet | `11〜15-opinion-*.md` |
| 裁定 | 議長 | opus | `30-ruling.md` |
| 独立の突合 1 巡 | 担当 | opus | `31-independent-check.md` |
| 報告 | 議長 | — | `80-report.md` |
