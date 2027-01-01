/* ================= boîte de base : 6 héros ; extension Moria : Gimli et Galadriel ;  cartes permanentes et matériel propre ================= */
Object.assign(HEROES,{
 boromir:{hp:6,col:'#4a5a78',main:'C',lots:[6,5,4],n:'Boromir',ti:['Capitaine du Gondor','Captain of Gondor','Capitano di Gondor'],sym:'horn'},
 bilbo:{hp:4,col:'#6f7f2f',main:'I',lots:[6,5,4],n:'Bilbo',ti:['le Cambrioleur','the Burglar','lo Scassinatore'],sym:'pipe'},
 galadriel:{hp:5,col:'#8fa9b8',main:'S',lots:[5,4,3,3],n:'Galadriel',ti:['Dame de la Lumière','Lady of Light','Dama della Luce'],sym:'mir'}});
// prise en main, de 1 à 3
{const d={aragorn:1,legolas:1,gimli:2,eowyn:2,boromir:2,bilbo:2,gandalf:3,galadriel:3};for(const h in d)HEROES[h].dif=d[h];for(const h of['gimli','galadriel']){const x=HEROES[h];delete HEROES[h];HEROES[h]=x;x.ext=1}HEROES.aragorn.lots=[6,5,4];HEROES.eowyn.lots=[4,4,3,3]}
const difTx=h=>'●'.repeat(HEROES[h].dif)+'○'.repeat(3-HEROES[h].dif);
Object.assign(DECKS,{
 boromir:[
  ['h',c('Boromir, Captain of Gondor','hero',2,'CCI',[{op:'gain',g:{C:2,R:1}}])],
  ['denethor',c('Denethor, Steward of Gondor','char',1,'II',[{op:'draw',n:1,n2:2,if2:['fort']}])],
  ['osgiliath',c('Men of Osgiliath','char',1,'C',[{op:'gain',g:{C:3},if:['passage','riviere']}])],
  ['guards',c('Guards of the Citadel','char',1,'V',[{op:'ignW',n:2}])],
  ['knights',c('Knights of Dol Amroth','char',3,'C',[{op:'mv',n:2},{op:'gain',g:{C:1}}])],
  ['horn',c('The Horn of Gondor','item',1,'C',[{op:'perm'}],{perm:'C1',out:[{op:'defeat',n:3,range:1}]})],
  ['shield',c('Great Round Shield','item',1,'V',[{op:'noWound'}])],
  ['belt',c('Golden Belt','item',1,'I',[{op:'gain',g:{I:2},if:['fort','sanctuaire']}])],
  ['tempt',c('A Weapon Against the Enemy','event',1,'R',[{op:'gain',g:{C:4}},{op:'cor',n:1}])],
  ['gondor',c('For Gondor!','event',1,'C',[{op:'perCor',n:3}])],
  ['road',c('The Long Road North','event',3,'',[{op:'mv',n:4,if:['passage','sauvage']}])],
  ['repent',c('Repentance','event',1,'S',[{op:'purge',from:'any'},{op:'heal',n:2}])]],
 bilbo:[
  ['h',c('Bilbo Baggins, Burglar','hero',2,'IIV',[{op:'mv',n:2},{op:'encDisc',n:1}])],
  ['bofur',c('Bofur, Old Companion','char',1,'C',[{op:'defeat',n:1,range:0},{op:'draw',n:1,if:['colonie']}])],
  ['gaffer',c('Gaffer Gamgee','char',1,'I',[{op:'heal',n:2},{op:'purge',if:['colonie']}])],
  ['ori',c('Ori, Keeper of Tales','char',1,'S',[{op:'encRe'}])],
  ['sting',c('Sting','item',1,'C',[{op:'perm'}],{perm:'C1',out:[{op:'defeat',n:3,range:0}]})],
  ['ring',c('The Magic Ring','item',1,'R',[{op:'noWound'},{op:'eyeMe'}])],
  ['mithril',c('Mithril Coat','item',1,'V',[{op:'ignW',n:2}])],
  ['book',c('The Red Book','item',1,'S',[{op:'encDraw',n:2}])],
  ['oldmap',c('Map of Wilderland','item',2,'I',[{op:'encSwap'},{op:'mv',n:2}])],
  ['riddles',c('Riddles in the Dark','event',1,'I',[{op:'encGain',n:2}])],
  ['back',c('There and Back Again','event',3,'',[{op:'mv',n:4,if:['colonie','fort']}])],
  ['luck',c("Burglar's Luck",'event',1,'R',[{op:'encFree'}])]],
 galadriel:[
  ['h',c('Galadriel, Lady of Light','hero',1,'SSV',[{op:'top',n:3},{op:'draw',n:1}])],
  ['rumil',c('Rúmil & Orophin','char',1,'CC',[{op:'defeat',n:1,range:1,n2:2,if2:['foret']}])],
  ['maidens',c('Maidens of the Golden Wood','char',2,'I',[{op:'heal',n:2},{op:'purge'}])],
  ['weavers',c('Weavers of Lórien','char',1,'V',[{op:'ignW',n:2}])],
  ['nenya',c('Nenya, Ring of Adamant','item',1,'R',[{op:'perm'}],{perm:'V1',out:null})],
  ['boat',c('Swan-ship','item',2,'',[{op:'river'},{op:'draw',n:1}])],
  ['earth',c('Earth of Lórien','item',1,'S',[{op:'gain',g:{S:2},if:['foret','sanctuaire']}])],
  ['harp',c('Silver Harp','item',1,'I',[{op:'draw',n:1,n2:2,if2:['fort','sanctuaire']}])],
  ['vision',c('Visions in the Water','event',1,'S',[{op:'face',act:'discard',ty:'ene'}])],
  ['song',c('Song of Eldamar','event',1,'CC',[{op:'push',n:'all'}])],
  ['refused',c('The Test Refused','event',1,'R',[{op:'purge',from:'any'},{op:'gain',g:{C:3},to:'big'}])],
  ['stream',c('Down the Silverlode','event',3,'',[{op:'mv',n:4,if:['riviere','foret']}])]]});
