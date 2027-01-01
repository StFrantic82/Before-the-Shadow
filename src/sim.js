// Simulation IA contre IA sans affichage : node src/sim.js 200 (scénario 4) ou S1=1 node src/sim.js 200 (scénario 1)
const fs=require('fs'),d=__dirname+'/';const N=+process.argv[2]||100;
const rd=f=>fs.readFileSync(d+f,'utf8');
let Q=[];const st=(f)=>{Q.push(f);return 1};
const src=['text.js','reuse.js','data.js','scen.js','s23.js','s23t.js','heroes.js','engine.js'].map(rd).join('\n');
const pre=`const ART={},glo=()=>'',foot=()=>'',fxBox=()=>'';const NET={on:false};const drives=()=>true,mine=()=>false,location={hash:'#fast'},localStorage={getItem:()=>null,setItem(){}};const document={getElementById:()=>({classList:{contains:()=>false}})};let tutoPending=false;let clearTimeout=()=>{};
function briefing(){beginTurn()}function recStat(){}
function render(){if(G&&!G.over)scheduleAI()}
function modal(t,h,opts){let b=opts[0];for(const o of opts)if((o.s??-1e9)>(b.s??-1e9))b=o;setTimeout(()=>b.f())}
`;
const post=`
;const patch=(process.argv[3]||'');if(patch)eval(patch);
if(process.env.S1)setScen(1);
for(const np of [2,3,4]){let w=0,r=0,steps=[0,0,0,0],thr=0,rit=0,naz=0,cap=0,gl=[],per={};
 for(let g=0;g<N;g++){const hs=shuffle(['aragorn','gandalf','legolas','eowyn','gimli','bilbo','galadriel','boromir','saruman']).slice(0,np);Q.length=0;newGame(hs.map(h=>({hero:h,name:'',ai:true})));let k=0;while(!G.over&&k++<60000){const f=Q.shift();if(!f)break;f()}
  if(!G.over){console.log('bloqué',np,G.phase);continue}
  r+=G.round;steps[G.step]++;thr+=G.thrRes.length;if(G.chiefDown)cap++;naz+=G.players.reduce((s,p)=>s+p.naz,0);
  hs.forEach(h=>{(per[h]=per[h]||[0,0,0]);per[h][0]++});if(!G.over.lost){w++;const R=ranking();per[R[0].p.hero][1]++;gl.push(R[0].s.total)}}
 console.log(np+' j : '+Math.round(100*w/N)+'% réussies, manches '+(r/N).toFixed(1)+', étapes '+steps.join('/')+', menaces '+(thr/N).toFixed(1)+', capitaine '+cap+', nazgûl '+(naz/N).toFixed(1)+', gloire '+(gl.reduce((a,b)=>a+b,0)/gl.length).toFixed(1)+' | '+Object.entries(per).map(([h,[n,v]])=>h+' '+v+'/'+n).join(', '))}
`;
new Function('Q','setTimeout','process','console','N',pre+src+post)(Q,st,process,console,N);
