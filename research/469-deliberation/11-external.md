# 11 外部の調査: 出荷(release)と配置(deploy)の区別

調査日 2026-12-03。担当: 外部の調査。問い: 標準が「出荷」を「利用者に届く時点」と定め、本番環境への配置(deploy)と区別してよいか。区別を誤ると何が起きるか。

## 0. 調べ方と限界

- 規格の PDF は新たに読んでいない。規格の条項番号・定義の本文は、公開の目次・要約・二次の解説で確かめたものに限る。原文の一致は未確認。
- 検索結果の要約を根拠にした。一次の本文を開いたのは無い(SEC・Cloudflare・CrowdStrike・Facebook は検索での要約まで)。引用に使う前に原文で確かめる。
- 手元の知見: `research/282-survey-2026-09/findings.yaml` にフィーチャーフラグ・カナリア・decouple に当たる知見は見つからなかった。`TH02-change-points-staging.md` は段階の話で、deploy と release の区別は扱っていない。出典台帳では SRC-0451(AI 時代に小 PR 規則を廃止し、リスクラベル・feature flag・ロールバック計画を関門にした企業の事例報告。evidenceKind は case-report)だけが関係する。これは単一事例である。

## 1. 規格での用語

| 規格・文献 | 分けているか | 見つけたこと | 確度 |
|---|---|---|---|
| ITIL 4(Release Management / Deployment Management) | 分けている | ITIL v3 の一つの実践を ITIL 4 で二つに割った。Deployment Management の目的は「新規・変更された hardware、software、documentation、process 等を live 環境へ移すこと」。Release Management は「新規・変更されたサービスや機能を使える状態にする」計画・調整・統制。前者は技術管理の実践、後者はサービス管理の実践。時期も技能も違うため分けたという説明。https://www.oreilly.com/library/view/itil-4-create/9781787783393/xhtml/Chap10.html ・ https://dev.blogs.bmc.com/itil-release-deployment-management/ ・ https://wiki.en.it-processmaps.com/index.php/Release_and_Deployment_Management | 二次の解説。AXELOS 原文の逐語は未確認。依頼文の引用文言そのものは見つからなかった |
| ISO/IEC 20000-1:2018 | 一つの節に併記 | 8.5.3 が「Release and deployment management」。8.5.1 が change management。release と deployment を一つの条項で扱い、変更管理と結びつける。(依頼文の「8.5.1」は誤りで、目次上は 8.5.3)。https://www.bsigroup.com/globalassets/localfiles/en-za/ISO%2020000/isoiec_20000-1_mapping_guide.pdf ・ https://advisera.com/20000academy/documentation/release-and-deployment-management-process-iso-20000/ | 目次と二次の解説。要求文の本文は未確認 |
| ISO/IEC/IEEE 24765:2017 | 不明 | 「release」「deployment」の個別の項の本文は見つからなかった。2022 に再確認済み(現行)。語彙は SEVOCAB で公開され出典を示せば複写できる。BMC の解説は deployment を「管理された環境から別の環境へ移すこと」と述べ、ISO/IEC 20000 の release を「新規・変更された機能の feature release」と紹介する。https://www.bmc.com/resources/topics/software-deployment-vs-release/ | 二次のみ。SEVOCAB で原文を引く必要がある |
| ISO/IEC/IEEE 12207 の Transition | 見つからなかった | 検索で当たらなかった。 | 未調査 |
| IEC 62304 | release を段階として置く | 5.8「Software release」が独立の節。安全クラスを問わず適用。リリース前に検証の完了と結果の評価を求める。CI/CD に配慮する旨の記述がある。FDA の承認記録では、規格の対象はソフトウェアの release までで、装置の最終 release は範囲外という説明。https://www.jamasoftware.com/requirements-management-guide/medical-devices/iec-62304/ ・ https://openregulatory.com/questions/how-are-feature-flags-managed-under-iec-62304-compliance | 二次。release の時点を「利用者に届く」で定めているかは確認できなかった |
| ISO 26262 | release for production を段階として置く | 2011 年版 Part 4 の 11 章が「Release for production」。2018 年版は Part 2 の 6.4.13 に「Release for production」。変更は Part 8 の 8 章(Change management)。https://standards.iteh.ai/catalog/standards/iso/0fd3ce0a-76b0-476f-8f98-af8fb2e1d741/iso-26262-4-2011 | 目次のみ。条項番号は原文で要確認 |
| IEC 61508 | 見つからなかった | 検索で当たらなかった。 | 未調査 |
| SWEBOK v4 | 調べていない | 今回の検索対象に入れなかった。 | 未調査 |
| DORA(deployment frequency) | 本番への配置を数える | 二次の解説は「変更が本番に届く頻度」「成功した本番配置の数」と述べる。dora.dev の公式の定義は検索で出なかった。解説は、フラグで deploy と release を分けると数え方が変わると注意する。https://www.splunk.com/en_us/blog/learn/deployment-frequency.html ・ https://www.flagsmith.com/blog/deployment-frequency | 二次のみ。dora.dev で確認が要る |

