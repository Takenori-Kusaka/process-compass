# Process Compass

生成AI時代の開発プロセスを体系化し、チーム体制・事業フェーズに合わせて最適な開発プロセスを提案するツールを目指す docs-as-code プロジェクト。Webアプリ開発ではなく**ドキュメント主体**。最終的に GitHub Pages 上のインタラクティブなプロセス提案ツールへ発展させる。

## コアポリシー: 取り込みの前に議論する

**本標準は、他組織がそれに従って開発するための規格である**。IPA や規格策定機関の立場に立つ。寄せられたフィードバックをそのまま条項にすることは、この立場と両立しない。

- **YOU MUST**: Issue・レビュー・申し送り・外部AIの提案を、**そのまま標準へ反映しない**。起票者の提案が正しいという前提を置かない
- **YOU MUST**: 標準の条項を新設・改廃する前に、次の3つを行う
  1. **調査** — サブエージェントを並列起動し、既存規格(ISO/IEC/IEEE、JIS、IPA、SWEBOK 等)と業界の現在の実務を調べる。「世の中がどうなっているか」を踏まえない条項は書かない
  2. **議論** — 複数の立場を持つエージェントで**会議体を開き**、対立する見解を突き合わせる。単一の案を磨くのではなく、案を競わせて落とす
  3. **突合** — 既存の ADR・条項・語彙と矛盾しないかを検査する。矛盾する場合は、どちらが誤りかを決める
