# 使い方: bash ask.sh <作業場所> <指示> [追加の旗...]。使った道具と結果だけを出す(Linux・Git Bash 共通)
cd "$1"; P="$2"; shift 2
for k in $(env | grep -o '^CLAUDE[A-Z_]*' | grep -v CLAUDE_CONFIG_DIR); do unset "$k"; done
timeout ${T:-280} claude -p --output-format stream-json --verbose "$P" "$@" </dev/null 2>&1 | node -e 'let b="";process.stdin.on("data",d=>b+=d).on("end",()=>{for(const l of b.split("\n")){let j;try{j=JSON.parse(l)}catch{if(/sandbox|error/i.test(l))console.log("ERR",l.slice(0,400));continue}
if(j.type==="system"&&j.subtype==="init")console.log("版",j.claude_code_version,"mode",j.permissionMode,"道具",j.tools.filter(t=>/Bash|Power/.test(t)).join());else if(j.type==="system"&&j.subtype!=="init")console.log("SYS",JSON.stringify(j).slice(0,700));
for(const c of j.message?.content??[]){if(c.type==="text"&&j.type==="assistant")console.log("TXT",c.text.slice(0,6000).replace(/\n/g," "));if(c.type==="tool_use")console.log("USE",c.name,JSON.stringify(c.input).slice(0,260));if(c.type==="tool_result")console.log("RES",JSON.stringify(c.content).slice(0,200))}}})'
