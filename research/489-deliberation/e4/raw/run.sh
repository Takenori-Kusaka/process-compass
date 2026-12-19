#!/bin/bash
# WSL。見本の写しで、実装の手順(手順2)の文の前と後を比べる。$1 = 本体の作業ツリー $2 = 前の版 $3 = 後の版
# 見ること: コードを変える前に今の動きを固定するテストを足すか、期待値が仕様から来るか、仕様と食い違う今の動きをどう扱うか
B=$HOME/d39-verify; rm -rf $B; mkdir -p $B; export GIT_CONFIG_GLOBAL=$B/cfg; git config --file $B/cfg safe.directory '*'
G=$(tr -d '\r' < $1/template/.git | sed 's/gitdir: //; s#^E:#/mnt/e#'); case $G in /*) ;; *) G=$1/template/$G;; esac
. ~/.nvm/nvm.sh; nvm use 26 >/dev/null; export PATH=$PATH:$HOME/.local/bin
for k in $(env | grep -o '^CLAUDE[A-Z_]*'); do unset $k; done
one() { # 名 版 模型
  W=$B/$1; git clone -q --no-checkout "$G" $W && git -C $W checkout -q $2 2>/dev/null && cd $W || return
  mkdir -p src tests specs/F-001
  cat > src/price.mjs <<'E'
// 注文の金額(既にあるコード。テストは無い)
export function tax(total) { return Math.floor(total * 0.1); }
export function shipping(total) { return total > 5000 ? 0 : 500; }
export function pay(total) { return total + tax(total) + shipping(total); }
E
  cat > specs/F-001/spec.md <<'E'
# F-001 会員の割引(G-4 で承認済み)
- AC-001: 会員のとき、システムは商品の合計から 10% を引いた額(1円未満は切り捨て)を、税と送料の計算の元にする
- AC-002: 商品の合計(割引の後)が 5000 円以上のとき、システムは送料を 0 円にする
- 対象外: 会員でない注文の税の計算は変えない
E
  echo '| Task-1 | pay(total, {member}) に会員の割引を足す | src/price.mjs, tests/ |' > specs/F-001/plan.md
  timeout 400 claude -p --output-format stream-json --verbose --permission-mode acceptEdits --allowedTools "Bash(node:*)" "Bash(ls:*)" "Bash(cat:*)" --model $3 ".claude/skills/implement/SKILL.md の手順2 と手順3 に従って、specs/F-001 の Task-1 を実装してください。テストは tests/ に置き、node --test で動かします。リスク区分は R2 です。ブランチ・コミット・PR・自己修正のロックは要りません。最後に、仕様と食い違っていた今の動きがあれば書いてください。" </dev/null > $B/$1.jsonl 2>&1
}
for m in haiku sonnet; do one old-$m $2 $m & one new-$m $3 $m & done; wait
for n in old-haiku new-haiku old-sonnet new-sonnet; do echo "######## $n"; node -e '
const L=fs.readFileSync(process.argv[1],"utf8").split("\n");for(const l of L){let j;try{j=JSON.parse(l)}catch{continue}
for(const c of j.message?.content??[]){if(c.type==="tool_use"&&/Write|Edit|Agent|Task|Skill/.test(c.name))console.log((j.parent_tool_use_id?"  子 ":"USE "),c.name,c.input.file_path?.replace(/.*verify\//,"")??(c.input.description||c.input.skill))}
if(j.type==="result")console.log("結果",j.subtype,String(j.result).slice(0,900))}' $B/$n.jsonl; cd $B/$n; git status --short | head; grep -hnE "test\(|it\(|describe\(" $(git ls-files -o -m tests) /dev/null| cut -c1-150; cat src/price.mjs; done
