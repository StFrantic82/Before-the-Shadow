/* ================= decks Alliés : une mécanique légère par deck, faite pour se combiner avec le style des héros =================
   Béornides : blessures · Elfes sylvains : lieux voisins · Galadhrim : cartes Ombre · Hommes des Bois : défausser pour mieux
   Hommes du Lac : partager · Fondcombe : reprendre de la défausse · Dúnedain : lieu sans votre cube
   Colonie de Balin : fouiller son deck · Monts de Fer : Barricades */
const BARMAX=6,hurt=p=>Math.max(0,maxHp(p)-p.hp),barOn=l=>!!(G&&G.blocks&&G.blocks[l]),barN=()=>Object.keys(G.blocks||{}).length;
const ALC={nocube:()=>{const p=P();return!isDot(p.loc)&&!(p.mk[p.loc]>0)},hurt2:()=>hurt(P())>=2,discChar:()=>P().discard.some(c=>CARDS[c.k].ty==='char'),barr:()=>barOn(P().loc)};
const AV={
beo1:{e:[{op:'wound',n:1},{op:'hurtDef'}]},
beo2:{e:[{op:'clearAdj'}]},
beo4:{e:[{op:'hurtGain'}]},
beo6:{e:[{op:'hurtDraw'}]},
beo7:{e:[{op:'heal',n:2}]},
elf3:{e:[{op:'capture',n:99,if:['fort']}]},
elf2:{e:[{op:'fightAdj'}]},
elf4:{e:[G_({C:2},{to:'adj'})]},
elf6:{e:[{op:'push',n:1}]},
gal1:{e:[{op:'top',n:3}]},
gal2:{e:[{op:'faceAll'}]},
gal3:{e:[{op:'faceGain',n:99}]},
gal6:{e:[{op:'top',n:1},{op:'draw',n:1}]},
men1:{e:[{op:'troc',d:2}]},
men6:{e:[{op:'troc',c:2}]},
lac1:{e:[{op:'encC',n:99}]},
lac3:{e:[{op:'defeatW',n:1}]},
lac4:{e:[{op:'giftDraw'},G_({I:1})]},
lac6:{e:[{op:'toHero'}]},
lac8:{e:[{op:'giftHeal',n:2}]},
riv1:{e:[{op:'take',ty:'char'}]},
riv2:{e:[{op:'takeA'}]},
riv4:{e:[G_({C:2},{if:['discChar']})]},
riv6:{e:[{op:'resh'},{op:'heal',n:1}]},
riv7:{e:[{op:'topDisc'}]},
dun1:{e:[{op:'draw',n:2,if:['nocube']}]},
dun2:{e:[{op:'defeat',n:3,range:1,if:['nocube']}]},
dun4:{e:[G_({C:2},{if:['nocube']})]},
dun5:{e:[{op:'face',act:'bottom',if:['nocube']}]},
dun6:{e:[{op:'noWound',if:['nocube']}]},
dun8:{e:[{op:'draw',n:1,if:['nocube']}]},
col1:{e:[{op:'digTake',n:3}]},
col2:{e:[{op:'digItem',n:3}]},
col3:{e:[{op:'digGain',n:2,k:'C'}]},
col5:{e:[{op:'digGain',n:1}]},
col6:{e:[{op:'draw',n:1},{op:'discard',n:1}]},
fer1:{e:[{op:'bar'},{op:'barC',n:99}]},
fer2:{e:[{op:'slay',if:['barr']}]},
fer3:{e:[G_({S:2},{if:['barr']})]},
fer4:{e:[{op:'noWound',if:['barr']}]},
fer5:{e:[{op:'bar'}]},
fer6:{e:[{op:'barTo'}]},
// héros : une idée forte par carte, sans plafond
boromir_h:{e:[{op:'perCor',n:99}]},
gimli_h:{e:[{op:'perEnemy',max:99},{op:'heal',n:1}]},
gimli_stand:{e:[{op:'defeat',n:2,range:0},{op:'wound',n:1}]},
gimli_baruk:{e:[{op:'axes'}]},
eowyn_theoden:{e:[{op:'foeGain'}]},
boromir_denethor:{e:[{op:'foeDraw'}]},
eowyn_grima:{e:[{op:'draw',n:3},{op:'discard',n:2}]},
legolas_longshot:{e:[{op:'defeat',n:1,range:3}]},
bilbo_book:{e:[{op:'encDraw',n:99}]},
bilbo_riddles:{e:[{op:'encGain',n:99}]},
galadriel_rumil:{e:[{op:'defeat',n:2,range:1,if:['foret']}]},
galadriel_harp:{e:[{op:'draw',n:1}]},
elrond_flood:{e:[{op:'deluge'}]},
elrond_tidings:{e:[{op:'draw',n:2}]},
saruman_lore:{e:[{op:'ringGain',n:99}]}};
for(const k in AV)CARDS[k].e=AV[k].e;
// bottes : de 0 (ce qui ne bouge pas) à 3 (les voyageurs)
const BOT={beo1:3,beo3:0,beo6:0,beo7:2,elf1:0,elf2:2,elf3:0,elf4:2,elf8:3,gal1:0,gal2:0,gal3:3,gal5:2,men3:0,lac2:0,lac4:2,lac6:0,riv1:3,riv2:0,riv6:0,riv7:2,dun2:3,dun5:3,dun6:2,dun8:0,col2:0,col5:0,col6:2,fer3:0,fer4:0,fer5:0,fer6:3};
for(const k in BOT)CARDS[k].m=BOT[k];
for(const k of['bilbo_back','saruman_road'])CARDS[k].mx.max=99;
// textes
const ALF={
fr:{top1:'Regardez la première carte du deck Ombre ; vous pouvez la glisser sous le deck',nocube:'aucun de vos cubes n’est sur votre lieu',hurt2:'vous avez perdu 2 ❤ ou plus',discChar:'votre défausse contient un Personnage',barr:'une Barricade est sur votre lieu',
 hurtGain:'+1 ⚔️ par tranche de 2 ❤ perdus',hurtDraw:'Piochez 1 carte par tranche de 2 ❤ perdus',hurtDef:'Vainquez 1 ennemi sur votre lieu par ❤ perdu',slay:'Vainquez tous les ennemis de votre lieu',axes:'Gagnez 3 jetons Hache',deluge:'Vainquez tous les ennemis d’un lieu [[riviere]], jusqu’à 2 lieux de distance',clearAdj:'Vainquez tous les [[orc]] d’un lieu voisin',faceAll:'Défaussez toutes vos cartes Ombre face cachée sans les résoudre',capAll:'Prenez tous les ennemis de votre lieu comme trophées, sans combattre',r3:' jusqu’à 3 lieux de distance',faceGain:n=>`Regardez vos cartes Ombre face cachée : +1 ⚔️ pour chacune`,trocD:n=>`Défaussez 1 carte de votre main : piochez ${n} cartes`,trocC:n=>`Défaussez 1 carte de votre main : +${n} ⚔️`,
 foeGain:()=>'+1 ⚔️ par Nazgûl ou Champion vaincu',foeDraw:()=>'Piochez 1 carte par Nazgûl ou Champion vaincu',encC:n=>`+1 ⚔️ par Rencontre sous votre plateau`,defeatW:'Vainquez 1 ennemi sur votre lieu et 1 sur le lieu d’un autre héros',giftDraw:'Un autre héros pioche 1 carte',toHero:'Allez sur le lieu d’un autre héros',giveSh:'Donnez 1 de vos cartes Ombre face cachée à un autre héros',giftHeal:n=>`+${n} ❤ ; un autre héros gagne 1 ❤`,
 takeA:'Reprenez en main 1 autre carte Allié de votre défausse',resh:'Mélangez votre défausse dans votre deck',topDisc:'Posez 1 carte de votre défausse sur votre deck',
 digTake:n=>`Révélez les ${n} premières cartes de votre deck : prenez-en 1 en main, défaussez les autres`,digItem:n=>`Révélez les ${n} premières cartes de votre deck : prenez les Objets en main, défaussez les autres`,digC:n=>`Révélez et défaussez les ${n} premières cartes de votre deck : gagnez leurs ⚔️`,digAll:()=>'Révélez et défaussez la première carte de votre deck : gagnez ses icônes',
 bar:'Posez 1 Barricade sur votre lieu',barC:n=>`+1 ⚔️ par Barricade sur le plateau central`,barTo:'Allez sur un lieu où il y a une Barricade',pickL:'Où allez-vous ?',pickD:'Votre défausse',pickT:'Cartes révélées',giftT:'Quel héros ?'},
en:{top1:'Look at the top Shadow card; you may slide it under the deck',nocube:'none of your cubes is on your location',hurt2:'you have lost 2 ❤ or more',discChar:'your discard pile has a Character',barr:'a Barricade is on your location',
 hurtGain:'+1 ⚔️ for every 2 ❤ lost',hurtDraw:'Draw 1 card for every 2 ❤ lost',hurtDef:'Defeat 1 enemy on your location per ❤ lost',slay:'Defeat every enemy on your location',axes:'Gain 3 Axe tokens',deluge:'Defeat every enemy on a [[riviere]] location, up to 2 locations away',clearAdj:'Defeat every [[orc]] on a neighbouring location',faceAll:'Discard all your face-down Shadow cards without resolving them',capAll:'Take every enemy from your location as trophies, without fighting',r3:' up to 3 locations away',faceGain:n=>`Look at your face-down Shadow cards: +1 ⚔️ for each`,trocD:n=>`Discard 1 card from your hand: draw ${n} cards`,trocC:n=>`Discard 1 card from your hand: +${n} ⚔️`,
 foeGain:()=>'+1 ⚔️ per Nazgûl or Champion defeated',foeDraw:()=>'Draw 1 card per Nazgûl or Champion defeated',encC:n=>`+1 ⚔️ per Encounter under your board`,defeatW:'Defeat 1 enemy on your location and 1 on another hero’s location',giftDraw:'Another hero draws 1 card',toHero:'Go to another hero’s location',giveSh:'Give 1 of your face-down Shadow cards to another hero',giftHeal:n=>`+${n} ❤; another hero gains 1 ❤`,
 takeA:'Take 1 other Ally card from your discard pile into your hand',resh:'Shuffle your discard pile into your deck',topDisc:'Put 1 card from your discard pile on top of your deck',
 digTake:n=>`Reveal the top ${n} cards of your deck: take 1 into your hand, discard the others`,digItem:n=>`Reveal the top ${n} cards of your deck: take the Items into your hand, discard the others`,digC:n=>`Reveal and discard the top ${n} cards of your deck: gain their ⚔️`,digAll:()=>'Reveal and discard the top card of your deck: gain its icons',
 bar:'Place 1 Barricade on your location',barC:n=>`+1 ⚔️ per Barricade on the main board`,barTo:'Go to a location with a Barricade',pickL:'Where do you go?',pickD:'Your discard pile',pickT:'Revealed cards',giftT:'Which hero?'},
it:{top1:'Guarda la prima carta del mazzo Ombra; puoi metterla sotto il mazzo',nocube:'nessun tuo cubetto è sul tuo luogo',hurt2:'hai perso 2 ❤ o più',discChar:'i tuoi scarti contengono un Personaggio',barr:'una Barricata è sul tuo luogo',
 hurtGain:'+1 ⚔️ ogni 2 ❤ persi',hurtDraw:'Pesca 1 carta ogni 2 ❤ persi',hurtDef:'Sconfiggi 1 nemico sul tuo luogo per ogni ❤ perso',slay:'Sconfiggi tutti i nemici del tuo luogo',axes:'Ottieni 3 segnalini Ascia',deluge:'Sconfiggi tutti i nemici di un luogo [[riviere]], fino a 2 luoghi di distanza',clearAdj:'Sconfiggi tutti gli [[orc]] di un luogo vicino',faceAll:'Scarta tutte le tue carte Ombra coperte senza risolverle',capAll:'Prendi tutti i nemici del tuo luogo come trofei, senza combattere',r3:' fino a 3 luoghi di distanza',faceGain:n=>`Guarda le tue carte Ombra coperte: +1 ⚔️ per ciascuna`,trocD:n=>`Scarta 1 carta dalla mano: pesca ${n} carte`,trocC:n=>`Scarta 1 carta dalla mano: +${n} ⚔️`,
 foeGain:()=>'+1 ⚔️ per Nazgûl o Campione sconfitto',foeDraw:()=>'Pesca 1 carta per Nazgûl o Campione sconfitto',encC:n=>`+1 ⚔️ per Incontro sotto la tua plancia`,defeatW:'Sconfiggi 1 nemico sul tuo luogo e 1 sul luogo di un altro eroe',giftDraw:'Un altro eroe pesca 1 carta',toHero:'Vai sul luogo di un altro eroe',giveSh:'Dai 1 delle tue carte Ombra coperte a un altro eroe',giftHeal:n=>`+${n} ❤; un altro eroe guadagna 1 ❤`,
 takeA:'Riprendi in mano 1 altra carta Alleato dagli scarti',resh:'Mescola i tuoi scarti nel tuo mazzo',topDisc:'Metti 1 carta dagli scarti in cima al tuo mazzo',
 digTake:n=>`Rivela le prime ${n} carte del tuo mazzo: prendine 1 in mano, scarta le altre`,digItem:n=>`Rivela le prime ${n} carte del tuo mazzo: prendi in mano gli Oggetti, scarta le altre`,digC:n=>`Rivela e scarta le prime ${n} carte del tuo mazzo: ottieni le loro ⚔️`,digAll:()=>'Rivela e scarta la prima carta del tuo mazzo: ottieni le sue icone',
 bar:'Metti 1 Barricata sul tuo luogo',barC:n=>`+1 ⚔️ per Barricata sul tabellone centrale`,barTo:'Vai in un luogo con una Barricata',pickL:'Dove vai?',pickD:'I tuoi scarti',pickT:'Carte rivelate',giftT:'Quale eroe?'}};
