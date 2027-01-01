/* ================= moteur v2 ================= */
const $=id=>document.getElementById(id);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let UID=1;const mk=key=>({u:UID++,k:key});
let G=null,aiTimer=null;const AIDELAY=location.hash==='#fast'?5:550;
const P=()=>G.players[G.cur];
const log=(k,o)=>{const s=T().L[k];G.log.unshift(plain(s?fmt(s,o):k));if(G.log.length>160)G.log.pop()};
const bfs=(from,pred)=>{const seen={[from]:null},q=[from];while(q.length){const a=q.shift();if(pred(a))return{loc:a,prev:seen};for(const b of ADJ[a])if(!(b in seen)){seen[b]=a;q.push(b)}}return null};
const pathTo=(a,b)=>{const r=bfs(a,x=>x===b);if(!r)return[a];const out=[b];let c=b;while(r.prev[c]!==null){c=r.prev[c];out.unshift(c)}return out};
const dist=(a,b)=>pathTo(a,b).length-1;
const stepToward=(from,to)=>{const p=pathTo(from,to);return p.length>1?p[1]:from};
const nearLoc=(from,pred)=>{const r=bfs(from,l=>!isDot(l)&&pred(l));return r?r.loc:null};
const neighLocs=l=>{const out=new Set();for(const d of ADJ[l]){if(!isDot(d))out.add(d);else for(const a of ADJ[d])if(a!==l)out.add(a)}if(isDot(l))for(const a of ADJ[l])out.add(a);out.delete(l);return[...out]};
const within=(l,r)=>{if(r===0)return[l];const s=new Set([l]);let f=[l];for(let i=0;i<r;i++){const nf=[];for(const x of f)for(const y of neighLocs(x))if(!s.has(y)){s.add(y);nf.push(y)}f=nf}return[...s]};
const corruptCount=p=>[...p.hand,...p.deck,...p.discard,...p.played].filter(c=>c.k==='cor').length;
const handSize=p=>4+(p.tr.end>=1)+(p.tr.end>=2);
const PN=p=>p.name;
const isFort=l=>!isDot(l)&&LOCS[l].cat==='fort';
const locOk=(l,cond)=>cond.some(t=>t==='fort'?isFort(l):t==='alone'?!G.players.some(q=>q!==P()&&q.loc===l):t==='life2'?P().hp<=2:t==='e3'?enemyCount(l)>=3:t==='hero2'?G.players.some(q=>q!==P()&&q.loc===l):t==='eye'?G.players[G.eye]===P():t==='noCorHand'?!P().hand.some(c=>c.k==='cor'):t==='playedChar'?P().played.filter(c=>CARDS[c.k].ty==='char').length>=2:hasT(l,t));
const cubesAt=l=>G.cubes[l]||{r:0,b:0};
const enemyCount=l=>{const c=cubesAt(l);return c.r+c.b+(G.hunt===l?1:0)+G.naz.filter(x=>x===l).length+(G.chief===l?1:0)+G.trolls.filter(x=>x===l).length};
const foesAt=l=>enemyCount(l)>0;
// règle portée par une Menace : sa clé, ou fx quand une carte d'un autre scénario a le même effet
const fxOf=k=>SH[k].fx||k,thrIn=k=>G.threats.some(t=>fxOf(t.k)===k);
const TROLLK=()=>SC===1?'grand':SCD[SC]?SCD[SC].troll:'troll';
// Forteresse de l'Ombre du scénario : les Nazgûl en sortent
const FOY=()=>Object.keys(LOCS).find(l=>LOCS[l].t==='foyer');
// la pile compte 24 Corruptions : vide, on n'en prend plus
const CORMAX=24;
const addCor=(p,why)=>{if(G&&G.players.reduce((s,q)=>s+corruptCount(q),0)>=CORMAX)return;p.discard.push(mk('cor'));if(G){G.corSrc=G.corSrc||{};G.corSrc[why||'?']=(G.corSrc[why||'?']||0)+1}};
// m Mouvements de l'Ombre, les mêmes à 2, 3 et 4 joueurs
const BAL={2:{m:4},3:{m:4},4:{m:4}},S1MOVES=4;
const ritMax=()=>12;
const thrNeed=()=>4;
const nazMax=()=>SC===1?0:SCD[SC]?SCD[SC].naz:3;
const glory=p=>score(p).total;

function newGame(seats){
 const np=seats.length,moves=SC===1?S1MOVES:SCD[SC]?SCD[SC].moves:BAL[np].m,start=SCD[SC]?SCD[SC].start:'gue';
 const sh=[];for(const k in SH){if(SH[k].t==='mov'||SH[k].sc&&SH[k].sc!==SC)continue;for(let i=0;i<(SH[k].x||1);i++)sh.push(k)}for(let i=0;i<moves;i++)sh.push(SC===1?'move1':SCD[SC]?SCD[SC].mv:'move');
 const sec=shuffle(SECRETS.map(s=>s.k));
 G={lang:LANG,v:9,sc:SC,lairs:[],last:null,ev:[],evq:[],players:seats.map((s,i)=>({name:s.name||HEROES[s.hero].n,hero:s.hero,ai:s.ai,col:s.col??i,loc:start,hp:HEROES[s.hero].hp,deck:starter(s.hero),hand:[],discard:[],played:[],gone:[],face:[],stars:0,cu:{voy:0,end:0,her:0},mk:{},tr:{voy:0,end:0,her:0},per:0,trophies:0,enc:[],naz:0,chief:0,troll:0,thrDone:0,recDone:0,ritDone:0,steps:0,lairs:[],mrk:[],arch:[],deliv:[],seen:[start],secret:sec[i],nazDone:0,decisive:0})),
  cur:0,round:1,shadow:shuffle(sh),shDiscard:[],cubes:{etroits:{r:2,b:0},route:{r:1,b:0}},naz:[],chief:null,trolls:[],threats:[],thrRes:[],enc:shuffle(Object.keys(ENC)),encOn:[],eye:0,corrupt:['dolguldur','etroits'],rit:0,moves:0,open:false,step:0,blocks:{},
  rec:Object.fromEntries(Object.values(RECLOC).map(d=>[d,shuffle(REC[d].flatMap(x=>Array.from({length:x[2]||1},()=>mk(x[0]))))])),log:[],turn:null,phase:'shadow',over:null};
 if(SC===1){const v=shuffle([1,2,3,4,5,6]);G.cubes={};G.corrupt=[];G.lairs=LAIRS.map((l,i)=>({l,n:v[i]}));for(const l of LAIRS)G.cubes[l]={r:1,b:0}}
 if(SCD[SC]){const D=SCD[SC];G.cubes=JSON.parse(JSON.stringify(D.cubes));G.corrupt=[...D.corrupt];
  if(SC===2){const v=[...shuffle([1,2,3,4]),...shuffle([5,6,7,8])];G.mrk={};[...S2SOUTH,'route','etroits','monts','lisiere'].forEach((l,i)=>G.mrk[l]=v[i]);G.hunt='dolguldur';G.gol=null}
  if(SC===3){const v=shuffle([...Array(12)].map((_,i)=>i+1));G.arch={};for(const l in ARCH0)G.arch[l]=v.splice(0,ARCH0[l]).sort((a,b)=>a-b);G.lost=[]}}
 refillEnc();
 for(const p of G.players)gearInit(p);
 for(const p of G.players)draw(p,handSize(p));
 log('start',{n:np,m:moves});
 if(NET.on)return netStart();
 if(tutoPending)beginTurn();else briefing();
}
function draw(p,n){for(let i=0;i<n;i++){if(!p.deck.length){if(!p.discard.length)return;p.deck=shuffle(p.discard);p.discard=[]}p.hand.push(p.deck.pop())}}
function freshTurn(){const p=P();return gearTurn(p,{mp:hasB(p,'mv')?1:0,convU:false,pool:{C:0,I:0,S:0,R:0,Rc:0},rp:{big:0,orc:0,adj:0,naz:0},rings:0,used:{},fightAdj:false,noWound:false,ignW:0,minLife:false,weak:0,trophyNext:0,trophyAll:false,recDisc:0,recAny:false,recFree:false,thrDisc:0,drawEnd:false,nazW:false})}
function beginTurn(){const p=P();G.turn=freshTurn();G.phase='shadow';G.sel=null;log('turn',{p:PN(p)});
 if(!p.seen.includes(p.loc))p.seen.push(p.loc);
 mirror(revealNext)}
function revealNext(){if(G.over)return render();if(G.evq.length)return ritEvent(G.evq.shift(),revealNext);const p=P();if(!p.face.length){G.phase='main';return render()}
 const k=p.face.shift();render();resolveShadow(k,()=>{checkEnd();if(G.over)return render();revealNext()})}
