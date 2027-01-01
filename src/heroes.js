/* ================= boîte de base : 6 héros ; extension Moria : Gimli et Galadriel ;  cartes permanentes et matériel propre ================= */
Object.assign(HEROES,{
 boromir:{hp:6,col:'#4a5a78',main:'C',lots:[6,5,4],n:'Boromir',ti:['Capitaine du Gondor','Captain of Gondor','Capitano di Gondor'],sym:'horn'},
 bilbo:{hp:4,col:'#6f7f2f',main:'I',lots:[6,5,4],n:'Bilbo',ti:['le Cambrioleur','the Burglar','lo Scassinatore'],sym:'pipe'},
 galadriel:{hp:5,col:'#8fa9b8',main:'S',lots:[5,4,3,3],n:'Galadriel',ti:['Dame de la Lumière','Lady of Light','Dama della Luce'],sym:'mir'},
 saruman:{hp:5,col:'#c9c4b4',main:'S',lots:[7,6,5],n:'Saruman',ti:['le Blanc','the White','il Bianco'],sym:'orth'}});

// prise en main, de 1 à 3
{const d={aragorn:1,legolas:1,gimli:2,eowyn:2,boromir:2,bilbo:2,gandalf:3,galadriel:3,saruman:3};for(const h in d)HEROES[h].dif=d[h];for(const h of['gimli','galadriel']){const x=HEROES[h];delete HEROES[h];HEROES[h]=x;x.ext=1}{const x=HEROES.saruman;delete HEROES.saruman;HEROES.saruman=x;x.ext=2}HEROES.aragorn.lots=[6,5,4];HEROES.eowyn.lots=[4,4,3,3]}
const extTx=h=>HEROES[h].ext===1?T().ext:['extension Rohan','Rohan expansion','espansione Rohan'][LI()];
const difTx=h=>'●'.repeat(HEROES[h].dif)+'○'.repeat(3-HEROES[h].dif);
Object.assign(DECKS,{
 saruman:[
  ['h',c('Saruman the White','hero',1,'SRR',[{op:'recDisc',n:1},{op:'choice',g:['C','I','S']}])],
  ['crafts',c('Craftsmen of Orthanc','char',1,'I',[{op:'draw',n:1,n2:2,if2:['fort']}]),2],
  ['palantir',c('Palantír of Orthanc','item',1,'R',[{op:'perm'}],{perm:'V1s',out:[{op:'top',n:5},{op:'eyeMe'}]})],
  ['ringcraft',c('Ring of Saruman','item',1,'R',[{op:'gain',g:{R:2}}]),2],
  ['staff',c('Staff of Power','item',1,'S',[{op:'defeat',n:2,range:1}])],
  ['fire',c('Fire of Orthanc','item',1,'',[{op:'defAll',n:0},{op:'wound',n:1}])],
  ['colours',c('Many Colours','event',1,'R',[{op:'draw',n:3},{op:'cor',n:1}])],
  ['lore',c('Ring-lore','event',1,'S',[{op:'ringGain',n:4}])],
  ['gift',c('A Gift with Two Faces','event',1,'R',[{op:'giveCor'}])],
  ['road',c('The Road to Isengard','event',3,'',[{op:'mv',n:4,if:['passage','sauvage']}])]],
 boromir:[
  ['h',c('Boromir, Captain of Gondor','hero',2,'CCI',[{op:'gain',g:{C:2,R:1}}])],
  ['denethor',c('Denethor, Steward of Gondor','char',1,'II',[{op:'draw',n:1,n2:2,if2:['fort']}])],
  ['knights',c('Knights of Dol Amroth','char',3,'C',[{op:'mv',n:2},{op:'gain',g:{C:1}}]),2],
  ['horn',c('The Horn of Gondor','item',1,'C',[{op:'perm'}],{perm:'C1',out:[{op:'defeat',n:3,range:1}]})],
  ['shield',c('Great Round Shield','item',1,'V',[{op:'noWound'}]),2],
  ['belt',c('Golden Belt','item',1,'I',[{op:'gain',g:{I:2},if:['fort','sanctuaire']}])],
  ['tempt',c('A Weapon Against the Enemy','event',1,'R',[{op:'gain',g:{C:4}},{op:'cor',n:1}])],
  ['gondor',c('For Gondor!','event',1,'C',[{op:'perCor',n:3}])],
  ['road',c('The Long Road North','event',3,'',[{op:'mv',n:4,if:['passage','sauvage']}])],
  ['repent',c('Repentance','event',1,'S',[{op:'purge',from:'any'},{op:'heal',n:2}])]],
 bilbo:[
  ['h',c('Bilbo Baggins, Burglar','hero',2,'IIV',[{op:'mv',n:2},{op:'encDisc',n:1}])],
  ['bofur',c('Bofur, Old Companion','char',1,'C',[{op:'defeat',n:1,range:0},{op:'draw',n:1,if:['colonie']}])],
  ['gaffer',c('Gaffer Gamgee','char',1,'I',[{op:'heal',n:2},{op:'purge',if:['colonie']}])],
  ['sting',c('Sting','item',1,'C',[{op:'perm'}],{perm:'C1',out:[{op:'defeat',n:3,range:0}]})],
  ['ring',c('The Magic Ring','item',1,'R',[{op:'noWound'},{op:'eyeMe'}])],
  ['mithril',c('Mithril Coat','item',1,'V',[{op:'ignW',n:2}])],
  ['book',c('The Red Book','item',1,'S',[{op:'encDraw',n:2}]),2],
  ['riddles',c('Riddles in the Dark','event',1,'I',[{op:'encGain',n:2}]),2],
  ['back',c('There and Back Again','event',3,'',[{op:'mv',n:4,if:['colonie','fort']}])],
  ['luck',c("Burglar's Luck",'event',1,'R',[{op:'encFree'}])]],
 galadriel:[
  ['h',c('Galadriel, Lady of Light','hero',1,'SSV',[{op:'top',n:3},{op:'draw',n:1}])],
  ['rumil',c('Rúmil & Orophin','char',1,'CC',[{op:'defeat',n:1,range:1,n2:2,if2:['foret']}])],
  ['maidens',c('Maidens of the Golden Wood','char',2,'I',[{op:'heal',n:2},{op:'purge'}])],
  ['weavers',c('Weavers of Lórien','char',1,'V',[{op:'ignW',n:2}])],
  ['nenya',c('Nenya, Ring of Adamant','item',1,'R',[{op:'perm'}],{perm:'V1',out:null})],
  ['boat',c('Swan-ship','item',2,'',[{op:'river'},{op:'draw',n:1}]),2],
  ['harp',c('Silver Harp','item',1,'I',[{op:'draw',n:1,n2:2,if2:['fort','sanctuaire']}])],
  ['vision',c('Visions in the Water','event',1,'S',[{op:'face',act:'discard',ty:'ene'}]),2],
  ['song',c('Song of Eldamar','event',1,'CC',[{op:'push',n:'all'}])],
  ['refused',c('The Test Refused','event',1,'R',[{op:'purge',from:'any'},{op:'gain',g:{C:3},to:'big'}])]]});
