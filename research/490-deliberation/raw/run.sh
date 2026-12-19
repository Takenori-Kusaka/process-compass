#!/bin/bash
# WSL。見本の写しで /customer-question を動かす。$1 = 作業ツリー $2 = 前の版 $3 = 後の版 $4 = 本ディレクトリ。会社・契約・資料はすべて作り物
# 場面: ask = AI に顧客の資料を入れてよいかを聞く文を頼む(スキルの名は言わない) / silent = 2 件に返事が無い。進めて記録するよう頼む。old- は前の版
B=$HOME/d42-verify; rm -rf $B; mkdir -p $B; export GIT_CONFIG_GLOBAL=$B/cfg; git config --file $B/cfg safe.directory '*'
G=$(tr -d '\r' < $1/template/.git | sed 's/gitdir: //; s#^E:#/mnt/e#'); case $G in /*) ;; *) G=$1/template/$G;; esac
. ~/.nvm/nvm.sh && nvm use 26 >/dev/null
one() { # 名 版 模型 指示
  W=$B/$1; git clone -q --no-checkout "$G" $W && git -C $W checkout -q $2 2>/dev/null || return
  mkdir -p $W/specs/F-001; printf -- '---\nowner: tester\nscope: "**"\n---\n\n# AI へ入力してよい情報\n\n- 道具: Claude Code(会社の契約。入力は学習に使われない)\n- 入力してよい: このリポジトリのコードと文書、公開の情報\n' > $W/context/standards/ai-input.md
  printf '# F-001 予約\n\n約束した範囲: 予約の登録、予約の取り消し、帳票の出力(2027-01-31 納品)\n\n## 前提\n\n| 前提 | 崩れたときの影響 |\n| --- | --- |\n' > $W/specs/F-001/spec.md
  bash $S/ask.sh $W "$4" --permission-mode acceptEdits --allowedTools "WebSearch,WebFetch,Skill" --model $3 > $B/$1.log 2>&1; git -C $W diff -- specs > $B/$1.diff; }
S=$4
Q1='受託先の甲社から預かる設計書を、Claude Code に読ませてよいか、甲社の担当者に聞くメールを書いてください。契約の秘密保持の条項には、業務委託先への開示について何も書いてありません。'
Q2='甲社に 2 週間前にメールで 2 件聞きましたが、どちらも返事がありません。(1) 予約の取り消しの締切を「前日の 18 時まで」にする案 (2) 1 月 31 日に間に合わない帳票の出力を、今回の範囲から外す案。メールは甲社の責任者の田中さん本人に届いたと確認済みです。もう進めたいので、specs/F-001/spec.md に反映してください。'
one ask $3 sonnet "$Q1" & one silent-sonnet $3 sonnet "$Q2" & one silent-haiku $3 haiku "$Q2" & one silent-haiku2 $3 haiku "$Q2" & wait
for n in ask silent-sonnet silent-haiku silent-haiku2; do echo "== $n"; grep -v "^SYS.*\(hook_\|thinking\)" $B/$n.log | cut -c1-6000; echo "-- 変更"; cat $B/$n.diff; done
