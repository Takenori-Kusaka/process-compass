# 行ごとの閉じ方: 対応表 C・D(#489)

- 対象は `map-c.md`・`map-d.md` のうち、区分が「DS-930 が強い」「本標準に無い」「範囲の外」「課さないと決めた」の 117 行(C が 56、D が 61)。「無い」のまま残した行は無い
- `phase4`〜`phase6` で始まる所在は `src/content/docs/` の下。行番号は 2026-12-19 の作業ツリーのもの
- 「手引き」「見本」で閉じた行は、2 節の文を実際に入れて初めて閉じる。入れるまでは、公開する対応表に「対応する」と書かない
- 2 節の推奨の多くは、DS-930 と実務の向きが同じだというだけで、効き目の実証が無い。入れるときに根拠水準マークの要否を決める

## 1. 表

| 番号 | 閉じ方 | 置き場 / 根拠 | 入れる文の番号、または理由 |
| --- | --- | --- | --- |
| C-04 | 取り込む(手引き) | phase6-operation/incident-response.md「AI と人の分担」の表 | TC-39 |
| C-05 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | TC-21 |
| C-07 | 対象の外 | DS-930 1.7.1(印字 41 頁) | 政府の標準ガイドライン(DS-100)の成果物と工程レビューを別に行う、という役所の手続。会社の既存の規程を残して接続することは第1章 1.2 にある |
| C-10 | 取り込む(手引き) | phase5-implementation/context-base.md | TC-13 |
| C-14 | 取り込む(手引き) | phase5-implementation/git-strategy.md「マージ後の扱い」 | TC-36 |
| C-20 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-15 |
| C-21 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-14 |
| C-22 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-14 |
| C-23 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-15 |
| C-24 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-15 |
| C-25 | 取り込む(手引き) | phase5-implementation/context-base.md | TC-16 |
| C-26 | 取り込む(手引き) | phase5-implementation/context-base.md | TC-16 |
| C-34 | 取り込む(本文) | phase4-process-design/roles-responsibilities.md 3.12.8(K7) | TC-42 |
| C-35 | 既にある | phase5-implementation/compute-strategy.md:49 | 消費をタスク・機能の単位で測ることは手引きが勧めている。単価の出し方と予算の組み方は組織の決まり(第7章 7.7 exception-escalation.md:475、ADR-0283:78) |
| C-36 | 課さない | ADR-0283:78、第7章 7.7(exception-escalation.md:475) | 平均に係数を掛ける式は、ばらつきと再試行の集中を表せず、係数に根拠が無い。確かでない数が予算の根拠に見えるので、見積りの式を示さない |
| C-39 | 課さない | ADR-0283:78、第7章 7.7 | 何を費用に入れるかは会社の予算の決まりが受ける。標準が一部の費目だけを挙げると、挙げていない費用が無いと読まれる |
| C-42 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | TC-21 |
| C-51 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-7 |
| C-52 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-8 |
| C-53 | 取り込む(本文) | phase4-process-design/roles-responsibilities.md 3.12.8(K7) | TC-42 |
| C-54 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-7 |
| C-55 | 取り込む(手引き) | phase5-implementation/ai-environment.md「監査ログとトレーサビリティ」の表の「エージェントの操作履歴」の行 | TC-6 |
| C-56 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-7 |
| C-57 | 既にある | phase4-process-design/roles-responsibilities.md:1440・1443、716-731 | 承認した一覧と、用意した経路だけを使うこと、操作と人の対応は本文にある。窓口・様式・日数は組織が決める(順序つきの手順を定めない。1.7.8) |
| C-60 | 取り込む(手引き) | phase5-implementation/context-base.md「リポジトリ配置」 | TC-17 |
| C-61 | 既にある | phase5-implementation/context-base.md:14・16・17・27・294 | 200 行の目安、場所ごとのルール、手順のスキルへの分離は手引きにある。上限を本文で定めない(3.11.4 要求事項1)ことは変わらない。見本の CLAUDE.md は 217 行で目安を超える |
| C-67 | 取り込む(見本) | template/adapters/・template/scripts/gate/(K5) | TC-45 |
| C-68 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-3 |
| C-69 | 取り込む(手引き) | phase5-implementation/ai-environment.md の同じ節 | TC-11 |
| C-70 | 課さない | 第1章 1.7.8(overview.md:564) | 道具のファイル名と優先の順は版で変わり、古い表を信じると、読まれていない指示を守られたものと誤る。実際に読まれるかを確かめる推奨は TC-17 |
| C-71 | 取り込む(見本) | template/CLAUDE.md(217 行。初めの「迷ったら」の節) | TC-48 |
| C-73 | 既にある | template/.claude/skills/implement/SKILL.md:36 | 見本が、テストを先に作り、実装の前に動かして落ちることを確かめさせる。機械は確かめず、本文には無い |
| C-74 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.7 の前(見本の implement の手順に 1 行) | TC-22 |
| C-75 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | TC-21 |
| C-79 | 取り込む(手引き) | phase5-implementation/context-base.md(設計標準の置き場の説明) | TC-19 |
| C-81 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.3 | TC-20 |
| C-82 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.3 | TC-20 |
| C-83 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.7 | TC-23 |
| C-84 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-1 |
| C-86 | 既にある | phase4-process-design/review-guide.md:54-55・103-104、phase4-process-design/gate-criteria.md:1400 | G-6 で人が、受入基準ごとのテストと境界値・異常を見る。R1 は人がテストの十分性を判定する(5.8.4)。委任で G-6 を事後へ移した R3 は抜き取りだけになる。S0・1〜2 名・S1 のコア機能の外は、G-6 の省略や軽減があり掛からない(2 巡目) |
| C-87 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.7 | TC-23 |
| C-89 | 取り込む(手引き) | phase5-implementation/company-rules-and-tools.md「企画」の見どころ | TC-37 |
| C-90 | 取り込む(手引き) | phase5-implementation/company-rules-and-tools.md「企画」の見どころ | TC-37 |
| C-91 | 取り込む(手引き) | phase4-process-design/ears-guide.md「書き方の手順の例」 | TC-24 |
| C-92 | 取り込む(手引き) | phase4-process-design/ears-guide.md「書き方の手順の例」 | TC-24 |
| C-95 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-25 |
| C-97 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「原則」の後 | TC-31 |
| C-98 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-15 |
| C-99 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | TC-21 |
| C-102 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.7 の前(見本の implement の手順に 1 行) | TC-22 |
| C-104 | 取り込む(手引き) | phase4-process-design/review-guide.md「AI をレビューに使う場合」 | TC-29 |
| C-105 | 取り込む(手引き) | phase4-process-design/review-guide.md「AI をレビューに使う場合」 | TC-29 |
| C-106 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-25 |
| C-107 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-26 |
| C-108 | 取り込む(手引き) | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | TC-21 |
| C-109 | 取り込む(手引き) | phase5-implementation/git-strategy.md「マージ後の扱い」 | TC-36 |
| D-02 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-1 |
| D-04 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-06 | 取り込む(本文) | phase4-process-design/human-ai-boundary.md 5.8.6(K2) | TC-43 |
| D-07 | 課さない | 所有者の決定(1〜2 名は PR を任意とする)、phase4-process-design/gate-criteria.md:1843、ADR-0297 | 3 名以上の構成は止めている。1〜2 名で AI の push だけを禁じると、大半の変更で PR が必須に戻る。取り込みの後に必ず走る G-5 と、push が配備を起こす構成への K2 で受ける。技術では宛先で拒否できるので、止めたいチームが足せることを手引きに書く。新しい決定(2 巡目で理由を改めた) |
| D-10 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-3 |
| D-11 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-2 |
| D-14 | 取り込む(本文) | phase4-process-design/human-ai-boundary.md 5.8.6(K2) | TC-43 |
| D-16 | 取り込む(手引き) | phase5-implementation/ai-environment.md「監査ログとトレーサビリティ」の表の「エージェントの操作履歴」の行 | TC-6 |
| D-17 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-5 |
| D-18 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-4 |
| D-19 | 取り込む(手引き) | phase5-implementation/ai-environment.md「監査ログとトレーサビリティ」の表の「エージェントの操作履歴」の行 | TC-6 |
| D-20 | 取り込む(手引き) | phase5-implementation/ai-environment.md の同じ節 | TC-12 |
| D-21 | 課さない | 新しい決定(近い定め: phase4-process-design/human-ai-boundary.md:1424) | 外の内容を読むたびに人へ尋ねると、確認が多くなり、読まずに押されて止める働きを失う。危険な操作は権限の側で止める(TC-4・TC-12、K2) |
| D-25 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-26 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-27 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-28 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-29 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-3 |
| D-30 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-4 |
| D-31 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-2 |
| D-33 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-3 |
| D-35 | 取り込む(手引き) | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | TC-10 |
| D-36 | 取り込む(手引き) | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | TC-10 |
| D-38 | 取り込む(手引き) | phase5-implementation/ai-environment.md「権限設計」 | TC-4 |
| D-39 | 取り込む(手引き) | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | TC-10 |
| D-40 | 取り込む(手引き) | phase5-implementation/ai-environment.md の同じ節 | TC-12 |
| D-41 | 取り込む(手引き) | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | TC-10 |
| D-42 | 取り込む(手引き) | phase5-implementation/ai-environment.md の同じ節 | TC-11 |
| D-43 | 取り込む(手引き) | phase5-implementation/ai-environment.md「監査ログとトレーサビリティ」の表の「エージェントの操作履歴」の行 | TC-6 |
| D-44 | 取り込む(手引き) | phase6-operation/operations-catalog.md 月次「アクセス・権限の確認」の行 | TC-41 |
| D-45 | 取り込む(手引き) | phase6-operation/operations-catalog.md 月次「アクセス・権限の確認」の行 | TC-41 |
| D-46 | 取り込む(手引き) | phase6-operation/operations-catalog.md 月次「アクセス・権限の確認」の行 | TC-41 |
| D-47 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「原則」の後 | TC-31 |
| D-48 | 取り込む(手引き) | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | TC-10 |
| D-49 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-28 |
| D-50 | 取り込む(手引き) | phase5-implementation/context-base.md「要件との対応」の R2 | TC-18 |
| D-51 | 課さない | phase4-process-design/gate-criteria.md:1843、ADR-0297 | 3 名以上の構成は止めている。PR を作れない構成があり、取り込みの後に必ず走る G-5 と、承認の無い変更を出荷の欠落に数えることで受ける |
| D-53 | 取り込む(見本) | template/adapters/・template/scripts/gate/(K5) | TC-45 |
| D-56 | 取り込む(手引き) | phase5-implementation/ci-gates.md | TC-35 |
| D-57 | 取り込む(見本) | template/.github/workflows/・actions/(K6) | TC-47 |
| D-58 | 取り込む(本文) | phase4-process-design/gate-criteria.md G-7 基準4(K12) | TC-44 |
| D-59 | 課さない | 新しい決定(裁定 K12) | 暗号の部品表は、作る道具が発展途上(DS-930 も同じことを書く)で、漏れのある表を「把握した」と読ませる。弱い暗号を見つける目的は TC-45 の検査で受ける。暗号の一覧を求める契約・法令があれば、それに従う |
| D-61 | 取り込む(手引き) | phase5-implementation/context-base.md(設計標準の置き場の説明) | TC-19 |
| D-62 | 既にある | phase5-implementation/nonfunctional-verify.md:34、phase4-process-design/review-guide.md:62 | 性能は設計で値を決めて測り、読めない複雑さは分割・整理を求める。1 件ごとの問い合わせの繰り返しなどの型は名指さない。保守性の合格の水準は置かない(assurance-case.md:228) |
| D-64 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「種類別の検証手段と実施手順」 | TC-32 |
| D-65 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「原則」の後 | TC-31 |
| D-66 | 取り込む(手引き) | phase4-process-design/review-guide.md パス2 | TC-30 |
| D-68 | 取り込む(本文) | phase4-process-design/roles-responsibilities.md 3.12.8(K7) | TC-42 |
| D-69 | 取り込む(見本) | template/.claude/settings.json・template/scripts/init/(K1) | TC-46 |
| D-70 | 取り込む(手引き) | phase5-implementation/company-rules-and-tools.md(委託の領域。テンプレ8 の説明からも引く) | TC-38 |
| D-74 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-28 |
| D-75 | 既にある | template/adapters/python.json:11 | 既定の `ruff check` が関数の再定義(F811)で失敗することを、ruff 0.16.10 で実行して確かめた。Node は採用者の lint の定義による(定義が無いときの表示は TC-45)。重複の比率を合否に使わない定め(5.8.5)とは別の話 |
| D-76 | 取り込む(手引き) | phase5-implementation/test-effectiveness.md | TC-27 |
| D-77 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「種類別の検証手段と実施手順」 | TC-33 |
| D-78 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「テーラリング」の PoC の行 | TC-34 |
| D-80 | 取り込む(手引き) | phase6-operation/what-to-do-when.md「機密の情報を指示に入力してしまった」の行 | TC-40 |
| D-81 | 取り込む(手引き) | phase6-operation/what-to-do-when.md「機密の情報を指示に入力してしまった」の行 | TC-40 |
| D-83 | 取り込む(手引き) | phase5-implementation/context-base.md「既存の資産からの移行」 | TC-15 |
| D-85 | 取り込む(手引き) | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | TC-9 |
| D-88 | 取り込む(手引き) | phase5-implementation/nonfunctional-verify.md「種類別の検証手段と実施手順」 | TC-33 |
| D-89 | 対象の外 | DS-930 付録A・用語集 | 政府の文書を中心とする参考文献と用語の一覧で、するしないを決める中身を持たない。本標準は自分の参照文書と用語を第1章 1.3・1.4 に持つ |

