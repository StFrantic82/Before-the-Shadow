/* ================= decks Alliés : une mécanique légère par deck, faite pour se combiner avec le style des héros =================
   Béornides : blessures · Elfes sylvains : lieux voisins · Galadhrim : cartes Ombre · Hommes des Bois : défausser pour mieux
   Hommes du Lac : partager · Fondcombe : reprendre de la défausse · Dúnedain : lieu sans votre cube
   Colonie de Balin : fouiller son deck · Monts de Fer : Barricades */
const BARMAX=6,hurt=p=>Math.max(0,maxHp(p)-p.hp),barOn=l=>!!(G&&G.blocks&&G.blocks[l]),barN=()=>Object.keys(G.blocks||{}).length;
const ALC={nocube:()=>{const p=P();return!isDot(p.loc)&&!(p.mk[p.loc]>0)},hurt2:()=>hurt(P())>=2,discChar:()=>P().discard.some(c=>CARDS[c.k].ty==='char'),barr:()=>barOn(P().loc)};
const AV={
beo1:{e:[{op:'wound',n:1},{op:'defeat',n:3,range:0}]},
beo4:{e:[{op:'hurtGain',n:2}]},
beo6:{e:[{op:'draw',n:1,n2:2,if2:['hurt2']}]},
beo7:{e:[{op:'heal',n:2}]},
elf2:{e:[{op:'fightAdj'}]},
elf4:{e:[G_({C:2},{to:'adj'})]},
elf6:{e:[{op:'push',n:1}]},
gal1:{e:[{op:'top',n:3}]},
gal2:{e:[{op:'face',act:'discard',ty:'any',n:2}]},
gal3:{e:[{op:'faceGain',n:3}]},
gal6:{e:[{op:'top',n:1},{op:'draw',n:1}]},
men1:{e:[{op:'troc',d:2}]},
men6:{e:[{op:'troc',c:2}]},
lac1:{e:[{op:'encC',n:3}]},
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
dun2:{e:[{op:'defeat',n:1,range:1,n2:2,if2:['nocube']}]},
dun4:{e:[G_({C:2},{if:['nocube']})]},
dun5:{e:[{op:'face',act:'bottom',if:['nocube']}]},
dun6:{e:[{op:'noWound',if:['nocube']}]},
dun8:{e:[{op:'draw',n:1,if:['nocube']}]},
col1:{e:[{op:'digTake',n:3}]},
col2:{e:[{op:'digItem',n:3}]},
col3:{e:[{op:'digGain',n:2,k:'C'}]},
col5:{e:[{op:'digGain',n:1}]},
col6:{e:[{op:'draw',n:1},{op:'discard',n:1}]},
fer1:{e:[{op:'bar'},{op:'barC',n:3}]},
fer2:{e:[{op:'defeat',n:1,range:0,n2:3,if2:['barr']}]},
fer3:{e:[G_({S:2},{if:['barr']})]},
fer4:{e:[{op:'noWound',if:['barr']}]},
fer5:{e:[{op:'bar'}]},
fer6:{e:[{op:'barTo'}]}};
for(const k in AV)CARDS[k].e=AV[k].e;
// textes
const ALF={
fr:{top1:'Regardez la première carte du deck Ombre ; vous pouvez la glisser sous le deck',nocube:'aucun de vos cubes n’est sur votre lieu',hurt2:'vous avez perdu 2 ❤ ou plus',discChar:'votre défausse contient un Personnage',barr:'une Barricade est sur votre lieu',
 hurtGain:n=>`+1 ⚔️ par ❤ perdu (max ${n})`,faceGain:n=>`Regardez vos cartes Ombre face cachée : +1 ⚔️ pour chacune (max ${n})`,trocD:n=>`Défaussez 1 carte de votre main : piochez ${n} cartes`,trocC:n=>`Défaussez 1 carte de votre main : +${n} ⚔️`,
 encC:n=>`+1 ⚔️ par Rencontre sous votre plateau (max ${n})`,defeatW:'Vainquez 1 ennemi sur votre lieu et 1 sur le lieu d’un autre héros',giftDraw:'Un autre héros pioche 1 carte',toHero:'Allez sur le lieu d’un autre héros',giveSh:'Donnez 1 de vos cartes Ombre face cachée à un autre héros',giftHeal:n=>`+${n} ❤ ; un autre héros gagne 1 ❤`,
 takeA:'Reprenez en main 1 autre carte Allié de votre défausse',resh:'Mélangez votre défausse dans votre deck',topDisc:'Posez 1 carte de votre défausse sur votre deck',
 digTake:n=>`Révélez les ${n} premières cartes de votre deck : prenez-en 1 en main, défaussez les autres`,digItem:n=>`Révélez les ${n} premières cartes de votre deck : prenez les Objets en main, défaussez les autres`,digC:n=>`Révélez et défaussez les ${n} premières cartes de votre deck : gagnez leurs ⚔️`,digAll:()=>'Révélez et défaussez la première carte de votre deck : gagnez ses icônes',
 bar:'Posez 1 Barricade sur votre lieu',barC:n=>`+1 ⚔️ par Barricade sur le plateau central (max ${n})`,barTo:'Allez sur un lieu où il y a une Barricade',pickL:'Où allez-vous ?',pickD:'Votre défausse',pickT:'Cartes révélées',giftT:'Quel héros ?'},
en:{top1:'Look at the top Shadow card; you may slide it under the deck',nocube:'none of your cubes is on your location',hurt2:'you have lost 2 ❤ or more',discChar:'your discard pile has a Character',barr:'a Barricade is on your location',
 hurtGain:n=>`+1 ⚔️ per ❤ lost (max ${n})`,faceGain:n=>`Look at your face-down Shadow cards: +1 ⚔️ for each (max ${n})`,trocD:n=>`Discard 1 card from your hand: draw ${n} cards`,trocC:n=>`Discard 1 card from your hand: +${n} ⚔️`,
 encC:n=>`+1 ⚔️ per Encounter under your board (max ${n})`,defeatW:'Defeat 1 enemy on your location and 1 on another hero’s location',giftDraw:'Another hero draws 1 card',toHero:'Go to another hero’s location',giveSh:'Give 1 of your face-down Shadow cards to another hero',giftHeal:n=>`+${n} ❤; another hero gains 1 ❤`,
 takeA:'Take 1 other Ally card from your discard pile into your hand',resh:'Shuffle your discard pile into your deck',topDisc:'Put 1 card from your discard pile on top of your deck',
 digTake:n=>`Reveal the top ${n} cards of your deck: take 1 into your hand, discard the others`,digItem:n=>`Reveal the top ${n} cards of your deck: take the Items into your hand, discard the others`,digC:n=>`Reveal and discard the top ${n} cards of your deck: gain their ⚔️`,digAll:()=>'Reveal and discard the top card of your deck: gain its icons',
 bar:'Place 1 Barricade on your location',barC:n=>`+1 ⚔️ per Barricade on the main board (max ${n})`,barTo:'Go to a location with a Barricade',pickL:'Where do you go?',pickD:'Your discard pile',pickT:'Revealed cards',giftT:'Which hero?'},
it:{top1:'Guarda la prima carta del mazzo Ombra; puoi metterla sotto il mazzo',nocube:'nessun tuo cubetto è sul tuo luogo',hurt2:'hai perso 2 ❤ o più',discChar:'i tuoi scarti contengono un Personaggio',barr:'una Barricata è sul tuo luogo',
 hurtGain:n=>`+1 ⚔️ per ogni ❤ perso (max ${n})`,faceGain:n=>`Guarda le tue carte Ombra coperte: +1 ⚔️ per ciascuna (max ${n})`,trocD:n=>`Scarta 1 carta dalla mano: pesca ${n} carte`,trocC:n=>`Scarta 1 carta dalla mano: +${n} ⚔️`,
 encC:n=>`+1 ⚔️ per Incontro sotto la tua plancia (max ${n})`,defeatW:'Sconfiggi 1 nemico sul tuo luogo e 1 sul luogo di un altro eroe',giftDraw:'Un altro eroe pesca 1 carta',toHero:'Vai sul luogo di un altro eroe',giveSh:'Dai 1 delle tue carte Ombra coperte a un altro eroe',giftHeal:n=>`+${n} ❤; un altro eroe guadagna 1 ❤`,
 takeA:'Riprendi in mano 1 altra carta Alleato dagli scarti',resh:'Mescola i tuoi scarti nel tuo mazzo',topDisc:'Metti 1 carta dagli scarti in cima al tuo mazzo',
 digTake:n=>`Rivela le prime ${n} carte del tuo mazzo: prendine 1 in mano, scarta le altre`,digItem:n=>`Rivela le prime ${n} carte del tuo mazzo: prendi in mano gli Oggetti, scarta le altre`,digC:n=>`Rivela e scarta le prime ${n} carte del tuo mazzo: ottieni le loro ⚔️`,digAll:()=>'Rivela e scarta la prima carta del tuo mazzo: ottieni le sue icone',
 bar:'Metti 1 Barricata sul tuo luogo',barC:n=>`+1 ⚔️ per Barricata sul tabellone centrale (max ${n})`,barTo:'Vai in un luogo con una Barricata',pickL:'Dove vai?',pickD:'I tuoi scarti',pickT:'Carte rivelate',giftT:'Quale eroe?'}};
