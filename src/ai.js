/* ================= IA =================
 L'IA ne connaît que ce qu'un joueur connaît. Avant de jouer, elle copie la partie, remélange tout ce qui est caché
 (decks, mains adverses, cartes Ombre, marqueurs, missions secrètes), joue beaucoup de tours complets dans cette copie,
 puis garde celui dont la position finale est la mieux jugée par le réseau NETW (entraîné sur des parties entre IA). */
const AIL={fast:{n:24,top:4,m:3},std:{n:110,top:8,m:8},max:{n:420,top:14,m:20}};
let AILV='std',NZ=null,AIPLAN=null;
// bruit reproductible d'un plan : chaque plan est une graine, qui fait varier les préférences de l'IA
const hz=(s,k)=>{let h=s|0;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),16777619);h^=h>>>13;h=Math.imul(h,0x5bd1e995);h^=h>>>15;return(h>>>0)/4294967296};
const nz=k=>hz(NZ.s,k),nz0=k=>NZ?nz(k):.3;
function mkNZ(s,z){if(!s)return null;const r=k=>hz(s,k);return{s,amp:[.5,1,1.6][Math.floor(r('amp')*3)],eff:r('eff')<.35?0:r('eff')*.7,hold:r('hold')<.5?0:.3,ring:r('ring')*4,mod:r('mod')<.4?0:6,stop:r('stop')<.8?99:1+Math.floor(r('st2')*9),loc:r('loc')*7}}
function aiPick(opts){let b=opts[0],bv=-1e9;for(const o of opts){const v=(o.s??-1e6)+(NZ&&NZ.mod&&(o.s??-9)>=-3?(nz('m'+(o.c?o.c.k:o.l))-.5)*NZ.mod*2:0);if(v>bv){b=o;bv=v}}return b}
// icônes qu'une carte donnerait ici et maintenant, effet compris
function yields(c){const D=CARDS[c.k],p=P(),l=p.loc,o=D.i.filter(k=>k!=='V');for(const s of D.e){if(s.if&&!locOk(l,s.if))continue;if(s.op==='gain'){if(s.to==='big'&&!(G.naz.includes(l)||G.chief===l||G.trolls.includes(l))||s.to==='orc'&&!cubesAt(l).r)continue;const g=s.g2&&locOk(l,s.if2)?s.g2:s.g;for(const k in g)for(let i=0;i<g[k];i++)o.push(k)}else if(s.op==='choice')o.push('?');else if(allyYield(s,c))o.push(...allyYield(s,c));else if(s.op==='cleanRing')for(let i=0;i<s.n;i++)o.push('R');else if(s.op==='perEnemy')for(let i=0;i<Math.min(s.max,enemyCount(l));i++)o.push('C');else if(s.op==='perCrowd')for(let i=0;i<enemyCount(l)+G.players.filter(q=>q.loc===l).length;i++)o.push('C');else if(s.op==='ringGain')for(let i=0;i<Math.min(s.n,G.turn.rings);i++)o.push('C');else if(s.op==='perCor')for(let i=0;i<Math.min(s.n,[...p.hand,...p.discard].filter(c=>c.k==='cor').length);i++)o.push('C');else if(s.op==='encGain')for(let i=0;i<Math.min(s.n,(s.b||0)+p.enc.length);i++)o.push('C')}return o.map(k=>k==='?'?HEROES[p.hero].main:k)}
function estPlan(cost,ctx){const t=G.turn,keep=t.pool;const pool={...keep};if(P().axe)pool.C=(pool.C||0)+P().axe;if(temOk(P()))pool.C=(pool.C||0)+TEMN;if(P().cou&&P().cou.length)pool.S=(pool.S||0)+P().cou.length;for(const c of P().hand)if(c.k!=='cor')for(const k of yields(c))pool[k]=(pool[k]||0)+1;t.pool=pool;const r=payPlan(cost,ctx);t.pool=keep;return!!r}
function aiActVal(a){let v=a.v;if(/^st\d/.test(a.key))v+=10;if(a.boss&&a.boss.kind==='chief')v+=8;if(G.open&&a.fight&&a.fight.l==='dolguldur')v+=8;if((a.key==='rit'||a.key==='rad')&&G.rit>=ritMax()-3)v+=12;if(a.fight){const c=cubesAt(a.fight.l)[a.fight.col];if(c>=4)v+=5;}if(a.key==='heal'&&P().hp<=2)v+=6;
 return NZ&&v>0?v*Math.max(.02,1+(nz('a'+a.key)-.5)*2*NZ.amp):v}