for(const g in ALF){Object.assign(FX[g],ALF[g]);FX[g].troc=0}
const ALT=s=>{const F=FX[LANG];return s.op==='troc'?s.d?F.trocD(s.d):F.trocC(s.c):s.op==='top'&&s.n===1?F.top1:s.op==='digGain'?s.k?F.digC(s.n):F.digAll():null};
// prendre la carte du dessus de son deck
function topCard(p){if(!p.deck.length){if(!p.discard.length)return null;p.deck=shuffle(p.discard).map(c=>{delete c.kt;return c});p.discard=[]}const c=p.deck.pop();delete c.kt;return c}
const others=()=>G.players.filter(q=>q!==P());
function giftTo(f){const o=others();if(!o.length)return f(null);const pr=pubScoreS();if(o.length===1)return f(o[0]);modal(FX[LANG].giftT,'',o.map(q=>({l:PN(q),s:-pr(q),f:()=>f(q)})))}
const pubScoreS=()=>q=>{const s=score(q);return s.total-s.sec};
function allyStep(s,next){const p=P(),t=G.turn,l=p.loc,F=FX[LANG];
 switch(s.op){
  case'hurtGain':addIcon('C',Math.floor(hurt(p)/2));next();return true;
  case'hurtDraw':draw(p,Math.floor(hurt(p)/2));next();return true;
  case'hurtDef':runSteps([{op:'defeat',n:hurt(p),range:0}],next);return true;
  case'slay':killCubes(l,'r',99);killCubes(l,'b',99);next();return true;
  case'axes':addWrath(p,3);next();return true;
  case'faceAll':G.shDiscard.push(...p.face);p.face=[];next();return true;
  case'deluge':{const k=x=>{const c=cubesAt(x);if(c.r)killCubes(x,'r',99);if(c.b)killCubes(x,'b',99)},o=within(l,2).filter(x=>hasT(x,'riviere')&&enemyCount(x));if(!o.length)next();else modal(T().defT,'',o.map(x=>({l:`${LN(x)} (${enemyCount(x)})`,s:enemyCount(x),f:()=>{k(x);next()}})));return true}
  case'encC':addIcon('C',Math.min(s.n,p.enc.length));next();return true;
  case'faceGain':addIcon('C',Math.min(s.n,p.face.length));next();return true;
  case'troc':{if(!p.hand.length)next();else pickHand(T().discT,p.hand,c=>{p.hand=p.hand.filter(x=>x!==c);p.discard.push(c);log('discards',{p:PN(p),c:CN(c.k)});if(s.d)draw(p,s.d);if(s.c)addIcon('C',s.c);next()});return true}
  case'defeatW':{const k=x=>{const c=cubesAt(x);if(c.r)killCubes(x,'r',1);else if(c.b)killCubes(x,'b',1)};k(l);const o=[...new Set(others().map(q=>q.loc))].filter(x=>cubesAt(x).r||cubesAt(x).b);if(!o.length)next();else if(o.length===1){k(o[0]);next()}else modal(T().defT,'',o.map(x=>({l:LN(x),s:enemyCount(x),f:()=>{k(x);next()}})));return true}
  case'giftDraw':giftTo(q=>{if(q)draw(q,1);next()});return true;
  case'giftHeal':heal(p,s.n);giftTo(q=>{if(q)heal(q,1);next()});return true;
  case'giveSh':if(!p.face.length)next();else giftTo(q=>{if(q){q.face.push(p.face.pop());hlog('give',{p:PN(p),q:PN(q)})}next()});return true;
  case'toHero':{const o=[...new Set(others().map(q=>q.loc))].filter(x=>x!==l);if(!o.length)next();else modal(F.pickL,'',[...o.map(x=>({l:LN(x),s:isDot(x)?-2:locValue(x),f:()=>{p.loc=x;if(!p.seen.includes(x))p.seen.push(x);log('goes',{p:PN(p),l:LN(x),c:'—'});next()}})),{l:T().none2,s:aiLocVal(l),f:next}]);return true}
  case'teleTy':{const o=Object.keys(LOCS).filter(x=>!isDot(x)&&hasT(x,s.ty)&&x!==l&&LOCS[x].cat!=='ombre');if(!o.length)next();else modal(F.pickL,'',o.map(x=>({l:LN(x),s:locValue(x),f:()=>{p.loc=x;if(!p.seen.includes(x))p.seen.push(x);log('goes',{p:PN(p),l:LN(x),c:'—'});next()}})));return true}
  case'clearAdj':{const o=neighLocs(l).filter(x=>cubesAt(x).r);if(!o.length)next();else modal(T().defT,'',o.map(x=>({l:`${LN(x)} (${cubesAt(x).r})`,s:cubesAt(x).r,f:()=>{killCubes(x,'r',99);next()}})));return true}
  case'takeA':{const o=p.discard.filter(c=>CARDS[c.k].d);if(!o.length)next();else pickHand(F.pickD,o,c=>{p.discard=p.discard.filter(x=>x!==c);p.hand.push(c);next()},'best');return true}
  case'resh':p.deck=shuffle([...p.deck,...p.discard]).map(c=>{delete c.kt;return c});p.discard=[];next();return true;
  case'topDisc':{const o=p.discard;if(!o.length)next();else pickHand(F.pickD,o,c=>{p.discard=p.discard.filter(x=>x!==c);p.deck.push({...c,kt:1});next()},'best');return true}
  case'digTake':{const r=[];for(let i=0;i<s.n;i++){const c=topCard(p);if(!c)break;r.push(c)}if(!r.length)next();else pickHand(F.pickT,r,c=>{p.hand.push(c);p.discard.push(...r.filter(x=>x!==c));next()},'best');return true}
  case'digItem':{const r=[];for(let i=0;i<s.n;i++){const c=topCard(p);if(!c)break;r.push(c)}for(const c of r)(CARDS[c.k].ty==='item'?p.hand:p.discard).push(c);log('digC',{p:PN(p),c:r.map(c=>CN(c.k)).join(', ')});next();return true}
  case'digGain':{const r=[];for(let i=0;i<s.n;i++){const c=topCard(p);if(!c)break;r.push(c)}for(const c of r){if(c.k!=='cor')for(const k of CARDS[c.k].i)if(!s.k||k===s.k)addIcon(k);p.discard.push(c)}log('digC',{p:PN(p),c:r.map(c=>CN(c.k)).join(', ')});next();return true}
  case'bar':if(!isDot(l)&&!barOn(l)&&barN()<BARMAX){G.blocks[l]=1;log('blockL',{l:LN(l)})}next();return true;
  case'barC':addIcon('C',Math.min(s.n,barN()));next();return true;
  case'barTo':{const o=Object.keys(G.blocks).filter(x=>x!==l);if(!o.length)next();else modal(F.pickL,'',[...o.map(x=>({l:LN(x),s:locValue(x),f:()=>{p.loc=x;if(!p.seen.includes(x))p.seen.push(x);log('goes',{p:PN(p),l:LN(x),c:'—'});next()}})),{l:T().none2,s:aiLocVal(l),f:next}]);return true}}
 return false}