## 2. 入れる文の一覧

同じ置き場・同じ趣旨の行は 1 つの文にまとめた。本文の 3 つは裁定の束 K2・K7・K12 で、文は実装の束で確定する。見本の 4 つは作業の中身を書いた。

### 取り込む(手引き)

| 番号 | 置き場 | 文 | 受ける行 | 添えること・境目 |
| --- | --- | --- | --- | --- |
| TC-1 | phase5-implementation/ai-environment.md「権限設計」 | 調べる段階と計画を作る段階は、ファイルの変更もコマンドの実行もできない設定で動かし、実装に移るときに書き込みとコマンドを順に開くことを推奨します。どの段でも、確認をすべて省く設定は使わないことを推奨します。 | C-84・D-02 | 道具のモードの名は例として欄外に置く(1.7.8)。E1〜E3・L1〜L3 と別の軸であることを書く。操作の可否を判定の仕組みに任せるモードの可否は、DS-930 が「使わない」と「用いることも考えられる」の両方を書くので、どちらとも書かない |
| TC-2 | phase5-implementation/ai-environment.md「権限設計」 | 自社の命令を権限設定へ足すときは、取り消せない操作と外へ出る操作を拒否に、戻せるが影響の残る操作を確認に、読むだけの操作を許可に分けることを推奨します。人が見ていない自動実行では、確認に答える人がいないので、許可か拒否のどちらかに決め、実行時間と料金の上限を置くことを推奨します。 | D-11・D-31 | 確認つきは 5.8.6 の拒否に数えない(human-ai-boundary.md:1424)ことを添える |
| TC-3 | phase5-implementation/ai-environment.md「権限設計」 | 会社の端末の管理の仕組みがあるときは、確認を省く設定の禁止と認証情報の読み取りの拒否を、利用者が外せない会社の下限として配り、案件の設定はその上に足す形にすることを推奨します。会社の設定だけを有効にする形を選ぶときは、案件の側の拒否とフックが効かなくなるので、先に会社の側へ移すことを推奨します。 | C-68・D-10・D-29・D-33 | ADR-0297:44 が「手引きの推奨に留める」とした未着手の分(K21)。標準の下限にはしない。「効かなくなる」は公式文書の読み(対応表 D)で、書く前に本体で確かめる |
| TC-4 | phase5-implementation/ai-environment.md「権限設計」 | 開発とテストの環境から本番へつながる経路を残さず、AI につなぐ道具も、検証用の環境か読み取り専用に限ることを推奨します。本番の接続先を命令の文字から見つけて止めるフックは、書き方を変えれば外れるので、補助として使うことを推奨します。 | D-18・D-30・D-38 | K3。見本に本番の語の一覧を置かない裁定は変えない |
| TC-5 | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | AI の担い手に渡す認証情報は、人のものと分け、作業環境ごとに見分けられる、必要な範囲だけの権限のものにすることを推奨します。 | D-17 | 専用の名義を課さない定め(roles-responsibilities.md:729)は変えない。K18 |
| TC-6 | phase5-implementation/ai-environment.md「監査ログとトレーサビリティ」の表の「エージェントの操作履歴」の行 | 端末と提供者の側に、操作・指示・応答・道具の呼び出しの記録がどこに、いつまで残るか、だれが見られて、どう消すかを、使い始める前に確かめておくことを推奨します。 | C-55・D-16・D-19・D-43 | K18。会話の保存と実行の記録の保持は課さない(human-ai-boundary.md:587)ままにする。記録には機密も残るので、漏えいの経路になることを添える |
| TC-7 | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | AI のサービスを選ぶときは、入力が学習に使われないこと、処理と保存の場所、記録の取得、認証と権限、外部との連携、終了時のデータの持ち出しを、契約か設定で確かめることを推奨します。接続先の地域の名だけでは、学習に使われないことも、推論を処理する場所も決まりません。 | C-51・C-54・C-56 | K8。本文の TC-42 の「確かめた提供者の条件」の中身に当たる。製品・地域の名は書かない |
| TC-8 | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | 自社の端末やサーバーでモデルを動かすときは、公式の配布元から入手し、改ざんの有無、実行できるコードを含みうる形式でないこと、利用の条件を確かめてから使うことを推奨します。 | C-52 | 品質の試しは 3.12.3 が受けている |
| TC-9 | phase5-implementation/ai-environment.md「モデルアクセスの管理」 | 新しい AI の道具を早く試したいときのために、機密と本番のデータを入れず、目的・対象・終わりの日を決めた試用の枠を、AI 運用担当者が用意した経路の中に置くことを推奨します。 | D-85 | 承認した経路の外を認めない定め(roles-responsibilities.md:1443、3.12.8 要求事項1)と当たらない書き方。3.12.2 の「正規の経路が遅いと迂回される」を受ける |
| TC-10 | phase5-implementation/ai-environment.md に節「外部の道具とのつなぎ方」を置く | 外部の道具(MCP サーバー・コネクタ・プラグイン・拡張機能)と、AI を動かす自動の連携は、つなぐ前に、提供元と保守の続き具合、版、渡るデータ、権限、通信先、責任者を確かめ、版を固定して、更新のときに定義と権限の変化を見直すことを推奨します。機密を扱う連携は、公開の情報だけを扱う連携と分けることを推奨します。 | D-35・D-36・D-39・D-41・D-48 | K17。3.11.6 の本文は変えない。更新のたびの承認は求めない |
| TC-11 | phase5-implementation/ai-environment.md の同じ節 | 外から取得したリポジトリ・設定・フック・スクリプト・スキル・プロンプトは、AI に読ませる前と動かす前に、人が中身を確かめるか、認証情報の無い隔離した環境で開くことを推奨します。 | C-69・D-42 | K17。悪性のスキルを「止めると主張しない」と開示した所(assurance-case.md:362)を指す |
| TC-12 | phase5-implementation/ai-environment.md の同じ節 | Web の頁・文書・Issue・道具の応答の中の文は、指示ではなくデータとして扱わせ、外の内容を読む作業には、外への送信と本番の操作ができる権限を持たせないことを推奨します。 | D-20・D-40 | K17。見本の CLAUDE.md の「指示資産と外部ツール」は道具の説明文と出力まで書いている |
| TC-13 | phase5-implementation/context-base.md | 判断記録をたどらないと今の作りが分からなくなったら、構造・API・データモデルの今の姿を恒久層に置き、それを変える変更と同じ PR で直すことを推奨します。 | C-10 | コードや定義から生成できるものは生成する(3.11.4 要求事項5 と当てないため) |
| TC-14 | phase5-implementation/context-base.md「既存の資産からの移行」 | 同じ情報の正本は1つに決め、AI に読ませる写しには元の所在と版を残し、写しを手で直さずに正本から作り直すことを推奨します。正本が変わったら、古い写しは AI の読む範囲から外すことを推奨します。 | C-21・C-22 | D-0 と構成の間の同じ定め(第6章 テンプレ0)を、採用者の資料へ広げた推奨 |
| TC-15 | phase5-implementation/context-base.md「既存の資産からの移行」 | 表計算や文書作成のソフトの資料を AI に渡すときは、使う環境で一部を原本と突き合わせ、表・図・色だけで表した意味が読めているかを確かめ、読めない所は文で補うことを推奨します。AI に資料の書き方を点検させるときは、内容の当否の判断と分けることを推奨します。 | C-20・C-23・C-24・C-98・D-83 | 媒体は定めない(1.7.8)。未確定の明記は G-2 前提条件1 が受けている |
| TC-16 | phase5-implementation/context-base.md | データ項目の意味・型・単位・識別子・コードの体系を用語集か定義に書き、定義に無い項目は AI の推測のまま確定せず、業務を知る人が意味と既存との整合を確かめることを推奨します。 | C-25・C-26 | データ形式を変える選択を人へ戻す定め(5.5.1)は変えない |
| TC-17 | phase5-implementation/context-base.md「リポジトリ配置」 | 複数の AI の道具を使うときは、指示の正本を1つのファイルに決め、ほかの道具のファイルは読み込みか参照だけにし、実際に読まれているかを道具ごとに確かめることを推奨します。 | C-60 | どのファイルを正本にするかは決めない。見本の AGENTS.md の写しと食い違いは K21 で直す |
| TC-18 | phase5-implementation/context-base.md「要件との対応」の R2 | 検索用の索引(RAG)を置くときは、元の資料の閲覧の権限・機密の区分・保存の期限を索引にも引き継ぎ、元が変わるか消えたら索引も直し、答えの元になった資料と版をたどれるようにすることを推奨します。 | D-50 | 外から取り込んだ文書は TC-12 と同じに扱う |
| TC-19 | phase5-implementation/context-base.md(設計標準の置き場の説明) | 設計標準には、使う言語と枠組みに合わせて、入力の検証、認証と認可、出力のエスケープ、暗号と乱数、機密を出さないログの書き方を置き、実装する AI とレビューの両方に使うことを推奨します。機械で見つけられるものは、脆弱性の型を見る検査へ回すことを推奨します。 | C-79・D-61 | 第5章 5.5.1(human-ai-boundary.md:529)の「削ってはならない」を具体にする。検査の側は TC-45 |
| TC-20 | phase4-process-design/developer-guide.md E.3 | 仕様を介さない依頼(調査・不具合・レビューなど)でも、目的、対象、変えてはならないもの、完了の条件、確かめ方、分からないときの扱いを書くことを推奨します。守らせたいことは、強調の語を重ねるのでなく、完了の条件と確かめ方で具体に書くことを推奨します。 | C-81・C-82 | 附属書E は参考。DS-930 の「確認は完成した段階でまとめて行わせる」は入れない(保存時とプッシュ前の検査を手前に置く compute-strategy.md:21-22 と向きが違う) |
| TC-21 | phase4-process-design/developer-guide.md E.4(見本の implement の手順に 1 行) | 既にあるコードを直す前に、呼び出し元・データ・連携先・テストで確かめられる範囲を調べて、確かめたことと推測を分けて示し、テストの無い所には、今の動きを固定するテストを先に足すことを推奨します。 | C-05・C-42・C-75・C-99・C-108 | K13。固定した動きが正しいことは示さない、と添える(受入基準から作るテストと混ぜない) |
| TC-22 | phase4-process-design/developer-guide.md E.7 の前(見本の implement の手順に 1 行) | 不具合を直すときは、事実と推測を分け、不具合を再現して失敗するテストを先に書き、原因を確かめてから直し、同じ原因がほかの所に無いかを調べることを推奨します。 | C-74・C-102 | 出荷後の Sev1・Sev2 の記録は第4章 G-5「是正の起動」が受けている |
| TC-23 | phase4-process-design/developer-guide.md E.7 | 停止の後に再開するときと、途中の作業を別の会話へ渡すときは、同じ会話に指示を重ねず、分かったこと、試して駄目だった方法、決めた理由、残る問いをまとめて、新しい会話で始めることを推奨します。 | C-83・C-87 | 止める条件と、人が再開を決めることは 3.12.10 のまま。まとめは受入基準の代わりにしない |
| TC-24 | phase4-process-design/ears-guide.md「書き方の手順の例」 | 受入基準を起案させる前に、AI に数問ずつ質問させ、対象外、例外の場面、性能などの条件、支援技術を使う人を含むさまざまな利用者の場面を聞き出させることを推奨します。 | C-91・C-92 | AI が利用者を模した答えを観測に数えない定め(第6章 テンプレ0)を並べて指す |
| TC-25 | phase5-implementation/test-effectiveness.md | テストを生成させるときは、受入基準と一緒に、境界値、異常、権限、外部の失敗、同時の実行、悪意のある入力の観点を渡すことを推奨します。期待する結果を受入基準から決められないものは、AI に決めさせず、人に確かめることを推奨します。 | C-95・C-106 | 渡すのは観点だけで、実装は渡さない(5.8.4)。全件の期待値の確定を人に求めない理由は、確認が形だけになるため |
| TC-26 | phase5-implementation/test-effectiveness.md | 外部とのつなぎ目をモックだけで確かめた変更では、実物とつないだ確かめが別にあるかをレビューで見て、無ければ確かめていないことを残すことを推奨します。 | C-107 | 層の名と割合は定めない(1.7.8)。残す所は、既にある検証の記録(G-6 基準6) |
| TC-27 | phase5-implementation/test-effectiveness.md | 公表された値や既存の帳票のように外に正解がある計算・集計は、テストが通ったことに加えて、その正解と突き合わせることを推奨します。 | D-76 | 仕様の読み違いが受入基準とテストの両方に入ると、テストでは見つからないため |
| TC-28 | phase5-implementation/test-effectiveness.md | テストと検証には、ダミーか合成のデータを使い、本番の個人情報と機密を写さないことを推奨します。ある目的で受け取ったデータを、別の案件や別の送り先へ回さないことを推奨します。 | D-49・D-74 | K3。TC-27 の突き合わせに実データが要るときは、組織の規程に従い、AI に渡してよいかは TC-42 の決めによる |
| TC-29 | phase4-process-design/review-guide.md「AI をレビューに使う場合」 | AI のレビューには、見る観点(正しさ、脆弱性、テスト、性能、アクセシビリティ、権利)を渡し、仕様と違う動きをする入力や条件を、作った側と別の会話で、根拠つきで挙げさせることを推奨します。 | C-104・C-105 | 見本の .github/ai-review/instructions.md は観点が空で「採用者が書き足します」。出力は検出の層で、承認に数えない。印を付けるだけの一覧にはしない(K19) |
| TC-30 | phase4-process-design/review-guide.md パス2 | 失敗を黙って捨てていないか、ログと通知から障害の原因を追えるかを、レビューで見ることを推奨します。製品が AI を呼ぶときは、推論の利用量と費用の見張りと上限も見ることを推奨します。 | D-66 | 引き継ぎ文書の監視項目(G-7 基準4)は文書の側だけを見ている |
| TC-31 | phase5-implementation/nonfunctional-verify.md「原則」の後 | 認証、個人のデータ、外部への公開に触れる設計と、製品が AI を呼ぶか AI の道具を提供する設計では、守るもの、攻撃の入り口、対策、残るリスクを、設計の判断(G-3)の前に挙げることを推奨します。AI の出力を確かめずに次の処理へ渡す所と、AI に与えすぎた権限も、攻撃の入り口として見ることを推奨します。 | C-97・D-47・D-65 | K15。攻撃者を起点にする脅威を拾わないと開示した所(assurance-case.md:342)を指す。範囲の外なのは機械学習の振る舞いの保証(1.9)で、組み込む側の作りは別だと書く |
| TC-32 | phase5-implementation/nonfunctional-verify.md「種類別の検証手段と実施手順」 | データの移行や変換では、前後の件数、識別子の重なり、欠け、参照のつながりを比べ、本番の前に通しの練習と切り戻しを試すことを推奨します。 | D-64 | K13 の移行の確かめ。だれが決めるか(R1・判断記録)は本文が受けている |
| TC-33 | phase5-implementation/nonfunctional-verify.md「種類別の検証手段と実施手順」 | アクセシビリティと、人の属性による偏りや差別的な表示は、利用者・契約・法令から要る水準を決めて受入基準に書き、機械の検査と人の操作で確かめることを推奨します。差別的または不適切な内容を含む変更は取り込まず、同じことが起きないよう受入基準か検査へ戻すことを推奨します。 | D-77・D-88 | K16。risk-catalog.md:187 の空の引き先がここで埋まる。使いやすさを判定基準にしない定め(gate-criteria.md:559、ADR-0051)は変えない |
| TC-34 | phase5-implementation/nonfunctional-verify.md「テーラリング」の PoC の行 | 試作でも、社外から届く所へ置く前に、認証があること、利用者や会社ごとのデータが混ざらないこと、意図しない公開の経路が無いことを確かめることを推奨します。 | D-78 | S0 で統合検証を省いた案件に残る穴を指す |
| TC-35 | phase5-implementation/ci-gates.md | CI では、外部の部品を書き換えられない指定(コミットの識別子)で固定し、ジョブごとに要る権限と秘密情報だけを渡し、外から来た変更の実行に秘密情報を渡さないことを推奨します。CI の権限・実行機・記録の残し方は、定期に見直すことを推奨します。 | D-56 | K6。手引きの例にあるタグの指定(ci-gates 11 か所、context-base 1、review-package 2、test-effectiveness 3)も同じ束で直す |
| TC-36 | phase5-implementation/git-strategy.md「マージ後の扱い」 | 出荷ごとに、利用者と運用者へ、変わった点、設定やデータの移行の要否、切り戻しの可否を伝える文を作り、変更の履歴から判断できない点は人に確かめることを推奨します。 | C-14・C-109 | 様式は足さない。AI に下書きさせてよい |
| TC-37 | phase5-implementation/company-rules-and-tools.md「企画」の見どころ | 企画のために AI に事例を調べさせたときは、出典の所在を添えさせ、決める前に人が出典を開いて確かめることを推奨します。着手を決める資料には、作らない案や既製品を使う案と比べた利点と弱点を並べることを推奨します。 | C-89・C-90 | 出所の区分(第6章 テンプレ0)は受けている。足りないのは、実在しない事例を決める前に落とすこと |
| TC-38 | phase5-implementation/company-rules-and-tools.md(委託の領域。テンプレ8 の説明からも引く) | 開発を委託するときは、再委託先の AI の利用、終了時の認証情報の失効とサービスに残る情報の削除、指示や設定の引き渡しを、契約の前に決めておくことを推奨します。 | D-70 | K9。調達仕様書・庁の利用手続・発注者環境の提供の部分は対象の外(3 節) |
| TC-39 | phase6-operation/incident-response.md「AI と人の分担」の表 | 障害の知らせや問い合わせの答えの下書き、傾向の整理は AI に任せ、事実を確かめることと、外へ伝えることを決めるのは人が行うことを推奨します。 | C-04 | — |
| TC-40 | phase6-operation/what-to-do-when.md「機密の情報を指示に入力してしまった」の行 | 入力してしまったときは、会話を消さずに使うのを止め、いつ・どの道具に・何を入れたかを伝え、再開は情報セキュリティの担当に確かめてからにすることを推奨します。個人の情報が含まれるときは、法令の報告と本人への通知に期限がありうるので、すぐに担当へ渡すことを推奨します。 | D-80・D-81 | K11。影響を確かめる手順は課さない(5.8.6)まま。障害の手引き(見本の artifacts/incident.md)からも引く。期限の日数は書かない |
| TC-41 | phase6-operation/operations-catalog.md 月次「アクセス・権限の確認」の行 | この作業で、外部の連携・トークン・拡張機能の要否と、開発の道具の脆弱性も見て、使わなくなったものは、連携の解除・権限の削除・トークンの失効まで終えることを推奨します。 | D-44・D-45・D-46 | K10・K17。既にある行(権限設定・シークレットの棚卸し)へ足す。作業の行は増やさない。承認していない道具が端末で動いていないかもここで見る |

