# 第7章・第1章の分け直しの読み直し(#474 まとまり B)

2頁の全件(第1章 13 件、第7章 51 件)を、本文の義務の文で読み直した。型1 は経路・手段の選択と、報告・通知の行為。型2 は、降りていない規定のうち記録の値・存在・日付で出力が決まるもの。

## overview

| 番号 | 前 | 後 | 理由 |
| --- | --- | --- | --- |
| IMPL-1095 | judge | machine | 型2。節ごとの行・3値・所在・句の有無は、宣言と記録から決まる。undelivered |
| IMPL-1096 | judge | machine | 型2。未達の名は構成の値、一覧の所在は存在で決まる。undelivered |
| IMPL-0309 | judge | machine | 型2。件数の起点と空白の期間は、記録の日付で決まる。undelivered |

変えた件数は 3。読み直しの後は manual 6、judge 4、machine 3(計 13)。

## exception-escalation

| 番号 | 前 | 後 | 理由 |
| --- | --- | --- | --- |
| IMPL-0575 | judge | manual | 期限超過と期限の書き換えは台帳の日付と履歴で決まり、基準に照らして読む確認でない。delivered で試験の対を名指していない |
| IMPL-0602 | judge | manual | 型1。例外承認の経路を使うかの選択 |
| IMPL-0603 | judge | manual | 型1。例外承認の手続を何に用いるかの選択 |
| IMPL-0604 | judge | manual | 型1。経路の選択 |
| IMPL-0611 | judge | manual | 本文の義務は上限の合意と記録。合意は人の決断で、混ざるので manual |
| IMPL-0616 | judge | manual | 型1。報告する行為。レポートの中身は IMPL-0618 が持つ |
| IMPL-0668 | judge | manual | 型1。3事項の1つが通知する行為で、混ざるので manual |
| IMPL-0380 | judge | manual | 主な義務は SG で判定しないこと。引き継ぎの記録と混ざるので manual |
| IMPL-0625 | judge | manual | 回収済みと未回収の区別は状態の閉じた値で決まる。delivered で試験の対を名指していない |
| IMPL-0629 | judge | manual | 枠を定める決断と、補充しない行為 |

変えた件数は 10。読み直しの後は manual 33、judge 12、machine 6(計 51)。

## 見て変えなかった境目

- IMPL-0569・0570: 報告の行為でなく、消化率の分母と未測定をどう書くかの定め。judge のまま
- IMPL-0605・0675・0676: 記録に何を書くかの定め。judge のまま
- IMPL-0573: 併記の定めだが delivered のため型2 に当たらない。表明の文に句があるかを読む。judge のまま
- IMPL-0615・0619・0370・0627・0666・1043: undelivered で、値の比較・記録の存在で決まる。machine のまま
- IMPL-0499・1018: 入力が会計の外の事実。manual のまま