for(const[g,x]of[['fr','{p} révèle : {c}.'],['en','{p} reveals: {c}.'],['it','{p} rivela: {c}.']]){U[g].L.digC=x;U1[g].L.digC=x;for(const n in U23)U23[n][g].L.digC=x}
// une Barricade arrête un groupe d'orques qui veut entrer, puis elle est retirée
const barStop=(from,to)=>{if(to===from||!barOn(to))return to;delete G.blocks[to];log('blockOff',{l:LN(to)});return from};
// ce que l'IA sait de ces effets : icônes attendues, et effets utiles tout de suite
function allyYield(s,c){const p=P();switch(s.op){case'foeGain':return'C'.repeat(foeN(p));case'hurtGain':return'C'.repeat(Math.floor(hurt(p)/2));case'encC':return'C'.repeat(Math.min(s.n,p.enc.length));case'faceGain':return'C'.repeat(Math.min(s.n,p.face.length));case'barC':return'C'.repeat(Math.min(s.n,barN()));case'troc':return s.c&&p.hand.length>1?'C'.repeat(s.c):'';default:return''}}
function allyUse(s){const p=P(),l=p.loc;switch(s.op){case'hurtDraw':return hurt(p)>=2;case'hurtDef':return p.hp>2&&enemyCount(l)>=2;case'slay':return enemyCount(l)>=2;case'axes':return p.hero==='gimli'&&(p.axe||0)<2;case'faceAll':return p.face.length>=2;case'deluge':return within(l,2).some(x=>hasT(x,'riviere')&&enemyCount(x)>=2);case'clearAdj':return neighLocs(l).some(x=>cubesAt(x).r>=2);case'capture':return enemyCount(l)>=2;case'digTake':case'digItem':case'topDisc':case'giftDraw':return true;case'takeA':return p.discard.some(c=>CARDS[c.k].d);case'take':return p.discard.some(c=>CARDS[c.k].ty===s.ty);case'troc':return!!s.d&&p.hand.some(c=>c.k==='cor');case'giveSh':return p.face.length>0;case'defeatW':return G.players.some(q=>cubesAt(q.loc).r||cubesAt(q.loc).b);case'bar':return!isDot(l)&&!barOn(l)&&neighLocs(l).some(x=>cubesAt(x).r);case'giftHeal':return hurt(p)>=2;default:return false}}
// thème de chaque deck, affiché dans la page Cartes
const ALTH={
beo:['Plus forts quand ils sont blessés.','Stronger when wounded.','Più forti da feriti.'],
elf:['Frapper les lieux voisins.','Strike neighbouring locations.','Colpire i luoghi vicini.'],
gal:['Prévoir et défausser les cartes Ombre.','Foresee and discard Shadow cards.','Prevedere e scartare le carte Ombra.'],
men:['Défausser pour mieux, même une Corruption.','Discard for better, even a Corruption.','Scartare per avere di meglio, anche una Corruzione.'],
lac:['Partager avec les autres, compter ses Rencontres.','Share with others, count your Encounters.','Condividere con gli altri, contare gli Incontri.'],
riv:['Reprendre des cartes de la défausse.','Take cards back from the discard pile.','Riprendere carte dagli scarti.'],
dun:['Aller là où l’on n’a pas encore de cube.','Go where you have no cube yet.','Andare dove non si ha ancora un cubetto.'],
col:['Fouiller son propre deck.','Dig through your own deck.','Scavare nel proprio mazzo.'],
fer:['Poser des Barricades et tenir le lieu.','Place Barricades and hold the location.','Mettere Barricate e tenere il luogo.']};

// lots de trophées : plus faciles pour ceux qui gagnent peu de gloire ailleurs
for(const[h,l]of Object.entries({eowyn:[6,5,4],bilbo:[8,7,6],boromir:[4,4,3,3],galadriel:[4,3,3,2],saruman:[5,4,3]}))HEROES[h].lots=l;
