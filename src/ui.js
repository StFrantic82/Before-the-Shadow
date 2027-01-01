/* ================= interface v2 ================= */
const ART2={aragorn_h:'h_aragorn',gandalf_h:'h_gandalf',legolas_h:'h_legolas',gimli_h:'h_gimli',eowyn_h:'eowyn_h'};
const ARTK={aragorn_halbarad:['ranger','dep'],aragorn_twins:['bow','dep'],aragorn_friends:['inn','dep'],aragorn_sword:['sword','dep'],aragorn_evenstar:['gem','dep'],aragorn_barahir:['ring','dep'],aragorn_narsil:['sword','hero'],aragorn_athelas:['lembas','gal'],aragorn_path:['road','dep'],aragorn_trail:['tracks','dep'],aragorn_watch:['campfire','evt'],aragorn_foresight:['scroll','dep'],aragorn_false:['tracks','evt'],
 gandalf_radagast:['bird','rum'],gandalf_bilbo:['pipe','dep'],gandalf_gwaihir:['bird','gal'],gandalf_glamdring:['sword','hero'],gandalf_narya:['fire','dep'],gandalf_staff:['wizard','dep'],gandalf_leaf:['pipe','dep'],gandalf_fireworks:['fire','evt'],gandalf_pilgrim:['road','dep'],gandalf_secretfire:['fire','hero'],gandalf_counsel:['scroll','gal'],gandalf_archives:['scroll','dep'],
 legolas_thranduil:['hall','elf'],legolas_archers:['bow','elf'],legolas_scouts:['forest','elf'],legolas_galion:['wine','elf'],legolas_bow:['bow','dep'],legolas_knives:['dagger','dep'],legolas_cloak:['cloak','gal'],legolas_wine:['wine','dep'],legolas_gems:['gem','elf'],legolas_light:['path','elf'],legolas_hunt:['web','elf'],legolas_feast:['mead','elf'],legolas_longshot:['bow','evt'],
 eowyn_h:['banner','hero'],eowyn_riders:['banner','beo'],eowyn_theoden:['hall','beo'],eowyn_merry:['dagger','beo'],eowyn_hama:['shield','beo'],eowyn_windfola:['road','beo'],eowyn_shield:['shield','dep'],eowyn_swordr:['sword','beo'],eowyn_horn:['banner','dep'],eowyn_simbel:['star','gal'],eowyn_dernhelm:['cloak','dep'],eowyn_grima:['eye','evt'],eowyn_noman:['sword','hero'],eowyn_courage:['fire','beo'],
 gimli_gloin:['gem','dep'],gimli_dain:['axe','hero'],gimli_warriors:['axe','beo'],gimli_balin:['scroll','dep'],gimli_ravens:['bird','dep'],gimli_axe:['axe','dep'],gimli_mail:['shield','dep'],gimli_gold:['chest','rum'],gimli_map:['scroll','dep'],gimli_stand:['axe','men'],gimli_stubborn:['shield','hero'],gimli_baruk:['banner','hero'],gimli_march:['peaks','dep'],
 beo1:['bear','beo'],beo2:['woodcut','beo'],beo3:['shield','beo'],beo4:['banner','beo'],beo5:['road','beo'],beo6:['mead','beo'],beo7:['hall','beo'],beo8:['hall','beo'],
 elf1:['forest','elf'],elf2:['spear','elf'],elf3:['door','elf'],elf4:['bow','elf'],elf5:['lantern','elf'],elf6:['wine','elf'],elf7:['cloak','elf'],elf8:['boat','elf'],
 gal1:['blade','gal'],gal2:['star','gal'],gal3:['bow','gal'],gal4:['mirror','gal'],gal5:['cloak','gal'],gal6:['watchtree','gal'],gal7:['lembas','gal'],gal8:['path','gal']};
for(const k in ARTK)if(!ARTMAP[k])ARTMAP[k]=ARTK[k];
const cart=(k,l)=>art(ART2[k]&&IMG[ART2[k]]?ART2[k]:k,l);
const icons=a=>a.length?a.map(k=>ic(k)).join(''):'';
function boot(n,s=36){return `<svg class="boot" viewBox="0 0 40 40" width="${s}" height="${s}" role="img" aria-label="${esc(T().move)} ${n}"><path d="M7 4H26V18C27 22 31 23.5 35 25.5C38 27 38.5 29.5 38.5 33H7C5 24 8 16 7 4Z" fill="#7a4a22" stroke="#2b1a0c" stroke-width="1.8" stroke-linejoin="round"/><path d="M5.5 2.5H27.5V8H5.5Z" fill="#b98545" stroke="#2b1a0c" stroke-width="1.6" stroke-linejoin="round"/><path d="M6 33H38.8V36.8H19L17.5 35.5L16 37.5H6Z" fill="#2b1a0c"/><path d="M27 20.5L30 18.8M29.5 23L32.5 21.3" stroke="#e3b466" stroke-width="1.6" stroke-linecap="round"/><text x="16.5" y="27.5" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="20" font-weight="700" fill="#fff8e6" stroke="#2b1a0c" stroke-width="3" paint-order="stroke">${n}</text></svg>`}
// gabarit commun : gloire (étoiles) en haut à droite, coût en haut à gauche, symbole du paquet en bas à droite
const glo=n=>n?`<span class="cgl ${n<0?'neg':''}" role="img" aria-label="${n} ${T().gloryW}">${n<0?'−':''}${'★'.repeat(Math.abs(n))}</span>`:'';
const SYMP={eye:['M-9 0C-5 -6 5 -6 9 0C5 6 -5 6 -9 0Z M0 -3A3 3 0 1 1 0 3A3 3 0 1 1 0 -3Z','none'],peak:['M-10 7L-3 -7L1 -1L4 -5L10 7Z M-5 -3L-3 -7L-1 -3','none'],moon:['M3 -8A8 8 0 1 0 8 4A7 7 0 0 1 3 -8Z','currentColor']};
const foot=(type,s,col)=>`<div class="cft" style="--sc:${col}"><span>${esc(type)}</span><span class="sym" aria-hidden="true">${SYMP[s]&&SYMP[s][0][0]==='@'?`<svg viewBox="0 0 512 512" width="18" height="18"><path d="${SYMP[s][0].slice(1)}" fill="currentColor"/></svg>`:SYMP[s]?`<svg viewBox="-11 -11 22 22" width="16" height="16"><path d="${SYMP[s][0]}" fill="${SYMP[s][1]}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`:s}</span></div>`;
// taille du texte selon sa longueur : pas de grand vide sous un effet court
const fit=h=>{const n=h.replace(/<(img|svg)[^>]*>/g,'##').replace(/<[^>]+>/g,'').length;return n<42?'fx1':n<80?'fx2':n<104?'fx3':n<122?'fx4':'fx5'};
const fxBox=(h,tag='div')=>`<${tag} class="fx ${fit(h)}"><span>${h||'<i class="orn">❦</i>'}</span></${tag}>`;
// citation facultative en bas de la carte : QUOTES[clé]=[fr,en,it]
const QUOTES={};const quote=k=>QUOTES[k]?`<i class="qt">${esc(QUOTES[k][LI()])}</i>`:'';
function cardHTML(c,btns){if(btns)return `<div class="cw">${cardHTML(c,'')}${btns}</div>`;const D=CARDS[c.k];const cls=D.ty==='hero'?'hero':c.k==='cor'?'cor':'';const X=T();
 const [s0,sc]=D.hero?[HEROES[D.hero].sym,'#6b4b27']:D.d?[RECSYM[D.d],'#2f5f8f']:['eye','#7a3f8a'];
 return `<div class="card ${cls} ${D.cost!=null?'hasc':''}"><div class="art">${cart(c.k,D.n)}</div><div class="abar"><span class="mv" title="${X.move}">${boot(D.m,34)}</span>${D.i.length?`<span class="aic">${icons(D.i)}</span>`:''}</div>${D.cost!=null?`<span class="ccost" role="img" aria-label="${X.cost} ${D.cost}"><b>${D.cost}</b>${ic('I',17)}</span>`:''}${glo(c.k==='cor'?-1:D.gl||0)}<div class="t"><div class="n">${esc(D.n)}</div></div>${fxBox((c.k==='cor'?'':fxText(c.k))+quote(c.k))}${foot(TYPENAME[D.ty][LI()],s0,sc)}</div>`}

