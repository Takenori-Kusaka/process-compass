# 独立の突合 2 巡目(直しの差分だけ。2026-12-03)

- 担当: 独立の突合 2 巡目(1 巡目の直しを見ていない別の文脈)。書き換えはしていない(このファイルだけを書いた)。コミットしていない
- 対象: 本体 `git diff 2517ee40 b5eb7d20 -- src/`(台帳を除く)、template `git -C template diff 79c4853 ff1696e`。照らしたもの: `41-check-1-a.md`・`../../469-deliberation/41-check-1.md`・`42-check-1-ruling.md`・`43-fix-1.md`
- 流した検査(すべて通過): `npm run lint:refs`(18 件)、`npm run lint:impl`(降りていない IMPL-1111・1112・1113 を表示)、`npm run impl:issues`(issue= 14 件・番号 4 件、すべて open)。template(Windows の node): test-aggregate-records 205、test-aggregate-wiring 55、test-exception-expiry 99/99、test-edition-end 105、test-roster-conditions 46、test-seeded-error-scan 59、test-record-independence 11、test-check-pr 324 場面、test-claude-md-resident 通過

## 1. 1 巡目の所見の直り方

| 所見 | 判定 | 根拠 |
| --- | --- | --- |
| A H-1 | 直った | 集約の 7.9.4 の欠落・枠の表示・項目1 の制限の行、exception-expiry の枠の関数、config の制限の入力、notice.md・SKILL.md・企画書 4 か所・README 173 行・D-0・QA 方針・gate-g5.yml を外した。外した記号の参照は template に残っていない(grep)。承認の数え方は下の 2(b) |
| A H-2 | 直った | 値は「未測定」で始まる文字列のまま(成立条件5・継続の数えが接頭を読む。`startsWith(UNMEASURED)` を確かめた)、括弧に「この見本は欠陥注入の記録だけを読む…」を足した。項目6 の出所の行・EV-0450・ci-gates・ADR-0284 T-1 から「採用者が集約へ足す」は消えた(src に 0 件)。残りは K-7 |
| A M-1 | 直った | 3.12.8 要求事項5・3.12.9・IMPL-0718 の note・handoff.md の同じ文の中に「(セキュリティ上の重大な事象への対応を除く)」 |
| A M-2 | 直った | 「この例は…」へ。1.10.2 の文と「要件6の再掲」を削除。:63 は見本の挙動として書いた |
| A M-3 | 直った | 未記入でも run を止めず「(未記入)」と出す。様式・スキルの文と T-7 の試験も合う |
| A M-4 | 直った | 節 17・22 に外した旨 |
| A L-1・L-2・L-5 | 直った | 規則データと複製、1.4 の語の表、5.6.2 箇条2 |
| A L-3 | 一部 | incident-drill・gate-criteria の EV・adoption-trial.mjs は直った。同じ「第5章 5.6.2 第2層」が check-pr.mjs と seeded-error-scan.mjs の出力に残る(K-4) |
| A L-4 | 直った | 12 本の注記に置き換えられる決定の番号。文の乱れが 2 本(K-8) |
| A L-6 | 一部 | IMPL-1113 は adopter へ。IMPL-1112 は scheduled のまま(下の 3)。IMPL-1113 の決定の記録が ADR-0285 と食い違う(K-3) |
| B F1・F3・F5・F6・F8〜F15 | 直った | 文言を照らした。F12 の IMPL-0303 は check=manual、note に決定可能な部分を限った |
| B F2 | 直った | 不変条件2 の行と EV-0452。ADR-0285 の決定2 は追っていない(K-5) |
| B F4 | 直った | 1.4 の出荷の範囲と H.11 (7)。見本の範囲の判定の限界の一覧は追っていない(K-10) |
| B F7 | 一部 | 本文は直った。delivered の IMPL-0047 の note が新しい時点(本番の環境へ入れる前)を覆わない(K-2) |

## 2. 直しが入れた誤り

### (b) 外した試験の場面

