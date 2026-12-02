---
title: 非割込型メッセージボックス（Label Mailbox）
description: 席の間の引き渡しを、GitHub のラベルを状態として使う非同期の受信箱で行う実装の手引き。要求事項の正本は第3章 3.5.5
sidebar:
  order: 4
---

本ページは参考(手引き)です。受信箱のラベルによる引き渡しの要求事項の正本は、[第3章 3.5.5](/process-compass/phase4-process-design/roles-responsibilities/)「受信箱のラベルによる引き渡し」です。統制の弱化を検知したときの引き渡しも、同節にあります。ラベルの語彙と状態の遷移は、本ページの実装の例です。エスカレーションの段階とラベルの対応は[第7章 7.6](/process-compass/phase4-process-design/exception-escalation/)、受信箱の確認を自分のロールに限ることは[第3章 3.5.3](/process-compass/phase4-process-design/roles-responsibilities/)によります。本ページは、GitHub の上での実装の形を示します。適合の条件には数えません([第1章 1.8](/process-compass/phase4-process-design/overview/))。

## 設計の背景: 割り込み崩壊の防止

ピットイン方式では、兼務禁止の統制のため、ロールごとに作業領域(クローン)を分けて稼働させます([第3章 3.5.1](/process-compass/phase4-process-design/roles-responsibilities/))。このとき、ロール間で直接通信したり、相手のセッションへ依頼を割り込ませたりすると、次の不具合(**割り込み崩壊**)が構造的に起きます。

- **文脈の強制切り替えと、未完了のタスクの滞留**: 実行中のタスクが未完了のまま別のタスクが差し込まれると、AIエージェントの文脈(短期記憶)が上書きされ、元のタスクが止まるか破棄される
- **やり取りの暴走**: 文脈を分けたエージェント同士が、人やゲートの検証を経ずに直接指摘しあうと、修正と再指摘の往復が続き、実行の費用を浪費する
- **人による転記の中継**: 連携が口頭やチャットに退化すると、人がエージェントの発言を転記して仲介することになり、人が律速になる

本ページの実装は、新しい同期の通信基盤を作らず、すでに開発の一部である **GitHub を状態の置き場**として扱い、各席が非同期のポーリングで自分の仕事を拾う形です。

## 実装の方針

- **GitHub の標準の機能を優先する**。承認の依頼などの行為は、GitHub の reviewer request を使う。ラベルは二重管理を避け、状態を表すことに特化する
- **ラベルは状態であって、結果の保証ではない**。判定者が事実を自ら確かめることは、第3章 3.5.5 の要求事項8 による
- **語彙を必要最小限に抑える**。伝える経路が明確である限り、ラベルを増やさない。伝える経路そのものが無いと分かった場合は、価値責任者へ渡して語彙の追加を検討する(第3章 3.5.5「統制の弱化を検知したときの引き渡し」の既定と同じ経路)
- 取り消せない操作の定義は、[第5章 5.5.1](/process-compass/phase4-process-design/human-ai-boundary/)による。一覧は例示であり、網羅ではない([ADR-0041](/process-compass/adr/0041-scope-is-not-exhaustive/))

## 孤児の検出

ラベル運用で最も見つけにくい失敗は、どの受信箱にも入っていない、状態ラベルの無い Issue・PR(孤児、orphan)です。各セッションからは「自分の受信箱は空」と報告されるため、作業が止まっていても異常が検知されません。孤児を検出して再配分するのは、価値責任者の務めです(第3章 3.5.5 の要求事項7)。セッションの起動時や定期のポーリングの時に、次のコマンドで検出する形を示します。

### 孤児の定義の例
`state:*` ラベルが1つも設定されていない `open` 状態の Issues/PRs のうち、以下のいずれでもないもの。
- 開発着手順待ちを明示的に示す `status:on-hold` ラベルが付与されている
- 着手単位ではない大元のまとまりを示す `epic` ラベルが付与されている
- 開発者自身が実装途中で、まだ引き渡していない `Draft` 状態のプルリクエスト

```bash
# orphan（孤児）となって浮いている Issues を検出する
gh issue list --state open --limit 100 --json number,title,labels \
  --jq '.[]|select([.labels[].name]|map(select(startswith("state:") or .=="status:on-hold" or .=="epic"))|length==0)|"ORPHAN ISSUE #\(.number) \(.title)"'

# orphan となって浮いている PRs を検出する
gh pr list --state open --limit 50 --json number,title,labels \
  --jq '.[]|select([.labels[].name]|map(select(startswith("state:") or .=="status:on-hold" or .=="epic"))|length==0)|"ORPHAN PR #\(.number) \(.title)"'
```

## ロール別のポーリングのコマンド

各セッションは、起動時と定期実行時に、次のコマンドで自分の受信箱から仕事を拾います。対象は自分のロールを指すラベルに限ります([第3章 3.5.3](/process-compass/phase4-process-design/roles-responsibilities/))。技術判断者が開発者のレーンを共有する体制では、セッションを分けてポーリングします。