所見: 区別を明示するのは ITIL 4(二つの実践)と二次の解説。ISO/IEC 20000-1 は併記で、ITIL v3 までは一つの実践だった。release の時点を「利用者に届く」で定める規格の本文は、今回は見つからなかった。ITIL 4 の定義も「使える状態にする」で、届いた時点の判定基準までは述べていないと読める(二次に基づく推定)。

## 2. 実務

- Martin Fowler「Feature Toggles」: release toggle は deploy と release を分ける手段。一時的に使い、寿命は短くする。release toggle は「機能を本番へ出す手段の最後の選択肢」とする記述がある。トグルの多用は運用の複雑さとリスクを増やす。https://martinfowler.com/articles/feature-toggles.html ・ https://www.infoq.com/news/2016/02/featuretoggles/ 。なお、検索の要約が Fowler の語として挙げた文は一次の本文では未確認。
- Google SRE Workbook「Canarying Releases」: カナリアは binary だけでなく設定・データの変更にも当てる。DNS のような設定の変更でも故障が起きる。Google は Canary Analysis Service で binary・設定・データの変更を評価している。1%・10%・100% の段階の例。https://sre.google/workbook/canarying-releases/ ・ https://sre.google/static/pdf/canary_analysis.pdf ・ https://cloud.google.com/blog/products/gcp/how-release-canaries-can-save-your-bacon-cre-life-lessons
- ダークローンチ: Google CRE は、読み取りだけのサービスは簡単だが、保管先を書き換える問い合わせは難しいとする。簡単な策は、変更の送信の直前で止めて仮の応答を返すこと。ダークの流量は先に捨てられる印を付ける。裏側が現在のピークの約2倍を受けられるかを確かめる。https://cloud.google.com/blog/products/gcp/cre-life-lessons-practicalities-of-dark-launches 。要するに、ダークローンチは「コードが本番で実際に動く」。
- 副作用(影の流量): 書き込みや共有キューへの発行を含むと状態を壊す。読み取り専用への経路、サンドボックス、外部の動作の置き換えで防ぐ。https://www.designgurus.io/answers/detail/how-do-you-run-shadow-traffic-and-dark-launches (二次)
- expand/contract(parallel change)とデータの形: フラグはアプリの挙動を切り替えるが、スキーマの変更自体は隠せない。移行の間、スキーマは新旧のコードの両方を受ける必要がある。フラグを戻しても DB は戻らない。旧の列の削除は別の移行で後に行う。書き込みの経路を二重に走らせると副作用が重複する。https://www.harness.io/blog/database-migration-with-feature-flags ・ https://www.bytebase.com/blog/zero-downtime-database-schema-migration/ ・ https://docs.getunleash.io/guides/feature-flags-for-migrations ・ https://www.red-gate.com/hub/product-learning/flyway/shared-database-blue-green-deployments/ (いずれも製品の解説。手段の例として使う)

「フラグの後ろでも動く変更」の扱いの整理(実務の文献で見つかった範囲):