function evPic(n,x,y){const a={2:'<path d="M0 -7L5 1H2L6 6H1V8H-1V6H-6L-2 1H-5Z" fill="#b98ad0"/>',4:'<path d="M-6 7C-6 -1 -4 -7 0 -7C4 -7 6 -1 6 7L3 5L0 7L-3 5Z" fill="#e8d6a0"/><path d="M-2.4 -1H-.8M.8 -1H2.4" stroke="#8e2a2a" stroke-width="1.6"/>',6:'<path d="M-5 -6L5 5M5 -6L-5 5M-6 3L-3 6M6 3L3 6" stroke="#f1d58b" stroke-width="1.8" stroke-linecap="round"/>',8:'<path d="M-7 0C-4 -5 4 -5 7 0C4 5 -4 5 -7 0Z" fill="#e0752a"/><path d="M0 -3.6C1.4 -1 1.4 1 0 3.6C-1.4 1 -1.4 -1 0 -3.6Z" fill="#1d1017"/>'}[n];return `<g transform="translate(${x} ${y})">${a}</g>`}
const evI=n=>`<svg viewBox="-12 -12 24 24" width="26" height="26"><circle r="11" fill="#3a1e24" stroke="#e2b33a" stroke-width="1.8"/>${evPic(n,0,0)}</svg>`;
// jeton Corruption : il porte son remède
const corTok=(x,y)=>`<g data-tip="${esc(esc(T().corTok))}"><circle cx="${x}" cy="${y}" r="15" fill="#5b2a66" stroke="#e6c8f0" stroke-width="1.8"/><image href="${ICIMG.S}" x="${x-13}" y="${y-6.5}" width="13" height="13"/><image href="${ICIMG.S}" x="${x}" y="${y-6.5}" width="13" height="13"/></g>`;
function playedHTML(c){const X=T();return `<div class="cw">${cardHTML(c,'')}<span class="pm">${c.m==='m'?X.mvt:c.m==='e'?X.effect:X.icons}</span></div>`}
function renderMap(){const p=P(),human=mine(p);
 const reach=human&&G.phase==='main'?Object.keys(reachable().best):[];
 let s=`<svg viewBox="0 0 1000 650" role="img" aria-label="${esc(T().map)}">`+mapBG();
 for(const l of G.corrupt)if(!isDot(l))s+=`<circle cx="${LOCS[l].x}" cy="${LOCS[l].y}" r="78" fill="url(#corr)"/>`;
 for(const[a,b]of EDGES){const riv=(a==='lorien'&&b==='dolguldur');s+=`<path d="${curve(a,b).d}" fill="none" stroke="${riv?'#4f7f9c':'#5a3d1e'}" stroke-width="${riv?3.5:3}" stroke-dasharray="${riv?'10 7':'1.5 7'}" stroke-linecap="round" opacity=".85"/>`}
 const badges=(l,x,y)=>{let out='',k=0;const mk=(fill,label,txt)=>{out+=`<g data-tip="${esc(esc(label))}"><circle cx="${x+k*18}" cy="${y}" r="8.5" fill="${fill}" stroke="#fff" stroke-width="1.5"/><text x="${x+k*18}" y="${y+3.5}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">${txt}</text></g>`;k++};
  const c=cubesAt(l);if(c.r)mk('#b0302a',`${T().orc} ×${c.r}`,c.r);if(c.b)mk('#1b1b1b',`${T().blk} ×${c.b}`,c.b);
  const nz=G.naz.filter(x=>x===l).length;if(nz)mk('#3a1e3a','Nazgûl ×'+nz,nz>1?'N'+nz:'N');if(G.chief===l)mk('#6b1010',T().fightChief,'C');if(G.trolls.includes(l))mk('#5a4630',SN(TROLLK()),SC===1?'G':'T');
  for(const t of G.threats.filter(t=>t.loc===l&&!THSLOT[l]))mk('#b8892a',`${SN(t.k)} : ${plain(SHTX[t.k][LI()])}`,'!');
  if(SC===4&&l==='dolguldur')mk('#7a1f6b',`${T().ritual} ${G.rit}/${ritMax()}`,'R'+G.rit);return out};
 s+=slotFrames()+(SC!==4?endPanel():assPanel());
 for(const l in LOCS){const L=LOCS[l];if(!L.dot)continue;const r=reach.includes(l);
  s+=`<g class="loc" data-l="${l}" data-tipf="loc:${l}" tabindex="0" role="button" aria-label="${esc(LN(l))}">${r?`<circle cx="${L.x}" cy="${L.y}" r="11" fill="none" stroke="#e2b33a" stroke-width="3"/>`:''}<circle cx="${L.x}" cy="${L.y}" r="9" fill="transparent"/><circle cx="${L.x}" cy="${L.y}" r="5.5" fill="#1d1710" stroke="#e6d4a6" stroke-width="1.5"/></g>`+badges(l,L.x-10,L.y-17)+(SCD[SC]?dotTokens(l,L):'');
  G.players.forEach((pl,i)=>{if(pl.loc===l)s+=`<circle cx="${L.x+9+i*13}" cy="${L.y+12}" r="7" fill="${pc(pl)}" stroke="${i===G.cur?'#fff':'#2b2418'}" stroke-width="${i===G.cur?2.5:1.5}"/>`})}
 for(const l in LOCS){const L=LOCS[l];if(L.dot)continue;const cor=G.corrupt.includes(l),r=reach.includes(l),nm=LN(l);
  const dark=L.t==='foyer',pt=L.ty[0],col=cor?'#9b59b6':TCOL[pt],sub=[L.ty.map(TN).join(' · '),RECLOC[l]?RECSYM[RECLOC[l]]:''].filter(Boolean).join(' · ');
  const lw=Math.max(nm.length*6.6,sub.length*5.4)+16,ly=L.y+23;
  s+=`<g class="loc" data-l="${l}" data-tipf="loc:${l}" tabindex="0" role="button" aria-label="${esc(nm)}">`+(r?`<circle cx="${L.x}" cy="${L.y}" r="27" fill="#e2b33a" opacity=".35"/><circle cx="${L.x}" cy="${L.y}" r="27" fill="none" stroke="#e2b33a" stroke-width="3"/>`:'')+
   `<g transform="translate(${L.x} ${L.y})"><path d="${SHAPE[L.cat==='base'?'sanctuaire':L.t]}" fill="${dark?'#3a1e24':'#f7f0de'}" stroke="${col}" stroke-width="3.2" ${cor?'stroke-dasharray="5 3"':''}/><path d="${PICTO[pt]}" fill="${dark?'#e8a0a0':'none'}" stroke="${dark?'#e8a0a0':col}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" transform="scale(.95)"/></g>`+L.ty.slice(1).map((t,i)=>`<g transform="translate(${L.x+21} ${L.y-17+i*15})" data-tip="${esc(esc(TN(t)))}"><circle r="7" fill="#f7f0de" stroke="${TCOL[t]}" stroke-width="1.4"/><path d="${PICTO[t]}" transform="scale(.48)" fill="none" stroke="${TCOL[t]}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></g>`).join('')+
   `<rect x="${L.x-lw/2}" y="${ly}" width="${lw}" height="29" rx="4" fill="#f7f0de" fill-opacity=".93" stroke="${col}" stroke-width="1.2"/><text x="${L.x}" y="${ly+12}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="10.5" fill="#2b2418">${esc(nm)}</text><text x="${L.x}" y="${ly+24}" text-anchor="middle" font-size="9" fill="${col}">${esc(sub)}</text></g>`+(cor&&!dark?corTok(L.cat==='fort'?L.x:L.x+(SLEFT(l)?33:-33),L.y+(L.cat==='fort'?10:8)):'')+(G.lairs||[]).filter(r=>r.l===l).map(()=>lairTok(L.x+(SLEFT(l)?1:-1)*(cor?64:40),L.y+5)).join('')+(SCD[SC]?scenTokens(l,L):'')+badges(l,L.x-22,L.y-22);
  {const ms=G.players.map((q,i)=>[q,q.mk[l]||0]).filter(a=>a[1]);ms.forEach(([q,n],i)=>{const x=l==='thranduil'?(i<2?L.x-lw/2+4+i*18:L.x+lw/2-19-(i-2)*18):L.x-ms.length*9+i*18+1,y=ly+25;s+=`<g data-tip="${esc(esc(q.name+' : '+dn(n)))}"><rect x="${x}" y="${y}" width="15" height="15" rx="2.5" fill="${pc(q)}" stroke="#2b2418" stroke-width="1.5"/><text x="${x+7.5}" y="${y+11.5}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff" stroke="#2b2418" stroke-width="2" paint-order="stroke">${n}</text></g>`})}
  G.players.forEach((pl,i)=>{if(pl.loc===l)s+=`<circle data-tip="${esc(esc(pl.name))}" cx="${L.x+(G.players.filter((q,j)=>q.loc===l&&j<i).length-(G.players.filter(q=>q.loc===l).length-1)/2)*17}" cy="${L.y-38}" r="8" fill="${pc(pl)}" stroke="${i===G.cur?'#fff':'#2b2418'}" stroke-width="${i===G.cur?3:1.5}"/>`})}
 if(SC===4){const mx=ritMax(),x=942,top=66,bot=548,st=(bot-top)/mx,w=40,X=T();
  s+=`<g data-tip="${esc('<b>'+esc(X.ritual)+' '+G.rit+'/'+mx+'</b><br>'+esc(X.scenTx))}"><rect x="${x-6}" y="${top-38}" width="${w+12}" height="${bot-top+50}" rx="8" fill="#f7f0de" fill-opacity=".9" stroke="#5a3d1e" stroke-width="2"/><text x="${x+w/2}" y="${top-20}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="10" fill="#5a1f4e">${esc(X.ritual.toUpperCase())}</text>`;
  for(let i=0;i<mx;i++){const y=bot-(i+1)*st+3,on=i<G.rit,last=i===mx-1;s+=`<rect x="${x}" y="${y}" width="${w}" height="${st-6}" rx="5" fill="${on?'#7a1f6b':'#fffaf0'}" stroke="${last?'#b0302a':'#8b6a3e'}" stroke-width="${last?3:1.5}"/><text x="${x+w/2-(RITEV.includes(i+1)?9:0)}" y="${y+(st-6)/2+4}" text-anchor="middle" font-size="12" font-weight="700" fill="${on?'#fff':'#5a3d1e'}">${last?'☠':i+1}</text>`;if(RITEV.includes(i+1)){const dead=G.ev.includes(i+1);s+=`<g data-tip="${esc('<b>'+esc(X.ev[evk(i+1)][0])+'</b><br>'+esc(X.ev[evk(i+1)][1]))}" opacity="${dead?.35:1}"><circle cx="${x+w-5}" cy="${y+(st-6)/2}" r="11" fill="#3a1e24" stroke="#e2b33a" stroke-width="1.8"/>${evPic(evk(i+1),x+w-5,y+(st-6)/2)}</g>`}}
  s+='</g>'}
 s+='</svg>';
 $('map').innerHTML=`<div class="row" style="justify-content:space-between"><h3>${T().map}</h3><span class="note">${T().mapNote}</span></div>`+`<div class="mapwrap">${s}${recSlots()}${thrSlots()}</div>${pileBar()}`;
 fitSlots();
 $('map').querySelectorAll('.loc').forEach(g=>{const go=()=>{const l=g.dataset.l;if(reach.includes(l)&&l!==P().loc)travel(l);else if(!isDot(l)){G.sel=l;renderHere()}};g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}})}

