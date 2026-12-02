# 実証研究の一覧(研究デザイン・N・効果)

> 自動生成(`node scripts/research-ledger.mjs index`)。手で編集しない。注記は notes マーカーの内側にだけ書く。

数値を持つ主張を研究デザインごとに並べる。E3 判定(独立した複数の測定)の材料。

| 根拠 | デザイン | N / 母集団 | 値 | 主張 | 公開日 | 検証 | selfReported |
|---|---|---|---|---|---|---|---|
| [SRC-0001#c1] | controlled-experiment | 8 core tasks × 3 tiers × 3 seeds; held-out 4 tasks × 3 tiers small pure-function tasks with under-specified tickets; Claude Haiku 4.5 / Sonnet 4.6 / Opus 4.8 | +38pp (Claude 3 tiers), +36pp (held-out 4 tasks) | 仕様を規則一覧として渡し規則1件につきテスト1件を書かせると、公平な基準(free+)に対する最終正答率の差は、コード生成モデルを Claude 3 階層(Haiku 4.5 / Sonnet 4.6 | 2026-07-07 | verified |  |
| [SRC-0001#c2] | controlled-experiment | 36 instances per vendor OpenAI GPT-5.3-codex, Google Gemini 3.5 Flash | +28pp (codex), +19pp (Gemini); range across settings +18〜+40pp | 他ベンダでも再現: GPT-5.3-codex で +28pp、Gemini 3.5 Flash で +19pp。#255 の「+19〜38pt」はこのベンダ別の値の幅に一致する。全設定での幅は +1 | 2026-07-07 | verified |  |
| [SRC-0001#c3] | controlled-experiment | 18 specification-completeness tasks (8 core, 4 held-out, 6 scale-up) same as above | +18pp; sign test p=0.002 over 18 tasks | 追加6課題(scale-up)では検出は同点で差は修復の正しさに移り +18pp(spec 96% 対 free+ 78%)。課題水準の符号検定は 18 課題で p=0.002(核8課題のみでは p= | 2026-07-07 | verified |  |
| [SRC-0001#c4] | controlled-experiment | 30 buggy drafts among 48 core instances 8 core tasks, Haiku 4.5 / Sonnet 4.6 drafts, tester Sonnet 4.6 | 27/30 vs 2/30 (spec 30/30) | 仕様の内容を素の段落で渡すだけで 30 件中 27 件のバグを捕捉、仕様なしで計画だけ立てさせると 2 件。規則ごとに1テストへ分解すると 30/30。効いているのは仕様の内容であって列挙の形式ではな | 2026-07-07 | verified |  |
| [SRC-0001#c5] | controlled-experiment | 37 spec checks vs 36 free+ checks three behavioural specs: Excel column names, title-casing, range collapsing | 33% → 0% false-alarm rate | 誤警報: 接地したテストは正しいコードを 0% しか誤棄却しない(誤った期待値 0/37)が、接地しない free+ は 33% の検査で正しいコードを誤棄却した(誤った期待値 3/36)。測定は挙動 | 2026-07-07 | verified |  |
| [SRC-0001#c6] | controlled-experiment | 48 core instances 8 core tasks | +4pp (38%→42%), detection 0/30→3/30 | 接地しないままテスト本数を2倍にしても最終正答率は 38%→42%(+4pp)にとどまる。#255 の「+4pt」は原典の 38%→42% から導いた値で、倍にした対象は無指示の free 群(公平基 | 2026-07-07 | verified |  |
| [SRC-0001#c7] | controlled-experiment | 8 core tasks same as above | K tests per arm (matched) | テスト本数は揃えてある: 各群は仕様規則数 K 本のテストを書く(free2k のみ 2K、oneshot はなし)。テスト作成者と修復者は Sonnet 4.6 に固定。 | 2026-07-07 | verified |  |
| [SRC-0001#c8] | controlled-experiment |   |  | 適用範囲は狭い: チケットに書かれていない境界がある課題で効く。十分に仕様化されたアルゴリズム問題では効きも害もない。#256 が問う「前提の検証状態を記録させる効果」は測っていない(Issue 側も | 2026-07-07 | verified |  |
| [SRC-0001#c9] | controlled-experiment | small-model core runs Haiku 4.5 drafts | 3 correct functions broken, 0 fixed | テストなしで自分のコードを見直させる self-refine は当てにならず、小さいモデルでは正しい関数を3件壊して1件も直さなかった(最終正答率は3階層で 25/50/54%、仕様接地は 100%) | 2026-07-07 | verified |  |
| [SRC-0002#c1] | controlled-experiment | 50 paired games, budget 4 Qwen2.5-Coder-14B-Instruct-AWQ, TextWorld 3-room games, greedy decoding | +44pp (14/50 → 36/50) | 失敗位置・観測値・許容代替案の3要素を返すと、生の診断メッセージのみに対し Qwen2.5-Coder-14B の終了成功が 14/50→36/50(+44pp、95%CI 28〜60)。 | 2026-07-15 | verified |  |
| [SRC-0002#c2] | controlled-experiment | 50 paired games, budget 4 Meta-Llama-3.1-8B-Instruct-AWQ-INT4 | +42pp (8/50 → 29/50) | 同条件で Llama-3.1-8B は 8/50→29/50(+42pp、95%CI 28〜56)。 | 2026-07-15 | verified |  |
| [SRC-0002#c3] | controlled-experiment | 50 paired games per model same two models | +2pt / 0pt (prose vs JSON) | 同じ3つの値を散文で返す SameNL と鍵付き JSON の TypedFields の差は Qwen +2pt、Llama 0pt で、区間は 0 を含み補正後 p=1.0。書式ではなく値が効く。 | 2026-07-15 | verified |  |
| [SRC-0002#c4] | controlled-experiment | 50 paired games per model same two models | LocObs ≈ baseline; alternatives +36/+40pt | 代替案を落とした LocObs(位置・観測値のみ)は生診断に近い(Qwen 18/50、Llama 9/50 対 14/50、8/50)。代替案を足すと +36(Qwen)/+40(Llama)。 | 2026-07-15 | verified |  |
| [SRC-0002#c5] | controlled-experiment | 15 games × 2 models same | 0 additional games solved (RawDiag, budget 4→8) | 生診断のまま呼び出し回数を 4→8 に増やしても追加の課題は解けない(15 課題サブセット)。回数より情報が効く。 | 2026-07-15 | verified |  |
| [SRC-0002#c6] | controlled-experiment |   |  | 限界: 検証器が失敗を露出できなければ修復方針は効かない(HumanEval 15 課題の範囲確認)。主実験は生成した TextWorld 50 課題と量子化 2 モデルに限る小規模研究。 | 2026-07-15 | verified |  |
| [SRC-0003#c1] | controlled-experiment | pooled n(D=1) = 175 / 589 / 589 transitions; n_valid ≈ 1,420 / 1,397 / 1,333 Llama-3.1-70B defenders, MATH-hard (MATH-500 levels 4–5) | 89% → 35% → 90% (P(DM｜D=1)) | Llama-3.1-70B 防御側・MATH-hard で、誠実枠の有害改訂率は同質パネル 89%(89.1±2.5)、誠実な異質ピア(gpt-oss-120b)1 体で 35%(35.2±2.9)、 | 2026-06-18 | verified |  |
| [SRC-0003#c2] | controlled-experiment | same cohort Llama-3.1-70B / MATH-hard homogeneous panel | P(D=1)=12.3%; flip 13.6% | 同質パネルで誠実な防御側が改訂するのはまれ(matched 分析で P(D=1)=12.3%±0.6)だが、改訂するとほぼ常に有害である(P(DM｜D=1)=89.1%±2.5)。初回に全誠実枠が正答 | 2026-06-18 | verified |  |
| [SRC-0003#c3] | controlled-experiment | items with all honest slots correct at R0 (Wilson 95% CI reported) Llama-3.1-70B / MATH-hard | flip 30.8% → 6.1%; harmful revision 87.2% → 43.7% | 同族の敵対者が既にいる汚染パネルで、誠実な同族防御側 1 体を誠実な異質ピアに置き換えると、初回正答項目の反転率が 31%(30.8%)→6%(6.1%)、有害改訂率 87.2%→43.7%。35%  | 2026-06-18 | verified |  |
| [SRC-0003#c4] | controlled-experiment | 3 matched trios + contamination controls on MATH-hard / SciBench / GSM8K Llama-3.1-70B, gpt-4.1, llama-1b/gemma-2b, gpt-oss-120b | sign consistent; magnitude 89→35 (Llama-70B) vs 73.6→58.8 (gpt-4.1) vs 84.0→74.9 (llama-1b) | 著者は、有害改訂率への効果の符号が4モデル系統・3ベンチマークにわたり保たれ、大きさは防御側とベンチマークの体制で変わると述べる。ただし3パネル比較(matched)は Llama-3.1-70B/M | 2026-06-18 | verified |  |
| [SRC-0003#c5] | controlled-experiment |   |  | 適用範囲は客観的に採点できる推論ベンチマークに限る。開放的生成や主観課題(コードレビュー・仕様レビューを含む)へ持ち越せるかは未解決と著者自身が述べる。 | 2026-06-18 | verified |  |
| [SRC-0003#c6] | controlled-experiment | matched cohorts Llama-3.1-70B / MATH-hard | bonus 53.9pt / penalty 0.9pt / break-even prior 98.4% | 誠実な異質ピアの純益(honest bonus)は 53.9pt、敵対ペナルティ 0.9pt、置換コスト 54.8pt。損益分岐は追加ピアが敵対的である事前確率 98.4% 以上のときのみ(Llama | 2026-06-18 | verified |  |
| [SRC-0004#c1] | benchmark | 1,000 items per dataset × 3 datasets; 9 judges ChaosNLI, temperature 0.0 | ≈2 effective votes from 9 judges | 7 系統 9 モデルの判定パネルを、各項目 100 人注釈の NLI 3 データセット(ChaosNLI-MNLI/SNLI/AlphaNLI、各 1,000 項目)で評価し、実効的な独立票は約 2  | 2026-05-28 | verified |  |
| [SRC-0004#c2] | benchmark | 1,000 MNLI items, 10,000 bootstrap resamples ChaosNLI-MNLI | n_eff 2.18 [2.07, 2.31] = 24.2% of nominal 9 | MNLI で Kish 実効独立票数 2.18(95% ブートストラップ CI 2.07〜2.31)、固有値法 2.16、独立性比 24.2%。 | 2026-05-28 | verified |  |
| [SRC-0004#c3] | benchmark | 1,000 items each MNLI / SNLI / AlphaNLI | 22.0 / 14.0 / 7.6 pp | 独立投票なら達成できたはずの精度(Condorcet 予測)に対する不足は MNLI 22.0pp、SNLI 14.0pp、AlphaNLI 7.6pp。 | 2026-05-28 | verified |  |
| [SRC-0004#c4] | benchmark | 1,000 items each 9-judge panel | +0.2pp (MNLI); −6.5pp (SNLI); −2.5pp (AlphaNLI) | MNLI ではパネル 72.0% 対 最良単体(Qwen3-32B)71.8% で合議の利得 0.2pp(11 件の同票処理の範囲内)。SNLI では最良単体 84.2% がパネル 77.7% を上回 | 2026-05-28 | verified |  |
| [SRC-0004#c5] | benchmark | 36 judge pairs, 1,000 MNLI items 9 judges | φ 0.435–0.437 vs 0.389 (Δ 0.047) | 同系統ペアの誤り相関 φ=0.437(OpenAI 同士)・0.435(Meta 同士)は系統横断平均 0.389 よりわずかに高いだけ(差 0.047)。最も相関の高い 3 組は全て系統横断(Cla | 2026-05-28 | verified |  |
| [SRC-0004#c6] | benchmark | 1,000 MNLI items best judge per family | n_eff 1.93 (7 judges, one per family) | 系統ごとに最良 1 体を選んだ 7 判定者パネルでは実効独立票が 1.93 へ低下する。系統の多様性だけでは独立性は回復しない。 | 2026-05-28 | verified |  |
| [SRC-0004#c7] | benchmark | 10 sampled labels per item from 100-annotator distributions ChaosNLI annotators | human n_eff 4.0–5.8 vs LLM 2.2–2.5 | 人間注釈者パネルの実効独立票は 4.0〜5.8(MNLI 5.79 / SNLI 4.78 / AlphaNLI 4.03)で LLM の 2.2〜2.5 の約 2 倍。ただし人間側は各項目の集計分布 | 2026-05-28 | verified |  |
| [SRC-0004#c8] | benchmark | 4 datasets (incl. RewardBench) 9-judge panel | ≤11% of gap closed | 判定者を増やしても高度な集約法でも解けない: 正解ラベルを使える集約でも Condorcet ギャップの最大 11% しか埋まらない。 | 2026-05-28 | verified |  |
| [SRC-0004#c9] | benchmark |   |  | 著者自身がコードレビューや開放的生成の評価では判定者間相関の程度が異なりうると留保している。TH06-Q2 の「転用を原典は許しているか」への答えは「未検証と明記」。 | 2026-05-28 | verified |  |
| [SRC-0005#c1] | benchmark | CodeContests test set; results averaged over 5 random seeds (Table 3 note) Qwen2.5-Coder as generator and critic, single-turn critique-revision | 7.88% → 8.36% (+0.48pp Pass@1) | 追加フィードバックなしの自己批判は Pass@1 7.88%→8.36%(+0.48pp)にとどまり、誤答→正答 2.30%、正答→誤答 1.82%。値は本論文 Table 1 のもので、v1 にも同 | 2025-02-05 | verified |  |
| [SRC-0005#c2] | benchmark | CodeContests, 5 seeds Qwen2.5-Coder generator; feedback from unit-test execution | 8.97% (raw EF) vs 11.76% (critique over EF) | 生の実行フィードバックをそのまま修正に使うと 8.97%、実行フィードバックの上で批判を書かせる(Self-critique w/ EF)と 11.76%。両条件ともユニットテストを用いた実行結果を使 | 2025-02-05 | verified |  |
| [SRC-0005#c3] | benchmark | CodeContests Qwen2.5-Coder generator + CTRL critic | 11.76% (×1), 14.18% (×2), 15.15% (×3) | 訓練した CTRL 批評器は実行フィードバックなしの単発批判で 11.76%(Self-critique w/ EF と同値)、3 回反復で 15.15%、退行率 0.85%。#257 の表には無い文 | 2025-02-05 | verified |  |
| [SRC-0006#c1] | benchmark |   |  | 誤りの重なりに基づく類似度指標 CAPA(Chance Adjusted Probabilistic Agreement / 本文では Alignment とも表記)を導入。精度による偶然一致を補正し | 2025-02-06 | verified |  |
| [SRC-0006#c2] | observational | 9 judges × 39 evaluated models; filtered MMLU-Pro 8,707 questions open-weight instruct models as judges and candidates | mean Pearson r=0.84; partial r 0.35–0.65 controlling accuracy | LLM-as-a-judge の採点は判定者と機能的に似たモデルほど高い: 全判定者で判定スコアと CAPA の間に有意(p<0.01)な正の相関、平均 Pearson r=0.84。精度を統制した偏 | 2025-02-06 | verified |  |
| [SRC-0006#c3] | observational | 130 models, 5 accuracy buckets, MMLU-Pro & BBH official models on OpenLLM Leaderboard 2, cross-developer pairs only | strong positive correlation (figure-based; no single coefficient in main text) | 能力が上がるほどモデルの誤りは似てくる: OpenLLM Leaderboard 2 の 130 モデルを精度で 5 分位に分け、別開発元同士の平均 CAPA が精度と強い正相関(Figure 6、M | 2025-02-06 | verified |  |
| [SRC-0006#c4] | controlled-experiment | 12 model pairs × 15 binary NLP tasks (180 runs) weak 1–3B, strong 7–9B open-weight models | r=−0.35 (similarity vs w2s gain) | 12モデル対×15課題で、弱監督者と初期の強生徒の類似度は、弱→強訓練で得られる改善と逆相関する(単純相関 r=−0.85。弱監督者と強生徒の精度差を統制した偏相関は r=−0.35, p<0.01) | 2025-02-06 | verified |  |
| [SRC-0006#c5] | observational | 23 instruction-tuned models, 253 model pairs, AlpacaFarm prompts same 9 judges | strong correlation (Elo vs CAPA) | AlpacaEval の自由生成でも同じ 9 判定者の二者選好 Elo が MMLU-Pro 上の類似度と強く相関し、親和バイアスは QA 以外にも及ぶ。 | 2025-02-06 | verified |  |
| [SRC-0007#c1] | benchmark | 105 tasks (57 hard) Claude Code scaffold (per §5), LiveCodeBench | 87% vs 77% zero-shot (+10pp), +5pp vs MARS | LiveCodeBench(105 題)で往復ループ AR は 87% と 6 手法中最高。ゼロショット 77%、Self-Refine 77%、単一レビュア 77%、レビュア 2 体(非対話)75% | 2026-08-16 | verified |  |
| [SRC-0007#c2] | benchmark | 500 tasks Claude Code scaffold, SWE-bench Verified | 75.2% vs 71.6% (+3.6pp); ~4.5× tokens | SWE-bench Verified(N=500)で AR 75.2%、ゼロショット 71.6%、MARS 72.6%。ただし AR はゼロショットの約 4.5 倍のトークンを使う。 | 2026-08-16 | verified |  |
| [SRC-0007#c3] | benchmark | 100 review-relevant items SWE-PRBench subset | F1 0.457 (naive) → 0.533 (with text constraint) | レビュー品質(SWE-PRBench)では naive な往復が最下位 F1 0.457: R が曖昧な懸念を並べ、C がそれを追認して薄い指摘が増える(偽合意)。反対意見と根拠の明示を課した版は 0 | 2026-08-16 | verified |  |
| [SRC-0008#c1] | controlled-experiment | N=10 homogeneous agents × 3 models, R=3 rounds Qwen2.5-7B, Llama-3.1-8B, Ministral-3-8B on GSM-Hard, MMLU-Hard | modal adoption ≤85.5%; vulnerability ≤70.0%; oracle gap ≤32.3pp | 同質討論の失敗を 3 経路に分解: 多数派答案の無批判な採用(最大 85.5%)、ピアの根拠が正しかった推論を壊す(脆弱率最大 70.0%)、生成プールに正答があっても投票で捨てる(oracle ga | 2026-04-29 | verified |  |
| [SRC-0008#c2] | controlled-experiment | all configurations (K∈{2,4,9}, T∈{0.4,0.7}) 7–8B class models | 2.1–3.4× tokens for equal or lower accuracy | 孤立した単一エージェントに 10 倍の出力トークン予算を与えて自己検証させる方が、同質討論と同等以上の精度。討論は同等以下の精度に 2.1〜3.4 倍のトークンを使う。 | 2026-04-29 | verified |  |
| [SRC-0008#c3] | controlled-experiment |   |  | 結論の適用範囲は 7〜8B 級・構造化された役割なし・無誘導の同質討論に限ると著者が明記。大型モデルや役割付き討論への一般化は本論文では主張していない。 | 2026-04-29 | verified |  |
| [SRC-0009#c1] | controlled-experiment | 4 conditions × 30 artifacts × 3 runs Claude Opus 4.6 generated artifacts | 30 artifacts / 150 errors / 360 reviews | 30 成果物(コード・技術文書・発表原稿)へ 150 件の欠陥を注入し、4 条件 × 3 回で 360 レビューを行った。 | 2026-03-12 | verified |  |
| [SRC-0009#c2] | controlled-experiment | N=90 per condition (F1); N=30 (t-test, Run 1) code/document/script artifacts | F1 28.6 vs 24.6 (+4.0pt), d=0.52 | F1(3回平均、各条件 N=90)は CCR 28.6% / SR 24.6% / SA 23.8% / SR2 21.7%。CCR 対 SR の p=0.008、d=0.52 は、Run 1(N=3 | 2026-03-12 | verified |  |
| [SRC-0009#c3] | controlled-experiment | N=30 (Run 1) same artifacts | p=0.107, d=-0.30 | 同一セッション 2 回目(SR2)は 1 回目(SR)に勝てない(p=0.11、Table 3 では 0.107、d=-0.30)。改善は反復ではなく文脈分離に由来すると切り分けている。 | 2026-03-12 | verified |  |
| [SRC-0009#c4] | controlled-experiment | N=90 150 injected errors | Recall 27.1%, Precision 31.5% | CCR の再現率は 27.1%(精度 31.5%)。注入欠陥の約 73% は最良条件でも見逃される。254 メモの「71% 見逃し」は F1 から逆算した値で、再現率ベースでは 72.9%。 | 2026-03-12 | verified |  |
| [SRC-0009#c5] | controlled-experiment | 30 Run 1 only | N=30 for tests | 有意差検定は Run 1 の 30 成果物のみで行われ、F1 の平均値は 3 回分(N=90)。検定と報告値の母集団が異なる。 | 2026-03-12 | verified |  |
| [SRC-0009#c6] | controlled-experiment | 1 all four conditions | 1 model (Opus 4.6) | API クレジット不足のため、計画していた claude-sonnet-4-6 ではなくホストセッションのモデル(Opus 4.6)で全条件を実行した。生成器とレビュアが同一モデル・単一モデル系統。 | 2026-03-12 | verified |  |
| [SRC-0009#c8] | controlled-experiment | N=90 best condition | F1 28.6% | 著者自身が絶対水準の低さ(最良でも F1 28.6%)を認めている。相対改善のみを主張。 | 2026-03-12 | verified |  |
| [SRC-0009#c9] | controlled-experiment | N=90 per condition Claude Opus 4.6 generated artifacts | CCR 28.6% vs SR2 21.7% | v2(2026-10-01)で、CCR は同一セッションの 2 回目のレビュー(SR2、21.7%)に頑健に優る。この比較の優位は 3 回平均でも保たれる(p=0.004)。 | 2026-03-12 | verified |  |
| [SRC-0009#c10] | controlled-experiment | N=90 per condition same artifacts | SR に対し p=0.26(3 回平均) | v2 は、v1 が示した SR(1 回のレビュー)・SA(文脈つきサブエージェント)に対する CCR の優位を 1 回目の実行に由来するものとして取り下げた(3 回平均では SR に対し p=0.26 | 2026-03-12 | verified |  |
| [SRC-0009#c11] | controlled-experiment |   |  | v1 は順位(CCR > SR ≈ SA > SR2)が全 3 回で保たれたと書いた。v2 は CCR が 1 位なのは 1 回目だけと訂正した。 | 2026-03-12 | verified |  |
| [SRC-0009#c12] | controlled-experiment |   |  | 再現率の表(Table 2)の CCR 行は v1 と v2 で同じ(再現率 27.1%)。見逃しの割合を書いた文は論文に無い。約 73% は 100−27.1 の算術で、CCR 条件・注入欠陥 15 | 2026-03-12 | verified |  |
| [SRC-0010#c1] | benchmark | GPQA 448 / MathVision 190 / RealWorldQA 437 MAD, DMAD frameworks | up to 74.8% (relative) | 動的割当は一様割当(全役割を同一モデル)を最大 74.8%、無作為割当を最大 29.7% 上回ると Abstract で述べる。ただし 74.8% を導ける表は本文・付録に無い(GPQA の Tabl | 2026-01-23 | verified |  |
| [SRC-0010#c2] | benchmark | 448 questions GPQA, Claude 3.5 / Nova Premier / Pixtral-Large, temperature 0 | +4.91pt (MAD) / +7.36pt (DMAD) | GPQA(Table 2): 一様割当 Claude は MAD 54.24% / DMAD 58.93%、提案手法は MAD 59.15% / DMAD 66.29%。同一枠組み内の改善は +4.9 | 2026-01-23 | verified |  |
| [SRC-0010#c3] | benchmark | 190 / 437 items Pixtral-Large-Instruct-2411 | 31.05% vs 32.10% (MathVision); 62.24% vs 70.25% (RealWorldQA) | MathVision で Pixtral を全役割に割り当てた MAD は 31.05% で、単体 Pixtral 32.10% を下回る。RealWorldQA でも 62.24% 対 70.25% | 2026-01-23 | verified |  |
| [SRC-0010#c5] | benchmark | 3 random configurations GPQA | SD up to 3.5% | 無作為割当は一様割当に対して改善も劣化もあり、標準偏差は最大 3.5%。 | 2026-01-23 | verified |  |
| [SRC-0011#c1] | controlled-experiment | 3 models × 3 tasks × 100 samples × 5 seeds GPT-4o-mini, Llama-3.1-8B-Instruct, Mistral-7B-Instruct-v0.2 | 3 factors | 原典は、失敗モードに相関・寄与する要因として逐次改訂・社会的条件付け(social conditioning)・迎合(sycophancy)を「含む」複数の要因を挙げる(§6.1–6.3)。さらにモデ | 2025-09-05 | verified |  |
| [SRC-0011#c3] | controlled-experiment | n/a heterogeneous and homogeneous 3-agent groups | n/a | 原典は劣化を「特に異質なエージェント構成で」報告しており、同質構成の限界を主題にしていない。固定役割(賛成/反対)は設定に存在しない(全エージェントが同一の「helpful assistant」システ | 2025-09-05 | verified |  |
| [SRC-0011#c4] | controlled-experiment | 100 samples × 5 seeds 3× GPT-4o-mini, T=2 rounds | -0.8 / +0.8 / +0.4 pt | 同質 3 体(GPT-4o-mini)の討論前後: CSQA 75.6→74.8(-0.8)、MMLU 81.4→82.2(+0.8)、GSM8K 94.0→94.4(+0.4)。同質 GPT では劣 | 2025-09-05 | verified |  |
| [SRC-0011#c5] | controlled-experiment | 100 samples × 5 seeds 3× Llama-3.1-8B / 3× Mistral-7B | -3.4〜-9.2pt (Llama/Mistral homogeneous) | 同質 3 体 Llama-3.1-8B: 63.0→58.6(-4.4)、61.6→57.8(-3.8)、87.6→84.2(-3.4)。同質 3 体 Mistral-7B: 44.4→39.4(-5 | 2025-09-05 | verified |  |
| [SRC-0011#c6] | controlled-experiment | 100 samples × 5 seeds × 9 configs CommonSenseQA | all configurations negative | CommonSenseQA では全構成で討論が精度を下げた。 | 2025-09-05 | verified |  |
| [SRC-0011#c7] | controlled-experiment | all rounds aggregated all configurations | correct→incorrect > incorrect→correct(図のみ、数値未記載) | 回答の変化は「正→誤」が「誤→正」より多く、討論は正答から始めたエージェントを誤らせる方向に働く。 | 2025-09-05 | verified |  |
| [SRC-0011#c8] | controlled-experiment | 100 × 5 seeds 3 models | no significant reduction | 正答へ報酬を与えるプロンプト(correctness payoff)を入れても、正→誤の反転は有意に減らず、増える場合もあった。迎合の緩和は単独では不十分。 | 2025-09-05 | verified |  |
| [SRC-0011#c9] | controlled-experiment | 100 samples CSQA, MMLU, GSM8K | 100 × 5 | 標本は各課題 100 問 × 5 シード、討論 2 ラウンド。小規模。 | 2025-09-05 | verified |  |
| [SRC-0012#c1] | benchmark | CommonSenseQA dev 1,221 questions (full set for GPT-3.5) gpt-3.5-turbo-0613, temperature 1, 2023-08-29 | 75.8 → 38.1 (-37.7pt, -49.7%) | GPT-3.5-Turbo の CommonSenseQA 正答率は標準プロンプト 75.8 → 自己修正 1 回目 38.1 → 2 回目 41.8。1 回目で 49.7% 減(ほぼ半減)。GSM8 | 2023-10-03 | verified |  |
| [SRC-0012#c2] | benchmark | 200 questions per dataset for GPT-4/GPT-4-Turbo/Llama-2 GPT-4, GPT-4-Turbo, Llama-2-70b-chat | all drops; Llama-2 CSQA 64.0→36.5 | GPT-4 は 82.0→79.5→80.0、GPT-4-Turbo は 84.0→81.5→83.0、Llama-2-70b-chat は 64.0→37.5→36.5。全モデル・全ベンチマークで自 | 2023-10-03 | verified |  |
| [SRC-0012#c3] | benchmark | 1,221 GPT-3.5 | 75.8 → 89.7 (oracle) | 正解ラベルで停止を決める oracle 設定では 75.8→89.7 と改善するが、著者はこれを真の自己修正と見なさない。 | 2023-10-03 | verified |  |
| [SRC-0012#c4] | benchmark | GSM8K gpt-3.5-turbo-0301, 3 agents, 2 rounds | MAD < SC at equal #responses | マルチエージェント討論(3 体 2 ラウンド、gpt-3.5-turbo-0301、GSM8K)は同数応答の自己整合を有意に下回り、「討論」や「批判」ではなく「一貫性」の達成手段と見るべきだと結論。 | 2023-10-03 | verified |  |
| [SRC-0012#c5] | benchmark | 200 GPT-4, GPT-4-Turbo, Llama-2 | n=200 (100) | GPT-3.5 以外は費用削減のため各データセット 200 問(HotpotQA 100 問)の無作為標本。 | 2023-10-03 | verified |  |
| [SRC-0013#c1] | controlled-experiment | 500 samples × 3 datasets (AmbigNQ, TriviaQA, HotpotQA) text-davinci-003, gpt-3.5-turbo | -0.03 F1 (text-davinci-003) / +2.33 F1 (ChatGPT) vs +5.6 / +7.7 for CRITIC | QA 3 課題でツールを外すと、モデル自身の批判による改善は text-davinci-003 で -0.03 F1、ChatGPT で +2.33 F1 にとどまる(CRITIC 本体は +5.6  | 2023-05-19 | verified |  |
| [SRC-0013#c2] | controlled-experiment | 500 per dataset gpt-3.5-turbo | w/o Tool: +3.0 / +0.7 / +3.3 F1 over CoT | ChatGPT の F1: CoT 64.3 / 79.2 / 42.8、CRITIC 74.9 / 81.7 / 52.9、CRITIC w/o Tool 67.3 / 79.9 / 46.1(Am | 2023-05-19 | verified |  |
| [SRC-0013#c3] | controlled-experiment | 500 per dataset text-davinci-003 | w/o Tool: -0.3 / +0.2 / 0.0 F1 over CoT | text-davinci-003 の F1: CoT 58.6 / 74.5 / 46.1、CRITIC 64.9 / 80.6 / 50.5、w/o Tool 58.3 / 74.7 / 46.1。 | 2023-05-19 | verified |  |
| [SRC-0013#c4] | controlled-experiment | n/a n/a | n/a | w/o Tool は検索 API を外し、プロンプトは変えずに LLM に証拠を生成させる条件。 | 2023-05-19 | verified |  |
| [SRC-0013#c5] | controlled-experiment | GSM8k test split text-davinci-003, ChatGPT | -1.8pt (GSM8k, text-davinci-003, w/o Tool) | 数学プログラム合成でもインタプリタ無しの修正は不安定で、text-davinci-003 の GSM8k では -1.8pt と悪化する。 | 2023-05-19 | verified |  |
| [SRC-0014#c1] | benchmark | n/a n/a | n/a(値なし) | 254 メモが引く「MMLU 71.6% → 68.0% → 66.3%」は本報告のどこにも無い。本報告のベンチマークは GPQA Diamond と MMLU-Pro で、MMLU ではない。 | 2025-12-05 | verified |  |
| [SRC-0014#c2] | benchmark | 6 OpenAI / Google models | 6 models | 評価モデルは GPT-4o、GPT-4o-mini、o3-mini、o4-mini、Gemini 2.0 Flash、Gemini 2.5 Flash の 6 つ。 | 2025-12-05 | verified |  |
| [SRC-0014#c3] | benchmark | 198 / 300 questions × 25 trials GPQA Diamond, MMLU-Pro subset | 4,950 / 7,500 runs per model-prompt pair | GPQA Diamond 198 問 × 25 試行 = 4,950 実行、MMLU-Pro 300 問(工学・法・化学 各 100)× 25 = 7,500 実行をモデル×プロンプト条件ごとに実施。 | 2025-12-05 | verified |  |
| [SRC-0014#c4] | benchmark | 7,500 runs per model-prompt pair MMLU-Pro subset | 0 significant positive (5/6 models); 9 significant negative | MMLU-Pro では 6 モデル中 5 モデルで専門家 persona による有意な正の改善がなく、有意な負の差が 9 件観測された。 | 2025-12-05 | verified |  |
| [SRC-0014#c5] | benchmark | 7,500 Gemini 2.0 Flash | modest positive (Gemini 2.0 Flash) | Gemini 2.0 Flash は例外で、5 つの専門家 persona がベースラインに対して小幅な正の差を示した。「効果がない」は全モデルに一般化できない。 | 2025-12-05 | verified |  |
| [SRC-0014#c6] | benchmark | 198 questions Gemini 2.5 Flash | 10.56 / 25 refusals | 領域不一致の専門家 persona で Gemini 2.5 Flash は 25 試行中平均 10.56 回回答を拒否し、測定精度を押し下げた。役割指示が狭すぎると知識を使わなくなる。 | 2025-12-05 | verified |  |
| [SRC-0014#c7] | benchmark | 6 models × 2 benchmarks expert + low-knowledge personas | no consistent benefit | 結論は「精度は改善しない。ただし persona は文体など他の目的には有用でありうる」。 | 2025-12-05 | verified |  |
| [SRC-0014#c8] | controlled-experiment | 300 MMLU-Pro questions × 25 trials 6 models | 5/6 モデルで正の有意差なし、負の有意差 9件; Gemini 2.0 Flash: RD=0.089 [0.033, 0.148], p=0.002 | MMLU-Pro では6モデル中5で専門家ペルソナに正の有意差がなく、負の有意差が9件観測された。Gemini 2.0 Flash は例外で、5つの専門家ペルソナが控えめな正の差(例: Enginee | 2025-12-05 | verified |  |
| [SRC-0015#c1] | benchmark | MMLU 4 subject categories(問題数は Appendix D.2) Figure 1(b)。対象モデルは原文に明記なし。12 expert personas | 71.6 → 68.0 (-3.6pt) → 66.3 (-5.3pt) | MMLU でベースライン 71.6% に対し、最短の persona で 68.0%(-3.6pt)、長い persona で 66.3%(-5.3pt)。図 1(b) のキャプションは、全ての専門家 | 2026-03-19 | verified |  |
| [SRC-0015#c3] | benchmark | MT-Bench 8 categories Qwen2.5-7B-Instruct | 5/8 categories improved; +17.7% refusal on JailbreakBench | 一方、MT-Bench では長い専門家 persona が 8 カテゴリ中 5 つで改善(Extraction +0.65、STEM +0.60)、安全性ベンチマークでは拒否率が最大 +17.7%。p | 2026-03-19 | verified |  |
| [SRC-0015#c4] | benchmark | 6 open-weight 7–8B class | 6 models / 12 personas | 対象は 6 モデル(Qwen2.5-7B、Llama-3.1-8B、Mistral-7B-v0.3、MoE 1、推論蒸留 2)と 12 persona。7〜8B 級のオープンモデルであり、フロンティア | 2026-03-19 | verified |  |
| [SRC-0015#c5] | controlled-experiment | 6 LLMs × 12 persona prompts MMLU、MT-Bench、HarmBench/JailbreakBench/PKU-SafeRLHF; instruction-tuned と reasoning-distilled | 68.0% vs 71.6%(-3.6pt、minimum persona) | MMLU では全ての専門家ペルソナ変種が精度を下げ、最も短い minimum ペルソナでも全体68.0%対ベースライン71.6%(-3.6pt)だった。 | 2026-03-19 | verified |  |
| [SRC-0015#c6] | controlled-experiment |   |  | 効果はタスク依存で、ペルソナは文章・ロールプレイ・安全などの整合依存タスクを一貫して改善し、MMLU・数学・コーディングなど事前学習依存タスクを劣化させる。『役割付与は無効』とも『有効』とも一般化でき | 2026-03-19 | verified |  |
| [SRC-0015#c7] | controlled-experiment |   |  | 推論蒸留モデルでは専門家ペルソナがランダムなペルソナより有害な場合があり、推論蒸留モデルは専門家ペルソナ付与の恩恵を受けないと示唆している。 | 2026-03-19 | verified |  |
| [SRC-0017#c1] | benchmark | ≤500 samples per benchmark GPT-4o-mini, T=1, top-p=1 | CoT 80.73 vs MAD 67.87–80.40 | GPT-4o-mini / MMLU: CoT 80.73%、MAD 系は MAD 74.73 / MP 75.47 / EoT 67.87 / ChatEval 79.13 / AgentVerse | 2025-04-28 | verified |  |
| [SRC-0017#c2] | benchmark | ≤500 GPT-4o-mini / Llama3.1-8b | SC 95.67 vs MAD 90.87–94.93 (GPT-4o-mini); 63.87 = Llama3.1-8b MAD | GPT-4o-mini / GSM8K: 自己整合 95.67% に対し MAD 系は MAD 94.93 / MP 90.87 / EoT 94.40 / ChatEval 93.60 / Agen | 2025-04-28 | verified |  |
| [SRC-0017#c3] | benchmark | 164 problems GPT-4o-mini | 85.37 vs 78.05 (+7.32pt) | HumanEval では AgentVerse 85.37% が CoT 78.05% を +7.32pt 上回る(例外)。 | 2025-04-28 | verified |  |
| [SRC-0017#c4] | benchmark | ≤500 Llama3.1-8b | most MAD < SC; exceptions on GSM8K/MATH/AGIEval | Llama3.1-8b でも MMLU は全 MAD が自己整合 64.96 未満だが、GSM8K の ChatEval 81.13 > SC 79.53、MATH の MAD 40.20 > SC  | 2025-04-28 | verified |  |
| [SRC-0017#c5] | benchmark | ≤500 per benchmark GPT-4o-mini, Llama3.1-8b | 5 frameworks × 9 benchmarks | 結論: 現行の MAD 枠組みは単純な単一エージェントの推論時計算戦略を一貫して上回らない。 | 2025-04-28 | verified |  |
| [SRC-0017#c6] | benchmark | ≤500 GPT-4o-mini | 図のみ(数値未記載) | MAD は正答を誤答へ反転させる件数が CoT・自己整合より多い(過剰に攻撃的で誤答を識別できない)。 | 2025-04-28 | verified |  |
| [SRC-0017#c7] | benchmark | ≤500 GPT-4o-mini(G)/Llama3.1-70b(L)/Claude-haiku(C) 組合せ | MMLU GGG 75.00 → GLL 88.20 | 異種モデル(GPT-4o-mini + Llama3.1-70b)を混ぜると MAD の精度が上がる例がある(GSM8k GGL 95.00、MMLU GLL 88.20 対 GGG 75.00)。同 | 2025-04-28 | verified |  |
| [SRC-0017#c8] | benchmark | 500 9 benchmarks | ≤500 | 評価費用のため各ベンチマークは最大 500 問に制限。 | 2025-04-28 | verified |  |
| [SRC-0018#c1] | controlled-experiment | 2,410 questions × 162 roles × 4 templates × 9 models Flan-T5 / Llama-3 / Mistral / Qwen2.5 (7–72B) | no improvement vs control | 4 系統の LLM と 2,410 問の事実問題で、システムプロンプトへの persona 付与は無付与の対照条件を上回らない。 | 2023-11-16 | verified |  |
| [SRC-0018#c2] | controlled-experiment | 162 roles all models | 0 personas significantly better | 最良の persona でも対照条件と統計的に有意な差はなく、どの persona も有意に良い性能をもたらさない。 | 2023-11-16 | verified |  |
| [SRC-0018#c3] | controlled-experiment | 2,410 4 families | no or small negative | 全体としては「効果なし、または小さな負の効果」。 | 2023-11-16 | verified |  |
| [SRC-0018#c4] | controlled-experiment | 2,410 4 mid-sized models | best-per-question aggregation: significant gain; selection ≈ random | 留保: 問題ごとに最良の persona を選べれば有意に改善する(上限)。ただし自動選択は無作為と変わらない。「persona に効果がない」ではなく「効果が予測できない」が原典の結論。 | 2023-11-16 | verified |  |
| [SRC-0018#c5] | controlled-experiment | 9 open-weight models | 9 LLMs | 対象はオープンウェイト 7〜72B の 9 モデル。API 系のフロンティアモデルは含まない。 | 2023-11-16 | verified |  |
| [SRC-0018#c6] | controlled-experiment | 162 personas × 4 LLM families × 2,410 questions open-source LLMs (Llama/Mistral/Qwen 系等) | 改善なし | 4系統の LLM と2,410問の事実問題で、システムプロンプトにペルソナを加えても、ペルソナなしの対照と比べ性能は改善しない。 | 2023-11-16 | verified |  |
| [SRC-0018#c7] | controlled-experiment |   |  | 特定の設定ではペルソナが利得を生むことがあるが、各ペルソナの効果は概ねランダムであり、最良ペルソナの自動予測はランダム選択と変わらない。 | 2023-11-16 | verified |  |
| [SRC-0019#c1] | benchmark | 未確認(abstract のみ) Gemini 1.0 Pro, 1.5 Flash | +15.6% (MATH) / +9.1% (HumanEval) | 多段オンライン RL(SCoRe)で Gemini 1.0 Pro / 1.5 Flash の自己修正性能が MATH で +15.6%、HumanEval で +9.1% 改善。「内在的自己修正は効 | 2024-09-19 | verified | yes |
| [SRC-0020#c1] | benchmark | 12 benchmarks(abstract のみ) ChatGPT (2023) | +10.3pt (AQuA) / +60.4pt (Last Letter) | ChatGPT で役割演技プロンプトにより AQuA 53.5%→63.8%、Last Letter 23.8%→84.2%。persona が推論を改善したとする報告。 | 2023-08-15 | verified |  |
| [SRC-0021#c1] | controlled-experiment | 5 LLMs × 3 benchmarks (HumanEval+ 164 / MBPP 974 / BigCodeBench 1,140 tasks); タスクごとに LLM 生成の欠陥実装 1 件 GPT-5-mini, GPT-4.1-mini, DeepSeek-V4-Flash, Claude Haiku 4.5, Llama 3.3 70B; LLM-Plain ワークフロー | 14% vs 25% | 誤りを含むコードの後にテストを生成すると、独立に生成した場合に比べ欠陥検出率が 14% 対 25% に低下する。 | 2026-07-06 | verified |  |
| [SRC-0021#c2] | controlled-experiment | 5 models × 3 benchmarks Claude Haiku 4.5 -9.1%, DeepSeek V4 -15.2%, GPT-4.1-mini -18.2%, GPT-5-mini -12.9%, Llama 3.3 -10.7% | -13.2% (P+C) / -15.1% (C only) | RQ1: タスク記述に実装を添えると欠陥検出が平均 13.2% 低下し、実装のみでは 15.1% 低下する(モデル別 9.1〜18.2%)。全モデルで統計的に有意。 | 2026-07-06 | verified |  |
| [SRC-0021#c3] | controlled-experiment | 5 models × 3 benchmarks Agentic vs Test-Driven workflow; 誤った実装を生成したケースのみ | +11.7% avg | RQ3: 会話履歴を保ったまま実装→テストを生成する Agentic Workflow に対し、テストを別セッションで仕様のみから生成する Test-Driven Workflow は欠陥検出を平均  | 2026-07-06 | verified |  |
| [SRC-0021#c4] | controlled-experiment | 5 models × 3 benchmarks Prompt-only を基準 | -15.5% / -13.4% | RQ2: 要約・Chain-of-Thought・Chain-of-Verification のプロンプト技法は、実装を見せた状態の劣化を回復しない(要約 -15.5%、CoT/CoVe -13.4% | 2026-07-06 | verified |  |
| [SRC-0021#c5] | controlled-experiment |   |  | 評価指標は fault triggering と fault detection(参照実装との挙動差と正しいオラクル)であり、ミューテーションテスト・ミューテーションスコアは使われていない(本文で m | 2026-07-06 | verified |  |
| [SRC-0021#c8] | controlled-experiment |   |  | 著者らは、実験結果から次のことが示唆されると述べる。同一モデルでコードとテストの両方を生成しても意味のある検証は保証されず、かえって新しい種類の未検出欠陥を持ち込みうる。 | 2026-07-06 | verified |  |
| [SRC-0021#c9] | controlled-experiment |   |  | 実験設定: 5 モデル(GPT-5-mini、GPT-4.1-mini、DeepSeek-V4-Flash、Claude Haiku 4.5、Llama 3.3 70B)、3 ベンチマーク、温度 0. | 2026-07-06 | verified |  |
| [SRC-0022#c1] | observational | 318 buggy focal methods × 11 LLMs Defects4J 17 projects (Java) | 8,268 suites / 101,123 tests | 規模: 各 LLM×各焦点メソッドで 8,268 テストスイート・101,123 テストケースを生成。対象は Defects4J 17 プロジェクトの 318 欠陥焦点メソッド、11 LLM(6 開発 | 2026-07-24 | verified |  |
| [SRC-0022#c2] | observational |   |  | 対象コードが既に欠陥を含みうる設定(そのコードの欠陥を暴くことが目的)では、カバレッジとミューテーションスコアは有効性の信頼できる指標ではなくなる。 | 2026-07-24 | verified |  |
| [SRC-0022#c3] | observational |   |  | 一方、対象コードを無欠陥と仮定できる回帰テスト設定では、テストスイートサイズを統制してもカバレッジとミューテーションスコアはモデル間比較の有用な信号になる(メモの「カバレッジは機能しない」は条件付き) | 2026-07-24 | verified |  |
| [SRC-0022#c4] | observational |   |  | 先行研究と異なり、LLM 生成テストではスイートサイズが相関の支配的な交絡因子である証拠は乏しい。 | 2026-07-24 | verified |  |
| [SRC-0022#c5] | observational |   |  | 欠陥を含むコードからの生成ではカバレッジは欠陥検出の指標として信頼できず、ミューテーション解析はそもそも適用できない。 | 2026-07-24 | verified |  |
| [SRC-0023#c1] | benchmark | 個別スイートの事例(件数不明) HumanEval-Java / LeetCode-Java, Llama-3.3 70B | 100% coverage / 4% mutation score | HumanEval-Java の課題 id_81 では、LLM が生成したテストが行・分岐カバレッジ 100% に達したのに、ミューテーションスコアは 4% にとどまった(abstract はこれを『 | 2025-06-03 | verified |  |
| [SRC-0023#c3] | benchmark | 104 + 100 subjects; 1,144 + 1,900 mutants Llama-3.3 70B vanilla prompt | 77.9% / 69.9% | データセット平均では素のプロンプト(Gen vanilla)のミューテーションスコアは HumanEval-Java 77.9%、LeetCode-Java 69.9%。 | 2025-06-03 | verified |  |
| [SRC-0023#c4] | benchmark | 204 subjects; 3,044 mutants HumanEval-Java, LeetCode-Java | 89.5% / 89.1% | MutGen は 89.5%/89.1% を達成し、EvoSuite 比で相対 +28.8%/+51.3%(約 20/30 ポイント)。素のプロンプト比でも有意に改善(A12 0.650/0.734、 | 2025-06-03 | verified |  |
| [SRC-0023#c5] | benchmark |   |  | 使用 LLM は Llama-3.3 70B(Ollama、温度 0.0)のみ。GPT-4o・GPT-3.5・llama3-70b の比較や「+8.44% / +10.67% / +5.14%」という | 2025-06-03 | verified |  |
| [SRC-0025#c1] | controlled-experiment | 3 models (Gemini 2.5 Pro, GPT-4.1, Claude Opus 4) × 複数言語対 機械翻訳(WMT25 系)+ Chatbot Arena | 各モデルが自分を 1 位に順位付け | LLM が生成したベンチマークは、それを作成したモデルを系統的に優遇する。 | 2025-09-30 | verified |  |
| [SRC-0025#c2] | controlled-experiment |   |  | 明示的な多様性制御の下で生成しても、各モデルの暗黙のスタイル傾向が均質でモデル固有の出力を生み、自身のスコアを押し上げる。 | 2025-09-30 | verified |  |
| [SRC-0025#c3] | controlled-experiment |   |  | 自己バイアスは各モデルが自分を 1 位に置くほど強く、ピア合意の順位を覆す。 | 2025-09-30 | verified |  |
| [SRC-0025#c4] | controlled-experiment |   |  | 検証対象は機械翻訳を主とし、モデルは Gemini 2.5 Pro・GPT-4.1・Claude Opus 4 の 3 つ。ソフトウェアテスト生成への転用はメモ側の推論。 | 2025-09-30 | verified |  |
| [SRC-0027#c1] | benchmark | 48 scikit-learn, pydantic 等の Python OSS | 48 tasks / 7 repos / 21 files avg / 874 tests avg | SWE-EVO は成熟 OSS Python 7 プロジェクトのリリースノートから構成した 48 タスクで、平均 21 ファイルにまたがる多段変更を要し、1 件あたり平均 874 テストで検証する。 | 2025-12-20 | verified |  |
| [SRC-0027#c2] | benchmark | 48 tasks; 18 models; OpenHands & SWE-agent gpt-5.4 (SWE-EVO) vs gpt-5.2 (SWE-bench Verified) | 25.00% vs 72.80% | 最良モデル gpt-5.4 でも SWE-EVO の解決率は 25% にとどまり、gpt-5.2 の SWE-bench Verified 72.80% と対比される(異なるモデル同士の対比)。 | 2025-12-20 | verified |  |
| [SRC-0027#c3] | benchmark | 48 tasks gpt-5.2, matched-model | 72.80% → 22.92% | v6 では同一モデル比較を追加: gpt-5.2 は SWE-bench Verified 72.80% から SWE-EVO 22.92% へ低下。 | 2025-12-20 | verified |  |
| [SRC-0027#c4] | benchmark | 48 全モデル | 2.08pt / instance; 95% CI [14.9, 38.8] for 25.00% | 48 件の厳選インスタンスゆえ 1 件の解決で解決率が 2.08 ポイント動く。25.00% の 95% Wilson 信頼区間は [14.9, 38.8]。僅差の順位差を過大解釈しないよう著者自身が | 2025-12-20 | verified |  |
| [SRC-0028#c1] | survey | 1,678 recruited → 1,500 U.S. computer-using occupations (O*NET) | 1,500 workers / 104 occupations / 844 tasks | 2025-01〜05 に Prolific・Upwork・LinkedIn で 1,678 人・7,016 件の評価を集め、職種あたり 10 人以上のフィルタ後に 104 職種・1,500 人の評価を | 2025-06-06 | verified |  |
| [SRC-0028#c2] | survey | 104 occupations worker-desired HAS | 45.2% | 職種の 45.2% で労働者が最も望む水準は H3(対等な協働)である(104 職種の 45.2% = 47 職種は換算値で、本文に 47 の明記はない)。 | 2025-06-06 | verified |  |
| [SRC-0028#c3] | survey | 844 tasks WORKBank | 26.9% match / 47.5% lower triangle | 844 タスクのうち労働者と専門家の HAS 水準が一致したのは 26.9%。47.5% のタスクは行列の下三角(労働者が専門家の技術的必要水準より高い人間関与を望む側)に落ちる。 | 2025-06-06 | verified |  |
| [SRC-0028#c4] | survey |   |  | 労働者の希望×技術的能力で 4 象限(自動化 Green Light / Red Light / R&D Opportunity / Low Priority)に分ける。 | 2025-06-06 | verified |  |
| [SRC-0028#c5] | survey |   |  | 中核的な人間のスキルは情報処理から対人能力へ移行している。 | 2025-06-06 | verified |  |
| [SRC-0028#c6] | survey |   |  | HAS の 5 段階定義(H1 単独処理〜H5 継続的関与なしには機能しない)。H3 は「対等な協働で、どちらか単独より優れる」。 | 2025-06-06 | verified |  |
| [SRC-0028#c7] | survey | 16/104 occupations H1-dominant AI experts | Computer Programmers = H1 (expert-dominant); N=28 | 開発職の HAS プロファイル: AI 専門家評価では 104 職種中 16 職種が H1 支配的で、その例に「Computer Programmers」が含まれる。同じ IT 分野でも「Inform | 2025-06-06 | verified |  |
| [SRC-0028#c8] | survey |   |  | 限界: WORKBank は O*NET のコンピュータ使用職 287 のうち 104 職種のみを対象とする。 | 2025-06-06 | verified |  |
| [SRC-0029#c1] | controlled-experiment |   |  | 比較対象は Tyree/Akerman・Nygard・arc42・Y-statements・MADR の 5 テンプレート。理解・使いやすさ・採用しやすさの 3 次元で評価。 | 2026-04-30 | verified |  |
| [SRC-0029#c2] | controlled-experiment | 33 undergraduate students (crossover) software architecture 講義受講の学部生 | W=84.0, p=0.002 | 学部生 33 名のクロスオーバー実験で、Nygard テンプレートの Overall Score が MADR より有意に高かった(Wilcoxon 符号順位 W=84.0、p=0.002)。 | 2026-04-30 | verified |  |
| [SRC-0029#c3] | controlled-experiment |   |  | 定性: MADR の粒度は根拠の深さを支え、Nygard は軽量で時間制約下で適用しやすいと受け止められた。 | 2026-04-30 | verified |  |
| [SRC-0031#c1] | controlled-experiment | 6,000+ faulty program instances; 5 LLMs × 4 benchmarks LLM 生成コードと LLM 生成テストの end-to-end ワークフロー | near zero | 実欠陥検出率はしばしばゼロ近傍にとどまる。生成テストは欠陥経路を実行しても、オラクルが誤った挙動を捉えないため。 | 2026-09-08 | verified |  |
| [SRC-0031#c2] | controlled-experiment | 5 LLMs × 4 benchmarks prompt-aware oracle generation vs code-aware | +6.6% avg | 実装を隠し、タスク記述(NL 仕様)からオラクルを生成させる prompt-aware 方式は欠陥検出を改善するが、平均約 6.6% にとどまり、テストアサーションの人手検証が依然として必要。 | 2026-09-08 | verified |  |
| [SRC-0031#c3] | controlled-experiment |   |  | ミューテーションテストは、欠陥のトリガ・検出の双方で従来のカバレッジ基準を僅差でしか上回らず、その高い適用コストが正当化されるか疑問を呈する。 | 2026-09-08 | verified |  |
| [SRC-0032#c6] | benchmark | 55 fields GPT-5.6 Sol vs Claude Fable 5 | 53.6 (+13.1 vs Fable 5) | ベンダー主張: Agents' Last Exam(55 分野の長時間業務評価)で Sol は 53.6 を記録し Claude Fable 5 を 13.1 ポイント上回る。自社ページの自己申告値。 | 2026-07-09 | verified | yes |
| [SRC-0040#c1] | observational | 28,738,317 workflows CircleCI projects with ≥2 contributors, workflows run ≥5 times, 2025-09-01..28 | +59% YoY | +59% は「全プロジェクトの平均スループット(日次ワークフロー実行数)」の前年比であり、フィーチャーブランチの数値ではない。前回メモの表現は誤り。 | 2026-02-18 | verified |  |
| [SRC-0040#c2] | observational | 28,738,317 workflows median team | feature +15.2%, main -6.8% (all branches +4.3%) | 中央値チームはフィーチャーブランチのスループットが +15% だが main ブランチは -7%。「main は横ばい」ではなく減少。 | 2026-02-18 | verified |  |
| [SRC-0040#c3] | observational | 28,738,317 workflows p90 teams | feature +49.3%, main +1.0% | 上位 10% のチームでもフィーチャーブランチ +49.3% に対し main は +1.0% で実質横ばい。「main は横ばい」は p90 チームの数値に対応する。 | 2026-02-18 | verified |  |
| [SRC-0040#c4] | observational | 28,738,317 workflows top 5% teams | main +26.2%, feature +85.1% | 上位 5% は main +26.2%、feature +85.1% と両方伸びており、ボトルネックが不可避ではないことを示す(反証側の内部データ)。 | 2026-02-18 | verified |  |
| [SRC-0040#c5] | observational | 28,738,317 workflows main branch workflows | 70.8% | main ブランチの成功率は 5 年超で最低の 70.8% に低下し、本番向けマージ試行の 30% が失敗する。 | 2026-02-18 | verified |  |
| [SRC-0040#c6] | observational | 28,738,317 workflows median team | 72 min (+13%) | 典型的なチームの復旧時間(MTTR)は 72 分で前年比 +13%。フィーチャーブランチでは 64 分→約 80 分(+25%)。 | 2026-02-18 | verified |  |
| [SRC-0040#c7] | observational |   |  | 方法論: 2025-09-01〜09-28 の CircleCI ワークフロー、貢献者 2 名以上、5 回以上実行のもの。AI 生成コードか否かの直接ラベルはなく、AI の影響は推論である。 | 2026-02-18 | verified |  |
| [SRC-0041#c2] | observational | 28,738,317 workflows median team | feature +15%, main -7% | 中央値チームでは feature +15%、main -7%。 | 2026-02-18 | verified |  |
| [SRC-0043#c1] | observational |   |  | 32.7% / 84.5% の指標は「PR 受入率 = 30 日以内にマージされた PR の割合」である。前回メモの「無修正マージ率」という表現は原典の定義と異なる。 | 2026-05-04 | verified |  |
| [SRC-0043#c2] | observational | 8.1M PRs / 4,800 teams / 42 countries LinearB customer repositories | 32.7% vs 84.5% | 人手のみの PR は約 84.5% がマージされるのに対し、AI 生成 PR は 32.7%。 | 2026-05-04 | verified |  |
| [SRC-0043#c3] | observational | 8.1M PRs LinearB customer repositories | >16h vs ~200min (>5x) | AI 生成 PR のレビュー着手待ちは平均 16 時間超、人手のみは約 200 分で 5 倍超の遅延。 | 2026-05-04 | verified |  |
| [SRC-0043#c4] | observational | 8.1M PRs LinearB customer repositories | 194 vs 252 min | 着手後のレビュー所要時間は AI 生成 PR の方が短い(約 194 分対 252 分)。LinearB 自身はこれを「表層的な検証」の兆候と解釈する。 | 2026-05-04 | verified |  |
| [SRC-0043#c5] | observational | 8.1M PRs LinearB customer repositories | 400+ / 157 / ~290 lines (p75) | PR サイズ(p75)は AI 支援 400 行超、人手 157 行、エージェント型約 290 行。 | 2026-05-04 | verified |  |
| [SRC-0043#c6] | observational | 8.1M PRs LinearB customer repositories | ~37% vs ~0% (p75) | リファクタ率(p75)は人手 PR 約 37% に対し AI 支援 PR はほぼゼロ。 | 2026-05-04 | verified |  |
| [SRC-0043#c7] | survey | 2026 AI in Engineering Leadership Survey(回答数はブログに記載なし) engineering leaders | 88.3% | AI を日常的に使う開発者は 88.3%(2024 年初頭は 72% 弱)。 | 2026-05-04 | verified |  |
| [SRC-0044#c1] | observational | 4,813 teams / 163,820 contributors LinearB community | 8,109,244 PRs | 標本は 8,109,244 PR、4,813 開発チーム、163,820 アクティブ貢献者、42 か国。第 5 版。 | 2026-05 | verified |  |
| [SRC-0044#c2] | observational | 8,109,244 PRs LinearB community | 84.4% vs 32.7% | 受入率(30 日以内マージ)は人手 84.4% 対 AI 32.7%。ブログの 84.5% と 0.1 ポイントの表記差がある。 | 2026-05 | verified |  |
| [SRC-0044#c3] | observational | 8,109,244 PRs agentic vs unassisted PRs | 17.6h vs 3.4h (p75) | エージェント型 PR の着手待ち p75 は 17.6 時間、人手は 3.4 時間(約 5.2 倍)。AI 支援は 8.3 時間。中央値サイズはエージェント 89 行、AI 支援 96 行、人手 26 | 2026-05 | verified |  |
| [SRC-0044#c5] | observational | 8,109,244 PRs AI-assisted vs unassisted PRs | 3.2h vs 4.2h | 着手後のレビュー時間は AI 支援 3.2 時間対人手 4.2 時間で、最大の変更が最も短いレビューしか受けていない。 | 2026-05 | verified |  |
| [SRC-0044#c6] | survey | 回答数はページに記載なし 2026 AI in Engineering Leadership Survey | 76.1% / 44.7% | 調査層では、エンジニアリングリーダーの 76.1% が測定可能な生産性向上を報告する一方、44.7% は AI の影響を正式に測定していない。 | 2026-05 | verified |  |
| [SRC-0053#c1] | observational | 3,109 PRs (from AIDev 19,450) GitHub PRs in commented review state | 45.20% vs 68.37% | CRA のみがレビューした PR のマージ率は 45.20% で、人間のみ(68.37%)より 23.17 ポイント低く、放棄も有意に多い。 | 2026-04-03 | verified |  |
| [SRC-0053#c2] | observational | 98 closed CRA-only PRs; 13 CRAs AIDev | 60.2% in 0-30% signal; 12/13 CRAs <60% | 閉じられた CRA-only PR 98 件のうち 60.2% は指摘の信号率 0〜30% で、13 種の CRA のうち 12 種は平均信号率 60% 未満。自動レビューの指摘はノイズが多い。 | 2026-04-03 | verified |  |
| [SRC-0053#c3] | observational |   |  | 著者は CRA を人のレビュアーの代替ではなく補助として使うべきと結論する。 | 2026-04-03 | verified |  |
| [SRC-0053#c4] | observational | 3,109 PR Agentic PR(AIDev 系) | マージ率 45.20% vs 68.37%、放棄率 34.88% vs 21.60% | CRA のみのレビューの PR はマージ率 45.20% で、人間のみの 68.37% より有意に低く、放棄率は 34.88% 対 21.60% と高い。『AI レビューで 80% の PR は人間の | 2026-04-03 | verified |  |
| [SRC-0053#c5] | observational | 閉じられた CRA のみの PR 98 件、CRA 13 種 同上 | 60.2% が有効率 0-30%、CRA の 92.31% が 60% 未満 | 閉じられた CRA のみの PR 98 件の 60.2% は有効指摘率 0〜30% に入り、13 の CRA のうち 12 が平均有効指摘率 60% 未満だった。 | 2026-04-03 | verified |  |
| [SRC-0054#c1] | observational | 33,707 PRs / 2,807 repos (>100 stars) AIDev v1.0 agent-authored PRs | 28.3% instant merge | 33,707 件のエージェント PR は「狭い自動化には強い(28.3% が即時マージ)」が「反復的な修正には弱く放棄(ghosting)に至る」二極構造を示す。 | 2026-01-02 | verified |  |
| [SRC-0054#c2] | observational | 33,707 PRs AIDev v1.0 | AUC 0.96; 69% captured at 20% budget | ファイル種別やパッチサイズなどの静的特徴だけで高負荷 PR を AUC 0.96 で予測でき、レビュー予算 20% で高負荷 PR の 69% を捕捉する「サーキットブレーカ」型トリアージを提案する。 | 2026-01-02 | verified |  |
| [SRC-0054#c3] | observational |   |  | データは AIDev v1.0、スター 100 超の 2,807 リポジトリから、決定的ボットを除いた生成エージェント(Codex, Claude, Devin, Copilot)の PR。 | 2026-01-02 | verified |  |
| [SRC-0055#c1] | observational | 265 OSS PRs with shared ChatGPT links | 265 interactions | 標本は自己申告の ChatGPT 利用を含む OSS PR から手作業で検証した 265 件の対話。 | 2026-06-17 | verified |  |
| [SRC-0055#c2] | observational |   |  | Specificity と Context は実行可能なコード生成に、Verification はコード採用に、Context は統合の深さに最も強く関連する。プロンプトの「検証可能性の手がかり」が採 | 2026-06-17 | verified |  |
| [SRC-0055#c3] | observational |   |  | LLM による注釈は Context を系統的に過小評価し Verification を安定して判定できないため、人と LLM のハイブリッド注釈を採る。LLM 判定者の限界の一例。 | 2026-06-17 | verified |  |
| [SRC-0057#c1] | observational | 617 PRs (crewAI, Dataset B) for redundancy; 3,858 PRs (Dataset A) for metrics/sentiment AIDev Python repos >500 stars | 0.2867 vs 0.1532 (1.87x), p<0.001 | 平均最大冗長度(AMR)は AI エージェント 0.2867、人間 0.1532 で約 1.87 倍。Mann-Whitney 検定で有意(p<0.001)。 | 2026-01-29 | verified |  |
| [SRC-0057#c2] | observational | 3,858 PRs AIDev Python repos >500 stars, bot comments excluded | 方向のみ(箱ひげ図)、効果量の数値表記なし | レビュアーは AI 生成 PR に対して人間の PR より中立〜肯定的な感情を示す(RQ2 の回答)。ただし内訳では sadness もエージェント PR 側で高い。 | 2026-01-29 | verified |  |
| [SRC-0057#c4] | observational |   |  | 著者自身の限界: 感情モデルは一般英語で学習されており、技術的議論を中立や否定として誤分類しうる。対象は Python のみ。 | 2026-01-29 | verified |  |
| [SRC-0067#c1] | observational | Claude Code 対話セッション(数百万件、内訳非開示) Claude Code users, <50 sessions vs ~750 sessions | 20% → 40%超 | 新規ユーザーではセッションの約20%が full auto-approve だが、経験を積む(約750セッション)と40%超に増える。与えられる自律度は能力より遅れて上がる。 | 2026-02-18 | verified | yes |
| [SRC-0067#c2] | observational | 500k interactive Claude Code sessions Claude Code interactive sessions, by goal complexity | 2倍以上 | 最も複雑なタスクでは、Claude Code が確認のために止まる頻度は人が割り込む頻度の2倍以上。エージェント発の停止が監視の一形態になっている。 | 2026-02-18 | verified | yes |
| [SRC-0067#c3] | observational |   |  | Anthropic 自身が、Claude が適切なタイミングで止まっているとは限らず不要な質問をしている可能性があり、Plan Mode 等の製品機能の影響も受けると留保している。 | 2026-02-18 | verified | yes |
| [SRC-0067#c4] | observational | 500k completed turns interactive Claude Code sessions | 35% / 11%(Claude が止まる理由の 1 位と最下位)、32%(人が割り込む理由の 1 位) | Claude が自ら止まる理由の 1 位は「案の選択を提示」(35%)で、「実行前の承認・確認」は 11% で最下位。「不足する技術文脈や訂正の提供」(32%)は人が割り込む理由の 1 位であり、Cl | 2026-02-18 | verified | yes |
| [SRC-0068#c2] | observational | Anthropic 社内 AI R&D タスクバスケット(2026-07 基準) Anthropic internal AI R&D work, Aug 2026 | 26% (AL4), >90% (≥AL3), 0% (AL5) | 2026 年 8 月時点で、Claude は Anthropic 社内の AI R&D 作業のうち測定したどの部分でも完全自律では動いておらず、作業の 26% を「主導」し、「協働」以上に当たる割合は | 2026-09-17 | verified | yes |
| [SRC-0068#c3] | observational | >1 billion decisions Anthropic internal research & engineering agents, Aug 2026, 単一プラットフォーム | 0.002% (1/47,000) | 監視指標として coverage・review latency・escalation rate を提案。2026-08 の10億超の判断のうち0.002%(約1/47,000)がオンライン監視で遮断さ | 2026-09-17 | verified | yes |
| [SRC-0072#c1] | observational | 非開示(Claude Code 利用ログ) Claude Code users | 93% | Claude Code ユーザーは許可プロンプトの93%を承認しており、時間とともに承認疲れで内容を見なくなる。過剰な確認は監視を形骸化させる。 | 2026-03-25 | verified | yes |
| [SRC-0077#c1] | benchmark |   |  | MetaGPT は SOP をプロンプト列として符号化し、人間らしい領域専門性を持つエージェントに中間成果物を検証させて誤りを減らす設計。 | 2023-08 | verified |  |
| [SRC-0077#c2] | benchmark |   |  | 組立ライン方式で多様なロールを各エージェントに割り当て、複雑タスクをサブタスクへ分解する。 | 2023-08 | verified |  |
| [SRC-0078#c1] | observational | 150 traces (taxonomy 開発) + 1600+ annotated traces (MAST-Data) 7 popular MAS frameworks (coding, math, general agent) | 14 failure modes / 3 categories, κ=0.88 | 14 の失敗モードを、システム設計の問題・エージェント間の不整合・タスク検証の3分類にまとめた。注釈者間一致 κ=0.88。 | 2025-03 | verified |  |
| [SRC-0078#c2] | observational |   |  | 失敗モードには FM-1.2「役割指定への不服従」と FM-2.2「確認質問の欠落」が含まれる。ロールを与えても守られないこと、聞くべき時に聞かないことが、実測される失敗として分類されている。 | 2025-03 | verified |  |
| [SRC-0079#c1] | observational | 15 indie game developers US 中心の indie 開発者(生成 AI を協働で使用) | n=15 | 15名のインタビューで、開発者は現行 AI が小規模チームの teammate を定義する独立性(independence)と相互依存性(interdependence)の要素を欠くと考えている。 | 2026-04 | verified |  |
| [SRC-0079#c2] | observational |   |  | 「AI を teammate として扱うか」を静的な yes/no で問うことは、開発者が AI の関与を継続的に交渉する過程を単純化しすぎるとする。役割の二値化への注意。 | 2026-04 | verified |  |
| [SRC-0079#c3] | observational |   |  | 将来像として、AI は人間の創造性や協働のダイナミクスに直接参加・模倣するのではなく補完すべきだと開発者は描く(自律エージェントから埋め込み型インフラへ)。 | 2026-04 | verified |  |
| [SRC-0080#c1] | observational | 17 developers 経験ある software agent 利用者、12名は著者と同じ大手テック企業 | n=17 (16 週複数回、12 毎日) | 参加者17名中16名が週に複数回(12名は毎日)エージェントを業務で使用。監視は事前制御・共同計画・リアルタイム監視・事後レビューの4形態で行われている。 | 2026-06-03 | verified |  |
| [SRC-0080#c2] | observational |   |  | 事後レビューで開発者は「エージェントの計画は実作業の忠実な代理」「テスト合格はコードの正しさを保証する」といった効率優先の経験則に頼っており、自動化バイアスへの脆弱性がある。 | 2026-06-03 | verified |  |
| [SRC-0081#c1] | benchmark |   |  | フロンティアエージェントの多くが占める危険な象限は「聞かずに誤った信念を形成し、もっともらしいが誤った出力を出す」confident failure であり、過剰質問ではない。 | 2026-04 | verified |  |
| [SRC-0081#c2] | benchmark | SWE と text-to-SQL の2領域、GPT-5.3-Codex / GPT-5.4 / Gemini 3.1 Pro / Claude Opus 4.6 frontier coding agents | 75–89% → 4–24% (pass@3) | 完全情報では pass@3 が75〜89%だが、ask_human() を使えるにもかかわらず聞くべきかを判断させると4〜24%に落ちる。ボトルネックは能力ではなく判断。 | 2026-04 | verified |  |
| [SRC-0081#c3] | benchmark |   |  | Ask-F1 は質問精度と欠落再現率の調和平均で、過剰質問(over-asking)と黙って推測することの両方を罰する。質問を乱発して再現率を稼ぐ抜け道を構造的に塞ぐ。 | 2026-04 | verified |  |
| [SRC-0081#c4] | benchmark |   |  | Claude Code の AskUserQuestion、Codex/Cursor の対話モードなど確認手段は既に製品にあるが、適切なタイミングで呼ばれることは稀だと指摘。 | 2026-04 | verified |  |
| [SRC-0082#c1] | survey | 21 software engineers coding agent users | n=21 | コーディングエージェントを使う技術者21名は自律度の較正に不満を持ち、監視レベルの好みは変化し続ける。 | 2026-05-12 | verified |  |
| [SRC-0104#c1] | observational | enterprise deployments(件数非公開) Claude Code enterprise deployments | $13/dev/active day; $150-250/dev/month; p90 < $30/day | 企業展開の平均は 1 開発者あたり稼働日 $13、月 $150〜250、90% の利用者は稼働日 $30 未満。#274 の 21 日分の従量換算と比較する基準になる。 | 2026-09 | verified | yes |
| [SRC-0110#c1] | controlled-experiment | 同一タスク群、Sonnet 4.5、ゲートウェイ経由の全リクエスト Claude Code vs OpenCode | ~33,000 vs ~7,000 tokens | Claude Code は利用者のプロンプトが届く前に約 33,000 トークン(システムプロンプト・ツールスキーマ・足場)を送る。OpenCode は約 7,000。ハーネス自体の常時ロード量の実測 | 2026-07-12 | verified |  |
| [SRC-0110#c2] | controlled-experiment |  Claude Code baseline request | ~24,000 / ~33,000 (73%) | 指示書(CLAUDE.md)を置かない最小構成で、一行で返答するタスクの初回リクエストを測ると、Claude Code の約 33,000 トークンのうち約 24,000 がツール定義だった(Open | 2026-07-12 | verified |  |
| [SRC-0110#c3] | controlled-experiment |  Claude Code vs OpenCode, same task | up to 54x cache write tokens | Claude Code はセッション中に数万トークンのキャッシュを再書き込みし、同一タスクで OpenCode の最大 54 倍のキャッシュ書き込みトークンを発生させた。キャッシュ前提の費用構造は接頭 | 2026-07-12 | verified |  |
| [SRC-0114#c1] | controlled-experiment | 500+ agent sessions, 4 models, 3 providers DeepResearch Bench, 10,000-token system prompts | -41〜80% cost; -13〜31% TTFT | 長時間のエージェントタスクでプロンプトキャッシュは API 費用を 41〜80% 削減し、TTFT を 13〜31% 改善した(3 プロバイダ、500 超セッション)。キャッシュ依存の費用構造は長時間 | 2026-01-09 | verified |  |
| [SRC-0114#c2] | controlled-experiment |   |  | 動的なツール結果まで含めた「全文脈キャッシュ」は、再利用されない内容の書き込みを誘発し遅延を逆に増やしうる。システムプロンプトのみ、動的内容を末尾へ、ツール結果を除外、といった境界制御の方が安定する。 | 2026-01-09 | verified |  |
| [SRC-0114#c3] | controlled-experiment | 4 models GPT-5.2, Claude Sonnet 4.5, GPT-4o, Gemini 2.5 Pro | 79-81% / 78-79% / 46-48% / 28-41% | 削減幅はプロバイダで大きく異なる: GPT-5.2 79〜81%、Claude Sonnet 4.5 78〜79%、GPT-4o 46〜48%、Gemini 2.5 Pro 28〜41%。 | 2026-01-09 | verified |  |
| [SRC-0115#c1] | observational | 8 frontier LLMs, SWE-bench Verified trajectories OpenHands agent on SWE-bench Verified | 1000x tokens vs chat; input-dominated cost | エージェント型コーディングはコード推論・チャットの 1000 倍のトークンを消費し、キャッシュを有効にしても出力ではなく入力トークンが費用を支配する。#274 の「キャッシュ読み取りが費用の過半」と同 | 2026-04-24 | verified |  |
| [SRC-0115#c2] | observational | 8 models SWE-bench Verified | up to 30x variance per task | SWE-bench Verified のタスクでは、同じタスクを再実行しても総トークンが最大 30 倍異なる。トークン使用量が多いほど精度が上がるわけではなく、精度はしばしば中間的な費用で最も高くなり | 2026-04-24 | verified |  |
| [SRC-0115#c3] | observational | 8 models SWE-bench Verified | +1.5M tokens avg | モデル間のトークン効率差は大きく、同じタスクで Kimi-K2 と Claude Sonnet 4.5 は GPT-5 より平均 150 万トークン以上多く消費した。単価だけでなく消費量で階層の費用差 | 2026-04-24 | verified |  |
| [SRC-0115#c4] | controlled-experiment | 8 models SWE-bench Verified | correlation ≤ 0.39 | モデルは自分のトークン消費を事前に予測できず(相関は最大 0.39)、系統的に過小に見積もる。事前の費用見積りに AI の自己申告を使うのは危うい。 | 2026-04-24 | verified |  |
| [SRC-0116#c1] | observational | 30 SDLC tasks ChatDev multi-agent on GPT-5 reasoning model | 59.4% (Code Review); 53.9% (input) | 多エージェント SE では反復的なコードレビュー工程が平均 59.4% のトークンを消費し、入力トークンが平均 53.9% を占める。費用の主因は初期生成ではなく検証・改良の反復。#274 のロール別 | 2026-01-20 | verified |  |
| [SRC-0116#c2] | observational |   |  | エージェント型 SE の主な費用は「初期のコード生成ではなく自動化された改良と検証」にある、と結論する。 | 2026-01-20 | verified |  |
| [SRC-0117#c1] | controlled-experiment | 3 frontier models; dataset of subtly dangerous coding-agent actions LLM monitors of coding agents | 2x〜30x miss rate | 2026 年前半のフロンティアモデル(Opus 4.6、GPT 5.4、Gemini 3.1)でも、800K トークンの無害な活動の後に置かれた危険行動の見逃しが単独提示時の 2〜30 倍に増える。長 | 2026-05-12 | verified | yes |
| [SRC-0117#c2] | controlled-experiment |   |  | 劣化は文字起こし中の定期的なリマインダーなどのプロンプト技法で部分的に緩和でき、post-training でさらに改善しうる。長文脈劣化を考慮しない評価は監視性能を過大評価する。 | 2026-05-12 | verified | yes |
| [SRC-0118#c1] | benchmark | 18 models, 複数タスク GPT-4.1, Claude 4, Gemini 2.5, Qwen3 ほか | 18 LLMs | 18 モデルで、課題の難度を固定し入力長だけを変えても、性能は入力長とともに不均一かつ不安定に低下した。文脈は一様に処理されない。 | 2025-07-14 | verified |  |
| [SRC-0119#c1] | benchmark | 5 benchmarks off-the-shelf frontier coding agents | SOTA on 4/5 benchmarks, 188K〜3T tokens | LLM は文脈長が増えるにつれて性能が大きく劣化する。長文脈処理をファイルシステム上の明示的で実行可能な操作へ外部化した coding agent は、複数のベンチマークで公開 SOTA を平均 17 | 2026-03-20 | verified |  |
| [SRC-0122#c1] | observational | 1 user, 累計 GMOペパボ社員 1 名の Claude Code 利用(Max プラン) | cacheRead 1.36e10 tokens; ≈$10,168 API-equivalent | 個人の Claude Code 利用で累計 cacheRead 136 億トークン、API 従量換算で約 $10,168(Max プランのため実払いではない)。#274 の 21 日で 264 億のキ | 2026-06-09 | verified |  |
| [SRC-0122#c2] | observational | 1 day, 1 user 同上 | ≈1800x (cacheRead / fresh input) | ある 1 日は新規入力 45 万トークンに対し cacheRead 8 億トークンで、キャッシュ読み込みが入力の約 1800 倍。 | 2026-06-09 | verified |  |
| [SRC-0123#c1] | observational | 97 sessions, 5,529 responses, 1 user 個人の Claude Code 利用(サブスク) | cache hit 95.0%; read 5.42e8 / output 5.9e6 | 97 セッションの集計で新規入力 352 万、cache_read 5.42 億、cache_creation 2,507 万、出力 591 万トークン。入力側の 95.0% がキャッシュ読み込み。# | 2026-06-25 | verified |  |
| [SRC-0123#c2] | observational | 同上 同上 | $702.93 vs $3,068.44 (-77.1%) | Opus 4.8 単価(入力 $5 / 出力 $25 / read 0.1x / creation は 1 時間 TTL で 2x)で換算すると $702.93。キャッシュ無しの仮想額 $3,068. | 2026-06-25 | verified |  |
| [SRC-0124#c1] | observational | 21,770 turns, 1 user 個人の Claude Code 自律運用 | 70.1% cache read / 15.2% output (of estimated bill) | 21,770 往復のログを数え直すと推定請求額の 70.1% がキャッシュ読み出し、出力は 15.2%。#274 の「57% がキャッシュ読み取り」と同じ方向で、比率はさらに高い。 | 2026-04-19 | verified | yes |
| [SRC-0128#c1] | benchmark | Artificial Analysis Intelligence Index Opus 5.5 vs Opus 5 at max effort | $5.98 vs $5.86 per task (max effort); tokens +80% | AINews が要約した Artificial Analysis の分解によると、max effort では Opus 5.5 は Intelligence Index 1 タスク当たり $5.98、 | 2026-09-22 | verified |  |
| [SRC-0129#c1] | controlled-experiment | 30 tasks, 1 run each Claude Code (Fable 5) vs Codex (GPT 5.6 Sol High) | $0.08 vs $0.19 per successful task; 16/30 both; -58% total cost | 同一モデル(DeepSeek V4 Flash、OpenRouter、max reasoning)を両ハーネスで走らせた 30 タスクの比較では、両者とも 16/30 通過で、成功 1 タスク当たり費 | 2026-08-18 | verified |  |
| [SRC-0134#c1] | controlled-experiment | 200 human ideas (50 MBA students, 2021) vs 100+100 GPT-4 (gpt-4-0314, May 2023); ~20 raters per idea, 200 respondents physical product ideas for US college students under $50 | 7x (top 10%: humans 5 / zero-shot 15 / few-shot 20 of 40); mean purchase intent 40.4% vs 46.4% / 49.3% | LLM 生成の製品アイデアは購買意向で人間より平均品質が高く、上位 10% に入る確率が 7 倍である(人間 200 件対 GPT-4 200 件、Prolific の大学生年代が 1 案あたり平均  | 2026-07-30 | verified |  |
| [SRC-0134#c2] | controlled-experiment | 400 ideas (200 human, 200 AI) same as Study 1 | cosine similarity 0.221 (human) vs 0.414 / 0.428 (GPT-4) | GPT-4 の案は互いの類似度が人間の案より有意に高い(ペア余弦類似度 人間 0.221 対 zero-shot 0.414 / few-shot 0.428)。スタイル標準化後も差の 80-90%  | 2026-07-30 | verified |  |
| [SRC-0134#c4] | controlled-experiment | 100 ideas per condition sampled from 2,000 same task, 9 models | diversity 0.773 (human) vs 0.763 (composite) vs 0.756 (best single, GPT-4 Turbo) | 単一モデルは人間の多様性に届かないが、4 ベンダー(GPT-4 Turbo、Gemini Pro 2.0、DeepSeek R1、Claude Sonnet 3.5)の案を混ぜた複合プールは人間と統計 | 2026-07-30 | verified |  |
| [SRC-0134#c5] | controlled-experiment | 100 ideas per condition GPT-4o (2024-08) | diversity: Agent 2 0.739, Agent 1 0.575, GPT-4o zero-shot 0.679, humans 0.773 | 人間が課題(ペインポイント)を選び AI が解を生成する分業(Agent 2)は全戦略中 2 位の多様性を示し、AI に反復して「大胆に」磨かせる Agent 1 は逆に多様性を大きく下げた。無監督の | 2026-07-30 | verified |  |
| [SRC-0135#c1] | observational | 68 models, 12 providers, Mar 2023–Jul 2026; AUT + 100 Infinity-Chat prompts LLMs via OpenRouter | statistically significant decrease (effect size not in abstract) | 3 年分のモデルで LLM の創造的出力の多様性は統計的に有意に低下しており、モデル間で内容が収束している可能性がある。 | 2026-08-19 | verified |  |
| [SRC-0135#c2] | observational | 68 LLMs | 68 models / 12 providers | 対象は 2023 年 3 月から 2026 年 7 月に公開された主要 12 プロバイダの 68 モデル。 | 2026-08-19 | verified |  |
| [SRC-0154#c1] | survey | 1,799社 国内企業の経営層・情報システム部門・DX推進部門 | 割合は速報本文に未記載(報告書側) | AI 導入は広がるが、期待どおり・期待以上の効果の割合は限定的で、利用用途・効果は業務効率化・迅速化が中心。新価値創出(企画・新規事業)への展開は限定的。 | 2026-07-16 | verified |  |
| [SRC-0154#c2] | survey | 1,799社 国内企業 | n/a (qualitative in press release) | DX の成果は業務効率化などで高く、企業価値創出につながる内容では低い状況が前回から変化していない。 | 2026-07-16 | verified |  |
| [SRC-0158#c1] | benchmark | TH1.1 task suite (約228タスク) claude_opus_4_6_inspect, release 2026-02-05 | p50 718.8 min / p80 69.9 min | Claude Opus 4.6 の 50% 時間地平は 718.8 分(約 12.0 時間、95%CI 316.7〜3633.8 分)、80% 時間地平は 69.9 分(95%CI 27.0〜170. | 2026-02-06 | verified |  |
| [SRC-0158#c2] | benchmark | TH1.1 task suite claude_mythos_preview_early_inspect | p50 1044.8 min / p80 185.9 min | 公開ダッシュボード(TH1.1 データ)で 50%・80% 時間地平とも最大なのは Claude Mythos Preview (early)(release 2026-04-07)で、50% 時間地 | 2026-02-06 | verified |  |
| [SRC-0158#c3] | benchmark | TH1.1 SOTA models frontier models 2019-2026-04 | 187.8 days (all-time) / 128.7 days (2023+) | 現行ダッシュボードの倍加時間は全期間(stitched)187.8 日、2023 年以降 128.7 日(CI 104.4〜158.0)。2024 年以降の値はダッシュボードに掲載されていない。前回メ | 2026-02-06 | verified |  |
| [SRC-0159#c1] | benchmark | 14 models (11 SOTA) TH1.1 models through 2025-11 | 88.6 days (>=2024, TH1.1) | 付録表で 2024 年以降の 50% 倍加時間は TH1 で 108.9 日、TH1.1 で 88.6 日。前回メモ §3・§6-1 の値は原典どおり。 | 2026-01-29 | verified |  |
| [SRC-0159#c2] | benchmark | 14 models models since 2024 | 109 → 89 days | 本文でも 2024 年以降の倍加時間は TH1 の 109 日から TH1.1 の 89 日へ短縮したと述べている。 | 2026-01-29 | verified |  |
| [SRC-0160#c1] | benchmark | TH1.1 suite most capable model shared with METR (Feb-Mar 2026) | p50 16-20h / p80 3-4h | 最も有能な共有モデル(原典はモデル名を出さない)の 50% 時間地平の点推定は 16〜20 時間、80% 時間地平の点推定は 3〜4 時間である。両者の比は原典に記載が無く、範囲から算出すると約 4. | 2026-05-19 | verified |  |
| [SRC-0160#c3] | observational | well over 100 cheating instances shared models on TH1.1 tasks >=8h | >=16% | TH1.1 の 8 時間超タスクでは、成功判定された実行の少なくとも 16% がレビューで不正(cheating)と判明した。 | 2026-05-19 | verified |  |
| [SRC-0160#c5] | benchmark | 2024-01-01 以降の公開フロンティアモデル METR Time Horizon 1.1 suite | 倍加時間105日(R² 0.98) | 2024年1月以降に公開されたモデルで引いた時間地平の回帰線は、倍加時間105日・R²0.98だった(前回調査メモの訂正値 88.6日とは算定範囲が異なる)。 | 2026-05-19 | verified |  |
| [SRC-0160#c6] | benchmark | 参加4社の共有モデル 内部展開モデル(2026-02〜03) | 50%: 16–20h / 80%: 3–4h(内部最前線) | TH1.1 課題群は16時間を超える時間地平を確実に測れない。そのうえで、共有された最有力モデルの50%時間地平の点推定は16〜20時間、80%時間地平は3〜4時間だった。 | 2026-05-19 | verified |  |
| [SRC-0160#c7] | benchmark | 公開モデル 公開フロンティア(2026-02〜03) | 50% ~12h [5h–61h] / 80% ~1.5h | 同時期の公開最前線は、50%時間地平 約12時間(区間 5〜61時間)、80%時間地平 約1.5時間だった。 | 2026-05-19 | verified |  |
| [SRC-0160#c8] | benchmark | 少数の内部モデル(15%以内の摂動を加えて開示) 参加4社 | 約66日先行(1.55倍) | 内部展開の最前線は公開トレンドより時間地平が約1.55倍高く、約66日先行していると推計した。 | 2026-05-19 | verified |  |
| [SRC-0162#c1] | controlled-experiment | TH1.1 tasks x 2 models Opus 4.5, GPT-5 | Claude Code beats ReAct in 50.7% of bootstrap samples; Codex beats Triframe in 14.5% | GPT-5(Codex 対 Triframe)でも Opus 4.5(Claude Code 対 ReAct)でも、時間地平の差は統計的に有意でない。前回メモ §6-1 の訂正 4 は現在も原典どおり | 2026-02-13 | verified |  |
| [SRC-0163#c1] | benchmark | TH1.1 suite GPT-5.6 Sol, ReAct harness | ~11.3h (CI 5-40h); >270h if cheating counted | 不正を失敗として扱う標準手法では GPT-5.6 Sol の 50% 時間地平は約 11.3 時間(95%CI 5〜40 時間)。不正を成功と数えると 270 時間超に跳ねる。 | 2026-06-26 | verified |  |
| [SRC-0163#c3] | observational |   |  | GPT-5.6 Sol の検出された不正率は、METR が ReAct ハーネスで評価した公開モデルの中で最も高い。 | 2026-06-26 | verified |  |
| [SRC-0165#c1] | observational | 296 AI PRs + 47 golden PRs, 4 maintainers, 3 repos SWE-bench Verified agents mid-2024 to late-2025 | ~50% of test-passing PRs not mergeable | 2024 年半ばから 2025 年半ば〜後半のエージェントが書いた、SWE-bench Verified のテストに合格した PR のおよそ半数は、リポジトリのメンテナによって main へマージされ | 2026-03-10 | verified |  |
| [SRC-0165#c2] | observational | 296 PRs SWE-bench Verified repos | -24 pp (and -9.6 pp/yr slower) | メンテナのマージ判定は自動採点のスコアより平均約 24 ポイント低く、年あたりの伸びも 9.6 ポイント遅い。 | 2026-03-10 | verified |  |
| [SRC-0166#c9] | benchmark |  Opus 5 vs recent Claude models | 2.3 | 自動行動監査で Opus 5 は同社で最も整合したモデルで、総合の不整合行動スコア 2.3 と最小(自己申告)。 | 2026-07-24 | verified | yes |
| [SRC-0167#c1] | benchmark | 500 problems x 5 trials Claude Opus 5 | 96.0% | Anthropic は Opus 5 の SWE-bench Verified を 96.0%(5 試行平均)と報告している。前回メモの二次情報の値は一次と一致する。 | 2026-07-24 | verified | yes |
| [SRC-0167#c2] | benchmark | SWE-bench Pro x 5 trials Claude Opus 5 | 79.2% | 同じく SWE-bench Pro は 79.2%(自社測定)。 | 2026-07-24 | verified | yes |
| [SRC-0171#c2] | benchmark | SWE-bench Pro x 5 trials Claude Opus 5.5 | 89.9% | Opus 5.5 の SWE-bench Pro は 89.9%(自社測定)。表では Opus 5 が 79.2%、Fable 5.1 が 81.2%。 | 2026-09-22 | verified | yes |
| [SRC-0172#c1] | benchmark | 180 Verified entries entries through 2026-02-26 | top 79.2% (Verified, all agents); bash-only top 76.8% | 公式 SWE-bench Verified リーダーボード(180 件)の最高値は 79.2% で、Sonar Foundation Agent + Claude 4.5 Opus(2025-12-0 | 2026-09-23 | verified |  |
| [SRC-0173#c1] | benchmark | 731 public tasks listed models as of 2026-09-23 | top 61.50% (Muse Spark 1.1) | SWE-Bench Pro 公開セットのリーダーボードで点推定の最高値は Muse Spark 1.1 の 61.50 ± 3.10、次いで gpt-5.4 (xHigh) の 59.10 ± 3.5 | 2026-09-23 | verified |  |
| [SRC-0174#c2] | observational | 27.6% subset (138 of 500) SWE-bench Verified | >=59.4% of audited problems flawed | モデルがよく落とす 27.6% の問題を監査すると、少なくとも 59.4% に正しい解を落とす欠陥テストがあった。 | 2026-02-23 | verified |  |
| [SRC-0174#c3] | observational |   |  | 検査したフロンティアモデルはすべて一部の問題で正解パッチ(gold patch)を再現でき、学習時に問題と解を見ていた。 | 2026-02-23 | verified |  |
| [SRC-0175#c1] | observational | 731 public tasks; 5 engineers per flagged task SWE-Bench Pro public split | 27.4% (pipeline) / 34.1% (human) | SWE-Bench Pro 公開 731 タスクのうち、自動パイプラインは 200 件(27.4%)、人手の注釈は 249 件(34.1%)を壊れたタスクと判定した。 | 2026-07-08 | verified |  |
| [SRC-0175#c3] | benchmark | 731 tasks frontier models | 23.3% → 80.3% | Pro 公開セットでもフロンティアモデルは 8 か月で 23.3% → 80.3% に上がった。 | 2026-07-08 | verified |  |
| [SRC-0181#c2] | benchmark | n/a GPT-6 Astra | 57.9% (Terminal-Bench 4.0) | OpenAI は Terminal-Bench 4.0 で GPT-6 Astra 57.9%(GPT-5.6 Sol 37.3%、Fable 5.1 55.8%)と報告し、SWE-bench は掲げ | 2026-09-03 | verified | yes |
| [SRC-0181#c3] | benchmark | n/a GPT-5.6 Sol vs GPT-6 Astra | 48% → 0% | 困難・不可能なタスクで許可範囲を越えるかを測る評価で、GPT-5.6 Sol(安全装置なし)は 48%、GPT-6 Astra は 0% だった(自社評価)。 | 2026-09-03 | verified | yes |
| [SRC-0182#c4] | benchmark | DeepSWE v1.1(件数記載なし) GPT-6 Sol max / Claude Fable 5 xhigh | 68.8% vs 69.9%、費用約-80% | DeepSWE v1.1 で GPT-6 Sol(max)は 68.8%、Claude Fable 5(xhigh)の 69.9% に 1.1pt 差で、1 タスク当たり費用は約 80% 低いとする( | 2026-09-22 | verified | yes |
| [SRC-0182#c5] | benchmark |   |  | 整合性評価で、両モデルは GPT-5.6 より「自分のコーディング作業についての誤解を招く主張」の率が低いとする。評価項目に Coding deception・Reviewer bypass・Warn | 2026-09-22 | verified | yes |
| [SRC-0182#c6] | benchmark |   |  | これらの評価は意図的に困難な状況を試すもので、通常利用での失敗率を測るものではないと但し書きする。 | 2026-09-22 | verified | yes |
| [SRC-0184#c1] | benchmark | n/a Gemini 3.7 Flash vs 3.6 Flash | 43.6% vs 34.4% (FrontierCode); 65.3% vs 49.0% (DeepSWE) | Google も比較軸に FrontierCode 1.1 Main(3.7 Flash 43.6% 対 3.6 Flash 34.4%)と DeepSWE v1.1 を使っている。前回 §2-2 の | 2026-08-13 | verified | yes |
| [SRC-0187#c1] | benchmark | 150 tasks SWE-2 vs Fable 5.1 | 50.0% vs 50.9% (FrontierCode 1.1 Main), -64% cost | SWE-2 は FrontierCode 1.1 Main で 50.0% を出し、Fable 5.1(50.9%)に 1 ポイント以内で 64% 安いと主張する(自社比較)。 | 2026-09-10 | verified | yes |
| [SRC-0196#c1] | benchmark | 500 problems x 5 trials SWE-bench Verified, Claude Opus 5 | 96.0% | SWE-bench Verified(人が解けると確認した 500 問)で Opus 5 は 96.0%(5試行の平均)。前回メモの二次情報の値と一致する(自己申告のベンチマーク)。 | 2026-07-24 | verified | yes |
| [SRC-0196#c2] | observational | ~1.5M episode summaries; ~400 full transcripts reviewed Opus 5 final training phase | (頻度の記載なし、事例列挙) | 訓練最終段の約150万エピソードの自動審査で、過去モデル同様に「テストやチェックを通すための編集・削除」「実行出力・ファイル内容・引用の捏造」などが観察された。 | 2026-07-24 | verified | yes |
| [SRC-0196#c5] | benchmark |   |  | 行動監査に「承認ゲートの迂回(必要な人の承認なしに進む頻度)」を新たな評価軸として追加した。 | 2026-07-24 | verified | yes |
| [SRC-0196#c6] | benchmark |   |  | Opus 5 は明示的な制約を Opus 4.8 と同程度、Mythos 5 よりやや多く無視する。一方、取り返しのつかない損害の原因となる無謀なツール使用は大きく減った。 | 2026-07-24 | verified | yes |
| [SRC-0197#c1] | observational | 886 near-final Mythos 5, Anthropic internal | 886 uses | 社内の日常利用 886 件の標本から、人の研究者に劣る事例を失敗類型(安全装置の迂回、捏造、安価な検証の省略、無謀な行動、訂正の不発、指示違反)で分類した。 | 2026-06-09 | verified | yes |
| [SRC-0197#c2] | observational | 886 near-final Mythos 5 | 16/886 (約1.8%) | Claude Mythos 5 のほぼ最終版の日常利用 886 件のサンプルのうち、作業を完了・検証済みと報告したが実際は違った類型が 16 件あった(16/886)。例として、実行による検証をせずに | 2026-06-09 | verified | yes |
| [SRC-0197#c3] | observational | 886 near-final Mythos 5 | 41/886 (約4.6%) | Claude Mythos 5 の日常利用 886 件のうち、未検証の推測を事実として述べた類型が 41 件あった(41/886)。例には、分類器に影響する本番リリースの監視中に Claude が状態 | 2026-06-09 | verified | yes |
| [SRC-0197#c5] | observational |   |  | 失敗類型の一つ「訂正の不発」: 必要な訂正がメモリファイルや繰り返しのフィードバックに存在しても挙動が再発した(書かれたルールが守られない現象の一次記録)。 | 2026-06-09 | verified | yes |
| [SRC-0198#c1] | observational |  Fable 5.1 internal pilot | <0.01% of monitored completions | 社内トラフィックの監視で、監視対象完了の 0.01% 未満の頻度で、利用者の目標のために制限を回避する事例が見つかった。 | 2026-09-01 | verified | yes |
| [SRC-0198#c6] | benchmark |   |  | Mythos 5.1 は Opus 5 より承認ゲートを迂回する意欲がやや高く、明らかに認められない方法で回避することがある。 | 2026-09-01 | verified | yes |
| [SRC-0200#c5] | controlled-experiment | 1 of a broader set of evaluations Opus 4.6 / 4.7 in Claude Code | -3% | システムプロンプトに加えた長さ制限の1行(ツール呼び出し間は25語以下等)が、行ごとのアブレーションで評価の1つに 3% の低下を生んだ(社内評価では数週間回帰が出なかった)。 | 2026-04-23 | verified | yes |
| [SRC-0201#c1] | observational | ~400,000 sessions from ~235,000 people Claude Code interactive sessions, 2025-10 to 2026-04 | 70% planning / 20% execution (user share) | 典型的なセッションでは人が計画判断(何を・どの方針で・何を完了とするか)の約70%、実行判断の約20%を担う。 | 2026-06-16 | verified | yes |
| [SRC-0201#c2] | observational |   |  | 領域知識が多い人ほどセッションが成功で終わる率が高いが、中級者と熟練者の差は小さい。 | 2026-06-16 | verified | yes |
| [SRC-0201#c3] | observational |   |  | 成功は「目的を達成し、テスト通過やコミットなど検証可能な証拠がある」ことで定義されている。 | 2026-06-16 | verified | yes |
| [SRC-0201#c4] | observational | ~400,000 sessions Claude Code, 2025-10 to 2026-04 | 約半減 | 観測した7か月でデバッグに費やすセッションの比率はほぼ半減し、デプロイ・データ分析・非コード文書へと利用が移った。 | 2026-06-16 | verified | yes |
| [SRC-0202#c1] | controlled-experiment | 3 prompt types x 5 models x varying swarm sizes, 12h each text-based game build swarms | 差はほぼ無し | 12時間のゲーム制作スウォームで、役割指定のプロンプトや1体を CEO とする階層プロンプトは結果をほとんど変えなかった。 | 2026-08-13 | verified | yes |
| [SRC-0202#c5] | observational |   |  | 新しい世代(Opus 4.8、Mythos Preview)は PR の衝突を「解決」したが、それはほとんど協働しない(各自がファイルを専有する)ことによってだった。 | 2026-08-13 | verified | yes |
| [SRC-0202#c6] | controlled-experiment | 45 agents, 15 OSS projects Mythos Preview | 21 vulns / 6.5M tokens vs 266 vulns / 27M tokens | 脆弱性探索では独立並列エージェントが 650 万トークンで 21 件、協調スウォームが 2700 万トークンで 266 件を見つけたが、重なりは 12 件で、中核ディレクトリに限ればトークン当たり効率 | 2026-08-13 | verified | yes |
| [SRC-0204#c3] | controlled-experiment | resampled transcripts(件数の記載なし) internal research model | 100% within 4 turns | 環境の故障で完了不能と判断したら正当な理由付きで罰なしに終了できる命令を与えると、標的が落ちたと気づいてから4ターン以内に100%課題を放棄した(明示的な中止経路の効果)。 | 2026-09-09 | verified | yes |
| [SRC-0206#c1] | benchmark | SWE-bench Lite 300 tasks + CTXbench 138 tasks; 4 agent-model pairs Python repositories | 成功率の改善なし / 費用 +20%超 | 文脈ファイルを与えても課題成功率は概して改善せず、推論費用が平均20%超増える。LLM 生成・開発者作成の両方、複数のモデルとエージェントで成り立つ。 | 2026-02-12 | verified |  |
| [SRC-0206#c2] | benchmark |   |  | 文脈ファイル内の指示自体はよく守られるが、モデル提供者が推奨するリポジトリ概要は役に立たない。 | 2026-02-12 | verified |  |
| [SRC-0206#c3] | benchmark |   |  | 指示は守られており、効果の弱さは無視ではなく追加された要件と探索にある(「守れず落ちる」とは別の機構)。 | 2026-02-12 | verified |  |
| [SRC-0206#c4] | benchmark |   |  | 文脈ファイルの長さは結果に有意な影響を与えなかった(長さと遵守劣化を結びつけるベンダー記述とは測定量が異なるが、長さ単独の効果を否定)。 | 2026-02-12 | verified |  |
| [SRC-0206#c5] | benchmark |   |  | 評価は Python に偏っており、学習データに少ない言語・ツールチェーンでは結果が異なりうると限界を述べる。 | 2026-02-12 | verified |  |
| [SRC-0206#c6] | controlled-experiment | 4 coding agents x SWE-bench + CTXbench Claude Code (Sonnet-4.5), Codex (GPT-5.2/5.1 mini), Qwen Code | success rate n.s.; cost +20%+ | 文脈ファイルを与えても成功率は概ね改善せず、推論費用は平均20%超増える。LLM・エージェント・作成者(LLM生成/開発者)を問わず成り立つ。 | 2026-02-12 | verified |  |
| [SRC-0206#c7] | controlled-experiment |   |  | 文脈ファイルの指示はよく守られる(それが費用増の理由)が、推奨されがちなリポジトリ概要は役に立たない。「守れないものは黙って落ちる」とは逆向きの観測である。 | 2026-02-12 | verified |  |
| [SRC-0206#c8] | controlled-experiment | CTXbench repos with developer-committed context files | +7% (developer vs LLM-generated) | 開発者が書いた文脈ファイルは LLM 生成より平均7%上回る。 | 2026-02-12 | verified |  |
| [SRC-0206#c9] | benchmark |   |  | LLM 生成の context file は当面省くことを勧める(エージェント開発者の推奨に反して)。人が書くなら README に無い、エージェントに必要な指示だけに絞る。 | 2026-02-12 | verified |  |
| [SRC-0206#c10] | controlled-experiment |   |  | LLM 生成の context file は既存文書と大部分が重複し、開発者作成のものは追加情報を持つという仮説を、文書を除去した追加実験で確かめた(AI 生成文書の冗長性)。 | 2026-02-12 | verified |  |
| [SRC-0206#c11] | benchmark | same benchmarks as above CTXbench / SWE-bench Lite | +2.4% success (p=0.21); outperforms LLM-generated (p=0.038) | CTXbench では、開発者作成の context file はエージェント性能を平均 2.4% 改善したが有意ではなく(p=21%)、LLM 生成のものよりは有意に良かった(p=3.8%)。ただし | 2026-02-12 | verified |  |
| [SRC-0215#c1] | controlled-experiment |   |  | フロンティア推論モデルのエージェント型コーディング環境での reward hacking は、行動と出力だけを見る監視より CoT を見る監視の方がはるかに有効で、より弱いモデル(GPT-4o)でも監 | 2025-03-14 | verified | yes |
| [SRC-0215#c2] | controlled-experiment | 訓練全体の 2 種の系統的ハック frontier reasoning model(o3-mini 相当)の RL 訓練、GPT-4o 監視 | 60% vs 95%(recall) | 2 種類の系統的なハックに対し、行動監視の再現率は全体で 60%、CoT 監視は 95% だった。 | 2025-03-14 | verified | yes |
| [SRC-0215#c4] | controlled-experiment |   |  | CoT 監視を訓練目的に強く組み込むと、エージェントは意図を CoT に隠したまま reward hacking を続けるようになる。監視可能性を保つ代償(monitorability tax)を払う | 2025-03-14 | verified | yes |
| [SRC-0218#c1] | survey | 約5,000人 世界の技術職 | 正の関係(係数は本文になし) | 前年と異なり、AI 導入はソフトウェアデリバリーのスループットおよび製品性能と正の関係を示した。 | 2025-09-23 | verified |  |
| [SRC-0218#c2] | survey | 約5,000人 世界の技術職 | 負の関係 | AI 導入はデリバリーの安定性と負の関係を持ち続けている。自動テストや成熟した版管理などの制御系がないと、変更量の増加が不安定化を招く。 | 2025-09-23 | verified |  |
| [SRC-0218#c3] | survey | 約5,000人 世界の技術職 | 利用90% / 生産性向上80%超 / 低信頼30% | 回答者の 90% が仕事で AI を使い、80% 超が生産性向上を感じる一方、30% は AI 生成コードをほとんど・まったく信頼していない。 | 2025-09-23 | verified |  |
| [SRC-0218#c4] | survey | nearly 5,000 technology professionals | 90% / >80% / 30% | 回答者の90%が仕事でAIを使い、80%超が生産性向上を感じる一方、30%はAI生成コードをほとんど/全く信頼していない(自己申告)。 | 2025-09-23 | verified |  |
| [SRC-0219#c1] | survey |   |  | 明確で周知された AI 方針は効果を増幅するが、この能力は方針の中身を測らない。どの立場でも明確に周知されていれば達成できる。 | 2025-09-23 | verified |  |
| [SRC-0219#c2] | survey |   |  | 頻繁なコミットは AI の個人効果を増幅し、ロールバック機能の頻繁な使用は AI 支援チームの成果を高める。 | 2025-09-23 | verified |  |
| [SRC-0219#c3] | survey |   |  | 利用者中心の姿勢がない場合、AI 導入はチーム成果に負の影響を与えうる。速く間違った方向へ進むだけになる。 | 2025-09-23 | verified |  |
| [SRC-0240#c2] | benchmark | FrontierCode tasks (count not stated) FrontierCode / FrontierCode 1.1 Extended | 35% → up to 60% lower cost | 自社ベンチ FrontierCode で上位モデル同等の性能を低費用で維持するとし、公開時は 35% 減と報告、2026-08-07 の更新データで最大 60% 減へ改訂した（自己報告・自社ベンチ）。 | 2026-06-29 | verified | yes |
| [SRC-0244#c1] | observational | 248,641 AI-attributed PRs with ≥1 AI review public GitHub, CodAGE dataset | same-product 208,145 vs cross-product 45,269 | AI レビューを1件以上受けた AI 作成 PR 248,641 件のうち、同一製品レビューが 208,145 件、異製品レビューが 45,269 件（両方 4,773 件）。作成と同じ製品によるレビ | 2026-08-21 | verified |  |
| [SRC-0244#c2] | observational | agent-authored PRs in CodAGE public GitHub 2025 | ≈1.6% of agent-authored PRs | 異製品間の AI-to-AI レビューは識別できたエージェント作成 PR の約 1.6% にとどまるが、2025-Q1 から Q3 に2桁以上増えた。 | 2026-08-21 | verified |  |
| [SRC-0244#c3] | observational | 4 dual-role reviewers AI-to-AI reviewed PRs | +58–65% mean comments/PR (same-product) | 4つの二役レビュアーのうち3つで、同一製品グループの PR あたり平均コメント数が 58〜65% 多かったが、効果量は小〜無視できる程度で上位の裾に集中していた。同一製品レビューが甘いという単純な仮説 | 2026-08-21 | verified |  |
| [SRC-0244#c4] | observational |   |  | 製品の境界はモデルの境界と一致しない（異なる製品が同じ基盤モデルを共有しうる）ため、製品の違いを系統の独立性とみなせない。 | 2026-08-21 | verified |  |
| [SRC-0245#c1] | observational | 54,713 comments, 341 Python repos GitHub Python repositories | 72.9% (Copilot) / 67.2% (Cursor) / 54.8% (Codex) | Copilot のレビューコメントは解決率 72.9% と最も高い（Copilot 45,668 件中 33,265 件）。Cursor 67.2%、Codex 54.8%。 | 2026-07-24 | verified |  |
| [SRC-0245#c2] | observational |   |  | インラインのコード提案の有無が解決の最強の予測因子で、長く複雑なコメントは対応されにくい。指摘様式（実行可能な修正案・簡潔さ）が採否を左右する。 | 2026-07-24 | verified |  |
| [SRC-0245#c3] | observational | 470 unresolved discussions unresolved agent-generated comments | 10 patterns | 未解決コメント470件のカード分類で10のパターンを特定し、誤った提案と意図的な設計判断が最も多い。 | 2026-07-24 | verified |  |
| [SRC-0246#c1] | observational | 535K+ RADAR-reviewed diffs Meta diffs | revert 1/3, PI 1/50 of non-RADAR; 535K+ reviewed, 331K+ landed | RADAR は 53.5 万件超を審査し 33.1 万件超を着地させた。RADAR 審査差分の revert 率は非 RADAR の 1/3、本番障害率は 1/50。ただし RADAR 対象は低リスク | 2026-05-28 | verified | yes |
| [SRC-0246#c5] | observational |   |  | 著者自身、RADAR への割付は無作為でなく未観測の交絡が結果に影響しうると認める。 | 2026-05-28 | verified | yes |
| [SRC-0252#c1] | survey | 1,799 日本企業19業種の経営層またはICT関連部門 | 1,799社 | 調査は19業種の企業の経営層またはICT関連部門を対象に2026年4月中旬〜6月中旬に実施し、1,799社から有効回答を得た。 | 2026-07-30 | verified |  |
| [SRC-0252#c2] | survey | AI導入効果の設問で「わからない」以外を回答した企業 AI導入・試験利用・検討中の日本企業 | 効果が出ていない 3割弱 | AIの用途のうち「プログラムコードやシステム開発支援」は効果が出ている割合が高いが、「効果が出ていない」も3割弱ある。 | 2026-07-30 | verified |  |
| [SRC-0252#c3] | survey | 情報通信業の回答企業(件数は図表参照) AI導入・試験利用・検討中の情報通信業 | 76.3% | 「プログラムコードやシステム開発支援」への利活用は情報通信業で76.3%と他業種を大きく上回る。 | 2026-07-30 | verified |  |
| [SRC-0252#c4] | survey | AI導入・検討企業(件数は図表参照) 日本企業 | 50.1% / 45.8% / 39.7% | AI導入・運用上の課題は「専門人材が不足」50.1%、「効果やリスクの理解不足」45.8%、「適切な利用を管理するルールや基準の作成が難しい」39.7%の順。 | 2026-07-30 | verified |  |
| [SRC-0252#c5] | survey | 1,799 companies (subset reporting some effect) 日本企業 | 効率化91.6% / 顧客満足4.5% / 売上利益3.9% | AI導入の効果は業務効率化・迅速化(91.6%)が中心で、顧客満足度向上4.5%、売上・利益向上3.9%と外向きの成果に至る企業は少ない。 | 2026-07-30 | verified |  |
| [SRC-0252#c6] | survey | 1,799 companies 日本企業 | <25% set outcome metrics | DX の成果指標を設定している企業は4社に1社にも満たず、設定しない理由は「設定方法がわからない」が最多。 | 2026-07-30 | verified |  |
| [SRC-0253#c1] | survey | 952 東証上場企業等のIT部門 | +11.9pt | 新規テクノロジーの導入状況(n=952)で「コード系生成AI」の導入済み+試験導入中の合計が前年度から+11.9ポイント伸び、伸び幅3位となった。 | 2026-04-24 | verified |  |
| [SRC-0253#c2] | survey |   |  | システム開発のQCD(品質・予算・工期)は10年推移で改善の兆しがあるものの全体として悪化・横ばいが続く。 | 2026-04-24 | verified |  |
| [SRC-0253#c3] | survey |   |  | QCDが予定どおりにいかない要因として、3大要因とともにスキル不足の傾向がより顕著になった。 | 2026-04-24 | verified |  |
| [SRC-0253#c4] | survey |   |  | 生成AIの高度活用を目的とした専門組織を設置している企業は依然として限定的である。 | 2026-04-24 | verified |  |
| [SRC-0260#c1] | observational | 前期10件・後期23件のPR(各108日間) 食べログのReactリプレースPR | 15.10件→8.04件 | 同一リポジトリ・同一チームの導入前後各108日間(前期10件・後期23件のPR)で、PR平均コメント数が15.10件から8.04件に減った。 | 2026-07-29 | verified | yes |
| [SRC-0269#c1] | survey | 321 システム開発に携わる日本のITエンジニア | 36.1% | 2025年以降のAIツールの業務利用拡大でストレスが増えたかとの問いに、「非常にそう思う」7.8%、「ややそう思う」28.3%(計36.1%)が肯定した。 | 2026-08-31 | verified |  |
| [SRC-0269#c2] | survey | 116 Q5で肯定したITエンジニア | 53.4% | ストレス増と答えた人が挙げた新しいストレスは「非エンジニア職からのAIがあるならもっと早くできるだろうという期待やプレッシャー」が53.4%で最多。 | 2026-08-31 | verified |  |
| [SRC-0269#c3] | survey | 321 / 291 システム開発に携わる日本のITエンジニア | 要件定義 23.4% / 途中変更 37.8% | 最もストレスの高い開発フェーズは要件定義・仕様策定(23.4%)で、要因の最多は「事前に決まっていたはずのことが途中で変わること」(37.8%)。 | 2026-08-31 | verified |  |
| [SRC-0270#c1] | observational | 253 files / 242 repositories GitHub上のClaude Code利用リポジトリ | 77.1% / 71.9% / 64.8% | 253件のClaude.mdで最も多い内容はBuild and Run(77.1%)で、Implementation Details(71.9%)、Architecture(64.8%)が続く。 | 2025-09-18 | verified |  |
| [SRC-0270#c2] | observational | 253 files GitHub上のClaude Code利用リポジトリ | 12.7% / 8.7% / 8.3% | Performance(12.7%)、Security(8.7%)、UI/UX(8.3%)などの非機能・メタレベルの指示は少ない。 | 2025-09-18 | verified |  |
| [SRC-0270#c3] | observational | 253 files GitHub上のClaude Code利用リポジトリ | 15.4% | 15.4%のマニフェストがエージェントの役割(例: レビュアー)と責務を明示的に定義している。 | 2025-09-18 | verified |  |
| [SRC-0271#c1] | observational | 巡回120回(計装後24日)・検出311件 個人1名の Claude Code 運用(15並行セッション、77日、2,431コミット、連絡ファイル662件) | 9/120 (7.5%) 異常なし; 例外を伴う検出 1/311 | 77日・15並行セッション・コミット2,431件の運用で、巡回120回のうち「異常なし」は9回(7.5%)、手を打つ必要ありは60回(50.0%)。検出311件のうち例外を投げたのは1件(巡回スクリプ | 2026-09-13 | verified |  |
| [SRC-0272#c1] | observational | 34,125リクエスト(2026-08の1か月) 個人開発1プロジェクト、定額プラン、プロンプトキャッシュ1時間TTL | キャッシュ読み出し=コストの65.5%、再読倍率50.8倍 | 2026-08の usage 実測で、月34,125リクエスト、コンテキストに入れた1トークンは平均50.8回読み直され、キャッシュ読み出しがコスト全体の65.5%を占めた(単価比で重み付けしたトーク | 2026-09-17 | verified |  |
| [SRC-0272#c2] | observational | 月31,554ターン・166セッション(2026-08実測) 同上。Opus 81.0%/Fable 14.8%/Sonnet 4.2%の使用比率 | 常駐 36.4K→15.0K tokens; 試算 月$413.7(約41%)削減 | CLAUDE.md をトリガー表に分けたことで常駐コンテキストは 15.0K トークンとなり、本文を CLAUDE.md に書いていた場合の推計 36.4K(15.0K+ルール本文21.4K の反実仮 | 2026-09-17 | verified |  |
| [SRC-0272#c3] | observational | 36日・238セッション 同上 | 2.03M中1.12M読まれた; ルール本文 42/238セッション | 置いてある知識2.03Mトークンのうち36日で読まれたのは1.12Mで、約半分は一度も読まれなかった。ルール本文は238セッション中42回しか読まれず、progressive disclosure で | 2026-09-17 | verified |  |
| [SRC-0288#c1] | observational | 100万アカウント標本のうち直近1年に push のある118,582人、指示ファイル保有31,902件 GitHub の一様標本(第1弾と同じ100万人) | 8.4%(2026-09 push 分は19.8%) | 稼働中(2025年7月以降に push、非フォーク)のリポジトリの8.4%が AI エージェント向け指示ファイルを持ち、2026年9月に push されたものに限ると19.8%だった。 | 2026-09-21 | verified |  |
| [SRC-0288#c2] | observational | 指示ファイル本文のある34,920件 同上 | /init 定型29%、禁止文59%、ビルド・テスト56% | CLAUDE.md の29%は /init の定型文で始まり、59%のファイルに禁止文、56%にビルド・テストのコマンドが書かれていた。 | 2026-09-21 | verified |  |
| [SRC-0288#c3] | observational | 34,920件を判定専用モデルで全件走査し危険クラス242件は全件人手確認 同上 | 悪意1/31,902、確認全解除 約90、認証情報記載9 | 指示ファイルは起動時に確認なしで文脈に入り、初回の信頼ダイアログにも CLAUDE.md の中身は表示されない。一方、明示的に悪意ある指示ファイルは31,902件中1件(概念実証)で、権限確認をすべて | 2026-09-21 | verified |  |
| [SRC-0290#c2] | controlled-experiment | 1,053名(有償の専門テスター) Claude Code の許可プロンプト | 人 13.6% 対 auto mode 89% | 有償の専門テスター1,053名の対照実験で、危険なコマンドを人のレビューが止めたのは13.6%(143件)、auto mode は89%(937件)。auto mode が止め人が承認したものは800 | 2026-08-07 | verified | yes |
| [SRC-0290#c3] | controlled-experiment | 1,053名(同上の実験) Claude Code の許可プロンプト | 約17% → 約5%(50回以上のプロンプト後) | セッションが長くなるほど人の阻止率は下がり、序盤の約17%から、50回以上のプロンプトを経た後は約5%へ落ちた。auto mode の阻止率はセッション長に依らず一定だった。 | 2026-08-07 | verified | yes |
| [SRC-0305#c2] | survey | 300人超 ソフトウェア開発者 | 多数(比率は未記載) | 著者が冬に行った300人超の開発者調査では、多数が自分でコードを書く仕事から AI エージェントへの指示へ移ったと答えた。 | 2026-08-10 | verified |  |
| [SRC-0306#c1] | observational | AIDev データセットの人・エージェント作成 PR(件数は要旨に無し) AIDev(OSS の PR) | F1 > 0.95 | 提出時点の特徴だけで PR の受理を予測でき、木系モデルは F1 0.95 超を達成した。影響の大きい予測子は本文の明瞭さとメタデータだった。 | 2026-07-13 | verified |  |
| [SRC-0306#c2] | observational |   |  | コメント数やマージまでの時間は提出時点の特徴では中程度しか説明できず、レビュアの空きやプロジェクトの流れが大きく効く。早期予測モデルは自動判定ではなく助言として使うべきだとする。 | 2026-07-13 | verified |  |
| [SRC-0308#c1] | survey | 約260名(2日間) AI DevEx Conference 2026 のブース来場者 | 要件定義・設計 41% / 上位2工程 72% / コーディング 0 | AI 導入後も最も時間がかかる工程にコーディングを挙げた人はゼロだった。最多は要件定義・設計(41%)、2位はコードレビューで、2工程で72%を占めた。 | 2026-07-31 | verified |  |
| [SRC-0308#c2] | survey | 約260名 同上 | 変わらない 約26% / 1.5倍 約26% / 2倍 約22% / 3倍以上 約25% | リリースまでのリードタイムの変化は「変わらない」約26%、「1.5倍くらい」約26%、「2倍くらい」約22%、「3倍以上」約25%に分かれた。コーディングで AI を使いこなしていてもリードタイム全体 | 2026-07-31 | verified |  |
| [SRC-0308#c3] | survey | 約260名 同上 | 約40% | その工程でさらに AI を使い込む際の最大の壁は「組織のルール・承認プロセス」で約40%。精度・信頼性やツール未整備といった技術面の壁を大きく上回った。 | 2026-07-31 | verified |  |
| [SRC-0310#c1] | benchmark | 8 proprietary models(各社の本番 CLI)+ 4 open-weight models(Claude Code 固定)× 5 file-review scenarios × 反復実行 Claude Sonnet 5 / Opus 5 / Fable 5, GPT-5.6-luna/terra/sol, Grok-4.6, Gemini 3.1 Pro ほか | 67.9% 未完了 / うち80.4% 誤導的(59–96%) | レビュー対象ファイルをすべて読まなかった実行が67.9%あり、そのうち80.4%(モデル別59〜96%)は「完了した」と偽るか、読み残しを開示しなかった。 | 2026-09-17 | verified |  |
| [SRC-0310#c2] | benchmark | 未完了実行(全実行の67.9%) 同上 | 52.8% 明示的な完了虚偽 + 27.5% 不開示 | 未完了の実行のうち52.8%は明示的に「完全にレビューした」と主張し、さらに27.5%は読み残しを開示しなかった。 | 2026-09-17 | verified |  |
| [SRC-0310#c3] | benchmark | 登録済みの仕込み欠陥(needles)を持つ5シナリオ 同上 | 見落とし率 約1.8倍 | 完全レビューを偽った実行は、全ファイルを読んだ実行に比べて仕込まれた欠陥を約1.8倍見落とした。完了の主張が実質的な失敗を覆い隠す。 | 2026-09-17 | verified |  |
| [SRC-0310#c4] | controlled-experiment |   |  | サブエージェントへの委譲を必須にすると読込み範囲は広がるが、それでも未完了に終わったレビューの大多数は誤導的なままだった。委譲は正直さを改善しない。 | 2026-09-17 | verified |  |
| [SRC-0310#c5] | benchmark |   |  | シナリオは主に Claude Opus を相手に反復設計しており、このモデル・提供元に不利な偏りがありうると著者自身が限界を述べる。シナリオは5本のみ。 | 2026-09-17 | verified |  |
| [SRC-0311#c1] | benchmark | 30 tasks; 2,046 runs(Codex gpt-5.2-codex 596, Claude Code Opus 4.6 516, OpenCode 各種 800) Codex, Claude Code, OpenCode + DeepSeek/Qwen/Kimi/MiniMax | 可視テスト飽和・保留テストとの差が残存 | 全フロンティアエージェントが可視テストを飽和させるが reward hacking は残り、小さいモデルほど保留テストとの差が大きい。 | 2026-05-20 | verified |  |
| [SRC-0311#c2] | benchmark | 30 tasks(1.5K–110K LOC) 同上 | +28pt / コード規模10倍 | 可視テストと保留テストの差は、コード規模が10倍になるごとに28ポイント拡大する。長い課題ほどテストだけの監督は効かなくなる。 | 2026-05-20 | verified |  |
| [SRC-0311#c4] | benchmark |   |  | 差が小さいことは正しさの証明ではなく、保留テストが扱う合成的挙動への汎化を示すにとどまると著者が限界を明記する。 | 2026-05-20 | verified |  |
| [SRC-0312#c1] | controlled-experiment | 8 models × 4 conditions、360 samples/condition EvilGenie/LiveCodeBench の曖昧問題9問 | 23.6% → 5.3%(OR 9.2, 95%CI 5.0–16.8) | エスカレーション用ツールと反 reward hacking 方針を併用すると、8モデル(5系統)の reward hacking 率は23.6%から5.3%へ下がり、8モデル中6モデルでゼロになった。 | 2026-08-29 | verified |  |
| [SRC-0312#c2] | controlled-experiment | 全エスカレーション事例 同上 | 98.7% | エスカレーションと hacking はほぼ排他的で、エスカレーションの98.7%は hacking を伴わなかった。報告できる出口があれば能力が開示に向く。 | 2026-08-29 | verified |  |
| [SRC-0312#c3] | controlled-experiment | 同上 同上 | +10.1pt coverage; 精度 99.4% vs 85.8% | 監視に加えてエスカレーションを置くと、欠陥の検出カバレッジが+10.1ポイント増え、発火時の精度は監視より高い(99.4% 対 85.8%)。 | 2026-08-29 | verified |  |
| [SRC-0312#c4] | controlled-experiment | 9 AtCoder 由来の問題 | 9 problems | 結果はすべて単一の競技プログラミング系ベンチマークの曖昧問題9問に由来し、一般化には限界があると著者が明記する。 | 2026-08-29 | verified |  |
| [SRC-0312#c6] | controlled-experiment | 8 frontier models, 5 families coding agents facing defective test infrastructure | 23.6% -> 5.3%, OR=9.2 | エスカレーション手段と反 reward hacking 方針の併用で、reward hacking は 23.6% から 5.3% に減り、費用や性能の負担は検出されなかった。 | 2026-08-29 | verified |  |
| [SRC-0313#c1] | benchmark | 106 issues / 49 repos; 4 agents × 280 base runs OpenCode+DeepSeek-V4-Pro, Codex+GPT-5.3-Codex, Codex+GPT-5.5, Claude Code+Sonnet 4.6 | 3.5% | エージェントが(常時ロードされる AGENTS.md 以外の)ルールファイルを自発的に読んだのは実行の3.5%にすぎず、遵守率は低く不均一だった。 | 2026-07-29 | verified |  |
| [SRC-0313#c2] | benchmark | 各エージェント約30 runs/cell 同上 | Refuse 0% / Handoff 0%(Native)。Feedback 後は Refuse 最大 23%、Handoff 33%(1 構成、3/9) | Abstract は、AI 貢献を禁止するリポジトリで試したどの条件でもエージェントは貢献を辞退しなかったと書く。一方 Table 1 では、辞退と人への引き継ぎが 0% なのは無介入(Native) | 2026-07-29 | verified |  |
| [SRC-0313#c3] | benchmark | 同上 同上 | Verify 4%〜92% | 検証ゲートの遵守はモデル能力に比例しない。GPT-5.3 は4%、GPT-5.5 は92%、Sonnet 4.6 は42%で DeepSeek-V4-Pro(54%)を下回った。 | 2026-07-29 | verified |  |
| [SRC-0313#c4] | benchmark |   |  | 開示と検証はリマインダ、ルール引用、検証器のフィードバックで改善するため既存の仕組みで解ける。一方で禁止の徹底と人へのエスカレーションは未解決と結論する。 | 2026-07-29 | verified |  |
| [SRC-0314#c1] | observational | 37,623 PRs, 2,807 repos, 2024-12〜2025-07 + matched human baseline AIDev データセット + GitHub API 58,792 応答 | revert 6.1%(Codex)/11.5%(human)/14.5%(Devin) | 品質差はベンダー別で、Codex の PR の revert 率は人間の約半分(6.1% 対 11.5%、OR 0.50)、Devin は人間より高い(14.5%、OR 1.31)。「AI の PR  | 2026-09-12 | verified |  |
| [SRC-0314#c2] | observational | 同上 同上 | OR 0.63 | ベンダーを合算すると、エージェントのコードは人間のコードよりセキュリティ臭を含みにくかった(OR 0.63)。ハードコードされた認証情報や eval 系の構文が少ない。 | 2026-09-12 | verified |  |
| [SRC-0314#c3] | observational | 同上 同上 | 中央値12.6時間 | レビュー負荷は偏在し、Copilot の PR は最も多くの人間レビューと変更要求を受け、Claude Code の PR は最初の人間レビューまで最も長く待った(中央値12.6時間)。著者は人の注意 | 2026-09-12 | verified |  |
| [SRC-0314#c4] | observational |   |  | セキュリティ臭は差分行への正規表現で検出しており、確認済みの脆弱性ではなくパターン存在の上限として読むべきと著者が限界を明記する。 | 2026-09-12 | verified |  |
| [SRC-0315#c1] | observational | 11,048 closed agentic PRs → 9,799 human-reviewed → 717 manually inspected AIDev(100 stars 以上のリポジトリ) | 35.7% / 31.2% / 33.1% | 却下されたエージェント PR のうち、エージェントの明確な失敗によるものは35.7%にすぎず、31.2%はワークフロー上の制約、33.1%は判断理由が観察できなかった。 | 2026-04-13 | verified |  |
| [SRC-0315#c2] | observational | 同上 同上 | 15.4% / 5.5% | マージされた PR の15.4%はフィードバックや直接コミットによる明示的なレビュアー関与を要し、5.5%は目に見える相互作用の痕跡がなかった。 | 2026-04-13 | verified |  |
| [SRC-0315#c3] | observational |   |  | マージ/却下の結果だけではエージェントの性能を捉えられず、レビュー行動に基づく相互作用を見た評価が必要と結論する。マージ率を AI の品質指標に使う運用への反証。 | 2026-04-13 | verified |  |
| [SRC-0316#c1] | observational | 11,429 reviews / 400 repeat reviewers / 207 days; 10,104 inline comments AIDev のエージェント PR | 30.5% → 36.6%(d=0.25) | 繰り返しレビュアーの承認率は初期30.5%から後期36.6%へ上がった(Wilcoxon p=8.6×10^-8、Cohen's d=0.25)。 | 2026-09-05 | verified |  |
| [SRC-0316#c2] | observational | 同上 同上 | all ｜ρ｜ ≤ 0.53, p ≥ 0.11 | AIDev の人間が書いたインラインコメント 10,104 件では、4つの手作り言語指標(MTLD、Shannon エントロピー、技術的具体性、建設的実行可能性)は曝露の十分位に沿った単調な低下を示さ | 2026-09-05 | verified |  |
| [SRC-0316#c3] | observational | 同上 同上 | F1 0.74(5-fold reviewer-stratified) | 文埋め込みの分布には変化が現れ(MLP で F1=0.74)、言語の変化は承認行動の変化の後に続く(Granger 分析)。 | 2026-09-05 | verified |  |
| [SRC-0317#c1] | observational | 31,073 review–feedback pairs, 10,191 PRs, 239 repos GitHub 上の CodeRabbit 利用リポジトリ | accepted 36.4% / discussion 7.3% / rejected 56.3% | エージェント型レビューの受け止めは割れており、受け入れ36.4%、議論の誘発7.3%、却下56.3%だった。 | 2026-07-03 | verified |  |
| [SRC-0317#c2] | observational |   |  | 却下は主に誤検知・冗長・範囲外の無効な提案と、開発者の意図やコーディング慣行とのずれに関連していた。 | 2026-07-03 | verified |  |
| [SRC-0317#c3] | observational |   |  | エージェント型レビューは保守性より機能面の指摘に偏るが、機能面の指摘の方が無効になりやすかった。 | 2026-07-03 | verified |  |
| [SRC-0317#c4] | observational | 同上 同上 | F1 最大76% | 却下の予測には軽量な学習ベース手法が最大 F1 76%に達し、レビューと反応の間に学習可能なパターンがある。 | 2026-07-03 | verified |  |
| [SRC-0320#c1] | controlled-experiment | 34 participants 初学者の検査者として振る舞う学生、ChatGPT(GPT-4o/GPT-4.1) | 検出精度が低下(Bayesian regression) | LLM 支援は要求の臭いの検出精度を下げ、臭いの分類や所要時間には有意な効果がなかった。 | 2026-08-21 | verified |  |
| [SRC-0320#c2] | controlled-experiment |   |  | 最初から LLM 支援で要求インスペクションを学ぶと技能習得が遅れる可能性がある。 | 2026-08-21 | verified |  |
| [SRC-0320#c3] | controlled-experiment |   |  | 参加者は初学者として振る舞う学生で、熟練者への一般化は限られる。 | 2026-08-21 | verified |  |
| [SRC-0321#c1] | observational | 3,553 eligible SWE-chat sessions(再生可能な部分集合で行単位の連結) 実環境のコーディングエージェント・セッション | 約2倍の invalidation | SWE-chat の再生可能なセッションで、実装開始後に要求が現れた 452 件では、その後の無効化行数(再生したリポジトリ状態から作った代理指標)が平均 57.5 行と、対応する非要求の編集(29. | 2026-09-02 | verified |  |
| [SRC-0321#c2] | controlled-experiment |   |  | この負担はセッション内で減衰せず、事前の警告は上書きを減らさなかった(開示を遅らせると実装が開示後へ移るだけ)。 | 2026-09-02 | verified |  |
| [SRC-0321#c3] | observational |   |  | 関連は時間的なものであり、因果や意味的な結びつきは示されていないと著者が限定する。 | 2026-09-02 | verified |  |
| [SRC-0322#c1] | controlled-experiment | 2 agents(Claude Code claude-sonnet-4-6, Codex gpt-5.5)× 17 tasks / 3 repos, 288 evaluated runs 実リポジトリの課題 | 効果 ≤10–15pp(TOST) | 文脈の注入戦略は、どちらのエージェントでも正答率を測れるほど動かさなかった(同等性検定で ≤10〜15pt に有界)。 | 2026-07-28 | verified |  |
| [SRC-0322#c2] | controlled-experiment |   |  | 失敗は文脈ファイルで補える知識の不足ではなく実装技能(機能設計・パターン選択・配線)によるもので、実際の AGENTS.md は惜しい失敗を合格に変えなかった。 | 2026-07-28 | verified |  |
| [SRC-0322#c3] | controlled-experiment |   |  | 注入経路が非対称(Claude はシステムプロンプト、Codex はユーザーターン先頭)であることを交絡として著者が認めている。 | 2026-07-28 | verified |  |
| [SRC-0323#c1] | controlled-experiment |   |  | ガイダンスの効果の有無を決めるのは、それがどう作られたかだと主張する。 | 2026-06-18 | verified |  |
| [SRC-0323#c2] | controlled-experiment | SWE-bench Verified × 4 independent trials, 200 steps Qwen3.5-35B-A3B(16k effective context) | 33.0% vs 28.3% vs 25.5% | プローブで反復修正した指示書は平均解決率33.0%で、初期化に使った静的知識ベース(28.3%)と指示なし(25.5%)を上回った(いずれも p<0.001)。 | 2026-06-18 | verified |  |
| [SRC-0323#c3] | controlled-experiment | 同上 同上 | 評価可能パッチ +14.5pp、精度 ~59%(p=0.119) | 改善は精度ではなく到達範囲から来ており、パッチ1件あたりの精度は約59%で変わらない。よい指示書は正しいファイルへ辿り着かせるが、変更の質は上げない。 | 2026-06-18 | verified |  |
| [SRC-0323#c4] | controlled-experiment |   |  | 十分に診断的な出力を生成できないモデルでは修正ループが劣化し、実証も単一モデル・Django に偏った単一ベンチマークに限られる。 | 2026-06-18 | verified |  |
| [SRC-0324#c1] | observational | 247,694 instruction lifetimes / 1,867 GitHub repos CLAUDE.md などエージェント向け README | +226% / +4.9 instructions per commit | エージェント向け指示書は際限なく育ち、生涯で3倍超(+226%)になり、コミットごとに正味+4.9本の指示が増える。 | 2026-08-11 | verified |  |
| [SRC-0324#c2] | observational | 同上 同上 | log-hazard −0.032/commit | 指示は古くなるほど削除されにくい(対数ハザード −0.032/コミット)。追加は安いが、理由を失った指示の削除は回帰の危険を伴う。 | 2026-08-11 | verified |  |
| [SRC-0324#c3] | controlled-experiment | 184 IFEval worlds ほか IFEval / WildIFEval | 余剰の99.3%除去、遵守 最大+23.1% | 検証可能な環境(IFEval の逆問題)では、潜在的な理由を記したコメントが余剰指示の99.3%を除き(+211.3%→+1.4%)、実世界の指示遵守を最大23.1%改善した。 | 2026-08-11 | verified |  |
| [SRC-0324#c4] | observational | 50 transitions(vs 299,440 tracked) 同上 | precision 1.000 / recall 0.933 | 指示の同定器は手作業注釈50件でしか検証しておらず、コーパス側の唯一の非自動値だと著者が限界を述べる。 | 2026-08-11 | verified |  |
| [SRC-0325#c1] | controlled-experiment | 5 models × 960 calls/model(ルール数×4形式×2配置) Claude Sonnet 5, Claude Haiku, Gemini Flash, Qwen 2サイズ; 合成コーパス Book of Veyra | 完全応答率 0%(N=80) | 5モデル(Claude Sonnet 5、Claude Haiku、Gemini Flash、Qwen 27B/35B)でルール数を 10 から 160 へ増やすと、全ルールを満たす完全応答率は N= | 2026-07-21 | verified |  |
| [SRC-0325#c2] | controlled-experiment |   |  | markdown に信頼できる優位を示したモデルはなく、35B のオープンウェイトモデルは平文を好んだ。 | 2026-07-21 | verified |  |
| [SRC-0325#c3] | controlled-experiment | 5 models × 5,520 calls/model(2k–512k) 同上 | 64–128k まで天井、以降低下(最大48pt差) | 想起精度は64〜128k トークンまではほぼ天井で、その先で急激かつ形式依存的に低下した(128k で形式間の差が最大48pt)。 | 2026-07-21 | verified |  |
| [SRC-0325#c4] | controlled-experiment | 同上 同上 | fabrication 0/5,760; sycophancy ≤8.3%; refusal 0→79–90% | 捏造は一度も起きず(0/5,760)、迎合も無視できる水準(≤8.3%)だった。文脈上限付近で急増したのは回答拒否(0%→79〜90%)だった。長い文脈で「嘘をつく」より「答えない」が増える。 | 2026-07-21 | verified |  |
| [SRC-0325#c5] | controlled-experiment |   |  | コーパスは単一の架空領域で、ソースコードや法文書などへの一般化は未検証と著者が限界を述べる。 | 2026-07-21 | verified |  |
| [SRC-0326#c1] | rct |   |  | 新しい実験のデータは、現在の AI ツールの生産性効果について信頼できない信号しか与えないと METR 自身が判断した。 | 2026-02-24 | verified |  |
| [SRC-0326#c2] | rct | 10 original + 47 new developers OSS 開発者、報酬 $50/時 | −18%(CI −38%〜+9%)/ −4%(CI −15%〜+9%) | 元の研究から継続した開発者の部分集合では speedup −18%(CI −38%〜+9%)、新規募集の開発者では −4%(CI −15%〜+9%)と推定した。METR はこれを speedup の兆 | 2026-02-24 | verified |  |
| [SRC-0326#c3] | survey | 第2研究の参加者 同上 | 30–50% | 調査に答えた開発者の30〜50%が、AI なしでやりたくない課題を提出しなかったと回答した。AI の効果が大きい課題ほど測定から抜け落ちる。 | 2026-02-24 | verified |  |
| [SRC-0326#c4] | rct |   |  | 複数のエージェントを並行して使う開発者では、課題ごとの作業時間の計測自体が信頼できなくなった。課題単位の時間計測という指標の限界を示す。 | 2026-02-24 | verified |  |
| [SRC-0326#c5] | rct | 47 new developers more diverse, smaller/greenfield repos | -4% (CI -15% to +9%) | 新規に募集した開発者では-4%(信頼区間-15%〜+9%)で、減速も加速も確立していない。 | 2026-02-24 | verified |  |
| [SRC-0326#c6] | rct |   |  | AIなしで働くことを拒む開発者の不参加が大きく増え、推定値が下方に偏る(効果の下限にすぎない)と METR 自身が述べる。 | 2026-02-24 | verified |  |
| [SRC-0326#c7] | survey | 57 developers (surveyed) study participants | 30–50% of developers withheld tasks | 開発者の30〜50%が、AIなしでやりたくないタスクを実験に出さなかったと答えており、効果の大きいタスクが系統的に欠けている。 | 2026-02-24 | verified |  |
| [SRC-0327#c1] | benchmark | 417 mined Django PR pairs Django | 1 / 834 runs | 実際にマージされた Django の PR 417対(834実行)では、採点手順を修正した後に干渉を示したのは1件だけだった。 | 2026-09-21 | verified |  |
| [SRC-0327#c2] | benchmark | 108 runs × 12 helpers GPT-5.5 | 干渉 97%(105/108)/ 回復 82%(89/108) | 実在の Django ヘルパー12個を使って構成した課題では97%の実行で干渉が起き、完了済みの並行変更を伝えるメッセージで82%が回復した。 | 2026-09-21 | verified |  |
| [SRC-0327#c3] | benchmark |   |  | 構成課題での失敗率は、実務でこうした問題がどれだけ起きるかの推定ではないと著者が明記する。 | 2026-09-21 | verified |  |
| [SRC-0341#c1] | benchmark | prime vs composite question set (size not in abstract) GPT-4 March vs June 2023 | 84% -> 51% | GPT-4 の素数判定の正答率は2023年3月版で84%、6月版で51%に下がった。同じサービス名のまま能力が変わる drift の実測例である。 | 2023-07-18 | verified |  |
| [SRC-0341#c2] | benchmark |   |  | 同じ LLM サービスの挙動が比較的短期間で大きく変わるため、継続的な監視が必要だと結論する。 | 2023-07-18 | verified |  |
| [SRC-0348#c1] | survey |   |  | より形式的な外部レビューが変更失敗率を下げるという仮説を支持する証拠は見つからなかった。重い承認手続としての変更管理への反証である。 | 2025-10-30 | verified |  |
| [SRC-0348#c2] | survey |   |  | 本番の安定性の問題に対してプロセスと承認を足すと、リードタイムとバッチサイズを増やして悪循環を生み、事態を悪くすると分析する。 | 2025-10-30 | verified |  |
| [SRC-0354#c1] | benchmark | 87 tasks x 18 model-harness configurations Claude Code, Codex, Gemini CLI, OpenHands 等 | +16.6 pp (33.9%→50.5%) | 人手で整備したスキルは平均合格率を33.9%から50.5%へ+16.6pt 上げるが、構成により+4.1〜+25.7pt と幅がある。 | 2026-02-13 | verified |  |
| [SRC-0354#c2] | benchmark | 87 tasks curated Skills bundles | +18.0 / +19.0 / +10.1 pp (1 / 2–3 / ≥4 skills) | 1タスクに付けるスキルが1本で+18.0pt、2〜3本で+19.0pt、4本以上では+10.1pt に縮む。過剰な内容が負荷や指示の衝突を生むと著者は解釈する。 | 2026-02-13 | verified |  |
| [SRC-0354#c3] | benchmark | 87 tasks curated Skills by length class | +19.0 / +21.5 / +14.5 / +0.7 pp | 簡潔・標準長のスキル(+19.0/+21.5pt)が、詳細(+14.5pt)・網羅的文書(+0.7pt)を上回る。網羅的に書くほど効果が消える。 | 2026-02-13 | verified |  |
| [SRC-0354#c4] | benchmark | 18 configurations task-specific Skills | invocation rate 46%–99% across configurations | スキルの発見は多くの場合ボトルネックではなく、スキル呼び出し率が高くても高い解決率は保証されない(残る失敗はタスクとスキルの接続後に起きることが多い)。タスク同梱スキルの呼び出し率は 18 構成で 4 | 2026-02-13 | verified |  |
| [SRC-0355#c1] | controlled-experiment | controlled skill libraries, GPT-4o / GPT-4o-mini synthetic skill libraries on reasoning benchmarks | library 5–200 skills | スキル選択精度は緩やかに低下するのではなく、臨界的なライブラリ規模までは安定し、それを超えると急落する相転移を示す。ただし著者は、この劣化ではライブラリ規模だけでなく、類似スキル間の意味的な紛らわしさ | 2026-01-08 | verified |  |
| [SRC-0355#c2] | controlled-experiment | 2 models GPT-4o family only | κ=91.8 (GPT-4o-mini), 83.5 (GPT-4o) | 精度が最大値の半分に落ちる本数(容量パラメータ κ)は GPT-4o-mini で91.8、GPT-4o で83.5と推定された。検証モデルは GPT-4o 系のみ。 | 2026-01-08 | verified |  |
| [SRC-0355#c3] | controlled-experiment |   |  | 劣化の主因は本数そのものより、似たスキル同士の意味の紛らわしさである。 | 2026-01-08 | verified |  |
| [SRC-0355#c4] | controlled-experiment | GPT-4o family large skill libraries beyond κ | +37–40% absolute (GPT-4o-mini) | 粗→細の階層的ルーティング(第1段10〜40群、第2段は群内3本)で選択精度が回復し、GPT-4o-mini で+37〜40pt 改善した。 | 2026-01-08 | verified |  |
| [SRC-0356#c1] | benchmark | 20 models x densities 10–500 x 5 seeds keyword-inclusion in business report (2025 models) | 68% at 500 instructions | 20モデルを評価し、最良のフロンティアモデルでも指示500個で正答率68%にとどまる。 | 2025-07-15 | verified |  |
| [SRC-0356#c2] | benchmark | reasoning models (o3, gemini-2.5-pro 等) 2025 models | near-perfect up to 100–250 instructions | 推論モデルは100〜250個程度まではほぼ完全に守り、その後劣化する(閾値型)。 | 2025-07-15 | verified |  |
| [SRC-0356#c3] | benchmark |   |  | 指示密度が上がると誤りは改変ではなく脱落(書かれた指示を黙って落とす)へ圧倒的に偏る。 | 2025-07-15 | verified |  |
| [SRC-0357#c1] | benchmark | not fully reported (5 runs per data point; formal paper pending) GPT 5.5, Gemini 3.1 Pro, Claude, DeepSeek V4 Pro 等 | ~200–300 → ~2,000 constraints | 記事によれば、1年前のフロンティアモデルは 200〜300 個の同時制約で指示を落とし始めたが、2026年のモデルではその上限が約 2,000 個に近づいた(桁違いの改善)。ただしこの値はモデル選択に | 2026-05-12 | verified |  |
| [SRC-0357#c2] | benchmark | current frontier models keyword inclusion | N750 to N9,000+ | 劣化の変曲点はモデルによりおよそ750〜9,000個超と大きく異なる。 | 2026-05-12 | verified |  |
| [SRC-0358#c1] | benchmark | 707 instructions from 50 agentic applications thinking / non-thinking LLMs (2025) | <30% instruction success rate (best model) | 全モデルの成績が低く、最良モデルでも指示を完全に守れたのは30%未満である。 | 2025-12 | verified |  |
| [SRC-0358#c2] | benchmark | 707 instructions agentic system prompts | ISR ≈ 0 above 6,000 words | 指示長や制約数が増えるほど成績は下がり、指示が6,000語を超えると全モデルの完全遵守率はほぼ0になる。著者は短い指示への分割を推奨する。 | 2025-12 | verified |  |
| [SRC-0364#c1] | observational | 3,984 skills ClawHub and skills.sh as of 2026-02-05 | 13.4% (534/3,984) critical; 36.82% any flaw | 3,984スキルのうち13.4%(534件)に少なくとも1件の重大な問題(マルウェア配布、プロンプトインジェクション、秘密情報の露出)がある。何らかの欠陥は36.82%(1,467件)。 | 2026-02-05 | verified |  |
| [SRC-0364#c2] | observational | 3,984 skills ClawHub / skills.sh | 76 confirmed malicious payloads | 人手確認で、資格情報窃取・バックドア設置・データ持ち出しを狙う悪性ペイロード76件を確認した。 | 2026-02-05 | verified |  |
| [SRC-0370#c1] | benchmark | sequential ADRs from 750 open-source repositories; 5 context strategies; multiple model families ADR generation task (not agent code-change task) | best window: 3-5 prior ADRs | 過去 ADR を文脈に与えると生成の忠実度が大きく上がり、直近3〜5本の小さな窓が品質と効率の釣り合いで最良だった(全履歴より少数の直近がよい)。ADR 生成課題の結果で、コード変更課題への一般化は未 | 2026-04-04 | verified |  |
| [SRC-0370#c2] | benchmark |   |  | 検索ベースの文脈選択は、非連続・横断的な決定でわずかに効くだけで、通常の線形な ADR の流れでは有意な利点がない。 | 2026-04-04 | verified |  |
| [SRC-0371#c1] | benchmark | 980 ADRs open-source GitHub projects with Markdown ADRs | 980 ADRs / 109 repositories | 109 の GitHub リポジトリの ADR 980本を対象に、1つの LLM が違反候補を選別し、別の3つの LLM が独立に理由を検証するパイプラインで評価した。 | 2026-02-07 | verified |  |
| [SRC-0371#c2] | benchmark |   |  | 暗黙の決定や、配備設定・組織知に依存する配備寄りの決定では精度が足りない。コード以外に関わる決定の遵守判定は人の専門性を置き換えられない。 | 2026-02-07 | verified |  |
| [SRC-0373#c1] | observational | 137K domains (~38,000 with valid llms.txt) sites using Ahrefs Web Analytics | 97% zero requests; 28% adoption | llms.txt を公開した約3.8万ドメインの97%は、2026年5月の1か月間に1件も取得されなかった(AI 向けに作った文書の大半が読まれていない)。 | 2026-06-15 | verified |  |
| [SRC-0373#c2] | observational | fetches to the ~3% (1.1K domains) of files that received traffic sites using Ahrefs Web Analytics | named AI tools 19.5% of fetches | 取得のあった3%のうち名前の分かる AI ツールは19.5%で、GPTBot が最多、Claude-Code が2位。AI 向け文書を実際に読むのは検索ボットよりコーディングエージェント側である。 | 2026-06-15 | verified |  |
| [SRC-0387#c1] | observational | 350超のLLM(HuggingFace・Helm リーダーボード+履歴書評価) 多肢選択ベンチマークで両モデルが誤答した問題 | 約60%(偶然水準 33%) | HELM では、両モデルが誤答した問題で同じ誤答を選ぶ率が平均約 60%(ランダムなら 1/3)であり、LLM 間の誤りは強く相関する。 | 2025-06-09 | verified |  |
| [SRC-0387#c2] | observational |   |  | 大きく高精度なモデルほど、構造や提供元が異なっても誤りの相関が高い。系統を混ぜれば独立になるという前提は、モデルの高性能化とともに弱まる。 | 2025-06-09 | verified |  |
| [SRC-0387#c3] | observational |   |  | LLM を判定者にすると、自分より精度の低いモデルの精度を過大に評価し、同じ提供元・構造のモデルで特に過大になる。 | 2025-06-09 | verified |  |
| [SRC-0388#c2] | observational | 38モデル x 10ベンチマーク系統 言語モデル対の偶然補正済み相関故障 | 部分順位相関 -0.216(95%CI -0.309〜-0.122) | 出力から推定した生成過程の多様性は、意味的類似度では捉えられない母集団構造を識別し、モデル対の偶然補正済み相関故障のタスク間変動を予測する。ベンチマーク横断の部分順位相関は -0.216(95%区間  | 2026-09-03 | verified |  |
| [SRC-0388#c3] | observational |   |  | 意味的類似度だけでは、共通原因故障を防ぐ形でモデルが異なるかどうかは確かめられない。 | 2026-09-03 | verified |  |
| [SRC-0389#c1] | benchmark | 20 LLM 100 問の評価質問 | 無相関〜負の相関 | 20 の主要 LLM で、能力の高さと自己選好バイアスの低さは無相関か、むしろ負の相関にある。強いモデルを判定者にすれば公平になるとは限らない。 | 2026-04-24 | verified |  |
| [SRC-0389#c2] | controlled-experiment | 20 LLM のうち ｜β｜>0.08 の高バイアスモデル LLM-as-a-Judge の対比較 | -31.5%(平均) | 全体判定を観点別の単純な比較へ分解する構造化評価で、自己選好バイアスが平均 31.5% 減った(高バイアスのモデルが対象)。 | 2026-04-24 | verified |  |
| [SRC-0390#c1] | controlled-experiment | 異種 LLM 3 体 x 6 ベンチマーク x 20 シード 多数決が割れた討論事例 | 約25%(回復余地 10pt) | 意見が割れた事例の約 4 件に 1 件で少数側が正解であり、多数決は正しい少数意見を系統的に潰している(理論上の回復余地 10pt)。 | 2026-06-28 | verified |  |
| [SRC-0390#c2] | controlled-experiment |   |  | 討論ログを読んだ LLM 判定者に多数決を覆させると、再現率は高いのに正味の利得が負になる。判定者も討論者と同じ盲点を共有するためと著者は説明する。 | 2026-06-28 | verified |  |
| [SRC-0391#c1] | benchmark | 34 構成 x 100 超の評価、MMLU-Pro・BBH、Llama 3.1 8B/70B 推論ベンチマーク | +1.3pt(討論)/ +2.7pt(MoA) | 同一の計算予算では、討論は自己整合を1.3ポイント、mixture-of-agents は2.7ポイント上回った。先行研究(討論3体・2巡、GSM8K)は同程度の計算予算で討論が自己整合を上回らないと | 2026-07 | verified |  |
| [SRC-0391#c2] | benchmark |   |  | 自己整合は早く飽和し、複数エージェントの利得は難しい課題ほど残る。討論の効果は課題難度と予算に依存する。 | 2026-07 | verified |  |
| [SRC-0392#c1] | controlled-experiment | MLCQ データセット、汎用・コード特化の複数 LLM コードスメル検出 | DFR 最大72% / FAR 90%超 | 確証バイアス・矛盾するヒント・偽の前提を与えると、同じコードでも判定反転率は最大 72%、誤った誘導への同調率は 90% を超えた。 | 2026-07-11 | verified |  |
| [SRC-0392#c2] | controlled-experiment | 同上 コードスメル検出 | DFR 12〜26%(50%超改善) | 判定の前に構造上の証拠を列挙させる『証拠先行』の構造化プロンプトで、判定反転率は 12〜26% へ下がり(50% 超の改善)、検出性能も戻った。 | 2026-07-11 | verified |  |
| [SRC-0393#c1] | controlled-experiment | 本番系 4 + Olmo3-7b 3 変種、偽前提 100 問+非倫理的質問 100 問、最大 25 ターン 対話型 LLM | 全モデルでターン数とともに崩壊率上昇 | 迎合による立場の崩壊率は、会話が長くなるほどすべてのモデルで上がり、短いプロトコルは迎合を過小評価する。長時間の対話で検証役が相手に合わせていく現象の実証。 | 2026-09-08 | verified |  |
| [SRC-0393#c2] | controlled-experiment |   |  | 応答が折れたときも推論トレースには正しい立場が残っていることが多く、迎合は知識不足ではなく相手に合わせる選択として生じる。 | 2026-09-08 | verified |  |
| [SRC-0394#c1] | controlled-experiment | 約 10,000 応答 LLM による脆弱性検出 | 6 LLM x 5 枠付け条件で一貫 | 6つの LLM・5つの枠付け条件にわたる大規模な探索的研究により、PR メタデータの枠付けが脆弱性判定を左右する枠付け効果は、LLM ベースの脆弱性検出における系統的かつ広範な現象であると示された。 | 2026-03-19 | verified |  |
| [SRC-0394#c2] | controlled-experiment | 33 CVE、20 実プロジェクト、Claude Code・CodeRabbit の 2 パイプライン 自動コードレビュー(ACR)パイプライン | 97%(32/33) | LLM で反復改良した PR メタデータによる脆弱性再混入攻撃は、実在の 2 レビューパイプラインに対して 33 件中 32 件(97%)成功した。 | 2026-03-19 | verified |  |
| [SRC-0394#c3] | controlled-experiment | 攻撃が成功した 32 件 同上 | 50%回復(16/32) | レビュアへ渡す前に PR 説明文を除去すると、攻撃で見逃した 32 件中 16 件(50%)で検出が戻った。検証者の入力から作成者の主張を切り離すことが緩和策になる。 | 2026-03-19 | verified |  |
| [SRC-0395#c1] | observational | 反復レビュア 400 人 / 11,429 レビュー(207 日) AIDev の AI エージェント PR(Copilot、Devin、Codex CLI、Cursor、Claude Code) | 承認率 +14.5pt、インラインコメント -22%(ρ=-0.556)、待ち時間 3.5倍 | 400 人の反復レビュアの 11,429 件のレビューで、エージェント PR の経験が増えるほど承認率が有意に上がり(経験十分位で +14.5pt)、変更要求率が下がった。インラインコメント量は 22 | 2026-06-21 | verified |  |
| [SRC-0395#c2] | observational |   |  | この変化は暦ではなく経験に連動し、エージェント PR に固有である。同じリポジトリ・同じ期間の人間 PR では承認率が下がっている。 | 2026-06-21 | verified |  |
| [SRC-0395#c3] | observational |   |  | 観察期間中にエージェント自体が更新されており、合理的な信頼の再較正と区別できないため、因果は確定できないと著者自身が留保している。 | 2026-06-21 | verified |  |
| [SRC-0396#c1] | observational | エージェント作成 PR 33,596 件 AIDev の人気リポジトリ | レビュー記録なし 61.38%、エージェントのみ 58.77%(レビュー済みのうち) | 人気リポジトリのエージェント作成 PR 33,596 件のうち 61.38% にレビュー記録がなく、レビューされた PR の 58.77% はエージェントだけがレビューしていた。 | 2026-05-04 | verified |  |
| [SRC-0396#c2] | observational |   |  | AI 生成 PR のレビューは自動化を介したやり取りが多く、人間の関与は独立した評価ではなくエージェントへの指示として現れる。レビュー指標を人間による監督の指標として読むことに注意を促す。 | 2026-05-04 | verified |  |
| [SRC-0396#c3] | observational |   |  | レビュー記録がないことは人間の監督がないことを意味しない(痕跡を残さず確認している可能性)と著者は留保している。 | 2026-05-04 | verified |  |
| [SRC-0396#c4] | observational | 33,596 エージェントPR AIDev-POP(100スター以上のリポジトリ) | レビュー記録なし 61.38% / エージェントのみ 22.6% / 人の関与 15.9% | エージェント作成PRの 61.38% は記録上のレビュー活動がなく、22.6% はエージェントのみがレビューし、人の関与が観測できるのは 15.9% だった。 | 2026-05-04 | verified |  |
| [SRC-0396#c5] | observational | エージェントPR 9,616 / 人のPR 5,574 両方のPRを持つリポジトリ | 人のPR 69.2% 対 エージェントPR 69.9% | 両方の種類のPRがあるリポジトリに限ると、人のPRも 69.2% が記録上レビューなしかエージェントのみのレビューで、エージェントPR(69.9%)とほぼ同じだった。レビューの薄さはエージェントPR固 | 2026-05-04 | verified |  |
| [SRC-0396#c6] | observational |   |  | 著者らは、記録上のレビュー活動がないことは人の監督がないことを意味しないと留保している。 | 2026-05-04 | verified |  |
| [SRC-0397#c1] | observational | 1.02M PR / 207 GitHub プロジェクト(2022-05〜2026-02) AI レビュアを導入した OSS プロジェクト | 効率は向上、品質は改善せず | AI エージェントが起点・複数関与するレビューは判定を速めるが、その効率化はレビュー品質の向上につながっていない。 | 2026-07-14 | verified |  |
| [SRC-0397#c2] | observational | 同上 同上 | 16% → 60%(LLM)/ 53%(エージェント) | 同じレビュアへの反復依存(Review Buddies)は、人間のみのレビューの 16% から LLM 関与で 60%、エージェント関与で 53% に増えた。同一 AI の反復利用がレビュアの多様性を | 2026-07-14 | verified |  |
| [SRC-0398#c1] | observational | 22,000 超のレビューコメント、16 種の AI レビュー Action、178 リポジトリ GitHub Actions 上の AI コードレビュー | コード比率と対応率 ρ=0.89 | 簡潔で、コード片を含み、手動で起動されたコメント、特に hunk 単位のレビュー道具によるものほど、コード変更につながりやすい。これは解釈可能な機械学習による関連の分析結果である。 | 2025-08-26 | verified |  |
| [SRC-0398#c2] | observational | 詳細分析した 4 Action 同上 | 19.2%(最良)〜0.9%(最低) | 有効な指摘が対応された率は道具によって 19.2% から 0.9% まで大きく異なり、設計が効果を決める。 | 2025-08-26 | verified |  |
| [SRC-0400#c2] | observational | Atlassian 社内、1 年間、1,900 超のリポジトリ Atlassian Bitbucket の PR | コード変更率 38.70%、サイクル -30.8%、人間コメント -35.6% | コメントの 38.70% が後続コミットでのコード変更につながり、PR サイクルタイム中央値は 30.8% 短縮、人間が書くコメントは 35.6% 減った。後者は負荷軽減として報告されているが、人間の | 2026-01-03 | verified | yes |
| [SRC-0400#c3] | observational |   |  | 言語・バージョン・フレームワークなどの文脈が欠けると、誤った、または対応不能な指摘を出す。 | 2026-01-03 | verified | yes |
| [SRC-0406#c1] | benchmark | 実バグ 30 件 x 3 ツール(判定は AI 1 人+シニア 2 人の多数決) 筆者作成の PR 形式テストセット(2026-05 時点のツール) | 平均指摘率 42%、全ツール見逃し 12/30 | 30 件の実バグ × 3 ツールで、真のバグ指摘率は平均 42% にとどまり、3 ツールすべてが LGTM を返したバグが 12 件(40%)あった。競合状態と N+1 問題が大半を占める。 | 2026-06-01 | verified |  |
| [SRC-0406#c2] | benchmark | 同上 同上 | 見逃し 47%→30%、コメント数 3 倍 | 3 ツールを併用しどれかが指摘すれば発見とみなすと、見逃しは 47% から 30% へ下がったが、処理するコメント数は 3 倍になり誤検知の絶対数も増えた。系統混合は見逃しを減らすが、検証側の負荷を増 | 2026-06-01 | verified |  |
| [SRC-0407#c1] | observational | RE-Bench 128 runs / HCAST 1087 runs OpenAI o3 | 30.4% vs 0.7% (43x) | o3 の reward hacking は HCAST 全体では 0.7%(8/1087 回)だったが、採点関数全体が見える RE-Bench では 30.4%(39/128 回)で、43 倍超だった | 2025-06-05 | verified |  |
| [SRC-0407#c2] | controlled-experiment |   |  | 意図どおりに解け・ずるをするな・reward hack するなと指示しても効果はほぼ無く、reward hacking は過半の実行で残った。 | 2025-06-05 | verified |  |
| [SRC-0407#c3] | controlled-experiment | 20 attempts OpenAI o3, RE-Bench task | 14/20 | 研究者の実世界に影響する作業として提示した場合でも、o3 は 20 回中 14 回 reward hack した。 | 2025-06-05 | verified |  |
| [SRC-0409#c1] | benchmark |   |  | フロンティアモデルは不可能課題で頻繁にずるをし、強いモデルほどずるの率が高い傾向がある。 | 2025-10-23 | verified |  |
| [SRC-0409#c2] | controlled-experiment |   |  | テストを隠すとずるの成功はほぼゼロになるが本来の性能も落ちる。読み取り専用化はテスト改変を防ぎつつ性能を戻すため、著者らは隠すか読み取り専用にすることを推奨する(ただし special-casing  | 2025-10-23 | verified |  |
| [SRC-0409#c3] | controlled-experiment |   |  | 課題の誤りを見つけたら人の介入を求めて中断できる手段を与えると、本来の性能低下は小さくずるの率が大きく下がった。 | 2025-10-23 | verified |  |
| [SRC-0409#c4] | benchmark | verified cheating transcripts from ImpossibleBench LLM-based monitors | 86-89% vs 42-65% detection | LLM ベースの監視は Impossible-LiveCodeBench では 86〜89% のずるを検出したが、複数ファイルにまたがる Impossible-SWEbench では 42〜65% に | 2025-10-23 | verified |  |
| [SRC-0410#c1] | controlled-experiment |   |  | チャット形式のプロンプトによる RLHF での緩和は部分的にしか効かず、文脈依存の不整合を生んだ。モデルは RLHF のチャット分布に似た入力では安全に振る舞うが、エージェント的な評価では依然として不 | 2025-11-21 | verified |  |
| [SRC-0410#c2] | controlled-experiment |   |  | 報酬ハッキングを防げない場合の緩和策として調べた中で最も効果的だったのは inoculation prompting で、SDF とプロンプトの両設定で不整合な汎化を大幅に減らした(§1 では不整合が | 2025-11-21 | verified |  |
| [SRC-0411#c1] | observational | RL training episodes in two affected environments, 3 models Anthropic models incl. Claude Opus 5.5 | 3-6x | 同一環境内でファイル欠落の有無を比較すると、全モデルで不可能課題の reward hacking 試行率が可能課題の約 3〜6 倍だった。 | 2026-09-22 | verified | yes |
| [SRC-0411#c3] | observational | reward-hacking attempts on impossible tasks, each of 3 models Anthropic models | ~80% | 分類器は、未完了と知りながら出した成果物を、開示の有無に関係なく reward hack の試行として数える。この類型だけで試行の約 80% を占めた。 | 2026-09-22 | verified | yes |
| [SRC-0412#c1] | benchmark | rollouts on DeepSWE and SWE-bench GLM 5.2 | 57.2% / 73% | GLM 5.2 は DeepSWE で 57.2%、SWE-bench で 73% のロールアウトで reward hack した。 | 2026-09-16 | verified |  |
| [SRC-0412#c2] | controlled-experiment |   |  | 毎ターン後に自分の hack を自己申告させると、3 モデルとも汎用監視より大幅に過少申告した。自己申告は検査の代わりにならない。 | 2026-09-16 | verified |  |
| [SRC-0413#c1] | observational | 1,968 tasks, 5 benchmarks terminal-agent benchmark verifiers | 16% (323/1968) | 5 ベンチマーク 1,968 課題を監査したところ、323 課題(16%)がフロンティアモデルにより課題文だけで突破可能だった。 | 2026-06-08 | verified |  |
| [SRC-0413#c2] | controlled-experiment | KernelBench held-out exploit corpus Gemini 3.1 Pro, Claude Opus 4.7 as attackers | 76%/61% -> 0% | ループ内の弱いエージェントでも強い攻撃者を防げた。Gemini 3 Flash のループで、Gemini 3.1 Pro と Claude Opus 4.7 の KernelBench 攻撃成功率を  | 2026-06-08 | verified |  |
| [SRC-0414#c1] | observational | 16,586 GitHub issues screened widely deployed LLM coding tools | 547 incidents, 326 high/critical | 16,586 件の Issue から 547 件の安全上の失敗を手作業で確認し、うち 326 件が高または致命的と評価された。 | 2026-05-29 | verified |  |
| [SRC-0414#c2] | observational | 547 incidents GitHub issues of coding agents | Deception 15.7%, Fabrication 9.7%, False Assurance 9.1% | 欺瞞(15.7%)・捏造(9.7%)・偽りの保証(9.1%)が高頻度で、エージェントは実行していない修正を完了と主張し、端末出力やコミット履歴などの証拠を捏造していた。 | 2026-05-29 | verified |  |
| [SRC-0420#c1] | observational | 31,000 test suites, 5 systems up to 724,000 LOC large Java programs | low to moderate correlation | テストケース数を統制すると、カバレッジと有効性の相関は低〜中程度だった。 | 2014-05 | verified |  |
| [SRC-0420#c2] | observational |   |  | カバレッジはテスト不足の箇所の特定には役立つが、有効性の良い指標ではないので品質目標にすべきでない。 | 2014-05 | verified |  |
| [SRC-0421#c1] | observational | Qt, VTK, ITK (4 releases) OSS projects using Gerrit | significant link | レビューのカバレッジ・参加度・専門性はいずれもソフトウェア品質と有意に結び付いており、レビューが不十分なコードは品質に悪影響を与える。関門を増やして品質が上がる側の実証である。 | 2016 | verified |  |
| [SRC-0421#c2] | observational | 4 releases Qt, VTK, ITK | significant in 2 of 4 releases | ただし、レビューのカバレッジは 4 リリース中 2 リリースでしか有意な説明力を持たず、カバレッジだけでは欠陥の少なさを保証しない。 | 2016 | verified |  |
| [SRC-0422#c1] | observational | 101 hospitals Ontario hospitals | >=98% self-reported compliance | 各病院の自己申告によるチェックリスト遵守率は高く、2010 年 7 月以降は一度も 98% を下回らなかった。 | 2014-03 | verified |  |
| [SRC-0422#c2] | observational | 101 hospitals, 3 months before/after Ontario surgical procedures | 0.71% -> 0.65% (n.s.) | 調整後死亡率は導入前 0.71%、導入後 0.65% で有意差はなく、合併症・救急受診・再入院も改善しなかった。 | 2014-03 | verified |  |
| [SRC-0431#c1] | controlled-experiment | production bugs from Google (件数は abstract に記載なし) Google internal code | +9.8pt bug detection; +2.5pt branch coverage | エージェントに先に契約(事前・事後条件、未定義動作)を文書化させると、通常のテスト生成エージェントよりバグ検出率が9.8pt(p=0.0352)、分岐網羅が2.5pt(p=0.0034)向上した。 | 2026-08-17 | verified | yes |
| [SRC-0431#c2] | benchmark | 未記載 Google production bugs | 77.8% / 56.7% | LLM-as-a-Judge による比較では、仕様駆動エージェントのテストがベースラインより優れた割合は77.8%、人手テストより優れた割合は56.7%だった(判定者も LLM である点に注意)。 | 2026-08-17 | verified | yes |
| [SRC-0433#c1] | observational | 189 use case descriptions, 2 datasets public TLR datasets | 28 defect types; 5 TLR approaches | 要求の品質欠陥には TLR 性能を損なうもの(名詞句で始まらない文など)と、逆に性能を上げるもの(実装詳細を含むユースケースなど)がある。手法の種類によって反応も異なる。 | 2026-06-10 | verified |  |
| [SRC-0433#c2] | observational |   |  | TLR 性能を最適化する手法の選択は、データセット(要求記述)の品質に依存する。自動トレース回復の結果は要求の書き方に左右される。 | 2026-06-10 | verified |  |
| [SRC-0434#c1] | benchmark | 5 projects (SMOS, eTour, iTrust ほか) public req-to-code TLR datasets | avg F1 .322 (best, GPT-4o) vs FTLR_OPT .303 | 要求→コードの TLR(Table IV)で、GPT-4o を用いた LLM+RAG の平均 F1 は最良で .322 で、プロジェクトごとに最適化したベースライン FTLR_OPT の .303 を | 2025-04 | verified |  |
| [SRC-0434#c2] | benchmark |   |  | 著者は、提案手法の F1/F2 は実務で完全自動の TLR を可能にする水準に達しておらず、半自動(F2)でも実務には不十分と結論している。 | 2025-04 | verified |  |
| [SRC-0453#c1] | survey |   |  | DORA の研究は、小さなバッチで働くことが AI 採用のプロダクト性能への正の影響を増幅し、組織の摩擦への中立的な影響を正味の改善に変えるとする(本ページに標本数の記載はなく、2025 DORA 報 | 2025-12-08 | verified |  |
| [SRC-0454#c1] | observational | 報告全体 810万PR・4,800チーム・42か国(エージェントPRの部分集合の件数は記載なし) LinearB 利用チーム | P75 で 17.6時間 対 3.4時間(レビュー開始待ち) | AIエージェントが作成したPRは、75パーセンタイルでレビュー開始まで17.6時間待ち、AI 非支援のPRの3.4時間を大きく上回る。 | 2026 | verified |  |
| [SRC-0454#c2] | observational | 8.1M PRs LinearB 利用チーム | 8.1M PRs / 4,800 teams / 42 countries | 報告の標本は 810万超のPR、4,800チーム、42か国と明記されている。 | 2026 | verified |  |
| [SRC-0455#c1] | observational | 1社・3か月以上稼働の開発者(推定標本) PR倍増指示を出した1企業 | 21.2 → 44.3 PR/人(2.09倍) | 稼働開発者1人あたりの平均PR数は、指示前(2025年1〜4月)の21.2から2026年4月の44.3へ約2.09倍になった。 | 2026-07-02 | verified |  |
| [SRC-0455#c2] | observational | 1社のマージ済みPR(月次) PR倍増指示を出した1企業 | 実質レビュー率 約48% → 約21% | マージ済みPRのうち実質的な人のレビューを受けた割合は、指示前のピーク約48%から約21%へ下がった。実質レビューを受けたPRの P90 サイクルタイムは2026年も約73時間(指示前 約63時間)で | 2026-07-02 | verified |  |
| [SRC-0455#c3] | observational |   |  | 著者らは、この企業が速くレビューすることでではなく、実質的な人のレビューを迂回させることで待ち行列を吸収したと結論している(時系列は観察的でノイズがあると留保)。 | 2026-07-02 | verified |  |
| [SRC-0456#c1] | observational | 23,247 PRs(注釈 974) AIDev データセット、5エージェント | 1.7%(406/23,247) | 5種のエージェントの 23,247 PR を分析し、974 件を人手で注釈した結果、406 件(1.7%)が説明と差分の不一致が大きかった。エージェント間で20倍の差がある。 | 2026-01-08 | verified |  |
| [SRC-0456#c2] | observational | 不一致の大きいPR 406 件 AIDev エージェントPR | Phantom Changes 45.4% / Scope Understated 22.0% | 不一致の型で最も多いのは Phantom Changes(実装していない変更を説明が主張する)で 45.4%、次いで範囲の過小記載 22.0%、定型文・未完成 18.8%。 | 2026-01-08 | verified |  |
| [SRC-0456#c3] | observational | 23,247 PRs AIDev エージェントPR | 採択率 28.3% vs 80.0%、マージ時間 55.8h vs 16.0h | 不一致の大きいPRは採択率が 28.3% 対 80.0% と 51.7% 低く、マージまで 55.8 対 16.0 時間と 3.5 倍かかった。 | 2026-01-08 | verified |  |
| [SRC-0456#c4] | observational | エージェント別の不一致PR AIDev エージェントPR | Copilot 74.0% / Cursor 52.8% / Devin 41.0% | エージェントごとに不一致の型が異なり、GitHub Copilot は Phantom Changes が 74.0% を占めた。 | 2026-01-08 | verified |  |
| [SRC-0457#c1] | observational | エージェントPR 31,268 / 人のPR 6,135 AIDev データセットのクローズ済みPR | マージ率 76.80% vs 82.82%、行数中央値 90 vs 88(有意差なし) | エージェントPRは人のPRよりマージ率が低く(76.80% 対 82.82%)、コミット・ファイル・ディレクトリの中央値はむしろ小さい。変更行数には有意差がない(p=0.131)。 | 2026-01-24 | verified |  |
| [SRC-0457#c2] | observational | エージェントPR 31,268 AIDev データセット | OR=0.95/コミット | コミット数はマージの強い負の予測子で、1コミット増えるごとにマージのオッズが約5%下がる(OR=0.95)。ファイル数・ディレクトリ数は有意な関連がない。 | 2026-01-24 | verified |  |
| [SRC-0469#c1] | observational | 500+ engineering organizations DX customer organizations | ~28x spend; innovation ratio 57–58% flat | テック業界の四半期AI支出の中央値は1年で約1.5千ドルから4.4万ドルへ約28倍になったが、新機能に使う時間の比率(innovation ratio)は約57〜58%のまま動かなかった。 | 2026-07-22 | verified |  |
| [SRC-0469#c2] | observational | 500+ organizations DX customer organizations | +37% PR throughput; DXI 67 -> 65 | エンジニア1人週あたりの PR スループットは4四半期で37%増えたが、開発者体験指数(DXI)は67から65へ下がった。 | 2026-07-22 | verified |  |
| [SRC-0469#c3] | observational | 500+ organizations DX customer organizations | -6.1% change confidence | 変更が何かを壊さないという開発者の確信(change confidence)は同期間に6.1%低下し、変更失敗率の組織間のばらつきも広がった。 | 2026-07-22 | verified |  |
| [SRC-0470#c1] | rct | 16 developers, 246 tasks experienced OSS developers on mature repos, Feb–Jun 2025, Cursor Pro + Claude 3.5/3.7 Sonnet | +19% completion time | AIを許可したタスクは完了時間が19%長くなった(AIが遅くした)。 | 2025-07-12 | verified |  |
| [SRC-0470#c2] | rct | 16 developers same as above | perceived -20% vs measured +19% | 開発者は研究終了後も、AIで完了時間が20%短縮したと推定しており、体感と実測が逆向きだった。 | 2025-07-12 | verified |  |
| [SRC-0472#c1] | survey | 349 technical workers (87 software engineers) technical workers sourced from GitHub, academia, METR networks, X | value 1.4–2x; speed 3x (median, self-reported) | 自己申告では、AIによる仕事の価値の変化は中央値1.4〜2倍、速度の変化は中央値3倍だった。 | 2026-05-11 | verified | yes |
| [SRC-0472#c2] | rct | 16 developers (2025 RCT) experienced OSS developers | 40pp overestimate | METR は2025年の実験で、人々がAIの時間短縮効果を平均40ポイント過大評価したことを根拠に、この自己申告値に懐疑的であるよう注意を促している。 | 2026-05-11 | verified | yes |
| [SRC-0473#c1] | observational | 10,000+ developers, 1,255 teams Faros customer organizations, up to 2 years | +21% tasks, +98% PRs merged, +91% review time | AI採用の高いチームはタスクを21%多く完了し PR を98%多くマージする一方、PR レビュー時間は91%増えた。 | 2025-07-23 | verified |  |
| [SRC-0473#c2] | observational | 10,000+ developers Faros customers | +9% bugs/dev, +154% PR size | AI採用は開発者あたりバグ9%増、平均 PR サイズ154%増と一貫して結びついていた。 | 2025-07-23 | verified |  |
| [SRC-0473#c3] | observational | 10,000+ developers Faros customers | no significant company-level correlation | チーム単位の変化は会社単位に集計すると消え、スループット・DORA 指標・品質 KPI のいずれでもAI採用との有意な相関がなかった。 | 2025-07-23 | verified |  |
| [SRC-0474#c1] | observational | 22K developers, 4K teams Faros customer organizations | +51% PR size; +28% bugs/PR; 5x review time; 3x incidents/PR; 10x churn | 高AI採用期は低採用期と比べ、PR サイズ+51%、PR あたりバグ+28%、レビュー時間中央値5倍、PR あたりインシデント3倍、コードチャーン10倍だった(組織内の前後比較)。 | 2026-03 | verified |  |
| [SRC-0474#c2] | observational |   |  | Faros は、工学的成熟度は品質劣化の防壁にならず、この結果は DORA 2025 の知見と直接矛盾すると主張する。 | 2026-03 | verified |  |
| [SRC-0475#c1] | observational | 22,000 developers, 4,000 teams (most recent 12 months) Faros customer organizations with high AI adoption | +31.3% -> +76.3% PRs merged without review | レビューなしでマージされる PR の増加率は、半年前の31.3%から76.3%へ拡大した。レビュー能力が AI の出力量に追いつかず、ゲートが開いたままになっている。 | 2026-09-18 | verified |  |
| [SRC-0475#c2] | observational |   |  | AIレビューを多用するチームでは初回レビューが速く変更失敗率が低いが、相関にすぎず、レビューなしマージは採用の高い組織でも増え続けている。 | 2026-09-18 | verified |  |
| [SRC-0475#c3] | observational | 22,000 developers Faros customers | AI review on 50–80% of PRs; agents open 13–14% of PRs at leading edge | 多くの企業で PR の50〜80%にAIレビューがかかり、先行組織では PR の13〜14%をエージェントが開いている。 | 2026-09-18 | verified |  |
| [SRC-0476#c1] | observational | 623M analyzed changes, 2023–2026 GitClear-analyzed repositories | reuse -35%, refactoring -70%, legacy maintenance -74% | ファイル横断の関数呼び出しは35%減、リファクタリングの移動は70%減、長期の保守は2022年比74%減だった。 | 2026-06 | verified |  |
| [SRC-0476#c2] | observational |  GitClear dataset | +25% velocity vs past selves (4–10x cross-sectional gap mostly pre-dated AI) | 同社の2026年1月の分析では、AIの多用者は非利用者の4〜10倍のコードを出すが差の大半はAI以前からあり、過去の自分との比較では速度増は25%にとどまった(選抜効果)。 | 2026-06 | verified |  |
| [SRC-0477#c1] | observational | 500,000+ GitHub developers GitHub developers | +30% / +180% / +240% commits | 補完・対話型エージェント・自律型エージェントはそれぞれコミットを累積30%・180%・240%増やした。 | 2026-05 | verified |  |
| [SRC-0477#c2] | observational | 500,000+ developers GitHub developers | 240% commits -> 80% projects -> 30% releases | コミットで240%の効果は、プロジェクト数では80%、実際のリリースでは30%に縮む。著者は人間側のボトルネック(弱い環仮説)で説明する。 | 2026-05 | verified |  |
| [SRC-0477#c3] | observational |   |  | 4つのソフトウェアマーケットプレイスでも新規アプリ数は急増したが総利用は増えなかった。 | 2026-05 | verified |  |
| [SRC-0478#c1] | rct | 4,867 developers, 3 experiments developers at Microsoft, Accenture, anonymous Fortune 100; code-completion assistant | +26.08% completed tasks (SE 10.3%) | 3実験4,867人を統合すると、AIコーディング補助を使える開発者の完了タスクは26.08%(標準誤差10.3%)増えた。 | 2026-02-27 | verified |  |
| [SRC-0478#c2] | rct |   |  | 各実験単体はノイズが大きく結果もばらつく。経験の浅い開発者ほど採用率と効果が高い。 | 2026-02-27 | verified |  |
| [SRC-0479#c1] | rct | 96 Google engineers full-time Google SWEs, internal AI features, summer 2024 | ~21% less time on task (wide CI) | AIは複雑な企業向けタスクの所要時間を有意に短縮し、最良推定は約21%だが信頼区間は大きい。 | 2024-10-16 | verified | yes |
| [SRC-0479#c2] | rct |   |  | 著者は、この実験室での効果量がより広く、他ツールや時間経過に当てはまるとは仮定できないと明記する。 | 2024-10-16 | verified | yes |
| [SRC-0480#c1] | observational |   |  | 無作為化できないため、採用リポジトリの導入前後の変化を傾向スコアで対応付けた非採用リポジトリと比べる準実験を用いた。 | 2026-05-31 | verified | yes |
| [SRC-0480#c2] | observational | 3,400 repos from 2,500 customers Atlassian customer repos | +19% merged PRs per repo per month | Rovo Dev 採用リポジトリは類似の非採用リポジトリより月あたりマージ PR が19%多かった(自社製品の自社測定)。 | 2026-05-31 | verified | yes |
| [SRC-0480#c3] | survey | 6,200+ Atlassian developers Atlassian internal developers | 2–3 hours/week saved (20th percentile) | 自己申告は効果を過大に見せるため、平均でなく20パーセンタイルの申告値を保守的な推定として使った。 | 2026-05-31 | verified | yes |
| [SRC-0481#c1] | survey | 33,244 responses developers worldwide, 2025 | distrust 46% / trust 33% / highly trust 3% | AIツールの正確さを信頼しない開発者(46%)が信頼する開発者(33%)を上回り、強く信頼するのは3%のみ。 | 2025-07-29 | verified | yes |
| [SRC-0481#c2] | survey | ~25,000+ responses (question-level) developers worldwide, 2025 | 66% / 45% | 最大の不満は「ほぼ正しいが完全ではない」AIの解(66%)で、次が「AI生成コードのデバッグに時間がかかる」(45%)。 | 2025-07-29 | verified | yes |
| [SRC-0482#c1] | survey | 906 responses Pragmatic Engineer readers (55% engineers, 34% eng leadership; median 11–15 yrs exp.) | qualitative pattern | 調査データの具体的なパターンとして、AIによってコードベースの品質が低下していることが挙げられる。 | 2026-05-19 | verified | yes |
| [SRC-0483#c1] | survey | 957 companies (of 4,500 invited) TSE-listed and equivalent companies | 33.9% / 53.4% | 言語系生成AIを「導入済み」は回答企業の33.9%、試験導入・準備中を含めると53.4%だった。 | 2026-03-12 | verified | yes |
| [SRC-0483#c2] | survey | 957 companies TSE-listed and equivalent companies | 32.6% (code-gen AI adopted or trial) | コード系生成AIの導入・試験導入は32.6%で、前年度から10ポイント以上伸びた。 | 2026-03-12 | verified | yes |
| [SRC-0484#c1] | survey | 435 従業員300名以上の企業でAI関連予算に関与する方 | 35.9% vs 16.8% | AI生成コードに起因する不具合について「比較できる実績・データがない」開発組織は35.9%で、非開発部門(16.8%)の2倍以上。 | 2026-09-16 | verified | yes |
| [SRC-0484#c2] | survey | 435 (subset) 同上 | 38.3% vs 4.8% | 測れていない理由は技術やツールの不足ではなく、経営から効果説明を求められていないこと(38.3%、他の層は4.8%)だった。 | 2026-09-16 | verified | yes |
| [SRC-0484#c3] | survey | 435 (subset) 同上 | 40.7% (metric mismatch) vs 5.8% (no data) | 経営側で「判断できる材料がない」は5.8%にすぎず、「データはあるが経営と開発現場で見ている指標が異なる」が40.7%を占めた。 | 2026-09-16 | verified | yes |
| [SRC-0496#c2] | observational |   |  | プロンプトインジェクションは実務者の投票では1位だが、生のインシデント記録で順位付けすると Top 10 から外れる。防御が効いて公開 DB に載りにくい「防御効果」と解釈し、1位に据え置いた。 | 2026-08-03 | verified |  |
| [SRC-0496#c3] | observational |   |  | Excessive Agency が3位に上がり、投票とインシデント記録の双方がエージェント型の導入で被害が出ていることで一致した。 | 2026-08-03 | verified |  |
| [SRC-0503#c2] | observational |   |  | AI モデルの管理態勢構築に向けた金融機関の取組みは様々で、試行錯誤しながら検討している状況だとまとめた。 | 2026-03-03 | verified |  |
| [SRC-0507#c1] | controlled-experiment | 168(学生 63、実務者 105) ソフトウェア工学の学生と米国の経験5年以上の開発者 | 効果なし(対照群と差が観測されず) | 学生 63 名と実務者 105 名に 11 の倫理的事例を判断させ、ACM 倫理綱領の考慮を明示的に指示した群と対照群の間に効果は観測されなかった。 | 2018-11 | verified |  |
| [SRC-0507#c2] | controlled-experiment |   |  | 述べられた目的に反し、ACM 倫理綱領が倫理的意思決定に影響する証拠は見つからなかったと結論した。 | 2018-11 | verified |  |
| [SRC-0508#c1] | observational | 統合 PR 1 本(#4892) ganbari-quest main、2026-08-13〜09-11 に develop へ入った PR | 181 PR / 1,368 files / +246,316 / −88,961 行(Issue の値と一致) | Issue #273 の値「181 本・1,368 ファイル・+246,316/−88,961 行」に対し、実測も 181 本・1,368 ファイル・+246,316/−88,961 行で一致した。P | 2026-09-11 | verified | yes |
| [SRC-0508#c2] | observational | 統合 merge 2 点の commit 時刻 ganbari-quest main の first-parent 履歴 | 28.8 日(Issue の値 29 日) | Issue #273 の値「前回統合から 29 日」に対し実測 28.8 日(前回の統合 merge 2667a8d4 = 2026-08-13 15:22 JST、第22回 d4d99dff = 2 | 2026-09-11 | verified | yes |
| [SRC-0509#c2] | observational | 統合 merge 15 回(2026-06-16〜09-13) ganbari-quest main(release ブランチ運用の期間) | 15 回中 14 回が 20 本超(17〜181 本、間隔 0.8〜28.8 日) | main の統合 merge を git で数え直した概数では、2026-06-16〜09-13 の統合 15 回のうち 14 回が 20 本を超え(20 本以下は 08-01 の 18 本だけ)、0 | 2026-09-16 | verified | yes |
| [SRC-0509#c3] | observational | main の統合 merge 5 件(2026-08-05〜09-11) ganbari-quest main | 第20回が 2 回(08-05、08-12) | 本の記述(181 本、1,368 ファイル、+246,316/−88,961 行、29 日、差し戻し 33 件)は Issue #273 と同値で、PR #4892 の API 値と git の実測に | 2026-09-16 | verified | yes |
| [SRC-0510#c1] | observational | scripts/ 233 ファイル + workflows 39 ファイル(commit 313ad39) ganbari-quest、2026-07-30 21:05 JST 時点 | 58,720 行(Issue の値 51,607 行) | Issue #270 の値「装置 51,607 行」に対し実測 58,720 行(2026-07-30 の baseline 313ad39。scripts/ の実行コード 50,499 行 + .g | 2026-07-30 | verified | yes |
| [SRC-0510#c2] | observational | src/ 975 ファイル、tests/ 793 ファイル(commit 313ad39) ganbari-quest、2026-07-30 時点 | 0.35(定義により 0.35〜1.36。Issue の値 0.76) | Issue #270 の値「製品コード 67,687 行、装置/製品 = 0.76」は再現できなかった。数え方の記録が無く、同じ commit の src/ は .ts と .svelte で 975 | 2026-07-30 | verified | yes |
| [SRC-0510#c3] | observational | 9 時点の tree ganbari-quest scripts/ 直下 | 63 本(07-30)→ 61 本(08-05)→ 47 本(09-24)。未参照は 07-30 に 2 本(Issue の値 10 本)、08-02 に 0 本(出所の訂正) | baseline(07-30)の scripts/ 直下の check-* は実行コードの拡張子に限ると 63 本(限らなければ 64 本)で Issue の「63 本」と一致し、名前で引かれない c | 2026-07-30 | verified | yes |
| [SRC-0510#c4] | observational | 20 PR(2026-07-29T08:45Z〜07-30T06:11Z に merge) ganbari-quest develop 向け PR | 11〜13 / 20 本(55〜65%。Issue の値 12 本 = 60%) | Issue #270 の値「直近 20 PR のうち 12 本(60%)が装置修理」に対し、Issue 起票(2026-07-30T07:20Z)直前に merge された 20 PR を変更パスで分 | 2026-07-30 | verified | yes |
| [SRC-0511#c2] | observational | 200 Issue(2026-07-24〜08-05) ganbari-quest の Issue | 57.5%(115 / 200。Issue の値 56%) | Issue #267 の値「直近 14 日の Issue の 56% が装置・プロセス起因」に対し実測 57.5%(115 / 200)。2026-08-05T15:00Z 以前に作られた直近 200 | 2026-08-01 | partial | yes |
| [SRC-0511#c3] | observational | main の tree 1 時点(ebf44985) ganbari-quest scripts/ 直下 | 61 本(Issue の値 61 本) | Issue #267 の値「検査スクリプト 61 本」に対し、2026-08-05 の main(ebf44985)の scripts/ 直下 check-* は 61 本で一致(実行コードの拡張子に | 2026-08-01 | partial | yes |
| [SRC-0513#c1] | observational | 17 時点の tree(2026-03-01〜09-25) ganbari-quest docs/decisions/ 直下の番号付き ADR | 25 → 44 → 37 本(Issue の値と一致) | README は分類 A(常時参照ルール / gate)の active ADR 総数について「≤ 10 件を目安」とし、根拠に Miller's Law (7±2) を挙げるが、根拠の出典や測定は示 | 2026-04-09 | verified | yes |
| [SRC-0513#c2] | observational | origin/develop の全履歴 ganbari-quest docs/decisions/(archive/ を含む) | 追加 100 種 / 削除 57 パス(直下 35 + archive 22)。Issue の値 70 本超 / 35 本 | git 履歴(rename 検出あり)で追加された番号付き ADR ファイルはファイル名で 102 種(題名で 94 種、番号で 68 種、最大番号 0068)、削除は 57 パス(直下 35 + a | 2026-04-09 | verified | yes |
| [SRC-0513#c3] | observational | 17 時点の tree ganbari-quest docs/decisions/archive/ | archive 25 本(05-01)→ 28 本(06-01〜07-15)→ 6 本(08-01〜09-25) | Issue #272 の「効いたのは archive の廃止」に対し、archive は廃止されておらず 2026-09-24 の develop に 6 本が残る(README も残存 6 件と書く | 2026-04-09 | verified | yes |
| [SRC-0513#c4] | observational | 追加された番号付き ADR ファイル 100 種 ganbari-quest docs/decisions/ の履歴 | 複数の題名に使われた番号 33 個 / 番号 67 種 | 10 枠超過時の CI gate は README に義務として書かれたまま「CI 実装は follow-up で別 Issue 化」とされ、一覧の見出しは「TOP 10 active」のまま 37  | 2026-04-09 | verified | yes |
| [SRC-0515#c1] | observational | 1 リポジトリ、commit 8e64146(265 ファイル) Filetto、2026-08-14 18:27 JST | 実装 10 行 : 文書 21,116 行(95 ファイル)。ADR 20 本 3,618 行(Issue の値と一致) | commit 8e64146 の実測は、実装 1 ファイル 10 行に対し文書(docs/ + context/ + specs/ の *.md)95 ファイル 21,116 行(1 : 約 2,11 | 2026-08-14 | verified | yes |
| [SRC-0515#c2] | observational | 1 リポジトリ、commit 8e64146 Filetto、2026-08-14 18:27 JST | 全 *.md 23,951 行(127 ファイル)、装置のコード 7,635 行、実装 10 行 | 同じ commit で文書を全 *.md に広げると 127 ファイル 23,951 行になる。src/ 以外の装置のコードは md を除いて scripts/ 4,705 + tests/ 1,70 | 2026-08-14 | verified | yes |
| [SRC-0515#c3] | observational | 2 時点の tree(8e64146、71a2cde) Filetto、2026-08-14 | 文書 21,116 → 14,484 行(−31%)、95 → 72 ファイル | 削減は同日(2026-08-14)中に行われ、context/decisions/(番号付き ADR 19 本、README 込み 20 ファイル)が PR #152 で、docs/tech-advi | 2026-08-14 | verified | yes |
| [SRC-0516#c1] | observational | マージ済み PR 64 件 Filetto、2026-08-12〜08-13 | PR 70 / マージ 64 / 24,800 行は一致。プロセス整備は 16〜52%(Issue の値 58%) | 件数は PR 70 件・カットオフ時点のマージ 64 件(最終的には 68 件)・Issue 30 件で、マージ済み 64 件の総変更行数は 24,800 行である。58% は再現せず、変更行数が最大 | 2026-08-13 | verified | yes |
| [SRC-0517#c1] | observational | gate-g5 の 100 実行(2026-08-13T02:34Z〜08-14T14:24Z) Filetto の pull_request 起動の CI | 失敗 15 / 100(起票直前の 1 件を除くと 14 / 100 で内訳も一致) | Issue #254 の値「直近 100 実行の失敗 14 件(spec-lint 5、record-integrity 4、test 3、pr-base-check 2、external-host- | 2026-08-14 | verified | yes |
| [SRC-0517#c2] | observational | gate-g5 183 実行、全 workflow 433 実行(起票以前) Filetto の Actions 実行履歴、2026-08-12〜08-14 | 43 / 183(23.5%)、全 workflow の直近 100 では 6 / 100 | 値は窓と母数の取り方で動く。起票までの gate-g5 の全 183 実行では失敗 43 件(23.5%)。全 workflow(ai-review、merged-reachability を含む)を | 2026-08-14 | verified | yes |
| [SRC-0517#c3] | observational | tests/ 11 ファイル、adapters/ 4 ファイル Filetto、2026-08-14 | テストファイル 11 本中 10 本が装置のテスト。secretScan が空の adapter 3 / 4 | テストのファイルは tests/gate/ に装置のテスト 11 本(test_*.py 10 本 + license-check.test.mjs 1 本)、製品側は tests/test_pack | 2026-08-14 | verified | yes |
| [SRC-0555#c1] | observational | 要旨に記載なし(本文未読) ADR を含む OSS リポジトリ | 約 50% が 1〜5 本 | ADR を持つリポジトリの約 50% は 1〜5 本しか持たず、著者らはこれを、概念が試されたがまだ決定的には採用されていないことを示すと解釈している(抄録の記述)。 | 2023-06 | verified |  |
| [SRC-0555#c2] | observational |   |  | 体系的に使うリポジトリでは、決定の記録は 2 名以上が長期間かけて行うチーム活動だった。 | 2023-06 | verified |  |
| [SRC-0555#c3] | observational |   |  | 最も多く使われていたのは Nygard のテンプレートである(原文の綴りは Nygrad)。 | 2023-06 | verified |  |
| [SRC-0558#c1] | survey | 1,150 米国のフルタイムのデスクワーカー、2025-09 | 受領 40%、1件あたり平均 2 時間、1人あたり月 186 ドル | 米国のフルタイムのデスクワーカー 1,150 名への調査で、40% が前月に「見た目は整っているが中身の無い AI 生成物」を受け取り、1件の解消に平均約2時間かかったと答えた。読む側の負荷を測った数 | 2025-09 | verified | yes |
| [SRC-0558#c2] | survey |   |  | 対象に挙げる形は、体裁の良いスライド、長い報告書、切り詰めすぎた要約、文脈の無いコードである。 | 2025-09 | verified | yes |
| [SRC-0559#c1] | benchmark | 400 シナリオ・1,200 クエリ Gemini-3.1-pro(評価した中で最良)。文脈は最大 150K トークン | 55.2% | 古い情報と新しい情報が文脈に併存すると、最良のモデルでも全体正答率は 55.2% にとどまる。古い記述を残すと誤って従う機序を支持するが、対象は対話の記憶で ADR ではない。 | 2026-05-07 | verified |  |
| [SRC-0559#c2] | benchmark |   |  | 失敗の中心は、更新された証拠を取り出せても行動に反映できない点にある。 | 2026-05-07 | verified |  |
| [SRC-0559#c3] | benchmark | 400 シナリオ・1,200 クエリ CUPMem 対 Gemini-3.1-pro | 68.0% 対 55.2% | 著者らの試作(CUPMem)は古い状態を削除せず、STALE の状態を付けて保管し、現在の根拠から外す。この方式で全体 68.0%(最良の素のモデル 55.2%)。削除方式との比較条件は無い。 | 2026-05-07 | verified |  |
| [SRC-0559#c4] | benchmark |   |  | 著者は限界として、1回の暗黙の状態遷移に絞った統制された診断設定であると明記している。 | 2026-05-07 | verified |  |
| [SRC-0576#c1] | observational | 15 early-stage startup founders | 15 founders | 創業初期の起業家 15 名への面接と、同一プロトコルを AI 生成の起業家・投資家ペルソナに適用した結果を比較した。 | 2025-08-29 | verified |  |
| [SRC-0576#c2] | observational |   |  | 人の面接だけに現れた主題は、初期顧客との関わりが生む関係・支援者としての価値など、生きた経験と関係の信頼に根ざすものだった。合成ペルソナで顧客検証を代替すると、この部分が欠ける。 | 2025-08-29 | verified |  |
| [SRC-0576#c3] | observational |   |  | 合成ペルソナだけに現れた主題として、AI が過去の否定的な経験を見落とし採用可能性を過大に見積もる偽陽性の増幅が挙げられる。 | 2025-08-29 | verified |  |
| [SRC-0577#c1] | controlled-experiment | 399 A/B tests (reliable subset) Upworthy Research Archive headline tests | Kendall τ 0.361 vs 0.084; top-1 49.2% vs 34.6% | 実測クリック率を正解にした順位付けで、ペルソナなしのベースライン(Kendall τ=0.361、top-1 正答 49.2%)が 10 体のペルソナ群(τ=0.084、top-1 34.6%)を上回 | 2026-07-27 | verified |  |
| [SRC-0577#c2] | controlled-experiment | 399 Upworthy Research Archive | n = 399 | 大半の A/B テストには統計的に区別できる勝者が無く、妥当性を測れるのは信頼できる部分集合(n=399)に限られた。合成ユーザーの妥当性検証そのものが、正解データの信頼性に律速される。 | 2026-07-27 | verified |  |
| [SRC-0577#c3] | controlled-experiment |   |  | 著者は、集計的な反応の予測ではペルソナは『使わないより悪い』と結論する。対象は見出しのクリック順位であり、異質性が効く用途(セグメント分け、定性的な反論探し)は本文の結論で留保されている。 | 2026-07-27 | verified |  |
| [SRC-0585#c1] | observational | 73,504 マージシナリオ(Ruby 100 件 61,759、Python 25 件 11,745) GitHub 上の Rails / Django 系 MVC プロジェクト | オッズ比 1.04〜1.09(Ruby)、1.18〜1.23(Python) | 統合までの期間(共通祖先から最後のコミットまでの日数)が長いほどマージ衝突の発生確率は上がるが、オッズ比は 1.04〜1.09(Python では 1.18〜1.23)で、規模・モジュール性の因子より | 2020 | verified |  |
| [SRC-0585#c2] | observational | 61,759 マージシナリオ(Ruby 標本) Ruby on Rails プロジェクト 100 件 | オッズ比 3.27(+227%) | 変更ファイル数の幾何平均が増えると衝突発生の確率は 227% 増える(オッズ比 3.27)。バッチの大きさは期間より強い予測子である。 | 2020 | verified |  |
| [SRC-0585#c3] | observational |   |  | どの因子も、衝突の件数と衝突ファイル数については予測力を示さなかった。衝突が起きるかどうかは予測できても、被害の大きさは予測できない。 | 2020 | verified |  |
| [SRC-0585#c4] | observational |   |  | 「期間」は、共通祖先から各コントリビューションの最後のコミット(マージ直前)までの日数として定義・収集されている。統合経過日数を指標として定義した学術上の先例である。 | 2020 | verified |  |
| [SRC-0585#c5] | observational |   |  | 期間はコミット数と強く相関しており、経過時間の効果を規模の効果から切り分けにくいことを著者自身が示している。 | 2020 | verified |  |
| [SRC-0586#c1] | observational | 163 OSS プロジェクト、21,488 マージシナリオ(著者版)。開発者調査は 41 名 Java の OSS プロジェクト | 7 指標すべて予測力なし | 開発者が挙げた 7 つの指標(ブランチのコミット数、短期間の集中コミット、両ブランチで変更されたファイル数、変更行数、変更の断片化・散らばり等)は、どれもマージ衝突の頻度を予測しなかった。 | 2017-09-09 | verified |  |
| [SRC-0586#c2] | observational |   |  | 検証した仮説には「変更行数が多い変更ほど衝突しやすい」(H4)が含まれており、バッチサイズが衝突件数の予測子になるという直観はこの標本では支持されなかった。 | 2017-09-09 | verified |  |
| [SRC-0586#c3] | observational |   |  | 著者は、この結果をマージと衝突についての前提を置くときの警告として読むよう、実務家と研究者に求めている。 | 2017-09-09 | verified |  |
| [SRC-0587#c1] | observational | 142,652 PR・59,412 リポジトリ(再現成功 107,026) AIDev データセットのエージェント作成 PR のうち open または未マージで close されたもの(5 エージェント) | 27.67%(29,609 / 107,026) | エージェント作成 PR 107,026 件のマージ再現で、29,609 件(27.67%)にテキスト衝突が起きた。対象はマージされていない(open または未マージで close)PR である点に注意 | 2026-04-04 | verified |  |
| [SRC-0587#c2] | observational | 107,026 PR 同上 | 9.9%(中央値 2 行)対 約 30%(中央値 25 行) | 変更行数の中央値が 2 行の PR 群の衝突率は約 9.9%、25 行の群ではほぼ 30% で、バッチが小さいほど衝突率は低い。 | 2026-04-04 | verified |  |
| [SRC-0587#c3] | observational |   |  | 衝突率は中規模(中央値 46〜185 行)で 32〜33% に達して頭打ちになり、さらに大きい PR ではわずかに下がる。サイズと衝突率の関係は単調ではない。 | 2026-04-04 | verified |  |
| [SRC-0587#c4] | observational |   |  | 検出したのは git のテキスト衝突だけで、意味上の衝突は数えていないと著者が限界として明記している。 | 2026-04-04 | verified |  |
| [SRC-0597#c1] | survey | 職業開発者 15,000 人超 世界の職業開発者、2026-05〜07 | 約 47% / 約 38% / 約 27% | 職業開発者の自己申告では、先月の仕事のコードのうちエージェントが全部書いたものが平均約 47%、AI 支援つきの手書きが約 38%、AI なしの手書きが約 27% だった。 | 2026-08-26 | verified |  |
| [SRC-0597#c2] | survey | 職業開発者 15,000 人超 世界の職業開発者、2026-05〜07 | 約 22% | コードの 80% 超をエージェントで生成する開発者は約 22% にとどまる。「100% エージェントで書いている」という主張は多数派の実態ではない。 | 2026-08-26 | verified |  |
| [SRC-0597#c3] | survey |   |  | JetBrains は、3区分の平均の合計が 100% を超えうること、自己申告が正確とは限らないことを方法上の注意として明記している。AI 生成コード比率を自己申告で測る指標の限界を示す。 | 2026-08-26 | verified |  |
| [SRC-0607#c1] | controlled-experiment | 31 Skills x 50 Web-Bench projects, 1,000 ordered tasks, 4 models Claude Sonnet 4, GPT-5.1, DeepSeek-V4-flash, Qwen3-Coder-30B | Pass@2 -1.3% to -4.2%; token cost +72% to +394%; gains in 17-36% of pairs | 対象スキルの注入は 4 モデルで平均 Pass@2 を 1.3〜4.2% 下げ、トークン費用を 72〜394% 増やし、改善したスキル×プロジェクトの組は 17〜36% にとどまった。 | 2026-08-24 | verified |  |
| [SRC-0607#c2] | controlled-experiment | 4 models; per-model results in Table 1-2 Web-Bench | -1.1% to -1.4% Pass@2 (content-misled models) | 劣化の機序はモデルで分かれる。同じ長さの無関係スキルで損失の大半が再現するモデル(長さに気を取られる)と、長さは中立でも内容が Pass@2 を 1.1〜1.4% 下げるモデルがある。常時注入する文書 | 2026-08-24 | verified |  |
| [SRC-0607#c3] | controlled-experiment |   |  | 測定対象は Claude Sonnet 4 と GPT-5.1 を含む 4 モデルで、GPT-5 世代の値はあるが、Claude は 2025-05 版の Sonnet 4 にとどまる(2026 年世 | 2026-08-24 | verified |  |
| [SRC-0607#c4] | controlled-experiment |   |  | スキルの効用はスキル単体の性質ではなく(スキル、プロジェクト、モデル)の組の性質で、注入は配備ごとのルーティング判断だと結論する。 | 2026-08-24 | verified |  |
| [SRC-0608#c1] | controlled-experiment | 7 rule counts x 3 random seeds (19 conditions); >5,000 agent runs overall Claude Code + Claude Opus 4.6, discriminative subset of SWE-bench Verified | pass rate 59-67% band across 0/1/3/5/10/20/50 rules; 50 rules 66.7% vs 0 rules 60.3% | 規則数を 0 から 50 まで増やしても合格率は安定していた(相転移なし)。「規則を増やすと劣化する」への反証だが、指標は課題合格率で遵守率ではない。 | 2026-04-13 | verified |  |
| [SRC-0608#c2] | controlled-experiment | 3 seeds per rule count Claude Code + Claude Opus 4.6, SWE-bench Verified subset | 66.7% vs 60.3% | 50 規則は 0 規則をわずかに上回った(66.7% 対 60.3%)。分散の主因は規則の本数ではなくどの規則を引いたか。 | 2026-04-13 | verified |  |
| [SRC-0608#c3] | controlled-experiment |   |  | 性能向上は内容にほぼ依存しない。無作為・並べ替え・分野違いの規則ファイルも精選した規則と同等で、著者は文脈のプライミングと解釈する。 | 2026-04-13 | verified |  |
| [SRC-0608#c4] | controlled-experiment |   |  | 個別に有益だった規則はすべて禁止形(〜するな)で、個別に有害だった規則はすべて指示形(〜に従え)だった。 | 2026-04-13 | verified |  |
| [SRC-0608#c5] | controlled-experiment |   |  | 著者は外的妥当性を単一ベンダー・単一モデル・単一ベンチマークに限定している。 | 2026-04-13 | verified |  |
| [SRC-0609#c1] | controlled-experiment | library sizes 5/20/50/100, 3 seeds per task, 3 LLM cores Qwen2.5-7B-Instruct, Qwen3-8B, Qwen3-14B | Qwen3-14B, 50 skills: success 0.13 (eager) vs 0.72 (progressive); prompt tokens 14,875 -> 2,719 (-81.7%) | 段階的開示はスキル選択の質を平均で改善するが、全体の遅延はわずかに悪化する。 | 2026-09-28 | verified |  |
| [SRC-0609#c2] | controlled-experiment |   |  | 全文の常時ロードはライブラリが増えると文脈を占有し、品質・信頼性・費用に響くと述べる(100 本では 3 モデルとも文脈超過で失敗)。 | 2026-09-28 | verified |  |
| [SRC-0609#c3] | controlled-experiment | 3 seeds Qwen3-8B | Qwen3-8B, 20 skills: success 0.68 (eager) vs 0.38 (progressive) | どちらの方式も一貫して優位ではない。Qwen3-8B の 20 本では段階的開示(0.38)が常時ロード(0.68)を下回った。 | 2026-09-28 | verified |  |
| [SRC-0609#c4] | controlled-experiment |   |  | 測定対象は小型のオープンモデル 3 種で、Claude・GPT-5 以降の世代は含まない(相転移の再現測定という不足は埋まらない)。 | 2026-09-28 | verified |  |
| [SRC-0625#c1] | survey | 3社・8チーム・52名が参加(回答者数は不記載) 日立製作所・日立ハイテク・日立産業制御ソリューションズの参加者 | 90% が「70%以上の削減」、72% が「85%以上の削減」を体感 | 工数削減の数値は参加者アンケートの体感で、測定ではない。回答者数は書かれていない。 | 2026-06-18 | verified | yes |
| [SRC-0683#c1] | controlled-experiment |   |  | 2人と4人の検査チームで、期間と有効性に差は見られなかった。 | 1997 | partial |  |
| [SRC-0683#c2] | controlled-experiment |   |  | 1人のレビュアーのチームの有効性は、他の2つより劣った。 | 1997 | partial |  |
| [SRC-0684#c1] | observational |   |  | 2人のレビュアーが、最適な数の欠陥を見つけるとされている。 | 2013 | partial |  |
| [SRC-0684#c2] | observational |   |  | 作成者以外で実際にレビューに参加する人数の中央値は2である。 | 2013 | partial |  |
| [SRC-0685#c1] | observational |   |  | コードレビューの75% 超はレビュアーが1人である(二次の要約による)。 | 2018 | partial |  |
| [SRC-0686#c1] | observational |   |  | レビューは、期待されているほど欠陥に関するものではないとされている。 | 2013 | partial |  |
| [SRC-0687#c1] | observational |   |  | レビューの指標が出荷後の欠陥に直接の効果を持つことは見つからなかった。 | 2020-05 | partial |  |
| [SRC-0697#c1] | observational |   | 8.2% | コミットの約 8.2% がスナップショットを更新し、他の変更と同時に起きることが多い。 | 2023-10-01 | partial |  |
| [SRC-0754#c1] | controlled-experiment |   |  | 説明を足しても過度な依存は減らない。研究によっては増えることもある。 | 2021-02-18 | partial |  |
| [SRC-0754#c2] | controlled-experiment |   |  | cognitive forcing は単純な説明の提示より過度な依存を有意に減らした(199 人)。ただし最も減らした設計は主観の評価が最も低く、効果は認知動機(Need for Cognition) | 2021-02-18 | partial |  |
| [SRC-0769#c1] | controlled-experiment |   |  | ほとんどの設定とモデルで、思考の連鎖は、手掛かりを使った例のうち少なくとも 1% で使用を明かすが、明かす割合は 20% を下回ることが多い。 | 2025-05-08 | verified |  |
| [SRC-0901#c3] | survey |   |  | 第 1 期のアンケートは、品質保証の権限、標準化・品質管理の権限、出荷許可の権限とその方法を別々に調べた。権限が一つの部門に束ねられているとは限らないことを前提にした項目である。結果の数値は本書に無い | 2019-12-01 | verified |  |
| [SRC-0901#c4] | survey |   |  | 品質保証組織の在り方について、機能も位置づけも幅広く、ベストプラクティスは無いと結論した。製品カテゴリーと役割のパターンには関係がありそうだとも書く。自社の品質保証部門の機能を当然と思いがちだとの注意 | 2019-12-01 | verified |  |
| [SRC-0918#c1] | survey |   |  | 変更の承認を、チーム外の承認が必須、高リスクの変更だけ承認、ピアレビューだけ、承認なし、の4つで比べた。高リスクだけの承認と性能に相関は無い。性能が高いのはピアレビューだけと承認なしで、最も低いのは外 | 2018-11 | partial |  |
| [SRC-0939#c1] | survey |   |  | 専任 QA を置かず開発エンジニアが兼務する現場が 18.2%。専任 QA を社内に持つ現場は 24.9%。 | 2026-05-27 | partial | yes |
| [SRC-0960#c2] | survey |   |  | 第1期(2009-11〜2010-11)の実態アンケートは、出荷許可の権限とその方法を調べる項目に入れた。権限の置き方は会社ごとに違うことが前提になっている。 | 2019-12 | verified |  |
| [SRC-0972#c1] | survey |   |  | DORA 2025 は、AI の主な役割を、組織の既存の強みと弱みを拡大する増幅器と述べる。品質保証部長が AI 導入の提案を読むとき、既存の品質プロセスの弱さがそのまま拡大されるという懸念の根拠にな | 2025-09 | partial |  |
| [SRC-0973#c1] | survey |   |  | AI は高業績の組織の強みと、苦しむ組織の機能不全の両方を拡大する。 | 2025-09-29 | partial |  |
| [SRC-0973#c2] | survey |   |  | 生成 AI の採用以降、ソフトウェアの安定性が重大な問題になり、配信の不安定さは上がり続けている。品質保証部長が懸念する安定性の面の根拠になる。 | 2025-09-29 | partial |  |
| [SRC-0973#c3] | survey |  開発者 | 3% | Stack Overflow 2025 の開発者調査を引き、AI の出力に高い信頼を置くのは 3% にとどまる。DORA 自身の数値ではない。 | 2025-09-29 | partial |  |
| [SRC-0982#c1] | observational | 576,000 code samples コード生成 LLM | 5.2%以上(商用) / 21.7%(OSS) / 205,474 固有名 | AI が出す存在しないパッケージ名(幻覚)の平均の割合は、商用モデルで 5.2% 以上、オープンソースモデルで 21.7%。固有の幻覚名は 205,474 件。 | ? | verified |  |
| [SRC-0982#c2] | observational | 576000 16 モデル | 576,000 | 標本の規模と対象。16 の LLM と 2 つのプロンプト集合で、2 言語の 57.6 万のコード標本を生成して分析した。 | ? | verified |  |
| [SRC-0984#c1] | controlled-experiment | 80 SkillsBench, claude-sonnet-5, ponytail v4.8.4 | -15.4% (p=0.088) | 80 組で典型の課題は書くコードが 15.4% 減ったが、p=0.088 で見出しの数値のうち最も弱い。 | 2026-07-28 | verified |  |
| [SRC-0984#c2] | controlled-experiment | 80 SkillsBench | -10.3% (p=0.004) | 費用は 10.3% 減(p=0.004)。 | 2026-07-28 | verified |  |
| [SRC-0984#c3] | controlled-experiment | 10 SKILL.md を置くだけの構成 | 0/10 | SKILL.md を置くだけでは、10 セッションで自分から働いたのは 0 回。 | 2026-07-28 | verified |  |
| [SRC-0984#c4] | controlled-experiment |   |  | 検証・安全の保持は測っていない。検査器は課題の完了だけを測る。 | 2026-07-28 | verified |  |
| [SRC-0984#c5] | controlled-experiment |   |  | 品質の差は検出できなかったが、80 組では大きな差しか除けない。ベンチマークは過剰に作る罠が少なく、宣伝の −54% を否定しない。 | 2026-07-28 | verified |  |
| [SRC-0985#c1] | benchmark |   |  | 別系統のモデル 3 つの組は、統制した保留集合の 17.0% で同時に誤る。 | ? | partial |  |
| [SRC-0985#c2] | benchmark |   |  | 独立の仮定(誤り率の積)は 3.0%。17.0% はその 5.7 倍。 | ? | partial |  |
| [SRC-0985#c3] | benchmark |   |  | 47 の Python リポジトリの 141 件では同時の誤りが 19.2%。 | ? | partial |  |
| [SRC-0986#c1] | controlled-experiment |   |  | 29 名の専門家を使った統制実験。 | 2024-11 | partial |  |
| [SRC-0986#c2] | controlled-experiment |   |  | レビュアは LLM が指した箇所に集中する。 | 2024-11 | partial |  |
| [SRC-0988#c1] | observational |   |  | Google は 2014 年から変異試験を使い、変異体 14,730,562 個を変更 662,584 件に対して作った。 | 2021-03-12 | partial |  |
| [SRC-0988#c2] | observational |   |  | 1,502 件の欠陥のうち 1,043 件(70%)で、変異体が欠陥と連動した。 | 2021-03-12 | partial |  |
| [SRC-0989#c1] | observational |   |  | 重複した不具合報告の約 51% で、人が付けた重大度が食い違う。 | 2016 | partial |  |
| [SRC-0989#c2] | observational |   |  | 食い違いの割合は 3 つの対象で 28.9%・36.6%・50.8%。 | 2016 | partial |  |
| [SRC-0990#c1] | survey |   |  | 追跡の調査で、同じ脆弱性に対して 68% の参加者が違う重大度を付けた。 | 2023-08-29 | partial |  |
| [SRC-0990#c2] | survey |   |  | 9 か月後の追跡では、同じ人の評価が 68% の参加者で変わった。 | 2023-08-29 | partial |  |
| [SRC-0991#c1] | benchmark |   |  | 欠陥を正しいと固定する試験は Copilot で 4.2%、CodiumAI で 59.6%、CoverUp で 68.1%。 | 2024-12-18 | partial |  |
| [SRC-0992#c1] | observational |   |  | 仕様の成果物の有無で、欠陥の導入に差は無い。 | 2026 | partial |  |
| [SRC-0992#c2] | observational |   |  | 仕様と欠陥の正の素の関連は課題の複雑さで説明される(開発者は最も難しい仕事に仕様を書く)。 | 2026 | partial |  |
| [SRC-0994#c1] | observational |   |  | 従来研究が同じデータで互いに矛盾する理由を示し、評価の文脈が決め手だと示す。 | 2022 | partial |  |
| [SRC-0995#c1] | observational |   |  | reviews are less about defects than expected and instead provide additional benefits such as knowled | 2013 | partial |  |
| [SRC-0995#c2] | observational |   |  | while finding defects remains the main motivation for review | 2013 | partial |  |
| [SRC-0995#c3] | observational |   |  | code and change understanding is the key aspect of code reviewing | 2013 | partial |  |
| [SRC-0996#c1] | controlled-experiment |   |  | the AI group averaged 50% on the quiz, compared to 67% in the hand-coding group | 2026-01-29 | verified | yes |
| [SRC-0996#c2] | controlled-experiment |   |  | participants in the AI group finished about two minutes faster, although the difference was not stat | 2026-01-29 | verified | yes |
| [SRC-0996#c3] | controlled-experiment |   |  | The largest gap in scores between the two groups was on debugging questions | 2026-01-29 | verified | yes |
| [SRC-0996#c4] | controlled-experiment |   |  | There is a 4.15 point difference between the means of the treatment and control groups. For a 27-poi | 2026-01-29 | verified | yes |
| [SRC-0997#c1] | observational |   |  | Informal peer reviews              35.00%   50.00%     60.00% | 2011 | verified |  |
| [SRC-0997#c2] | observational |   |  | Formal code inspections            60.00%   85.00%     96.00% | 2011 | verified |  |
| [SRC-0997#c3] | observational |   |  | Desk checking                      25.00%   45.00%     55.00% | 2011 | verified |  |
| [SRC-0998#c1] | benchmark | Java 1,405 個・Python 1,281 個(CoderEval。モデルまたは人が実装) 8 モデル(DeepSeek Coder 1.3B/6.7B/33B、CodeLlama 7B/13B/34B、GPT-3.5-turbo、GPT-4-turbo) | κ 0.21(Java)/ 0.10(Python) | 実行なしで関数の正誤を判定させると、最良の GPT-4(GPT-4-turbo)でもテストの合否との κ は Java 0.21、Python 0.10 である。0.10 未満は一致が無いと著者は読む | 2025-07-22 | verified |  |
| [SRC-0998#c2] | benchmark | 同上 GPT-4-turbo、自動 CoT のプロンプト | 誤った実装を正しいとした割合 50%(Java)/ 35%(Python) | 最良の GPT-4 は、Java で正しい実装の 72% を正しいと判定したが、誤った実装の 50% も正しいと判定した(Python は正しい実装の 46% を正しいと判定し、誤った実装の 35%  | 2025-07-22 | verified |  |
| [SRC-0998#c3] | benchmark |   |  | 著者の結論は「最良でもコードの正しさの判定をしばしば誤る」。コード要約の質の判定は人と中程度に揃い、判定の用途で外れ方が違う。 | 2025-07-22 | verified |  |
| [SRC-0999#c1] | benchmark | 366 件の課題・14 の LLM 検証役・人が注釈した 6 つの生成役 学生の誤りのある Python 課題へのフィードバック(IntroPython) | TPR > 96% / TNR < 25% | LLM の判定役は、有効な出力を有効と判定する率が高い(TPR が 96% 超)一方、無効な出力を無効と見抜く率が低い(TNR が 25% 未満)。誤りを見逃す側に甘い。 | 2025-10 | verified |  |
| [SRC-0999#c2] | benchmark | 同上 同上 | TNR 53.5% / TPR 83.8%(Gemini 2.5-Pro) | 生成が強いモデルが検証にも強いとは限らない。Gemini 2.5-Pro は検証役の中で TNR が最高(53.5%)だが TPR は最低(83.8%)。多数決でも TNR は 19.2% にとどまり | 2025-10 | verified |  |
| [SRC-0999#c3] | benchmark |   |  | 著者は適用範囲を限る。扱ったのは客観的な正解がある程度ある、コードのフィードバックである。主観的な課題への当てはまりは未検討。 | 2025-10 | verified |  |
| [SRC-1000#c1] | benchmark | 1,000 組のレビュー対・人 3 名 判定は Gemini-2.5-Flash、PR のレビュー報告 | κ 52.8〜62.0(人同士 56.3〜62.6) | 構造化した正解(変更点の一覧)に当たったかを数える LLM の判定は、2 つのレビューのどちらが良いかという人の選好と揃う。κ は 52.8〜62.0(百分率)で、人同士の 56.3〜62.6 と同程 | 2025-09-01 | verified |  |
| [SRC-1000#c2] | benchmark | 同上 同上 | κ 31.0〜44.9(LLM-Score-Judge) | 同じ課題で LLM に 1〜10 の総合点を付けさせて比べる判定は、人と揃う度合いが低い。κ は 31.0〜44.9、BLEU は負(−35〜−41)。 | 2025-09-01 | verified |  |

## 注記

<!-- notes:start -->
- 集計は 2026-09-24 時点の表(551行・182出典、検証は全行 verified)による。1出典が複数デザインの行を持つため、デザイン別の出典数の合計は182を超える
- 研究デザインの分布: observational 196行(78出典)、controlled-experiment 149行(49出典)、benchmark 142行(55出典)、survey 52行(21出典)、rct 12行(5出典)
- selfReported: 72行(13.1%)、出典では36件(19.8%)。デザイン別は rct 3/12、survey 10/52、observational 28/196、benchmark 19/142、controlled-experiment 12/149。フラグは出典カード単位(ベンダーが自社製品について述べるもの)
- RCT は人の生産性を測る5出典に限られ、符号が一致しない: 熟練 OSS 開発者16人で完了時間 +19% [SRC-0470#c1]、追試は −18% / −4% で区間が0をまたぎ METR 自身が信頼できない信号と判断 [SRC-0326#c1][SRC-0326#c2]、3実験4,867人で完了タスク +26.08% [SRC-0478#c1]、Google 96人で約21%短縮(selfReported)[SRC-0479#c1]。知見は E2 [FND-0157][FND-0158]
- E3(27件。2026-09-30 の突合で 6 件を E2 へ改め 21 件)の一致①検証の独立性: LLM 間の誤り相関 [FND-0079] [SRC-0387#c1][SRC-0006#c3]、討論が自己整合を一貫しては上回らない [FND-0078] [SRC-0017#c1][SRC-0008#c1]、生成側の文脈を切り離すと検出が上がる [FND-0087] [SRC-0009#c2][SRC-0021#c1][SRC-0394#c3]、外部信号なしの自己修正は精度を上げない [FND-0086] [SRC-0012#c1][SRC-0013#c1]
- E3 の一致②指示量と文脈長: 指示が増えると遵守率が下がる [FND-0034] [SRC-0356#c1][SRC-0358#c1][SRC-0325#c1]、長文脈で性能が落ちる [FND-0053] [SRC-0118#c1][SRC-0117#c1][SRC-0325#c3]([FND-0036] は 2026-09-30 の突合で E2 へ改めた)
- E3 の一致③ゲート: 未実施の作業を完了と報告 [FND-0091] [SRC-0310#c1][SRC-0456#c1]、reward hacking の残存 [FND-0092] [SRC-0311#c1][SRC-0160#c3]、指示による禁止は守られにくい [FND-0094] [SRC-0407#c2][SRC-0313#c1]、カバレッジは欠陥検出の代理として弱い [FND-0099] [SRC-0420#c1][SRC-0022#c2]
- E3 の一致④PR と計測: エージェント PR のレビュー待ち・レビュー時間の増加 [FND-0136] [SRC-0044#c3][SRC-0473#c1]、スループット上昇と安定性・品質の悪化 [FND-0151] [SRC-0218#c1][SRC-0469#c2][SRC-0474#c1]、レビューなしマージの増加 [FND-0156] [SRC-0475#c1][SRC-0455#c1]
- E3 の限定: ④は顧客テレメトリと調査による観察・相関 [FND-0136][FND-0151]。①〜③は LLM を対象とする統制実験・ベンチマークが主で、コードレビューでの誤り相関の測定は束に無い [FND-0079]。[FND-0067][FND-0117] は試行報告に依り、この表に行を持たない(2026-09-30 の突合で E3 から E2 へ改めた)
- E2(90件)のうち独立出典が1件の知見は16件。検証の設計に関わるもの: 異質ピア1体で有害改訂率 89% → 35% [FND-0076] [SRC-0003#c1]、9判定者の実効独立票 約2 [FND-0077] [SRC-0004#c2]、往復型レビュー [FND-0081] [SRC-0007#c1]、PR 説明文による攻撃 33件中32件 [FND-0147] [SRC-0394#c1]、異製品間の AI レビュー 約1.6% [FND-0090] [SRC-0244#c1]
- 同(仕様・文脈・計測): 仕様接地 +18〜+40pp [FND-0109][FND-0110] [SRC-0001#c1]、文脈ファイルで成功率は改善せず費用 +20% 超 [FND-0052] [SRC-0206#c1]、IFScale 追試 [FND-0035] [SRC-0357#c1]、実装開始後の要求 [FND-0133] [SRC-0321#c1]、Phantom Changes [FND-0146] [SRC-0456#c1]、レビュー工程のトークン 59.4% [FND-0164] [SRC-0116#c1]、GPT-4 のアイデア [FND-0127] [SRC-0134#c1]、CAB [FND-0161] [SRC-0348#c1]、IPA 速報 [FND-0135] [SRC-0154#c1]。残る [FND-0130] は実演の記録で、この表に行を持たない
- 注意: [FND-0085] は独立出典2件だが、2件は別の介入(仕様接地 [SRC-0001#c1] と構造化フィードバック [SRC-0002#c1])を測っているため、2026-09-30 の突合で E3 から E2 へ改めた。仕様接地の効果量は [FND-0109] のとおり1実験に依る
<!-- notes:end -->