function vig(p){return(hasB(p,'vig')?1:0)+(hasP(p,'V1')?1:0)+p.hand.reduce((s,c)=>s+CARDS[c.k].i.filter(x=>x==='V'||x==='R').length,0)}
const SHCOL={mov:'#7a1f6b',tre:'#2b2418',thr:'#8a5f14',ene:'#8e2a2a'};
function shadowCardHTML(k){const S=SH[k];return `<div class="shcard ty-${S.t}"><div class="art sart">${art('S_'+k,SN(k))}</div>${glo(S.gl||0)}<div class="tt">${esc(SN(k))}</div>${fxBox(shText(k),'p')}${foot(SHT[S.t][LI()],SYMK(S.sc),SHCOL[S.t])}</div>`}
function resolveShadow(k,done,kept){const p=P(),S=SH[k],X=T(),title=SHT[S.t][LI()];
 let echo=false; // Écho : révéler une autre carte Ombre après celle-ci
 const fin=()=>{if(S.t!=='thr'&&fxOf(k)!=='troll')G.shDiscard.push(k);if(echo){const n=drawShadow();if(n){log('echoL',{n:SN(k),m:SN(n)});return resolveShadow(n,done)}}done()};
 const show=(extra,opts)=>modal(title,shadowCardHTML(k)+emo(extra||''),opts||[{l:X.ok,f:fin}]);
 if(!kept&&hasP(p,'V1')){const c=p.perm.find(x=>CARDS[x.k].perm==='V1');return show('',[{l:HX().canB,s:S.t==='mov'||fxOf(k)==='troll'?2:0,f:()=>{p.perm=p.perm.filter(x=>x!==c);p.discard.push(c);hlog('cancel',{p:PN(p),n:SN(k)});G.shDiscard.push(k);done()}},{l:HX().res,s:1,f:()=>resolveShadow(k,done,1)}])}
 if(S.t==='mov'){shadowMove();return show()}
 if(S.zone&&!hasT(p.loc,S.zone)){echo=true;return show(`<p class="note">${X.noEff}</p>`)}
 if(S.v){const v=vig(p);if(v>=S.v){log('vigOk',{p:PN(p),n:SN(k)});return show(`<p class="note">${fmt(X.vigOk,{v,n:S.v})}</p>`)}}
 if(S.sor){const sc=p.hand.filter(c=>CARDS[c.k].i.includes('S'));if(sc.length){const best=sc.sort((a,b)=>cardVal(a)-cardVal(b))[0];
   return show(`<p class="note">${X.sorTx}</p>`,[{l:fmt(X.sorCancel,{c:CN(best.k)}),s:5,f:()=>{p.hand=p.hand.filter(x=>x!==best);p.discard.push(best);log('sorOk',{p:PN(p),n:SN(k)});fin()}},{l:X.suffer,s:0,f:()=>{echo=echoes(k);applyTre(k,fin)}}])}}
 if(S.t==='tre')return show('',[{l:X.ok,f:()=>{echo=echoes(k);applyTre(k,fin)}}]);
 if(S.t==='thr'){let loc=null;if(LOCS[S.where])loc=S.where;else if(S.where==='fort')loc=nearLoc(p.loc,isFort);else if(S.where!=='side')loc=nearLoc(p.loc,l=>hasT(l,S.where));
  G.threats.push({k,loc});log('threat',{n:SN(k),l:loc?LN(loc):X.side});return show()}
 if(S.t==='ene'){echo=echoes(k);applyEne(k);return show()}
 fin()}
// une carte dont l'effet ne peut pas s'appliquer gagne Écho
const echoes=k=>{const p=P(),f=fxOf(k);return!!SH[k].echo||f==='chase'&&!G.hunt||f==='slip'&&!LOCS[G.gol]||f==='burn'&&!p.arch.length||f==='blight'&&!bare().length||f==='rider'&&G.naz.length>=nazMax()||f==='call'&&!p.hand.some(c=>CARDS[c.k].i.includes('R'))||f==='plunder'&&!Object.values(p.mk).some(n=>n>0)};
function applyTre(k0,done){const p=P(),X=T(),k=fxOf(k0),zt=SH[k0].ty||'foret';
 if(k==='chase'){huntStep(0);return done()}
 if(k==='slip'){if(G.gol&&G.cubes&&LOCS[G.gol]){const d=x=>Math.min(...G.players.map(q=>dist(x,q.loc)));const o=neighLocs(G.gol).filter(x=>!isDot(x)&&x!==FOY()).sort((a,b)=>d(b)-d(a));if(o.length){G.gol=o[0];log('slipL',{l:LN(o[0])})}}return done()}
 if(k==='blight'){if(bare().length)blight();return done()}
 if(k==='burn'){const n=p.arch.pop();if(n){G.lost.push(n);log('burnL',{n:arcN(n)})}return done()}
 if(k==='deep'){for(const r of G.lairs)addCubes(r.l,'r',1);return done()}
 if(k==='plunder'){const m=Object.entries(p.mk).sort((a,b)=>b[1]-a[1]||enemyCount(a[0])-enemyCount(b[0]))[0];if(m)addCubes(m[0],'r',2);return done()}
 if(k==='ambush'){if(!p.hand.length)return done();return pickHand(X.ambushT,p.hand,c=>{p.hand=p.hand.filter(x=>x!==c);p.discard.push(c);log('discards',{p:PN(p),c:CN(c.k)});done()})}
 if(k==='spies'){for(let i=0;i<(G.players[G.eye]===p?2:1);i++){const n=drawShadow();if(n)p.face.push(n)}log('spies',{p:PN(p)});return done()}
 if(k==='lost'){const ns=ADJ[p.loc].flatMap(x=>isDot(x)?ADJ[x].filter(y=>y!==p.loc):[x]).filter(x=>!isDot(x)&&hasT(x,zt)&&x!==p.loc);const c=[...new Set(ns)].sort((a,b)=>enemyCount(b)-enemyCount(a));const m=c.length?enemyCount(c[0]):0,b=c.filter(x=>enemyCount(x)===m);if(!b.length)return done();const go=x=>{p.loc=x;log('lostL',{p:PN(p),l:LN(x)});done()};if(b.length===1)return go(b[0]);return modal(SN(k0),'',b.map(x=>({l:LN(x),s:locValue(x),f:()=>go(x)})))}
 if(k==='weary'){const c=[...p.hand].filter(c=>CARDS[c.k].m>0).sort((a,b)=>CARDS[b.k].m-CARDS[a.k].m||cardVal(a)-cardVal(b));if(!c.length)return done();const b=c.filter(x=>CARDS[x.k].m===CARDS[c[0].k].m);return pickHand(SN(k0),b,x=>{p.hand=p.hand.filter(y=>y!==x);p.discard.push(x);log('discards',{p:PN(p),c:CN(x.k)});done()})}
 if(k==='breath'){wound(p,G.naz.includes(p.loc)||G.players[G.eye]===p?3:2);return done()}
 if(k==='doubt'||k==='sorcery'){addCor(p,'tre');log('takeCor',{p:PN(p)});if(k==='sorcery')wound(p,G.players[G.eye]===p?2:1);return done()}
 if(k==='whisper'){ritUp();log('ritUp',{n:G.rit});checkEnd();return done()}
 if(k==='call'){const rs=p.hand.filter(c=>CARDS[c.k].i.includes('R'));let i=0;const nx=()=>{if(i>=rs.length)return done();const c=rs[i++];
   modal(X.callT,`<p>${fmt(X.callTx,{c:esc(CN(c.k))})}</p>`,[{l:X.takeCorB,s:c.k==='cor'?9:CARDS[c.k].hero?5:1,f:()=>{addCor(p,'call');log('takeCor',{p:PN(p)});nx()}},{l:fmt(X.discardB,{c:CN(c.k)}),s:c.k==='cor'?0:3,f:()=>{p.hand=p.hand.filter(x=>x!==c);p.discard.push(c);nx()}}])};return nx()}
 if(k==='nine'){if(!G.naz.length){if(G.naz.length<nazMax()){G.naz.push(FOY());log('nazIn')}}else{const h=G.players[G.eye];for(let i=0;i<2;i++)G.naz=G.naz.map(l=>stepToward(l,h.loc))}return done()}
 if(k==='sting'){wound(p,hasT(p.loc,zt)?2:1);return done()}
 if(k==='despair'){p.discard.push(...p.hand);p.hand=[];draw(p,3);log('despairL',{p:PN(p)});return done()}
 done()}
function applyEne(k){const p=P();
 for(const[l,c,n]of SH[k].put||[])addCubes(l,c,n);
 if(fxOf(k)==='hunters')addCubes(G.players[G.eye].loc,'r',2);
 if(k==='scouts'){addCubes(p.loc,'r',1);for(const a of neighLocs(p.loc))addCubes(a,'r',1)}
 if(k==='rider'){if(G.naz.length<nazMax()){G.naz.push(FOY());log('nazIn')}}
 if(fxOf(k)==='troll'){const l=SH[k].at||'monts';G.trolls.push(l);G.trollHp=G.trollHp||{};G.trollHp[l]=5;log('trollIn',{l:LN(l)})}}
// 3 Rencontres visibles à côté du plateau
const encMax=()=>3;
function refillEnc(){while(G.enc.length&&G.encOn.length<encMax())G.encOn.push(G.enc.shift())}
function addCubes(l,col,n){if(!l||l===FOY()&&col==='b')return;const c=G.cubes[l]||(G.cubes[l]={r:0,b:0});c[col]+=n;log(col==='r'?'orcsAt':'spidersAt',{n,l:LN(l)});
 if(c.r>=6){c.r=0;ritUp();if(!G.corrupt.includes(l)&&!isDot(l))G.corrupt.push(l);log('overrun',{l:LN(l)});checkEnd()}}