const RSLOT={beorn:{x:242,y:97,pop:'right',v:'top'},thranduil:{x:692,y:37,pop:'left',v:'top'},lorien:{x:42,y:481,pop:'right',v:'bottom'}},BOARDMM=[760,494],CARDMM=[56,87],SLW=CARDMM[0]/BOARDMM[0]*1000,SLH=CARDMM[1]/BOARDMM[1]*650;
// cartes Ombre : 44 × 68 mm, pour pouvoir les poser sur le plateau à côté d'un lieu
const SHMM=[44,68],SHW=SHMM[0]/BOARDMM[0]*1000,SHH=SHMM[1]/BOARDMM[1]*650,THSLOT={carrock:[88,32],gue:[58,202],route:[408,222],dolguldur:[288,507],beorn:[384,122],sentier:[564,52],thranduil:[834,62],monts:[724,212],rhosgobel:[424,352],iris:[246,332],lorien:[184,506],bourg:[654,372],etroits:[654,507]},SLEFT=l=>THSLOT[l]&&THSLOT[l][0]<LOCS[l].x,ASS={x:738,y:474,w:188,h:104};
// scénario 1 : marqueur de Repaire (générique, face cachée) et conditions de fin imprimées
const lairTok=(x,y)=>`<g data-tip="${esc(esc(T().lair+' · '+T().lairS))}"><rect x="${x-11}" y="${y-11}" width="22" height="22" rx="5" fill="#4a3a2a" stroke="#f0d58a" stroke-width="2"/><text x="${x}" y="${y+5.5}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="15" fill="#f0d58a">?</text></g>`;
function endPanel(){const X=T(),{x,y,w,h}=ASS;return `<g data-tip="${esc(esc(X.scenTx))}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#f7f0de" fill-opacity=".94" stroke="#3d5a36" stroke-width="2"/><text x="${x+w/2}" y="${y+16}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="11" fill="#2f4a29">${esc((G.last?X.lastT:X.endT).toUpperCase())}</text>`+(X.endsP||X.ends).map((e,i)=>`<g><rect x="${x+8}" y="${y+23+i*20}" width="${w-16}" height="17" rx="4" fill="${G.last===i+1?'#f4dc92':'#fffaf0'}" stroke="#8b6a3e"/><text x="${x+16}" y="${y+35+i*20}" font-size="9.5" fill="#2b2418">${esc(e)}</text></g>`).join('')+'</g>'}
// emplacement imprimé d'une petite carte à côté de chaque lieu
function assPanel(){const X=T(),{x,y,w,h}=ASS,tx=X.assP;let s=`<g data-tip="${esc(esc(X.scenTx))}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#f7f0de" fill-opacity=".92" stroke="#3d5a36" stroke-width="2"/><text x="${x+w/2}" y="${y+15}" text-anchor="middle" font-family="Cinzel" font-weight="700" font-size="11" fill="#2f4a29">${esc(X.assault.toUpperCase())}</text>`;
 STEPCOST.forEach((c,i)=>{const yy=y+25+i*25,done=G.step>i,cur=G.open&&G.step===i;s+=`<rect x="${x+6}" y="${yy}" width="${w-12}" height="21" rx="4" fill="${done?'#cfe0c4':cur?'#f4dc92':'#fffaf0'}" stroke="#8b6a3e" stroke-width="${cur?2:1}"/><text x="${x+12}" y="${yy+14}" font-family="Cinzel" font-weight="700" font-size="10" fill="#2f4a29">${done?'✓':['I','II','III'][i]}</text><text x="${x+30}" y="${yy+14}" font-size="9" fill="#2b2418">${esc(tx[i])}</text>`+c.split('').map((k,j)=>`<image href="${ICIMG[k]}" x="${x+w-10-(c.length-j)*14}" y="${yy+4}" width="13" height="13"/>`).join('')});return s+'</g>'}
function slotFrames(){return Object.keys(THSLOT).map(l=>{const[x,y]=THSLOT[l],d=l==='dolguldur',c=d?'#e8a0a0':'#4a3518';return `<g><rect x="${x}" y="${y}" width="${SHW}" height="${SHH}" rx="4" fill="${d?'#3a1e24':'#f7f0de'}" fill-opacity="${d?.55:.62}" stroke="${c}" stroke-width="1.3" stroke-dasharray="4 3"/><path transform="translate(${x+SHW/2} ${y+SHH/2}) scale(1.15)" d="${PICTO[d?'foyer':LOCS[l].ty[0]]}" fill="none" stroke="${c}" stroke-opacity=".45" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g>`}).join('')}
function encCardHTML(k){const E=ENC[k];return `<div class="shcard ty-enc"><div class="art sart">${art(E.a,E.n[LI()])}</div><div class="tt">${esc(E.n[LI()])}</div><div class="ty">${esc(LN(E.loc))} · ${E.c.split('').map(c=>ic(c,20)).join('')}</div>${fxBox(emo(esc(E.tx[LI()]))+quote(k),'p')}${foot(T().encW,SYMK(E.sc||4),'#3f6b3a')}</div>`}
function thrSlots(){return [...G.threats.filter(t=>t.loc&&THSLOT[t.loc]).map(t=>[t.loc,shadowCardHTML(t.k),SN(t.k),'#b8892a']),...G.encOn.map(k=>[ENC[k].loc,encCardHTML(k),ENC[k].n[LI()],'#3f6b3a'])].map(([l,c,n,col])=>{const[x,y]=THSLOT[l];return `<div class="mslot shs pop-${x>500?'left':'right'} v-${y>330?'bottom':'top'}" style="left:${x/10}%;top:${y/6.5}%;width:${SHW/10}%;height:${SHH/6.5}%;--fc:${col}" tabindex="0" aria-label="${esc(n+' · '+LN(l))}"><div class="sc">${c}</div><div class="pop">${c}</div></div>`}).join('')}
function miniCard(c){const D=CARDS[c.k];return `<div class="mini"><div class="mart">${cart(c.k,D.n)}</div><div class="mn">${esc(D.n)}</div><div class="mc">${Array(D.cost).fill(ic('I',8)).join('')}${D.gl?`<span class="mg">★${D.gl}</span>`:''}</div></div>`}
function recLeaders(){return Object.keys(RSLOT).map(l=>{const S=RSLOT[l],L=LOCS[l];const cx=Math.min(Math.max(L.x,S.x),S.x+SLW),cy=Math.min(Math.max(L.y,S.y),S.y+SLH);return `<line x1="${cx}" y1="${cy}" x2="${L.x}" y2="${L.y}" stroke="${TCOL.forteresse}" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round" opacity=".8"/>`}).join('')}
function fitSlots(){const w=$('map').querySelector('.mapwrap');if(w)$('map').style.setProperty('--z',(w.clientWidth*SLW/1000/160).toFixed(4))}
addEventListener('resize',()=>{if(G)fitSlots()});
function recSlots(){return Object.keys(RECLOC).map(l=>{const d=RECLOC[l],deck=G.rec[d],S=RSLOT[l];return `<div class="mslot pop-${S.pop} v-${S.v}" style="left:${S.x/10}%;top:${S.y/6.5}%;width:${SLW/10}%;height:${SLH/6.5}%;--fc:${TCOL.forteresse}" tabindex="0" aria-label="${esc(RECNAME[d][LI()]+' · '+LN(l))}">${deck.length?`<div class="sc">${cardHTML(deck[0],'')}</div><div class="pop">${cardHTML(deck[0],'')}</div>`:'<div class="mempty">—</div>'}</div>`}).join('')}
// à côté du plateau central : pioches, défausse, Corruption, Menaces sans lieu et Menaces résolues
function pileBar(){const X=T(),it=(lab,n,face,pop,sh,col)=>`<div class="pit"><div class="mslot ${sh?'shs ':''}pop-right v-bottom" style="--fc:${col}" tabindex="0" aria-label="${esc(lab+(n==null?'':' · '+n))}">${face?`<div class="sc">${face}</div>`:'<div class="mempty">—</div>'}${pop?`<div class="pop">${pop}</div>`:''}</div><b>${esc(lab)}</b>${n==null?'':`<em>${n}</em>`}</div>`;
 const d=G.shDiscard[G.shDiscard.length-1],r=G.thrRes[G.thrRes.length-1],cor=cardHTML({k:'cor',u:0},''),sc=k=>k?shadowCardHTML(k):'';
 return `<div class="pilebar">${it(['Deck Ombre','Shadow deck','Mazzo Ombra'][LI()],G.shadow.length,G.shadow.length?'<div class="card back sh pile"></div>':'','',1,'#3a2040')}${it(['Défausse Ombre','Shadow discard','Scarti Ombra'][LI()],G.shDiscard.length,sc(d),sc(d),1,'#3a2040')}${it(['Rencontres','Encounters','Incontri'][LI()],G.enc.length,G.enc.length?'<div class="card back en pile"></div>':'','',1,'#3f6b3a')}${it(X.resT,SC!==4?G.thrRes.length:`${G.thrRes.length}/${thrNeed()}`,sc(r),sc(r),1,'#b8892a')}${G.threats.filter(t=>!t.loc).map(t=>it(X.sideT,null,sc(t.k),sc(t.k),1,'#c0504d')).join('')}${it(['Corruption','Corruption','Corruzione'][LI()],null,cor,cor,0,'#5b2a66')}</div>`}