| ファイル | 外した場面 | 判定 |
| --- | --- | --- |
| test-aggregate-records(6 件) | 7.9.4 の行の B-2 の決定者・回収責任者の欠落(ng・ok)、決定者を確認できない、7.9.5 の枠の超過、集約と check-pr の行使の共有、枠・累計を読めない | 引いた定めだけ |
| test-aggregate-wiring(6 件外し 2 件足し) | 決定者でない承認の欠落、事業決裁者の承認、B-2 の欄の氏名(2 件)、枠と行使の表示、ステージの累計の区切り | 引いた定めだけ。回収完了率(IMPL-0612)の場面は残る |
| test-exception-expiry(14 件) | 枠の拒否・通過・範囲外・2 名承認・この PR が当たらない・ステージの区切り・読めない場合 3 種・対象の行なし・補充 3 件・quotaOfBrief・latestStageGatePass | 引いた定めだけ |
| test-roster-conditions(30 件外し 1 件足し) | 制限の入力の検査(paths・AI の名義・解除・cause と person の整合)、restrictionState・restrictionHit、入口の発動・解除の記録、集約の制限の行・件数・対象の人を出さない、G-6 を適用しない体制の表示、「範囲の外の変更は 1 名で数える」 | 引いた定めだけ。最後の場面は行に「一時制限」が無いことだけを見ており、計数そのものは見ていなかった |
| test-check-pr(0 場面) | 枠の検査の前置き(制限・枠・ステージ移行ゲートの基底)だけ | 場面は外していない(324 のまま) |
| test-seeded-error-scan(1 件反転) | T-7 未記入で止める → 止めない | 引いた定め(周知)だけ |
| **test-edition-end(1 件)** | **「終了の後も、種別 notice は受け付ける」** | **残る定めも試していた**(K-1) |

承認の数え方: `required` は直す前も `restricted.hit` が常に偽で、`core?.hit ? coreReviewersRequired : reviewersRequired` と同じ値になる。不足の文も同じ枝(`insufficientText`)。`restrictedBy` を読む箇所は残っていない。2 名の計数の試験(test-check-pr 1294〜1302 行、test-control-approval、test-roster-rules)は差分の外で残る。test-record-independence の「制限の記録があっても数え方を上げない」も残る。意味の変化は見つからない。

### 所見

#### K-1 高 — 適用の終了の後に種別 notice を受け付ける側の試験を外した

- 所在: `template/scripts/gate/test-edition-end.mjs`(旧 187〜198 行を削除)。本体 `overview.md` の IMPL-0307(state=delivered check=machine test=template/scripts/gate/test-edition-end.mjs、note「終了の後の構成の変更は notice だけを受け付ける」)
- 事実: 外した場面は、終了の後に event: restriction の notice を通して「notice は受け付ける」を確かめていた。restriction を拒むようにしたので、場面ごと消した。いま test-edition-end は「ほかの種別を拒む」側だけを確かめ、受け付ける側を確かめる試験は template のどこにも無い(`noticeFor` を使う受け付けの場面は 0 件。test-roster-conditions の 1 件は拒否の側)。コード(`generate-profile.mjs` 5332 行の `ended && change.kind !== 'notice'`)は受け付ける形のまま。読んだだけで、実行では確かめていない
- なぜ問題か: 1.10.4 の節に付く delivered・machine のマークが、受け付ける側を試験で確かめていると表示する。終了の前の変化点の通知を終了の後に埋められないと、3.13.6 の通知の欠落が消えなくなる。外した理由は 7.9 だが、同じ場面が残る規定も確かめていた
- 直しの案: test-edition-end の同じ位置に、終了の前の通知の対象の変化点を `noticeFor` で埋める notice を、終了の後に受け付ける場面を戻す(新しい検査ではなく、外した場面の入力を差し替えるだけ)

#### K-2 中 — 5.6.2 の欠陥を混ぜる箇条の新しい時点を、delivered のマークの note が覆わない

- 所在: `human-ai-boundary.md` 5.6.2 の 4 つ目の箇条(F7 の直し)、IMPL-0047(964 行。delivered・machine)
- 事実: 箇条は「本番の環境へ入れる前と出荷の前に…強制層により確かめる。確かめていない配備と出荷、残っている配備と出荷は止める」になった。IMPL-0047 の note は ship-evidence のタグの実行と verify ジョブの走査だけを書く。見本の取り込み前の拒否(check-pr の `Seeded-Error:` の検査。PR の経路だけで、直接の push は env-check が開示)は、どのマークの note にも出ない。配備の機構は見本に無い(ADR-0090 決定6)。この箇条で配備の側を表示する undelivered・adopter のマークも無い
- なぜ問題か: 台帳ではこの箇条が delivered に見え、配備の前の止めが誰の実装かが読めない。note の書いた事実に誤りは無いので「高」にはしない
- 直しの案: IMPL-0047 の note に「本番の環境へ入れる前の確かめは、見本では既定ブランチへの取り込み前の拒否(PR の経路だけ)。配備の経路での止めは採用者の配備の機構による」の 1 文を足す。新しいマークは足さない