| 変更の種類 | 文献での扱い | 確度 |
|---|---|---|
| DB マイグレーション | フラグでは隠せない。expand/contract で新旧両対応にする | 複数の二次の解説で一致 |
| バックグラウンドのジョブ・書き込み経路 | ダークの書き込みは副作用が出る。止めるか仮の応答にする | Google CRE と二次 |
| 外部 API への呼び出し | 置き換え(stub)を勧める。重複する副作用の警告 | 二次 |
| 設定・データ | カナリアの対象に含める(Google) | SRE Workbook |
| 性能・資源 | ダークの流量で裏側の負荷が増える。余力の確認を勧める | Google CRE |
| 依存の更新・権限・ログへの秘密の出力 | 見つからなかった | - |

## 3. 事故の例

### 型 A: コードは既に本番にあり、切り替えだけで届いた

1. Knight Capital(2012-08)。再利用した旧フラグが、8 台のうち 1 台に残っていた旧コード(Power Peg、2003 年から未使用、削除されず)を起動した。新コードの配置を 1 台に行い忘れた。配置の再確認の手順と第二の確認者がなかった。SEC は 2013 年に 12 百万ドルの罰金。https://www.sec.gov/news/press-release/2013-222 ・ https://www.theregister.com/2013/10/23/lone_sysadmin_caused_462_meeellion_wall_street_crash/ (要約。SEC の命令本文は未確認)
2. Cloudflare 1.1.1.1(2025-07-14)。2025 年 6 月の設定の誤りが、使われていない DLS サービスのため休眠したまま本番にあった。7 月 14 日に試験用の拠点を足したことが全体の設定の更新を起こし、1.1.1.1 の経路を全拠点から取り下げた。約 62 分。https://blog.cloudflare.com/cloudflare-1-1-1-1-incident-on-july-14-2025 (二次の要約。6 月の日付は食い違いがあり未確認)

### 型 B: 切っていたはずが動いた/設定・内容の配信だけで届いた

3. CrowdStrike(2024-07-19)。Channel File 291 は実行ファイルでなく内容(Rapid Response Content)の更新。新しい Template Type は入力 21 欄を定義し、呼び出し側は 20 欄を渡した。範囲検査もなく、検証器の論理の誤りで通った。RCA 後に、カナリア→段階的なリングへの展開と、顧客による配信の制御を追加した。https://www.crowdstrike.com/en-us/blog/channel-file-291-rca-available/ ・ https://crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf
4. Cloudflare(2025-11-18)。DB の権限の変更で Bot Management の機能ファイルが肥大し、プロキシの固定の上限を超えて経路の処理が落ちた。コードの配置ではなく、生成されたデータの配信が届いた。https://blog.cloudflare.com/18-november-2025-outage/ (要約。時刻は二次)
5. Facebook(2021-10-04)。容量評価の保守の命令が全バックボーンの接続を切った。監査ツールの不具合が止められなかった。専門家は監査の不具合が主因ではないとする見方も示す。復旧の手段(帯域外の接続)も欠けた。https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/ (本文を取得できず要約。詳細は要確認)

### 型 C: 一部の利用者への公開で害が出た

見つからなかった。段階的な公開(カナリア・リング)自体が原因の事故、または一部の利用者への公開で害が出た事例は、今回の検索では検索語に当たる例を拾えなかった。CrowdStrike は事故後に段階の展開を追加した例であり、段階の展開が害の原因ではない。Knight は1台(8台のうち)の旧コードが原因なので、「一部への展開で害」の型に近い面はあるが、意図した段階的な公開ではなく配置の漏れである。型 C は未調査として残す。

## 4. 規制のある領域

- 医療機器(IEC 62304): feature flag は設定であり新しい release ではないとする専門家の見解(OpenRegulatory、規制当局の見解ではない)。ただし、フラグで有効にできるすべての構成を release の前に試験・妥当性確認する。機能を無効のまま出す構成も安全だと示す。https://openregulatory.com/questions/how-are-feature-flags-managed-under-iec-62304-compliance 。FDA の直接の指針は見つからなかった。
- 金融: Knight の件で SEC が配置の統制の不備を認定した(上記)。deploy と release を分ける実務が認められる条件の記述は見つからなかった。
- 自動車: ISO 26262 は release for production を段階として持つ。未公開のコードを本番に置く扱いの記述は見つからなかった。
- 結論: 規制領域で「分けてよい条件」を明文で定めた一次の資料は、今回は見つからなかった。唯一の手がかりは、flag の背後の構成も release 前の検証の対象とする専門家の見解。