function recRow(){const X=T();return `<div class="recrow">${Object.keys(RECLOC).map(l=>{const d=RECLOC[l],deck=G.rec[d];return `<div class="recslot"><div class="rech">${RECSYM[d]} <b>${esc(RECNAME[d][LI()])}</b><br><span class="note">${esc(LN(l))} · ${deck.length} ${esc(X.cardsW)}</span></div>${deck.length?cardHTML(deck[0],''):`<p class="note">—</p>`}</div>`}).join('')}</div>`}
function locInfo(l){const X=T(),out=[];const c=cubesAt(l);
 if((G.lairs||[]).some(r=>r.l===l))out.push(`<p><b>${esc(X.lair)}</b> · ${LAIRCOST.map(k=>ic(k,15)).join('')}</p>`);
 if(c.r)out.push(`<p>🟥 ${c.r} ${esc(X.orcsW)}</p>`);if(c.b)out.push(`<p>⬛ ${c.b} ${esc(X.blkW)}</p>`);
 const nz=G.naz.filter(x=>x===l).length;if(nz)out.push(`<p>Nazgûl ×${nz} · ${esc(X.nazSub)}</p>`);if(G.chief===l)out.push(`<p><b>${esc(X.fightChief)}</b> · ${esc(X.chiefSub)}</p>`);if(G.trolls.includes(l))out.push(`<p><b>${esc(SN(TROLLK()))}</b> · ${esc(X.trollSub)}</p>`);
 for(const t of G.threats.filter(t=>t.loc===l))out.push(`<div class="shmini">${shadowCardHTML(t.k)}</div>`);
 for(const k of G.encOn)if(ENC[k].loc===l)out.push(`<div class="shmini">${encCardHTML(k)}</div>`);
 if(RECLOC[l]){const d=G.rec[RECLOC[l]];if(d.length)out.push(`<p>${esc(X.tip.recruit)} : ${esc(RECNAME[RECLOC[l]][LI()])} (${d.length}) · ${esc(X.tip.top)}</p>`+cardHTML(d[0],''))}
 return out.join('')}
function renderHere(){const p=P(),l=G.sel&&G.sel!==p.loc?G.sel:p.loc,L=LOCS[l],X=T();
 const typ=L.dot?TN('etape'):L.ty.map(TN).join(' · ');
 if(l!==p.loc){$('here').innerHTML=`<div class="row" style="justify-content:space-between"><h3>${esc(LN(l))}</h3><button id="back">${X.back}</button></div><p class="note">${esc(typ)}${G.corrupt.includes(l)?' · '+esc(X.tip.corrupt):''}</p>${locInfo(l)||`<p class="note">${X.nothing}</p>`}`;$('back').onclick=()=>{G.sel=null;renderHere()};return}
 const A=G.phase==='main'?actions():[],human=mine(p);
 $('here').innerHTML=`<h3>${X.here} : ${esc(LN(l))}</h3><p class="note">${esc(typ)}${!L.dot?' · '+esc(X.tip.cats[L.cat]):''}${G.corrupt.includes(l)&&!L.dot?`<br><b style="color:#7a3a8a">${esc(X.tip.corrupt)}</b>`:''}${foesAt(l)?`<br><b style="color:#8e2a2a">${esc(X.tip.blocked)}</b>`:''}</p>${locInfo(l)}
 <div>${A.length?A.map(a=>{const cst=a.cost.length?a.cost.map(k=>k==='CS'?ic('C')+'/'+ic('S'):ic(k)).join(''):'0';
  if(a.grp){if(a!==A.find(x=>x.grp))return '';const g=A.filter(x=>x.grp);return `<div class="act">${actI('he',34)}<div><b>${esc(X.healA)}</b><small>${esc(g.some(x=>x.key==='clean')?X.healC:X.healT)}</small></div>${human?`<div class="grp">${g.map(x=>`<button data-a="${x.key}" ${x.ok?'class="pri"':'disabled'}>${esc(x.lab)} ${x.cost.map(k=>ic(k)).join('')}</button>`).join('')}</div>`:''}</div>`}
  return `<div class="act">${actI(actKind(a.key),34)}<div><b>${emo(esc(a.lab))}</b><small>${emo(esc(a.sub))}</small><small>${X.cost} ${cst}</small></div>${human?`<button data-a="${esc(a.key)}" ${a.ok?'class="pri"':'disabled'}>${X.pay}</button>`:''}</div>`}).join(''):`<p class="note">${X.noAct}</p>`}</div>`;
 $('here').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>doAction(b.dataset.a))}
function trackHTML(){const X=T(),mx=ritMax();if(SCD[SC])return scenTrack();
 if(SC===1){const b=Math.max(...G.players.map(p=>p.stars)),sp=(c,x)=>`<span style="width:auto;padding:0 8px;margin-left:6px;border-color:${c}" data-tip="${esc(esc(X.scenTx))}">${esc(x)}</span>`;return sp('#7a1f6b',`${X.lairs} ${6-G.lairs.length}/6`)+sp('#8b6a3e',`${X.cub} ${b}/${S1CUB}`)+(G.last?sp('#c0504d',X.lastT):'')+G.threats.filter(t=>!t.loc).map(t=>sp('#c0504d',SN(t.k))).join('')}
 let h=`<span style="width:auto;padding:0 8px;border-color:#7a1f6b" data-tip="${esc(esc(X.scenTx))}">${esc(X.ritual)} ${G.rit}/${mx}</span>`;
 h+=`<span style="width:auto;padding:0 8px;margin-left:8px;border-color:${G.open?'#6a9a5b':'#8b6a3e'}" data-tip="${esc(esc(X.scenTx))}">${X.assault} : ${G.open?fmt(X.openS,{n:G.step}):X.closed+` (${G.thrRes.length}/${thrNeed()})`}</span>`;
 h+=`<span style="width:auto;padding:0 8px;margin-left:6px">${X.nazL} ${G.naz.length}/${nazMax()}</span>`;
 for(const t of G.threats.filter(t=>!t.loc))h+=`<span style="width:auto;padding:0 8px;margin-left:6px;border-color:#c0504d" data-tip="${esc('<b>'+esc(SN(t.k))+'</b><br>'+esc(plain(SHTX[t.k][LI()])))}">${esc(SN(t.k))}</span>`;
 return h}