#### K-3 中 — IMPL-1113 を採用者の実装にした決定の記録が、ADR-0285 と食い違う

- 所在: `roles-responsibilities.md` IMPL-1113(`plan=adopter decision=ADR-0285`)、ADR-0285 の影響「次の束へ渡すもの: …IMPL-1112・IMPL-1113 の常駐の行をテンプレートへ降ろすこと」
- 事実: マークは「準拠テンプレートは実装しない。常駐の行は採用者が置く」。decision が指す ADR-0285 は、見本へ降ろすと書き、採用者に委ねる理由を書いていない。書式(`implementation-marking.md` 143 行)は、ADR-0084 の後に adopter とした規定の理由を decision の ADR の決定に書くとする
- 直しの案: ADR-0285 の影響の「次の束へ渡すもの」を IMPL-1112 だけにし、IMPL-1113 を採用者に委ねる理由(区分の草案の常駐の行は見本の CLAUDE.md の書き方に依らず置ける、など議長の裁定 L-6 の理由)を 1 文足す。ADR-0285 はこの束の ADR なので本文を直せる

#### K-4 低 — 「第5章 5.6.2 第2層」の残り(L-3 の残り)

- 所在: `template/scripts/gate/check-pr.mjs:1918・1921`(採用者に見える注意・失敗の文)、`seeded-error-scan.mjs:35`(PR_MARKER_HINT)、`check-pr.mjs:1914`(コメント)
- 直しの案: 「第5章 5.6.2」だけにする(adoption-trial.mjs と同じ直し)

#### K-5 低 — ADR-0285 の決定の文が、1 巡目の直しを追っていない

- 所在: ADR-0285 決定1(出荷の範囲に F4 の文が無い。末尾の F1 の文も無い)、決定2(F2「AI の担い手に判断させない」が無い)、決定6(F3・F14 の 2 文が無い)
- なぜ問題か: 決定の記録が本文より狭い。採用チームは ADR を辿らないので影響は小さい
- 直しの案: 影響の節に「独立の突合 1 巡目で、決定1・2・6 の本文へ F1〜F4・F14 の文を足した」と 1 行足す

#### K-6 低 — マークの note が直した文を写さない

- IMPL-0593(85 行): 不変条件2 の要約に「承認は出荷の前」「配備が出荷に当たるかを AI に判断させない」が無い(常駐の行と claude-md-resident.json は両方を持つ)
- IMPL-1112(585 行): F3(操作ごとの区分の確定の記名と判定記録を求めない)・F14(委任の変更の確認の経路)が無い
- 直しの案: 各 1 句を足す

#### K-7 低 — EV-0450 が、目隠しの無い欠陥注入も見本では未測定になることを書かない

- 所在: `human-ai-boundary.md` EV-0450
- 事実: 同じ段落が「作り手が自分で混ぜて自分で見つける方法でも、条件を満たせます」と書く。その方法を欠陥注入の記録で残すと `blind: false` になり、見本は未測定と出す。EV-0450 は「ほかの方法で確かめた層」だけを挙げる(ci-gates・seeded-error-safety・ADR-0284 T-1・集約の出力は書いている)
- 直しの案: EV-0450 に「目隠しを確かめられない欠陥注入の記録も、見本は数えない」の 1 句

#### K-8 低 — ADR の注記の文の乱れ

- ADR-0283: 「置き換えられるのは、ADR-0283 の決定6 の末尾と決定5 の、『変更の大きさ・範囲と進捗には指針の領域を足していない』です」。決定6 の末尾の中身(「確約範囲」の語を分けなかったこと)が抜け、引用が両方に掛かって読める
- ADR-0175: 「ADR-0175 のIMPL-0665 の行」
- 直しの案: ADR-0283 は ADR-0284 の表の語(決定6 の末尾の「確約範囲」の語を分けなかったこと、と決定5 の…)を写す

