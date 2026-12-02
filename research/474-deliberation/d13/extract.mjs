// D13: for each of the 8 places, list size, evidence/impl marks and inbound references (outside the place)
import fs from 'node:fs';import path from 'node:path';
const P='src/content/docs/phase4-process-design/';
const R=[
 ['1',[['roles-responsibilities.md',/^## 3\.10 /,/^## 3\.11 /]],/3\.10(?:\.\d+)?(?!\d)|事前レビュー期間|必須応答ロール|黙読/],
 ['2',[['roles-responsibilities.md',/^### 3\.12\.3 /,/^### 3\.12\.5 /],['roles-responsibilities.md',/^### 3\.12\.12 /,/^## 3\.13 /]],/3\.12\.(?:3|4|12|13)(?!\d)|適合性評価|能力依存の定数|能力依存として登録|採点者の較正|基準集合/],
 ['3',[['gate-criteria.md',/^## タスクの分割基準/,/^## レビュー SLA/]],/タスクの分割基準|レビュー可能性の担保水準|担保水準|規模の基準値|行数上限|分割しすぎない|積み重ねた変更|実効行数/],
 ['4',[['gate-criteria.md',/^### 判定記録を基底ブランチへ入れる操作/,/^### 判定が指す記録の保管/],['gate-criteria.md',/^## 確定した版を変える場合/,/^## 各ゲートの判定チェックリスト/],['gate-criteria.md',/^### G-6 独立レビュー/,/^#### 確認の範囲と深さ/],['gate-criteria.md',/^#### 承認レビューを判定記録とする条件/,/^#### 出荷の前の確認/],['gate-criteria.md',/^### G-7 出荷判定/,/^#### 変更の要求を経ない/]],/基底ブランチへ入れる|確定した版を変える|承認レビューを判定記録とする|出荷の証跡の集約|写しの/],
 ['5',[['lifecycle.md',/^## 2\.9 /,/^## 2\.11 /]],/(?<![\d.])2\.(?:9|10)(?:\.\d+)?(?!\d)|コンテキスト移管|H-[123](?!\d)|スコープの3層|スコープの確約|規模の合意/],
 ['6',[['exception-escalation.md',/^## 7\.7 /,/^## 7\.8 /]],/(?<![\d.])7\.7(?:\.\d+)?(?!\d)|予算統制|中止の判断|総費用|見積りの記録|回数の通算/],
 ['7',[['deliverable-templates.md',/^## テンプレ6/,/^## テンプレ7/],['proposal-template.md',/^## /,null],['tailoring-guide.md',/^### 社会実装の段階の調整/,/^## 試行前/]],/テンプレ6(?!\d)|企画書|intent-brief|附属書D|proposal-template|提案書|社会実装の段階/],
 ['8',[['ears-guide.md',/^## /,null]],/EARS|附属書B|ears-guide/],
];
const files=[];const walk=d=>{for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.posix.join(d,e.name);if(/node_modules|\.git$|\/\.git\/|dist\//.test(p))continue;if(e.isDirectory())walk(p);else if(/\.(md|mdx|mjs|cjs|js|ts|yaml|yml|json|astro)$/.test(e.name)&&fs.statSync(p).size<3e6)files.push(p)}};
['src','scripts','template','.claude'].forEach(d=>fs.existsSync(d)&&walk(d));
const text=new Map(files.map(f=>[f,fs.readFileSync(f,'utf8').split(/\r?\n/)]));
for(const [id,rs,re] of R){
 const out=[`# 場所 ${id} の機械の抽出`,''];const inside=new Set();const marks=[];
 for(const [f,a,b] of rs){const L=text.get(P+f);const s=L.findIndex(l=>a.test(l));let e=b?L.findIndex((l,i)=>i>s&&b.test(l)):L.length;
  if(s<0||e<0)throw Error(id+f+s+e);
  for(let i=s;i<e;i++)inside.add(P+f+':'+i);
  const body=L.slice(s,e);const ch=body.join('').length;
  out.push(`- 範囲 ${P+f}:${s+1}-${e}(${e-s} 行・${ch} 字)`);
  body.forEach((l,i)=>{for(const m of l.matchAll(/EV-\d{4}|IMPL-\d{4}|ADR-\d{4}/g))marks.push([m[0],f+':'+(s+i+1)]);});
 }
 const g={};marks.forEach(([k,v])=>(g[k]??=new Set).add(v));
 for(const t of ['EV','IMPL','ADR'])out.push('',`## ${t}(範囲の中。${Object.keys(g).filter(k=>k.startsWith(t)).length} 種)`,'',Object.keys(g).filter(k=>k.startsWith(t)).sort().map(k=>`${k}[${[...g[k]].map(x=>x.split(':')[1]).join(',')}]`).join(' '));
 const hits={};for(const [f,L] of text)L.forEach((l,i)=>{if(inside.has(f+':'+i))return;const m=l.match(re);if(m)(hits[f]??=[]).push(`${i+1}: …${l.slice(Math.max(0,m.index-70),m.index+90).trim()}…`)});
 out.push('','## 範囲の外からの参照(語の一致。無関係な行を含む)','');
 for(const f of Object.keys(hits)){const h=hits[f];out.push(`### ${f}(${h.length})`,...h.slice(0,/ledger|\/adr\/|tailoring-kb|\.json/.test(f)?4:30).map(x=>'- '+x),'')}
 fs.writeFileSync(process.argv[2]+`/place-${id}.md`,out.join('\n'));console.log(out.slice(2,9).join('\n').slice(0,900),'\nfiles',Object.keys(hits).length);
}