const cubI=(col,s=12)=>`<i class="dc" style="background:${col};width:${s}px;height:${s}px"></i>`;
// icônes d'action, distinctes des icônes de cartes
const ACTP={mv:['#6b4b27','<path d="M-5 -8H2V1C3 4 8 4 8 8H-6C-7 3 -4 -2 -5 -8Z" fill="#f4e3b8"/>'],fi:['#8e2a2a','<path d="M-6 -7L6 5M6 -7L-6 5M-7 3L-3 7M7 3L3 7" stroke="#f4e3b8" stroke-width="2.2" stroke-linecap="round" fill="none"/>'],re:['#2f5f8a','<path d="M-3.5 -7.5A3.3 3.3 0 1 1 -3.51 -7.5ZM-9 7C-9 0 2 0 2 7Z" fill="#f4e3b8"/><path d="M6 -6V2M2 -2H10" stroke="#f4e3b8" stroke-width="2.2" stroke-linecap="round"/>'],he:['#6a3a8a','<path d="M0 8C-10 1 -8.5 -7 -3.5 -7C-1.5 -7 0 -5 0 -4C0 -5 1.5 -7 3.5 -7C8.5 -7 10 1 0 8Z" fill="#f4e3b8"/><path d="M0 -3V4M-3.5 .5H3.5" stroke="#6a3a8a" stroke-width="2"/>'],rs:['#8a5f14','<path d="M-6 -8H6V8H-6Z" fill="#f4e3b8"/><path d="M-3 -4H3M-3 -1H3M-3 4L-1 6L3.5 1.5" stroke="#8a5f14" stroke-width="1.7" fill="none" stroke-linecap="round"/>'],sc:['#3a1e24','<path d="M-9 0C-5 -6.5 5 -6.5 9 0C5 6.5 -5 6.5 -9 0Z" fill="#e0752a"/><path d="M0 -4.5C2 -1.5 2 1.5 0 4.5C-2 1.5 -2 -1.5 0 -4.5Z" fill="#1d1017"/>']};
const AKS=['mv','fi','re','he','rs','sc'];
const actI=(k,s=26)=>`<svg class="acti" viewBox="-13 -13 26 26" width="${s}" height="${s}" aria-hidden="true"><rect x="-12" y="-12" width="24" height="24" rx="6" fill="${ACTP[k][0]}" stroke="#2b1a0c" stroke-width="1.4"/><g transform="scale(.95)">${ACTP[k][1]}</g></svg>`;
const actKind=k=>/^f[rbnct]:/.test(k)?'fi':/^(rec|free):/.test(k)?'re':/^(heal|pur|clean)$/.test(k)?'he':/^(thr:|enc:|per$)/.test(k)?'rs':'sc';
function tracksHTML(p){const X=T(),col=pc(p);return `<div class="hb">${['voy','end','her'].map(k=>`<div class="hbt"><b class="lore">${esc(trk(p,k))}</b>${[2,1,0].map(i=>{const base=i?cubNeed(i-1):0,left=Math.max(0,Math.min(CUBN[i],cubNeed(i)-Math.max(p.cu[k],base))),on=p.tr[k]>i,bk=boardKey(p.hero,k,i),sc=bk&&SCOREF[bk];return `<div class="hbs ${on?'on':p.tr[k]===i?'nx':''} ${sc?'scr':''}"><span>${sc?'★ ':''}${emo(esc(boardTx(p.hero,k,i)))}</span><div class="cbs">${on?'✓':cubI(col).repeat(left)}${!on&&left<CUBN[i]?'<i class="dc empty"></i>'.repeat(CUBN[i]-left):''}${sc?`<em>${scoreCap(p,bk)}/4</em>`:''}</div></div>`}).join('')}</div>`).join('')}</div>`}
function trophyHTML(p){const X=T();let left=p.trophies;return `<div class="trz"><b>${X.trz} · ${p.trophies}</b><div>${HEROES[p.hero].lots.map((n,i)=>{const f=Math.max(0,Math.min(n,left));left-=n;return `<span class="lot ${f===n?'on':''}">${'<i class="cube r"></i>'.repeat(f)}${'<i class="cube no"></i>'.repeat(n-f)}<em>★${i+1}</em></span>`}).join('')}${p.naz?`<span class="lot on"><i class="nz">N</i>×${p.naz} <em>★${p.naz*2}</em></span>`:''}${p.troll?`<span class="lot on"><i class="nz">T</i>×${p.troll} <em>★${p.troll*2}</em></span>`:''}${(p.lairs||[]).map(n=>`<span class="lot on"><i class="nz">${n}</i> <em>★${LAIRG(n)}</em></span>`).join('')}${p.chief?`<span class="lot on"><i class="nz">C</i> <em>★3</em></span>`:''}${SCD[SC]?scenLots(p):''}</div></div>`}
function actsHTML(p){const X=T(),A=G.phase==='main'&&mine(p)?actions():[],on={};A.forEach(a=>{if(a.ok)on[actKind(a.key)]=1});if(mpLeft()>0&&mine(p))on.mv=1;return `<div class="akr">${AKS.map((k,i)=>`<div class="ak ${on[k]?'on':''}" data-tip="${esc(actTip(i))}">${actI(k,20)}<span><b>${esc(X.ak[i])}</b> ${emo(esc(X.akd[i])).replace('🥾',boot('',14)).replace(/(<img[^>]*>)(<img[^>]*>)( :|:)?/g,'<span style="white-space:nowrap">$1$2$3</span>')}</span></div>`).join('')}</div>`}
function actTip(i){const r=T().sum.acts[i];return `<b>${esc(r[0])}</b><br>${esc(r[1])}<br>${esc(r[3])}`}
// piste de vie : un cœur par point de Vie, couvert par un jeton Blessure quand il est perdu ; cœur pointillé = bonus à débloquer
function lifeHTML(p){const X=T(),m=maxHp(p),h=Math.max(0,p.hp),ex=EPR[p.hero].includes('life')&&!hasB(p,'life');return `<div class="lifet" data-tip="${esc(X.tip.life)}"><b>${esc(X.hpL)}</b>${Array.from({length:m},(_,i)=>i<h?'<i class="lh">♥</i>':'<i class="lh wd">✕</i>').join('')}${ex?'<i class="lh no">+1</i>':''}</div>`}
function playerBoard(p,human){const X=T(),top=p.discard[p.discard.length-1];
 return `<div class="pboard" style="--hc:${pc(p)}"><div class="nch l"><span>${X.deckN} <em>· ${p.deck.length}</em></span></div>
 <div class="pcore">${lifeHTML(p)}${tracksHTML(p)}${trophyHTML(p)}${actsHTML(p)}${encsHTML(p)}</div>
 <div class="nch r" ${top?'tabindex="0"':''}><span>${X.discard} <em>· ${p.discard.length}</em></span>${top?`<div class="pop">${cardHTML(top,'')}</div>`:''}</div></div>`}
// encoches du bas : on y glisse les Rencontres résolues
function encsHTML(p){const X=T(),n=p.enc.length;return `<div class="encs"><b>${esc(X.encM)}</b>${ENCGL.map((g,i)=>{const k=p.enc[i],more=i===3&&n>4?` +${n-4}`:'';return `<div class="nen ${k?'on':''}"${k?` data-tip="${esc('<b>'+esc(ENC[k].n[LI()])+'</b><br>'+esc(plain(ENC[k].tx[LI()])))}"`:''}><em>★${g}</em><span>${k?esc(ENC[k].n[LI()])+more:''}</span></div>`}).join('')}</div>`}
function scoreTable(){const X=T(),R=ranking();const rows=[['sB','epr'],['sF','leg'],['sT','tro'],['sN','naz'],['sC','chief'],['sTr','troll'],['sCa','cards'],['sEn','enc'],...(SC===1?[['sLair','lair'],['sMaj','maj']]:SC===2?[['sMrk','mrk']]:SC===3?[['sSet','sets']]:[]),['sS','sec'],['sCo','cor']].filter(r=>SC===4||!(SC===1?['naz','chief']:['chief']).includes(r[1]));
 return `<table class="sc"><tr><th></th>${R.map(r=>`<th>${esc(r.p.name)}</th>`).join('')}</tr>${rows.map(([lab,k])=>`<tr><td>${esc(X[lab])}</td>${R.map(r=>`<td>${k==='cor'?'−':''}${r.s[k]}</td>`).join('')}</tr>`).join('')}<tr><td><b>${X.sTot}</b></td>${R.map(r=>`<td><b>${r.s.total}</b></td>`).join('')}</tr></table>`}