// une carte permanente par deck : elle reste en jeu, puis on peut la défausser pour un effet fort
{const D=(h,k)=>DECKS[h].find(x=>x[0]===k)[1],S=(h,k,perm,out)=>Object.assign(D(h,k),{e:[{op:'perm'}],perm,out});
 S('aragorn','narsil','C1',[{op:'gain',g:{C:4},to:'big'}]);D('aragorn','h').e=D('aragorn','h').e.slice(0,2);
 S('legolas','bow','adj',[{op:'defeat',n:3,range:2}]);
 S('gimli','axe','crowd',[{op:'defAll',n:0}]);
 S('eowyn','shield','ign1',[{op:'noWound'}]);
 S('gandalf','staff','S1',[{op:'defAll',n:1}]);
 D('gandalf','h').e=[{op:'spells'},{op:'purge',from:'any'},{op:'gain',g:{S:1}}]}
{const a=DECKS.gimli,b=DECKS.galadriel;delete DECKS.gimli;delete DECKS.galadriel;DECKS.gimli=a;DECKS.galadriel=b;const s=DECKS.saruman;delete DECKS.saruman;DECKS.saruman=s}
for(const h of['boromir','bilbo','galadriel','saruman'])for(const[k,d]of DECKS[h]){d.hero=h;CARDS[h+'_'+k]=d}
Object.assign(PERSO,{
 saruman:[{t:'colonie',c:'IS?',n:['Parole persuasive','Persuasive Words','Parole persuasive']},{t:'fort',c:'ISS?',n:['Siéger au Conseil','A Seat on the Council','Un seggio nel Consiglio']}],
 boromir:[{t:'passage',c:'CC?',n:['Tenir le passage','Hold the Pass','Tenere il passo']},{t:'fort',c:'ICC?',n:['Demander des renforts','Ask for Aid','Chiedere aiuto']}],
 bilbo:[{t:'colonie',c:'IS?',n:['Une pipe et des nouvelles','A Pipe and some News','Una pipa e qualche notizia']},{t:'fort',c:'IIS?',n:['Invité d’honneur','Guest of Honour','Ospite d’onore']}],
 galadriel:[{t:'foret',c:'SI?',n:['Veiller sur les bois','Watch over the Woods','Vegliare sui boschi']},{t:'sanctuaire',c:'SSI?',n:['Réunir les Sages','Gather the Wise','Riunire i Saggi']}]});
