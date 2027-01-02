/* ================= jetons propres à chaque scénario : recto et verso, dans une boîte de 32 × 32 ================= */
const TKS={star:(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -11.5L1.9 -4.6L6.2 -6.2L4.6 -1.9L11.5 0L4.6 1.9L6.2 6.2L1.9 4.6L0 11.5L-1.9 4.6L-6.2 6.2L-4.6 1.9L-11.5 0L-4.6 -1.9L-6.2 -6.2L-1.9 -4.6Z" fill="#f0b93a" stroke="#7a4d08" stroke-width="1.3" stroke-linejoin="round"/>`,
 orc:(x,y,s=7)=>`<g transform="translate(${x} ${y})"><rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" rx="1.3" fill="#c0301c" stroke="#fff0e0" stroke-width=".8"/><path d="M${-s*.25} ${-s*.08}l${s*.16} ${s*.12}M${s*.25} ${-s*.08}l${-s*.16} ${s*.12}M${-s*.2} ${s*.25}h${s*.4}" stroke="#fff0e0" stroke-width=".9" stroke-linecap="round"/></g>`,
 sh:{oct:'M-6 -14.5H6L14.5 -6V6L6 14.5H-6L-14.5 6V-6Z',rnd:'M0 -14.5A14.5 14.5 0 1 1 0 14.5A14.5 14.5 0 1 1 0 -14.5Z',doc:'M-11 -14.5H11A2 2 0 0 1 13 -12.5V12.5A2 2 0 0 1 11 14.5H-11A2 2 0 0 1 -13 12.5V-12.5A2 2 0 0 1 -11 -14.5Z',sq:'M-10 -14.5H10A4.5 4.5 0 0 1 14.5 -10V10A4.5 4.5 0 0 1 10 14.5H-10A4.5 4.5 0 0 1 -14.5 10V-10A4.5 4.5 0 0 1 -10 -14.5Z',hex:'M0 -15L13 -7.5V7.5L0 15L-13 7.5V-7.5Z'}};
const tkb=(sh,f,s)=>`<path d="${TKS.sh[sh]}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`,tkst=n=>({1:[[0,9.3]],2:[[-5,9.3],[5,9.3]],3:[[-7.5,9],[0,9.6],[7.5,9]]})[n].map(([x,y])=>TKS.star(x,y,.42)).join('');
// illustration ronde d'un adversaire unique
let TKN=0;const tkart=(k,ring,dy=0)=>{const i='tk'+TKN++;return `<clipPath id="${i}"><circle r="13.4"/></clipPath><image href="${ART[k]||''}" x="-24" y="${-13.6+dy}" width="48" height="27.2" preserveAspectRatio="xMidYMid slice" clip-path="url(#${i})"/><circle r="14" fill="none" stroke="${ring}" stroke-width="2"/>`};
const RUNEP=['M-3.5 7V-7L5 -1L-3.5 2','M-4.5 7V-7M4.5 7V-7M-4.5 -3.5L4.5 3.5','M0 7V-7M-5.5 -2L0 -7L5.5 -2'];
// recto du jeton n du scénario sc
function tokF(sc,n){
 if(sc===1)return tkb('oct','#e8d3a4','#6b4b27')+`<path d="M-8 4C-8 -6 -4 -10 0 -10S8 -6 8 4Z" fill="#8b6a3e"/><path d="M-7 -6L7 3M-7 3L7 -6" stroke="#8e2a2a" stroke-width="2.6" stroke-linecap="round"/>`+tkst(LAIRG(n));
 if(sc===2){const b=tkb('rnd','#eedfb8',n<5?'#2f6474':'#4f6a2c');if(n===1)return b+pic('gol',0,0,22,'#3f5a2c');
  return b+pic('foot',n>5?-5:0,-3,n>5?13:17,'#5b3f1c')+(n===8?TKS.orc(4.5,-6.5)+TKS.orc(8.5,1.5):n>5?'<rect x="1.5" y="-10" width="9" height="12.5" rx="1.4" fill="#fffaf0" stroke="#5b3f1c" stroke-width="1.2"/><path d="M6 -7.5V0M3.3 -2.7L6 0L8.7 -2.7" fill="none" stroke="#2f5f8f" stroke-width="1.6"/>':'')+tkst(1)}
 if(sc===3){const t=ARCT(n);return tkb('doc','#f3e6c4',ARCC[t])+`<rect x="-13" y="6.5" width="26" height="6" fill="${ARCC[t]}"/>`+pic('A'+t,0,-4,18,ARCC[t])}
 if(sc===5){const g=TRV(n);if(n<=DRUM)return tkb('sq','#5a1f16','#f0b070')+'<ellipse cy="-6.5" rx="9" ry="3.6" fill="#f0dcb0" stroke="#2b1208" stroke-width="1.2"/><path d="M-9 -6.5V2C-9 5.5 9 5.5 9 2V-6.5C9 -2 -9 -2 -9 -6.5Z" fill="#9c5a2a" stroke="#2b1208" stroke-width="1.2"/><path d="M-9 -4L-4.5 4L0 -3L4.5 4L9 -4" fill="none" stroke="#f0dcb0" stroke-width="1"/>'+TKS.orc(-4.5,9.6)+TKS.orc(4.5,9.6);
  const I=['<g fill="#e8b93c" stroke="#7a4d08" stroke-width="1"><ellipse cx="-4" cy="1" rx="5.5" ry="2.6"/><ellipse cx="-4" cy="-2" rx="5.5" ry="2.6"/><ellipse cx="4.5" cy="-1" rx="5.5" ry="2.6"/><ellipse cx="0" cy="-6" rx="5.5" ry="2.6"/></g>','<g stroke="#2b2418" stroke-width="1"><path d="M-10 -5L-6 -9H-2L1 -5L-4.5 3Z" fill="#d9655b"/><path d="M0 -3L3 -7H7L10 -3L5 4Z" fill="#4f9a8a"/></g>','<path d="M-8 2L-4 -9L0 -5L4 -10L9 1L3 4H-4Z" fill="#dfe9ee" stroke="#3d5a66" stroke-width="1.2" stroke-linejoin="round"/><path d="M-4 -9L-2 3M4 -10L2 4" stroke="#3d5a66" stroke-width=".8"/>'][TRT(n)];return tkb('sq','#efe2c0','#6b4b27')+I+tkst(g)}
 if(sc===6)return n<=3?tkb('hex','#24505e','#9fe0ea')+`<path d="${RUNEP[n-1]}" fill="none" stroke="#d8fbff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`:tkb('hex','#b9ad98','#4a4238')+'<path d="M-5 -8H5L7 -4L0 3L-7 -4Z" fill="#e6ddca" stroke="#4a4238" stroke-width="1.2"/><path d="M-7 -4H7M-2.5 -4L0 3L2.5 -4" stroke="#4a4238" stroke-width=".9" fill="none"/>'+tkst(1);
 return''}
// verso : le même pour tous les jetons à mélanger (2 dos au scénario 2)
function tokB(sc,n){
 if(sc===1)return tkb('oct','#4a3a2a','#f0d58a')+'<path d="M-9 8C-10 -4 -5 -10 0 -10S10 -4 9 8Z" fill="#8b7350"/><path d="M-5.5 8C-6 0 -3 -4.5 0 -4.5S6 0 5.5 8Z" fill="#120b06"/><circle cx="-1.9" cy="1.5" r="1" fill="#ffd24a"/><circle cx="1.9" cy="1.5" r="1" fill="#ffd24a"/>';
 if(sc===2)return tkb('rnd',n<5?'#2f6474':'#4f6a2c','#f0e2b8')+pic('foot',0,0,19,'#f0e2b8');
 if(sc===3)return tkb('doc','#6b4b27','#f0d58a')+pic('scroll',0,0,18,'#f0d58a');
 if(sc===5)return tkb('sq','#4a3a2a','#f0d58a')+'<path d="M-9 9V-3L-5 -9H5L9 -3V9H5V-1L3 -4.5H-3L-5 -1V9Z" fill="#f0d58a"/><path d="M-2.4 9V1H2.4V9Z" fill="#f0d58a" opacity=".55"/>';
 if(sc===6)return tkb('hex','#57504a','#d8cdb8')+'<path d="M-6 -3L0 -9L6 -3M-6 3L0 9L6 3M-6 -3V3M6 -3V3" fill="none" stroke="#d8cdb8" stroke-width="1.8" stroke-linejoin="round"/><circle r="2" fill="#d8cdb8"/>';
 return''}
// le Fléau : En marche au recto, Repoussé au verso
const baneF=()=>tkart('S_flame6','#ff7a2a'),baneB=()=>`<circle r="14" fill="#2b3440" stroke="#8fa3b5" stroke-width="2"/>${pic('flame',0,-1,18,'#5f7285')}<path d="M-9 7A11.5 11.5 0 0 1 -6 -9.5M-10.5 -7.5L-5.6 -9.9L-4 -4.8M9 -7A11.5 11.5 0 0 1 6 9.5M10.5 7.5L5.6 9.9L4 4.8" fill="none" stroke="#dbe7f0" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
const lossTok=()=>`<circle r="14" fill="#7a1f1a" stroke="#f0c8a0" stroke-width="1.8"/><path d="M-8 8L3 -3M1 -9C6 -9 9 -6 9 -1L4.5 1L-1 -4.5Z" fill="#f0c8a0" stroke="#f0c8a0" stroke-width="2" stroke-linejoin="round"/><path d="M-7 -6L-3 -2L-6 1L-1 6" fill="none" stroke="#2b0c08" stroke-width="2"/>`;
const ritTok=()=>`<circle r="14" fill="#2a0f2e" stroke="#c98ae0" stroke-width="2"/><path d="M-10 0C-6 -7 6 -7 10 0C6 7 -6 7 -10 0Z" fill="#e0752a"/><path d="M0 -5.4C2.2 -1.6 2.2 1.6 0 5.4C-2.2 1.6 -2.2 -1.6 0 -5.4Z" fill="#1d1017"/>`,assTok=()=>`<circle r="14" fill="#eef2ea" stroke="#3d5a36" stroke-width="2"/><path d="M-6 10V-10M-6 -9.5H8L5 -5L8 -.5H-6Z" fill="#3d5a36" stroke="#3d5a36" stroke-width="1.6" stroke-linejoin="round"/>`;
const barTok=()=>`<path d="${TKS.sh.hex}" fill="#d8c49a" stroke="#5b3a20" stroke-width="1.6"/><g fill="#8b6a3e" stroke="#3b2412" stroke-width="1.1" stroke-linejoin="round"><path d="M-8 7V-6L-5.5 -9L-3 -6V7ZM-2.5 7V-7L0 -10L2.5 -7V7ZM3 7V-6L5.5 -9L8 -6V7Z"/><path d="M-10 -3H10V0H-10ZM-10 3H10V6H-10Z"/></g>`;
const huntTok=()=>tkart('S_uruk2','#e0752a');
// pose d'un jeton sur un dessin : (x, y), largeur w
const tkAt=(s,x,y,w=28)=>`<g transform="translate(${x} ${y}) scale(${w/32})">${s}</g>`,tkSvg=(s,w=24,tip='')=>`<svg viewBox="-16 -16 32 32" width="${w}" height="${w}" ${tip?`data-tip="${esc(esc(tip))}"`:''} style="flex:none;vertical-align:middle">${s}</svg>`;
// planche à imprimer d'un scénario : [nom, diamètre en mm, recto, verso]
function tokSheet(sc){const t=(a,b,c)=>[a,b,c][LI()],N=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i),O=[],boss=k=>O.push([SN(k),26,tkart('S_'+k,'#5a4630'),tkart('S_'+k,'#5a4630')]),set=(nm,a,b,mm=20)=>{for(const n of N(a,b))O.push([nm,mm,tokF(sc,n),tokB(sc,n)])};
 if(sc===1){set(t('Repaires','Lairs','Covi'),1,6);boss('grand')}
 if(sc===2){set(t('Traces','Trails','Tracce'),1,8);O.push([T().huntN,26,huntTok(),huntTok()]);boss('troll2')}
 if(sc===3){set(t('Archives','Archives','Archivi'),1,12);boss('troll3')}
 if(sc===4){O.push([t('Rituel','Ritual','Rituale'),20,ritTok(),ritTok()],[t('Assaut','Assault','Assalto'),20,assTok(),assTok()],[t('Capitaine','Captain','Capitano'),26,tkart('S_nine','#6b1010'),tkart('S_nine','#6b1010')]);boss('troll')}
 if(sc===5){set(t('Exploration','Exploration','Esplorazione'),1,12);for(let i=0;i<4;i++)O.push([t('Pertes de la Colonie','Colony losses','Perdite della Colonia'),20,lossTok(),lossTok()]);boss('troll5')}
 if(sc===6){set(t('Pierres gravées','Carved stones','Pietre incise'),1,6);O.push([T().flN,30,baneF(),baneB()]);for(let i=0;i<BARMAX;i++)O.push([t('Barricades','Barricades','Barricate'),20,barTok(),barTok()]);boss('troll6')}
 return O}