// une carte permanente par deck : elle reste en jeu, puis on peut la défausser pour un effet fort
{const D=(h,k)=>DECKS[h].find(x=>x[0]===k)[1],S=(h,k,perm,out)=>Object.assign(D(h,k),{e:[{op:'perm'}],perm,out});
 S('aragorn','narsil','C1',[{op:'gain',g:{C:4},to:'big'}]);D('aragorn','h').e=D('aragorn','h').e.slice(0,2);
 S('legolas','bow','adj',[{op:'defeat',n:3,range:2}]);
 S('gimli','axe','crowd',[{op:'defAll',n:0}]);
 S('eowyn','shield','ign1',[{op:'noWound'}]);
 S('gandalf','staff','S1',[{op:'defAll',n:1}]);
 D('gandalf','bilbo').n='Barliman Butterbur';
 D('gandalf','h').e=[{op:'spells'},{op:'purge',from:'any'},{op:'gain',g:{S:1}}]}
{const a=DECKS.gimli,b=DECKS.galadriel;delete DECKS.gimli;delete DECKS.galadriel;DECKS.gimli=a;DECKS.galadriel=b}
for(const h of['boromir','bilbo','galadriel'])for(const[k,d]of DECKS[h]){d.hero=h;CARDS[h+'_'+k]=d}
Object.assign(PERSO,{
 boromir:[{t:'passage',c:'CC?',n:['Tenir le passage','Hold the Pass','Tenere il passo']},{t:'fort',c:'ICC?',n:['Demander des renforts','Ask for Aid','Chiedere aiuto']}],
 bilbo:[{t:'colonie',c:'IS?',n:['Une pipe et des nouvelles','A Pipe and some News','Una pipa e qualche notizia']},{t:'fort',c:'IIS?',n:['Invité d’honneur','Guest of Honour','Ospite d’onore']}],
 galadriel:[{t:'foret',c:'SI?',n:['Veiller sur les bois','Watch over the Woods','Vegliare sui boschi']},{t:'sanctuaire',c:'SSI?',n:['Réunir les Sages','Gather the Wise','Riunire i Saggi']}]});