### 取り込む(本文)

| 番号 | 置き場 | 文 | 受ける行 | 添えること・境目 |
| --- | --- | --- | --- | --- |
| TC-42 | phase4-process-design/roles-responsibilities.md 3.12.8(K7) | K7 の 1 項(裁定の案のとおり。道具ごとに、入力してよい情報を、使い始める前に決める。決めていない情報は入力しない。外へ送らない環境で動かす道具も「道具ごと」に含む) | C-34・C-53・D-68 | 所有者の回答で可(問3)。学習に使われないことは「確かめた提供者の条件」として根拠になる。文は推奨でなく本文の形で、実装の束で確定する |
| TC-43 | phase4-process-design/human-ai-boundary.md 5.8.6(K2) | K2 の 1 項(裁定の案のとおり。取り消せない操作は、指示だけに頼らず、認証情報を与えないか、人の操作の後にだけ効く構成で止める。止めていない操作は挙げて開示する) | D-06・D-14 | 所有者の回答で可(問2)。見本で確かめるまで公開しない(ADR-0278・ADR-0291)。D-14 のうち権限の変更は 3.5.3 要求事項4 と 5.8.6 要求事項6、外への送信は 5.8.6 要求事項1 が既に受ける |
| TC-44 | phase4-process-design/gate-criteria.md G-7 基準4(K12) | K12 の 1 項目(裁定の案のとおり。出荷の後に公表された脆弱性を、だれが・何をきっかけに確かめるかを引き継ぎに加える) | D-58 | 所有者の回答で可(問4)。部品の一覧(SBOM)を新しい記録として求めない。運用作業カタログの作業は K12 の手引きの側 |

