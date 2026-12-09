# #481 実装の記録(束 D24。2026-12-09)

## 変えたファイル(本体)

- src/content/docs/adr/0294-one-line-summary-two-layers-lap-and-checkpoint.md(新規)、adr/0027-process-name-pit-in.md(ステータスに「一部置き換え」の 1 段落だけ)
- src/content/docs/phase4-process-design/overview.md(1.0 の一文・説明段落の最小の言い直し・mermaid を周回と区切りの 2 層に描き直し)、src/content/docs/index.mdx(同じ 3 点)
- README.md、CLAUDE.md(一文と「プロセスの名称(ADR-0027・ADR-0294)」の見出し)
- src/assets/figures/pit-in/kv-overview.svg・.png・.png.json(再生成)

adr/index.md に ADR の一覧は無く、行は足していない。overview.md:19 と index.mdx・README の F1 の説明文(「決められた場所でだけ人の手」)は、比喩の説明として残した。

## コミット

- 本体: 51baf5a4(ADR)、568ac2c6(画像)、0a576a06(本文)、4f049a66(submodule の参照)
- template: fe1d6a0(main 上。README.md:7 と CLAUDE.md:5 の一文)
- zenn: b8dc60e(ブランチ d24-481-one-line-summary。AGENTS.md と CLAUDE.md が main への直接 push を禁じるため。PR で出す)

## 画像

- 再生成した: 本体 kv-overview(SVG の一文を 4 行に折り、補足の 2 行を下へ 42px 下げた)、zenn の kv-overview と kv-overview-square(同じ文)。描画は zenn/scripts/figures/render-svg.mjs(zenn/node_modules を publishing-hub の node_modules への junction とした。コミットしていない)。本体の PNG・メタは zenn の出力をコピーした(sha256 一致。lint:figures 通過)。目視で文字のはみ出しなし
- **再生成が要るが行わなかった**: 構図に区切りの層を足す描き直しは、所有者の画像基盤を待つ。図の構図は周回の層だけを描き、補足の「ループの中で人が触るのは、この 2 か所」はそのまま残る。mermaid は 2 層に描き直したが、画像と mermaid の構図は揃っていない
- 画像の alt は中身が変わらないので変えていない(overview.md:25、index.mdx:47、zenn 記事 13 行)

## zenn の再査読(push を止める理由)

check-review.mjs を流すと R2・R4 が 6 件落ちる。原稿の hash が変わり、記事と、正本を引く note・qiita・social の査読記録が古くなるため。再査読(別セッション。docs/self-review.md)が要る。
- zenn は push しない。PR を出す前に、記事の `.review.yaml` の再査読と、note・qiita・social の派生物の本文(旧い一文を持つ)の更新が要る
- zenn の note・qiita・social の本文は本件で変えていない(articles のみ)。旧い一文が残る

## 挙げるだけ(書き換えない)

- publishing-hub: inventory 1f の一覧(articles・platforms/note・social・images の kv-overview 系 SVG/PNG・slides・.review.yaml)
- pit-crew/: 未初期化で調べていない
- zenn 側の note/social の本文・.review.yaml の引用(上記)

## 検査

- lint:text 通過(ADR の である調 と助詞の重なりを直した)、lint:figures 通過(6 件)、lint:refs 通過、build 通過(440 ページ)
- template の検査は流していない(文言のみ。本体の template:kb に影響しない)。全量の check は未実行
