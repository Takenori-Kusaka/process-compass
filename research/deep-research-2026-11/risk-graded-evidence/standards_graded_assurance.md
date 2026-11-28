# 規格・規制はリスクに応じて根拠(証拠・保証)の厚みを変えるか(graded approach、2026-11 時点)

- 調査日: 2026-11-28(取得日はすべて同日。各出典の発行日は行内に記す)
- 読みの区分: **[一次]** = 規格・規制当局の本文、公式プレビュー、公開の注釈版。**[非公式の写し]** = 規格本文と見られるが配布元が公式でない。**[二次]** = 解説・ベンダー・実務家・百科事典。**[未読]** = 本文が有償で、二次の要約だけを見た
- 逐語の引用は 15 語未満に切っている。引用符の中は原文の一部で、条項の全文ではない
- 既存の内部メモに既出の事項は繰り返さない。既出: ISO 26262-2 表1 の I0〜I3、IEC 61508-1 表4・5 の独立性、FDA 市販前申請ガイダンスの Basic/Enhanced、DO-178C の DAL の割当主体、ツール認定(TCL/TQL/T1〜T3)、EN 50716 の Basic Integrity(`research/373-deliberation/survey-373-2-external.md`、`tmp/deep-research/research_notes/AIレビューの位置付け 2026年11月/standards_and_regulation.md`)
- 既存メモの食い違いを 1 件解いた: FDA の Computer Software Assurance の最終ガイダンスは **2025-09-24 に発行、2026-02-03 に差し替え**(両方とも正しい。後者が前者に取って代わった)。下の FDA の項を参照

## 安全度水準の枠組み(SIL・ASIL・DAL・IEC 62304 のクラス・EN 50128/50716)では、水準が上がると求める根拠はどう増えるか

### Takeaway
調べた 5 つの枠組みはすべて、水準が上がるほど(a)満たすべき目的・活動の数、(b)技法の推奨の強さ、(c)独立した確認の数、の 3 つを段階的に増やします。増やし方は「目的の数を表で固定」(DO-178C)、「技法ごとに推奨の強さを表で示し、外すなら理由を書かせる」(ISO 26262・IEC 61508・EN 50128)、「活動そのものをクラスで足す」(IEC 62304)の 3 型です。

### Cited Findings