function aiLocVal(l){const p=P();if(isDot(l))return 0;const acts=optionsAt(l,p).filter(a=>!(a.once&&G.turn.used[a.key])).map(a=>({a,v:aiActVal(a)})).filter(x=>x.v>0&&estPlan(x.a.cost,x.a.ctx)).sort((x,y)=>y.v-x.v);
 let v=(acts[0]?acts[0].v:0)+(acts[1]?acts[1].v*0.3:0);
 if(G.corrupt.includes(l)&&!acts.some(x=>x.a.key==='clean'))v-=2;if(p.hp<=2&&foesAt(l))v-=6;return NZ?v+(nz('l'+l)-.5)*2*NZ.loc:v}
function locValue(l){return aiLocVal(l)}
const held=c=>NZ&&NZ.hold&&nz('h'+c.k)<NZ.hold;
function aiTryAction(){const p=P();const acts=optionsAt(p.loc,p).filter(a=>!(a.once&&G.turn.used[a.key])).map(a=>({a,v:aiActVal(a)})).filter(x=>x.v>0).sort((x,y)=>y.v-x.v);
 for(const{a}of acts){if(payPlan(a.cost,a.ctx)){if(a.boss){const o=bossOpts(a);const need=bossHp(a.boss);if(o[0].n<need&&P().hand.some(c=>yields(c).includes('C')&&!held(c)))continue;doPay(o[0].plan);hitBoss(a.boss,o[0].n);return true}if(a.fight){const{l,col}=a.fight;for(let n=cubesAt(l)[col];n>=1;n--){const plan=payPlan(fightCost(col,n),a.ctx);if(plan){doPay(plan);killCubes(l,col,n);return true}}continue}doAction(a.key);return true}
  if(aiBoost(a))return true;
  if(!estPlan(a.cost,a.ctx))continue;
  const need=a.cost.filter(x=>x!=='V');const have={...G.turn.pool};const miss={};for(const k of need){const kk=k==='CS'?'C':k;if(kk==='?')continue;if(have[kk]>0)have[kk]--;else miss[kk]=(miss[kk]||0)+1}
  const cand=p.hand.filter(c=>c.k!=='cor'&&!held(c)&&yields(c).length).map(c=>{const ic=yields(c);let sc=ic.filter(k=>miss[k]).length*3+ic.filter(k=>k!=='R').length*.5;if(CARDS[c.k].i.includes('V'))sc-=1.5;if(ic.includes('R'))sc-=NZ?NZ.ring:1;if(CARDS[c.k].ty==='hero')sc-=2;if(NZ)sc+=nz('i'+c.k)*2;return{c,sc}}).sort((x,y)=>y.sc-x.sc);
  if(cand.length){play(cand[0].c.u,'e');return true}}
 return false}
function aiEffect(){const p=P(),l=p.loc;
 for(const c of p.hand){if(c.k==='cor'||held(c))continue;const D=CARDS[c.k];if(D.perm||!D.e.length||D.ty==='hero'||D.e.some(s=>s.op==='wound'&&p.hp<=s.n+1))continue;const V=D.i.includes('V'),pay=D.i.some(k=>k!=='V');
  for(const s of D.e){if(s.if&&!locOk(l,s.if))continue;const o=s.op;if(!V&&allyUse(s)||V&&(o==='giveSh'||o==='top'&&p.face.length)){play(c.u,'e');return true}
   // piocher d'abord ; sinon, un effet utile tout de suite
   if((o==='draw'||o==='encDraw'&&p.enc.length)&&!D.e.some(x=>x.op==='cor')&&!V||
    o==='heal'&&p.hp<=maxHp(p)-s.n&&!V&&(!pay||p.hp<=2)||
    o==='defeat'&&within(l,s.range||0).some(x=>(cubesAt(x).r||cubesAt(x).b&&s.only!=='orc')&&(!s.adjOnly||x!==l))||
    o==='face'&&p.face.length&&(s.ty!=='ene'||p.face.length>1)||
    o==='purge'&&p.hand.some(x=>x.k==='cor')&&!V||
    (o==='perEnemy'||o==='perCrowd'||o==='gain'&&s.g.C)&&!pay&&foesAt(l)){play(c.u,'e');return true}}}
 return false}