function render(){if(!G)return;const X=T();checkLast();$('ttl').textContent='Before the Shadow · '+X.scenT;
 netSync();
 if(G.over)recStat();
 $('track').innerHTML=trackHTML();
 $('scores').innerHTML=G.players.map((p,i)=>`<span data-tip="${esc(`${esc(HEROES[p.hero].n)} · ${dn(p.stars)} · ${X.trophies} ${p.trophies} · ${X.hpL} ${Math.max(0,p.hp)}/${maxHp(p)} · ${esc(LN(p.loc))} · ${X.cors} ${corruptCount(p)}`)}"><span class="dot" style="background:${pc(p)}"></span> ${i===G.cur?'<b>':''}${esc(p.name)}${p.ai?`<span class="aibadge">${X.ai}</span>`:''}${i===G.eye?`<span class="eye" data-tip="${esc(X.eyeTip)}" aria-label="${esc(X.eyeTip)}">👁</span>`:''} ${cubI(pc(p),11)}${p.stars} · 🟥${p.trophies}${i===G.cur?'</b>':''}</span>`).join('')+`<span>${X.round} ${G.round} · ${X.shDeck} ${G.shadow.length}</span>`+netBar();
 renderMap();
 const p=P(),t=G.turn;
 if(G.over){const lost=G.over.lost,R=ranking(),w=R[0].p;
  $('me').innerHTML=`<h2>${X.over}</h2><p>${esc(lost?X.L.lost:X.L.won)}</p><p><b>${lost?X.lostM:fmt(X.winBy,{p:esc(w.name)})}</b></p>${lost?'':`<h3>${X.score}</h3>${scoreTable()}`}<button class="pri" id="again">${X.newGame}</button>`;
  $('again').onclick=()=>{if(NET.on)netLeave();location.hash='';location.reload()};$('here').hidden=true;$('handbox').hidden=true;$('turn').hidden=true;renderLog();return}
 $('here').hidden=false;$('handbox').hidden=false;
 const H=HEROES[p.hero],human=mine(p),S=SECRETS.find(s=>s.k===p.secret);
 $('me').innerHTML=`<div class="who"><span class="dot" style="background:${pc(p)}"></span><div><h2>${esc(p.name)}${p.ai?`<span class="aibadge">${X.ai}</span>`:''}</h2><div class="note">${esc(H.n)}, ${esc(H.ti[LI()])} · ${X.cors} ${corruptCount(p)}</div></div></div>
 ${playerBoard(p,human)}
 <p class="note">${X.perA} : ${PERSO[p.hero].map((m,i)=>`${i<p.per?'✓':'○'} ${esc(m.n[LI()])} (${tyI(m.t==='fort'?'forteresse':m.t)} · ${m.c.split('').map(k=>ic(k,13)).join('')})`).join(' → ')}<br>${X.secret} : ${human?`<b>${esc(S.n[LI()])}</b> (${S.g} ${X.gloryW}) · ${emo(esc(S.tx[LI()]))}`:X.secretHid}</p>`;
 $('turn').hidden=false;$('turn').innerHTML=`${p.ai&&G.phase==='main'?`<p id="think">${X.think}</p>`:!human?`<p id="think">${esc(fmt(NX().plays,{p:p.name}))}</p>`:''}<div class="pool"><span data-tip="${esc(X.tip.move)}">${boot(mpLeft(),32)}</span>${['C','I','S'].map(k=>`<span>${ic(k)} ${t.pool[k]}</span>`).join('')}${t.rp.big?`<span>+${t.rp.big} ${ic('C')} Nazgûl/chef</span>`:''}${t.rp.orc?`<span>+${t.rp.orc} ${ic('C')} orques</span>`:''}${t.rp.adj?`<span>+${t.rp.adj} ${ic('C')} ↔</span>`:''}<span data-tip="${esc(X.tip.roles.V)}">${ic('V')} ${vig(p)}</span><span>${ic('R')} ${t.pool.R+t.pool.Rc}</span><span data-tip="${esc(T().tip.roles.R)}">${ic("R",14)} → ${t.rings}</span>${human?`<button class="pri" id="end" ${G.phase!=='main'?'disabled':''}>${X.endTurn}</button>`:''}</div>`;
 if(human)$('end').onclick=endTurn;
 renderHere();
 const me=NET.on?G.players[NET.seat]:G.players.find(x=>!x.ai)||p;
 const faceH=q=>q.face.length?`<h3 style="margin-top:10px">${X.faceDown} : ${q.face.length}</h3><div class="cards">${q.face.map(()=>'<div class="card back sh" aria-hidden="true"></div>').join('')}</div>`:'';
 if(!human){$('handbox').innerHTML=`<h3>${X.hidden}</h3><p class="note">${fmt(X.handOf,{p:esc(p.name),n:p.hand.length})}</p><div class="cards">${p.hand.map(()=>'<div class="card back" aria-hidden="true"></div>').join('')}</div>${p.played.length?`<h3 style="margin-top:10px">${X.played}</h3><div class="cards">${p.played.map(playedHTML).join('')}</div>`:''}${faceH(me)}<h3 style="margin-top:10px">${X.hand}</h3><div class="cards">${me.hand.map(c=>cardHTML(c,'')).join('')}</div>`;
  renderLog();showChrome();scheduleAI();return}
 $('handbox').innerHTML=`<h3>${X.hand} (${p.hand.length}/${handSize(p)})</h3><p class="note">${emo(X.oneUse)}</p>
 <div class="cards">${p.hand.map(c=>{const D=CARDS[c.k];return cardHTML(c,G.phase==='main'?`<div class="b"><button data-p="${c.u}" data-m="m" ${D.m?'':'disabled'}>${boot(D.m,24)}</button><button data-p="${c.u}" data-m="i" ${D.i.some(k=>k!=='V')?'':'disabled'}>${X.icons}</button>${D.e.length?`<button data-p="${c.u}" data-m="e">${X.effect}</button>`:''}</div>`:'')}).join('')}</div>
 ${p.played.length?`<h3 style="margin-top:10px">${X.played}</h3><div class="cards">${p.played.map(playedHTML).join('')}</div>`:''}${faceH(p)}`;
 $('handbox').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>play(+b.dataset.p,b.dataset.m));
 renderLog();showChrome();if(tutoPending&&G.phase==='main'){tutoPending=false;learn(0)}scheduleAI()}
function showChrome(){const X=T();$('helpbtn').hidden=false;$('homebtn').hidden=false;$('homebtn').textContent='⌂ '+X.home}
function renderLog(){$('log').innerHTML=G.log.slice(0,80).map(x=>`<p>${emo(esc(x))}</p>`).join('')}
function modal(title,html,opts,force){
 if(!force&&G&&P()&&P().ai&&!G.over){let b=opts[0];for(const o of opts)if((o.s??-1e9)>(b.s??-1e9))b=o;setTimeout(()=>{if(G)b.f()},AIDELAY);return}
 const co=opts.map((o,i)=>[o,i]).filter(([o])=>o.c),bo=opts.map((o,i)=>[o,i]).filter(([o])=>!o.c);
 $('mbody').innerHTML=`<h2>${esc(title)}</h2>${html}${co.length?`<div class="cards optcards">${co.map(([o,i])=>`<div class="optcard" data-o="${i}" tabindex="0" role="button" aria-label="${esc(o.l)}">${cardHTML(o.c,'')}<button class="pri" tabindex="-1">${esc(o.l)}</button></div>`).join('')}</div>`:''}<div class="opts">${bo.map(([o,i],j)=>`<button data-o="${i}" ${j===0&&!co.length?'class="pri"':''}>${emo(esc(o.l))}</button>`).join('')}</div>`;$('mbody').classList.toggle('wide',co.length>0||html.includes('shcard'));$('modal').classList.add('open');
 $('mbody').querySelectorAll('[data-o]').forEach(b=>{const go=()=>{$('modal').classList.remove('open');opts[+b.dataset.o].f()};b.onclick=go;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}}});($('mbody').querySelector('.optcard')||$('mbody').querySelector('button'))?.focus()}

/* ---------- infobulles ---------- */
function locTip(l){const X=T(),Y=X.tip,L=LOCS[l],p=P(),out=[];
 out.push(`<b>${esc(LN(l))}</b> · ${esc(L.dot?TN('etape'):L.ty.map(TN).join(' · '))}`);if(!L.dot)out.push(esc(Y.cats[L.cat]));
 if(foesAt(l))out.push(`<span style="color:#f0a9a6">${esc(Y.blocked)}</span>`);if(G.corrupt.includes(l)&&!L.dot)out.push(`<span style="color:#d9b3f0">${esc(Y.corrupt)}</span>`);
 const c=cubesAt(l);if(c.r)out.push(`${X.orc} ×${c.r}`);if(c.b)out.push(`${X.blk} ×${c.b}`);const nz=G.naz.filter(x=>x===l).length;if(nz)out.push('Nazgûl ×'+nz);if(G.chief===l)out.push(esc(X.fightChief));
 for(const t of G.threats.filter(t=>t.loc===l))out.push(`<b>${esc(SN(t.k))}</b> : ${esc(plain(SHTX[t.k][LI()]))}`);
 if(RECLOC[l]){const d=G.rec[RECLOC[l]];if(d.length)out.push(`${esc(Y.recruit)} : ${esc(RECNAME[RECLOC[l]][LI()])} · ${esc(Y.top)} ${esc(CARDS[d[0].k].n)} (${CARDS[d[0].k].cost} 👑)`)}
 if((G.lairs||[]).some(r=>r.l===l))out.push(`<b>${esc(X.lair)}</b> : ${LAIRCOST.map(k=>ic(k,14)).join('')}`);
 if(SC===4&&l==='dolguldur')out.push(`${X.ritual} ${G.rit}/${ritMax()}`);
 const hs=G.players.filter(q=>q.loc===l).map(q=>esc(q.name));if(hs.length)out.push(`${esc(Y.heroes)} : ${hs.join(', ')}`);
 const dmg=(c.r?1:0)+(c.b?1:0)+nz+(G.chief===l?2:0)+G.trolls.filter(x=>x===l).length*2;if(dmg)out.push(esc(fmt(Y.wound,{d:dmg})));
 if(!p.ai){if(l===p.loc)out.push(`<i>${esc(Y.here)}</i>`);else out.push(`<i>${esc(fmt(Y.far,{n:dist(p.loc,l)}))}</i>`)}
 return out.join('<br>')}
{const tip=$('tip');let cur=null;
 const place=e=>{const w=tip.offsetWidth,h=tip.offsetHeight;let x=e.clientX+14,y=e.clientY+16;if(x+w>innerWidth-6)x=e.clientX-w-14;if(y+h>innerHeight-6)y=e.clientY-h-12;tip.style.left=Math.max(6,x)+'px';tip.style.top=Math.max(6,y)+'px'};
 document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('[data-tip],[data-tipf]');if(!el){tip.style.display='none';cur=null;return}
  if(el===cur)return;cur=el;let h=el.dataset.tip;if(el.dataset.tipf&&G){const[kind,arg]=el.dataset.tipf.split(':');if(kind==='loc')h=locTip(arg)}
  if(!h){tip.style.display='none';return}tip.innerHTML=h;tip.style.display='block';place(e)});
 document.addEventListener('mousemove',e=>{if(tip.style.display==='block')place(e)});
 document.addEventListener('scroll',()=>{tip.style.display='none';cur=null},true)}

