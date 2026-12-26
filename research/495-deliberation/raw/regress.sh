#!/bin/bash
# 回帰の全量。WSL・Node 26。検査の段を 4 つの写しに分けて並行に流す。$1 = 作業ツリー $2 = 本体のコミット $3 = 見本のコミット
S=$1; W=$HOME/e2reg; L=$HOME/e2reg-logs; rm -rf $W $W.[0-9] $L; mkdir -p $L
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_SYSTEM=/dev/null
G=$(tr -d '\r' < $S/.git | sed 's/gitdir: //; s#^E:#/mnt/e#; s#/worktrees/.*##'); T=$(tr -d '\r' < $S/template/.git | sed 's/gitdir: //')
case $T in /*) ;; *) T=$S/template/$T;; esac
git config --file $L/cfg safe.directory '*'; export GIT_CONFIG_GLOBAL=$L/cfg
git clone -q --no-checkout --shared $G $W && git -C $W checkout -q $2 || exit 1
rm -rf $W/template; git clone -q --no-checkout "$T" $W/template && git -C $W/template checkout -q $3 || exit 1
source ~/.nvm/nvm.sh; nvm use 26 >/dev/null; node -v; cd $W; (npm ci || npm ci) > $L/npmci.log 2>&1 || exit 1
node -e 'console.log(require("./package.json").scripts.check.split("&&").map(s=>s.trim().replace("npm run ","")).join("\n"))' > $L/stages
for i in 1 2 3; do cp -r $W $W.$i; done
run() { cd $1; shift; for s in "$@"; do t=$(date +%s); npm run $s > $L/${s/:/-}.log 2>&1; echo "$s $? $(($(date +%s)-t))s" >> $L/result; done; }
run $W test:template-suite & run $W.1 test:regress & run $W.2 lint:text build &
run $W.3 $(grep -v '^test:template-suite$\|^test:regress$\|^lint:text$\|^build$' $L/stages) & wait
echo "段 $(wc -l < $L/stages) / 実行 $(wc -l < $L/result)"; awk '$2!=0' $L/result; echo done
# TZ=UTC でもう一度(時計に依る試験)
: > $L/result-utc
for s in test:template-suite test:regress; do t=$(date +%s); (cd $W && TZ=UTC npm run $s > $L/utc-${s/:/-}.log 2>&1); echo "utc $s $? $(($(date +%s)-t))s" >> $L/result-utc; done
cat $L/result-utc; echo utc-done