## 5. 変更の管理

- ITIL 4 Change Enablement: 標準変更(低リスク・反復・事前承認)があり、承認者は人・チーム・自動の規則でよい。設定やフラグの切り替えをどの種類に当てるかの記述は見つからなかった。https://docs.aws.amazon.com/wellarchitected/latest/change-enablement-in-the-cloud/change-enablement-in-itil4.html
- SOC 2 CC8.1: フラグの切り替えを本番の変更として扱うべきだという記述が、ベンダー・助言会社のブログに複数ある。「挙動を変える・権限を与える・新機能を見せるフラグは本番の変更」。誰が・いつ・何を変えたかの監査記録、承認の流れ、文書化した手順を証拠として挙げる。AICPA の基準の本文や監査基準ではない。ブログは「運用上の判断」として扱う誤りを指摘する。https://www.complyjet.com/blog/feature-flags-change-management-soc-2 ・ https://www.getunleash.io/blog/streamlining-change-management-for-soc-2-compliance ・ https://www.isms.online/soc-2/controls/change-management-cc8-1-explained/
- SOX の変更統制: 検索していない。

## 標準の定めに使える知見(10 行以内)

1. (a) deploy と release の区別は ITIL 4 が二つの実践に割って明示する。ISO/IEC 20000-1 は 8.5.3 に併記し、24765・12207・61508・SWEBOK は今回の調査では本文を確かめられなかった。区別は実務では確立、規格では ITIL 4 に限り確立。
2. (a) release の時点を「利用者に届く」と判定基準で定める規格の本文は見つからなかった。ITIL 4 の「使える状態にする」も届いたかの判定基準までは述べていない(二次の解説に基づく推定)。この定義は標準側が置くことになる。
3. (b) 落とし穴 1: コードが本番にあれば動く。ダークローンチ・休眠の設定・旧コードは、フラグを切っていても副作用(書き込み、外部呼び出し、負荷)を起こす。Knight、Cloudflare 1.1.1.1。
4. (b) 落とし穴 2: データの形の変更(DB)はフラグで隠せない。配置の時点で全員に届く。expand/contract で新旧両対応にする。
5. (b) 落とし穴 3: コードを変えない配信(設定・内容・生成データ)で届く。CrowdStrike、Cloudflare 2025-11。「配置」を実行ファイルの配置に限ると、これらを見落とす。
6. (b) 落とし穴 4: 切り替えの対象外にある副作用(ジョブ、外部 API、権限、ログへの秘密、資源)は、実務の文献が体系的に扱った例を見つけられなかった(依存の更新・権限・秘密のログは文献なし)。
7. (b) 届いたとみなすべきもの(推定): 利用者の画面に見える変更に加え、利用者のデータへの書き込み、外部へのメッセージ、データの形の変更、設定・内容の配信。ここは根拠が実務の二次資料と事故にとどまる。
8. (c) 切り替えを変更として扱う根拠: SOC 2 CC8.1 の解説(ベンダー・助言会社のブログ。AICPA の本文ではない)、Google の「設定・データも canary の対象」(SRE Workbook)、IEC 62304 の専門家の見解(構成は release 前に検証)。ITIL 4 の本文での扱いは未確認。
9. 要確認(原文): ISO/IEC/IEEE 24765 SEVOCAB の release・deployment の項、ISO/IEC 20000-1 の 8.5.3 の要求文、dora.dev の定義、SEC 命令の本文、Cloudflare・CrowdStrike の原文。
10. 根拠水準: 分けてよいとする根拠は実務の文献に厚く、規格・規制の一次の本文には薄い。標準が条項にするなら、根拠水準マーク(ADR-0026)で開示する対象である。