**DO-178C(航空、2011-12 発行)**
- [二次] 水準ごとの目的の数は A=71、B=69、C=62、D=26、E=0。うち独立性を伴う目的は A=30、B=18、C=5、D=2、E=0 — [Wikipedia: DO-178C](https://en.wikipedia.org/wiki/DO-178C)、[Ansys](https://ansys.synopsys.com/simulation-topics/what-is-do-178c)
- [二次・食い違い] 独立性を伴う目的の数は出典で揺れる(A は 30〜33、B は 18〜21、C は 5〜8)。原本の附属書 A で確かめるよう促す解説がある — [KomAInu](https://komainu-ai.com/do-178c)
- [二次] 独立性を伴う目的は、検証する者が対象の作成者であってはならない、という意味 — [Wikipedia: DO-178C](https://en.wikipedia.org/wiki/DO-178C)
- [二次] 構造カバレッジも段になる。A は文+判定+MC/DC(さらにソースへ追跡できないオブジェクトコードの検証)、B は文+判定、C は文。D は構造カバレッジを求めない — [KomAInu](https://komainu-ai.com/do-178c)
- [二次] 71 の目的のうち 43 が検証に関するもの。水準が下がると満たすべき目的が減る — [Rapita Systems](https://www.rapitasystems.com/do178)

**ISO 26262:2018(自動車)**
- [一次・公式プレビュー] 技法の表の読み方(ISO 26262-8:2018 4.2。各部に共通の記述): "++" は当該 ASIL で強く推奨、"+" は推奨、"o" は推奨も非推奨もなし。連番の項目は該当するものを全部適用、英字付きの項目は代替 — [ISO 26262-8:2018 preview (iteh)](https://cdn.standards.iteh.ai/samples/68390/8b6b8ddbf06b436e8ac60f72f63c17d9/ISO-26262-8-2018.pdf)
- [一次・公式プレビュー] 選んだ技法の組合せ(単一の技法でも)が要求を満たすという理由を示すことを求める("A rationale shall be given")。注記は、表に載る技法に基づく理由で足りるとする — [同上](https://cdn.standards.iteh.ai/samples/68390/8b6b8ddbf06b436e8ac60f72f63c17d9/ISO-26262-8-2018.pdf)
- [二次] ISO 26262-6:2018 の表9(構造カバレッジ)は、ASIL が上がるほど求めるカバレッジの種類が厳しくなる — [LDRA](https://ldra.com/iso-26262)

**IEC 61508(汎用、第2版 2010)**
- [二次] 第3部の附属書 A(規定)は、段階ごとの技法を SIL 別に HR(強く推奨)・R(推奨)・NR(非推奨)・推奨なしで示す。HR の技法を使わないなら、文書にした理由が要る — [spilma](https://www.spilma.com/en/guides/iec-61508-functional-safety-sil)
- [二次] 系統的能力(systematic capability)は、SIL が上がるほど技法の有効性の水準を上げて立証する。評価者は選定と適用をレビューし、達成した安全度を主観的に判断する — [I&E Systems (2024-07)](https://www.iesystems.com.au/uploads/2024/07/Architectural-constraints-and-proven-in-use-.pdf)
- [二次] 第1部の表5 は、SIL 4 で独立した組織を求め、SIL 3 では独立した部門か組織(新規性・複雑さなどで決まる) — [spilma](https://www.spilma.com/en/guides/iec-61508-functional-safety-sil)

**EN 50128:2011 / EN 50716:2023(鉄道)**
- [二次] 附属書 A(規定)の記号は 5 段。M は必須。HR は使わないなら代替を使う理由を説明。R は推奨。NR は使うなら理由を説明 — [AdaCore](https://learn.adacore.com/booklets/adacore-technologies-for-railway-software/chapters/cenelec.html)
- [二次] 例: 表 A.12 の 1(コーディング標準)は SIL 3・4 で M、SIL 0〜2 で HR — [Perforce](https://www.perforce.com/blog/qac/what-is-en-50128)
- [二次] 例: 文のカバレッジは SIL 0 で R、SIL 1〜4 で HR。分岐・複合条件・データフロー・パスは SIL 1・2 で R、SIL 3・4 で HR — [Verifysoft](https://www.verifysoft.com/en_EN_50128_Software_for_Railway_Control_and_Protection_Systems.html)
- [二次] EN 50716:2023 は EN 50128 と EN 50657 を置き換えた。食い違う国内規格の廃止期限は 2026-10-30 — [spilma](https://www.spilma.com/en/guides/iec-61508-functional-safety-sil)

**IEC 62304:2006+A1:2015(医療機器ソフトウェア)**
- [二次] クラス A は中核(計画・要求・システム試験・リリース・保守・リスク・構成管理・問題解決)。クラス B はアーキテクチャ(5.3)・ユニット検証(5.5)・結合試験(5.6)を足す。クラス C はユニットごとの詳細設計(5.4)と追加のユニット受入基準(5.5.4)を足す — [Matrix One](https://matrixone.health/blog/iec-62304-compliance-for-medical-device-software-a-practical-guide)
- [二次] 2015 年の Amendment 1 から、システム試験はクラス A でも必須 — [Johner Institute (2025-10-15 改稿)](https://blog.johner-institute.com/iec-62304-medical-software/safety-class-iec-62304)
- [二次] クラス C では 5.3.5 が、リスクコントロールに要る分離の特定と、その有効性の確保の方法の記述を追加で求める — [QuickBird Medical](https://quickbirdmedical.com/en/iec-62304-software-safety-class-a-b-c)
- [二次] IEC 62304 はコードカバレッジの率を定めない。目標は計画で理由づけて選ぶ — [Matrix One](https://matrixone.health/blog/iec-62304-compliance-for-medical-device-software-a-practical-guide)
- [二次] 第2版の設計仕様では、5.4・5.5 の柔軟性が増す見込みとの実務家の評 — [MD101 Consulting (2024-03-15)](https://blog.cm-dm.com/post/2024/03/15/Is-my-software-in-class-A%2C-B%2C-C-IEC-62304-2nd-edition)

### Inferences
- 「水準が上がるほど根拠が厚くなる」は、安全規格では表の形で固定された一般則です。厚みは 3 つの軸で増えます。(1)根拠の**種類の数**(目的・活動の追加)、(2)根拠の**深さ**(カバレッジの基準、詳細設計の粒度)、(3)根拠を**確かめる者の距離**(独立性)
- どの枠組みも、水準を上げても「何を選ぶか」の裁量を残し、その代わりに理由の記述を求めます。ISO 26262 は選んだ組合せの理由、IEC 61508 と EN 50128 は HR を外す理由です。「標準の技法に従った」は理由として足り、標準から外れるときに個別の論証が要る構造です
- DO-178C の独立性を伴う目的の数(30→18→5→2)は、目的の総数(71→69→62→26)より急に減ります。水準の差は「やる量」より「別の人が確かめる量」に強く出ています
- 最下位の水準は「何も要らない」ではありません。IEC 62304 のクラス A にも要求・システム試験・リリースが残り、DO-178C の水準 E は目的が 0 ですが、E と判定する根拠はシステム安全評価の側に残ります(後者は既存メモ `survey-373-2-external.md` の型 C)

### Gaps
- DO-178C・ISO 26262-6・IEC 61508-3・EN 50128/50716・IEC 62304 の本文の表は有償で未読。上の表の値は二次に依る。ISO 26262-8 の 4.2 だけ公式プレビューで読んだ
- DO-178C の独立性を伴う目的の数は二次の間で食い違う。附属書 A の原本で未確認
- Johner Institute の記事の表(クラス別の章の適用)は取得した抜粋で列が崩れており、本文の記述(クラス A は 5.2 と 5.8 を文書化)と Matrix One の記述(クラス A に計画・保守なども含む)の範囲が一致しない。原文で要照合
- ISO 26262-6 の具体の表(例: 表7 の検証技法で ASIL ごとの ++/+)の値は今回取得していない

## 安全以外の領域(FDA CSA・GAMP 5・ICH Q9・IAEA・NIST・ISO 9001・ISO/IEC/IEEE 15026/12207・ALARP・防衛・建築・航空の変更区分)は、リスクに比例した保証をどう定めているか

### Takeaway
リスクに応じて厳しさを変えることは、原子力(IAEA)・医療機器と医薬(FDA、ICH)・情報セキュリティ(NIST)・労働安全(HSE の ALARP)・防衛(Def Stan 00-56)・建築(EN 1990)・航空(EASA Part 21)で、明文の原則になっています。多くは「証拠の量と質をリスクに見合わせる」と直接書き、段の定義と、段を決める基準を文書にすることも求めます。

### Cited Findings

**IAEA(原子力)**
- [一次] IAEA Safety Glossary の「graded approach」の定義: 管理の手段と条件の厳しさを、管理を失う可能性・起こり得る結果・リスクの水準に、実行可能な範囲で見合わせる過程または方法 — [IAEA Safety Glossary](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1830_web.pdf)
- [一次] 同用語の説明: 段階的な適用の狙いは、必要な水準の "analysis, documentation and actions" を危険の大きさなどに見合わせること — [IAEA Safety Glossary](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB1830_web.pdf)
- [一次] GSR Part 2(2016)要件 7: マネジメントシステムは段階的な適用で策定し適用する。4.15 は、段を決める基準をマネジメントシステムに文書化することを求め、考慮する事項に(a)安全上の重要度と複雑さ、(b)危険と起こり得る影響の大きさ、を挙げる — [IAEA GSR Part 2 (GNSSN 配布の写し)](https://gnssn.iaea.org/CSN/Trainings%20and%20Workshops/National%20Training%20Course%20on%20Safety%20Assessment%20in%20O/Bibliography/IAEA%20GSR%20Part%202.pdf)
- [一次] GSR Part 2 の 4.14: 安全上重要な決定の前に独立のレビューを行う取り決めを置く。レビューの独立性と、レビューする者に要る力量の要求は、マネジメントシステムの中で定める — [同上](https://gnssn.iaea.org/CSN/Trainings%20and%20Workshops/National%20Training%20Course%20on%20Safety%20Assessment%20in%20O/Bibliography/IAEA%20GSR%20Part%202.pdf)
- [一次] IAEA の解説資料: 段階的な適用は、規制の資源の最適化と、規制管理の効率と有効性の向上に資する — [IAEA: Applying the graded approach](https://www.iaea.org/sites/default/files/20/11/rasa-applying-graded-approach.pdf)
- [一次] IAEA-TECDOC-1740 は、マネジメントシステムの要求事項の段付けの方法と例を附属書に持つ(本文は冒頭の定義だけ取得) — [IAEA-TECDOC-1740](https://www-pub.iaea.org/MTCD/Publications/PDF/TE-1740_web.pdf)

**FDA Computer Software Assurance(製造・品質システムのソフトウェア)**
- [一次] 表紙: 2026-02-03 発行。2025-09-24 発行の同名の最終ガイダンスに取って代わる(品質マネジメントシステム規則への名称の整合)。拘束力のない推奨 — [FDA CSA guidance (2026-02)](https://www.fda.gov/media/188844/download)、[FDA の案内ページ](https://www.fda.gov/regulatory-information/search-fda-guidance-documents/computer-software-assurance-production-and-quality-management-system-software)
- [一次] §V.A(4): リスクが高い機能は "generally entail greater rigor for assurance efforts"、括弧書きで "a greater amount of objective evidence"。リスクが低ければ、集める客観的証拠は一般に少なくなる — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 段の定義: 「高プロセスリスク」は、意図どおりに動かないと、安全を損なうことが予見される品質問題に至るもの。それ以外は「高プロセスリスクでない」。FDA はリスクを連続的なものと認めつつ、本ガイダンスでは 2 値で示す。製造業者が「中」「低」と判定した場合は「高でない」の記述を適用する — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 高プロセスリスクの例に、製品や工程の合否を "limited or no additional human awareness or review" で判定する機能を挙げる。逆に、補充を自動化する ERP の機能は、使用前に適格な人が材料を確かめるので高プロセスリスクでない、という例を置く。**下流に人の確認があるかどうかが、段の判定に入る** — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 試験の方法: 高プロセスリスクにはスクリプト試験か、スクリプト試験と非スクリプト試験の併用を検討してよい。高でないものには非スクリプト試験(シナリオ試験・エラー推測・探索的試験)を検討してよい。ただしこの対応は排他的でなく、高リスクに非スクリプト試験、低リスクに自動化したスクリプト試験が適する場合もあると明記 — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 供給者の証拠の利用: 補助的なソフトウェアは、供給者の評価と妥当性確認の記録・インストール・設定で足り、追加の試験は "may be unnecessary" — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] §V.A(6) 記録: 記録は、特定したリスクに対して意図どおりに動くことを示すのに "need not include more evidence than necessary"。記録に含める事項は、意図した用途、リスク分析の結果、試験の記述、見つかった問題、受入可否の結論、誰がいつ試験したか、そして "when appropriate" のレビューと承認(例: 署名権限を持つ個人の署名と日付) — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 表1(記録の例): 堅牢なスクリプト試験の行は、試験計画の欄に手順つきの試験ケース・期待結果と並んで、適切な場合の "Independent review and approval of test plan" を置く(抽出したテキストの表組みが崩れており、行の対応は要再確認) — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] 紙やスクリーンショットではなく、システムのログ・監査証跡などのデジタルの記録を使うことを、最小負担の方法として勧める — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] ISO 13485 の 4.1.6・7.5.6・7.6 は、ソフトウェアの妥当性確認の方法と活動を、使用に伴うリスクに比例させることを求めている、と FDA が引く — [FDA CSA guidance](https://www.fda.gov/media/188844/download)

**GAMP 5 第2版(ISPE、2022-07)と ICH Q9(R1)(2023-01)**
- [二次・未読] GAMP 5 第2版は、批判的思考、リスクに基づく比例したライフサイクル活動、供給者の関与を強める。ソフトウェアのカテゴリ(1・3・4・5)は種類と複雑さを表し、リスクの水準ではない。活動は GxP への影響・複雑さ・新規性・供給者の評価結果で調整する — [GoValidation](https://govalidation.com/knowledge/gamp-5-faq)、[Flexware](https://www.flexwareinnovation.com/gamp-5-categories)、[GXPLearn](https://www.gxplearn.io/gamp-5-categories-explained)
- [二次・未読] カテゴリ 3(設定しない市販品)には、要求・リスクに基づく供給者の評価・インストールの検証という短縮したライフサイクルを勧める。供給者の証拠は、信頼でき関連がある場合に使えるが、自動的に受け入れず評価する — [GXPLearn](https://www.gxplearn.io/gamp-5-categories-explained)、[GoValidation](https://govalidation.com/knowledge/gamp-5-faq)
- [二次・ガイドラインの引用] ICH Q9(R1) の原則: 品質リスクマネジメントの労力・形式性・文書化の水準は、リスクの水準に見合うべき("commensurate with the level of risk") — [AskDona(FDA 版 Q9(R1) の引用)](https://askdona.com/en/content/learning/ich-q9-quality-risk-management-template)、[Lexim AI](https://www.lexim.ai/post/ich-q9-r1-in-practice-formality-subjectivity-and-what-inspectors-now-expect)
- [二次] Q9(R1) は形式性を 2 値でなく連続とし、段を決める要因を不確かさ・重要度・複雑さの 3 つとする。形式性が高い側は、部門横断の専任チーム・認知された手法・正式な報告書。低い側は、逸脱や変更管理など既存の品質システムの記録の中に理由を書く形でよい — [Lexim AI](https://www.lexim.ai/post/ich-q9-r1-in-practice-formality-subjectivity-and-what-inspectors-now-expect)、[PQRA](https://www.pqra.gr/quality-risk-management-after-ich-q9r1-formality-subjectivity-and-the-chapter-1-rewrite)
- [二次] 実務でよくある失敗は、形式性を一律にすること(些細な変更に完全な FMEA、重要な工程に 1 行の理由) — [Atlas Compliance](https://www.atlas-compliance.ai/blog/ich-q9-quality-risk-management)

**NIST(情報セキュリティ)**
- [一次] SP 800-53B(2020-10、2025-08-27 に版番号だけ更新): FIPS 200 の影響水準(低・中・高)に対応する 3 つの管理策ベースラインから 1 つを選ぶ。ベースラインは出発点で、削除・追加・特化できる — [NIST SP 800-53B(大学配布の写し)](https://community.mis.temple.edu/mis5214sec951spring2025/files/2022/02/NIST.SP_.800-53B.pdf)、[NIST CSRC](https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final)
- [一次] SP 800-53A Rev.5(2022-01): 評価の方法(examine・interview・test)は depth と coverage の 2 属性を持ち、値はどちらも basic・focused・comprehensive の 3 段 — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [一次] 同 附属書 C(examine の depth): basic は "a limited body of evidence"、focused は "a substantial body of evidence"、comprehensive は "an extensive body of evidence" を使う。**証拠の量そのものが 3 段で定義されている** — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [一次] 同 附属書 C: 得られる確信も段になる。basic は「実装され、明白な誤りがない」ことの判断まで。focused は加えて、正しく実装され意図どおり動くことへの "increased grounds for confidence"。comprehensive は、それが継続的かつ一貫していることへの、さらに増した確信 — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [一次] 同 2.4 節と脚注 24: 保証の要求が上がるほど、評価の厳しさと範囲も上がる傾向にある。評価の労力(depth と coverage を含む)は、主にシステムのセキュリティ分類かプライバシーリスク評価で決まる — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [一次] 同 3.2.3.5: 過去に受け入れた評価結果の再利用は認められる。ただし再利用の可否は結果の利用者が調整・承認し、評価者は証拠の信頼性・過去の分析の適切さ・現在の運用条件への適用可能性を判断する。再利用したら、元の評価の日付と種類を計画と報告に書く。評価からの経過時間が延びるほど、過去の結果の信頼性と有用性は下がる — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [二次] 低影響のシステムは basic の深さで標本を見て、高影響のシステムや FedRAMP High は重要な管理策で comprehensive を期待される、との実務の説明 — [governancedocs.com](https://governancedocs.com/nist-800-53a)

**英国の ALARP(HSE)と防衛規格**
- [二次・業界団体の手引き 2019-03-13] HSE の期待は、リスク評価の厳密さ(ひいては ALARP の立証の厳密さ)が、固有のリスクの水準と複雑さに比例すること。「広く受容できる」領域では、良い実務(good practice)の採用で ALARP の立証は一般に足りる。多くの ALARP の判断で、HSE は詳細な費用便益分析を期待しない — [61508 Association: ALARP Guidance](https://61508.org/wp-content/uploads/2023/10/ALARP_Guidance_V1_Published_13.03.2019.pdf)
- [一次・英国政府] 宇宙飛行の規制当局の指針: 当初のリスクの水準が大きいほど、当局が求める厳密さの度合いも大きい。厳密さが要らないところで、申請者(と当局)に過度の負担を掛けるべきでない。ALARP の立証の厳密さはシナリオのリスクの水準に見合うこと — [UK: Principles and guidelines for the spaceflight regulator](https://assets.publishing.service.gov.uk/media/5f200cfee90e07456b18ac00/principles-and-guidelines-for-the-spaceflight-regulator-in-assessing-alarp-and-acceptable-risk.pdf)
- [二次] 分析の深さは、最も低いリスクでは定性的、中間は半定量、最も高い水準では定量と費用便益分析、と段になる — [IChemE Hazards 28 poster](https://www.icheme.org/media/16975/hazards-28-poster-01.pdf)
- [二次] 下側の許容限界より低ければ、関連する良い実務の特定と実施を示す。上下の限界の間なら、物理的に可能な低減策をすべて挙げ、実行不可能と立証・文書化しない限り実施する — [HEREMA ALARP Guidance (2022-11)](https://herema.gr/wp-content/uploads/2022/11/ALARP-GUIDANCE.pdf)
- [一次] Def Stan 00-56 Part 1 Issue 4(2007): 証拠の "quantity and quality" は、システムがもたらし得るリスク・システムの複雑さ・状況の不慣れさに見合うこと。安全の論証も同じ 3 つに見合うこと。ここでのリスクは、緩和策が無い場合のリスクを指す — [Def Stan 00-56 Part 1 Issue 4 (SKYbrary)](https://skybrary.aero/sites/default/files/bookshelf/344.pdf)
- [一次] Def Stan 00-56 Part 1 Issue 7(2017-02-28): 請負者は多様な証拠を示すべきとし、証拠に不足があるときは、運用する理由と残るリスクの緩和の方法を安全ケース報告に書くことを求める(13.2・13.3) — [Def Stan 00-56 Part 1 Issue 7](https://s3-eu-west-1.amazonaws.com/s3.spanglefish.com/s/22631/documents/safety-specifications/def-stan-00-056-pt1-iss7-28feb17.pdf)

**建築(EN 1990 附属書 B)と航空の変更区分(EASA Part 21)**
- [二次・学会の手引き] BS EN 1990 は表 B1 で結果クラス(CC1〜CC3)を、表 B4 で設計監督水準(DSL)を定め、DSL が設計計算・図面・仕様の検査の最低限の推奨を決める。実務の検査区分は、区分 1(CC1。設計者の自己検査)、区分 2(元の設計に関わっていない人かチームの独立した検査。同じ設計組織の中でよい)、区分 3(CC3 と、リスクの高い CC2)と上がる。1 つの構造物の中で要素ごとに区分が異なってよい — [IStructE: Checking regime for permanent building works](https://www.istructe.org/sitefiles/handlers/downloadfile.ashx?productid=10876)
- [一次] EASA Part 21 の 21.A.91: 型式証明への変更は軽微と重大に分ける。軽微な変更は、質量・強度・信頼性・運用特性などの耐空性に影響する特性に "no appreciable effect" のもの。それ以外はすべて重大 — [EASA CM-21.A-CS-001 Issue 02(条文の引用を含む)](https://www.easa.europa.eu/sites/default/files/dfu/cm-21.a-cs-001_issue_02_-_final_post_consultation.pdf)
- [一次] GM 21.A.91: 区分の目的は、従う承認の経路(21.A.95 か 21.A.97)を決めること — [EASA AMC & GM to Part 21 Issue 2 Amdt 17 (2025)](https://www.easa.europa.eu/en/downloads/142346/en)
- [一次] EASA の認証メモ: 変更の最悪の場合の不適合が耐空性に相当の影響を持ち得るなら、重大に区分する。これは、再利用できる過去の適合の立証や、適合した設計・工程を理由にした「安全への影響なし」の想定があっても変わらない — [EASA CM-21.A-CS-001 Issue 02](https://www.easa.europa.eu/sites/default/files/dfu/cm-21.a-cs-001_issue_02_-_final_post_consultation.pdf)
- [二次] 承認の手段は、区分と、設計組織承認(DOA)の特権を使えるかで決まる。DOA は特権の範囲で一定の軽微な変更と修理を自ら承認できる — [Sofema](https://sassofia.com/blog/easa-part-21-classification-of-changes-considerations)、[Aviatize](https://www.aviatize.com/glossary/part-21)

**ISO 9001・ISO/IEC/IEEE 15026・12207**
- [二次] ISO 9001:2015 の 6.1 は、正式なリスク登録簿・リスクマトリクス・特定の様式の文書を求めない。求めるのは、リスクと機会の決定、取組みの計画、有効性の評価 — [Audit Workshop](https://auditworkshop.com/blog/iso-9001-clause-6-1-risk-based-thinking)
- [一次・ISO の案内] ISO 9001:2026 が発行済み。リスクに基づく考え方は標準の中心に残る。6.1 はリスクと機会の区別を明確にした — [ISO: ISO 9001:2026](https://www.iso.org/quality-management/iso-9001-2026)
- [二次] ISO 9001:2026 は 6.1 を 6.1.1〜6.1.3 に分け、リスクに「分析し評価する」を足した。取組みがリスクに比例することを示す必要がある、との解説 — [ASC Food Safety](https://ascfoodsafety.com/iso-9001-2026-vs-2015-changes)、[Abilene Academy](https://www.abileneacademy.ch/en/answers/iso-9001-2026-risks-and-opportunities)
- [一次・抄録] ISO/IEC 15026-3:2011(IEEE は 2023 に採用): 完全性水準と、その水準の達成を示すために満たすべき「完全性水準の要求事項」という概念を定める。**特定の水準の集合も、その要求事項も規定しない**。供給者と取得者の合意での利用を主な用途に挙げる。アシュアランスケースの使用は求めないが、併用の仕方を述べる — [ISO 15026-3](https://www.iso.org/standard/57107.html)、[IEEE SA 15026-3-2023](https://standards.ieee.org/ieee/15026-3/10699)
- [一次・公式プレビュー] ISO/IEC/IEEE 12207 は第2版が 2026-04 に発行。附属書 A(規定)がテーラリングプロセス。5.5.5 にテーラリングの概念 — [ISO/IEC/IEEE 12207:2026 preview (VDE)](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiecieee12207%7Bed2.0%7Den.pdf)

### Inferences
- 「リスクが高いほど、受け入れる前に求める根拠を厚くする」は、分野をまたぐ確立した一般則と言えます。少なくとも 3 つの一次文書が、証拠の**量**をリスクに結び付けて直接書いています(FDA CSA の「より多くの客観的証拠」、NIST SP 800-53A の「限られた/相当な/広範な証拠の集合」、Def Stan 00-56 Issue 4 の「証拠の量と質」)
- 逆向き(低リスクに厚い根拠を課さない)も同じ文書が原則として書いています。FDA の「必要以上の証拠は要らない」、ICH Q9(R1) の形式性の連続、英国の「厳密さが要らないところで過度の負担を掛けない」。比例は「上げる」と「下げる」の両方向の規範です
- 段を決める入力は、結果の重大さだけではありません。複雑さ(IAEA、Def Stan、ICH Q9)、新規性・不慣れさ(Def Stan、GAMP、IEC 61508 表5)、不確かさ(ICH Q9)、**下流に人の確認があるか**(FDA CSA)が加わります
- 段の数は 2〜5 で、少ない側に寄っています(FDA は 2、NIST は 3、EN 1990 は 3、EASA は 2)。FDA は連続と認めたうえで、運用のために 2 値にしました
- 一般の品質規格(ISO 9001)と上位の枠組み規格(15026-3、12207)は、比例の原則と段の「概念」を与えますが、段の定義と各段の要求は利用者に委ねます。段を具体に定めるのは分野別の規格・規制です

### Gaps
- ISO 31000:2018 は今回、出典を取得していない。「枠組みを組織に合わせる」「リスク基準を組織が定め、見直す」旨の条項(6.3.4 付近と記憶する)は**未確認**
- ISO 9001:2015 附属書 A.4 の「リスクの影響は一様でない/正式なリスクマネジメントは求めない」旨の文言は原文で未確認(有償)
- ISO/IEC/IEEE 12207:2026 の附属書 A の本文(テーラリングの判断要素にリスク・重要度を挙げるか)は、プレビューの目次しか取得できず未読
- ISO/IEC/IEEE 15026-3 の本文、GAMP 5 第2版の本文、ICH Q9(R1) の本文は直接読んでいない(ICH は無償だが今回は二次の引用に依った)
- NIST SP 800-53B の各ベースラインの管理策の数、FIPS 200 の「最高水位(high water mark)」の文言は取得していない
- HSE の一次文書(R2P2、ALARP "at a glance")は直接読んでいない。上は業界団体の手引きと英国政府の別の規制当局の指針に依る
- Def Stan 00-56 の現行版が Issue 4 の「量と質をリスクに見合わせる」文言を保っているかは未確認(Issue 7 の取得できた抜粋には見当たらない)
- EN 1990 附属書 B の原文、および 2023 年版(第2世代ユーロコード)での扱いは未読

## 「使用実績」「事前に認定済み」「型式承認」「標準部品」: 一般的な根拠が個別の分析を代替できるのはどこまでか。高リスクで個別の論証と名指しの承認を求めるのはどこからか

### Takeaway
多くの枠組みは、個別の分析に代えて使える「一般的な根拠」の経路を明文で持ちます(使用実績、供給者の妥当性確認の記録、良い実務への準拠、過去の評価結果の再利用、組織の特権による軽微な変更の承認)。ただしどれも無条件ではなく、適用条件の一致・変更管理・記録を求め、リスクが上がると使える範囲が狭まるか、追加の評価と上位の承認が加わります。

### Cited Findings

**使用実績(proven in use)**
- [一次・注釈版] IEC 61508-2 の系統的安全度の適合経路は 3 つ。経路 1S は標準の要求(系統的故障の回避と制御)への適合、経路 2S は使用実績の証拠(7.4.10)、経路 3S は既存のソフトウェア要素に限り IEC 61508-3 の 7.4.2.12 への適合 — [IEC 61508 Commented Version (ANSI 配布)](https://share.ansi.org/Shared%20Documents/News%20and%20Publications/Other%20Documents/IEC%2061508%20Commented%20Version.pdf)
- [二次] 第2版(2010)は、安全を意図せずに開発されたソフトウェア要素も、他の用途での使用実績を含む適切な証拠を示せば、安全関連の用途に再利用できるようにした — [Engineering Safety Consultants](https://www.esc.uk.net/wp-content/uploads/2014/11/Changes-to-IEC-61508-and-Implications-for-Users-of-the-Standard.pdf)
- [二次・2026-01-22] 使用実績の主張に要る証拠: 十分な設置数、SIL の目標に見合う運用時間(10^6〜10^8 時間以上)、過去の使用と今回の配備の環境の同等性、追跡されていない設計・ファームウェアの改版が無いことを保証する完全な変更管理、故障の記録。使用実績は「楽な道」として選ぶものではないとする — [Intertek](https://www.intertek.com/blog/2026/01-22-exploring-the-iec-61508-proven-in-use-concept)
- [非公式の写し] ISO 26262-8(2011 版の写し)14.4.5.2.4: 使用実績の地位を得るには、候補が侵し得る各安全目標について、表7 に従い、片側の下側信頼水準 70% で適合を示す。根拠は、候補の文書・構成管理と変更管理の記録・安全関連の事象の現場データ。14.5 は成果物として、候補の記述と使用実績の分析報告を挙げる — [ISO 26262-8 の写し (szilassy.eu)](https://www.szilassy.eu/R8/content/referredDocs/standards/ISO_26262-8.pdf)
- [一次・公式プレビュー] ISO 26262-8:2018 は箇条 14 に使用実績の論証、箇条 12 にソフトウェア部品の認定、箇条 13 にハードウェア部品の認定を持つ(目次) — [ISO 26262-8:2018 preview (iteh)](https://cdn.standards.iteh.ai/samples/68390/8b6b8ddbf06b436e8ac60f72f63c17d9/ISO-26262-8-2018.pdf)
- [二次] 業界の調査(2011 年、規格の草案段階)で、使用実績の論証は「役に立たない」との声があった — [Volpe/US DOT: Assessment of ISO 26262](https://www.volpe.dot.gov/sites/volpe.dot.gov/files/docs/Assessment%20of%20the%20ISO%2026262%20Standard%2C%20%E2%80%9CRoad%20Vehicles%20%E2%80%93%20Functional%20Safety%E2%80%9D.pdf)

**標準の技法・良い実務への準拠を理由にする経路**
- [一次・公式プレビュー] ISO 26262: 表に載る技法に基づく理由は足りる("A rationale based on the methods listed in the table is sufficient")。表に無い技法で代替することも許すが、その場合も要求を満たす理由を示す — [ISO 26262-8:2018 preview (iteh)](https://cdn.standards.iteh.ai/samples/68390/8b6b8ddbf06b436e8ac60f72f63c17d9/ISO-26262-8-2018.pdf)
- [二次] ALARP: 「広く受容できる」領域では良い実務の採用で一般に足りる。それより上では、可能な低減策を挙げて個別に採否を立証する(前節) — [61508 Association](https://61508.org/wp-content/uploads/2023/10/ALARP_Guidance_V1_Published_13.03.2019.pdf)、[HEREMA](https://herema.gr/wp-content/uploads/2022/11/ALARP-GUIDANCE.pdf)
- [二次] ICH Q9(R1): 形式性の低い側は、正式な手法や別建ての報告書を使わず、既存の品質システムの記録(逸脱・変更管理)の中に書いてよい — [Lexim AI](https://www.lexim.ai/post/ich-q9-r1-in-practice-formality-subjectivity-and-what-inspectors-now-expect)

**供給者・過去の評価の根拠の再利用**
- [一次] FDA CSA: 供給者の評価と妥当性確認の記録で足り、追加の試験が要らない場合がある(補助的なソフトウェア)。供給者の評価そのものもリスクに基づいて行い、残す客観的証拠を決める — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] NIST SP 800-53A 3.2.3.5: 過去の評価結果の再利用は、利用者の承認、適用可能性の判断、元の評価の日付と種類の記録を条件に認める。変更があれば再評価が要り得る — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [二次] GAMP 5: 供給者の証拠は評価したうえで使う。自動的には受け入れない — [GoValidation](https://govalidation.com/knowledge/gamp-5-faq)

**区分で承認の経路と承認者が変わる例**
- [一次・二次] EASA Part 21: 軽微な変更は、設計組織承認の特権の範囲で組織が自ら承認できる。重大な変更は別の承認の経路(21.A.97)に従う。過去の適合の立証を再利用できることは、区分を軽微にする理由にならない — [EASA CM-21.A-CS-001](https://www.easa.europa.eu/sites/default/files/dfu/cm-21.a-cs-001_issue_02_-_final_post_consultation.pdf)、[Sofema](https://sassofia.com/blog/easa-part-21-classification-of-changes-considerations)
- [二次] 建築の検査区分: 低い結果クラスは設計者の自己検査、中位は関与していない者の独立検査(同じ組織でよい)、高位はさらに上の区分 — [IStructE](https://www.istructe.org/sitefiles/handlers/downloadfile.ashx?productid=10876)
- [一次] FDA CSA: レビューと承認は "when appropriate"。例として、必要な場合の署名権限を持つ個人の署名と日付。**すべての記録に署名を求めてはいない** — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [一次] IAEA GSR Part 2 の 4.14: 独立のレビューは「安全上重要な決定」の前に要る。すべての決定ではない — [IAEA GSR Part 2](https://gnssn.iaea.org/CSN/Trainings%20and%20Workshops/National%20Training%20Course%20on%20Safety%20Assessment%20in%20O/Bibliography/IAEA%20GSR%20Part%202.pdf)
- [二次] ISO 14971: リスクの受容可能性の基準を決める方針は、トップマネジメントが定めて文書化する。個々の基準はその方針から導き、リスクマネジメントの計画に書く — [Medical Device HQ](https://medicaldevicehq.com/articles/policy-for-establishing-criteria-for-risk-acceptability-according-to-iso-149712019)

### Inferences
- 受け入れられる根拠は、おおよそ 3 層に分けて読めます。(1)**一般の根拠**: 標準の技法表・良い実務・規格への準拠。低リスクではこれだけで足りる(ALARP の広く受容できる領域、ISO 26262 の「表に基づく理由で足りる」)。(2)**事前に確かめた根拠の再利用**: 使用実績、供給者の妥当性確認、過去の評価、組織の特権。適用条件の一致と変更管理が条件。(3)**個別の分析と上位の承認**: 選択肢を挙げての立証、独立の評価、当局または権限者の承認。高リスクで必須
- (2)の層は「一度確かめたことを、条件が同じ範囲で使い回す」仕組みで、どの枠組みも**有効期限に当たる条件**を付けています。条件は、環境の同等性(IEC 61508)、変更が無いこと(ISO 26262、IEC 61508)、経過時間(NIST)、利用者の承認(NIST)です。事前にレビューした設計判断を根拠に使うなら、同じ種類の条件(適用範囲・版・見直しの時期)が要ることになります
- 一般の根拠で足りる範囲を決めるのは区分で、区分を低く付けることで厚い根拠を逃れる道は別に塞がれています。EASA は「最悪の場合の不適合」で区分させ、過去の立証の再利用を区分の理由から外しました(既存メモの「対策前のリスクで判定する」と同じ型)
- 名指しの承認(署名)は、リスクに応じて求める文書が多く、一律には求めていません(FDA CSA の "when appropriate"、IAEA の「安全上重要な決定」)

### Gaps
- IEC 61508-2 の 7.4.10(使用実績の要求)と IEC 61508-3 の 7.4.2.12・7.4.2.13 の本文、SIL ごとに要る運用時間の値は原文で未確認。Intertek の数値は二次
- ISO 26262-8:2018 の箇条 14 の表(ASIL ごとの観測可能な事象の率・必要な稼働時間)は取得していない。上は 2011 版の非公式の写しで、2018 版との差は未確認
- ISO 26262-8 箇条 12(ソフトウェア部品の認定)で ASIL により求める証拠がどう変わるかは未調査
- 型式承認(自動車の UNECE、航空の TSO/ETSO)で、承認済みの部品の利用が個別の立証をどこまで代替するかは未調査
- FDA の医療機器の変更(新しい 510(k) か、社内の記録に留めるか)の判定の指針は今回調べていない
- 「事前にレビューした設計判断(ADR に当たるもの)を根拠として引く」ことを直接扱う規格は見つからなかった。上の(2)の層からの類推に留まる

## アシュアランスケースの文献(GSN、assurance claim point、消去的論証、ベーコン流の確信)は、証拠の強さを段階のあるものとして扱うか

### Takeaway
扱います。確信(confidence)は 0 か 1 ではなく、残る疑い(defeater)をどれだけ消したかで段階的に表す、というのが SEI の消去的論証と Hawkins らの確信の論証に共通する立場です。ただし、文献が与えるのは確信を**測る枠組み**で、「どのリスクにどれだけの確信が要るか」の閾値は与えません。閾値をリスクに結び付けるのは規格の側(Def Stan 00-56 など)です。

### Cited Findings
- [一次・技術報告] SEI「Toward a Theory of Assurance Case Confidence」(CMU/SEI-2012-TR-002、2012): 枠組みは消去的帰納に基づく。主張の真への確信は、疑う理由を特定して消すにつれて増す。疑う理由(defeater)は 3 種類(表1) — [SEI CMU/SEI-2012-TR-002](https://www.sei.cmu.edu/documents/1222/2012_005_001_28161.pdf)
- [一次・論文] Weinstock・Goodenough・Klein(2013): ベーコン流の確率は、特定した n 個の疑いのうち i 個を消したことを i|n と書く。n|n の「完全な」確信も、ある時点で知っていたことを反映するだけで、見落としの可能性は常に残る。疑いは「消したか否か」の 2 値として語られるが、消し方が不完全な場合がある — [Measuring Assurance Case Confidence using Baconian Probabilities](https://www.sei.cmu.edu/documents/1424/2013_021_001_88002.pdf)
- [一次・論文] 同論文: ベーコン流の見方は確証バイアスを避ける。「証拠が主張を支える」という言い方は、主張と整合する証拠があれば足りると思わせやすい。問うべきは、証拠が覆っていない状況をどう知るか — [同上](https://www.sei.cmu.edu/documents/1424/2013_021_001_88002.pdf)
- [一次・SEI ブログ] 証拠は、主張への疑いを取り除く範囲でだけ確信を増す — [SEI Blog: Eliminative Argumentation](https://www.sei.cmu.edu/blog/eliminative-argumentation-a-means-for-assuring-confidence-in-safety-critical-systems)
- [一次・NASA の技術文書 2016] Hawkins らの「assured safety argument」は、安全の論証と確信の論証を分ける。確信の論証は安全の論証を信じる理由を記録する。assurance claim point(ACP)は、確信の論証の各部が安全の論証のどこに掛かるかを示す。確信の論証は「保証の不足(assurance deficit)」を認め、その不足に関わる反証が存在しそうにないか、論証の不足への感度が受容できるほど低いことを示す — [NASA NTRS 20160013333: Defining Baconian Probability for Use in Assurance Argumentation](https://ntrs.nasa.gov/api/citations/20160013333/downloads/20160013333.pdf)
- [一次・論文の抄録] Bloomfield・Rushby「Assessing Confidence with Assurance 2.0」(arXiv 2205.04522、2022): 確信は単一の属性や測定に還元できない。肯定(論証の健全性、証拠の「重み」が閾値を越えるかを確証の尺度で見る)、否定(疑いと defeater の探索と解消の記録)、残る疑い、の 3 つの視点で評価する。正当化には高い基準(覆されないこと)を置く — [arXiv:2205.04522](https://arxiv.org/abs/2205.04522)
- [一次・規格の抄録] ISO/IEC/IEEE 15026-1:2019: 15026 の中心の概念は、アシュアランスケースで主張を述べ、論証と証拠で支えること。特定の特性をどう測り立証するかの詳細は扱わない — [ISO 15026-1:2019](https://www.iso.org/standard/73567.html)
- [一次] Def Stan 00-56 Issue 4: 証拠と論証の量と質をリスク・複雑さ・不慣れさに見合わせる(前々節)。Issue 7: 証拠の個々の誤りや不確かさで論証全体が損なわれないよう、多様な証拠を示すべき — [Issue 4](https://skybrary.aero/sites/default/files/bookshelf/344.pdf)、[Issue 7](https://s3-eu-west-1.amazonaws.com/s3.spanglefish.com/s/22631/documents/safety-specifications/def-stan-00-056-pt1-iss7-28feb17.pdf)

### Inferences
- 文献の主流は、証拠の強さを「どれだけ支えるか」ではなく「どの疑いを消したか」で表します。この見方では、根拠の厚みは**消すべき疑いの一覧の長さと、消し方の確かさ**として段にできます。低リスクでは一般的な疑い(標準の技法に従ったか)を消せば足り、高リスクではその案件に固有の疑いまで挙げて消す、という段付けと整合します
- 確信の論証と保証の不足の概念は、「根拠が足りない箇所を隠さず、足りないまま受け入れる理由を書く」ことを正規の手続きにしています。Def Stan 00-56 Issue 7 の「証拠に不足があれば理由と緩和を書く」と同じ形です
- 文献は、確信の閾値をリスクに対応づける表を与えていません(見つけた範囲)。段と閾値の対応は、組織か規格が決める事項として残ります

### Gaps
- NASA の技術文書(NTRS 20160013333)の著者名は取得した抜粋に無く**未確認**(題名と URL は確か)
- Hawkins・Kelly・Knight・Graydon「A New Approach to Creating Clear Safety Arguments」(2011)の原論文は直接読んでいない。NASA の文書の引用に依る
- GSN Community Standard(現行は第3版とされる)の本文で、証拠の十分性・確信をどう扱うかは未確認
- UL 4600、ISO/IEC/IEEE 15026-2:2022 が証拠の十分性をリスクに結び付けるかは今回取得できなかった
- 定量の確信(ベイズ流、Dempster-Shafer)の文献と、それへの批判は範囲外とした

## リスクの区分そのものは、組織が合意した基準で、現場の経験から見直されるか

### Takeaway
調べた枠組みは、区分の基準を組織(または規格)があらかじめ文書にすること、区分の結果を権限者が承認すること、市場や運用の情報で区分と基準を見直すことを、それぞれ明文で求めています。3 つがそろって一次で確かめられたのは ISO 14971(非公式の写し)・NIST・IAEA です。

### Cited Findings
- [非公式の写し] ISO 14971:2019 箇条 10: 製造業者は、製造と製造後の段階で、機器に関する情報を能動的に収集しレビューする仕組みを確立・文書化・維持する(10.1)。10.2 情報の収集、10.3 情報のレビュー、10.4 処置 — [ISO 14971:2019 の写し](https://32352161.s21i.faiusr.com/61/ABUIABA9GAAg3tzozQYoqKjgiQc.pdf)
- [非公式の写し] ISO 14971:2019: トップマネジメントは、リスクマネジメントのプロセスの適切性を計画した間隔でレビューし、決定と処置を文書化する。注記は、製造・製造後の情報のレビューの結果が、このレビューの入力になり得るとする — [同上](https://32352161.s21i.faiusr.com/61/ABUIABA9GAAg3tzozQYoqKjgiQc.pdf)
- [二次] ISO 14971: 受容可能性の基準を決める方針はトップマネジメントが定め、承認する。基準はリスクマネジメントの計画に書く — [Medical Device HQ](https://medicaldevicehq.com/articles/policy-for-establishing-criteria-for-risk-acceptability-according-to-iso-149712019)
- [一次・ISO の案内] ISO 14971 は、受容可能性の客観的な基準を定めることを製造業者に求めるが、受容できるリスクの水準そのものは規定しない — [ISO 14971:2019](https://www.iso.org/standard/14971)
- [二次] 製造での各種の活動は、リスクマネジメントファイルの見直しの引き金になる。見直す対象は、ハザード・危害の確率・重大さの想定・リスクコントロールとその有効性 — [Greenlight Guru](https://www.greenlight.guru/blog/iso-14971-risk-management)
- [一次] NIST SP 800-53A の RA-02 の評価目的: (a)システムと情報が分類されている、(b)分類の結果が根拠とともにセキュリティ計画に文書化されている、(c)authorizing official(またはその指名代理)が分類の決定をレビューし承認している — [NIST SP 800-53A Rev.5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf)
- [一次] IAEA GSR Part 2 の 4.15: 段付けの基準はマネジメントシステムに文書化する — [IAEA GSR Part 2](https://gnssn.iaea.org/CSN/Trainings%20and%20Workshops/National%20Training%20Course%20on%20Safety%20Assessment%20in%20O/Bibliography/IAEA%20GSR%20Part%202.pdf)
- [一次] FDA CSA: リスクの段は製造業者が機能・操作ごとに決める。記録には、リスクに基づく分析の結果を含める — [FDA CSA guidance](https://www.fda.gov/media/188844/download)
- [二次] ICH Q9(R1): 採点してから結論に合わせて点を直す失敗を避けるため、受入基準は採点の前に決める。承認の後に変わらないリスクのファイルは、リスクレビューの期待を満たさない — [Atlas Compliance](https://www.atlas-compliance.ai/blog/ich-q9-quality-risk-management)
- [二次] ALARP: 評価は 1 回で終わらず、条件が変われば見直す。評価には日付を付ける — [FindRisk](https://findrisk.net/blog/alarp-principle-guide)
- [非公式の写し] ISO 26262-8(2011 版の写し)14 節: 候補が起こした、安全に影響し得る現場の事象は、運用の期間を通じて記録され、取り出せること(ISO 26262-7 の 6.4.2.1 を参照) — [ISO 26262-8 の写し](https://www.szilassy.eu/R8/content/referredDocs/standards/ISO_26262-8.pdf)
- 既存メモに既出: ISO 26262 は HARA の確認レビューを ASIL に依らず I3 とし、EASA・FDA は低い判定にも理由の記述を求める — `research/373-deliberation/survey-373-2-external.md`

### Inferences
- 区分は「個人がその場で付ける見積り」ではなく、**組織が先に決めて文書にした基準を当てはめる行為**として設計されています(IAEA 4.15、ISO 14971 の方針、NIST の分類)。基準を決める者(トップマネジメント、authorizing official)と、当てはめる者は別の役割です
- 区分の見直しは 2 層あります。個々の区分の見直し(製造後の情報で、確率や重大さの想定を直す)と、基準と過程そのものの見直し(ISO 14971 のトップマネジメントのレビュー)。現場の情報は前者の直接の入力で、後者には注記の形で入力になり得るとされています
- ICH Q9(R1) の「基準を先に決める」は、根拠の厚みを結論から逆算して選ぶこと(軽く済ませたいので低く付ける)への対策として読めます。既存メモの「低い判定の循環を塞ぐ 5 つの型」に、型として足せます(基準の先決)

### Gaps
- ISO 26262-2:2018 の現場監視(安全上の異常の扱い)の条項と、現場の情報で HARA を更新する義務の文言は、今回一次で取得できなかった。上は使用実績の節の記述だけ
- ISO 14971 の出典は非公式の写しで、正規の版との一致は確かめていない。ISO/TR 24971:2020 の方針の手引きは未読
- ISO 31000:2018 の「リスク基準を定め、継続的に見直す」旨、ISO 9001 9.3 のマネジメントレビューの入力にリスクへの取組みの有効性が入る旨は、今回出典を取っていない(未確認)
- 区分の基準を現場の経験で**緩めた/厳しくした**実例(組織の公開資料)は見つけていない。規格が求める手続きの確認に留まる
- IEC 62304 が、製造後の情報で安全クラスを見直すことを明文で求めるかは未確認
