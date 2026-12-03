# 束 D16 A-2・A-4 実装の記録(2026-12-03。実装の担当)

裁定 `20-ruling-a.md` §2・§3 と、反対の委員 `17-a-opposition.md`、議長の追加の指示(所有者の回答 `41-owner-answers.md`)に従った。コミットしていない。台帳の再生成は流していない。

## 所有者の回答による変更(議長の指示)

- 3.9.4(IMPL-0707)は引かなかった。7.6 品質の側の既定値 10% と EV-0196 は元のまま(一度引いたが、同じ作業の中で元へ戻した)
- IMPL-0833 は触っていない
- IMPL-1017・0400 は触っていない
- IMPL-0718(と連れの 1024)と IMPL-0969 は、定めごとは引かず、目的を残す文に直した(下)

## 直したファイルと節

| ファイル | 節・所在 | 内容 |
|---|---|---|
| `phase4-process-design/tailoring-guide.md` | 社会実装の段階の調整(IMPL-1045) | マークを `plan=adopter decision=ADR-0284` へ。本文は変えない。「保護するパス」3 か所(208・217・919 付近) |
| `phase4-process-design/exception-escalation.md` | 7.6 | 値の表(予算・スコープ・日程)と、着手決裁前の累計消費の表を引き、区分の文と「段階1〜3 の閾値は組織が定める値」を残した。EV-0195 の対象と本文から値の列挙を引いた。IMPL-0615 の note から参考の値を除いた。7.7 の 1 文(IMPL-0969)を直した |
| `phase4-process-design/roles-responsibilities.md` | 3.7.5 | 箇条 2 を引き、箇条 1・3 を残した。IMPL-0665 の note から箇条 2 の部分を除き残した |
| 同上 | 3.12.6(IMPL-0715) | 周期(四半期ごと)の指定を引いた。「把握の間隔は、提供者の通知から退役までの猶予に照らして組織が決める」 |
| 同上 | 3.12.8 要求事項5・3.12.9(IMPL-0718) | 予告・猶予の固定の手順を引き、「既存の案件が一斉に止まる事態を避ける」を残した。予告の仕方・猶予の長さ・反映の順序は組織が決める。IMPL-1024 は変えていない |
| 同上 | 3.11.4(IMPL-0145) | マークを引いた(本文の「候補の見つけ方は定めない」と合う)。EV-0343 は D17 まで残す(反対の委員 §2.4) |
| 同上 | IMPL-0468 | 項 5 の形へ |
| `phase4-process-design/human-ai-boundary.md` | 5.5.4 | 表の直後に「保護するパス」の定義の箇条を足した(宣言した集合を先に、由来を後に)。IMPL-0690 の note の「条件5(保護するパスに触れない)」と、基準が割れて見えるという 2 文の削除。894 行の語。IMPL-0026・0235・0464・1063 を項 5 の形へ |
| `phase4-process-design/gate-criteria.md` | G-6 の宣言範囲・IMPL-0267 の note・表の行(1453・1490・1644 付近) | 「保護するパス」へ。IMPL-0460 を項 5 の形へ |
| `phase4-process-design/assurance-case.md` | 数えない承認の行(840 付近)・H.4 の IMPL-0492 | 語を改めた。IMPL-0492 は `plan=adopter decision=ADR-0284` へ |
| `phase4-process-design/overview.md` | IMPL-1096 | `plan=adopter decision=ADR-0284` へ |
| `phase4-process-design/adoption-guide.md` | 112・414 付近 | 「保護するパス」へ |
| `phase4-process-design/deliverable-templates.md` | 1024 付近 | 「組織が定める値を書く」へ(参考の値の語を除いた) |
| `phase5-implementation/ci-gates.md`・`template-repository.md` | 554・1001・1033 / 608・634・721・875・1001・1022 付近 | 「保護するパス」へ |
| `phase5-implementation/company-rules-and-tools.md` | 説明・導入文・領域 | 領域「範囲と進捗の計画」「変更の大きさの数え方」を「企画」の後に足した(問い 3 は反対の委員 §2.5 の直し。2 領域で非空行 22 行)。「会議での判定」の「問わない」に「報告のみの議題の扱い」を足した。「導入の手順」に IMPL-0718 の問いを 1 行、「予算と中止」に IMPL-0969 の問いを 1 行足した。EV-0412 に「当てはめを試していません」の 1 文 |
| `src/data/impl-inventory.yaml` | 試行前チェックリストの鍵・3.7.5・3.11.4 | 1045 の note、3.7.5 の note(議題の限定は列挙外の事項だけ)、3.11.4 の 0145 を外し要求事項4 を not-imposed に |
| `src/data/impl-targets.yaml` | trial-checklist・committee-operation・deprecation-inventory の description | 1045・0665・0715 に合わせた |

