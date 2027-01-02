/* ================= affichage du matériel propre des héros ================= */
Object.assign(ARTK,{saruman_h:['wizard','hero'],saruman_crebain:['bird','evt'],saruman_crafts:['woodcut','men'],saruman_palantir:['eye','evt'],saruman_ringcraft:['ring','rum'],saruman_staff:['wizard','dep'],saruman_fire:['fire','men'],saruman_voice:['song','evt'],saruman_colours:['mirror','evt'],saruman_lore:['scroll','evt'],saruman_gift:['chest','hero'],saruman_road:['road','evt'],saruman_white:['tower','dep'],
 boromir_h:['shield','hero'],boromir_denethor:['hall','dep'],boromir_osgiliath:['tower','men'],boromir_guards:['spear','dep'],boromir_knights:['banner','gal'],boromir_horn:['song','hero'],boromir_shield:['shield','dep'],boromir_belt:['gem','rum'],boromir_tempt:['ring','hero'],boromir_gondor:['banner','hero'],boromir_road:['road','dep'],boromir_repent:['star','dep'],
 bilbo_h:['pipe','hero'],bilbo_bofur:['dwarf','dep'],bilbo_gaffer:['woodcut','dep'],bilbo_ori:['scroll','gal'],bilbo_sting:['dagger','dep'],bilbo_ring:['ring','dep'],bilbo_mithril:['shield','gal'],bilbo_book:['scroll','dep'],bilbo_oldmap:['path','dep'],bilbo_riddles:['gollum','evt'],bilbo_back:['road','dep'],bilbo_luck:['chest','evt'],
 galadriel_h:['star','hero'],galadriel_rumil:['bow','gal'],galadriel_maidens:['gem','gal'],galadriel_weavers:['cloak','gal'],galadriel_nenya:['ring','gal'],galadriel_boat:['boat','gal'],galadriel_earth:['forest','gal'],galadriel_harp:['harp','gal'],galadriel_vision:['mirror','gal'],galadriel_song:['song','gal'],galadriel_refused:['ring','hero'],galadriel_stream:['path','gal']});
for(const k in ARTK)if(!ARTMAP[k])ARTMAP[k]=ARTK[k];
const SYH=h=>HEROES[h].sym;
const axeTok=(n,s=30,y='axe')=>Array.from({length:3},(_,i)=>`<i class="axt ${i<n?'':'no'}" style="width:${s}px;height:${s}px">${i<n?`<svg viewBox="0 0 512 512" width="${s*.66}" height="${s*.66}"><path d="${SYMP[y][0].slice(1)}" fill="currentColor"/></svg>`:''}</i>`).join('');
function spellCard(i,off){const s=SPELLS[i],n=s.n[LI()];return `<div class="shcard ty-sp ${off?'spoff':''}"><div class="art sart">${art(s.k,n)}</div><div class="tt" style="font-size:${tsz(n,0,16,132)}px">${esc(n)}</div>${fxBox(spellTx(s),'p')}${foot(X0().spW,SYMG,'#3f5f7a')}</div>`}
const X0=()=>HX(),SYMG='hat';
const pTok=on=>`<i class="axt ${on?'':'no'}" style="width:24px;height:24px">${on?'✦':''}</i>`;
// haut du plateau : l'encoche « En jeu » et la zone du Pouvoir
function topStrip(p,human){const X=HX(),on=human&&G&&G.phase==='main'&&G.players[G.cur]===p,t=G&&G.turn||{used:{}},g=GEAR[p.hero],B=(id,l,ok=1)=>on?`<button data-g="${id}" ${ok?'':'disabled'}>${emo(esc(l))}</button>`:'',tx=a=>emo(esc(a[LI()]));
 const inj=(p.perm||[])[0],not=(l,c,x='')=>`<div class="tno ${c?'on':''}">${c?`<b>${esc(c)}</b>`:`<em>${esc(l)}</em>`}${x}</div>`;let z='';
 if(g){if(g.k==='tok')z=`<div class="grow">${axeTok(p.axe||0,26,p.hero==='gimli'?'axe':'ent')}${p.hero==='gimli'?B('axe','−1 : +1 ⚔️',p.axe):B('axe','−1 : +1 ⚔️',p.axe)+B('wst','−1 : +1 🥾',p.axe).replace('🥾',boot('',18))}</div>`;
  if(g.k==='spl')z=`<div class="tns">${SPELLS.map((_,i)=>not(X.spW+' '+(i+1),'',p.sp&&!p.sp[i]?`<small style="display:block">${esc(X.used)}</small>`:'')).join('')}</div>`;
  if(g.k==='two')z=`<div class="pws4">${g.sp.map((s,i)=>`<div class="psp ${p.side===null||i===(p.side?1:0)?'':'off'}">${pTok(p.side!==null&&i===(p.side?1:0))}<span><b>${esc(s.n[LI()])}</b>${tx(s.t)}</span></div>`).join('')}</div>`;
  if(g.k==='cou')z=`<div class="tns">${[0,1,2].map(i=>{const c=(p.cou||[])[i];return not(typL('char'),c&&CARDS[c.k].n,c?`<span class="cgo">${['C','I','S'].map(k=>B('k'+k+c.u,{C:'⚔️',I:'👑',S:'📜'}[k])).join('')}</span>`:'')}).join('')}</div>`;
  if(g.k==='tem')z=`<div class="tns">${not('Corruption',p.tem?CN('cor'):'',`<span class="cgo">${B('tem',X.temB,!p.tem)}</span>`)}</div>`;
  if(g.k==='mir')z=`<div class="tns">${not(SHN(),p.mir?SN(p.mir):'')}</div>`;}
 const nr=g&&['spl','cou','tem','mir'].includes(g.k);
 return {n:`<div class="tnr ${g?g.k:''}"><div class="tn0">${not(X.inP,inj&&CARDS[inj.k].n)}</div>${nr?z.replace('class="tns"','class="tns tn1"'):''}</div>`,w:g?`<div class="pwz ${g.k}"><div class="pwh"><b>${esc(tx(g.n))}</b> ${g.k==='two'&&p.hero==='eowyn'?B('flip',X.flip,!t.used.flip):''}</div>${nr?'':z}<p>${tx(g.r)}</p></div>`:''}}