#### K-9 低 — 試験の説明の残り

- `test-record-independence.mjs:9` のコメントが「記録を足した時点で範囲に触れていれば2名を要する」のまま(同じファイルの 146 行の試験は「上げない」を確かめる)。`test-roster-conditions.mjs:1` の題と最後の出力「外部の確認者と制限と段の反証の試験」に「制限」が残る
- 直しの案: コメントと題を直す

#### K-10 低 — 見本の出荷の範囲の判定の限界に、F4 の文との差が無い

- 所在: `template-repository.md` の「出荷の範囲の判定」(next.mjs は最後のタグで範囲を取る)
- 事実: 1.4 は「承認が前提にした届く先を超えて届く変更は、先の範囲に入っていても含める」になった。next.mjs は前のタグの範囲に入った変更を新しい範囲に含めない。H.11 (7) は前提が記録されないことを開示するが、見本の限界の一覧には無い
- 直しの案: 限界の箇条に 1 句(「承認の前提を超えた変更を、新しい範囲へ自動では含めない」)

### (a)(c)(d) で所見の無い観点

- 写し先: template/CLAUDE.md の不変条件2 の行と claude-md-resident.json の CR-109 は同じ文で、本文の行と意味が合う(test-claude-md-resident 通過)。G-8.md・boundaries.md・handoff.md・next.mjs の語は本文に合う
- H-2 の表示と開示: 集約の 3 つの表示(記録なし・目隠しなし・出所の行)、ci-gates の箇条、EV-0450、ADR-0284 T-1、seeded-error-safety :63 は、「見本が読めない・数えない。確かめていないという意味ではない」で揃う(K-7 を除く)
- 根拠水準マーク: EV-0205・EV-0450・EV-0452 の直しはマークの対象・差し替え条件と合う
- 新しい必須の様式・記録・検査・マークの種類: 無い。notice の入力の検査は、7.9 の受け付けを外して残りの枝(noticeFor)に寄せただけ。採用チーム向けの文(phase4〜6 の本文・template の文)に新しい ADR 番号・Issue 番号: 無い(template の README の注記・notice.md・様式にも無い)
- 1.4 の語の表の「保護するパス」は 5.5.4 の定義(`delegation.protectedPaths`、G-6・軸C のコア機能の判定にも使う)と合う
- H.11 の (3)(7) の扱いは、ADR-0285 の影響の文と合う

## 3. IMPL-1112 の扱い

- 書式に沿う。5.5.1 は `impl-no-adopter.yaml` に登録され、`implementation-marking.md` 142 行により adopter にできない。undelivered には plan が必須で、残る選択肢は scheduled だけ。scheduled の必須の属性(issue・review)を持ち、#474 は open(`impl:issues` 通過)
- 帰結: #474 は IMPL-1112 が降りるか付け替えるまで閉じられない(閉じると `impl:issues` が落ちる)。ADR-0285 の影響は IMPL-1112 の常駐の行を次の束へ渡すとしているので、(b) 次の束の open の Issue へ付け替えるのが記録と合う。(a) 登録簿から 5.5.1 を外すことは、ADR-0084 決定4 の原則を変えるので重の審議に当たり、この束では採らない方がよい。ADR-0278 の本文に残る `issue=474` の文は、マークでないので `impl:issues` に数えられない(確かめた)

## 4. 残す所見の分け方

- **直すべき(高)**: K-1
- **開示して閉じてよい(中・低)**: K-2・K-3(中。どちらも 1 文で直せる)、K-4〜K-10(低)

## 見ていない範囲

- 全量の回帰と `npm run check`(Linux の写しで別に流す)。test-g5-aggregate.mjs・test-deferred-review.mjs・test-next-records.mjs は流していない
- 見本の出力の実機での確認(集約を実際の記録で走らせ、項目6 の表示を目で見ていない)。K-1 の受け付ける側の挙動はコードを読んだだけ
- 差分の外の文(seeded-error-safety の「実施の告知だけでは不十分です」など、1 巡目に挙がらず今回も変わっていない文)
- 台帳 3 本の中身と impl-inventory の行ごとの突合、pit-crew、サイトの描画
