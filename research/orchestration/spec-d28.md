# 束 D28(#479: 週次のリンク切れ検出の棚卸し)

research/ の調査メモ・`.lycheeignore`・公開ページの URL の書き方の誤りだけを触る。template は触らない。方針は research/475-link-triage.md と同じ。4xx を 1 件ずつ確かめ、書き方の誤りは直し、消失・取得拒否は保存版を併記して .lycheeignore へ足す。5xx・接続失敗・タイムアウトは扱わない(件数だけ記録)。記録は research/479-link-triage.md。独立の突合を 1 回。npm run check のあと main へ rebase して push。#479 へコメントして閉じる。