Object.assign(EPR,{saruman:['SC','vig','cleaner'],boromir:['CI','life','ways'],bilbo:['IC','vig','encs'],galadriel:['SI','draw','safe']});
Object.assign(LEGS,{saruman:'wilds',boromir:'pact',bilbo:'homes',galadriel:'rivers'});
Object.assign(SCOREF,{cleaner:p=>{const m=Math.max(0,...G.players.filter(q=>q!==p).map(corruptCount)),c=corruptCount(p);return m>c?3:m===c?1:0},wilds:p=>mkIn(p,'sauvage').length,ways:p=>2*mkIn(p,'passage').length,pact:p=>corruptCount(p),encs:p=>p.enc.length,homes:p=>2*mkIn(p,'colonie').length,safe:p=>Object.keys(p.mk).filter(l=>!foesAt(l)).length,rivers:p=>2*mkIn(p,'riviere').length});
Object.assign(BTX,{cleaner:['3 gloire si un autre héros a plus de Corruption que vous, 1 à égalité','3 glory if another hero has more Corruption than you, 1 if tied','3 gloria se un altro eroe ha più Corruzione di te, 1 in parità'],wilds:['1 gloire par lieu [[sauvage]] avec votre cube','1 glory per [[sauvage]] location with your cube','1 gloria per luogo [[sauvage]] con un tuo cubetto'],ways:['2 gloire par lieu [[passage]] avec votre cube','2 glory per [[passage]] location with your cube','2 gloria per luogo [[passage]] con un tuo cubetto'],pact:['1 gloire par Corruption dans votre deck','1 glory per Corruption in your deck','1 gloria per Corruzione nel tuo mazzo'],IC:['1 fois par tour : 1 👑 compte comme 1 ⚔️','Once per turn: 1 👑 counts as 1 ⚔️','1 volta per turno: 1 👑 vale 1 ⚔️'],SI:['1 fois par tour : 1 📜 compte comme 1 👑','Once per turn: 1 📜 counts as 1 👑','1 volta per turno: 1 📜 vale 1 👑'],
 encs:['1 gloire par Rencontre résolue','1 glory per Encounter resolved','1 gloria per Incontro risolto'],homes:['2 gloire par lieu [[colonie]] avec votre cube','2 glory per [[colonie]] location with your cube','2 gloria per luogo [[colonie]] con un tuo cubetto'],safe:['1 gloire par lieu sans ennemi avec votre cube','1 glory per location with your cube and no enemy','1 gloria per luogo senza nemici con un tuo cubetto'],rivers:['2 gloire par lieu [[riviere]] avec votre cube','2 glory per [[riviere]] location with your cube','2 gloria per luogo [[riviere]] con un tuo cubetto']});