### 取り込む(見本)

| 番号 | 置き場 | 文 | 受ける行 | 添えること・境目 |
| --- | --- | --- | --- | --- |
| TC-45 | template/adapters/・template/scripts/gate/(K5) | 静的解析の段と別に、脆弱性の型を見る検査の段を置き、空のときと lint の定義が無いときは「未実施」と出す。弱い暗号の検出もこの段で受ける | C-67・D-53 | 本文は第4章 G-5 の例を補うだけ(裁定 K5) |
| TC-46 | template/.claude/settings.json・template/scripts/init/(K1) | 確認を省くモードを禁じ、ホームの認証情報の読み取りを拒否し、PowerShell にも同じ拒否とフックを掛け、隔離が使えるチームでは隔離なしで起動させず、使えない端末ではセッションの始まりに「隔離は効いていない」と出す | D-04・D-25・D-26・D-27・D-28・D-69 | 裁定 K1。始める前の確かめ方は agent-trace-control.md:64-75 に既にある。DS-930 の設定例を丸ごと写さない。道具が起動する処理へ認証情報を引き継がない設定は、DS-930 の中で扱いが割れている(対応表 D-69)ので写さない |
| TC-47 | template/.github/workflows/・actions/(K6) | 外部の部品をコミットの識別子で固定する。更新の提案は既にある月次の仕組みで受ける | D-57 | 裁定 K6 |
| TC-48 | template/CLAUDE.md(217 行。初めの「迷ったら」の節) | AI に入れてよい情報の決めの所在を 1 行で指し、そこに無い情報は読まず、外へ送らないと書く。製品の目的は企画書の所在を指すだけにする | C-71 | K7 の本文を見本へ降ろす 1 行。欄は足さない |