## マークの番号

- 足した: なし(新しい種類・様式・EV は作っていない。EV-0460 番台は使っていない)
- 引いた: IMPL-0145
- 直した(予定を外し `delivered check=manual`。note の先頭に「実機で未確認」。倒れる側を note に残した): IMPL-0026・0235・0460・0464・0468・1063・1064。0464 は先頭が「実機で未確認(フォークの PR・プロンプトの注入への耐性。秘密情報に届きうる)」で、確かめる者に「フォークを許す前に」を足した
- 直した(採用者が実装する表示 `plan=adopter decision=ADR-0284`): IMPL-1045・0492・1096
- note または本文の直し: IMPL-0615・0665・0690・0715・0718・0969
- 変えていない: 0707・0833・1017・0400・1024・0368・0613・0614・1018

`issue=474` のマークは本文に 0 件(`npm run impl:issues -- --issue 474` が通る)。

## 「保護するパス」へ置換した所在

adoption-guide 112・414、assurance-case 840、gate-criteria 1453・1490・1644、human-ai-boundary 721(IMPL-0690)・894・新しい定義の箇条(5.5.4 の表の直後)、tailoring-guide 208・217・919、ci-gates 554・1001・1033、template-repository 608・634・721・875・1001・1022。計画の層の「確約範囲」と、5.5.4 条件5 の表(human-ai-boundary 695・tailoring-guide 398)は変えていない。

## 置き換える ADR の決定(ADR-0284 に書く)

- ADR-0265 決定2・7 と「影響」の IMPL-1045 の文(見本の行から採用者が決める置き場へ)
- ADR-0097 決定3 の「7.6 の参考の値は残す」と表の「(参考の値)」、採らなかった案「7.6 の参考の値を消す」。ADR-0095 決定3 の閾値(15%・25%)
- ADR-0175 の IMPL-0665 の行のうち箇条 2 の部分(IMPL-0707 の行は置き換えない)
- ADR-0184 の IMPL-0715 の周期、IMPL-0718 の予告と猶予の手順
- ADR-0283 の決定6 末尾(「確約範囲」の語を分けた)と、決定5 の「変更の大きさ・範囲と進捗には指針の領域を足していない」
- ADR-0278 決定8 の IMPL-1096 の予定の文。ADR-0126 決定6 の「実機で確かめるまで scheduled」。#339 の裁定(0026・0235 を降りていない扱いとした)を置き換える
- 7.6 の値を引く理由を ADR-0284 に書く。ADR-0097 が値を残した理由(比率は規模に依らない)は、所有者の線(目安は 1 組だけ)に劣後する

## やり残し・迷った点

1. `template/` の `scripts/gate/enforcement-inventory.mjs` と `test-enforcement-inventory.mjs` が IMPL-0145 を引く。マークを引いたので、`npm run lint:impl` がこの 2 か所で落ちる。template に触れない約束なので直していない(D17 か、仕上げの担当)。降ろし先 `enforcement-inventory`(`impl-targets.yaml`)は残した
2. template の 7.6 前提の 6 か所(`06-project-brief.md` と profiles の 3 写し、`.claude/skills/artifact/artifacts/06-project-brief.md`、`scripts/gate/brief-thresholds.mjs`)と、「確約範囲」の template の約 50 か所・試験・`rules-quality.yaml:18`・`template/README.md` 194・246・272・546 は、指示により触っていない。起案・反対の委員の想定とずれるので仕上げの担当が判断してほしい
3. `lint:impl` はほかに、A-1 の作業中の節(5.6.2・7.9・H.6)の登録簿の食い違いで落ちている。A-1 側で解消される見込み
4. 台帳(`impl:write`・`evidence:write`・`scope:write`・`template:kb`)は未再生成。実装台帳は最新でないと検査が示している
5. 3.7.2 の追跡(`IMPL-0665` を残したので、起案の「0656 へ付け替え」は不要になった)。inventory の 3.7.5 は、元から IMPL-0656 を参照する note を持つ
6. 7.6 の値の表を引いたので、overview 1.7 の一般の「参考の値」の記述は変えていない(7.6 だけの記述ではない)
7. 3.12.9 の「セキュリティ上の重大な事象は猶予を要しない」を、固定の手順として引いた。安全の定めに当たらないかを突合で見てほしい
8. EV-0343(見本の棚卸しの道具の前提)は、D17 が道具を外すまで残す(反対の委員 §2.4)