Object.assign(LORE,{saruman:{voy:['Voix de Saroumane','Voice of Saruman','Voce di Saruman'],end:['Science des Anneaux','Lore of the Rings','Scienza degli Anelli'],her:['Seigneur d’Orthanc','Lord of Orthanc','Signore di Orthanc']},
 boromir:{voy:['Fils de l’Intendant','Son of the Steward','Figlio del Sovrintendente'],end:['Endurance du Gondor','Endurance of Gondor','Resistenza di Gondor'],her:['Désir de l’Anneau','Desire for the Ring','Desiderio dell’Anello']},
 bilbo:{voy:['Chance de Hobbit','A Hobbit’s Luck','Fortuna di Hobbit'],end:['Pieds légers','Light Feet','Piedi leggeri'],her:['Un aller et retour','There and Back','Andata e ritorno']},
 galadriel:{voy:['Don des Galadhrim','Gift of the Galadhrim','Dono dei Galadhrim'],end:['Sagesse des Noldor','Wisdom of the Noldor','Saggezza dei Noldor'],her:['Gardienne de Nenya','Keeper of Nenya','Custode di Nenya']}});

/* ---------- textes ---------- */
Object.assign(FX.fr,{ringGain:n=>`+1 ⚔️ par 💍 utilisé ce tour (max ${n})`,giveCor:'Donnez 1 Corruption de votre main ou de votre défausse à un autre héros, qui la met dans sa défausse',perCor:n=>`+1 ⚔️ par Corruption dans votre main et votre défausse (max ${n})`,encDisc:n=>`Ce tour, votre prochaine Rencontre coûte ${n} icône de moins`,encRe:'Appliquez à nouveau l’effet d’une Rencontre glissée sous votre plateau',encDraw:n=>`Piochez 1 carte par Rencontre sous votre plateau (max ${n})`,encSwap:'Remettez 1 Rencontre visible sous la pioche et révélez-en une autre',encGain:n=>`Choisissez ⚔️, 👑 ou 📜 : +1 par Rencontre sous votre plateau (max ${n})`,encFree:'Résolvez une Rencontre du type de votre lieu sans payer son coût, même s’il y a des ennemis',eyeMe:'Prenez le jeton Œil',spells:'Redressez tous vos Sorts',defAll:n=>`Vainquez tous les [[orc]] de votre lieu${n?' et des lieux voisins':''}`});
Object.assign(FX.en,{ringGain:n=>`+1 ⚔️ per 💍 used this turn (max ${n})`,giveCor:'Give 1 Corruption from your hand or discard pile to another hero, who puts it in their discard pile',perCor:n=>`+1 ⚔️ per Corruption in your hand and discard pile (max ${n})`,encDisc:n=>`This turn, your next Encounter costs ${n} icon less`,encRe:'Apply again the effect of an Encounter under your board',encDraw:n=>`Draw 1 card per Encounter under your board (max ${n})`,encSwap:'Put 1 visible Encounter at the bottom of its pile and reveal another',encGain:n=>`Choose ⚔️, 👑 or 📜: +1 per Encounter under your board (max ${n})`,encFree:'Resolve an Encounter matching your location’s type without paying its cost, even if there are enemies',eyeMe:'Take the Eye token',spells:'Ready all your Spells',defAll:n=>`Defeat every [[orc]] on your location${n?' and on neighbouring ones':''}`});
Object.assign(FX.it,{ringGain:n=>`+1 ⚔️ per ogni 💍 usato in questo turno (max ${n})`,giveCor:'Dai 1 Corruzione della tua mano o dei tuoi scarti a un altro eroe, che la mette nei suoi scarti',perCor:n=>`+1 ⚔️ per ogni Corruzione nella mano e negli scarti (max ${n})`,encDisc:n=>`In questo turno il tuo prossimo Incontro costa ${n} icona in meno`,encRe:'Applica di nuovo l’effetto di un Incontro sotto la tua plancia',encDraw:n=>`Pesca 1 carta per ogni Incontro sotto la tua plancia (max ${n})`,encSwap:'Metti 1 Incontro visibile in fondo al mazzetto e rivelane un altro',encGain:n=>`Scegli ⚔️, 👑 o 📜: +1 per ogni Incontro sotto la tua plancia (max ${n})`,encFree:'Risolvi un Incontro del tipo del tuo luogo senza pagarne il costo, anche se ci sono nemici',eyeMe:'Prendi il segnalino Occhio',spells:'Raddrizza tutti i tuoi Incantesimi',defAll:n=>`Sconfiggi tutti gli [[orc]] del tuo luogo${n?' e dei luoghi vicini':''}`});
const PTX={V1s:['au début du tour, regardez la 1re carte Ombre ; vous pouvez la glisser sous le deck','look at the top Shadow card at the start of your turn; you may slide it under the deck','guarda la 1ª carta del mazzo Ombra a inizio turno; puoi metterla sotto il mazzo'],C1:['+1 ⚔️ par tour','+1 ⚔️ per turn','+1 ⚔️ per turno'],S1:['+1 📜 par tour','+1 📜 per turn','+1 📜 per turno'],V1:['+1 🌿','+1 🌿','+1 🌿'],adj:['combattez aussi sur les lieux voisins, avec +1 ⚔️ par tour','fight on neighbouring locations too, with +1 ⚔️ per turn','combatti anche nei luoghi vicini, con +1 ⚔️ per turno'],crowd:['+1 ⚔️ par tour contre 2 ennemis ou plus sur votre lieu','+1 ⚔️ per turn against 2 or more enemies on your location','+1 ⚔️ per turno contro 2 o più nemici sul tuo luogo'],ign1:['ignorez 1 blessure en fin de tour','ignore 1 wound at the end of your turn','ignora 1 ferita a fine turno']};
const HX=()=>({fr:{inP:'En jeu',out:'Défaussez',outB:'Défausser',perW:'Cartes en jeu',can:'annulez une carte Ombre que vous révélez',canB:'Défausser Nenya : annuler cette carte',res:'Résoudre la carte',dif:'Prise en main',flip:'Retourner',axe:'Jetons Hache',axeB:'−1 Hache : +1 ⚔️',gear:'Matériel propre',mirT:'Le Miroir de Galadriel',mirQ:'Regardez vos cartes Ombre face cachée. Vous pouvez en échanger 1 avec celle du Miroir.',mirS:'Échanger avec « {n} »',mirK:'Ne rien échanger',mirC:'Carte du Miroir',cast:'Lancer',used:'épuisé',encW:'Quelle Rencontre ?',encN:'Aucune Rencontre ne convient.',spW:'Sort',gvS:'Saroumane aux Mille Couleurs : à qui donnez-vous 1 carte Ombre ?',gvC:'À qui donnez-vous 1 Corruption ?',L:{permIn:'{p} met en jeu {c}.',permOut:'{p} défausse {c}.',cancel:'{p} annule {n}.',cast:'{p} lance {n}.',flip:'{p} retourne sa carte : {n}.',give:'{p} donne 1 carte Ombre à {q}.',givC:'{p} donne 1 Corruption à {q}.',mir:'{p} échange une carte Ombre avec le Miroir.'}},
 en:{inP:'In play',out:'Discard',outB:'Discard',perW:'Cards in play',can:'cancel a Shadow card you reveal',canB:'Discard Nenya: cancel this card',res:'Resolve the card',dif:'Difficulty',flip:'Flip',axe:'Axe tokens',axeB:'−1 Axe: +1 ⚔️',gear:'Own components',mirT:'The Mirror of Galadriel',mirQ:'Look at your face-down Shadow cards. You may swap 1 of them with the one in the Mirror.',mirS:'Swap with “{n}”',mirK:'Swap nothing',mirC:'Mirror card',cast:'Cast',used:'used',encW:'Which Encounter?',encN:'No Encounter fits.',spW:'Spell',gvS:'Saruman of Many Colours: who receives 1 Shadow card?',gvC:'Who receives 1 Corruption?',L:{permIn:'{p} puts {c} into play.',permOut:'{p} discards {c}.',cancel:'{p} cancels {n}.',cast:'{p} casts {n}.',flip:'{p} flips their card: {n}.',give:'{p} gives 1 Shadow card to {q}.',givC:'{p} gives 1 Corruption to {q}.',mir:'{p} swaps a Shadow card with the Mirror.'}},
 it:{inP:'In gioco',out:'Scarta',outB:'Scarta',perW:'Carte in gioco',can:'annulla una carta Ombra che riveli',canB:'Scarta Nenya: annulla questa carta',res:'Risolvi la carta',dif:'Difficoltà',flip:'Gira',axe:'Segnalini Ascia',axeB:'−1 Ascia: +1 ⚔️',gear:'Materiale proprio',mirT:'Lo Specchio di Galadriel',mirQ:'Guarda le tue carte Ombra coperte. Puoi scambiarne 1 con quella dello Specchio.',mirS:'Scambia con «{n}»',mirK:'Non scambiare',mirC:'Carta dello Specchio',cast:'Lancia',used:'esaurito',encW:'Quale Incontro?',encN:'Nessun Incontro adatto.',spW:'Incantesimo',gvS:'Saruman dai Molti Colori: a chi dai 1 carta Ombra?',gvC:'A chi dai 1 Corruzione?',L:{permIn:'{p} mette in gioco {c}.',permOut:'{p} scarta {c}.',cancel:'{p} annulla {n}.',cast:'{p} lancia {n}.',flip:'{p} gira la sua carta: {n}.',give:'{p} dà 1 carta Ombra a {q}.',givC:'{p} dà 1 Corruzione a {q}.',mir:'{p} scambia una carta Ombra con lo Specchio.'}}}[LANG]);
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
 saruman:[{a:'saruman_white',n:['Saroumane le Blanc','Saruman the White','Saruman il Bianco'],tx:['+1 👑 par tour. Si vous finissez votre tour avec 2 💍 utilisés ou plus, retournez cette carte.','+1 👑 per turn. If you end your turn with 2 or more 💍 used, flip this card.','+1 👑 per turno. Se finisci il turno con 2 o più 💍 usati, gira questa carta.']},{a:'saruman_mille',n:['Saroumane aux Mille Couleurs','Saruman of Many Colours','Saruman dai Molti Colori'],tx:['+1 ⚔️ par tour. En fin de tour, donnez 1 de vos cartes Ombre face cachée à un autre héros. Si vous finissez avec moins de 2 💍 utilisés, retournez cette carte.','+1 ⚔️ per turn. At the end of your turn, give 1 of your face-down Shadow cards to another hero. If you end with fewer than 2 💍 used, flip this card.','+1 ⚔️ per turno. A fine turno, dai 1 delle tue carte Ombra coperte a un altro eroe. Se finisci con meno di 2 💍 usati, gira questa carta.']}],
 gimli:[{a:'gimli_baruk',n:['Haches de Gimli','Gimli’s Axes','Asce di Gimli'],tx:['Gagnez 1 jeton Hache par blessure subie (3 au plus). Dépensez-en 1 : +1 ⚔️.','Gain 1 Axe token per wound you take (3 at most). Spend 1: +1 ⚔️.','Ottieni 1 segnalino Ascia per ogni ferita subita (al massimo 3). Spendine 1: +1 ⚔️.']}],
 eowyn:[{a:'eowyn_dernhelm',n:['Sous le nom de Dernhelm','Under the Name of Dernhelm','Sotto il nome di Dernhelm'],tx:['Les Nazgûl ne vous blessent pas en fin de tour. 1 fois par tour, vous pouvez retourner cette carte.','Nazgûl do not wound you at the end of your turn. Once per turn, you may flip this card.','I Nazgûl non ti feriscono a fine turno. 1 volta per turno puoi girare questa carta.']},{a:'eowyn_noman',n:['Éowyn, fille d’Éomund','Éowyn, Daughter of Éomund','Éowyn, figlia di Éomund'],tx:['+2 ⚔️ par tour contre un Nazgûl ou le chef. 1 fois par tour, vous pouvez retourner cette carte.','+2 ⚔️ per turn against a Nazgûl or the chief. Once per turn, you may flip this card.','+2 ⚔️ per turno contro un Nazgûl o il capo. 1 volta per turno puoi girare questa carta.']}],
 galadriel:[{a:'galadriel_vision',n:['Le Miroir de Galadriel','The Mirror of Galadriel','Lo Specchio di Galadriel'],tx:['Mise en place : 1 carte Ombre, face visible, à côté de cette carte. Au début de votre tour, regardez vos cartes Ombre et échangez-en 1, si vous voulez, avec celle du Miroir.','Setup: 1 Shadow card, face up, beside this card. At the start of your turn, look at your Shadow cards and swap 1, if you wish, with the Mirror’s.','Preparazione: 1 carta Ombra, scoperta, accanto a questa carta. All’inizio del turno guarda le tue carte Ombra e scambiane 1, se vuoi, con quella dello Specchio.']}]};

