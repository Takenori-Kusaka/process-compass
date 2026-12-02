// Candidate extraction for the D12 census: sentences in phase4 naming a means (machine, automation, tool, procedure)
import fs from 'node:fs';
const dir='src/content/docs/phase4-process-design/';
const means=/機械|自動|CI|スクリプト|フック|ツール|ジョブ|ワークフロー|コマンド|照合|突き合わせ|検査が|検査で|検査を|ハッシュ|署名|トークン|サンドボックス|コンテナ|スキル|ダッシュボード|通知|導出|生成する|算出|集計|ラベル|コメント|PR/;
const strong=/機械|自動|スクリプト|フック|ジョブ|ワークフロー|コマンド|ハッシュ|サンドボックス|コンテナ/;
const out=[];const stat={};
for(const f of fs.readdirSync(dir).filter(x=>/\.mdx?$/.test(x))){
 let code=false,frame=false,fm=false,head='';
 fs.readFileSync(dir+f,'utf8').split(/\r?\n/).forEach((l,i)=>{
  if(i===0&&l==='---'){fm=true;return} if(fm){if(l==='---')fm=false;return}
  if(/^\s*```/.test(l)){code=!code;return} if(code)return;
  if(/^\s*:::caution\[暫定/.test(l)){frame=true;return} if(frame){if(/^\s*:::\s*$/.test(l))frame=false;return}
  if(/^#+ /.test(l)){head=l.replace(/^#+ /,'');return}
  const t=l.replace(/<!--.*?-->/g,'').trim(); if(!t||/^\|[\s\-:|]+\|$/.test(t))return;
  const units=t.startsWith('|')?[t]:t.split(/(?<=。)/);
  for(const u of units){ if(!means.test(u))continue;
   const s=strong.test(u)?'S':'W'; stat[f]??={S:0,W:0};stat[f][s]++; out.push([f,i+1,s,head,u].join('\t'));}
 });
}
fs.writeFileSync(process.argv[2],out.join('\n')); console.log(stat,out.length);