### 開発者（Dev）の受信箱
```bash
# 1. 自分あての新規着手タスク
gh issue list --label "state:needs-dev" --state open
gh pr list --label "state:needs-dev" --state open

# 2. 差し戻しされたタスク（対応を優先）
gh pr list --label "state:qm-blocked" --state open

# 3. 独立レビュア（Fix Agent等）から自分へのレビュー依頼
gh pr list --search "review-requested:@me is:open"
```

### 独立レビュア（Review）の受信箱
```bash
# 1. 開発者から実装完了で引き渡されたレビュー対象（G-6）
gh pr list --label "state:dev-done" --state open
```

### 出荷判定者（Ship）の受信箱
```bash
# 1. 独立レビュー（G-6）の判定記録が作成され、マージを待つ状態
gh pr list --label "state:ready-to-merge" --state open

# 2. G-6 が省略・未達の構成に限る: 開発者の実装が完了した状態（独立レビュアの受信箱が無いため）
gh pr list --label "state:dev-done" --state open
```

出荷判定（G-7）は、出荷の範囲ごとに行います。上のポーリングでは起動しません。2 は G-6 が有効な構成では実行しません（[第3章 3.5.5](/process-compass/phase4-process-design/roles-responsibilities/)）。

### 価値責任者（PO）の受信箱
```bash
# 1. PO判断待ちの要件・仕様・優先順位変更
gh issue list --label "state:needs-po" --state open
gh pr list --label "state:needs-po" --state open

```

### 事業決裁者（Owner）の受信箱
```bash
# 1. 取り消せない操作などの決裁・追認待ち
gh issue list --label "state:needs-owner" --state open
gh pr list --label "state:needs-owner" --state open
```

### 監査担当（Audit）の受信箱
```bash
# 1. 統合監査、またはリリース承認依頼
gh issue list --label "state:needs-audit" --state open
gh pr list --label "state:needs-audit" --state open
gh pr list --base main --state open
```

### AI維持管理（Platform）の受信箱
```bash
# 1. 検査・テスト装置、指示資産(強制層)の変更(追加・改修・統合・削除)の依頼
gh issue list --label "state:needs-platform" --state open
gh pr list --label "state:needs-platform" --state open
```

### 技術判断者の受信箱
```bash
# 1. 技術設計判断（G-3）待ちの案件
gh issue list --label "state:needs-tech" --state open
gh pr list --label "state:needs-tech" --state open
```

## 経路の生存確認の例

受信箱が空であることは、「仕事が無いこと」ではなく、「渡す経路が壊れていること」(ラベルの貼り忘れによる孤児など)を示す場合があります。全ロールで「受信箱が空」の報告が続いたときに、価値責任者が次の生存確認を行う運用を勧めます。本標準は、生存確認の契機(回数)と手順を課しません。契機の回数を定める根拠が無いためです。

1. 孤児の再検出。上の「孤児の検出」のコマンドを実行し、見つかった Issue・PR に状態ラベルを付けて再配分する
2. 各ロールの受信箱の残件の確認。全ラベルを数え、特定の受信箱で滞留していないかを確かめる
3. 活動の履歴の確認。直近のコミットとマージした PR を見て、エージェントが異常終了したまま止まっていないかを確かめる

```bash
# 全受信箱の残件数を一括取得する
for l in needs-dev dev-done qm-blocked ready-to-merge needs-audit needs-platform needs-po needs-tech needs-owner; do
  printf "%s: " "$l"
  echo "issue=$(gh issue list --label "state:$l" --state open --json number --jq 'length') pr=$(gh pr list --label "state:$l" --state open --json number --jq 'length')"
done
```

## ラベルの語彙と状態の遷移の例

次の語彙と遷移は、GitHub のラベルで引き渡しを実装する一例です。本標準は、状態の名と道具を定めません(第3章 3.5.5)。

| ラベル | 状態 | 付ける席 | 次に動く席 |
| --- | --- | --- | --- |
| `state:needs-dev` | 価値責任者・技術判断者・事業決裁者が、判断の後に開発者へ着手を渡した | 価値責任者・技術判断者・事業決裁者 | 開発者 |
| `state:dev-done` | 開発者が実装と自動検証を終え、確認へ渡した。または、出荷判定者が判定記録の無い作業単位を独立レビュアへ戻した | 開発者・AI維持管理者・出荷判定者 | 独立レビュア(G-6 が省略・未達の構成では出荷判定者) |
| `state:qm-blocked` | 独立レビュアが G-6 で、または出荷判定者が記録の突合で、差し戻した | 独立レビュア・出荷判定者 | 開発者 |
| `state:ready-to-merge` | 独立レビュアが G-6 の判定記録を作成し、取り込みを待つ | 独立レビュア | 出荷判定者 |
| `state:needs-audit` | 監査を依頼した | 価値責任者 | 監査担当 |
| `state:needs-platform` | 検査・試験の装置、エージェントの指示資産(強制層)の変更を依頼した | 価値責任者・開発者・独立レビュア・出荷判定者 | AI維持管理者 |
| `state:needs-po` | 価値の判断が必要 | 誰でも | 価値責任者 |
| `state:needs-tech` | 技術設計の判断(G-3)が必要 | 誰でも | 技術判断者 |
| `state:needs-owner` | 事業決裁者の決裁または追認が必要 | 誰でも | 事業決裁者 |