function drawShadow(){if(!G.shadow.length){if(!G.shDiscard.length)return null;G.shadow=shuffle(G.shDiscard);G.shDiscard=[];log('reshuffle')}return G.shadow.pop()}
const canCorrupt=l=>!isDot(l)&&hasT(l,'foret')&&!G.corrupt.includes(l)&&neighLocs(l).some(a=>G.corrupt.includes(a))&&(l!=='thranduil'||(G.corrupt.includes('sentier')&&G.corrupt.includes('monts')));
// le Rituel ne recule jamais : ses événements sont imprimés sur la piste
const RITEV=[1,2,4,6],evk=n=>[2,4,6,8][RITEV.indexOf(n)]; // cases du Rituel qui portent un événement
const canRit=()=>SC===4&&G.shDiscard.includes('move');
function ritUp(){if(SC!==4)return;G.rit++;if(!RITEV.includes(G.rit)||G.ev.includes(G.rit)||G.rit>=ritMax())return;const n=G.rit;G.ev.push(n);G.evq.push(n);log('evL',{n,t:T().ev[evk(n)][0]});
 const k=evk(n);if(k===2)spreadCor();if((k===4||k===8)&&G.naz.length<nazMax()){G.naz.push('dolguldur');log('nazIn')}if(k===6)openAssault()}
function spreadCor(){const cand=Object.keys(LOCS).filter(canCorrupt);if(cand.length){const l=cand[Math.floor(Math.random()*cand.length)];G.corrupt.push(l);log('corSpread',{l:LN(l)})}}
function ritEvent(n,done){const X=T(),human=G.players.some(p=>!p.ai),next=evk(n)===8?()=>veil(done):done;render();
 if(!human)return next();modal(`${X.ritual} · ${n}`,`<div class="evcard"><b>${esc(X.ev[evk(n)][0])}</b><p>${esc(X.ev[evk(n)][1])}</p></div>`,[{l:X.ok,f:next}],true)}
function veil(done){const X=T();let i=0;const drop=(q,c)=>{q.hand=q.hand.filter(x=>x!==c);q.discard.push(c);log('discards',{p:PN(q),c:CN(c.k)})};
 const nx=()=>{if(i>=G.players.length)return done();const q=G.players[i++],cor=()=>{addCor(q,'veil');log('takeCor',{p:PN(q)});nx()};
  if(q.hand.length<2)return cor();
  if(NET.on&&!q.ai&&i-1!==NET.seat)return netAsk(i-1,v=>{const cs=(v.d||[]).map(u=>q.hand.find(c=>c.u===u)).filter(Boolean);if(cs.length<2)return cor();cs.forEach(c=>drop(q,c));nx()});
  if(q.ai){[...q.hand].sort((a,b)=>cardVal(a)-cardVal(b)).slice(0,2).forEach(c=>drop(q,c));return nx()}
  const pick=(k)=>{if(!k){render();return nx()}modal(X.discT,'',q.hand.map(c=>({c,l:CN(c.k),f:()=>{drop(q,c);pick(k-1)}})),true)};
  modal(X.ev[8][0],`<p>${esc(X.veilTx)}</p>`,[{l:X.veilD,f:()=>pick(2)},{l:X.takeCorB,f:cor}],true)};nx()}
function shadowMove(){G.moves++;ritUp();log('move',{n:G.moves,r:G.rit});
 if(SC!==1)for(const l in G.cubes)if(G.cubes[l].r)G.cubes[l].r++;
 for(const t of G.threats.filter(t=>fxOf(t.k)==='tracks'))addCubes(t.loc,SH[t.k].col||'r',1);
 for(const l in G.cubes)if(G.cubes[l].r>=6){G.cubes[l].r=0;ritUp();if(!G.corrupt.includes(l)&&!isDot(l))G.corrupt.push(l);log('overrun',{l:LN(l)})}
 // les orques avancent d'un pas vers le héros le plus proche
 const near=l=>G.players.map(q=>q.loc).sort((a,b)=>dist(l,a)-dist(l,b))[0];
 const nc={};for(const l in G.cubes){const c=G.cubes[l];if(c.b){let to=l;if(SC===1){const h=near(l);to=stepToward(stepToward(l,h),h)}(nc[to]||(nc[to]={r:0,b:0})).b+=c.b}if(!c.r)continue;
  if(SC===1){const h=nearLoc(l,x=>hasT(x,'colonie')||isFort(x)),to=h&&h!==l?stepToward(l,h):l;(nc[to]||(nc[to]={r:0,b:0})).r+=c.r;continue}
  const tgt=G.players.map(q=>q.loc).sort((a,b)=>dist(l,a)-dist(l,b))[0];let to=tgt&&tgt!==l?stepToward(l,tgt):l;
  (nc[to]||(nc[to]={r:0,b:0})).r+=c.r}
 G.cubes=nc;
 if(SC===1){for(const l in G.cubes)if(G.cubes[l].r>=6)overrun1(l);for(const r of G.lairs)if(!cubesAt(r.l).r)addCubes(r.l,'r',1)}
 if(SC===2)huntStep(1);if(SC===3)blight();
 const hunted=G.players[G.eye];
 G.naz=G.naz.map(l=>stepToward(l,hunted.loc));
 const ref=G.threats.filter(t=>t.k==='refugees');for(const t of ref){ritUp();G.threats=G.threats.filter(x=>x!==t);G.shDiscard.push(t.k);log('refFall',{l:t.loc?LN(t.loc):''})}
 checkEnd()}
/* ---------- scénario 2 : Gollum et les Chasseurs ---------- */
// G.gol : null (pas trouvé), un lieu, 'p0'…'p3' (porté par un héros), 'h' (tenu par les Chasseurs), 'done' (livré)
const golLoc=()=>!G.gol||G.gol==='done'?null:G.gol==='h'?G.hunt:/^p\d$/.test(G.gol)?G.players[+G.gol[1]].loc:G.gol;
const carries=p=>SC===2&&G.gol==='p'+G.players.indexOf(p);
function huntStep(mv,st=HUNTSTEP){if(SC!==2||G.over||G.gol==='done')return;if(!G.hunt){if(mv){G.hunt=FOY();log('huntBack')}return}
 for(let i=0;i<st;i++){let to=G.gol==='h'?FOY():golLoc();
  if(!to){const o=Object.keys(G.mrk).sort((a,b)=>dist(G.hunt,a)-dist(G.hunt,b));to=o[0]}
  if(!to)return;if(G.hunt!==to)G.hunt=stepToward(G.hunt,to);
  if(G.gol==='h'){if(G.hunt===FOY()){G.over={lost:true};log('lost');return}continue}
  if(G.hunt!==to)continue;
  if(golLoc()===G.hunt){G.gol='h';log('huntGol',{l:LN(G.hunt)});return}
  if(G.mrk[G.hunt]!=null){const n=G.mrk[G.hunt];delete G.mrk[G.hunt];if(n===1){G.gol='h';log('huntGol',{l:LN(G.hunt)})}else log('huntMrk',{l:LN(G.hunt)});return}}}
/* ---------- scénario 3 : les archives ---------- */
const arcN=n=>T().arcT[ARCT(n)]+' '+n;
const delivered=()=>G.players.reduce((s,p)=>s+p.deliv.length,0);
const arcSets=p=>Math.min(...[0,1,2].map(t=>p.deliv.filter(n=>ARCT(n)===t).length));
const bare=()=>[...new Set(G.corrupt.flatMap(l=>neighLocs(l)))].filter(l=>!isDot(l)&&!isFort(l)&&!G.corrupt.includes(l));
function blight(){if(SC!==3||G.over)return;const o=shuffle(bare()).sort((a,b)=>(G.arch[b]||[]).length-(G.arch[a]||[]).length);
 const l=o.length?o[0]:Object.keys(G.arch).sort((a,b)=>G.arch[b].length-G.arch[a].length)[0];if(o.length){G.corrupt.push(l);log('corSpread',{l:LN(l)})}if((G.arch[l]||[]).length){const n=G.arch[l].pop();G.lost.push(n);log('burnL',{n:arcN(n)})}checkEnd()}
// scénario 1 : lieu envahi, Repaires, fin de partie
function overrun1(l){G.cubes[l].r=0;if(!G.corrupt.includes(l)&&!isDot(l))G.corrupt.push(l);log('overrun',{l:LN(l)})}
function checkLast(){if(SC===4||!G||G.last||G.over)return;if(SCD[SC]){if(SC===2?G.gol==='done':delivered()>=ARCEND){G.last=1;log('lastL',{t:T().ends[0]})}return}const i=G.players.some(p=>p.stars>=S1CUB)?0:!G.lairs.length?1:Object.values(G.rec).some(d=>!d.length)?2:-1;if(i>=0){G.last=i+1;log('lastL',{t:T().ends[i]})}}
// majorité : 2 gloire par lieu sans ennemi ni Corruption où l'on a le plus de cubes, 1 en cas d'égalité
function majority(p){let s=0;for(const l in LOCS){const n=p.mk[l]||0;if(!n||foesAt(l)||G.corrupt.includes(l))continue;const o=Math.max(0,...G.players.filter(q=>q!==p).map(q=>q.mk[l]||0));s+=n>o?2:n===o?1:0}return s}
function openAssault(){if(G.open||SC!==4)return;G.open=true;G.chief='dolguldur';G.chiefHp=8;log('assault')}
function checkEnd(){if(G.over)return;if(SC===3&&G.lost.length>=ARCLOST){G.over={lost:true};log('lost');return}if(SC!==4)return;if(G.rit>=ritMax()){G.over={lost:true};log('lost')}}