// envie propre à un plan : jouer telle carte pour son effet, tel matériel
function aiWish(){const p=P(),l=p.loc;if(!NZ||!NZ.eff)return false;
 for(const c of p.hand){if(c.k==='cor')continue;const D=CARDS[c.k];if(D.perm||!D.e.length||nz('E'+c.k)>NZ.eff)continue;const s0=D.e[0];if(s0.if&&!locOk(l,s0.if))continue;if(s0.op==='defeat'&&!within(l,s0.range||0).some(x=>cubesAt(x).r||cubesAt(x).b))continue;if(s0.op==='face'&&!p.face.length)continue;play(c.u,'e');return true}
 if(p.sp)for(let i=0;i<p.sp.length;i++)if(p.sp[i]&&nz('S'+i)<NZ.eff*.4&&(i>1||cubesAt(l).r)){castSpell(i);return true}
 for(const x of p.perm||[])if(CARDS[x.k].out&&nz('O'+x.k)<NZ.eff*.2){permOut(x.u);return true}
 if(p.hero==='eowyn'&&!G.turn.used.flip&&nz('flip')<NZ.eff*.5){flipCard();return true}
 return false}
function aiMove(){const p=P(),here=aiLocVal(p.loc);
 const targets=Object.keys(LOCS).filter(x=>!isDot(x)&&x!==p.loc).map(x=>({x,v:aiLocVal(x)-dist(p.loc,x)*0.7})).sort((a,b)=>b.v-a.v);
 let tg=targets[0];if(!tg||tg.v<=here-0.5){if(here>0.5)return false;const def=G.open?'dolguldur':(Object.keys(G.cubes).filter(x=>cubesAt(x).r>=3&&!isDot(x)).sort((a,b)=>dist(p.loc,a)-dist(p.loc,b))[0]||nearLoc(p.loc,l=>isFort(l)&&G.rec[RECLOC[l]]&&G.rec[RECLOC[l]].length));if(!def||def===p.loc)return false;tg={x:def,v:0}}
 const path=pathTo(p.loc,tg.x);if(path.length>1&&moveCost(p.loc,path[1])<=mpLeft()){const{best}=reachable();let far=path[1];for(const s of path)if(best[s]!==undefined)far=s;travel(far);return true}
 const mc=p.hand.filter(c=>CARDS[c.k].m>0&&c.k!=='cor'&&!held(c)).map(c=>{const D=CARDS[c.k];const mv=D.e.find(s=>s.op==='mv'&&(!s.if||locOk(p.loc,s.if)));const m=mvOf(c.k);return{c,m,eff:false,sc:m*1.4-D.i.filter(k=>k!=='V').length*1.6-D.i.filter(k=>k==='V').length*1.2-(D.ty==='hero'?6:0)+(NZ?nz('v'+c.k)*3:0)}}).sort((a,b)=>b.sc-a.sc);
 if(p.hero==='treebeard'&&p.axe>=2&&!foesAt(p.loc)&&(!mc.length||mc[0].sc<=0)){wrathStep();return true}
 if(mc.length&&mc[0].sc>-2){play(mc[0].c.u,mc[0].eff?'e':'m');return true}
 return false}
