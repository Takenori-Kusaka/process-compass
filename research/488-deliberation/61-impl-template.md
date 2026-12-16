# 61 テンプレートの段の実装の記録(#488。実装役)

template のコミット: `6f7532f`(main。push していない。退避 `tmp/d34-template.bundle`)。本体側の参照は進めていない。60 の項目 1・2・3・5・6 を行った。項目 4(表示の文)と本体側は次の担当。

## 直した所在(template/scripts/gate/)

| 項目 | 所在 | 内容 |
| --- | --- | --- |
| 1(b-4・M-3) | aggregate-evidence.mjs:433 `defaultPushG5Verdict`、:455 `defaultPushG5GapText`、:4114 付近の配線、:5017 `gateG5Direct`(evidence.json) | PR を経ないコミット(`directProduct`。記録だけ・空のコミットは対象外)が範囲にあるとき、出荷の対象のコミット `--to` 1 点について `actions/runs?head_sha=` を読む。成功と読む条件は、パスが gate-g5-push.yml・event=push・head_branch=既定ブランチ・head_sha=対象で、ジョブ `default-push / gate-g5`(または `default-push`)の結論が success。ワークフロー全体の結論は読まない。同じコミットの実行が複数なら新しいものから見る。成功でない・実行なし・読めない(実行の一覧・ジョブ・既定ブランチ=`repos/<repo>` の default_branch)は基準5 の欠落に数える。期間の開示では行わない |
| 2(c-1) | aggregate-evidence.mjs:473 `controlDirectSummary`、:4107 の配線。check-pr.mjs:418 `OUTSIDE_ENFORCEMENT_FILES`・:424 `outsideEnforcementLayer` | 直接のコミットの `controlFiles` のうち、強制層の外にだけ当たるもの(INSTRUCTION_ASSET_FILES、`.github/ai-review/**`、`.mcp.json`)を除いた残りを強制層とする。否定の形なので、アダプタの閾値のファイルと `process.config.json` は強制層に残る(L-5)。強制層に当たるコミットは、規定を取り込む前(`controlBoundary.beforeRule(hash)`。PR と同じ関数)なら数えず、例外承認が対応づけば数えず、それ以外は `gaps` に入れる。強制層の外だけのコミットは件数と一覧に残す。`controlDirectChanges` は残した(一覧用)。evidence の `controls.approval` に `direct`(各要素に layer・disposition)・`directMissing`・`directBeforeRule`・`directExceptions` を足した |
| 3(H-1) | aggregate-evidence.mjs:3193 `exceptionMatch` の第 4 引数 `relaxAuthor`(:3222・:3227)、material-attribution.mjs:370 `soloMaintainer` | 1名の体制(席の責任者のほかに名簿の人がいない。appointer は数えない)では、直接の強制層の欠けに限り、条件4(承認した者が作成を指示した者である)と条件5(作成を指示した者を名簿に対応づけられない)を掛けない。条件1〜3(対象・有効な状態と期限・記名と理由、承認した者が名簿の人で AI の名義でない、台帳の行の帰属)は掛ける。まず条件4 を掛けて試し、対応づかないときだけ 1 名なら外して試す。外して対応づいた件数を `controls.approval.selfAttestedDirectException` に出す(自己申告の件数の内訳。新しい項目は足していない)。2名以上は条件4 を掛ける |

## 足した試験(結果)

- test-control-approval.mjs(Windows・WSL とも 92/92): 強制層の範囲(外の 6 種・内の 10 種)、1名の体制の判定 3 件、直接のコミット 10 件(欠落・誘導層だけは欠落にしない・混在は強制層のファイルだけ文に出す・触れないものは出ない・2名以上で別の人の例外は通る・2名以上で本人の例外は通らない・1名で本人の例外は通り内訳に数える・1名でも条件1〜3 を欠けば欠落・条件4 を外さず通ったものは内訳に数えない・規定の前)、境の実物(`controlRuleBoundary`)で前は数えず後は数える 1 件
- test-g5-missing.mjs(WSL node 26 で全通過): `defaultPushG5Verdict` の単体 10 件(失敗・実行なし・作業ブランチのみ・別コミット・push 以外・skipped・読めない、成功・混在・再実行)。通し(偽の gh): 成功/失敗/実行なし/作業ブランチのみ/skipped/ジョブを読めない/既定ブランチを読めない、PR だけの範囲では読まない、強制層(ワークフロー)の直接の変更は欠落・CLAUDE.md だけは欠落にしない
- test-direct-commit-rules.mjs(Windows・WSL とも 47 件通過): 1名の体制では本人の例外を条件4 で拒まず、2名以上では拒んで理由を文に出す。指示資産だけの直接のコミットは欠落にしない
- 関係する試験を WSL(node 26)で流して全通過: test-control-approval・direct-commit-rules・g5-missing・aggregate-records・aggregate-wiring・aggregate-drift・license-scan・exception-expiry・ship-evidence-steps・check-pr・material-attribution・enforcement-inventory・handover-items・approval-pace・env-check・push-trigger。新しい試験ファイルは作っていない。Windows では偽の gh の通しは読み飛ばされる(既存の流儀)。/mnt/e 上では既存の通しも落ちるので、WSL の native の clone(`~/tb`)に差分を当てて流した(環境の差で、実装の欠陥ではない。基線の 1997d6c は clone 上で通る)