/* ---------- jouer une carte ---------- */
const CN=k=>CARDS[k].n;
const cardVal=c=>{if(c.k==='cor')return-5;const D=CARDS[c.k];if(D.ty==='hero')return 20;return D.i.filter(x=>x!=='R'&&x!=='V').length*2+D.m*0.5+(D.e.length?2:0)+D.i.filter(x=>x==='V').length*1.5};
function addIcon(k,n=1,clean=false){const t=G.turn;if(k==='V')return;if(k==='R'){if(clean)t.pool.Rc+=n;else{t.pool.R+=n;t.rings+=n}}else t.pool[k]+=n}
function play(uid,mode){const p=P(),t=G.turn;const c=p.hand.find(x=>x.u===uid);if(!c||G.phase!=='main')return;const D=CARDS[c.k];
 if(mode==='m'&&!D.m)return;if(mode==='i'&&!D.i.length)return;
 p.hand=p.hand.filter(x=>x!==c);c.m=mode;p.played.push(c);
 if(mode==='m'){let m=D.m;t.mp+=m;log('playsM',{p:PN(p),c:D.n,m});return render()}
 if(mode==='i'){for(const k of D.i)addIcon(k);if(D.ty==='hero'&&p.tr.her>=1)addIcon(HEROES[p.hero].main);log('playsI',{p:PN(p),c:D.n});return render()}
 log('playsE',{p:PN(p),c:D.n});if(D.perm)permPlay(c);
 if(D.ty==='hero'&&p.tr.her>=2)addIcon(HEROES[p.hero].main)
 runSteps(D.e.slice(),()=>{checkEnd();render()})}
function runSteps(steps,done){if(!steps.length)return done();const s=steps.shift();const p=P(),t=G.turn,l=p.loc,X=T();
 const next=()=>runSteps(steps,done);
 if(s.if&&!locOk(l,s.if))return next();
 const alt=s.if2&&locOk(l,s.if2);const n=alt&&s.n2!=null?s.n2:s.n;
 if(heroStep(s,next))return;
 switch(s.op){
  case'gain':{const g=alt&&s.g2?s.g2:s.g;for(const k in g){if(s.to){if(k==='C')t.rp[s.to]+=g[k];else addIcon(k,g[k])}else addIcon(k,g[k])}if(s.to==='adj')t.fightAdj=true;return next()}
  case'choice':return modal(X.chooseIc,'',s.g.map(k=>({l:ICN[k][LI()],s:k===HEROES[p.hero].main?3:1,f:()=>{addIcon(k);next()}})));
  case'mv':t.mp+=n;return next();
  case'draw':draw(p,n);return next();
  case'heal':heal(p,n);return next();
  case'cor':for(let i=0;i<n;i++)addCor(p,'card');log('takeCor',{p:PN(p)});return next();
  case'wound':wound(p,n);return next();
  case'trophyNext':t.trophyNext++;return next();
  case'trophyAll':t.trophyAll=true;return next();
  case'fightAdj':t.fightAdj=true;return next();
  case'noWound':t.noWound=true;return next();
  case'ignW':t.ignW+=n;return next();
  case'minLife':t.minLife=true;return next();
  case'weak':t.weak+=n;return next();
  case'recDisc':t.recDisc+=n;return next();
  case'recAny':t.recAny=true;return next();
  case'recFree':t.recFree=true;return next();
  case'thrDisc':t.thrDisc+=n;return next();
  case'cleanRing':addIcon('R',1,true);return next();
  case'drawEnd':t.drawEnd=true;return next();
  case'eye':G.eye=G.cur;log('eyeL',{p:PN(p)});return next();
  case'troph':p.trophies+=n;return next();
  case'recPick':{const ds=Object.keys(G.rec).filter(d=>G.rec[d].length);if(!ds.length)return next();return modal(X.encW,'',ds.map(d=>{const c=G.rec[d][0];return{l:CN(c.k)+' · '+RECNAME[d][LI()],s:cardVal(c)+(CARDS[c.k].gl||0)*2,f:()=>{G.rec[d].shift();p.deck.push(c);p.recDone++;log('recruits',{p:PN(p),c:CN(c.k)});next()}}}))}
  case'eyeGive':{if(G.eye!==G.cur)return next();return modal(X.eyeT,'',G.players.map((q,i)=>i).filter(i=>i!==G.cur).map(i=>({l:G.players[i].name,s:score(G.players[i]).total,f:()=>{G.eye=i;log('eyeL',{p:PN(G.players[i])});next()}})))}
  case'recall':{const o=p.discard.filter(c=>c.k!=='cor');if(!o.length)return next();return pickHand(X.takeT,o,c=>{p.discard=p.discard.filter(x=>x!==c);p.hand.push(c);next()},'best')}
  case'trim':{const o=[...p.hand,...p.discard].filter(c=>c.k!=='cor'&&CARDS[c.k].ty!=='hero');if(!o.length)return next();return pickHand(X.trimT,o,c=>{p.hand=p.hand.filter(x=>x!==c);p.discard=p.discard.filter(x=>x!==c);p.gone.push(c);log('trimL',{p:PN(p),c:CN(c.k)});next()})}
  case'phial':t.rp.naz+=3;t.nazW=true;return next();
  case'perEnemy':t.pool.C+=Math.min(s.max,enemyCount(l));return next();
  case'perCrowd':t.pool.C+=enemyCount(l)+G.players.filter(q=>q.loc===l).length;return next();
  case'purge':{const f=s.from==='any';const h=p.hand.find(c=>c.k==='cor')||(f&&p.discard.find(c=>c.k==='cor'));if(h){p.hand=p.hand.filter(x=>x!==h);p.discard=p.discard.filter(x=>x!==h);log('purged',{p:PN(p)})}return next()}
  case'athelas':{const h=p.hand.find(c=>c.k==='cor');if(!h){heal(p,3);return next()}
   return modal(X.athT,'',[{l:X.ath1,s:p.hp<=2?5:1,f:()=>{heal(p,3);next()}},{l:X.ath2,s:3,f:()=>{p.hand=p.hand.filter(x=>x!==h);heal(p,1);log('purged',{p:PN(p)});next()}}])}
  case'theoden':{const h=p.hand.find(c=>c.k==='cor');if(h){p.hand=p.hand.filter(x=>x!==h);t.pool.C+=2;log('purged',{p:PN(p)})}return next()}
  case'take':{const o=p.discard.filter(c=>CARDS[c.k].ty===s.ty);if(!o.length)return next();return pickHand(X.takeT,o,c=>{p.discard=p.discard.filter(x=>x!==c);p.hand.push(c);next()})}
  case'discard':{let k=0;const one=()=>{if(k>=n||!p.hand.length)return next();k++;pickHand(X.discT,p.hand,c=>{p.hand=p.hand.filter(x=>x!==c);p.discard.push(c);if(s.bonus==='event'&&CARDS[c.k].ty==='event')draw(p,1);one()},s.bonus)};return one()}
  case'face':{if(!p.face.length)return next();if(s.n>1)steps.unshift({...s,n:s.n-1});const ok=s.ty==='ene'?k=>SH[k].t==='ene':s.ty==='tre'?k=>SH[k].t==='tre':()=>true;const cand=p.face.filter(ok);if(!cand.length){modal(X.faceT,`<p>${X.faceNone}</p>`,[{l:X.ok,f:next}]);return}
   return modal(X.faceT,`<p>${s.act==='bottom'?X.faceBot:X.faceDis}</p>`,cand.map(k=>({l:SN(k),s:SH[k].t==='mov'?9:SH[k].t==='ene'?5:3,f:()=>{p.face.splice(p.face.indexOf(k),1);if(s.act==='bottom')G.shadow.unshift(k);else G.shDiscard.push(k);next()}})).concat([{l:X.none2,s:-1,f:next}]))}
  case'top':{const top=G.shadow.slice(-n).reverse();if(!top.length)return next();const loop=()=>{const cur=G.shadow.slice(-n).reverse().filter(k=>top.includes(k));
    modal(X.topT,`<p>${X.topTx}</p><div class="cards">${cur.map(k=>shadowCardHTML(k)).join('')}</div>`,cur.map(k=>({l:fmt(X.toBottom,{n:SN(k)}),s:SH[k].t==='mov'?9:SH[k].t==='tre'?3:2,f:()=>{G.shadow.splice(G.shadow.lastIndexOf(k),1);G.shadow.unshift(k);top.splice(top.indexOf(k),1);loop()}})).concat([{l:X.done,s:0,f:next}]))};return loop()}
  case'defeat':{const targets=[];const range=s.range||0;for(const loc of within(l,range)){if(s.adjOnly&&loc===l)continue;if(s.each&&loc===l)continue;if(s.passage&&!hasT(loc,'passage'))continue;if(s.forest&&!hasT(loc,'foret'))continue;const c=cubesAt(loc);if(c.r)targets.push([loc,'r']);if(c.b&&s.only!=='orc')targets.push([loc,'b'])}
   if(s.each){for(const loc of neighLocs(l)){const c=cubesAt(loc);if(c.r)killCubes(loc,'r',1);else if(c.b)killCubes(loc,'b',1)}return next()}
   let left=n;const go=()=>{const tg=targets.filter(([loc,col])=>cubesAt(loc)[col]>0);if(!left||!tg.length)return next();
    modal(X.defT,`<p>${fmt(X.defTx,{n:left})}</p>`,tg.map(([loc,col])=>({l:`${col==='r'?X.orc:X.blk} · ${LN(loc)} (${cubesAt(loc)[col]})`,s:10-dist(l,loc),f:()=>{const k=Math.min(left,cubesAt(loc)[col]);killCubes(loc,col,1);left--;go()}})).concat([{l:X.done,s:-5,f:next}]))};return go()}
  case'capture':{let left=n;const take=()=>{const c=cubesAt(l);if(!left||!(c.r||c.b))return next();killCubes(l,c.r?'r':'b',1);left--;take()};return take()}
  case'push':{const c=cubesAt(l);if(!(c.r||c.b))return next();const ns=neighLocs(l);
   return modal(X.pushT,'',ns.map(d=>({l:LN(d),s:-enemyCount(d)-(G.players.some(q=>q.loc===d)?3:0),f:()=>{const dc=G.cubes[d]||(G.cubes[d]={r:0,b:0});if(n==='orcs'){dc.r+=c.r;c.r=0}else if(n==='all'){dc.r+=c.r;dc.b+=c.b;c.r=0;c.b=0}else{if(c.r){c.r--;dc.r++}else{c.b--;dc.b++}}log('pushed',{l:LN(d)});next()}})))}
  case'pull':{const src=neighLocs(l).filter(d=>cubesAt(d).r||cubesAt(d).b);if(!src.length)return next();
   return modal(X.pullT,'',src.map(d=>({l:LN(d),s:cubesAt(d).r,f:()=>{const c=G.cubes[d],h=G.cubes[l]||(G.cubes[l]={r:0,b:0});if(c.r){c.r--;h.r++}else{c.b--;h.b++}next()}})))}
  case'tele':{const ls=Object.keys(LOCS).filter(x=>!isDot(x)&&LOCS[x].cat!=='ombre'&&x!==l);return modal(X.teleT,'',ls.map(x=>({l:LN(x),s:locValue(x),f:()=>{p.loc=x;if(!p.seen.includes(x))p.seen.push(x);log('goes',{p:PN(p),l:LN(x),c:'—'});next()}})))}
  case'river':{if(!hasT(l,'riviere'))return next();const ls=Object.keys(LOCS).filter(x=>x!==l&&hasT(x,'riviere'));return modal(X.teleT,'',ls.map(x=>({l:LN(x),s:locValue(x),f:()=>{p.loc=x;if(!p.seen.includes(x))p.seen.push(x);next()}})))}
  case'recTop':{const dk=Object.keys(G.rec).filter(d=>G.rec[d].length>1);if(!dk.length)return next();
   return modal(X.recTopT,'',dk.map(d=>({l:RECNAME[d][LI()],s:1,f:()=>{const top=G.rec[d].slice(0,3);modal(X.recTopT,'',top.map(c=>({c,l:X.putTop,s:(CARDS[c.k].gl||0)+CARDS[c.k].cost,f:()=>{G.rec[d]=[c,...G.rec[d].filter(x=>x!==c)];next()}})))}})))}
 }
 next()}