function aiGear(){const p=P(),l=p.loc,big=G.naz.includes(l)||G.chief===l||G.trolls.includes(l),c=cubesAt(l);
 for(const x of p.hand)if(CARDS[x.k].perm&&!hasP(p,CARDS[x.k].perm)){play(x.u,'e');return true}
 if(p.hero==='eowyn'&&!G.turn.used.flip&&big&&!p.side){flipCard();return true}
 for(const x of p.perm){const o=CARDS[x.k].out;if(!o)continue;const s=o[0];
  if(s.op==='gain'&&big||s.op==='defAll'&&within(l,s.n).reduce((a,y)=>a+cubesAt(y).r,0)>=3||s.op==='defeat'&&within(l,s.range).reduce((a,y)=>a+cubesAt(y).r+cubesAt(y).b,0)>=3||s.op==='noWound'&&p.hp<=2&&enemyCount(l)>=2&&!p.hand.length){permOut(x.u);return true}}
 if(p.sp){if(p.sp[0]&&c.r>=1){castSpell(0);return true}if(p.sp[1]&&c.r>=4){castSpell(1);return true}const h=p.hand.find(x=>CARDS[x.k].ty==='hero');if(h&&p.sp.filter(x=>!x).length>=3){play(h.u,'e');return true}}
 if(p.hero==='saruman'){const H=k=>p.hand.find(y=>y.k==='saruman_'+k);let x;if((x=H('gift'))&&[...p.hand,...p.discard].some(y=>y.k==='cor')||(x=H('fire'))&&c.r>=2&&p.hp>2||(x=H('lore'))&&foesAt(l)&&G.turn.rings>=2){play(x.u,'e');return true}}
 if(p.hero==='boromir'){const nc=[...p.hand,...p.discard].filter(c=>c.k==='cor').length;let x=p.hand.find(y=>y.k==='boromir_gondor');if(x&&nc&&within(l,1).reduce((a,y)=>a+cubesAt(y).r+cubesAt(y).b,0)>=2){play(x.u,'e');return true}x=p.hand.find(y=>y.k==='boromir_denethor');if(x&&nc<3&&nz0('den')<.6){play(x.u,'e');return true}}
 if(p.hero==='eowyn'){const x=p.hand.find(y=>y.k==='eowyn_courage');if(x&&!big&&p.hand.length>=3&&within(l,2).some(y=>G.naz.includes(y)||G.trolls.includes(y))&&nz0('lure')<.5){play(x.u,'e');return true}}
 if(p.hero==='bilbo')for(const x of p.hand){const o=CARDS[x.k].e.map(s=>s.op);if(o[0]==='encFree'&&encRoom(p)&&G.encOn.some(k=>hasT(l,ENC[k].ty))||o[0]==='encRe'&&p.enc.length||o[0]==='encDraw'&&p.enc.length>=2||o[0]==='encGain'&&p.enc.length>=2&&foesAt(l)){play(x.u,'e');return true}}
 return false}
// un coup de pouce du matériel quand il manque une icône à une action
function aiBoost(a){const p=P(),t=G.turn;if(temOk(p)&&a.cost.some(k=>k==='C'||k==='CS'||k==='?')){const o=t.pool.C;t.pool.C+=TEMN;const r=payPlan(a.cost,a.ctx);t.pool.C=o;if(r&&!(a.cost.length===1&&a.cost[0]==='?')){tempt();return true}}
 if(p.axe&&a.cost.some(k=>k==='C'||k==='CS'||k==='?')){const o=t.pool.C;t.pool.C+=p.axe;const r=payPlan(a.cost,a.ctx);t.pool.C=o;if(r){useAxe();return true}}
 if(p.cou&&p.cou.length){const K=['C','I','S'],o={...t.pool};let q=[[]];for(let n=1;n<=p.cou.length;n++){q=q.flatMap(x=>K.slice(x.length?K.indexOf(x[x.length-1]):0).map(k=>[...x,k]));for(const w of q){t.pool={...o};for(const k of w)t.pool[k]=(t.pool[k]||0)+1;const r=payPlan(a.cost,a.ctx);t.pool={...o};if(r){for(const k of w)useCouncil(p.cou[0].u,k);return true}}}}
 if(p.sp&&p.sp[2]&&a.cost.includes('S')){const o=t.pool.S;t.pool.S+=2;const r=payPlan(a.cost,a.ctx);t.pool.S=o;if(r){castSpell(2);return true}}
 return false}