## b-6 の結果(30 §1.4 の読み)

確かめた: 出荷の対象のコミットの G-5 が失敗だと、今でも基準8 の欠落で止まる。ship-evidence.yml は成功した実行(`--status success`)だけを引き、無ければ何も取り込まず警告する(静的に確認)。成果物が無い集約は「知財潔白性の検査記録がありません」を欠落に出す(通しで確認。失敗の実行の場面で基準5 の新しい欠落と並んで出る)。ただし出るのは G-5 の成果物(知財潔白性の検査記録)の不在という別の事実で、G-5 の結論は読んでいない。ワークフローの実行が成功でも成果物を取り込めなかったときも同じ文になる。したがって 30 §1.4 の「別の理由で止まる見込み」は実行で確かめられた。新しい欠落は二重ではなく、原因(G-5 の結論)を示す基準5 の文と、成果物の不在の文が並ぶ。同じ原因の文を 1 つにまとめる連動は作っていない(2 つの基準にまたがるため)

## 裁定から変えた所と理由

- 条件5(作成を指示した者を名簿に対応づけられない)も 1 名では外した。60 は条件4 だけを書くが、条件5 は条件4 を確かめるための前提で、4 を外すと意味が無い。条件1〜3 に当たる部分(記名・理由・期限・名簿の人・AI の名義でない・帰属)は掛けたまま
- `.github/ai-review/**` と `.mcp.json` も強制層の外として欠落にしない(L-5 の「標準 1.4 の範囲で確かめる」を、1.4 の列挙=閾値・除外・必須の検査・ルールセット・フック・権限と検査装置に入らないと読んで決めた)。PR の経路では、どちらも承認の対象のままで欠落になる(非対称)。.mcp.json は標準 3.11.6 が AI維持管理者の承認を要する。直接のコミットで欠落にするかは、標準側が 1.4 と 3.11.6 のどちらで読むかを決める(申し送り)
- 範囲の判定に `directProduct`(記録だけ・空を除く)を使った。記録だけの直接のコミットだけの出荷では push の G-5 を読まない
- 対応づいた例外は、項目5 の例外の件数(`exceptionShipments`)には足していない。`directExceptions` に台帳の行を出す。数えるかは表示の担当の判断

## 次の担当(表示の文)へ

新しい挙動の要旨(そのまま文にしてよい): 強制層の設定を PR を経ずに変えると、出荷で承認の無い変更として止まる。強制層を変えるときだけ PR を使えば、1 名は本人のレビューで通る。入れてしまったら対象をそのコミットにした例外承認で解く(1 名は本人の承認でよい。2名以上は別の人)。出荷の対象のコミットの push の後の G-5(ジョブ default-push)の成功を求める。途中のコミットの結果は求めない。成功が無ければ出荷の対象のコミットで G-5 を実行し直す(例外では解かない)。誘導層・再利用層・AI レビューの指示・外部ツールの一覧の直接の変更は、件数と一覧だけ。

直す所(今も古い文): aggregate-evidence.mjs の `openPushNote`(6952 付近だったが今は行が動いている。`grep openPushNote`)、保証の開示の行(「PR を経ずに統制の設定へ触れたコミット(承認の照合の対象外): N 件」。:6687 付近。`ap.direct` は強制層の外のものも含むので、強制層の欠落・例外・規定の前・一覧のみに書き分けられる。`ap.directMissing`・`directExceptions`・`selfAttestedDirectException` が使える)、README.md:113、.github/rulesets/README.md:28、CLAUDE.md(L-4 によれば該当の文が無いので外す)。出力の文言は、欠落の文が「コミット xxxxxxxx: PR を経ずに統制の設定(…)を変えた変更に、AI維持管理者本人の承認がありません」、基準5 の文が「PR を経ないコミットを含む出荷の対象のコミット xxxxxxx の G-5 の通過記録がありません(既定ブランチへの push を契機にした G-5 の結果: 成功でない|実行が無い|確かめていない…)」。資格情報の権限の絞りの推奨を 1 行足す。手引きの合計の量を増やさない。

試験の足場の注意: 表示の文を直すと、test-env-check・test-handover-items・test-aggregate-wiring などが文言を固定している場合がある。直した後に同じ組を WSL で流すこと。
