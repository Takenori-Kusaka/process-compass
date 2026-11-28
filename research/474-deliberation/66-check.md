# 束 D9 の全量の検査(push の前に 1 回)

2026-11-29。対象は 97483c29(第 1 の件・#458・#463 の直しを含む先端)。

| 環境 | 結果 |
|---|---|
| WSL・node 26・LF の写し・通常 | `npm run check` 終了コード 0(template の試験の束は 331 行の ok、FAIL 0) |
| WSL・node 26・LF の写し・TZ=UTC | 同じく終了コード 0 |
| Windows の作業ツリー(CRLF。途中の木) | `scripts/gate/test-g5-aggregate.mjs` の 61 件のうち 6 件が期待と合わず、終了コード 1。template は変えておらず、ワークフローの定義を文字列で書き換える試験が CRLF の写しで合わないための、環境の差である。LF の写しでは通る |

閉じる前の確認: `npm run impl:issues -- --issue 466,361,452,458` は 0 件(終了コード 0)。