// blason du héros : le même symbole que sur ses cartes
const emblem=(h,z=34)=>{const s=SYMP[SYH(h)],c=s&&s[0];return `<i class="embl" style="width:${z}px;height:${z}px">${c?c[0]==='@'?`<svg viewBox="0 0 512 512" width="${z*.66}" height="${z*.66}"><path d="${c.slice(1)}" fill="currentColor"/></svg>`:`<svg viewBox="-11 -11 22 22" width="${z*.72}" height="${z*.72}"><path d="${c}" fill="${s[1]}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`:SYH(h)}</i>`};
const typL=t=>({char:['Personnage','Character','Personaggio']})[t][LI()],SHN=()=>['Carte Ombre','Shadow card','Carta Ombra'][LI()];
// au-dessus du plateau, contre les encoches : la carte en jeu et la carte du Miroir
function gearHTML(p,human){const X=HX(),on=human&&G.phase==='main'&&G.cur===G.players.indexOf(p),o=[];
 for(const c of p.perm||[])o.push(`<div class="cw">${cardHTML(c,'')}${CARDS[c.k].out&&on?`<button data-g="o${c.u}">${esc(X.outB)}</button>`:''}</div>`);
 if(p.mir)o.push(`<div class="cw"><div class="smc sm8">${shadowCardHTML(p.mir)}</div></div>`);
 if(p.sp)p.sp.forEach((v,i)=>o.push(`<div class="cw"><div class="smc sm8">${spellCard(i,!v)}</div>${on?`<button data-g="s${i}" ${v?'':'disabled'}>${esc(v?X.cast:X.used)}</button>`:''}</div>`));
 return o.length?`<div class="gear"><div class="gbox"><div class="cards">${o.join('')}</div></div></div>`:''}
function wireGear(){document.querySelectorAll('#me [data-g]').forEach(b=>b.onclick=()=>{const k=b.dataset.g;if(k==='axe')useAxe();else if(k==='tem')tempt();else if(k==='wst')wrathStep();else if(k[0]==='k')useCouncil(+k.slice(2),k[1]);else if(k==='flip')flipCard();else if(k[0]==='s')castSpell(+k.slice(1));else permOut(+k.slice(1))})}