/* ---------- moteur ---------- */
const hasP=(p,k)=>(p.perm||[]).some(c=>CARDS[c.k].perm===k);
function gearInit(p){p.perm=[];if(p.hero==='gimli')p.axe=0;if(p.hero==='eowyn'||p.hero==='saruman')p.side=0;if(p.hero==='gandalf')p.sp=SPELLS.map(()=>1);if(p.hero==='galadriel'&&G.shadow.length)p.mir=G.shadow.pop()}
// ce que les cartes en jeu donnent au début du tour
function gearTurn(p,t){for(const c of p.perm||[])permOn(CARDS[c.k].perm,t);if(p.hero==='eowyn'&&p.side)t.rp.big+=2;if(p.hero==='saruman')t.pool[p.side?'C':'I']++;return t}
function permOn(k,t){if(k==='C1')t.pool.C++;if(k==='S1')t.pool.S++;if(k==='adj'){t.fightAdj=true;t.rp.adj++}if(k==='crowd')t.rp.crowd=(t.rp.crowd||0)+1;if(k==='ign1')t.ignW++}
function permPlay(c){const p=P();p.played=p.played.filter(x=>x!==c);p.perm.push(c);permOn(CARDS[c.k].perm,G.turn);hlog('permIn',{p:PN(p),c:CN(c.k)})}
function permOut(u){const p=P(),c=p.perm.find(x=>x.u===u);if(!c||G.phase!=='main'||!CARDS[c.k].out)return;p.perm=p.perm.filter(x=>x!==c);p.discard.push(c);hlog('permOut',{p:PN(p),c:CN(c.k)});runSteps(CARDS[c.k].out.slice(),()=>{checkEnd();render()})}
function castSpell(i){const p=P();if(G.phase!=='main'||!p.sp||!p.sp[i])return;p.sp[i]=0;hlog('cast',{p:PN(p),n:SPELLS[i].n[LI()]});runSteps(SPELLS[i].e.slice(),()=>{checkEnd();render()})}
function useAxe(){const p=P();if(G.phase!=='main'||!p.axe)return;p.axe--;G.turn.pool.C++;render()}
function flipCard(){const p=P(),t=G.turn;if(G.phase!=='main'||p.hero!=='eowyn'||t.used.flip)return;t.used.flip=1;p.side=p.side?0:1;t.rp.big=p.side?t.rp.big+2:Math.max(0,t.rp.big-2);hlog('flip',{p:PN(p),n:GEAR.eowyn[p.side].n[LI()]});render()}
// choisir un autre héros ; l'IA vise le plus glorieux
const pickHero=(ti,f)=>modal(ti,'',G.players.map((q,i)=>i).filter(i=>i!==G.cur).map(i=>({l:G.players[i].name,s:score(G.players[i]).total,f:()=>f(G.players[i],i)})));
const shBad=k=>({mov:9,ene:5,tre:4,thr:2})[SH[k].t];
function mirror(next){const p=P(),X=HX();if(hasP(p,'V1s')&&!p.ptd){p.ptd=1;return runSteps([{op:'top',n:1}],()=>{mirror(next);p.ptd=0})}if(!p.mir||!p.face.length)return next();const w=[...p.face].sort((a,b)=>shBad(b)-shBad(a))[0];
 modal(X.mirT,`<p>${esc(X.mirQ)}</p><div class="cards"><div class="mirc"><b>${esc(X.mirC)}</b>${shadowCardHTML(p.mir)}</div>${p.face.map(k=>shadowCardHTML(k)).join('')}</div>`,p.face.map((k,i)=>({l:fmt(X.mirS,{n:SN(k)}),s:shBad(k)-shBad(p.mir)+(k===w?.1:0),f:()=>{p.face[i]=p.mir;p.mir=k;hlog('mir',{p:PN(p)});next()}})).concat([{l:X.mirK,s:0,f:next}]))}
