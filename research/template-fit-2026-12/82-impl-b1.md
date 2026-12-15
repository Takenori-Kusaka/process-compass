# 束 D30 束1 の実装の記録(不具合 1・2・3・8・9)

template のコミットは 5 本(main の先頭から順に 58947fa、772cd49、29a50af、a7cbd3d、3db2f2c)。push していない。bundle は `E:/Github/process-compass/tmp/d30/template-{audit,g5base,profile,brieftype,type}.bundle`(最後の template-type が全部を含む)。

## 不具合 1: audit の変数が Windows で展開されない(58947fa)

- 原因: `adapters/node.json:11` が `npm audit --audit-level=${PIT_IN_AUDIT_LEVEL:-high}` を持ち、`adapter.mjs` が `spawnSync(command, {shell:true})` で渡す。cmd.exe は `${VAR:-既定}` を展開しないので、npm が不正な値と警告して全重大度で失敗した。`adapters/python-uv.json:12` の `${RUNNER_TEMP:-/tmp}` も同じ形で、Windows で動かない。
- 直した所在: `scripts/gate/adapter.mjs`。重大度の算出を `command` の置換より前へ移し、`{auditLevel}`(medium は moderate)と `{tmp}`(RUNNER_TEMP か os.tmpdir)を `{root}` と同じ置換で直接置く。`adapters/node.json` と `adapters/python-uv.json` を置換語へ変えた。env の `PIT_IN_AUDIT_LEVEL` は残した(他に読む所は無い)。
- 試験: `scripts/gate/test-adapter.mjs` に、`print audit` が `--audit-level=high` で終わり `${` が残らない検査を足した。test-adapter は全件 ok。
- 確かめ: Windows(Git Bash 経由の node)で print の出力を確認した。npm audit の実機は走らせていない。
- 残した点: licenses コマンドの `"$PIT_IN_ALLOWED_LICENSES"`(node.json:12)も cmd.exe では展開されない。裁定の表に無いので手を付けていない(議長が判断する)。

## 不具合 2: g5-local が coverage-check へ --base を渡さない(772cd49)

- 原因: `scripts/gate/g5-local.mjs:92` が `node('coverage-check.mjs')` で引数なし。CI は `gate-g5.yml:303-312` で PR は `origin/<基底>`、push は直前、それ以外は `HEAD^` を渡す。
- 直し: `node('coverage-check.mjs', '--base', base ?? 'HEAD^')`。`--base` があればそれ、無ければ CI の既定の分岐と同じ `HEAD^`。
- 試験: test-adapter.mjs に、g5-local が `--base` を渡す静的な検査を足した。
- 確かめ: `g5-local.mjs --no-install --base origin/main` が rc=0(この見本は構成が未設定のため coverage-check は「実施しない」)。製品のコードがある場合の実走は未確認で、試走 04 の再現(`--base main` を渡したのに解決できないと出る現象)は直しの読みで確かめた。
- 残した点: `--base` が無いときの `HEAD^` は、最初のコミットだけの履歴では解決できず、coverage-check が起点を解決できないと出す。

## 不具合 3: PROCESS-PROFILE の「5つの質問」(29a50af)

- 原因: `PROCESS-PROFILE.md:13`(静的な文書。生成元のスクリプトにこの文は無く、grep で他に無いことを確認した)。
- 直し: 「次の質問に答えると、…」へ。数を書かない。
- 残した点: 同じファイルの表(A〜E の 5 行)は実際の問いの一部だけを載せているのに、全部に読める。数を書いていないので食い違いではないが、足りない問いを載せるか表を例と明示するかは、裁定の外なので触っていない。

## 不具合 8: q-product-type が無いと revenue の企画書を置く(a7cbd3d)

- 原因: `scripts/init/generate-profile.mjs:7081` の `answers['q-product-type'] || 'revenue'`。grep では、この鍵を問う所はスクリプトにも知識ベースにも無い(5551 行に消さない例外があるだけ)。
- 直し: 既定値をやめた。回答に無い、または対応する `profiles/<型>/` が無いときは、様式を替えず(今の `templates/06-project-brief.md` のまま)、`[プロセス構成] 案件タイプ(q-product-type)が回答にありません。… 替える場合は回答に q-product-type を書いて、もう一度 … を実行してください` を表示する。後段で消えるのではなく、出荷時の汎用の様式が残り、初期化の出力に理由が出る。
- 確かめ: `test-init-g5.mjs` が全件通った(NG 0、終了 0)。
- 残した点: 型を問う問いが無いので、常にこの分岐へ入る。`profiles/*/templates/06-project-brief.md` は、回答に鍵を手で書かない限り使われない。型を問うか、profiles を外すかは裁定の外(議長が判断する)。

## 不具合 9: package.json に type が無い(3db2f2c)

- 原因: `generate-profile.mjs` の `scaffoldStack('node')`(約 4875 行)が作る package.json に `type` が無い。
- 直し: `type: 'module'` を置く(理由のコメントを 1 行)。既存の package.json は書き換えない(`put` が既存を保つ)ので、新しく作る基盤にだけ効く。template のスクリプトは .mjs で、.cjs も影響を受けない。tests/README が示す `*.test.js` と `*.test.mjs` は、ES モジュールとして読まれる。CommonJS の .js を書く採用者は commonjs へ替えるか .cjs にする(コメントに書いた)。
- 試験: `test-scaffold-todo.mjs` に type の検査を足した(7/7)。
- 確かめ: Node 26 では警告が再現せず(型の推定の警告は出ない)、試走の Node 22 での警告の消失は実走で確かめていない。

## #34・#49 の受け入れ条件(閉じない)

- #34(OPEN)
  - 条件1(test:fields が通る): `scripts/check-template-fields.mjs` が通った(13 様式 281 欄)。`test:fields` の後半は node_modules の不足で走らせていない。04-gate-record.md には 3 節(機械が確認した項目・判定に持ち込まないもの・再判定の場合)がある。
  - 条件2(check-process-rules が Windows で exit 0): 実行して exit 0。満たす。
  - 条件3(承認欄をゲートごとに分ける): `templates/01-feature-spec.md` には「## 承認」の節が無く、G-2・G-4 の 1 表は残っていない。判定記録を正本にした形で、Issue の指定の表ではない。条件の趣旨(1 回の記入で未判定のゲートまで通過に見えない)は満たすと読む。
  - 判断: 閉じてよい。ただし test:fields の完走は議長が確かめること。
- #49(OPEN)
  - `implement/SKILL.md` §5(120-126 行)は、3 本ではなく `g5-local.mjs --no-install`(CI と同じ範囲)と案内している。
  - 今回の直し(audit・--base)で、Windows の手元でも g5-local が CI と同じ起点と重大度で動く。満たす。
  - 「手元が緑でも CI は緑と限らない」の記述の有無は、本文の 126 行の続きで確認していない。製品のコードがある案件で g5-local の実走は未確認。
  - 判断: 条件はおおむね満たすが、実走が未確認のため、議長が判断する。

## 本体の側

`src/content/docs` と `src/data` を grep したが、この直しと食い違う実装マークの note も記述も無かった(ci-gates.md の `npm audit --audit-level=high` は例示)。本体のコードは変えていない。作業ツリーの `template` のポインタは進めていない。