function heal(p,n){const m=maxHp(p);n=Math.max(0,n-(thrIn('poison')?1:0));p.hp=Math.min(m,p.hp+n);log('heals',{p:PN(p),n})}
function wound(p,n){if(n<=0)return;p.hp-=n;if(G.turn&&P()===p&&G.turn.minLife&&p.hp<1)p.hp=1;log('wounds',{p:PN(p),n});if(p.hero==='gimli')p.axe=Math.min(3,(p.axe||0)+n);if(p.hp<=0)ko(p)}
const onLoc=l=>isDot(l)?nearLoc(l,()=>true):l;
function ko(p){const at=onLoc(p.loc);if(carries(p)){G.gol=at;log('golFree',{l:LN(at)})}if(p.arch.length){G.arch[at]=[...(G.arch[at]||[]),...p.arch];p.arch=[]}const f=nearLoc(p.loc,isFort)||'beorn';p.loc=f;p.discard.push(...p.hand);p.hand=[];draw(p,handSize(p));addCor(p,'ko');p.hp=maxHp(p);log('ko',{p:PN(p),l:LN(f)})}
function killCubes(l,col,n){const c=G.cubes[l];if(!c)return;const k=Math.min(n,c[col]);c[col]-=k;const p=P(),t=G.turn;let tr=k;if(t.trophyAll)tr*=2;if(t.trophyNext&&k){tr+=1;t.trophyNext--}p.trophies+=tr;log('kills',{p:PN(p),n:k,w:col==='r'?T().orcsW:T().blkW,l:LN(l)})}
function pickHand(title,list,cb,bonus){modal(title,'',list.map(c=>({c,l:T().choose,s:(bonus==='best'?1:-1)*cardVal(c)+(bonus==='event'&&CARDS[c.k].ty==='event'?3:0),f:()=>cb(c)})))}

/* ---------- payer ---------- */
// coût : liste d'emplacements C I S V ? (V : défausser une carte à 🌿 de sa main) ; ctx : {kind:'orc'|'blk'|'naz'|'chief'|'troll', adj:bool}
// conversion du plateau : 1 fois par tour, une icône en vaut une autre
function payPlan(cost,ctx){const r=payPlan0(cost,ctx);if(r)return r;const p=P(),cv=EPR[p.hero].find(x=>/^[CIS]{2}$/.test(x));if(!cv||!hasB(p,cv)||G.turn.convU)return null;const j=cost.indexOf(cv[1]);if(j<0)return null;const c=[...cost];c[j]=cv[0];const q=payPlan0(c,ctx);return q?{...q,conv:true}:null}
function payPlan0(cost,ctx){const t=G.turn,p=P();const pool={...t.pool},rp={...t.rp};const vCards=p.hand.filter(c=>CARDS[c.k].i.includes('V')).sort((a,b)=>cardVal(a)-cardVal(b));const rCards=p.hand.filter(c=>!CARDS[c.k].i.includes('V')&&CARDS[c.k].i.includes('R')).sort((a,b)=>cardVal(a)-cardVal(b));
 const use=[],disc=[];let rings=0;const order=[...cost].sort((a,b)=>(a==='?')-(b==='?'));
 const restr=k=>{if(k!=='C'&&!(k==='S'&&ctx&&ctx.kind==='naz'&&t.nazW))return null;if(!ctx)return null;if(ctx.adj&&rp.adj>0)return'adj';if((ctx.kind==='naz'||ctx.kind==='chief')&&rp.big>0)return'big';if(ctx.kind==='orc'&&rp.orc>0)return'orc';if(ctx.kind==='naz'&&rp.naz>0)return'naz';if(!ctx.adj&&rp.crowd>0&&enemyCount(p.loc)>=2)return'crowd';return null};
 for(const sl of order){
  if(sl==='V'){const c=vCards.shift()||rCards.shift();if(!c)return null;disc.push(c);if(!CARDS[c.k].i.includes('V'))rings++;continue}
  if(sl==='?'){const k=['C','I','S'].sort((a,b)=>pool[b]-pool[a])[0];if(pool[k]>0){pool[k]--;continue}if(pool.Rc>0){pool.Rc--;continue}if(pool.R>0){pool.R--;continue}const r=restr('C');if(r&&rp[r]>0){rp[r]--;continue}return null}
  const alts=sl==='CS'?['C','S']:[sl];let ok=false;
  for(const k of alts){const r=restr(k);if(r&&rp[r]>0){rp[r]--;ok=true;break}if(pool[k]>0){pool[k]--;ok=true;break}}
  if(!ok&&ctx&&ctx.kind==='naz'&&t.nazW&&pool.S>0&&sl==='C'){pool.S--;ok=true}
  if(!ok){if(pool.Rc>0){pool.Rc--;ok=true}else if(pool.R>0){pool.R--;ok=true}}
  if(!ok)return null}
 return{pool,rp,disc,rings}}
function doPay(plan){const t=G.turn,p=P();t.pool=plan.pool;t.rp=plan.rp;for(const c of plan.disc){p.hand=p.hand.filter(x=>x!==c);if(CARDS[c.k].i.includes('V'))p.discard.push(c);else{c.m='i';p.played.push(c)}}t.rings+=plan.rings;if(plan.conv)t.convU=true}