Object.assign(EPR,{boromir:['CI','life','ways'],bilbo:['IC','vig','encs'],galadriel:['SI','draw','safe']});
Object.assign(LEGS,{boromir:'pact',bilbo:'homes',galadriel:'rivers'});
Object.assign(SCOREF,{ways:p=>2*mkIn(p,'passage').length,pact:p=>corruptCount(p),encs:p=>p.enc.length,homes:p=>2*mkIn(p,'colonie').length,safe:p=>Object.keys(p.mk).filter(l=>!foesAt(l)).length,rivers:p=>2*mkIn(p,'riviere').length});
Object.assign(BTX,{ways:['2 gloire par lieu [[passage]] avec votre cube','2 glory per [[passage]] location with your cube','2 gloria per luogo [[passage]] con un tuo cubetto'],pact:['1 gloire par Corruption dans votre deck','1 glory per Corruption in your deck','1 gloria per Corruzione nel tuo mazzo'],IC:['1 fois par tour : 1 👑 compte comme 1 ⚔️','Once per turn: 1 👑 counts as 1 ⚔️','1 volta per turno: 1 👑 vale 1 ⚔️'],SI:['1 fois par tour : 1 📜 compte comme 1 👑','Once per turn: 1 📜 counts as 1 👑','1 volta per turno: 1 📜 vale 1 👑'],
 encs:['1 gloire par Rencontre résolue','1 glory per Encounter resolved','1 gloria per Incontro risolto'],homes:['2 gloire par lieu [[colonie]] avec votre cube','2 glory per [[colonie]] location with your cube','2 gloria per luogo [[colonie]] con un tuo cubetto'],safe:['1 gloire par lieu sans ennemi avec votre cube','1 glory per location with your cube and no enemy','1 gloria per luogo senza nemici con un tuo cubetto'],rivers:['2 gloire par lieu [[riviere]] avec votre cube','2 glory per [[riviere]] location with your cube','2 gloria per luogo [[riviere]] con un tuo cubetto']});
Object.assign(LORE,{boromir:{voy:['Fils de l’Intendant','Son of the Steward','Figlio del Sovrintendente'],end:['Endurance du Gondor','Endurance of Gondor','Resistenza di Gondor'],her:['Désir de l’Anneau','Desire for the Ring','Desiderio dell’Anello']},
 bilbo:{voy:['Chance de Hobbit','A Hobbit’s Luck','Fortuna di Hobbit'],end:['Pieds légers','Light Feet','Piedi leggeri'],her:['Un aller et retour','There and Back','Andata e ritorno']},
 galadriel:{voy:['Don des Galadhrim','Gift of the Galadhrim','Dono dei Galadhrim'],end:['Sagesse des Noldor','Wisdom of the Noldor','Saggezza dei Noldor'],her:['Gardienne de Nenya','Keeper of Nenya','Custode di Nenya']}});

