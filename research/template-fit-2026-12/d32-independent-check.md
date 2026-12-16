# 束 D32 の独立の突合(1 巡目。2026-12-16)

実装を見ていない文脈で、本体 `git diff origin/main..HEAD`(24 ファイル)と template `git diff origin/main..main`(179 ファイル)を、所有者の回答(41)・裁定の補い(d32-ruling-supplement)・30 §3・§5 不具合 20・d32-agent-brief の「守ること」に照らした。実装の担当の記録(d32-impl-*.md)は、判断の前に読んでいない(b9-comments の対象の範囲だけを、判断の後に所在の確かめのために読んだ)。

## 所見

| 番号 | 重大度 | 所在 | 事実 | 基準 | 直し方の向き |
| --- | --- | --- | --- | --- | --- |
| H-1 | 高 | template/README.md:113、template/scripts/gate/aggregate-evidence.mjs:6935(保証の開示の行)、d32-ruling-supplement.md §4.2「保つもの」 | 3 か所とも「出荷の集約が PR を経ないコミットのトレーラと **G-5 の成功**を求める」と書く。集約は PR を経ないコミット(directProduct。aggregate-evidence.mjs:2966-2995・3496-)についてトレーラ Risk・Verification と独立の確認だけを見る。gate-g5 の成功を数えるのは PR だけで、しかも PR を評価した起動(pull_request・pull_request_target)に限り、push の起動は数えない(aggregate-evidence.mjs:397-409)。直接の push のコミットの G-5 の成功(gate-g5-push)を求める処理は無い | 表示と実態の食い違い(CLAUDE.md の独立の突合の規則で巡に関わらず直す「高」)。補い §4.2 の前提が事実と違う | 議長が補いを直す。表示から「G-5 の成功」を外すか、集約に直接のコミットの gate-g5-push の結論を求める処理を足すかを裁定する(後者は新しい止めなので、要否を先に裁く) |
| H-2 | 高 | template/scripts/gate/aggregate-evidence.mjs:3995-4002(controlApprovalSummary(prs, …))、README.md:113、.github/rulesets/README.md:28 | 1〜2 名の既定(checks-only)で直接の push を許したので、統制の設定(scripts/gate・ワークフロー・ルールセット・CLAUDE.md など)を変えるコミットを直接 push すると、取り込みの前の承認(gate-g5-base)を通らない。出荷の集約の統制の設定の変更の承認の照合も **PR だけ**を数え、直接のコミットは欠落にも件数にも出ない。開示は「取り込みの前の承認の要求を通らない」までで、出荷の時点でも数えないことは書いていない。保証の開示の「統制の設定の変更の承認」の行は、直接のコミットで統制を変えても欠落の無い表示になる。さらに ADR-0296 が K-33 を軽くする代わりの担い手に挙げた指示資産の変更の承認の行(CR-106)は extended で、既定では照らさない。1〜2 名の既定では、CR-106 の行を消して直接 push する変更は、照合・取り込み前の承認・出荷の集約のどれにも掛からない | 30 §3 K-16「残す。K-03・K-33 を軽くする代わりの担い手なので外さない」、補い §2(2 を外すと K-16 の担い手が人の承認だけになる)・§3 開示。表示と実態の食い違い | 議長が裁定する。(a) 出荷の集約で、直接のコミットのうち統制の設定に触れるものを欠落か件数として出す、(b) 少なくとも保証の開示と README に「直接の push の統制の設定の変更は出荷の時点でも数えない」と出す、のどちらか。K-16 は G-5 の下限に当たるので、外したままにするなら「重」に当たるかを判断する |
| H-3 | 高 | src/content/docs/phase4-process-design/overview.md:719(IMPL-0123。check=machine) | note は「規則(規則ごとの核の文言を、同じ節の行と正規化して照合)」「omit の項目の理由と**承認者(AI の名義でない)**を check-process-rules が求める」のまま。実装は既定で floor の 94 件だけを照らし(claude-md-resident.mjs:276)、omit の approvedBy はやめた(補い §3)。本体の手引き template-repository.md:227 と impl-targets.yaml は直してある | 表示と実態の食い違い。補い §3、S-7 | note を、既定で照らす範囲(見出しと floor の規則)と omit の理由だけを求めることへ直し、`npm run impl:write` |
| H-4 | 高 | human-ai-boundary.md:1307(IMPL-0185 → CR-019)、roles-responsibilities.md:1381(IMPL-0004 → CR-053)、:1391(IMPL-0146 → CR-053)、:1407(IMPL-0229 → CR-107)、exception-escalation.md:626(IMPL-0074 の「自ら解除しない」→ CR-057) | どれも `target=claude-md-resident check=presence`(単位: 行)で、機械が行の実在を確かめると表示する。指す規則は tier が extended で、既定(floor)では核を照らさない。既定で機械が確かめるのは節の見出しだけになり、implementation-marking.md:107 の区分では manual に当たる。IMPL-0185 の note は「着手そのものは機械で確かめない」とも書く | implementation-marking.md「presence の単位」、補い §3、S-7。表示と実態の食い違い | 議長が裁定する。マークを manual へ移して確かめる者を書くか、該当の規則を floor へ戻す(M-1 と合わせて決める)。ほかの claude-md-resident の presence のマークも、指す行の tier を機械で突き合わせて洗う |
| M-1 | 中 | template/scripts/gate/claude-md-resident.mjs:48(tierOf)、template/CLAUDE.md:63(CR-019) | 階層は行に `[機械]` の印があれば extended とする。CR-019 は「`[機械]` 一部。…着手そのものは指示文」で、規則の核(受入基準を確定せずに実装を始めない。5.8.5 禁止事項1)には機械の止めが無いのに、既定で照らさない。補い §3 と ADR-0296 決定1 の前提「`[機械]` の行(ほかに機械の止めがある)」と食い違う | 補い §3「`[機械]` の印を持たない(ほかに機械の止めが無い)標準の下限の規則の核は照らす」 | 「一部」の印の行を floor に数えるか、CLAUDE.md の印を実態(一部)に合わせて外すかを議長が決める。H-4 と同じ束で |
| M-2 | 中 | template/scripts/gate/adoption-trial.mjs:1671-1701 | (1) 構成が `ruleset: null` で PR の規則が無いとき、効いている規則が 1 つでもあれば「確認済み。強制 push と削除の禁止だけ…が効いている」と出す。non_fast_forward・deletion の有無は読んでいない(以前は gate-g5 の必須チェックを求めていた)。(2) 旧い checks-only(必須チェック 2 つ・PR の規則なし)を適用したままの既存の採用者にも「直接の push を許す構成(checks-only)を置いている」と出す。実際は必須チェックが直接の push を拒む(rulesets/README.md:28 の読み)。docs/template-update.md に、この既定の変更を取り込む採用者への節が無い | 不具合 20 の趣旨(表示を実態に揃える)。IMPL-0314 の note「置いたのがどちらかを表示する」 | 置いたものの判定を、PR の規則の有無だけでなく必須チェックの有無と non_fast_forward・deletion の有無で行う。更新の手引きに旧い checks-only の扱いを 1 項目足す(足す量と同じだけ引く) |
| M-3 | 中 | src/content/docs/phase5-implementation/seeded-error-safety.md:55-59(EV-0345) | 対象の文に「必須チェックも置かない」を足しただけで、「演習用ブランチ宛の PR で必須チェックを通したコミットを、既定ブランチへ直接 push できる経路が**在りうる**」と差し替え条件(gate-g5 と gate-g5-base を通した SHA の直接の push を見る)が残る。いまの既定では、標識を含むコミットも PR を経ずに直接 push でき、経路は「在りうる」ではなく既定の挙動(読み)である。5.6.2 の「本番ブランチへの取り込みを標識を含むコミットの有無で拒否する」を、既定の構成は取り込みの時点で担わない | 表示と実態の食い違い(暫定マークの対象と差し替え条件) | EV-0345 の対象と差し替え条件を、いまの既定の挙動(直接の push で拒否の層が無い。出荷の時点の走査 IMPL-0047 だけが止める)に合わせる。規範の文は変えない |
| M-4 | 中 | template/.claude/skills/implement/SKILL.md:122、template/.claude/skills/implement/reference/commit.md:15 | 「PR を経ずにコミットする体制(**ブランチ保護を置かない** 1〜2名の構成)」と書く。いまの 1〜2 名の既定は checks-only(ブランチ保護)を置いたうえで直接の push を許す。保護を置いた採用者が、トレーラ Risk・Verification が要らないと読める | 不具合 20 の表示の揃え。補い §4.2 | 「PR を経ないで既定ブランチへ入れるとき(1〜2名の既定の checks-only など)」の形へ直す |
| L-1 | 低 | template/.github/CODEOWNERS:18・33・35・51・54、template/scripts/gate/_go-stmt-lines/main.go:3 | コメントに `ADR-NNNN`・`process-compass #N` が残る。K-60 の対象は `.github/**` を含む(担当は .yml だけを対象にした) | 補い §6、30 §3 K-60 | 同じ扱いで外す |
| L-2 | 低 | src/content/docs/community/project-management.md:145 | 「`checks-only.json` が `strict_required_status_checks_policy: false` である理由」と書く。この鍵はいまは checks-only-pr.json にだけある | 表示の一致(編集の指摘) | `checks-only-pr.json` へ直す |
| L-3 | 低 | template/scripts/gate/check-process-rules.mjs の通知(実行で確認) | 「常駐の規則が揃っています(18 節、規則 116 件。核の文言を正規化して照合。見出しと、[機械] の印の無い下限の規則を照らす)」。照らしたのは 94 件で、116 件を照合したと読める | 表示の正確さ | 照らした件数と照らさなかった件数を分けて出す |
| L-4 | 低 | template/scripts/gate/self-test-scope.mjs:121-135 | 照合に使う集合(self-test-paths.json)と判定のコードを、PR の先頭の作業ツリーから読む。同じ PR で self-test-paths.json の paths を空にすれば、その PR では自己試験が走らない。team などでは gate-g5-base の承認が掛かるが、1〜2 名の既定(checks-only)では取り込みの前に止まらない | 補い §2(統制のファイルに触れる変更で走らせる) | 集合は基底(`origin/<base>`)の版から読む。または、self-test-scope.mjs・self-test-paths.json に触れる変更を常に走らせる |
| L-5 | 低 | 量(バイト数。origin/main → main) | README.md + docs/template-update.md 196,377 → 196,943(+566)。CLAUDE.md + implement/reference/commit.md 37,108 → 38,561(+1,453。CLAUDE.md 単独は −1,476)。.github/rulesets/README.md +1,096、process-init/SKILL.md +541、process-change/kinds/settings.md +578、G-3.md +151。implement/SKILL.md −6,075、AGENTS.md −359、/graft 削除。全体では減ったが、案内のファイルの多くは増えた | d32-agent-brief「手引き・案内の文は量を増やさない。足すなら同じだけ引く」 | README の分割は移しただけなので増分の 566 を削る。commit.md へ寄せた分は CLAUDE.md の削減を超えないようにする |
| L-6 | 低 | template/templates/00-d0-governance.md:175 | 「この行の空欄と列の決まりは、scripts/gate/ の検査では確かめません。内部監査で確かめます」。check-d0 は記入の案内(notice)を出し、IMPL-0360 の note は確かめる者を「G-1 で D-0 を読む承認者」とする | 表示の一致 | 様式の文を IMPL-0360 の note(案内を出す・G-1 の承認者が確かめる)に揃える |