## 3. 要判断と対象の外

### 要判断

0 件。ただし、次の 2 つは閉じたうえで、議長か所有者の確認が要る。

| 行 | 何の話か | 確かめること |
| --- | --- | --- |
| D-77・D-88 | 障害のある人も使えること(アクセシビリティ)と、差別的な内容・偏りの扱い | ここでは手引きの推奨で閉じた。裁定 K16 は「課さないと明記する」ことも案に含み、所有者に問うとしたが、送った 4 つの問いに入っていない。手引きの推奨だけにするか、課さないことも範囲の節に書くかが残る |
| D-07・D-51 | 1〜2 名のチームで、AI が変更を本線へ直接入れてよいか | DS-930 は AI に直接入れさせない。本標準は 1〜2 名で認める。裁定(K2・見本に入れないもの)に沿って「課さない」で閉じたが、人の操作と分けて AI の操作だけを論じた決定はこれまで無い。対応表では考え方の違う所として見える |

### 対象の外

行の全体を外としたのは 2 件。

| 行 | 何の話か |
| --- | --- |
| C-07 | 役所のシステム開発の手続(DS-100)が求める書類と工程の確認を、別に行うこと |
| D-89 | 政府の文書を中心とする参考文献の一覧と、用語の説明。何かをせよという中身が無い |