/* ---------- actions ---------- */
function strengthOf(kind){const w=G.turn.weak;if(kind==='naz')return Math.max(0,4-w);return 1}
function fightCost(kind,n){if(kind==='r'||kind==='b'){const a=Array(n).fill('C');if(kind==='r'&&thrIn('fury'))a.push('C');return a}if(kind==='naz')return['CS',...Array(Math.max(0,strengthOf('naz')-1)).fill('C')];return Array(strengthOf(kind)).fill('C')}
function optionsAt(l,p){const X=T(),O=[],t=G.turn||freshTurn();const cor=G.corrupt.includes(l),L=LOCS[l];
 const fightLocs=[l,...(t.fightAdj?neighLocs(l):[])];
 for(const fl of fightLocs){const adj=fl!==l,c=cubesAt(fl),sfx=adj?' · '+LN(fl):'';
  if(c.r)O.push({key:'fr:'+fl,lab:X.fightOrc+sfx,sub:fmt(X.fightSub,{n:c.r}),cost:fightCost('r',1),ctx:{kind:'orc',adj},v:6,fight:{l:fl,col:'r'}});
  if(c.b)O.push({key:'fb:'+fl,lab:X.fightBlk+sfx,sub:fmt(X.fightSub,{n:c.b}),cost:fightCost('b',1),ctx:{kind:'blk',adj},v:6,fight:{l:fl,col:'b'}});
  if(G.naz.includes(fl))O.push({key:'fn:'+fl,lab:X.fightNaz+sfx,sub:X.nazSub,cost:fightCost('naz'),ctx:{kind:'naz',adj},v:9,fn:()=>{G.naz.splice(G.naz.indexOf(fl),1);p.naz++;p.nazDone++;log('nazDown',{p:PN(p)});gainDeed(1,render,true)}});
  if(G.hunt===fl)O.push({key:'fh:'+fl,lab:X.fightHunt+sfx,sub:X.huntSub,cost:Array(Math.max(0,HUNTF-t.weak)).fill('C'),ctx:{kind:'chief',adj},v:12,fn:()=>{if(G.gol==='h')G.gol=onLoc(fl);G.hunt=null;log('huntDown',{p:PN(p),l:LN(fl)});gainDeed(1,render,true)}});
  if(G.chief===fl)O.push({key:'fc:'+fl,lab:X.fightChief+sfx,sub:fmt(X.chiefSub,{h:G.chiefHp}),cost:['C'],ctx:{kind:'chief',adj},v:12,boss:{kind:'chief',l:fl}});
  if(G.trolls.includes(fl))O.push({key:'ft:'+fl,lab:X.fightTroll+sfx,sub:fmt(X.trollSub,{h:(G.trollHp||{})[fl]||5}),cost:['C'],ctx:{kind:'troll',adj},v:8,boss:{kind:'troll',l:fl}})}
 const onlyChief=l==='dolguldur'&&G.chief===l&&enemyCount(l)===1;
 if(foesAt(l)&&!onlyChief)return O;
 if(isDot(l))return O;
 const scen=onlyChief;
 const ombre=L.cat==='ombre';
 if(!scen&&!ombre&&!cor){
  O.push({key:'heal',grp:'heal',lab:X.healS,cost:['S'],no:p.hp>=maxHp(p),v:p.hp<maxHp(p)-1?3:0,fn:()=>{heal(p,2);render()}});
  O.push({key:'pur',grp:'heal',lab:X.purS,cost:['S'],no:!p.hand.some(c=>c.k==='cor'),v:p.hand.some(c=>c.k==='cor')?4:0,fn:()=>{const h=p.hand.find(c=>c.k==='cor');if(h){p.hand=p.hand.filter(x=>x!==h);log('purged',{p:PN(p)})}render()}})}
 if(!scen&&cor&&!ombre)O.push({key:'clean',grp:'heal',lab:X.cleanA,cost:['S','S'],v:7,fn:()=>{G.corrupt=G.corrupt.filter(x=>x!==l);log('cleaned',{p:PN(p),l:LN(l)});gainDeed(1,render)}});
 // recrutement
 const decks=scen?[]:t.recAny?Object.keys(G.rec):RECLOC[l]&&!cor?[RECLOC[l]]:[];
 for(const d of decks){const top=G.rec[d][0];if(!top)continue;const D=CARDS[top.k];let n=Math.max(0,D.cost-t.recDisc+(thrIn('rumours')?1:0)+(G.threats.some(x=>fxOf(x.k)==='spy'&&(SH[x.k].at||x.loc)===l)?1:0));
  O.push({key:'rec:'+d,lab:fmt(X.recA,{c:D.n}),sub:RECNAME[d][LI()]+(D.gl?` · ${D.gl} ${X.gloryW}`:''),cost:Array(n).fill('I'),v:4+D.cost+(D.gl||0)*2,card:top,fn:()=>{G.rec[d].shift();p.deck.push(top);p.recDone++;log('recruits',{p:PN(p),c:D.n});render()}});
  if(t.recFree&&isFort(l))O.push({key:'free:'+d,lab:fmt(X.recFree,{c:D.n}),sub:RECNAME[d][LI()],cost:[],v:9,once:1,fn:()=>{t.recFree=false;G.rec[d].shift();p.deck.push(top);p.recDone++;log('recruits',{p:PN(p),c:D.n});render()}})}
 // Menaces
 for(const th of G.threats){if(scen)break;if(th.loc&&th.loc!==l)continue;if(!th.loc&&ombre)continue;const S=SH[th.k];let cost=S.cost.split('');for(let i=0;i<t.thrDisc&&cost.length;i++){const j=cost.findIndex(x=>x!=='V');cost.splice(j>=0?j:0,1)}
  O.push({key:'thr:'+th.k,lab:fmt(X.thrA,{n:SN(th.k)}),sub:X.thrS,cost,v:8,fn:()=>{G.threats.splice(G.threats.indexOf(th),1);G.thrRes.push(th.k);t.thrDisc=0;p.thrDone++;log('thrDone',{p:PN(p),n:SN(th.k)});if(!G.open&&G.thrRes.length>=thrNeed())openAssault();if(hasB(p,'draw'))draw(p,1);gainDeed(1,render,!th.loc)}})}
 // mission personnelle
 const ps=PERSO[p.hero][p.per];if(!scen&&ps&&!cor&&(ps.t==='fort'?isFort(l):hasT(l,ps.t)))O.push({key:'per',lab:`${X.perA} : ${ps.n[LI()]}`,sub:dn(p.per+1),cost:ps.c.split(''),v:8,once:1,fn:()=>{gainDeed(++p.per,render)}});
 // scénario
 if(SC===4&&l==='dolguldur')O.push({key:'rit',lab:X.ritA,sub:X.ritS,cost:['S','S','C','?'],no:!canRit(),v:canRit()?9:0,once:1,fn:()=>{G.shDiscard.splice(G.shDiscard.indexOf('move'),1);p.ritDone++;log('ritDown',{p:PN(p)});gainDeed(1,render)}});
 if(l==='rhosgobel'&&!thrIn('rhos')&&!cor)O.push({key:'rad',lab:X.radA,sub:X.radS,cost:['S','S'],v:4,once:1,fn:()=>{p.ritDone++;runSteps([{op:'top',n:3}],render)}});
 {const r=G.lairs.find(x=>x.l===l);if(r&&!scen)O.push({key:'lair',lab:X.lairA,sub:X.lairS,cost:[...LAIRCOST,...(thrIn('lairs')?['C']:[])],v:11,fn:()=>{G.lairs.splice(G.lairs.indexOf(r),1);p.lairs.push(r.n);log('lairL',{p:PN(p),l:LN(l),n:r.n,g:LAIRG(r.n)});gainDeed(1,render)}})}
 if(SC===2&&!scen){const me='p'+G.players.indexOf(p);
  if(G.mrk[l]!=null)O.push({key:'track',lab:X.trackA,sub:X.trackS,cost:TRACKC.split(''),v:11,fn:()=>{const n=G.mrk[l];delete G.mrk[l];log('trackL',{p:PN(p),l:LN(l),w:X.trackW[n===1?0:n<6?1:n<8?2:3]});if(n===1)G.gol=l;else p.mrk.push(n);if(n===6||n===7)draw(p,1);if(n===8)addCubes(l,'r',2);gainDeed(1,render)}});
  if(G.gol===l)O.push({key:'capt',lab:X.captA,sub:X.captS,cost:CAPTC.split(''),v:20,fn:()=>{G.gol=me;log('captL',{p:PN(p)});gainDeed(2,render)}});
  if(/^p\d$/.test(G.gol||'')&&G.gol!==me&&golLoc()===l)O.push({key:'relay',lab:X.relayA,sub:X.relayS,cost:['I','I'],v:10,once:1,fn:()=>{G.gol=me;log('relayL',{p:PN(p)});render()}});
  if(G.gol===me&&l==='thranduil'&&!cor)O.push({key:'deliv',lab:X.delivA,sub:X.delivS,cost:[],v:60,fn:()=>{G.gol='done';p.decisive=1;log('delivL',{p:PN(p)});gainDeed(3,()=>{checkLast();render()})}})}
 if(SC===3&&!scen){if(!cor&&(G.arch[l]||[]).length&&p.arch.length<ARCMAX)O.push({key:'seek',lab:X.seekA,sub:fmt(X.seekS,{n:G.arch[l].length}),cost:SEEKC.split(''),v:10,fn:()=>{const ts=[...new Set(G.arch[l].map(ARCT))],has=t=>[...p.deliv,...p.arch].filter(n=>ARCT(n)===t).length;modal(X.seekA,'',ts.map(t=>({l:`${X.arcT[t]}`,s:-has(t),f:()=>{const n=G.arch[l].find(x=>ARCT(x)===t);G.arch[l]=G.arch[l].filter(x=>x!==n);p.arch.push(n);log('seekL',{p:PN(p),n:arcN(n)});render()}})))}});
  if(l==='fondcombe'&&p.arch.length)O.push({key:'hand',lab:X.handA,sub:fmt(X.handS,{n:dn(p.arch.length)}),cost:[],v:12+8*p.arch.length,fn:()=>{const k=p.arch.length;p.deliv.push(...p.arch);p.arch=[];log('handL',{p:PN(p),n:k});gainDeed(k,()=>{checkLast();render()})}})}
 // Rencontre
 if(!scen&&!cor)for(const k of G.encOn)if(hasT(l,ENC[k].ty))O.push({key:'enc:'+k,lab:ENC[k].n[LI()],sub:ENC[k].tx[LI()],cost:ENC[k].c.split('').slice(t.encDisc||0),v:ENC[k].v+1+(k==='pony3'&&p.hp<=2?5:0)+(p.hero==='bilbo'?3:0),fn:()=>{t.encDisc=0;encDo(k,render)}});
 if(G.open&&G.step<3){const ok=G.step===0?isFort(l)&&!cor:l==='dolguldur'&&(G.step===1?!cubesAt(l).r:G.chiefDown);
  if(ok)O.push({key:'st'+(G.step+1),lab:X['st'+(G.step+1)],sub:X['stS'+(G.step+1)]+' · '+X.shared,cost:STEPCOST[G.step].split(''),v:10+(G.step===2?10:0),fn:()=>doStep(p)})}
 return O}
