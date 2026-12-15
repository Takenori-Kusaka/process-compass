# 道具 B: Inspect AI(評価・採点。2026-12-03 時点)

働きが A(行動の制約)と違う例として選んだ。評価・採点の道具。公開の文書の所在と、言っていること・言っていないことだけを書く。評価は交えない。
出典: SRC-1007(https://inspect.aisi.org.uk/ 、scorers の頁、approval の頁)。要約つきの取得で読んだ。原文の全体は読んでいない。開発は UK AI Security Institute と Meridian Labs。

## 文書の所在(取得した範囲)

- トップ: https://inspect.aisi.org.uk/
- 採点: https://inspect.aisi.org.uk/scorers.html (モデル採点は別頁 model-graded.html に委ねる。そちらは読んでいない)
- ツールの承認: https://inspect.aisi.org.uk/approval.html
- 目次に挙がる節: Tasks・Datasets・Solvers・Scorers、Standard/Custom Scorers、Model Grading、Scoring Metrics、Agents、Tool Approval、Sandboxing、Eval Sets、Handling Errors、Setting Limits、Log Files、Scanners、Approvers、Hooks

## 文書が言っていること

- **何か**: LLM 評価の枠組み。評価は Task で、3 つを組む。
  - データセット(典型は `input` と `target` の列)
  - ソルバー(1 回の `generate()` から、道具を多段に使う完全なエージェントまで)
  - スコアラー(文字列の比較・モデル採点・独自の方式)
- **入力**: データセット、評価するモデルまたはエージェント(外部のエージェントとして Claude Code・Codex CLI・Gemini CLI を挙げる)、採点の方式。
- **返すもの**: ログ(`inspect view` で個々の記録を見る)と採点。スコアラーは output を target に照らして `CORRECT` / `INCORRECT`(と任意の `reason`)を返し、指標(`accuracy`・`stderr`、または `mean`・`stderr`)へ集計する。誤りは既定の指標に 0.0 を寄与する(SRC-1007)。
- **モデル採点**: `model_graded_qa()` は、別のモデルが出力を、`target` に書いた採点の指針に照らして評価する。`model_graded_fact()` は、出力が `target` の事実を含むかだけを見る。採点の指示文の既定は変えられる(SRC-1007)。
- **種類**: コーディング・エージェント課題・推論・知識・振る舞い・マルチモーダル。200 超の既製の評価を同梱する。
- **隔離**: 信頼できないモデルのコードを、Docker・Kubernetes・Modal・Proxmox・Vagrant などで動かす仕組みを持つ。
- **ツールの承認**(別の働き。評価の途中の行動の制約): 方針で、モデルが求めたツール呼び出しを、承認・拒否・上申・修正・終了にする。承認者は人(`human`)・自動(`auto`)・自作。方針に当たらない呼び出しは拒否される。

## 文書が言っていないこと(取得した範囲)

- スコアラーの頁は、モデル採点の採点者の信頼度、偏り、費用を書いていない。別の頁へ委ねている。
- 採点者の選び方を書いていない(同頁)。
- 採点が人の判断とどれだけ一致するかの測定は載せていない(取得した範囲)。
- 評価の結果が、実運用での挙動を予測することは書いていない。
- 承認の方針が止められない呼び出しがあると、承認の頁が書いている。
  - プロバイダー側で動く道具(ネイティブの web 検索、コード実行)は、承認の方針が見ない。
  - 方針が有効な間、リモートの MCP サーバーを通る生成は、エラーになる。
  - 人の承認者は、修正を返せない。
- 限界の節(Running の Setting Limits など)の本文は読んでいない。

## 未確認

- model-graded.html、Scanners、Hooks、Log Files の本文。
- 採点の既定の指示文の中身。
- 版と日付(取得した頁に版の表示は無かった)。