/* ---------- textes ---------- */
Object.assign(FX.fr,{perCor:n=>`+1 ⚔️ par Corruption dans votre main et votre défausse (max ${n})`,encDisc:n=>`Ce tour, votre prochaine Rencontre coûte ${n} icône de moins`,encRe:'Appliquez à nouveau l’effet d’une Rencontre glissée sous votre plateau',encDraw:n=>`Piochez 1 carte par Rencontre sous votre plateau (max ${n})`,encSwap:'Remettez 1 Rencontre visible sous la pioche et révélez-en une autre',encGain:n=>`Choisissez ⚔️, 👑 ou 📜 : +1 par Rencontre sous votre plateau (max ${n})`,encFree:'Résolvez la Rencontre de votre lieu sans payer son coût, même s’il y a des ennemis',eyeMe:'Prenez le jeton Œil',spells:'Redressez tous vos Sorts',defAll:n=>`Vainquez tous les [[orc]] de votre lieu${n?' et des lieux voisins':''}`});
Object.assign(FX.en,{perCor:n=>`+1 ⚔️ per Corruption in your hand and discard pile (max ${n})`,encDisc:n=>`This turn, your next Encounter costs ${n} icon less`,encRe:'Apply again the effect of an Encounter under your board',encDraw:n=>`Draw 1 card per Encounter under your board (max ${n})`,encSwap:'Put 1 visible Encounter at the bottom of its pile and reveal another',encGain:n=>`Choose ⚔️, 👑 or 📜: +1 per Encounter under your board (max ${n})`,encFree:'Resolve the Encounter on your location without paying its cost, even if there are enemies',eyeMe:'Take the Eye token',spells:'Ready all your Spells',defAll:n=>`Defeat every [[orc]] on your location${n?' and on neighbouring ones':''}`});
Object.assign(FX.it,{perCor:n=>`+1 ⚔️ per ogni Corruzione nella mano e negli scarti (max ${n})`,encDisc:n=>`In questo turno il tuo prossimo Incontro costa ${n} icona in meno`,encRe:'Applica di nuovo l’effetto di un Incontro sotto la tua plancia',encDraw:n=>`Pesca 1 carta per ogni Incontro sotto la tua plancia (max ${n})`,encSwap:'Metti 1 Incontro visibile in fondo al mazzetto e rivelane un altro',encGain:n=>`Scegli ⚔️, 👑 o 📜: +1 per ogni Incontro sotto la tua plancia (max ${n})`,encFree:'Risolvi l’Incontro del tuo luogo senza pagarne il costo, anche se ci sono nemici',eyeMe:'Prendi il segnalino Occhio',spells:'Raddrizza tutti i tuoi Incantesimi',defAll:n=>`Sconfiggi tutti gli [[orc]] del tuo luogo${n?' e dei luoghi vicini':''}`});
const PTX={C1:['+1 ⚔️ par tour','+1 ⚔️ per turn','+1 ⚔️ per turno'],S1:['+1 📜 par tour','+1 📜 per turn','+1 📜 per turno'],V1:['+1 🌿','+1 🌿','+1 🌿'],adj:['combattez aussi sur les lieux voisins, avec +1 ⚔️ par tour','fight on neighbouring locations too, with +1 ⚔️ per turn','combatti anche nei luoghi vicini, con +1 ⚔️ per turno'],crowd:['+1 ⚔️ par tour contre 2 ennemis ou plus sur votre lieu','+1 ⚔️ per turn against 2 or more enemies on your location','+1 ⚔️ per turno contro 2 o più nemici sul tuo luogo'],ign1:['ignorez 1 blessure en fin de tour','ignore 1 wound at the end of your turn','ignora 1 ferita a fine turno']};
const HX=()=>({fr:{inP:'En jeu',out:'Défaussez',outB:'Défausser',perW:'Cartes en jeu',can:'annulez une carte Ombre que vous révélez',canB:'Défausser Nenya : annuler cette carte',res:'Résoudre la carte',dif:'Prise en main',flip:'Retourner',axe:'Jetons Hache',axeB:'−1 Hache : +1 ⚔️',gear:'Matériel propre',mirT:'Le Miroir de Galadriel',mirQ:'Regardez vos cartes Ombre face cachée. Vous pouvez en échanger 1 avec celle du Miroir.',mirS:'Échanger avec « {n} »',mirK:'Ne rien échanger',mirC:'Carte du Miroir',cast:'Lancer',used:'épuisé',encW:'Quelle Rencontre ?',encN:'Aucune Rencontre ne convient.',spW:'Sort',L:{permIn:'{p} met en jeu {c}.',permOut:'{p} défausse {c}.',cancel:'{p} annule {n}.',cast:'{p} lance {n}.',flip:'{p} retourne sa carte : {n}.',mir:'{p} échange une carte Ombre avec le Miroir.'}},
 en:{inP:'In play',out:'Discard',outB:'Discard',perW:'Cards in play',can:'cancel a Shadow card you reveal',canB:'Discard Nenya: cancel this card',res:'Resolve the card',dif:'Difficulty',flip:'Flip',axe:'Axe tokens',axeB:'−1 Axe: +1 ⚔️',gear:'Own components',mirT:'The Mirror of Galadriel',mirQ:'Look at your face-down Shadow cards. You may swap 1 of them with the one in the Mirror.',mirS:'Swap with “{n}”',mirK:'Swap nothing',mirC:'Mirror card',cast:'Cast',used:'used',encW:'Which Encounter?',encN:'No Encounter fits.',spW:'Spell',L:{permIn:'{p} puts {c} into play.',permOut:'{p} discards {c}.',cancel:'{p} cancels {n}.',cast:'{p} casts {n}.',flip:'{p} flips their card: {n}.',mir:'{p} swaps a Shadow card with the Mirror.'}},
 it:{inP:'In gioco',out:'Scarta',outB:'Scarta',perW:'Carte in gioco',can:'annulla una carta Ombra che riveli',canB:'Scarta Nenya: annulla questa carta',res:'Risolvi la carta',dif:'Difficoltà',flip:'Gira',axe:'Segnalini Ascia',axeB:'−1 Ascia: +1 ⚔️',gear:'Materiale proprio',mirT:'Lo Specchio di Galadriel',mirQ:'Guarda le tue carte Ombra coperte. Puoi scambiarne 1 con quella dello Specchio.',mirS:'Scambia con «{n}»',mirK:'Non scambiare',mirC:'Carta dello Specchio',cast:'Lancia',used:'esaurito',encW:'Quale Incontro?',encN:'Nessun Incontro adatto.',spW:'Incantesimo',L:{permIn:'{p} mette in gioco {c}.',permOut:'{p} scarta {c}.',cancel:'{p} annulla {n}.',cast:'{p} lancia {n}.',flip:'{p} gira la sua carta: {n}.',mir:'{p} scambia una carta Ombra con lo Specchio.'}}}[LANG]);