const STEPCOST=['IIS','CCCCV','SSSCC'];
function doStep(p){const n=++G.step;p.steps++;log('stepL',{p:PN(p),n});if(n===3)p.decisive=1;gainDeed(n===3?3:2,()=>{if(G.step>=3)finishWin();render()})}
function finishWin(){G.over={lost:false};log('won')}
function actions(){const p=P(),t=G.turn;return optionsAt(p.loc,p).filter(a=>!(a.once&&t.used[a.key])).map(a=>({...a,ok:!a.no&&!!payPlan(a.cost,a.ctx)}))}
function bossHp(b){return b.kind==='chief'?Math.max(0,G.chiefHp-G.turn.weak):((G.trollHp||{})[b.l]||5)}
function hitBoss(b,n){const p=P();if(b.kind==='chief'){G.chiefHp-=n;log('hitL',{p:PN(p),n,h:Math.max(0,G.chiefHp-G.turn.weak)});if(G.chiefHp-G.turn.weak<=0){G.chief=null;G.chiefDown=true;p.chief++;log('chiefDown',{p:PN(p)});setTimeout(()=>{if(G&&!G.over)gainDeed(1,render,true)},0)}}
 else{G.trollHp[b.l]-=n;if(G.trollHp[b.l]<=0){G.trolls.splice(G.trolls.indexOf(b.l),1);delete G.trollHp[b.l];p.troll++;log('trollDown',{p:PN(p)})}}}
function bossOpts(a){const max=bossHp(a.boss),opts=[];for(let n=max;n>=1;n--){const plan=payPlan(Array(n).fill('C'),a.ctx);if(plan)opts.push({n,plan})}return opts}
function doAction(key){const a=actions().find(x=>x.key===key);if(!a||!a.ok)return;
 if(a.boss){const o=bossOpts(a);if(o.length===1){doPay(o[0].plan);hitBoss(a.boss,o[0].n);return render()}return modal(a.lab,`<p>${fmt(T().bossTx,{h:bossHp(a.boss)})}</p>`,o.map(x=>({l:fmt(T().hitN,{n:x.n}),s:x.n,f:()=>{doPay(x.plan);hitBoss(a.boss,x.n);render()}})).concat([{l:T().cancel,s:-1,f:render}]))}
 if(a.fight){const{l,col}=a.fight;const max=cubesAt(l)[col];const opts=[];for(let n=max;n>=1;n--){const plan=payPlan(fightCost(col,n),a.ctx);if(plan)opts.push({l:fmt(T().defeatN,{n}),s:n,f:()=>{doPay(plan);killCubes(l,col,n);render()}})}
  if(opts.length===1)return opts[0].f();return modal(a.lab,`<p>${T().howMany}</p>`,opts.concat([{l:T().cancel,s:-1,f:render}]))}
 const plan=payPlan(a.cost,a.ctx);doPay(plan);G.turn.used[key]=1;a.fn()}
// accomplissement : prendre n cubes sur son plateau (de bas en haut) et les poser sur le lieu
const CUBN=[1,2,2],cubNeed=l=>CUBN.slice(0,l+1).reduce((a,b)=>a+b,0),CUBMAX=cubNeed(2);
const dn=n=>`${n} ${n>1?T().stars:T().star}`;
function gainDeed(n,cb,off){const p=P(),l=p.loc;let i=0;const one=()=>{if(i>=n)return cb();i++;const open=['voy','end','her'].filter(k=>p.cu[k]<CUBMAX);if(!open.length){log('starLost',{p:PN(p)});return one()}
  modal(T().starT+(n>1?` (${i}/${n})`:''),`<p>${off?T().starTd:T().starTx}</p>`,open.map(k=>{const lv=p.tr[k],left=cubNeed(lv)-p.cu[k];return{l:`${trk(p,k)} : ${boardTx(p.hero,k,lv)} · ${left>1?fmt(T().cubLeft,{n:left}):T().cubNow}`,s:(left===1?3:0)+(p.cu[k]&&left<CUBN[lv]?2:0)+(k==='end'&&lv<2?2:k==='voy'?1:0)+(lv===2&&k!=='end'?scoreCap(p,boardKey(p.hero,k,2)):0),f:()=>{p.cu[k]++;p.stars++;if(off)log('starD',{p:PN(p),t:trk(p,k)});else{p.mk[l]=(p.mk[l]||0)+1;log('star',{p:PN(p),t:trk(p,k),l:LN(l)})}if(p.cu[k]>=cubNeed(lv)){p.tr[k]++;if(boardKey(p.hero,k,lv)==='life')p.hp++;log('unlock',{p:PN(p),t:boardTx(p.hero,k,lv)})}one()}}}))};one()}

/* ---------- déplacement ---------- */
function moveCost(from,to){let c=1;for(const t of G.threats)if(fxOf(t.k)==='roads'&&hasT(to,SH[t.k].ty||'passage'))c++;return c}
const mpLeft=()=>{const t=G.turn;let m=t.mp;return Math.max(0,m)};
function reachable(){const p=P(),best={[p.loc]:0},prev={},q=[p.loc],mp=mpLeft();
 while(q.length){const a=q.shift();for(const b of ADJ[a]){const c=best[a]+moveCost(a,b);if(c<=mp&&(best[b]===undefined||c<best[b])){best[b]=c;prev[b]=a;q.push(b)}}}return{best,prev}}
function travel(l){const{best,prev}=reachable();if(best[l]===undefined)return;const path=[l];while(prev[path[0]]&&prev[path[0]]!==P().loc)path.unshift(prev[path[0]]);for(const s of path)moveTo(s,true);render()}
function moveTo(l,quiet){const p=P(),t=G.turn,c=moveCost(p.loc,l);if(mpLeft()<c)return;t.mp-=c;t.spent=(t.spent||0)+c;p.loc=l;if(!p.seen.includes(l))p.seen.push(l);if(!isDot(l))log('goes',{p:PN(p),l:LN(l),c});if(!quiet)render()}

/* ---------- fin de tour ---------- */
function endTurn(){if(G.phase!=='main'||G.over)return;checkLast();const p=P(),t=G.turn,X=T();if(p.hero==='saruman'&&p.side&&t.give==null)return pickHero(HX().gvS,(q,i)=>{t.give=i;endTurn()});if(p.hero==='eowyn'&&p.ai&&p.side&&!t.used.flip)p.side=0;
 let rings=t.rings-(p.tr.end>=3?1:0);rings=Math.max(0,rings);if(rings>=2&&G.eye!==G.cur){G.eye=G.cur;log('eyeL',{p:PN(p)})}
 let n=rings<=1?1:rings<=3?2:3;if(G.naz.includes(p.loc))n++;
 for(let i=0;i<n;i++){const k=drawShadow();if(k)p.face.push(k)}
 if(t.give!=null&&p.face.length){const q=G.players[t.give];q.face.push(p.face.pop());hlog('give',{p:PN(p),q:PN(q)})}
 if(p.hero==='saruman'){const s=rings>=2?1:0;if(s!==p.side){p.side=s;hlog('flip',{p:PN(p),n:GEAR.saruman[s].n[LI()]})}}
 if(rings>=2){addCor(p,'promise');log('promise',{p:PN(p)})}
 log('endT',{p:PN(p),r:rings,n});
 p.discard.push(...p.played);p.played=[];
 draw(p,handSize(p)-p.hand.length);
 if(t.drawEnd&&hasT(p.loc,'passage'))draw(p,1);
 // blessures
 const l=p.loc,c=cubesAt(l);let w=(c.r?1:0)+(c.b?1:0)+(p.hero==='eowyn'&&!p.side?0:G.naz.filter(x=>x===l).length)+(G.hunt===l?1:0)+(G.chief===l?2:0)+G.trolls.filter(x=>x===l).length*2;
 const spiders=c.b>0&&(SC===4||SC===2);if(SC===3&&c.b>0&&vig(p)<1){addCor(p,'wight');log('takeCor',{p:PN(p)})}
 if(t.noWound)w=0;w=Math.max(0,w-t.ignW);const v=vig(p);const parried=Math.min(w,v);w-=parried;if(parried)log('parry',{p:PN(p),n:parried});
 if(w){if(t.minLife&&p.hp-w<1)w=Math.max(0,p.hp-1);wound(p,w)}
 if(spiders&&v<1&&p.hand.length){const cc=p.hand.sort((a,b)=>cardVal(a)-cardVal(b))[0];p.hand=p.hand.filter(x=>x!==cc);p.discard.push(cc);log('discards',{p:PN(p),c:CN(cc.k)})}
 if(G.corrupt.includes(p.loc)&&!isDot(p.loc)){addCor(p,'loc');log('takeCor',{p:PN(p)})}
 if(G.threats.some(x=>fxOf(x.k)==='waters'&&x.loc===p.loc)){addCor(p);log('takeCor',{p:PN(p)})}
 checkEnd();if(G.over)return render();
 G.cur=(G.cur+1)%G.players.length;if(G.cur===0){if(G.last){G.over={lost:false};log('won');return render()}G.round++}
 if(NET.on)return netPass();
 beginTurn()}

