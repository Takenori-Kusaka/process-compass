# 独立の突合: 氏名の欄の作り替え(1 巡目・本体の側。2026-12-04)

対象: 本体 `git diff 82116c7f..HEAD -- src scripts`。見本は `git -C template diff 5981429..HEAD`(本体の記述が実態と合うかを確かめるためだけに読んだ)。実装の担当の記録(47〜49・71)は読んでいない。意図の正本は `41-owner-answers-d19.md`(問 2・問 2 の続き)と `70-ruling-roles.md`。

## 所見(重大度順)

| # | 重大度 | 所在 | 所見 | 起きる失敗の場面 |
|---|---|---|---|---|
| F1 | 中 | `src/content/docs/phase4-process-design/lifecycle.md:324`(IMPL-0883)・`src/content/docs/adr/0222-*.md:37`(決定6)・`template/scripts/gate/check-g1.mjs:42,79` | ADR-0289 決定3 で、企画書の frontmatter を任意にした。check-g1 は `project_id` を**書いたときだけ**構成の案件 ID と照合する。見本の様式(テンプレ6)は frontmatter を持たない。そのため、様式どおりに書いた企画書では一致の検査が走らない。IMPL-0883 の note は「企画書の project_id が構成の projectId と一致することを確かめる」「一致の検査は通過済みでも失敗にする」のままで、条件(書いた場合だけ)が無い。ADR-0222 決定6 は同じ検査を決めている。ADR-0289 は「確かめなくなる点」#12 でこの弱まりを開示している。しかし、ADR-0222 を置き換え・補いの表に挙げておらず、ADR-0222 の側にも注記が無い | 読み手が IMPL-0883 を信じて「案件 ID の取り違えは機械が止める」と考える。実際は、様式どおりの企画書では照合が走らず、別案件の企画書がそのまま通る。表示が実態より広い(note の範囲の誇張)。「高」に近いが、ADR が開示し、記録ファイルの実在の検査は残るので中とした |
| F2 | 中 | `src/content/docs/phase4-process-design/gate-criteria.md:204`(IMPL-1039)・`template/templates/11-quality-assurance-policy.md:13` | IMPL-1039 の元の定め(#460。commit 3b96e884)は「記名 / 記名日と連署の欄を所在へ改め、**『写しを置く』を所在の参照へ改めること**」だった。新しい note は前半だけを書いて state=delivered にし、後半を黙って落とした。見本のテンプレ11 の13行目は、今も「この置き場へ、版と**記名**と5項目を写した文書を置きます」と書く。新しい様式に記名の行は無いので、文が様式と食い違う。採らないと決めた記録も無い | 既存の QMS を持つ採用者が「記名を写す」と読み、氏名の写しを置き場へ書く。所有者の方針(氏名の欄を置かない。#459)に反する文書が生まれる。後半を降ろしたのか落としたのかを、読み手が区別できない |
| F3 | 中 | `src/content/docs/adr/0289-*.md:93`(決定4)・`src/content/docs/adr/0131-*.md:17` | 決定4(`issue=` を持つマークが 0 件なら合格)は、議長の裁定 `70` の 12 の決定に無い。所有者の回答にも無い。裁定に無い決定を ADR に足している。中身は妥当で、試験と実行で確かめた(下の観点5)。しかし、検査の失敗の条件を狭める決定で、議長の裁定か裁定の追記が要る | 後の担当が、裁定の正本 `70` だけを見て決定4 の出所を辿れない。失敗の条件を狭めた根拠が、実装の記録だけに残る |
| F4 | 低 | `scripts/regress/suite/acquire.mjs:21,26`・`t288.mjs:474,475`・`v3.mjs:69,78,80,255,257,265`・`src/data/template-fields.yaml:33` | 記録が `ADR-0288 決定6` を根拠に引いている。ADR-0288 決定6 は「この ADR では決めない」とした未決である。決定の中身は ADR-0289(決定1・決定2)にある。ADR-0289 の「残る点」(149行)は v3.mjs と t288.mjs だけを挙げ、**acquire.mjs と template-fields.yaml の注記を落としている**。template-fields.yaml:33 は「ADR-0288 / IMPL-1047」と書く | 回帰の changed.md(生成物)の「引いた決定」の列に、未決の ADR が出続ける。期待を改めた根拠を辿ると、決めていないという文に行き着く |
| F5 | 低 | `template/scripts/gate/test-cl-judgment.mjs:229,239`(IMPL-0453 の対の目印) | IMPL-0453 の `:ok`/`:ng` の対は、旧い様式で登録の無い経路(旧い列を読む)を試している。note の主文は「登録から読む」経路を述べる。登録の経路の場面は同じファイルの 244〜252行と `test-approval-roles.mjs` にあるが、目印が無い。`test-approval-roles.mjs`・`test-qa-signer.mjs` には IMPL の目印が 1 つも無い | 将来、登録の経路だけが壊れても、目印の対は合格のまま残る。lint:impl は対の存在しか見ないので気づかない |
| F6 | 低 | `scripts/regress/suite/v3.mjs:80` | 場面名「K65/J 承認権限者を構成の席から読んで D-0 の検査が通る(**決定者の席が空なら通らない**)」の後半は、この場面では確かめていない(`checkD0().ok` だけ)。席が空の失敗は `test-d0-approval.mjs` が確かめる。acquire.mjs の `clOnly` は、席が空の誤りを「許す」側に足しただけで、出ることを求めていない | 場面名が確かめる範囲を実際より広く言う |
| F7 | 低 | `src/content/docs/phase4-process-design/deliverable-templates.md:594`(IMPL-1047)・ADR-0289 決定1 | 「名簿の人であること」を確かめると書く。実装(`nameProblems` の既定)は、名簿 `people[]` が空なら照合しない。D-0 の側は `requireRoster` を付けていない(評価書・品質方針の側は付けている) | 名簿が空の構成で、決定者の席の責任者が名簿に無くても D-0 が通る。名簿の記入を求める別の検査があれば実害は小さい(確かめていない) |
| F8 | 低 | `src/content/docs/phase4-process-design/gate-criteria.md:1999`(IMPL-1042。undelivered・adopter) | note が「層1 の有効の検査の**記名日**を参照の入った時刻へ読み替える」と書く。新しい様式に記名日は無い。採用者へ委ねたマークなので実害は小さい | 採用者が、無い欄の読み替えを探す |
| F9 | 低 | `src/content/docs/adr/0289-*.md:41-55` | 所有者の原文の引用は、行ごとに一致した(差分で確かめた)。ただし各ブロックの末尾の行(「安全の評価書に触れるので、突合は既定の模型…」「#460 は条件を満たせば閉じてよい…」「審議は「重」に当たるか…」)を、省略の印なしで落としている | 引用を全文と誤読する。落とした行は手続きの指示で、決定の中身は変わらない |
| F10 | 低(観察) | `template/scripts/gate/aggregate-evidence.mjs:6079-6080`・IMPL-0521 | 層1 があって記名者を登録していないとき、「記名者 × 事業決裁者」の離脱の判定にも、確かめられない記録(unverifiable)にも出ない。IMPL-0521 の note は「離脱の判定の対象にならない」と開示している。旧い様式で記名が空のときと同じ動きで、今回の弱まりではない。登録の無い状態が、更新した採用者の多くで当面続く点だけが新しい | 名を下げる・確かめられないと出す、のどちらも起きない。層1 は無効なので成立条件1 は落ちる。述べられる名(claimStatus)がどう出るかは確かめていない |

## 観点ごとの結果

### 1. ADR-0289 の突合

- (a) 裁定 12 件との対応: 1〜10 と 12 は決定2 の表の 1〜11 に対応する。11 は決定3。D-0 は決定1 で、裁定の「D-0 は案 D」と `13-option-d.md` の D3(日付を changeLog から取る)に沿う。**裁定に無いのは決定4(F3)**。D-0 の決定者の席が空なら失敗にする強化は、裁定に明記が無い。ただし「強まる点」として開示している。引用の正確さは F9
- (b) 置き換えの範囲: ADR-0147 決定1(28〜31行)・ADR-0288 決定6(102〜112行)・ADR-0057 S34(395・409行)を読んだ。置き換えの範囲の書き方は正しく、残る部分と矛盾しない。ADR-0113 決定3(「承認の欄は機械で確かめる」)は、check-g1 が機械のまま登録の人を確かめるので、「保つ」は正しい。ADR-0264 決定4(写しでなく所在の参照、決裁した者・日時の欄を置かない)とも合う。**見落とし: ADR-0222 決定6(F1)**。ほかに `記名日`・`連署`・`approved_at`・`承認者.*作成者と別` で探した ADR(0054・0055・0085・0111・0120・0121・0271・0282・0287)は、別の記名(緩める決定・変更種別・機能仕様)で、本件に当たらない
- (c) 注記 4 本: どれもステータスの節(最初の「## コンテキスト」より前)に足している。本文の書き換えは無い。0131 の「補い(→」は運用ルール3 の語彙に無いが、既存の ADR に 25 件の前例がある
- (d) 確かめなくなる点: 見本の差分と突き合わせた。D-0 の承認日、評価書の承認日と順序、品質方針の記名日と未来の日付、連署者の AI の名義と連署日、全社の品質方針の確認者と確認日、旧い様式と登録の組み合わせ、企画書の approver と project_id。**どれも表の #1〜#13 にある**。表に無い弱まりは、企画書の frontmatter の `version`・`status` を必須にしないこと(決定3 の本文にはある。軽微)と、F1 の IMPL-0883・ADR-0222 側の表示である。破られたときに失う者は 3 文書とも書かれている
- (e) 標準の本文: phase4 の差分は実装マークの note と、gate-criteria.md の G-1 前提条件3 の「確認方法」の列(451行)だけである。新しい席・義務・ADR 番号・Issue 番号は足していない。この列に「見本では体制に登録した承認する人で確かめ」と、見本の作りを書き込んだ。新しい義務ではないので、所見にしない
- (f) EV-0462: `lint:evidence` を通った(364 件・期限到来 0)。対象・根拠の水準 E0・差し替え条件・本文の書式は規約どおりである。中身は裁定の「実証を欠く点」2 つと一致する

### 2. 実装マークと実態

1 件ずつ見本の実物と突き合わせた。

| マーク | state・check | 実態との突合 |
|---|---|---|
| IMPL-0782 | delivered・presence | 節11 に所在・範囲・見直しがあり、approver・approved_at の行は無い。合う |
| IMPL-1047 | delivered・machine・test-d0-approval(ok 4・ng 7) | check-d0 が所在の空・様式の説明を失敗にし、決定者の席の責任者を `nameProblems` で確かめる。合う。名簿の条件は F7 |
| IMPL-0679 | delivered・manual | 合う |
| IMPL-0453 | delivered・machine・test-cl-judgment(ok 1・ng 1) | `sraApprovalCheck` が登録・作成者との同一・所在・版を見る。旧い様式の分岐も note どおり。目印は F5 |
| IMPL-1049 | delivered・presence | テンプレ9 の表は 作成者・所在・版。template-fields も同じ。合う |
| IMPL-0874 | delivered・presence | 合う |
| IMPL-0884 | delivered・machine・test-brief-estimates(ok 7・ng 3) | D-0 の日付は changeLog の最後、履歴が空なら旧い approved_at。テンプレ9 は「確認できない」に出す。合う |
| IMPL-1039 | delivered・presence | 欄は合う。元の定めの後半を落とした(F2) |
| IMPL-0812 | delivered・manual | 合う |
| IMPL-0071 | delivered・manual | 記名者の AI の名義は登録の人で拒否、連署者は見ない。合う |
| IMPL-0415 | delivered・machine・test-material-records-more(ok 6・ng 4) | `policyAttribution` が `signerId ?? signer` で登録の人を照合する。登録が無ければ backed=false。合う。新しい経路の目印は無い(F5 と同じ型) |
| IMPL-0521 | delivered・machine・test-edition-end(ok 4・ng 6) | 合う(F10 は開示どおり) |
| IMPL-1005 | delivered・manual | `cosignUnchecked` が unverifiable に出る。合う |
| IMPL-0883(差分に無い) | delivered・machine | **F1** |

machine のまま、機械が確かめなくなった条件を言うマークは、IMPL-0883 だけだった(F1)。

### 3. 必須欄(template-fields.yaml)

D-0「承認の記録の所在」、テンプレ9 の承認の表の見出し行、テンプレ11「記名の記録の所在」を、標準と見本の両方で確かめた。`test:fields` は合格した。`omit` に標準と逆の指示は無い。注記の ADR 番号の誤りは F4。テンプレ6 の frontmatter は必須欄に登録されていない。

### 4. 回帰の suite の場面

- lib.mjs・lib288.mjs・lib-r3.mjs・stages.mjs・s5-init-pr.mjs・performer-account.mjs・verify-n.mjs: 入力を approver・approved_at から所在の行へ替えただけである。合否の条件は変えていない
- acquire.mjs: 許す誤りに「決定者の席が空」を足した。新しい検査が厳しくなった向きなので、緩めではない。changed の記録はある
- v3.mjs K65/J: 守っていた決定(承認者を変化点の決定者で上書きしない)を、次の 2 つで守っている。新しい様式では行が無いことと、`last_change_decided_by` が任命権者であること。旧い様式では、変化点で approver が承認権限者に更新されること(265行の新しい場面)。承認日を変化点の日付とする部分の検査は消えたが、ADR の #4 で開示している。場面名は F6
- t288.mjs・t288b.mjs: 新しい様式の場面を足し、旧い場面(連署に AI の名義なら無効)を残した。緩めは無い。「連署の AI の名義を見分けない」を場面として固定し、開示と一致させている
- `ADR-0288 決定6` を引く所在の全件: F4

### 5. check-impl-plan-issues.mjs

`countMarks` は `marksWithIssue` と同じ `MARK_RE` と `maskFences` を使う。全マークの数が 0 なら exit 2、issue= が 0 件なら exit 0 になる。`--emit` は `[]` を書く。ワークフローは code==1 のときだけ `--comment` へ進み、code!=0 で失敗する。0 件の経路は exit 0 なので、コメントは走らず、実行は成功する。読む形と合う。`--comment` の経路は変わらない。`--issue` は 0 件の分岐の前で終わるので、「#N を持つマークは 0 件」ではなく総数の文を出す(閉じてよい側で、誤りではない)。`test:plan-issues` は 23 件合格した。実物は 920 件を読み、issue= は 0 件だった。grep で確かめた issue= の 2 か所は、コードブロックの見本(implementation-marking.md:43)と note の中の文字(tailoring-guide.md:1522)で、数えないのが正しい。

### 6. Issue を閉じる条件

`npm run impl:issues -- --issue N` を実行した。457・460・464・469・474 は、どれも 0 件だった。

#460 の条件の表(`01-issues.md` §2)を、いまの実物で判定し直した。

| # | 当時 | いま | 根拠 |
|---|---|---|---|
| 1 | 満たす | 満たす | ADR-0264 |
| 2 | 未確認 | 未確認 | ADR-0264 を本件で読んでいない |
| 3 | 満たす | 満たす | — |
| 4 | 満たす | 満たす | — |
| 5 | 満たさない | 閉じた(委ねた) | IMPL-1041・1043 は undelivered・plan=adopter・decision=ADR-0288、1044 は delivered・manual。issue= は無い |
| 6 | 満たさない | 閉じた | IMPL-1038 は delivered。1037 は plan=adopter(ADR-0288) |
| 7 | 満たさない | 満たす(F2 を除く) | IMPL-1039・1040・1047・1048・1049 は全て delivered。00-d0 の approver・approved_at は無い。08 §15 は役割・所在だけ。09 の承認の表に氏名・日付は無い。11 に記名(記名者)の行は無い。テンプレ11 の13行目の「記名を写す」が残る(F2) |
| 8 | 満たさない | 閉じた(委ねた) | 1041〜1043 は adopter、1044 は delivered |

予定のマーク(issue=460)は 0 件である。残るのは F2 と、所有者が範囲外とした、D-0 節16 の判定者・確認者と変化点の決定者の氏名である。

### 7. 検査

`lint:refs`・`lint:impl`・`lint:evidence`・`lint:scope`・`test:fields`・`test:impl`・`test:plan-issues` は、全て exit 0。台帳を再生成(`impl:write`・`evidence:write`・`scope:write`)した後の差分は無い(作業ツリーの差分は template のポインタだけで、もとからあった)。textlint は ADR 5 本と gate-criteria.md で 0 件。採用チームが読む本文(phase4〜6)に、ADR 番号・Issue 番号は新しく足されていない(足された行の、実装マークの外を数えた)。

見本の試験: test-d0-approval(13)・test-approval-roles(全て通過)・test-qa-signer(33/33)・test-cl-judgment(137)・test-brief-estimates(27)・test-edition-end(113)・test-material-records-more(51)・test-project-id(5)は、全て合格した。

回帰(WSL・node 26。`--only v3,t288,t288b,acquire`): v3 は 110 場面・acquire は 12 場面で、落ちた場面は 0。t288・t288b は、場面の外(setup)で中断した。原因は、Windows の作業ツリーの `template/templates/05-handover.md` が CRLF で、置き換えの文字列(`\n`)が空振りしたことである。今回の差分によるものではない(環境)。Windows からは gh の代役を呼べず、回帰は走らない。

## 確かめていないこと

- t288・t288b の回帰の実行(上の環境の理由)と、回帰の全量
- `npm run check` の全量
- 名簿が空の構成で、D-0 の決定者の席の責任者が名簿の外でも通るかの実行(F7。コードの読みだけ)
- 登録の無い層1 で、述べられる名(claimStatus)がどう出るか(F10)
- #460 の論点2(ADR-0264 を本件で読んでいない)
- GitHub の上での実物の検査の実行
