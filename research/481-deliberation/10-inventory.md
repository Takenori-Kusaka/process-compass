# #481 一文の要約と全体像の絵を引く所の一覧(束 D24)

調査日 2026-12-09。読むだけで調べた(grep と画像の目視)。research/ と zenn/docs/records/(査読の履歴)は対象外。

現行の一文: 「マシンは人間より速い。それでも、決められた場所では必ず人間が触る」
語の探索: 「人間より速い」「必ず人間が触る」「決められた場所」「人が触る」「kv-overview」。英語版は無い(locales は root=ja のみ)。

## 1. 一文の要約を引く所

### 1a. 本体(置き換える)

| ファイル:行 | 引き方 | 置き換えるか |
| --- | --- | --- |
| src/content/docs/phase4-process-design/overview.md:23 | 全文(第1章 1.0 の「一文にまとめると」の箇条書き) | 置き換える(正本) |
| src/content/docs/index.mdx:49 | 全文(サイトの入口の箇条書き) | 置き換える |
| README.md:29 | 全文(引用ブロック) | 置き換える |
| CLAUDE.md:42 | 全文(「プロセスの名称」の一文の要約) | 置き換える(ADR-0027 を指す記述は決定後に整合させる) |
| src/content/docs/index.mdx:47 | 言い換え(画像の alt: 「決められた場所に、人が触るピット」) | 置き換える |
| src/content/docs/phase4-process-design/overview.md:19 | 言い換え(「決められた場所でだけ人の手を入れます」。F1 の説明文) | 置き換え要否は文脈で判断。一文の要約の直前の段落 |
| src/content/docs/index.mdx:51、README.md:31 | 言い換え(「決められた場所でだけ人の手が入ります」。同じ F1 の説明文) | 同上 |
| src/content/docs/phase4-process-design/overview.md:25 | 言い換え(画像の alt: 「人が触る 2 か所」) | 画像の差し替えと合わせて置き換える |

### 1b. 本体(採用済み ADR。書き換えない)

| ファイル:行 | 引き方 | 置き換えるか |
| --- | --- | --- |
| src/content/docs/adr/0027-process-name-pit-in.md:37 | 全文 | 書き換えない。変える場合は新 ADR で置き換える |
| src/content/docs/adr/0274 / 0275 / 0285 | 「人が触る場所」の語(別の概念。事業ステージ連動の表の名前) | 書き換えない。一文の要約の引用ではない |

### 1c. 本体(一文の要約ではないが同じ語を使う。要判断)

「人が触る場所」は第4章の節の名前としても使われる(一文の要約とは別の用法)。一文の言い換え先に合わせて語を変えるかを決める。

- src/content/docs/phase4-process-design/tailoring-guide.md:697(節見出し「人が触る場所」)、712、669、602、653、736
- src/content/docs/phase4-process-design/human-ai-boundary.md:70
- src/content/docs/phase4-process-design/gate-criteria.md:2431(「人が触る」ではなく「決められた場所」ではない。語の部分一致のみ。確認不要の可能性が高い)
- src/content/docs/phase5-implementation/git-strategy.md:139(語の部分一致のみ)
- src/content/docs/community/scope-ledger.md:54(自動生成。`npm run scope:write`)
- src/content/docs/community/evidence-ledger.md:236、244(自動生成。`npm run evidence:write`)
- src/data/impl-inventory.yaml:5385(キー名。節見出しを変えると壊れる)
- template/scripts/vendor/tailoring-kb.json:1844、1847(`npm run template:kb` で再生成する複製。節見出しの変更に追随)

### 1d. 準拠テンプレート template/(別リポジトリ。外で変える)

| ファイル:行 | 引き方 | 置き換えるか |
| --- | --- | --- |
| template/README.md:7 | 全文 | 置き換える(template 側のコミット。本体と対で push) |
| template/CLAUDE.md:5 | 全文 | 置き換える(同上) |
| template/README.md:9 | 言い換え(F1 の説明文の「決められた場所でだけ」) | 同上、要否は文脈で判断 |

template/AGENTS.md、docs、skills、profiles、adapters には該当なし。

### 1e. zenn/(別リポジトリ zenn-content。外で変える)