/* ---------- score ---------- */
// Rencontres résolues, glissées dans les encoches sous le plateau de héros : 1, 2, 4 ou 6 gloire
const ENCGL=[1,2,4,6],encGl=n=>n?ENCGL[Math.min(n,4)-1]:0;
function score(p){const L=HEROES[p.hero].lots;const epr=p.tr.voy>=3?scoreCap(p,EPR[p.hero][2]):0,leg=p.tr.her>=3?scoreCap(p,LEGS[p.hero]):0;
 let tro=0,left=p.trophies;L.forEach((n,i)=>{if(left>=n){tro+=i+1;left-=n}else left=-1});
 const own=[...p.hand,...p.deck,...p.discard,...p.played,...(p.perm||[])];const cards=own.reduce((s,c)=>s+(CARDS[c.k].gl||0),0);
 const S=SECRETS.find(s=>s.k===p.secret);const sec=S&&S.ok(p)?S.g:0;const cor=corruptCount(p);
 const lair=(p.lairs||[]).reduce((s,n)=>s+LAIRG(n),0),maj=SC===1?majority(p):0,mrk=(p.mrk||[]).length,sets=SC===3?3*arcSets(p):0;
 const enc=encGl(p.enc.length);
 const total=epr+leg+tro+p.naz*2+p.chief*3+p.troll*2+cards+sec+enc+lair+maj+mrk+sets-cor;
 return{enc,lair,maj,mrk,sets,epr,leg,tro,naz:p.naz*2,chief:p.chief*3,troll:p.troll*2,cards,sec,cor,total}}
function ranking(){return G.players.map((p,i)=>({p,i,s:score(p)})).sort((a,b)=>b.s.total-a.s.total||corruptCount(a.p)-corruptCount(b.p)||b.p.decisive-a.p.decisive)}

/* ---------- IA ---------- */
function estPlan(cost,ctx){const t=G.turn,keep=t.pool;const pool={...keep};for(const c of P().hand)if(c.k!=='cor')for(const k of CARDS[c.k].i)if(k!=='V')pool[k]=(pool[k]||0)+1;t.pool=pool;const r=payPlan(cost,ctx);t.pool=keep;return!!r}
function aiActVal(a){let v=a.v;if(/^st\d/.test(a.key))v+=10;if(a.boss&&a.boss.kind==='chief')v+=8;if(G.open&&a.fight&&a.fight.l==='dolguldur')v+=8;if((a.key==='rit'||a.key==='rad')&&G.rit>=ritMax()-3)v+=12;if(a.fight){const c=cubesAt(a.fight.l)[a.fight.col];if(c>=4)v+=5;}if(a.key==='heal'&&P().hp<=2)v+=6;return v}
function aiLocVal(l){const p=P();if(isDot(l))return 0;const acts=optionsAt(l,p).filter(a=>!(a.once&&G.turn.used[a.key])).map(a=>({a,v:aiActVal(a)})).filter(x=>x.v>0&&estPlan(x.a.cost,x.a.ctx)).sort((x,y)=>y.v-x.v);
 let v=(acts[0]?acts[0].v:0)+(acts[1]?acts[1].v*0.3:0);
 if(G.corrupt.includes(l)&&!acts.some(x=>x.a.key==='clean'))v-=2;if(p.hp<=2&&foesAt(l))v-=6;return v}
function locValue(l){return aiLocVal(l)}
function aiTryAction(){const p=P();const acts=optionsAt(p.loc,p).filter(a=>!(a.once&&G.turn.used[a.key])).map(a=>({a,v:aiActVal(a)})).filter(x=>x.v>0).sort((x,y)=>y.v-x.v);
 for(const{a}of acts){if(payPlan(a.cost,a.ctx)){if(a.boss){const o=bossOpts(a);const need=bossHp(a.boss);if(o[0].n<need&&P().hand.some(c=>CARDS[c.k].i.includes('C')))continue;doPay(o[0].plan);hitBoss(a.boss,o[0].n);return true}if(a.fight){const{l,col}=a.fight;for(let n=cubesAt(l)[col];n>=1;n--){const plan=payPlan(fightCost(col,n),a.ctx);if(plan){doPay(plan);killCubes(l,col,n);return true}}continue}doAction(a.key);return true}
  if(aiBoost(a))return true;
  if(!estPlan(a.cost,a.ctx))continue;
  const need=a.cost.filter(x=>x!=='V');const have={...G.turn.pool};const miss={};for(const k of need){const kk=k==='CS'?'C':k;if(kk==='?')continue;if(have[kk]>0)have[kk]--;else miss[kk]=(miss[kk]||0)+1}
  const cand=p.hand.filter(c=>c.k!=='cor'&&CARDS[c.k].i.some(k=>k!=='V')).map(c=>{const ic=CARDS[c.k].i;let sc=ic.filter(k=>miss[k]).length*3+ic.filter(k=>k!=='V'&&k!=='R').length;if(ic.includes('V'))sc-=1.5;if(ic.includes('R'))sc-=1;if(CARDS[c.k].ty==='hero')sc-=2;return{c,sc}}).sort((x,y)=>y.sc-x.sc);
  if(cand.length){play(cand[0].c.u,'i');return true}}
 return false}
function aiEffect(){const p=P(),l=p.loc;
 for(const c of p.hand){if(c.k==='cor')continue;const D=CARDS[c.k];if(D.perm||!D.e.length||D.ty==='hero')continue;const ops=D.e.map(s=>s.op);const cond=D.e.every(s=>!s.if||locOk(l,s.if));
  if((ops[0]==='draw'||ops.includes('top'))&&!ops.includes('cor')&&cond&&!D.i.includes('V')){play(c.u,'e');return true}
  if(ops.includes('heal')&&p.hp<=maxHp(p)-2&&cond&&!D.i.includes('V')){play(c.u,'e');return true}
  if(ops.includes('defeat')){const s=D.e.find(x=>x.op==='defeat');if((!s.if||locOk(l,s.if))&&within(l,s.range||0).some(x=>(cubesAt(x).r||(cubesAt(x).b&&s.only!=='orc'))&&(!s.adjOnly||x!==l))){play(c.u,'e');return true}}
  if(ops.includes('face')&&p.face.length&&!D.i.includes('V')){play(c.u,'e');return true}
  if((ops.includes('gain')||ops.includes('perEnemy')||ops.includes('perCrowd'))&&cond&&foesAt(l)){const g=D.e.find(x=>x.op==='gain');if(!g||!g.to||(g.to==='big'&&(G.naz.includes(l)||G.chief===l))||(g.to==='orc'&&cubesAt(l).r)){play(c.u,'e');return true}}
  if(ops.includes('purge')&&p.hand.some(x=>x.k==='cor')&&cond){play(c.u,'e');return true}}
 return false}
function aiMove(){const p=P(),here=aiLocVal(p.loc);
 const targets=Object.keys(LOCS).filter(x=>!isDot(x)&&x!==p.loc).map(x=>({x,v:aiLocVal(x)-dist(p.loc,x)*0.7})).sort((a,b)=>b.v-a.v);
 let tg=targets[0];if(!tg||tg.v<=here-0.5){if(here>0.5)return false;const def=G.open?'dolguldur':(Object.keys(G.cubes).filter(x=>cubesAt(x).r>=3&&!isDot(x)).sort((a,b)=>dist(p.loc,a)-dist(p.loc,b))[0]||nearLoc(p.loc,l=>isFort(l)&&G.rec[RECLOC[l]]&&G.rec[RECLOC[l]].length));if(!def||def===p.loc)return false;tg={x:def,v:0}}
 const path=pathTo(p.loc,tg.x);if(path.length>1&&moveCost(p.loc,path[1])<=mpLeft()){const{best}=reachable();let far=path[1];for(const s of path)if(best[s]!==undefined)far=s;travel(far);return true}
 const mc=p.hand.filter(c=>CARDS[c.k].m>0&&c.k!=='cor').map(c=>{const D=CARDS[c.k];const mv=D.e.find(s=>s.op==='mv'&&(!s.if||locOk(p.loc,s.if)));const m=mv&&mv.n>D.m&&D.e.length===1?mv.n:D.m;return{c,m,eff:!!(mv&&mv.n>D.m&&D.e.length===1),sc:m*1.4-D.i.filter(k=>k!=='V').length*1.6-D.i.filter(k=>k==='V').length*1.2-(D.ty==='hero'?6:0)}}).sort((a,b)=>b.sc-a.sc);
 if(mc.length&&mc[0].sc>-2){play(mc[0].c.u,mc[0].eff?'e':'m');return true}
 return false}
function aiStep(){if(!G||G.over||!P().ai||G.phase!=='main')return;G.turn.aiN=(G.turn.aiN||0)+1;if(G.turn.aiN>45)return endTurn();
 {const p=P(),co=p.hand.filter(c=>c.k==='cor');if(co.length>1&&!foesAt(p.loc)&&optionsAt(p.loc,p).some(a=>a.key==='pur')){play(co[0].u,'i');if(actions().some(a=>a.key==='pur'&&a.ok)){doAction('pur');return}}}
 if(aiGear()||aiTryAction()||aiEffect()||aiMove())return render();endTurn()}
function scheduleAI(){clearTimeout(aiTimer);if(G&&!G.over&&P().ai&&drives()&&G.phase==='main'&&!$('modal').classList.contains('open'))aiTimer=setTimeout(aiStep,AIDELAY)}