function encDo(k,next){const p=P();G.encOn=G.encOn.filter(x=>x!==k);p.enc.push(k);log('encL',{p:PN(p),n:ENC[k].n[LI()]});runSteps(ENC[k].e.slice(),()=>{refillEnc();next()})}
// étapes propres aux nouveaux héros ; renvoie faux si l'étape n'est pas d'ici
function heroStep(s,next){const p=P(),t=G.turn,l=p.loc,X=HX(),pick=(o,f)=>modal(X.encW,'',o.map(k=>({l:`${ENC[k].n[LI()]} : ${plain(ENC[k].tx[LI()])}`,s:ENC[k].v,f:()=>f(k)})));
 switch(s.op){
  case'perm':next();return true;
  case'perCor':t.pool.C+=Math.min(s.n,[...p.hand,...p.discard].filter(c=>c.k==='cor').length);next();return true;
  case'ringGain':t.pool.C+=Math.min(s.n,t.rings);next();return true;
  case'giveCor':{const h=p.hand.find(c=>c.k==='cor')||p.discard.find(c=>c.k==='cor');if(!h)next();else pickHero(X.gvC,q=>{p.hand=p.hand.filter(x=>x!==h);p.discard=p.discard.filter(x=>x!==h);q.discard.push(h);hlog('givC',{p:PN(p),q:PN(q)});next()});return true}
  case'encDisc':t.encDisc=(t.encDisc||0)+s.n;next();return true;
  case'encRe':{const o=[...new Set(p.enc)];if(!o.length)next();else pick(o,k=>runSteps(ENC[k].e.slice(),next));return true}
  case'encDraw':draw(p,Math.min(s.n,p.enc.length));next();return true;
  case'encSwap':{if(!G.encOn.length||!G.enc.length)next();else pick(G.encOn,k=>{G.encOn=G.encOn.filter(x=>x!==k);refillEnc();G.enc.push(k);refillEnc();next()});return true}
  case'encGain':{const n=Math.min(s.n,p.enc.length);if(!n)next();else modal(T().chooseIc,'',['C','I','S'].map(k=>({l:`+${n} ${ICN[k][LI()]}`,s:k==='C'?(foesAt(l)?3:0):1,f:()=>{addIcon(k,n);next()}})));return true}
  case'encFree':{const k=G.encOn.filter(x=>hasT(l,ENC[x].ty)).sort((a,b)=>ENC[b].v-ENC[a].v)[0];if(k)encDo(k,next);else next();return true}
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
 if(p.hero==='saruman'){const H=k=>p.hand.find(y=>y.k==='saruman_'+k);let x;if((x=H('gift'))&&[...p.hand,...p.discard].some(y=>y.k==='cor')||(x=H('fire'))&&c.r>=2&&p.hp>2||(x=H('lore'))&&foesAt(l)&&G.turn.rings>=2){play(x.u,'e');return true}}
 if(p.hero==='boromir'&&foesAt(l)&&[...p.hand,...p.discard].filter(c=>c.k==='cor').length>=2){const x=p.hand.find(y=>y.k==='boromir_gondor');if(x){play(x.u,'e');return true}}
 if(p.hero==='bilbo')for(const x of p.hand){const o=CARDS[x.k].e.map(s=>s.op);if(o[0]==='encFree'&&G.encOn.some(k=>hasT(l,ENC[k].ty))||o[0]==='encRe'&&p.enc.length||o[0]==='encDraw'&&p.enc.length>=2||o[0]==='encGain'&&p.enc.length>=2&&foesAt(l)){play(x.u,'e');return true}}
 return false}
// un coup de pouce du matériel quand il manque une icône à une action
function aiBoost(a){const p=P(),t=G.turn;if(p.axe&&a.cost.some(k=>k==='C'||k==='CS'||k==='?')){const o=t.pool.C;t.pool.C+=p.axe;const r=payPlan(a.cost,a.ctx);t.pool.C=o;if(r){useAxe();return true}}
 if(p.sp&&p.sp[2]&&a.cost.includes('S')){const o=t.pool.S;t.pool.S+=2;const r=payPlan(a.cost,a.ctx);t.pool.S=o;if(r){castSpell(2);return true}}
 return false}
// nom français différent du nom des cartes
Object.defineProperty(HEROES.saruman,'n',{get:()=>['Saroumane','Saruman','Saruman'][LI()],enumerable:true});