// un pas de jeu : une carte, une action, un déplacement ou la fin du tour
function aiAct(){const t=G.turn;t.aiN=(t.aiN||0)+1;if(t.aiN>45||NZ&&t.aiN>NZ.stop)return endTurn();
 {const p=P(),co=p.hand.filter(c=>c.k==='cor');if(co.length>1&&!foesAt(p.loc)&&optionsAt(p.loc,p).some(a=>a.key==='pur')){play(co[0].u,'e');if(actions().some(a=>a.key==='pur'&&a.ok)){doAction('pur');return}}}
 if(aiWish()||aiGear()||aiTryAction()||aiEffect()||aiMove())return render();endTurn()}
/* ---------- ce que l'IA ignore : remélangé à chaque essai ---------- */
function unknown(me){const o=G.players.filter(p=>p!==me),known=me.deck.filter(c=>c.kt);me.deck=[...shuffle(me.deck.filter(c=>!c.kt)),...known];
 const fs=G.players.map(p=>p.face.length),pool=shuffle([...G.shadow,...G.players.flatMap(p=>p.face)]);G.players.forEach((p,i)=>{p.face=pool.splice(0,fs[i])});G.shadow=pool;
 for(const q of o){const h=q.hand.length,a=shuffle([...q.hand,...q.deck]);q.hand=a.splice(0,h);q.deck=a}
 shuffle(G.enc);for(const d in G.rec){const r=G.rec[d];if(r.length>2)G.rec[d]=[r[0],...shuffle(r.slice(1))]}
 const ns=shuffle(G.lairs.map(x=>x.n));G.lairs.forEach((x,i)=>{x.n=ns[i]});
 if(SC>=5){const k=Object.keys(G.arch),v=shuffle(k.flatMap(l=>G.arch[l]));for(const l of k)G.arch[l]=v.splice(0,G.arch[l].length)}
 if(G.mrk&&SC===2){for(const g of[S2SOUTH,Object.keys(G.mrk).filter(l=>!S2SOUTH.includes(l))]){const k=g.filter(l=>G.mrk[l]!=null),v=shuffle(k.map(l=>G.mrk[l]));k.forEach((l,i)=>{G.mrk[l]=v[i]})}}
 const ss=shuffle(SECRETS.map(s=>s.k).filter(k=>k!==me.secret));o.forEach((q,i)=>{q.secret=ss[i]})}
