// statistiques de référence : node ref.js SC NP N NIVEAU X SORTIE
const fs=require('fs'),d=process.env.DIR||__dirname+'/';const[,,sc,np,n,lv,x,out]=process.argv;
const rd=f=>fs.readFileSync(d+f,'utf8');
const src=['text.js','reuse.js','data.js','scen.js','s23.js','s23t.js','s5.js','s6.js','heroes.js','deckval.js','names.js','allies.js','encs.js','engine.js','ai.js','netw.js','refs.js','stats.js'].map(rd).join('\n');
const pre=`const tsz=()=>1,ART={},glo=()=>'',foot=()=>'',fxBox=()=>'';const NET={on:false};const drives=()=>true,mine=()=>false,location={hash:'#fast'},localStorage={getItem:()=>null,setItem(){}};const document={getElementById:()=>({classList:{contains:()=>false}})};let tutoPending=false;const esc=s=>s,emo=s=>s,boot=()=>'';
function briefing(cb=beginTurn){SIMQ.push(cb)}function recStat(){}function render(){}
function modal(t,h,opts){const b=aiPick(opts);SIMQ.push(()=>b.f())}
`.replace("const esc=s=>s,emo=s=>s,boot=()=>'';",'');
const post=`AIL.tiny={n:4,top:1,m:0};const J={c:{sc:+sc,np:+np,n:+n,lv,hs:[],x:+x},n:0,S:{}},t0=Date.now();
const SS=[];const _a=aggAdd;aggAdd=function(S,r){_a(S,r);r.p.forEach(p=>{const v=gv(p.s);SS.push(Object.fromEntries(Object.keys(STY).map(k=>[k,STY[k](v)])))})};
while(J.n<J.c.n)simSlice(J,1e9);J.S.raw=Object.fromEntries(Object.keys(STY).map(k=>{const a=SS.map(s=>s[k]),m=a.reduce((x,y)=>x+y,0)/a.length;return[k,[a.length,m*a.length,a.reduce((x,y)=>x+y*y,0)]]}));
fs.writeFileSync(out,JSON.stringify(J.S));
console.log('S'+sc,np+'j',lv,x,J.S.n,'groupe '+Math.round(100*J.S.ok/J.S.n)+'%','manches '+(J.S.r/J.S.n).toFixed(1),'bloqué',J.bad||0,((Date.now()-t0)/J.S.n/1000).toFixed(2)+'s',Object.entries(J.S.h).sort((a,b)=>b[1].g/b[1].n-a[1].g/a[1].n).map(([h,H])=>h.slice(0,5)+' '+(H.g/H.n).toFixed(1)+'/'+Math.round(100*H.w/H.n)+'%').join(' '));`;
new Function('sc','np','n','lv','x','out','fs','process','console','setTimeout','clearTimeout',pre+src+post)(sc,np,n,lv,x,out,fs,process,console,()=>{},()=>{});
