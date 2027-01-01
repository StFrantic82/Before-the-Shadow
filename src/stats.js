/* ================= statistiques : parties enregistrées, simulations entre IA, analyse des decks héros ================= */
const GLK=['epr','leg','cards','tro','naz','chief','troll','lair','enc','sec','maj','mrk','sets','cor'];
// styles de jeu : la source de gloire où le héros dépasse le plus la moyenne du scénario
const STY={rec:s=>s.cards,hunt:s=>s.tro+s.naz+s.chief+s.troll+s.lair,deed:s=>s.epr+s.leg,trav:s=>s.enc+s.sec,lead:s=>s.maj+s.mrk+s.sets};
const gv=s=>Object.fromEntries(GLK.map(k=>[k,(s&&s[k])||0]));
const styMean=sc=>typeof REFS!=='undefined'&&REFS[sc]&&REFS[sc].b;
function styleOf(sc,s){const v=gv(s),B=styMean(sc);let best='deed',m=-99;for(const k in STY){if(k==='lead'&&sc===4)continue;const x=STY[k](v),b=B&&B[k]||[4,3];const z=(x-b[0])/Math.max(.8,b[1]);if(z>m){m=z;best=k}}return best}
// cartes jouées pendant la partie : [mouvement, icônes, effet]
function tel(p,k,mode){if(!G.tel)return;const u=G.tel[G.players.indexOf(p)];if(!u)return;(u[k]=u[k]||[0,0,0])['mie'.indexOf(mode)]++}
function mkRec(){const R=ranking(),lost=!!G.over.lost;return{d:Date.now(),sc:G.sc,r:G.round,lost,w:lost?-1:R[0].i,p:G.players.map((p,i)=>{const s=R.find(x=>x.i===i).s,q={};for(const k of GLK)if(s[k])q[k]=s[k];
 const own=[...p.hand,...p.deck,...p.discard,...p.played,...(p.perm||[])].map(c=>c.k).filter(k=>CARDS[k]&&!CARDS[k].hero&&k!=='cor');
 const o={h:p.hero,n:p.name,t:s.total,s:q,u:(G.tel||[])[i]||{},rc:[...new Set(own)]};if(p.ai)o.ai=1;if(p.abs)o.x=p.abs;return o})}}
/* agrégats : même format pour vos parties, vos simulations et la référence */
const H0=()=>({n:0,ok:0,w:0,g:0,bn:0,s:{},st:{},c:{},x:{}});
function aggAdd(S,r){S.n=(S.n||0)+1;if(!r.lost)S.ok=(S.ok||0)+1;S.r=(S.r||0)+r.r;const N=S.np=S.np||{},q=N[r.p.length]=N[r.p.length]||[0,0];q[0]++;if(!r.lost)q[1]++;S.h=S.h||{};
 r.p.forEach((p,i)=>{const H=S.h[p.h]=S.h[p.h]||H0(),w=r.w===i?1:0;H.n++;if(!r.lost)H.ok++;H.w+=w;H.g+=p.t;
  if(p.x){const a=H.x[p.x]=H.x[p.x]||[0,0,0];a[0]++;a[1]+=p.t;a[2]+=w}
  if(!p.s)return;H.bn++;for(const k in p.s)H.s[k]=(H.s[k]||0)+p.s[k];
  const t=H.st[styleOf(r.sc,p.s)]=H.st[styleOf(r.sc,p.s)]||[0,0,0];t[0]++;t[1]+=p.t;t[2]+=w;
  const C=k=>H.c[k]=H.c[k]||[0,0,0,0,0,0];for(const k in p.u){if(k==='cor')continue;const c=C(k);for(let j=0;j<3;j++)c[j]+=p.u[k][j]}
  for(const k of new Set([...(p.rc||[]),...Object.keys(p.u).filter(k=>k!=='cor')])){const c=C(k);c[3]++;c[4]+=p.t;c[5]+=w}})}
const addA=(a,b)=>{for(const k in b){if(!a[k])a[k]=b[k].map(()=>0);b[k].forEach((v,i)=>a[k][i]+=v)}};
function aggMerge(L){const S={n:0,ok:0,r:0,np:{},h:{}};for(const A of L){if(!A)continue;S.n+=A.n||0;S.ok+=A.ok||0;S.r+=A.r||0;addA(S.np,A.np||{});for(const h in A.h||{}){const H=S.h[h]=S.h[h]||H0(),B=A.h[h];for(const k of ['n','ok','w','g','bn'])H[k]+=B[k];for(const k in B.s)H.s[k]=(H.s[k]||0)+B.s[k];addA(H.st,B.st);addA(H.c,B.c);addA(H.x,B.x)}}return S}
/* ---------- simulateur : des parties entières entre IA, par petites tranches pour ne pas figer la page ---------- */
let SIMJ=null;
function simStep(J){const c=J.c;if(!G){SIMQ=[];SIMQ.left=1e9;AIPLAN=null;NZ=null;J.k=0;const rest=shuffle(HKS.filter(h=>!c.hs.includes(h))),hs=shuffle([...c.hs,...rest].slice(0,c.np));newGame(hs.map(h=>({hero:h,name:'',ai:true})));
  // test des cartes : chaque héros joue sans 1 carte de son deck, tirée au hasard
  if(c.x)for(const p of G.players){const all=[...p.deck,...p.hand].filter(k=>CARDS[k.k].hero),o=all[Math.floor(Math.random()*all.length)];if(!o)continue;p.abs=o.k;const n=p.hand.length;p.deck=p.deck.filter(k=>k!==o);p.hand=p.hand.filter(k=>k!==o);if(p.hand.length<n)draw(p,1)}
  return}
 const f=SIMQ.shift();let bad=0;if(f)f();else if(!G.over&&G.phase==='main'&&J.k++<6000){aiThink();aiAct()}else bad=1;
 if(G.over||bad||G.round>90){if(G.over){aggAdd(J.S,mkRec());J.n++}else J.bad=(J.bad||0)+1;G=null;if(J.bad>50)J.n=c.n}}
function simSlice(J,ms){const o=[G,SC,AIPLAN,NZ,SIMQ,AILV,NET.on,tutoPending];try{NET.on=false;tutoPending=false;if(SC!==J.c.sc)setScen(J.c.sc);[G,AIPLAN,NZ,SIMQ]=J.st||[null,null,null,null];AILV=J.c.lv;const t=Date.now();while(J.n<J.c.n&&Date.now()-t<ms)simStep(J);J.st=[G,AIPLAN,NZ,SIMQ]}
 finally{[G,,AIPLAN,NZ,SIMQ,AILV,NET.on,tutoPending]=o;if(SC!==o[1])setScen(o[1])}}