/* ---------- tutoriel ---------- */
let tutoPending=false;
function tuto(i){const box=$('tuto'),steps=T().tuto;document.querySelectorAll('.tuhl').forEach(e=>e.classList.remove('tuhl'));
 if(i<0||i>=steps.length){box.hidden=true;scheduleAI();return}
 const[sel,ti,tx]=steps[i],X=T(),el=sel&&$(sel.slice(1));
 box.innerHTML=`<h3>${esc(ti)} <span class="note">${i+1}/${steps.length}</span></h3><p>${emo(esc(tx))}</p><div class="row">${i>0?`<button id="tprev">${X.prev||'←'}</button>`:''}<button id="tquit">${X.quit||'×'}</button><button class="pri" id="tnext">${i<steps.length-1?(X.next||'→'):'OK'}</button></div>`;
 box.hidden=false;
 if(el){el.classList.add('tuhl');el.scrollIntoView({block:'nearest',behavior:'smooth'});
  setTimeout(()=>{const r=el.getBoundingClientRect(),bw=box.offsetWidth,bh=box.offsetHeight,W=innerWidth,H=innerHeight,cy=Math.min(Math.max(8,r.top+12),H-bh-8);let top,left;if(r.bottom+12+bh<=H-8){top=r.bottom+12;left=Math.min(Math.max(8,r.left),W-bw-8)}else if(r.top-bh-12>=8){top=r.top-bh-12;left=Math.min(Math.max(8,r.left),W-bw-8)}else if(r.right+12+bw<=W-8){left=r.right+12;top=cy}else if(r.left-bw-12>=8){left=r.left-bw-12;top=cy}else{top=8;left=Math.max(8,W-bw-8)}box.style.top=top+'px';box.style.left=left+'px'},350)}
 else{box.style.top=Math.max(8,(innerHeight-box.offsetHeight)/2)+'px';box.style.left=Math.max(8,(innerWidth-box.offsetWidth)/2)+'px'}
 $('tnext').onclick=()=>tuto(i+1);$('tquit').onclick=()=>tuto(-1);if($('tprev'))$('tprev').onclick=()=>tuto(i-1);$('tnext').focus()}

/* ---------- présentation illustrée des règles ---------- */
function locPic(t){if(t==='dot')return `<svg viewBox="-26 -26 52 52" width="46" height="46"><circle r="7" fill="#2b2418"/></svg>`;
 const dark=t==='foyer',col=TCOL[t];return `<svg viewBox="-27 -27 54 54" width="46" height="46"><path d="${SHAPE[t]}" fill="${dark?'#3a1e24':'#f7f0de'}" stroke="${col}" stroke-width="3.2"/><path d="${PICTO[t]}" fill="${dark?'#e8a0a0':'none'}" stroke="${dark?'#e8a0a0':col}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`}
function sumGoal(){const S=T().sum;return `<div class="lv-goal">${[['bad','☠',S.lose],['good','♛',S.win]].map(([c,s,x])=>`<div class="lg ${c}"><span class="gsy">${s}</span><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>${esc(x[2])}</small></div>`).join('')}</div><p class="note">${esc(S.more)}</p>`}
function sumActs(){const S=T().sum;return `<div class="tw"><table class="acts"><tr>${S.wh.map(x=>`<th>${esc(x)}</th>`).join('')}</tr>${S.acts.map(([n,w,c,r],i)=>`<tr><td class="an">${actI(AKS[i],26)}<b>${esc(n)}</b></td><td>${esc(w)}</td><td class="c">${c.split('').map(k=>k==='B'?boot('',26):k==='?'?'<span class="any">?</span>':ic(k,22)).join('')}</td><td>${emo(esc(r))}</td></tr>`).join('')}</table></div>`}
function sumGlory(){const S=T().sum;return `<table class="acts gl">${S.gl.map(([a,b])=>`<tr><td>${esc(a)}</td><td class="c"><b>${esc(b)}</b></td></tr>`).join('')}</table><p class="note">${esc(S.tie)}</p>`}
function learnVis(k){const V=T().learnV,X=T();
 if(k==='scen')return scenVis();
 if(k==='goal')return sumGoal();
 if(k==='acts')return sumActs();
 if(k==='card')return `<div class="lv-card"><div class="cwrap">${cardHTML({k:'aragorn_sword',u:0},'')}<span class="bd b1">1</span><span class="bd b2">2</span><span class="bd b3">3</span></div><ol class="leg">${V.card.map((x,i)=>`<li><span class="bd">${i+1}</span>${esc(x)}</li>`).join('')}</ol></div>`;
 if(k==='icons')return `<div class="lv-rows">${V.icons.map(([c,n,d])=>`<div class="lr">${ic(c,44)}<div><b>${esc(n)}</b><span>${emo(esc(d))}</span></div></div>`).join('')}</div>`;
 if(k==='map')return `<div class="lv-rows two">${V.map.map(([t,n,d])=>`<div class="lr">${locPic(t)}<div><b>${esc(n)}</b><span>${esc(d)}</span></div></div>`).join('')}</div><div class="lv-types">${['colonie','sanctuaire','passage','sauvage','foret','montagne','riviere','forteresse'].map(t=>`<span>${tyI(t,24)} ${esc(TN(t))}</span>`).join('')}</div><div class="lv-foes"><span><i class="cube r"></i><i class="cube r"></i> ${esc(V.foes[0])}</span><span><i class="cube b"></i> ${esc(V.foes[1])}</span><span><i class="nz">${SC===1?'?':'N'}</i> ${esc(V.foes[2])}</span></div>`;
 if(k==='deed'){const q=G.players.find(x=>!x.ai)||P(),col=pc(q),bx=(n,on,lab)=>`<div class="hbs ${on?'on':''}"><span>${esc(lab)}</span><div class="cbs">${on?'✓':cubI(col,15).repeat(n)}</div></div>`;return `<div class="lv-deed"><div class="hbt"><b class="lore">${esc(trk(q,'end'))}</b>${bx(2,0,X.prog.end2)}${bx(2,0,X.prog.end1)}${bx(0,1,X.prog.end0)}</div><div class="big">→ ${cubI(col,24)} →</div><div class="lloc">${locPic('sanctuaire')}<b>${esc(LN(SC===1?'aire':'rhosgobel'))}</b>${cubI(col,18)}</div></div>`}
 if(k==='end')return `<div class="lv-end">${V.end.map(([c,n,d],i)=>`<div class="st"><span class="num">${i+1}</span>${c==='discard'?'<span class="big">⤓</span>':c==='draw'?'<span class="big">⟳</span>':ic(c,40)}<b>${esc(n)}</b><span>${emo(esc(d))}</span></div>`).join('<span class="arr">›</span>')}</div>`;
 if(k==='shadow')return `<div class="lv-sh">${V.sh.map(([s,d])=>`<div><div class="shz">${shadowCardHTML(s)}</div><b>${esc(SHT[SH[s].t][LI()])}</b><span>${esc(d)}</span></div>`).join('')}</div>`;
 if(k==='glory')return sumGlory();
 return ''}
function scenVis(){if(SC===1)return scen1Vis();if(SCD[SC])return scen23Vis();const S=T().learnV.scen,mx=ritMax();
 return `<div class="lv-scen"><div class="sc-rit"><b>${esc(T().ritual)}</b><div class="rrow">${Array.from({length:mx},(_,i)=>`<i class="${i<G.rit?'on':''}${RITEV.includes(i+1)?' evc':''}">${i===mx-1?'☠':i+1}</i>`).join('')}</div><span>${emo(esc(S.rit))} ${esc(T().evT)}</span><div class="evs">${RITEV.map(n=>`<div>${evI(evk(n))}<div><b>${n}. ${esc(T().ev[evk(n)][0])}</b><small>${esc(T().ev[evk(n)][1])}</small></div></div>`).join('')}</div></div>
 <div class="sc-ass"><b>${esc(T().assault)}</b><span>${esc(S.ass)}</span><div class="srow">${S.steps.map((s,i)=>`<div class="stp"><span class="rn">${['I','II','III'][i]}</span>${locPic(i?'foyer':'forteresse')}<small>${esc(s)}</small><div class="cost">${STEPCOST[i].split('').map(k=>ic(k,22)).join('')}</div></div>`).join('<span class="arr">›</span>')}</div>
 <p class="note">${esc(fmt(S.open,{n:thrNeed()}))}</p><p><b>${esc(S.win)}</b></p></div></div>`}