const hlog=(k,o)=>{G.log.unshift(plain(fmt(HX().L[k],o)))};
function permTx(D){const X=HX(),o=D.out?D.out.map(stepTxt).join(FX[LANG].and):X.can,s=LANG==='fr'?' :':':';const low=x=>x.charAt(0).toLowerCase()+x.slice(1);return emo(`<b>${X.inP}${s}</b> ${PTX[D.perm][LI()]}.<br><b>${X.out}${s}</b> ${low(o)}.`)}
// Sorts de Gandalf
const SPELLS=[
 {k:'flash',a:'gandalf_secretfire',e:[{op:'defeat',n:2,range:0,only:'orc'}],n:['Éclair aveuglant','Blinding Flash','Lampo accecante']},
 {k:'shut',a:'elf3',e:[{op:'push',n:'orcs'}],n:['Mot de fermeture','Shutting Spell','Parola di chiusura']},
 {k:'word',a:'gandalf_counsel',e:[{op:'gain',g:{S:2}}],n:['Mot de commandement','Word of Command','Parola di comando']},
 {k:'haste',a:'gandalf_pilgrim',e:[{op:'mv',n:3}],n:['Hâte du Pèlerin','Pilgrim’s Haste','Fretta del Pellegrino']}];
const spellTx=s=>{const x=emo(s.e.map(stepTxt).join(FX[LANG].and));return x+'.'};
// grandes cartes de matériel propre
const GEAR={
 gimli:[{a:'gimli_baruk',n:['Haches de Gimli','Gimli’s Axes','Asce di Gimli'],tx:['Gagnez 1 jeton Hache par blessure subie (3 au plus). Dépensez-en 1 : +1 ⚔️.','Gain 1 Axe token per wound you take (3 at most). Spend 1: +1 ⚔️.','Ottieni 1 segnalino Ascia per ogni ferita subita (al massimo 3). Spendine 1: +1 ⚔️.']}],
 eowyn:[{a:'eowyn_dernhelm',n:['Sous le nom de Dernhelm','Under the Name of Dernhelm','Sotto il nome di Dernhelm'],tx:['Les Nazgûl ne vous blessent pas en fin de tour. 1 fois par tour, vous pouvez retourner cette carte.','Nazgûl do not wound you at the end of your turn. Once per turn, you may flip this card.','I Nazgûl non ti feriscono a fine turno. 1 volta per turno puoi girare questa carta.']},{a:'eowyn_noman',n:['Éowyn, fille d’Éomund','Éowyn, Daughter of Éomund','Éowyn, figlia di Éomund'],tx:['+2 ⚔️ par tour contre un Nazgûl ou le chef. 1 fois par tour, vous pouvez retourner cette carte.','+2 ⚔️ per turn against a Nazgûl or the chief. Once per turn, you may flip this card.','+2 ⚔️ per turno contro un Nazgûl o il capo. 1 volta per turno puoi girare questa carta.']}],
 galadriel:[{a:'galadriel_vision',n:['Le Miroir de Galadriel','The Mirror of Galadriel','Lo Specchio di Galadriel'],tx:['Mise en place : 1 carte Ombre, face visible, à côté de cette carte. Au début de votre tour, regardez vos cartes Ombre et échangez-en 1, si vous voulez, avec celle du Miroir.','Setup: 1 Shadow card, face up, beside this card. At the start of your turn, look at your Shadow cards and swap 1, if you wish, with the Mirror’s.','Preparazione: 1 carta Ombra, scoperta, accanto a questa carta. All’inizio del turno guarda le tue carte Ombra e scambiane 1, se vuoi, con quella dello Specchio.']}]};

