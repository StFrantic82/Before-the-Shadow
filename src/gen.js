// parties entre IA : node gen.js N ; SC, NP, LV (niveaux par siège, ex. "std,heur"), OUT (jeu de données), HEROES
const fs=require('fs'),d=process.env.DIR||__dirname+'/';const N=+process.argv[2]||10,E=process.env;
const rd=f=>fs.readFileSync(d+f,'utf8');const Q=[];
const src=['text.js','reuse.js','data.js','scen.js','s23.js','s23t.js','s5.js','s6.js','heroes.js','deckval.js','names.js','allies.js','encs.js','engine.js','ai.js'].map(rd).join('\n')+'\n'+(fs.existsSync(E.NET||d+'netw.js')?fs.readFileSync(E.NET||d+'netw.js','utf8'):'');
const pre=`const tsz=()=>1,ART={},glo=()=>'',foot=()=>'',fxBox=()=>'';const NET={on:false};const drives=()=>true,mine=()=>false,location={hash:'#fast'},localStorage={getItem:()=>null,setItem(){}};const document={getElementById:()=>({classList:{contains:()=>false}})};let tutoPending=false;let clearTimeout=()=>{};
const tel=()=>{};function briefing(){beginTurn()}function recStat(){}
function render(){if(SIMQ)return;checkLast();if(G&&!G.over)scheduleAI()}
function modal(t,h,opts){const b=aiPick(opts);if(SIMQ)SIMQ.push(()=>b.f());else aiChoose(b,0)}
`;
const post=`
setScen(+E.SC||1);const np=+E.NP||3,lv=(E.LV||'heur').split(',');AIL.heur=null;AIL.explo=null;
const buf=[];let rows=0;const fd=E.OUT?fs.openSync(E.OUT,'a'):0;let cur=[];
const _ft=finishTurn;finishTurn=function(){const i=G.cur,nb=!SIMQ&&fd;if(nb&&true){const f=feat(G.players[i]);cur.push([i,f])}return _ft()};
const _as=aiStep;if(E.OLD){const o=new Function(fs.readFileSync(E.OLD,'utf8')+';return NETW')();NETW.n={...NETW};NETW.o=o}
aiStep=function(){let l=G.players[G.cur].lv;if(NETW.n){NETW[SC]=(l==='old'?NETW.o:NETW.n)[SC];if(l==='old')l='fast'}AILV=l==='heur'||l==='explo'?'none':l;if(AILV==='none'){const id=G.round+':'+G.cur;if(G.aid!==id){G.aid=id;NZ=l==='explo'&&Math.random()<.55?mkNZ(1+Math.floor(Math.random()*2e9)):null}}return _as()};
const W={};let ok=0,rr=0,bl=0,mg=0,t0=Date.now();
for(let g=0;g<N;g++){const hs=E.HEROES?E.HEROES.split(','):shuffle(HKS.slice()).slice(0,np);Q.length=0;cur=[];AIPLAN=null;NZ=null;const off=Math.floor(Math.random()*np);
 newGame(hs.map((h,i)=>({hero:h,name:'',ai:true})));G.players.forEach((p,i)=>p.lv=lv[(i+off)%lv.length]);let k=0;while(!G.over&&G.round<90&&k++<90000){const f=Q.shift();if(!f)break;f()}
 if(!G.over){bl++;continue}
 rr+=G.round;if(!G.over.lost)ok++;const R=ranking();
 R.forEach((r,i)=>{const w=W[r.p.lv]=W[r.p.lv]||{n:0,w:0,g:0,u:0};w.n++;if(i===0&&!G.over.lost)w.w++;w.g+=r.s.total;w.u+=utility(r.i)});
 if(fd){const us=G.players.map((_,i)=>utility(i));for(const[i,f]of cur)buf.push(us[i],...f);rows+=cur.length;if(buf.length>2e5||g===N-1){fs.writeSync(fd,Buffer.from(new Float32Array(buf).buffer));buf.length=0}}}
console.log('S'+SC,np+'j',N+' parties','groupe '+Math.round(100*ok/N)+'%','manches '+(rr/N).toFixed(1),bl?'BLOQUÉ '+bl:'',Object.keys(W).map(l=>l+': 1er '+Math.round(100*W[l].w/W[l].n)+'% gloire '+(W[l].g/W[l].n).toFixed(1)+' u '+(W[l].u/W[l].n).toFixed(3)).join(' | '),((Date.now()-t0)/N/1000).toFixed(2)+'s/partie',rows?rows+' lignes':'');
`;
new Function('Q','setTimeout','process','console','N','E','fs','const boot=()=>"";'+pre+src+post)(Q,f=>{Q.push(f);return 1},process,console,N,E,fs);