| ファイル:行 | 引き方 | 置き換えるか |
| --- | --- | --- |
| zenn/articles/pit-in-process-overview.md:15 | 全文 | 外部。更新するなら publishing-hub と同時 |
| zenn/articles/pit-in-process-overview.md:13 | 言い換え(画像 alt) | 同上 |
| zenn/articles/pit-in-process-overview.md:21 | 言い換え(F1 の説明文) | 同上 |
| zenn/articles/pit-in-process-overview.md:268 | 言い換え(結び: 「決められた場所では必ず人が触ります」) | 同上 |
| zenn/platforms/note/public/pit-in-process-overview.md:34(本文)、:2・:26・:66(題・見出し等の「人が触る場所」) | 全文と言い換え | 同上 |
| zenn/social/posts/pit-in-process-overview.yaml:16、45、47、58、63、71 | 言い換え(takeaway・description・alt に「決められた場所」「人が触る」) | 同上 |
| zenn/\*\*/pit-in-process-overview.review.yaml(articles・platforms/note/public・social/posts) | 全文の引用(`quote:` と `source_quote:`。逐語照合の対象) | 本文を変えたら再査読が要る。履歴ではなく現行の査読記録 |
| zenn/test/lint/review.test.mjs:28-29 | 試験の入力例として同じ語を使う | 本文の引用ではない。置き換え不要(試験の例文) |
| zenn/AGENTS.md:49、zenn/brand/tokens/tokens.json:20、89、97 | 「人が触る場所」の語(色の説明。丹の用途) | 色の意味の説明。一文の要約ではない。ブランド基盤 kusaka-brand 側の正本 |
| zenn/docs/records/reviews/** | 過去の査読の本文のスナップショット | 履歴。変えない |

zenn/books/ 以下(5 冊)と他の記事には該当なし。zenn/config.yaml は無い(目的のファイル名のみ。連携設定は別の所にあるかもしれないが、本調査では見つからない)。

### 1f. 外部で挙げるだけ

- publishing-hub(E:/Github/publishing-hub): 置き換え対象ではない。一文または kv-overview を引くファイル(records と .tmp を除く)
  - articles/pit-in-process-overview.md、同 .review.yaml
  - platforms/note/public/pit-in-process-overview.md、同 .review.yaml
  - social/posts/pit-in-process-overview.yaml、同 .review.yaml
  - images/pit-in-process/kv-overview.svg、kv-overview-square.svg(と各 .png・.png.json)
  - slides/pit-in-process/deck/p00.mjs、p01.mjs、reviews/fc/fcp-a.md、reviews/verify_p00.md、verify_p01.md
  - slides/pit-in-process-v2/deck/p02.mjs、deck.json、reviews/verify_p02.md
  - slides/pit-in-process-v3/deck.json
  - scripts/figures/render-svg.mjs(コメントのパスの例のみ)
  - docs/records/reviews/**(履歴)、.tmp/**(作業物)
  - zenn/ は publishing-hub の複製の関係にある(同じファイルが両方にある)。どちらが正本かは publishing-hub の CLAUDE.md で確かめる
- pit-crew/: 未初期化(ディレクトリは空)。`.gitmodules` の `update = none` のため、この調査では挙げられない。必要なら初期化の手順(CLAUDE.md の「ハーネスと評価基盤」)で取得してから調べる
- public/og-image.png: 一文を含まない(下の 3 を参照)

## 2. 全体像の絵を引く所

| ファイル:行 | 画像か mermaid か | 内容の要旨 |
| --- | --- | --- |
| src/content/docs/phase4-process-design/overview.md:25 | 画像 `../../../assets/figures/pit-in/kv-overview.png`(第1章 1.0。alt に内側ループと「人が触る 2 か所」) | 内側の速い AI 協調ループと外殻(事業判断の節目) |
| src/content/docs/phase4-process-design/overview.md:31-41 | mermaid(`graph LR`) | 周回ごと(仕様承認→AI 実装→自動検証→独立レビュー)から、区切りの理解の空白の棚卸し→出荷の判定(人)へ。**すでに棚卸しの層を含む** |
| src/content/docs/index.mdx:47 | 画像 `../../assets/figures/pit-in/kv-overview.png`(alt は overview.md:25 と別の文) | サイトの入口。同じ画像 |
| src/content/docs/index.mdx:55-65 | mermaid(overview.md:31-41 と同一) | 同上。**すでに棚卸しの層を含む** |
| zenn/articles/pit-in-process-overview.md:13 | 画像 `/images/pit-in-process/kv-overview.png`(zenn 側の複製) | 外部。zenn 側の kv-overview.svg は本体側と同内容(1行目の構図コメントが同じ) |
| zenn/social/posts/pit-in-process-overview.yaml:46、62 | 画像 kv-overview.png と kv-overview-square.png(サムネイルと SNS 添付) | 外部 |
| public/og-image.png と astro.config.mjs:73、81 | OGP の画像 | 羅針盤の写実イラスト(文字なし)。一文も全体像も焼き込まれていない。置き換え不要 |
| src/content/docs/index.mdx:6-7(hero.image) | `hero-compass.png`(羅針盤のアイコン) | 全体像ではない。置き換え不要 |

他の図(同じディレクトリ。全体像の「層」の候補ではあるが、全体像の絵そのものではない)
- fig-two-layer.png を lifecycle.md:23、fig-gates.png を gate-criteria.md:12、fig-roles.png を roles-responsibilities.md:19、fig-principles.png と fig-ratchet.png と human-ai-boundary.md:120(AI自律レベルの図。ファイル名は未確認)が引く
- fig-bandwidth・fig-start は zenn/images/pit-in-process/ にだけある(本体の assets/figures/pit-in/ には無い)

本体の kv-overview.png を引くのは overview.md:25 と index.mdx:47 の 2 か所だけ。他の ADR・README・template は引かない(README.md は画像を使わず、Zenn 記事へのリンクのみ)。

## 3. 画像に焼き込まれた文(Read で目視した)

| 画像 | 焼き込まれた文 | 生成し直しが要るか |
| --- | --- | --- |
| src/assets/figures/pit-in/kv-overview.png(ソース kv-overview.svg:30-32、36) | 「マシンは人間より速い。それでも、決められた場所では必ず人間が触る。」(左・3 行)、「速いループは AI と機械が回す。ループの中で人が触るのは、この 2 か所。」、題「ピットイン方式」「AI が実装する時代の開発プロセス」、環(AI 実装・自動検証・仕様承認(ここから始まる)・独立レビュー)、外殻の「企画承認」「ステージ移行」「リリース決裁」(事業判断の節目) | **要る**(一文の変更と、棚卸しの層を足すため)。SVG を直して `render-svg.mjs` で PNG とメタを再生成する。棚卸しは図に無い(現行の絵は「人が 2 か所」を強調している) |
| zenn/images/pit-in-process/kv-overview.png(.svg) | 本体と同じ文(kv-overview.svg:30-32、36 が同一) | 本体を変えるなら、zenn と publishing-hub の複製も再生成(外部。同じ SVG が複数の所にある) |
| zenn/images/pit-in-process/kv-overview-square.png(.svg:78-79、81) | 「マシンは人間より速い。」「それでも、決められた場所では必ず人間が触る。」「速いループは AI と機…」 | 同上(SNS 用の正方形) |
| public/og-image.png | 文字なし(羅針盤・歯車・人のアイコンのイラスト) | 要らない |
| fig-*.svg(本体 5 枚。fig-gates・principles・ratchet・roles・two-layer) | 一文の語(「人間より速い」「人が触る」「決められた場所」)を含まない(grep で確認) | 要らない。ただし全体像に層を足す際の整合のため、fig-two-layer(外殻と内側)は見直し候補 |
| zenn/images/pit-in-process/fig-bandwidth.svg:12 | 「人間の検証帯域が、最大の律速点になる」(一文の言い換えではない) | 要らない |

参考: kv-overview.svg の構図コメント(4 行目)に「人が触る 2 か所だけを丹のピットボックスとして外へ突出」とある。棚卸しの層を足すと「2 か所だけ」の前提が崩れる。丹は「人が触る場所にだけ」使う色(zenn/brand/tokens)。区切りの棚卸しが人の判定なら丹を使う、機械や AI による一覧づくりなら使わない、の判断が要る。

## 4. 検査が固定していないか

本体(scripts/・package.json・.github/・src/lib・src/components・src/data・test)
- 一文の要約の文字列を固定する検査は **無い**(「人間より速い」「必ず人間が触る」「決められた場所」を scripts/・test・.github/ 内で検索して 0 件)
- `scripts/check-figures-svg.mjs`(`npm run lint:figures`、`npm run check` に含まれる): src/assets/figures/**/*.svg の sha256 が `.png.json` の `sourceSha256` と一致すること(F3)、PNG の sha256 がメタと一致すること(F4)、最小の字の大きさが幅の 1/32 以上(F5)、.svg・.png・.png.json の 3 点がそろうこと(F1・F2)を検査する。**SVG を直したら PNG とメタを再生成しないと `npm run check` が落ちる**。画像のファイル名や alt、参照元は固定していない
- 画像の参照(kv-overview)を固定する検査は無い(scripts/・.github/ 内で 0 件)
- `src/data/impl-inventory.yaml:5385` が節見出し「人が触る場所」をキーにしている(`npm run impl:write` で再生成する台帳の入力)。節見出しを変えるときだけ関係する(一文の要約の変更では関係しない)
- scope-ledger・evidence-ledger・implementation-ledger の「人が触る場所」は自動生成。一文の要約の変更では関係しない
- textlint は本文の文体を検査する(一文の要約の新しい文もである調・ですます調の別に注意。箇条書きは体言止めまたである調)

template/
- template/scripts と template/test に、一文や画像を固定する検査は無い(検索して 0 件)
- template/README.md と template/CLAUDE.md の変更は、template を先に push すると本体の束の test:fields が落ちる(MEMORY の「template と本体の push は対で」)。今回は文言だけだが、対で扱う

zenn/
- zenn/test/lint/review.test.mjs:28-29 は逐語照合の関数の試験で、例文に同じ語を使うだけ。本文の一文を固定しない
- 各 `*.review.yaml` の `quote` / `source_quote` は正本(ADR-0027 や標準本文)の逐語引用で、`lint:review` 等が引用の実在を照合する。正本の一文を変えると、note・social・zenn の査読記録の C11 などが「正本に無い」状態になる。再査読か引用の更新が要る(外部のため本件では挙げるだけ)

未確認
- zenn/ 内と publishing-hub の検査スクリプトが、画像のファイル名(kv-overview.png)を固定しているかは詳しく見ていない(social/posts/*.yaml の `thumbnail` と `path` が参照している)
- pit-crew/ は未初期化のため調べていない
