# #478 段 2 本体の実装の記録(束 D22)

## 変えた所

- roles-responsibilities.md:272 要求事項8 を、裁定 §3.1 の文へ(確かめ方は 2.9 の所在を引き、交代の時に限らない。確かめる人の条件は本人と、本人へ理解を伝えた保持者のどちらでもない人)
- roles-responsibilities.md:296 表の後の箇条に §3.2 を追加
- lifecycle.md:382 2.9 の末尾(IMPL-0898 のマークの後、2.10 の前)に参照 1 文
- deliverable-templates.md:945 テンプレ5 節2 の注釈を同じ句へ。template-fields.yaml は変更なし(必須欄は注釈の句を持たない)
- debt-payback.md:64〜 節「区切りで理解を取り戻す」。中心は最終の出荷の前に返し切って閉じる期間(Mermaid 図 1)。「リスクが無い」とは言わない旨と、遅れの吸収枠と兼ねない旨を推奨の中で明示。「認知負債」との対応を SRC-0300 で 1 文。契約は SRC-1038。ADR 番号・Issue 番号は置いていない
- 根拠水準マーク EV-0468(期間と区切りの例。E1)・EV-0469(線引きと予告しない問い。E0、実験は補足に arXiv:2602.20206)。台帳は evidence:write で再生成
- improvement-cycle.md:40 四半期振り返りに項目 8 を 1 行
- adr/0292-restore-understanding-in-guide-not-obligation-holder-record-not-tied-to-handover.md 新設(index は自動一覧のため変更なし)。採らない案は 2.1・2.2・2.3・2.4 の全行と問い 1 の B・C

## 判断

- 項目 9: IMPL-0891(lifecycle.md)と IMPL-0066(deliverable-templates.md)の note に、確かめる人が本人へ理解を伝えた保持者でないことは機械で決まらず人が確かめる旨を足した。IMPL-0891 は check=judge のまま、note だけ。新しい IMPL は作らない。IMPL-0521・0284 は裁定 §0.2 のとおり変えない
- §3.2 の課さない旨と限界の開示は、実行主体の挙動を縛る規定でなく、実装マークは付けない(implementation-marking.md の対象外と判断)。scope:write で適用範囲の台帳に差分なし
- 手引きの例の値は暫定マーク(EV-0468)に載せた。本文(3.1〜3.3)に値は無い

## 通した検査

textlint(変更した全 md と ADR)、lint:evidence・lint:impl・lint:scope・lint:refs・lint:provisions・lint:dekimasu・lint:figures・lint:text・lint:sources・lint:citations・lint:tone、test:provisions・test:dekimasu はすべて 0。全量の npm run check は流していない。node_modules は主の作業ツリーへの junction(git 管理外)。降りていない IMPL-1113・1114(adopter)は既存で、本件と無関係。