重大度「高」4 件、「中」4 件、「低」6 件。

## 確かめて、食い違いが無かったもの

- check-d0 の失敗の条件は、5 点(承認の記録・決定者・next_review・TBD・生成区間と版)と、節16 の安全重要度の判定の記録(check-d0.mjs:200-202)だけ。project_id・approval_scope の空は検査から外し、表1 の検証の行は notice に 1 行。止めを警告へ格下げした所は無い。旧い様式・旧い構成の注意の分岐は保たれている
- 自己試験の絞り: 各ステップの `if: steps.scope.outputs.selftest == 'true'`。出力は `selftest=true|false` の文字列で、式と一致する。判定ができないときは走らせる側に倒す。push・workflow_call(gate-g5-push からの呼び出しでは event は push)・workflow_dispatch では常に走る(判定は pull_request 以外をすべて実行に倒す)。ワークフローの `paths` は使っていない(必須チェックの待ちを残さない)。PR の基底は同じジョブで fetch している(gate-g5.yml:79-81)。self-test-paths.json は試験のソースからの洗い出しと一致している(stale でない)。本体の impl-inventory の if: の免除は、この 1 形だけに限る(test-check-impl で確認)
- ルールセットの JSON: checks-only.json(non_fast_forward・deletion)と checks-only-pr.json(pull_request の 5 つの引数は team.json と同じ鍵、required_status_checks、bypass_actors なし)は、既存の雛形と同じ形。直接の push を GitHub が拒むかは実機で未確認で、EV-0477 と README で開示されている
- 1〜2 名でも PR を必ず経ると読める文は、template・本体とも見つからなかった(process-init/SKILL.md:210・227、G-3.md:34、rulesets/README.md:24-28、README.md:104-113)
- graft: template に `graft` の語は残っていない。本体は IMPL-0403 の note だけで、同梱から外した旨に直してある
- 新しい義務・欄・問い: 初期化に問いは足していない。構成の鍵 `claudeMd.residentCheck`・`selfTest.run` は settings の種別で選ぶ選択で、既定へ戻す変更は緩める向きの差分に出る。承認者の氏名の欄は足していない(omit の approvedBy は外した)。template の出力・様式・試験の名に ADR・Issue 番号を足した所は無い
- EARS: spec-write と様式 01 で必須でなくなり、検査(spec-lint)に EARS を求める処理は無い
- ADR-0084 への注記はステータスの節だけで、index.md の運用ルール4・5 に沿う