/* ---------- juger une position ---------- */
const pubScore=p=>{const s=score(p);return s.total-s.sec};
const HKS=['aragorn','gandalf','legolas','eowyn','gimli','bilbo','galadriel','boromir','saruman','elrond','treebeard'];
function feat(me){const i0=G.players.indexOf(me),o=G.players.filter(q=>q!==me),s=score(me),os=o.map(pubScore),mo=Math.max(...os),L=HEROES[me.hero].lots;
 let lf=me.trophies,lot=0;for(const n of L){if(lf>=n){lf-=n}else{lot=lf/n;break}}
 const own=[...me.hand,...me.deck,...me.discard,...(me.perm||[]),...(me.cou||[])],V=me.hand.reduce((a,c)=>a+CARDS[c.k].i.filter(x=>x==='V').length,0);
 let cr=0,cb=0,mx=0;for(const l in G.cubes){cr+=G.cubes[l].r;cb+=G.cubes[l].b;mx=Math.max(mx,G.cubes[l].r)}
 const kt=G.turn,kn=NZ,kc=G.cur;NZ=null;G.cur=i0;G.turn=freshTurn();let b1=-9,b2=-9;for(const l in LOCS){if(isDot(l))continue;const v=aiLocVal(l)-dist(me.loc,l)*.9;if(v>b1){b2=b1;b1=v}else if(v>b2)b2=v}G.turn=kt;NZ=kn;G.cur=kc;
 const f=[s.total/20,(s.total-mo)/10,s.sec/3,s.epr/5,s.leg/5,s.tro/10,s.cards/10,s.enc/6,me.stars/15,me.tr.voy/3,me.tr.end/3,me.tr.her/3,me.cu.voy/5,me.cu.end/5,me.cu.her/5,me.per/2,me.hp/maxHp(me),me.hp<=2?1:0,s.cor/5,me.recDone/5,lot,
  me.hand.reduce((a,c)=>a+cardVal(c),0)/25,V/3,me.hand.reduce((a,c)=>a+CARDS[c.k].m,0)/8,own.length/20,(me.perm||[]).length,me.face.length/3,G.eye===i0?1:0,G.round/20,G.players.length===3?1:0,G.players.length===4?1:0,
  cr/15,cb/6,mx/6,G.corrupt.length/6,G.naz.length/3,G.threats.length/4,G.thrRes.length/4,enemyCount(me.loc)/4,b1/15,b2/15,o.reduce((a,q)=>a+q.stars,0)/o.length/15,os.reduce((a,b)=>a+b,0)/os.length/20,G.last?1:0,G.cur===i0&&G.last?1:0];
 const g=Array(12).fill(0);
 if(SC===4){g[0]=G.rit/12;g[1]=G.open?1:0;g[2]=G.step/3;g[3]=G.open?(G.chiefHp||0)/8:1;g[4]=G.chiefDown?1:0;g[5]=me.steps/3;g[6]=(G.rit/12)**3;g[7]=dist(me.loc,'dolguldur')/10;g[8]=me.chief}
 if(SC===2){const me_='p'+i0,c=/^p\d$/.test(G.gol||'');g[0]=G.gol?0:1;g[1]=G.gol===me_?1:0;g[2]=c&&G.gol!==me_?1:0;g[3]=G.gol==='h'?1:0;g[4]=G.gol==='done'?1:0;g[5]=Object.keys(G.mrk).length/8;const gl=golLoc();g[6]=gl?dist(me.loc,gl)/10:0;g[7]=G.hunt&&gl?dist(G.hunt,gl)/10:0;g[8]=G.hunt?1:0;g[9]=gl&&c?dist(gl,'thranduil')/12:1;g[10]=G.gol==='h'?dist(G.hunt,FOY())/10:1;g[11]=me.decisive?1:0}
 if(SC===3){g[0]=delivered()/8;g[1]=G.lost.length/5;g[2]=me.arch.length/3;g[3]=me.deliv.length/4;g[4]=arcSets(me);g[5]=me.arch.length?dist(me.loc,'fondcombe')/12:0;g[6]=Object.values(G.arch).reduce((a,x)=>a+x.length,0)/12;g[7]=bare().length/5;g[8]=(G.lost.length/5)**3;g[9]=o.reduce((a,q)=>a+q.arch.length,0)/4}
 if(SC===5){const od=Object.keys(G.cubes).filter(l=>G.cubes[l].r).map(l=>dist(l,COLL));g[0]=delivered()/6;g[1]=G.lost.length/4;g[2]=me.arch.length/3;g[3]=me.deliv.length/4;g[4]=trVal(me)/8;g[5]=me.arch.length?dist(me.loc,COLL)/12:0;g[6]=Object.values(G.arch).reduce((a,x)=>a+x.length,0)/12;g[7]=od.length?Math.min(...od)/8:1;g[8]=(G.lost.length/4)**3;g[9]=o.reduce((a,q)=>a+q.arch.length,0)/4;g[10]=me.arch.reduce((a,n)=>a+TRV(n),0)/6}
 if(SC===6){const a=flAt(),b=G.fl,mk=Object.keys(G.arch).filter(l=>G.arch[l].length);g[0]=b?b.i/5:0;g[1]=b&&!b.up?1:0;g[2]=G.runes/3;g[3]=G.broke?1:0;g[4]=mk.reduce((s,l)=>s+G.arch[l].length,0)/6;g[5]=a?dist(me.loc,a)/10:0;g[6]=dist(me.loc,'pont')/10;g[7]=b&&b.i===4?1:0;g[8]=b?(b.i/5)**3:0;g[9]=mk.length?Math.min(...mk.map(l=>dist(me.loc,l)))/10:1;g[10]=b&&b.i===4&&G.runes>=3?1:0;g[11]=me.decisive?1:0}
 if(SC===1){g[0]=G.lairs.length/6;g[1]=s.lair/5;g[2]=s.maj/8;g[3]=Math.max(...G.players.map(q=>q.stars))/7;g[4]=me.stars/7;g[5]=Math.min(...Object.values(G.rec).map(r=>r.length))/8;g[6]=me.lairs.length/3}
 return[...f,...g,...Array.from({length:24},(_,i)=>HKS[i]===me.hero?1:0)]} // 24 places : de la marge pour les héros à venir