- **審議の重さは2段**(所有者の決定 2026-11-05)。受付で議長が「軽」か「重」を決め、`research/<番号>-deliberation/` に理由とともに残す
  - **重**: 安全・法令・採用者への新しい義務・ADR の原則の変更。調査(内部・外部を並列)→ 5 委員(起案・現場・品質監査・規格・弁護)の会議体
  - **軽**: それ以外(回帰・食い違いの解消・定義の欠け・テンプレートの不具合など)。内部の調査と実行での確認を1つの調査で行い、会議体は起案と反対の2委員。外部の調査は、新しい義務を課す場合か規格の引用を要する場合だけ行う
  - **編集の指摘**(ISO のコメントの分類 ed に倣う。文言・参照・語の食い違いで意味を変えないもの)は、会議体を開かない。議長が直し、独立の突合を1回行う
  - 軽で2委員の結論が割れたときは、議長が裁定して採らない案を記録する。重へ上げるのは、割れた点が新しい義務・ADR の原則の変更・安全に当たる場合と、独立の突合で重大度「高」が出た場合だけ
  - どちらの段でも、議長の裁定・既存の決定との突合・実装を見ていない別の文脈による独立の突合・採らない案の記録は省かない
  - **統制の閉じ方を裁定で決める**: 機械の検査(machine・presence)にするのは、決定可能な条件(値の一致・存在・構文)だけにする。文の意味を基準に照らして読む確認は、AI の判定で確かめうるもの(judge)とし、人へ既定で落とさない。決めごと・承認・下限は人(manual)、採用者が置く仕組みは adopter にする。機械で閉じない統制(judge・manual・adopter)は、根拠水準マークで開示する。判定は外れるので、検査と同じ表示にしない
  - **独立の突合は2巡まで**: 1巡目は全体、2巡目は直した差分だけを見る。3巡目以降の所見は、根拠水準マークか undelivered の表示で開示して閉じる。表示と実態が食い違う「高」だけは、巡の数に関わらず直す
  - Why: 1件の審議に多くのトークンを費やし、世の中の変化に追い付けない。これまでの記録では、欠陥を見つけたのは主に実行での確認と独立の突合で、5 委員の会議体は全員一致に終わることが多かった。反復の見直しは2〜3巡で効果が逓減し、見直す者が作り手と同じ死角を持つと誤りが入れ替わるだけになる(#359 で4巡を要した)
- **担当(サブエージェント)の回し方**(所有者の決定 2026-11-12。実測は `research/token-usage-2026-11.md`)
  - **段ごとに短命な担当を立てる**: 1件を「調査と裁定の案」「実装」「突合」に分け、段ごとに新しい担当を立てる。渡すのはファイルの所在と前の段の結論のファイルだけ。返すのは要約(2,000 トークン程度)だけ。1つの担当の呼び出しは 150 回前後を上限にする
  - **作業で模型を分ける**: 試験の実行・rebase・番号の付け直し・台帳の再生成は `model: haiku` か `sonnet`。委員の意見と実装は `sonnet`。議長の裁定の案と独立の突合は既定(Opus)
  - **途中の報告を出させない**: 担当は終わったときに1回だけ報告する
  - **準拠テンプレートを触る Issue は直列**: 並行は本文だけの Issue に限る。template の push していないコミットは、コミットのたびに bundle へ退避する
  - **回帰の全量は push の前に1回**: 途中の巡では関係する試験だけを流す。WSL では node 26 を使う。実行の出力は要約の1行だけを読む
  - **規格の PDF は一度だけ抽出する**: 該当箇所の抜き書きを出典台帳(`research/sources/`)に残し、以後は抜き書きを読む。PDF を読むときはページを指定する
  - **本スレッドも短く保つ**: まとめごとに新しいセッションで始める。1件ごとに `node .claude/tools/token-usage.cjs <担当の記録の所在>` で読み直しの量を記録する
  - Why: 2026-11-11〜12 の実測で、担当が呼び出しのたびに読み直した文脈は平均 32万〜50万トークン/回だった。長く生きる担当の文脈の積もりが、費用の大半を占めた。ツールの出力のうち、ファイルを読んだ分の多くは規格の PDF だった
- **最小限の変更という動機は存在しない**。安さ・変更量の少なさを採否の理由にしない。判断軸は**信頼性**である
  - Why: プロセスに求められるのは信頼性である。頼った結果、オーバーヘッドばかりで手戻りが減らず、決めるべきことが漏れるなら、そのプロセスは意味をなさない
- 却下は成果である。**採らないと決めたことは、その旨を明記する**。「書かれていない」と「課さないと決めた」を読み手が区別できる状態を保つ
- 実証を欠く判断は、必ず根拠水準マーク(ADR-0026)で開示する

## プロセスの名称(ADR-0027・ADR-0294)

- **通称**: ピットイン方式(PIT-IN) — 口頭・検索・リポジトリ名・バッジで使う
- **正式名称**: AI協調型ソフトウェア開発プロセス標準 — 稟議・QMS 文書・規格の引用で使う
- 本文中の自己参照は「本標準」を維持する。「統合プロセス」は使わない
- 一文の要約: マシンは人間より速い。それでも、周回ごとに人が触り、区切りごとに分かっていない所を洗い出して決める

## プロジェクト構造

- `src/content/docs/` — 公開ドキュメント(Starlight)。`vision/`(目的・ロードマップ・ツール構想)、`phase1-current-state/` 〜 `phase6-operation/`(6フェーズの成果物)、`community/`
- `research/` — 一次調査メモ・下書き。体系化できたら docs 配下へ清書して公開する
  - 外部文献は出典台帳 `research/sources/`(SRC-NNNN、`npm run lint:sources` で検査)。2026-09-23 時点の外部動向は `research/282-survey-2026-09/README.md` から辿る(Issue 番号 → `by-issue.md` → 知見 FND → 出典 SRC の順。全文献を読まない)
- `astro.config.mjs` — サイト設定。sidebar は各ディレクトリの autogenerate

## 執筆規約

- **言語**: ドキュメントは日本語。ルートロケール = ja、将来 `locales.en` を追加できる構造を維持する
- **図解ファースト**: 新規概念を未経験者に伝えるプロジェクトなので、文章より図(Mermaid、UML、生成画像)を優先する。プロセスは階層構造(全体 → フェーズ内ワークフロー → 個別作業)で図解する。```mermaid ブロックは astro-mermaid が自動レンダリングする(テーマ切替対応)
- **日本語校正**: textlint(preset-ja-technical-writing)を通すこと。箇条書きは「である調 / 体言止め」、本文は「ですます調」。ルール調整は `.textlintrc.json`
- ページには必ず frontmatter の `title` と `description` を書く。並び順は `sidebar.order` で制御
- 内部リンクは base パス `/process-compass/` を含める(例: `/process-compass/vision/01-goal/`)

## 準拠テンプレート(実装の例。submodule)

- `template/` = [pit-in-template](https://github.com/Takenori-Kusaka/pit-in-template)。Template repository として公開済み
- 位置づけ: 本標準の実装の一例であり、規範ではない。使うことは、本標準に従う要件でも十分な条件でもない(第1章 1.7.8)。標準の定めを、見本の都合で決めない
- 初期化: `git submodule update --init --recursive`
- テーラリングエンジン(`src/lib/tailoring-engine.mjs`)と規則データ(`src/data/tailoring/`)を複製して使う。**正本はこちら側**
- 規則データを変えたら `npm run template:kb` で複製を更新する。乖離は `npm run check` が検出する
- テンプレート側の設計判断は ADR-0028(未達と省略の区別)

## ハーネスと評価基盤(submodule)

- `pit-crew/` = [pit-crew](https://github.com/Takenori-Kusaka/pit-crew)。ロール分離型 AI エージェント(PO・Dev・QM・review・maintenance)の汎用ハーネスと、評価基盤 pit-wall(`packages/pit-wall/`)。準拠テンプレートと合わせて改修する(#421)
- **pit-crew は別のセッションで開発が続いている。main へ直接 push しない**。ブランチを切って PR を作り、所有者または開発中のセッションの取り込みに委ねる。submodule の参照を進めるのは、PR が main へ入った後
- **既定の `git submodule update --init --recursive` では取得しない**(`.gitmodules` の `update = none`。評価の実行記録 runs/ が約 1.9 GB あり、Windows ではパスが長い)。取得は `git -c core.longpaths=true submodule update --init --checkout pit-crew`。取得の後に `git -C pit-crew config core.longpaths true` を設定する
- 参照を進める規則: pit-crew の main へ入った版だけを取り込む(#420)。ライセンスは pit-crew 側の MIT による
- CI(`ci.yml`)と `npm run check` は pit-crew を初期化しない。標準の検査は pit-crew に依らない

## Zenn 発信(submodule)

- `zenn/` = [zenn-content](https://github.com/Takenori-Kusaka/zenn-content)。Zenn の GitHub 連携先
- **Zenn へ連携できるリポジトリは最大2つ**。記事も本もこのリポジトリへ集約する
- 本『ピットイン方式』は 2026-10 に廃止(非公開 → 削除)。**正本はこのリポジトリの GitHub Pages**。Zenn・Qiita・note・SNS は publishing-hub で管理し、正本を参照する概要・派生物だけを置く(概要記事: `articles/pit-in-process-overview.md`)
- `config.yaml` の `chapters` に書かれていない章は zenn.dev 上から削除される。増減したら必ず更新する
- 画像は `zenn/images/` へ置き、`/images/...` の**絶対パス**で参照する(相対パスは動かない)

## コマンド

- `npm run dev` — ローカルプレビュー
- `npm run check` — 全検査(push 前に必ず通すこと)。**検査の一覧の正本は `package.json` の `check`**(ここには列挙しない)。CI(`ci.yml`)は PR と main への push で同じ `npm run check` を実行し、サイトの公開と `dist/standard` への配布はその通過の後にだけ走る(`scripts/check-ci-wiring.mjs` が結線を確かめる)。`template/` を初期化していないと失敗する(`git submodule update --init --recursive`)
- `npm run lint:refs` — 附属書H・附属書D・プロセス内部監査が引く節番号・ゲート・基準・様式・ADR 番号の実在を検査する
- `npm run template:kb` — テンプレートへ複製する知識ベースを再生成する

## Claude Code 設定(.claude/)

- **skills**: `/ja-proofread`(日本語校正)、`/mermaid-diagram`(作図規約)、`/research-to-docs`(調査メモ清書)、`/generate-image`(画像生成)。手順の詳細は各 SKILL.md が正
- **agents**: `process-researcher` — フェーズ1・2の一次調査の委譲先
- **hooks**: docs 配下の md/mdx を編集すると textlint が自動実行される(違反があれば即修正する)
- `.env` は permissions.deny で Read 禁止(API キー保護)

## 意思決定の記録(ADR)

- あとから変えにくい決定(技術選定、方針、原則)は `src/content/docs/adr/` に ADR として公開記録する。テンプレートと運用ルールは `adr/index.md`
- 採用済み ADR の本文は書き換えない。決定変更は新 ADR で置き換える

## 根拠水準のマーク(ADR-0026)

- 実証に基づかない値・未検証の前提・単一事例にしか支えられない記述を書くときは、必ず `:::caution[暫定 EV-NNNN / 見直し YYYY-MM]` でマークする。書式は `community/evidence-marking.md` が正
- 識別子は連番で再利用しない。マーク追加後は `npm run evidence:write` で台帳(`community/evidence-ledger.md`)を再生成する
- 台帳は自動生成。手で編集しない

## 規定を実行層へ届ける(#222)

- 実行主体の挙動を制約する規定には、実装マーク `<!-- impl IMPL-NNNN target=... state=... note="..." -->` を付ける。書式は `community/implementation-marking.md` が正本
- 降ろし先は `src/data/impl-targets.yaml` に登録したものだけを使う。検査は降ろし先の実在まで確かめる
- マークを足したら `npm run impl:write` で台帳(`community/implementation-ledger.md`)を再生成する。台帳は自動生成。手で編集しない
- **降りていない規定(`state=undelivered`)は消さずに表示し続ける**。未達のゲートと同じ扱い
- `state=delivered` は、実装の例(準拠テンプレート)に規定を受ける実装があることを示す。採用者が本標準に従っていることの根拠にならない

## 適用範囲の書き方(#226)

- 節全体に掛かる適用範囲は**見出しへ併記**する(`### 5.7.3 選択肢の比較(適用: R1 の決定・例外承認)`)。書式は `community/scope-marking.md` が正本
- **限定を、規範とは別の段落へ置かない**。箇条書き・表の行が限定を持つなら、その行の中に書く
- リスク区分(R)は**変更ごと**、安全重要度(CL)は**案件ごと**。案件の CL からリスク区分依存の条項の適用外を導かない(ADR-0039)
- 注記を足したら `npm run scope:write` で台帳(`community/scope-ledger.md`)を再生成する。台帳は自動生成。手で編集しない
- 誤検出は `src/data/scope-exempt.yaml` へ理由付きで登録する

## テンプレートの様式(#227 / ADR-0040)

- `template/templates/*.md` は標準の第6章の**部分集合**。全文一致は求めない。**必須欄の存在だけを検査する**
- 必須欄は `src/data/template-fields.yaml` で管理する。検査は「標準側に実在するか」と「テンプレート側に存在するか」の**両方向**
- 項目の正本は標準の第6章。見本の様式は雛形の1つである
- 欄を落とすときは同ファイルの `omit` へ理由を書く。**標準と逆の指示を書く形は omit で登録できない**
- 要求事項ではなく手引きとして書かれた附属書は、見本の様式へ写さない。ただし附属書内の「してはならない」の規範は写す

## プロジェクト運営(Issue 駆動)

- **Issue にない作業はしない**。作業前に必ず対応する Issue を確認・起票する
- バックログ構造: マイルストーン(M0〜M7)→ Epic Issue(#6〜#14)→ ユーザーストーリー/タスク。ルールの詳細は `src/content/docs/community/project-management.md`
- 着手順序は「期限が近いマイルストーン → Epic 本文の子 Issue リストの上から」
- Issue 完了時は受け入れ条件のチェックボックスを埋め、Epic 本文の該当項目にチェックを入れる

## Git 戦略

- 現在はソロ期のため `main` へ直接 push でよい。コントリビューターが現れたら PR フローへ移行する
- `main` への push で CI(`.github/workflows/ci.yml`)が `npm run check` を実行し、通過した場合に限ってジョブ `deploy` が GitHub Pages へ公開する(`dist/standard` への配布はジョブ `publish`)

## 既知の TODO

- 画像生成基盤(Gemini 画像モデル等)はユーザー側で準備予定

## ライセンス

ドキュメント = CC-BY-4.0、コード = MIT。この二重構成を崩さない。

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