/* ---------- moteur ---------- */
const hasP=(p,k)=>(p.perm||[]).some(c=>CARDS[c.k].perm===k);
function gearInit(p){p.perm=[];if(p.hero==='gimli')p.axe=0;if(p.hero==='eowyn')p.side=0;if(p.hero==='gandalf')p.sp=SPELLS.map(()=>1);if(p.hero==='galadriel'&&G.shadow.length)p.mir=G.shadow.pop()}
// ce que les cartes en jeu donnent au début du tour
function gearTurn(p,t){for(const c of p.perm||[])permOn(CARDS[c.k].perm,t);if(p.hero==='eowyn'&&p.side)t.rp.big+=2;return t}
function permOn(k,t){if(k==='C1')t.pool.C++;if(k==='S1')t.pool.S++;if(k==='adj'){t.fightAdj=true;t.rp.adj++}if(k==='crowd')t.rp.crowd=(t.rp.crowd||0)+1;if(k==='ign1')t.ignW++}
function permPlay(c){const p=P();p.played=p.played.filter(x=>x!==c);p.perm.push(c);permOn(CARDS[c.k].perm,G.turn);hlog('permIn',{p:PN(p),c:CN(c.k)})}
function permOut(u){const p=P(),c=p.perm.find(x=>x.u===u);if(!c||G.phase!=='main'||!CARDS[c.k].out)return;p.perm=p.perm.filter(x=>x!==c);p.discard.push(c);hlog('permOut',{p:PN(p),c:CN(c.k)});runSteps(CARDS[c.k].out.slice(),()=>{checkEnd();render()})}
function castSpell(i){const p=P();if(G.phase!=='main'||!p.sp||!p.sp[i])return;p.sp[i]=0;hlog('cast',{p:PN(p),n:SPELLS[i].n[LI()]});runSteps(SPELLS[i].e.slice(),()=>{checkEnd();render()})}
function useAxe(){const p=P();if(G.phase!=='main'||!p.axe)return;p.axe--;G.turn.pool.C++;render()}
function flipCard(){const p=P(),t=G.turn;if(G.phase!=='main'||p.hero!=='eowyn'||t.used.flip)return;t.used.flip=1;p.side=p.side?0:1;t.rp.big=p.side?t.rp.big+2:Math.max(0,t.rp.big-2);hlog('flip',{p:PN(p),n:GEAR.eowyn[p.side].n[LI()]});render()}
const shBad=k=>({mov:9,ene:5,tre:4,thr:2})[SH[k].t];
function mirror(next){const p=P(),X=HX();if(!p.mir||!p.face.length)return next();const w=[...p.face].sort((a,b)=>shBad(b)-shBad(a))[0];
 modal(X.mirT,`<p>${esc(X.mirQ)}</p><div class="cards"><div class="mirc"><b>${esc(X.mirC)}</b>${shadowCardHTML(p.mir)}</div>${p.face.map(k=>shadowCardHTML(k)).join('')}</div>`,p.face.map((k,i)=>({l:fmt(X.mirS,{n:SN(k)}),s:shBad(k)-shBad(p.mir)+(k===w?.1:0),f:()=>{p.face[i]=p.mir;p.mir=k;hlog('mir',{p:PN(p)});next()}})).concat([{l:X.mirK,s:0,f:next}]))}