// utilité d'une fin de partie : perdre tous ensemble = 0 ; gagner compte plus que l'écart de gloire
function utility(i){if(G.over&&G.over.lost)return 0;const R=ranking(),me=R.find(r=>r.i===i),b=R.find(r=>r.i!==i);return .3+.5*(R[0].i===i?1:0)+.2*Math.min(1,Math.max(0,(me.s.total-b.s.total+12)/24))}
function judge(i){if(G.over)return utility(i);const N=typeof NETW!=='undefined'&&NETW[SC],p=G.players[i];if(!N)return(pubScore(p)+score(p).sec+p.stars*.8+p.hp*.3)/60;
 const x=feat(p);let a=x;for(let k=0;k<N.length;k++){const{w,b}=N[k],o=new Array(b.length);for(let j=0;j<b.length;j++){let s=b[j];const r=w[j];for(let q=0;q<r.length;q++)s+=r[q]*a[q];o[j]=k<N.length-1?(s>0?s:0):s}a=o}return a[0]}
/* ---------- chercher le meilleur tour ---------- */
function simTurn(snap,z,left=1){const me=JSON.parse(snap);G=me;const i=G.cur;unknown(P());NZ=mkNZ(z);SIMQ=[];SIMQ.left=left;let k=0;
 while(!SIMQ.end&&!G.over&&k++<500){const f=SIMQ.shift();if(f){f();continue}if(G.phase==='main')aiAct();else break}
 return judge(i)}
function aiSearch(L){const keep=G,kl=G.log,kt=G.tel;G.log=[];delete G.tel;const snap=JSON.stringify(G);G.log=kl;G.tel=kt;const kz=NZ,kq=SIMQ;let R=[];
 try{const seeds=[0];if(AIPLAN&&AIPLAN.z)seeds.push(AIPLAN.z);while(seeds.length<L.n)seeds.push(1+Math.floor(Math.random()*2147483646));
  R=seeds.map(z=>({z,t:simTurn(snap,z),n:1}));
  const mean=r=>r.t/r.n,add=(r,m)=>{for(let q=0;q<m;q++){r.t+=simTurn(snap,r.z);r.n++}};
  let c=R.sort((a,b)=>mean(b)-mean(a)).slice(0,L.top*3);c.forEach(r=>add(r,2));c=c.sort((a,b)=>mean(b)-mean(a)).slice(0,L.top);c.forEach(r=>add(r,L.m));R=c.sort((a,b)=>mean(b)-mean(a))}
 finally{G=keep;NZ=kz;SIMQ=kq}
 return R[0]}
// le plan vaut pour le tour ; on cherche à nouveau dès qu'une carte inconnue arrive en main
function aiThink(){const L=AIL[AILV];if(!L)return;const p=P(),id=G.round+':'+G.cur;if(!AIPLAN||AIPLAN.id!==id)AIPLAN={id,z:0,seen:null};
 if(!AIPLAN.seen||p.hand.some(c=>!AIPLAN.seen.includes(c.u))){const r=aiSearch(AIPLAN.seen?{...L,n:Math.ceil(L.n/2)}:L);AIPLAN.z=r.z;AIPLAN.seen=p.hand.map(c=>c.u);NZ=mkNZ(r.z);if(G.turn)G.turn.aiN=0}}
// un choix de l'IA en attente bloque l'étape suivante : jamais 2 suites en parallèle
let aiWait=0;const aiChoose=(b,ms)=>{aiWait++;const g=G;setTimeout(()=>{aiWait=0;if(!G||G!==g&&!NET.on)return;b.f();if(!aiWait)scheduleAI()},ms)};
function aiStep(){if(aiWait||!G||G.over||!P().ai||G.phase!=='main')return;aiThink();aiAct()}
function scheduleAI(){clearTimeout(aiTimer);if(!aiWait&&G&&!G.over&&P().ai&&drives()&&G.phase==='main'&&!$('modal').classList.contains('open'))aiTimer=setTimeout(aiStep,AIDELAY)}