行の中の一部だけを外とし、一般の会社にも当たる中身は別に閉じたもの。

| 行 | 外とした部分 | 会社にも当たる部分の閉じ方 |
| --- | --- | --- |
| D-68 | 機密性 1〜3 という役所の格付けの名 | 入れてよい情報を先に決める(TC-42) |
| D-70 | 調達仕様書、庁の利用手続の承認、発注者の環境の提供、職員による受託者への説明 | 再委託先の AI、終了時の片付け、引き渡し(TC-38) |
| D-80・D-81 | 役所の AI の統括責任者(CAIO)への報告 | 会話の保全、使うのを止める、法令の報告の担当へ渡す(TC-40) |

## 4. 件数(機械で数えた)

| 閉じ方 | C | D | 計 |
| --- | --- | --- | --- |
| 既にある | 5 | 2 | 7 |
| 取り込む(本文) | 2 | 4 | 6 |
| 取り込む(手引き) | 43 | 42 | 85 |
| 取り込む(見本) | 2 | 8 | 10 |
| 課さない | 3 | 4 | 7 |
| 対象の外 | 1 | 1 | 2 |
| 要判断 | 0 | 0 | 0 |
| 計 | 56 | 61 | 117 |

入れる文は 48(取り込む(手引き) 41、取り込む(本文) 3、取り込む(見本) 4)。行の過不足と重なりは、表を作るスクリプトで突き合わせ、0 件だった。

## 2 巡目の突合の後

D-69 は、入れる文が一部しか受けていないので、公開の表では「一部対応する」とする(B-51 も同じ)。