function encDo(k,next){const p=P();G.encOn=G.encOn.filter(x=>x!==k);p.enc.push(k);log('encL',{p:PN(p),n:ENC[k].n[LI()]});runSteps(ENC[k].e.slice(),()=>{refillEnc();next()})}
// étapes propres aux nouveaux héros ; renvoie faux si l'étape n'est pas d'ici
function heroStep(s,next){const p=P(),t=G.turn,l=p.loc,X=HX(),pick=(o,f)=>modal(X.encW,'',o.map(k=>({l:`${ENC[k].n[LI()]} : ${plain(ENC[k].tx[LI()])}`,s:ENC[k].v,f:()=>f(k)})));
 switch(s.op){
  case'perm':next();return true;
  case'perCor':t.pool.C+=Math.min(s.n,[...p.hand,...p.discard].filter(c=>c.k==='cor').length);next();return true;
  case'encDisc':t.encDisc=(t.encDisc||0)+s.n;next();return true;
  case'encRe':{const o=[...new Set(p.enc)];if(!o.length)next();else pick(o,k=>runSteps(ENC[k].e.slice(),next));return true}
  case'encDraw':draw(p,Math.min(s.n,p.enc.length));next();return true;
  case'encSwap':{if(!G.encOn.length||!G.enc.length)next();else pick(G.encOn,k=>{G.encOn=G.encOn.filter(x=>x!==k);refillEnc();G.enc.push(k);refillEnc();next()});return true}
  case'encGain':{const n=Math.min(s.n,p.enc.length);if(!n)next();else modal(T().chooseIc,'',['C','I','S'].map(k=>({l:`+${n} ${ICN[k][LI()]}`,s:k==='C'?(foesAt(l)?3:0):1,f:()=>{addIcon(k,n);next()}})));return true}
  case'encFree':{const k=G.encOn.find(x=>ENC[x].loc===l);if(k)encDo(k,next);else next();return true}
  case'eyeMe':G.eye=G.cur;log('eyeL',{p:PN(p)});next();return true;
  case'spells':if(p.sp)p.sp=p.sp.map(()=>1);next();return true;
  case'defAll':for(const x of within(l,s.n))killCubes(x,'r',99);next();return true}
 return false}
/* ---------- IA ---------- */
function aiGear(){const p=P(),l=p.loc,big=G.naz.includes(l)||G.chief===l,c=cubesAt(l);
 for(const x of p.hand)if(CARDS[x.k].perm&&!hasP(p,CARDS[x.k].perm)){play(x.u,'e');return true}
 if(p.hero==='eowyn'&&!G.turn.used.flip&&big&&!p.side){flipCard();return true}
 for(const x of p.perm){const o=CARDS[x.k].out;if(!o)continue;const s=o[0];
  if(s.op==='gain'&&big||s.op==='defAll'&&within(l,s.n).reduce((a,y)=>a+cubesAt(y).r,0)>=3||s.op==='defeat'&&within(l,s.range).reduce((a,y)=>a+cubesAt(y).r+cubesAt(y).b,0)>=3||s.op==='noWound'&&p.hp<=2&&enemyCount(l)>=2&&!p.hand.length){permOut(x.u);return true}}
 if(p.sp){if(p.sp[0]&&c.r>=1){castSpell(0);return true}if(p.sp[1]&&c.r>=4){castSpell(1);return true}const h=p.hand.find(x=>CARDS[x.k].ty==='hero');if(h&&p.sp.filter(x=>!x).length>=3){play(h.u,'e');return true}}
 if(p.hero==='boromir'&&foesAt(l)&&[...p.hand,...p.discard].filter(c=>c.k==='cor').length>=2){const x=p.hand.find(y=>y.k==='boromir_gondor');if(x){play(x.u,'e');return true}}
 if(p.hero==='bilbo')for(const x of p.hand){const o=CARDS[x.k].e.map(s=>s.op);if(o[0]==='encFree'&&G.encOn.some(k=>ENC[k].loc===l)||o[0]==='encRe'&&p.enc.length||o[0]==='encDraw'&&p.enc.length>=2||o[0]==='encGain'&&p.enc.length>=2&&foesAt(l)){play(x.u,'e');return true}}
 return false}
// un coup de pouce du matériel quand il manque une icône à une action
function aiBoost(a){const p=P(),t=G.turn;if(p.axe&&a.cost.some(k=>k==='C'||k==='CS'||k==='?')){const o=t.pool.C;t.pool.C+=p.axe;const r=payPlan(a.cost,a.ctx);t.pool.C=o;if(r){useAxe();return true}}
 if(p.sp&&p.sp[2]&&a.cost.includes('S')){const o=t.pool.S;t.pool.S+=2;const r=payPlan(a.cost,a.ctx);t.pool.S=o;if(r){castSpell(2);return true}}
 return false}