function scen1Vis(){const X=T(),S=X.S,it=(i,t,x)=>`<div class="lr">${i}<div><b>${esc(t)}</b><span>${emo(esc(x))}</span></div></div>`,tk=`<svg viewBox="-16 -16 32 32" width="44" height="44">${lairTok(0,0)}</svg>`;
 return `<div class="lv-rows">${it(tk,S.l1,S.l1x)}<div style="display:flex;gap:3px;align-items:center;padding-left:56px;margin:-4px 0 4px">${LAIRCOST.map(k=>k==='?'?'<span class="any">?</span>':ic(k,24)).join('')}</div>${it(`<span style="display:inline-flex;gap:3px;width:44px;justify-content:center">${cubI('#2b6fd6',15)}${cubI('#2b6fd6',15)}</span>`,S.l2,S.l2x)}${it('<span style="display:inline-flex;gap:3px;width:44px;justify-content:center"><i class="cube r"></i><i class="cube b"></i></span>',S.l3,S.l3x)}</div><p><b>${esc(S.l4)}</b></p><ul class="lpts">${X.ends.map(e=>`<li>${esc(e)}</li>`).join('')}</ul><p class="note">${esc(X.endN)}</p>`}
function briefing(cb=beginTurn){if(!NET.on&&P().ai){return beginTurn()}const S=T().learnV.scen;
 $('mbody').innerHTML=`<div class="learn"><h2>${esc(S.t)}</h2><p class="lead">${esc(S.lead)}</p>${scenVis()}<div class="opts"><button id="lrules">${esc(PX().rules)}</button><button class="pri" id="lgo">${esc(T().ok)}</button></div></div>`;
 $('mbody').classList.add('wide');$('modal').classList.add('open');
 $('lgo').onclick=()=>{$('modal').classList.remove('open');cb()};$('lrules').onclick=()=>{$('modal').classList.remove('open');cb();learn(0)};$('lgo').focus()}
function learn(i){const L=T().learn,B=T().learnV.btn;if(i>=L.length){$('modal').classList.remove('open');return tuto(0)}
 let[k,ti,lead,pts]=L[i];if(k==='scen'){ti=T().learnV.scen.t;lead=T().learnV.scen.lead}
 $('mbody').innerHTML=`<div class="learn"><div class="lhead"><span class="note">${i+1} / ${L.length}</span><h2>${esc(ti)}</h2></div><p class="lead">${emo(lead)}</p>${learnVis(k)}${pts?`<ul class="lpts">${pts.map(x=>`<li>${emo(x)}</li>`).join('')}</ul>`:''}
 <div class="dots">${L.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
 <div class="opts"><button id="lskip">${esc(B[2])}</button>${i?`<button id="lprev">${esc(B[0])}</button>`:''}<button class="pri" id="lnext">${esc(i===L.length-1?B[3]:B[1])}</button></div></div>`;
 $('mbody').classList.add('wide');$('modal').classList.add('open');
 $('lnext').onclick=()=>learn(i+1);if($('lprev'))$('lprev').onclick=()=>learn(i-1);$('lskip').onclick=()=>{$('modal').classList.remove('open');scheduleAI()};$('lnext').focus()}
$('helpbtn').onclick=()=>{if(G&&!G.over)learn(0)};

/* ---------- accueil ---------- */
const FLAGS={fr:'<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#EF4135"/></svg>',
 en:'<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0 L60 40 M60 0 L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0 L60 40 M60 0 L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0 V40 M0 20 H60" stroke="#fff" stroke-width="12"/><path d="M30 0 V40 M0 20 H60" stroke="#C8102E" stroke-width="7"/></svg>',
 it:'<svg viewBox="0 0 3 2"><rect width="1" height="2" fill="#009246"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE2B37"/></svg>'};
const LNAME={fr:'Français',en:'English',it:'Italiano'};
const HK=Object.keys(HEROES);
let MYCOL=0;try{MYCOL=+localStorage.getItem('dg-col')||0}catch(e){}
const seatCol=i=>i===0?MYCOL:[0,1,2,3].filter(c=>c!==MYCOL)[i-1];
function paintCols(){const X=T();document.querySelectorAll('#seats .sw').forEach((s,i)=>{s.style.background=PCOL[seatCol(i+1)][0];s.title=PCOL[seatCol(i+1)][1][LI()]});
 $('cols').innerHTML=PCOL.map(([c,n],i)=>`<button class="col" data-c="${i}" style="--c:${c}" aria-pressed="${i===MYCOL}" aria-label="${esc(n[LI()])}" title="${esc(n[LI()])}"></button>`).join('');
 $('cols').querySelectorAll('button').forEach(b=>b.onclick=()=>{MYCOL=+b.dataset.c;try{localStorage.setItem('dg-col',MYCOL)}catch(e){}paintCols()})}
function seats(){const n=+$('np').value,X=T();
 $('seats').innerHTML=Array.from({length:n},(_,i)=>`<div class="row"><label for="h${i}">${i===0?X.you:X.ally+' '+i}</label><select id="h${i}">${HK.map((h,j)=>`<option value="${h}" ${j===i?'selected':''}>${HEROES[h].n}${HEROES[h].ext?' ('+X.ext+')':''}</option>`).join('')}</select>${i===0?`<input id="n0" placeholder="${X.name}" aria-label="${X.name}">`:`<i class="sw"></i><span class="aibadge">${X.ai}</span>`}</div>${i===0?`<div class="row"><label>${X.colL}</label><div id="cols" role="group" aria-label="${X.colL}"></div></div>`:''}`).join('');paintCols()}
function setupTexts(){const X=T();document.documentElement.lang=LANG;document.title=X.title;$('ttl').textContent='Before the Shadow';$('s_new').textContent=X.newGame;$('s_intro').textContent=introTx();$('s_cred').innerHTML=X.cred;$('frontis').innerHTML=`<img src="${FRONT}" alt="${esc(X.title)}">`;$('s_np').textContent=X.np;$('start').textContent=X.start;$('tutostart').textContent=X.tutoB;$('helpbtn').title=X.tutoB;$('homebtn').textContent='⌂ '+X.home;$('s_log').textContent=X.log;
 menuTexts();
 $('flags').innerHTML=Object.keys(FLAGS).map(k=>`<button data-lg="${k}" aria-pressed="${k===LANG}">${FLAGS[k]}${LNAME[k]}</button>`).join('');
 $('flags').querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{LANG=b.dataset.lg;try{localStorage.setItem('dg-lang',LANG)}catch(e){}setupTexts();seats();pickers()})}
$('np').onchange=seats;
// scénario choisi sur l'accueil
let SCSEL=1;try{SCSEL=localStorage.getItem('dg-sc')==='4'?4:1}catch(e){}
const introTx=()=>SCSEL===1?U1[LANG].intro1:U[LANG].intro;
const pickScen=n=>{SCSEL=n;try{localStorage.setItem('dg-sc',n)}catch(e){}$('s_intro').textContent=introTx();pickers()};
function pickers(){const X=T(),n=+$('np').value;$('npb').innerHTML=[2,3,4].map(k=>`<button data-n="${k}" aria-pressed="${k===n}">${k}</button>`).join('');$('npb').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('np').value=b.dataset.n;seats();pickers()});
 $('s_sc').textContent=X.scL;$('scb').innerHTML=SCN.map((s,i)=>`<button class="scb ${s.on?'':'soon'}" data-s="${i+1}" aria-pressed="${i+1===SCSEL}" ${s.on?'':'aria-disabled="true"'}><span class="sci">${s.i}</span><span class="scn"><b>${i+1}. ${esc(s.n[LI()])}</b><span class="stars" aria-label="${s.s}/5">${'★'.repeat(s.s)}<i>${'★'.repeat(5-s.s)}</i></span></span>${s.on?'':`<em>${esc(X.soon)}</em>`}</button>`).join('');$('s_base').textContent=X.base;$('scb').querySelectorAll('.scb:not(.soon)').forEach(b=>b.onclick=()=>pickScen(+b.dataset.s))}
$('tutostart').onclick=()=>{setScen(1);tutoPending=true;$('setup').hidden=true;$('game').hidden=false;newGame([{hero:'aragorn',name:'',ai:false,col:seatCol(0)},{hero:'gandalf',name:'',ai:true,col:seatCol(1)}])};
$('start').onclick=()=>{const n=+$('np').value,s=[];for(let i=0;i<n;i++)s.push({hero:$('h'+i).value,name:i===0?$('n0').value.trim():'',ai:i>0,col:seatCol(i)});
 if(new Set(s.map(x=>x.hero)).size!==n){modal(T().dupT,`<p>${T().dupM}</p>`,[{l:T().ok,f:()=>{}}]);return}
 setScen(SCSEL);$('setup').hidden=true;$('game').hidden=false;newGame(s)};
$('homebtn').onclick=()=>{clearTimeout(aiTimer);if(!$('panel').hidden&&!G)return closePanel();if(NET.on){netSave();netLeave(false)}G=null;$('tuto').hidden=true;document.querySelectorAll('.tuhl').forEach(e=>e.classList.remove('tuhl'));$('modal').classList.remove('open');$('game').hidden=true;$('setup').hidden=false;$('homebtn').hidden=true;$('helpbtn').hidden=true;$('track').innerHTML='';$('scores').innerHTML='';setupTexts();scrollTo(0,0)};