for(const g in ALF){Object.assign(FX[g],ALF[g]);FX[g].troc=0}
const ALT=s=>{const F=FX[LANG];return s.op==='troc'?s.d?F.trocD(s.d):F.trocC(s.c):s.op==='top'&&s.n===1?F.top1:s.op==='digGain'?s.k?F.digC(s.n):F.digAll():null};
// prendre la carte du dessus de son deck
function topCard(p){if(!p.deck.length){if(!p.discard.length)return null;p.deck=shuffle(p.discard).map(c=>{delete c.kt;return c});p.discard=[]}const c=p.deck.pop();delete c.kt;return c}
const others=()=>G.players.filter(q=>q!==P());
function giftTo(f){const o=others();if(!o.length)return f(null);const pr=pubScoreS();if(o.length===1)return f(o[0]);modal(FX[LANG].giftT,'',o.map(q=>({l:PN(q),s:-pr(q),f:()=>f(q)})))}
const pubScoreS=()=>q=>{const s=score(q);return s.total-s.sec};
function allyStep(s,next){const p=P(),t=G.turn,l=p.loc,F=FX[LANG];
 switch(s.op){
  case'hurtGain':addIcon('C',Math.min(s.n,hurt(p)));next();return true;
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
function allyYield(s,c){const p=P();switch(s.op){case'hurtGain':return'C'.repeat(Math.min(s.n,hurt(p)));case'encC':return'C'.repeat(Math.min(s.n,p.enc.length));case'faceGain':return'C'.repeat(Math.min(s.n,p.face.length));case'barC':return'C'.repeat(Math.min(s.n,barN()));case'troc':return s.c&&p.hand.length>1?'C'.repeat(s.c):'';default:return''}}
function allyUse(s){const p=P(),l=p.loc;switch(s.op){case'digTake':case'digItem':case'topDisc':case'giftDraw':return true;case'takeA':return p.discard.some(c=>CARDS[c.k].d);case'take':return p.discard.some(c=>CARDS[c.k].ty===s.ty);case'troc':return!!s.d&&p.hand.some(c=>c.k==='cor');case'giveSh':return p.face.length>0;case'defeatW':return G.players.some(q=>cubesAt(q.loc).r||cubesAt(q.loc).b);case'bar':return!isDot(l)&&!barOn(l)&&neighLocs(l).some(x=>cubesAt(x).r);case'giftHeal':return hurt(p)>=2;default:return false}}
// thème de chaque deck, affiché dans la page Cartes
const ALTH={
beo:['Plus fort blessé. Avec Gimli, Sylvebarbe, Éowyn.','Stronger when wounded. With Gimli, Treebeard, Éowyn.','Più forti da feriti. Con Gimli, Barbalbero, Éowyn.'],
elf:['Frapper les lieux voisins. Avec Legolas, Aragorn, Gandalf.','Strike neighbouring locations. With Legolas, Aragorn, Gandalf.','Colpire i luoghi vicini. Con Legolas, Aragorn, Gandalf.'],
gal:['Prévoir et défausser les cartes Ombre. Avec Galadriel, Saroumane.','Foresee and discard Shadow cards. With Galadriel, Saruman.','Prevedere e scartare le carte Ombra. Con Galadriel, Saruman.'],
men:['Défausser pour mieux, même une Corruption. Avec Saroumane, Boromir.','Discard for better, even a Corruption. With Saruman, Boromir.','Scartare per avere di meglio, anche una Corruzione. Con Saruman, Boromir.'],
lac:['Partager avec les autres, compter ses Rencontres. Avec Bilbo.','Share with others, count your Encounters. With Bilbo.','Condividere con gli altri, contare gli Incontri. Con Bilbo.'],
riv:['Reprendre des cartes de la défausse. Avec Elrond, Gandalf.','Take cards back from the discard pile. With Elrond, Gandalf.','Riprendere carte dagli scarti. Con Elrond, Gandalf.'],
dun:['Aller là où l’on n’a pas encore de cube. Avec Aragorn, Éowyn.','Go where you have no cube yet. With Aragorn, Éowyn.','Andare dove non si ha ancora un cubetto. Con Aragorn, Éowyn.'],
col:['Fouiller son propre deck. Avec Gimli, Elrond, Gandalf.','Dig through your own deck. With Gimli, Elrond, Gandalf.','Scavare nel proprio mazzo. Con Gimli, Elrond, Gandalf.'],
fer:['Poser des Barricades et tenir le lieu. Avec Sylvebarbe, Gimli.','Place Barricades and hold the location. With Treebeard, Gimli.','Mettere Barricate e tenere il luogo. Con Barbalbero, Gimli.']};
