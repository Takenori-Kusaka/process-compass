# 実装 4a: 体制の文書 D-0 の承認者の氏名・日付の欄(問 2 の案 D、D-0 だけ)

template コミット 31ecc3f(bundle: `E:/Github/process-compass/tmp/474/d19-tpl.bundle`)。本体(`src/`・`scripts/regress/`)は未コミット(議長が行う)。

## 変えたもの
- 様式 `templates/00-d0-governance.md`: frontmatter の approver・approved_at、節11 の承認者・承認日の行をなくし「承認の記録の所在」の行へ。節11 の冒頭に「体制から確かめるのは誰が承認する役割かまで。実際に誰が承認したかは所在の先にあり、検査は読まない」を置いた。`profiles/*/` に D-0 の写しは無い。新しい名前の欄は足していない(「承認の記録の所在」は標準の様式の名)
- `check-d0.mjs`: 所在が空(様式の説明のまま含む)なら失敗。決定者の席の責任者が未記入・AI の名義・名簿外・担い手と同じなら失敗(`nameProblems`)。仮の文で通る穴を塞いだ。出力に「体制から確かめたのは承認する役割まで」の文(失敗時にも出す)
- `check-g1.mjs`: D-0 の日付は構成 `changeLog` の最後の日付。changeLog が空で旧い approved_at を持てばそれを読む。どちらも無ければ従来の「確認できない」
- `generate-profile.mjs`: 新しい様式には approver・approved_at を書かない。旧い様式(その行を持つ D-0)は従来どおり更新し、標準出力に移行の手順を出す。last_change_decided_by の行が無い D-0 は version の次へ足す
- 旧い様式の扱い: 所在が無く approver・approved_at が記入済みなら注意(直し方つき)にとどめる。approver が空・仮の文なら失敗(従来どおり)。approver が席の責任者と違う場合は従来どおり(last_change_decided_by あり=失敗、なし=注意)。旧い様式で席が未記入・AI 名義なら注意(新しい様式は失敗)。移行は人が行う(/process-change は行を消さない)。手引き `process-change/reference/input.md`・`artifact/artifacts/00-d0-governance.md`・README 節25 に書いた
- 本体: `template-fields.yaml` に「承認の記録の所在」を追加(`test:fields` 通過)。IMPL-1047 を state=delivered・check=machine・test=test-d0-approval.mjs へ。IMPL-0782・IMPL-0679・IMPL-0884 の note を実態へ。`impl:write`・`lint:impl`・`lint:refs`・textlint 通過。IMPL-0453(テンプレ9)は触っていない(4b の範囲)

## 承認の検査を弱めない確かめ(実行した)
新しい試験 `template/scripts/gate/test-d0-approval.mjs`(13 場面、全通過。gate-g5.yml へ追加)と `test-brief-estimates.mjs`(27 場面、全通過)。
- (a) 決定者の席の責任者が空 → 失敗 / AI の名義(Claude)→ 失敗 / 名簿外 → 失敗 / 名簿の人 → 問題を出さない
- (b) 所在が様式の説明のまま・空欄 → 失敗 / 記入済み → 通る
- (c) 旧い様式: approver が席の責任者と違い last_change_decided_by あり → 失敗、なし → 注意(従来どおり)。一致し所在なし → 失敗にせず直し方。approver・approved_at 空 → 失敗
- (d) G-1 の順序: 新しい様式で changeLog の最後の日付が節16 の判定日より後 → 「立ち上げの順序が逆です」を検出。前なら通る。changeLog が空 → 「確認できない」。旧い様式の場面(approved_at)も残した
- 本体の回帰(WSL・node 26): v3(110 場面、K65/J を書き換え)ほか、acquire・cl-judgment・clock 以外の d0() を使う suite と stages・t288・t288b・s5-init-pr・performer-account・verify-n・r3-*・trial・new・scenarios・name-confirmation・replay・v3b・tz・matrix-sweep・mixed-change-point・self-decision が通った
- 注意: 本作業ツリーの template は CRLF の混在で、r3-*・t288・t288b・trial は変更の前から「置き換えが空振り」で落ちる(引き継ぎ文書の表の LF 前提。私の変更と無関係)。LF へ正規化した複製(`--template`)で流して通した

## 回帰の書き換え(場面が守っていた決定)
- K65/J(#288 第5巡 J)の決定は「変化点の決定者の氏名で承認者を上書きしない。承認者は決定者の席の責任者」。新しい様式では (1) approver・approved_at の行が無く、承認権限者は構成の事業決裁者の席の責任者(任命権者でも決定者でもない)、last_change_decided_by は任命権者、所在の行がある (2) D-0 の検査が席から読んで通る (3) 決定を要しない変化点でも approver の行を書かない、を守る。**旧い様式の場面を新設**(approver 行を足した D-0 が、変化点で席の責任者・変化点の日付へ更新され、決定者の氏名で上書きされない。移行の手順が出る)。`changed`/`inputs` の識別は `ADR-0288 決定6`(lint:refs が決定番号を要する。ADR への追記と番号の確定は議長)
- acquire の「全検査」: 決定者の席が空のとき D-0 の検査が「席の責任者を読めない」でも落ちるようになった(穴を塞いだ結果)ので、期待を広げ `changed` に記録
- 場面の宣言 `expected/scenes/v3.txt` を更新。ほかの fixture(lib・lib288・lib-r3・stages・t288・s5-init-pr・performer-account・verify-n)は approver・approved_at の置換を所在の置換へ

## 前より狭くなる確かめ(洗い出し)
1. 文書に書かれた承認者の氏名と席の責任者の一致の突合(申告の整合)が、新しい様式では無くなる(欄が無いので恒真)。旧い様式にだけ残る
2. D-0 の日付が「人が書いた承認日」から「構成の changeLog の最後の日付(版を定めた変化点の日。初版は init の日)」へ。初版では init の日が最も早いので、「D-0 承認 ≤ 節16 判定日」の順序は実質ほぼ恒真になり、承認日が判定日より後だった誤りを初版では検出できない。変化点を経た版では従来と同じ強さ
3. 承認の記録の所在の先の実在・版の一致・承認者本人かは確かめない(従来も申告の存在だけで、強さは同じ。出力と様式に明記)
4. 版を上げても所在は人が書き換えるまで古いまま。旧い所在が新しい版を指さないことは機械で見えない(従来は approved_at が機械で更新され、実態の承認とは無関係だった)
5. 旧い様式の移行期間は、所在が無くても注意で通る(突然失敗させないため)。旧い様式のまま放置できる穴で、期限を設けていない

## 強まる点
決定者の席が空のまま仮の文(「…未記入」)で承認の欄が通る穴を塞いだ。席の責任者の AI 名義・名簿外・担い手同名を D-0 の検査が直接見る。

## 体制から読めない所
D-0 の中に、新しい欄で埋めるべき所は見つからなかった。所在の先の記録(会社の記録)は体制に無いので読まない(明記)。

## 気づいた点(範囲外)
- `next.mjs` の文言「人が決める欄(承認者・決定者・閾値)」を「承認の記録の所在・…」へ直した
- 標準の本文の D-0 節(`deliverable-templates.md` の D-0 の様式)には approver の記述は無く、変更していない
- template 作業ツリーの CRLF 混在(上記)。回帰の前提を壊すため、議長が正規化を確認されたい