| 現在の状態 | 席 | 遷移の契機 | 遷移先 |
| --- | --- | --- | --- |
| `state:needs-dev` | 開発者 | 実装と自動検証を終え、確認へ渡す | `state:dev-done` |
| `state:needs-dev` | 開発者 | 実装中に価値・事業の判断が要ると分かった | `state:needs-po` または `state:needs-owner` |
| `state:dev-done` | 独立レビュア | G-6 で差し戻しを判定記録へ書く | `state:qm-blocked` |
| `state:dev-done` | 独立レビュア | G-6 の判定記録を作成し、承認する | `state:ready-to-merge` |
| `state:dev-done` | 出荷判定者(G-6 が省略・未達の構成) | 記録の突合で差し戻す | `state:qm-blocked` |
| `state:dev-done` | 出荷判定者(G-6 が省略・未達の構成) | G-6 の省略・未達を開示して取り込む | (完了。ラベルは残してよい) |
| `state:qm-blocked` | 開発者 | 差し戻しへの対応を終え、自動検証が通った | `state:dev-done` |
| `state:ready-to-merge` | 出荷判定者 | G-6 の判定記録が無く、着手せずに判定者へ差し戻す | `state:dev-done` |
| `state:ready-to-merge` | 出荷判定者 | 記録の突合で差し戻す | `state:qm-blocked` |
| `state:ready-to-merge` | 出荷判定者 | 取り込む | (完了。ラベルは残してよい) |
| `state:needs-po` | 価値責任者 | 判断を記録に残す | 次に動く席のラベル |
| `state:needs-tech` | 技術判断者 | G-3 の判定記録を作成し、採否と却下の理由を ADR に残す | 次に動く席のラベル。差し戻しは `state:needs-po` |
| `state:needs-owner` | 事業決裁者 | 決裁を記録に残す | 次に動く席のラベル |
| `state:needs-audit` | 監査担当 | 監査の判定を終える | `state:needs-po`(理由を添える) |
| `state:needs-platform` | AI維持管理者 | 装置・指示資産の変更を終える | `state:dev-done`(自分の変更を自分で承認しない) |

統制の弱化を検知したときは、`state:needs-platform` で渡します。取り消せない操作に当たる場合と、ガード・検証のゲート・重要なテストを削除する場合は、`state:needs-owner` を併記します。価値責任者へは `state:needs-po` で渡します。

## 作業領域の分け方の例

兼務を禁じた役割の作業を分けた文脈で行うために([第3章 3.5.1](/process-compass/phase4-process-design/roles-responsibilities/))、役割ごとに作業ディレクトリ(git clone または git worktree)を分ける構成の例を示します。

```
<作業ルート>/
 ├── <リポジトリ名>-po       (価値責任者: 受入基準・PO判断)
 ├── <リポジトリ名>-dev      (開発者: 実装・単体テスト)
 ├── <リポジトリ名>-review   (独立レビュア: 独立レビュー)
 ├── <リポジトリ名>-ship     (出荷判定者: 出荷判定・マージ)
 ├── <リポジトリ名>-owner    (事業決裁者: 決裁)
 ├── <リポジトリ名>-audit    (監査担当: 適合性監査)
 └── <リポジトリ名>-platform (AI維持管理: 検査・CI/CD基盤)
```

分ける理由は3つです。

- **「作成者 ≠ 承認者」の強制**: ディレクトリの分離に加えて、兼務を禁止した組の役割どうしで認証情報(GitHub トークンなど)を分けると、開発のセッションの AI はマージ権限へ物理的に届きません。全ロールが同一の認証情報を共有する構成では、この強制は成立しません
- **AI コンテキストの汚染とインデックスの破損の防止**: 単一の作業コピーを複数のエージェントが同時に変更すると、`.git/index` のロック競合や破損が起き、前段の未確定な途中状態が他の役割の判断を歪める
- **非同期協調**: ロール間のやり取りが、文書・コミット・PR・ラベルなどの検証可能な証跡を経由する。口頭やチャットの非公式な合意を排除し、トレーサビリティを保つ

同じ役割の中で複数の実行主体を並行して走らせる場合は、実行主体ごとに作業ツリーを分けると、ファイルの上書きと索引の破損を避けられます。


## 関連するページ

- [第3章 3.5.5](/process-compass/phase4-process-design/roles-responsibilities/) — 受信箱のラベルによる引き渡し(要求事項の正本)
- [第7章 7.6](/process-compass/phase4-process-design/exception-escalation/) — エスカレーションの段階とラベルの対応
- [第4章 判定の成立](/process-compass/phase4-process-design/gate-criteria/) — 判定記録とラベルの遷移の順序