## コメントの番号を外した差分(K-60)の機械の確かめ

3 つのコミット(f00a9d0・f80edf9・a0c6a51。.mjs 139・.yml 12 の 151 ファイル)を、前(323b37a)と後で比べた。.mjs は @babel/parser でトークンに分け、コメントを除いた列を比べた。.yml はコメントの行と行末のコメントを除いて比べた。**コメント以外の差は 0 件**。文字列(検査の出力)と IMPL 番号は変わっていない。外した後のコメントに、括弧だけが残るなどの壊れは見当たらなかった(空のコメント行が数か所残るだけ)。

## 流した試験(関係するものだけ)

| 試験 | 結果 |
| --- | --- |
| template test-d0-approval | 15 通過 0 失敗 |
| template test-claude-md-resident | すべて通過 |
| template test-push-trigger | 33/33 |
| template test-env-check(WSL、node 22) | 72 件が期待と一致 |
| template test-material-attribution | 62 件が期待と一致 |
| template test-customer-voice | 10 件が期待と一致 |
| template test-init-g5 | 214 件が期待と一致 |
| template check-process-rules・verify-gate-contract(未設定の状態) | 通知のみ。失敗なし |
| self-test-scope の decide(手で場面を与えた) | 製品だけ(src/・specs/F-001・package.json)は省略、.github/rulesets・context/decisions・self-test-paths.json は実行、push・merge_group は実行 |
| 本体 npm run lint:refs | 18 件通過 |
| 本体 scripts/test-check-impl.mjs | 59 件合格 |
| 本体 npm run lint:impl | 終了コード 0 |

## 議長へ回す点

- H-1 は補い §4.2 自体の前提の誤りである。補いを直してから表示を揃える
- H-2 は所有者の回答 問4 が受け入れた「取り込み前の拒否を通らない」の外にある、出荷の時点でも数えないという損失である。K-16(G-5 の下限)の担い手が 1〜2 名の既定で無くなるので、「重」に上げるかを判断する
