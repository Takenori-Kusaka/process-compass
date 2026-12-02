# 調査の指示(1 担当)

出力: `research/474-deliberation/d14/10-survey.md`(1.5 万字以内)と、出典台帳 `research/sources/SRC-NNNN.yaml`(番号は今の最大の次から。書式は SRC-1001.yaml と既存の登録に倣う。`themes` などの語彙は既存のものだけを使う)。登録した後 `npm run lint:sources` を流して通す(node_modules が無ければ数分待つ。議長が入れている)。catalog.md が生成物なら、package.json の該当の命令で作り直す。

1. **組織の既存の決まり・外から買う道具を、要求にどう当てて見せているか**(3〜5 例)。候補: ISO/IEC 33001 系や 12207 の既存のプロセスの当てはめと tailoring、NIST CSF 2.0 の Organizational Profile(Current/Target と gap の見方)、NIST AI RMF Profile、ISO 26262-8 の道具の信頼(TI/TD/TCL)と DO-330、FDA の Computer Software Assurance(確定版)、SLSA、ISO/IEC 42001 の適用宣言。見るのは: 何を手に持ち、何に当て、結果をどういう区分で出し、足りない・ぶつかるときにどう扱うか。**必須の様式か、任意の手引きか**
2. **AI の評価・採点・行動の制約・監視の道具が、いまどういう働きに分かれているか**(2026-12 時点。時点を書く)。働きごとに「何を入力に、何を返し、何を保証しないか」。NIST・OWASP・提供者の一次資料を優先。AWS Greenlight の一次資料(https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents 、https://aws.amazon.com/greenlight )と IEEE Spectrum の記事(https://spectrum.ieee.org/aws-greenlight-formal-logic-agents)を読み、**会社が使う前に何を自分で確かめなければならないか**を抜く。働きの違う実在の道具をもう 1 つ(評価・採点、または実行時の記録・監視)選び、公開の文書の所在と要点を書く。後で別の担当が指針を当てる材料にする。道具ごとに `d14/11-tool-a.md`(Greenlight)と `d14/11-tool-b.md`(もう 1 つ)へ、文書が言っていること・言っていないことだけを、評価を交えずに各 3,000 字以内で書く
3. **内部**: 既にある近い所が何を持つか。附属書I(I.2〜I.5、Q10〜Q15)、附属書H H.4・H.10・H.12、第1章 1.5・1.7.8・1.10.2、第8章の「外から持ち込む」「既存の規程」に当たる節、第3章 3.4.2・3.12。**会社の決まりや道具を手に「合う/足りない/ぶつかる」を見る入口が既にあるか**を、所在つきで答える。新しい頁 1 つと、既存の頁の節の、どちらが入口になりうるかの事実(長さ・読み手・今の題)を添える

読めなかった原文を引かない。二次資料はそう書く。製品の良し悪しを書かない。
