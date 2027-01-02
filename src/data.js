/* ================= données v2 ================= */
// ty : hero | char | item | event · i : icônes (C Combat, I Influence, V Vigilance, S Sagesse, R Anneau) · e : effet (liste d'étapes)
// conditions (if) : tableau de types de lieu, ou 'fort' (Forteresse des Peuples libres), 'alone', 'life2', 'e3', 'hero2', 'playedChar'
const HEROES={
 aragorn:{hp:5,col:'#c0392b',main:'C',lots:[5,4,3,3],n:'Aragorn',ti:["Héritier d'Isildur",'Heir of Isildur','Erede di Isildur'],sym:'hood'},
 gandalf:{hp:6,col:'#7f8c8d',main:'S',lots:[6,5,4],n:'Gandalf',ti:['le Gris','the Grey','il Grigio'],sym:'hat'},
 legolas:{hp:4,col:'#27ae60',main:'C',lots:[5,4,3,3],n:'Legolas',ti:['Prince de Mirkwood','Prince of Mirkwood','Principe di Bosco Atro'],sym:'bow'},
 eowyn:{hp:4,col:'#b8892a',main:'C',lots:[5,4,3,3],n:'Éowyn',ti:['Dame blanche du Rohan','White Lady of Rohan','Dama Bianca di Rohan'],sym:'horse'},
 gimli:{hp:6,col:'#d35400',main:'C',lots:[4,3,3,2],n:'Gimli',ti:['fils de Glóin','son of Glóin','figlio di Glóin'],sym:'anvil',ext:1}};
const c=(n,ty,m,i,e,x={})=>({n,ty,m,i:i?i.split(''):[],e:e||[],...x});
const DECKS={
 aragorn:[
  ['h',c('Aragorn, Heir of Isildur','hero',3,'CIV',[{op:'mv',n:2},{op:'choice',g:['C','I','S']},{op:'trophyNext'}])],
  ['path',c('Hidden Path','event',3,'',[{op:'mv',n:4,if:['passage']}]),2],
  ['halbarad',c('Halbarad, Kinsman of the North','char',2,'V',[{op:'take',ty:'char'}])],
  ['twins',c('Elladan & Elrohir, Sons of Elrond','char',1,'CC',[{op:'fightAdj'}])],
  ['friends',c("Strider's Friends",'char',1,'I',[{op:'gain',g:{I:1,R:1},if:['colonie']}])],
  ['sword',c("Ranger's Sword",'item',1,'C',[{op:'gain',g:{C:2},if:['sauvage']}])],
  ['barahir',c('Ring of Barahir','item',1,'I',[{op:'cleanRing',n:2,if:['fort']}])],
  ['narsil',c('The Sword that was Broken','item',1,'R',[{op:'gain',g:{C:3},to:'big',g2:{C:5},if2:['eye']}])],
  ['athelas',c('Athelas','item',1,'S',[{op:'athelas'}]),2],
  ['foresight',c('Foresight of the Dúnedain','event',1,'I',[{op:'face',act:'bottom'}])]],
 gandalf:[
  ['h',c('Gandalf the Grey','hero',2,'ISS',[{op:'purge',from:'any'},{op:'gain',g:{S:1,C:1}}])],
  ['counsel',c('Counsel of the Wise','event',1,'S',[{op:'thrDisc',n:1}]),2],
  ['radagast',c('Quickbeam, the Ent','char',1,'V',[{op:'heal',n:2},{op:'purge',if:['foret']}])],
  ['gwaihir',c('Gwaihir the Windlord','char',3,'V',[{op:'tele',nf:1}])],
  ['glamdring',c('Glamdring, Foe-hammer','item',1,'CC',[{op:'gain',g:{C:4},to:'orc'}])],
  ['narya',c('Narya, the Ring of Fire','item',1,'R',[{op:'recDisc',n:1}])],
  ['staff',c('Staff of the Wizard','item',1,'S',[{op:'defeat',n:1,range:1,only:'orc'}])],
  ['fireworks',c('Fireworks','event',1,'S',[{op:'draw',n:2}])],
  ['secretfire',c('Servant of the Secret Fire','event',1,'S',[{op:'noWound'},{op:'draw',n:2,if:['eye']}]),2],
  ['pilgrim',c('The Grey Pilgrim','event',2,'',[{op:'mv',n:3,if:['colonie','sanctuaire']}])]],
 legolas:[
  ['h',c('Legolas, Prince of Mirkwood','hero',3,'CCV',[{op:'mv',n:2},{op:'defeat',n:1,range:1,n2:2,if2:['foret']}])],
  ['gems',c('White Gems of Lasgalen','item',1,'R',[{op:'gain',g:{I:2,R:1},if:['fort']}])],
  ['thranduil',c('Thranduil, the Elvenking','char',1,'II',[{op:'recAny'}])],
  ['archers',c('Woodland Archers','char',1,'C',[{op:'defeat',n:1,range:1,adjOnly:1}]),2],
  ['galion',c('Galion, the Butler','char',1,'S',[{op:'heal',n:2},{op:'draw',n:1,if:['fort']}])],
  ['bow',c('Bow of the Woodland Realm','item',1,'C',[{op:'gain',g:{C:2},to:'adj'}])],
  ['knives',c('Twin Elven Knives','item',1,'C',[{op:'gain',g:{C:3},if:['foret']}])],
  ['wine',c('Wine of Dorwinion','item',1,'R',[{op:'draw',n:2},{op:'discard',n:1}])],
  ['light',c('Light Step','event',3,'',[{op:'mv',n:4,if:['foret']}])],
  ['longshot',c('Long Shot','event',1,'V',[{op:'defeat',n:1,range:2,n2:2,if2:['eye']}]),2]],
 eowyn:[
  ['h',c('Éowyn, Shieldmaiden of Rohan','hero',3,'CIV',[{op:'mv',n:2},{op:'gain',g:{C:1},g2:{C:2},if2:['alone']}])],
  ['riders',c('Riders of the Mark','char',3,'C',[{op:'mv',n:3,if:['sauvage']},{op:'gain',g:{C:1},if:['sauvage']}]),2],
  ['theoden',c('Théoden King','char',1,'II',[{op:'theoden'}])],
  ['merry',c('Merry, Esquire of Rohan','char',1,'V',[{op:'weak',n:2}])],
  ['windfola',c('Windfola','char',3,'',[{op:'mv',n:4}])],
  ['shield',c('Shield of the Shieldmaiden','item',1,'V',[{op:'noWound',if:['alone']}])],
  ['simbel',c('Simbelmynë','item',1,'S',[{op:'heal',n:2,n2:3,if2:['alone']}]),2],
  ['grima',c("Gríma's Whispers",'event',1,'R',[{op:'draw',n:3},{op:'discard',n:2},{op:'cor',n:1,if:['noCorHand']}])],
  ['noman',c('I Am No Man!','event',0,'C',[{op:'gain',g:{C:4},to:'big'}])],
  ['courage',c('Courage of the Eorlingas','event',1,'I',[{op:'gain',g:{C:3},if:['life2']},{op:'heal',n:1,if:['life2']}])]],
 gimli:[
  ['h',c('Gimli, son of Glóin','hero',2,'CCV',[{op:'perEnemy',max:3},{op:'heal',n:1}])],
  ['gloin',c('Glóin, son of Gróin','char',1,'II',[{op:'draw',n:1,n2:2,if2:['colonie']}])],
  ['dain',c('Dwalin, Son of Fundin','char',1,'CC',[{op:'perCrowd'}])],
  ['warriors',c('Iron Hills Warriors','char',1,'C',[{op:'gain',g:{C:3},if:['e3']}]),2],
  ['balin',c('Balin, son of Fundin','char',1,'S',[{op:'draw',n:1,n2:2,if2:['playedChar']}])],
  ['axe',c('Dwarven Axe','item',1,'C',[{op:'gain',g:{C:3},if:['montagne']}])],
  ['map',c("Thrór's Map",'item',1,'R',[{op:'recTop'},{op:'draw',n:1}])],
  ['stand',c('Last Stand','event',1,'',[{op:'defeat',n:1,range:0,n2:2,if2:['e3']}]),2],
  ['baruk',c('Baruk Khazâd!','event',1,'',[{op:'gain',g:{C:2},g2:{C:4},if2:['hero2']}])],
  ['march',c('March of the Iron Hills','event',3,'',[{op:'mv',n:4,if:['montagne','passage']}])]]};
const REC={
 beo:[
  ['beo1',c('Beorn the Skin-changer','char',2,'CC',[{op:'defeat',n:3,range:0},{op:'wound',n:1}],{cost:5,gl:3})],
  ['beo2',c('Grimbeorn the Old','char',1,'CI',[{op:'defeat',n:3,range:1,only:'orc',passage:1,adjOnly:1}],{cost:4,gl:2})],
  ['beo3',c('Guardians of the Carrock','event',1,'V',[{op:'push',n:'orcs'}],{cost:3,gl:2})],
  ['beo4',c('Beorning Guards','char',1,'C',[{op:'gain',g:{C:2},if:['passage']},{op:'noWound',if:['passage']}],{cost:2,gl:1}),2],
  ['beo6',c('Mead of the Hall','item',1,'I',[{op:'draw',n:2,n2:3,if2:['fort']}],{cost:2,gl:1})],
  ['beo7',c('Honey-cakes','item',1,'S',[{op:'heal',n:2},{op:'draw',n:1}],{cost:1,gl:1}),2]],
 elf:[
  ['elf1',c('Elven-host of Mirkwood','char',1,'CC',[{op:'defeat',n:1,range:0},{op:'defeat',n:1,each:1}],{cost:5,gl:3})],
  ['elf2',c('Captain of the Guard','char',1,'CV',[{op:'defeat',n:2,range:0,if:['foret']}],{cost:3,gl:2})],
  ['elf3',c('Dungeons of the Elvenking','event',1,'S',[{op:'capture',n:2,if:['fort','foret']}],{cost:3,gl:2})],
  ['elf4',c('Elven Hunters','char',1,'C',[{op:'gain',g:{C:2},if:['foret']},{op:'draw',n:1,if:['foret']}],{cost:2,gl:1}),2],
  ['elf6',c('Starlight Feast','event',1,'R',[{op:'heal',n:3},{op:'purge'}],{cost:2,gl:1}),2],
  ['elf8',c('Elven Barrels','item',2,'',[{op:'river'}],{cost:1,gl:1})]],
 gal:[
  ['gal1',c('Celeborn, Lord of Lothlórien','char',1,'CS',[{op:'gain',g:{C:3},if:['foret']},{op:'trophyAll'}],{cost:5,gl:3})],
  ['gal2',c('Phial of Galadriel','item',1,'S',[{op:'phial'}],{cost:4,gl:2})],
  ['gal3',c('Haldir of Lórien','char',2,'CV',[{op:'mv',n:2},{op:'defeat',n:1,range:1,forest:1}],{cost:3,gl:2})],
  ['gal5',c('Elven Cloak','item',1,'V',[{op:'face',act:'discard',ty:'any'}],{cost:3,gl:1}),2],
  ['gal6',c('Galadhrim Wardens','char',1,'V',[{op:'noWound',if:['foret','sanctuaire']}],{cost:2,gl:1})],
  ['gal7',c('Lembas','item',1,'S',[{op:'heal',n:2},{op:'mv',n:2}],{cost:1,gl:1}),2]]};
const RECLOC={beorn:'beo',thranduil:'elf',lorien:'gal'};
const RECNAME={beo:['Béornides','Beornings','Beorniani'],elf:['Elfes sylvains','Silvan Elves','Elfi silvani'],gal:['Galadhrim','Galadhrim','Galadhrim']};
const RECSYM={beo:'🐾',elf:'🍂',gal:'🌼'};
const CARDS={cor:c('Corruption','cor',0,'R',[])};
const TYPENAME={hero:['Héros','Hero','Eroe'],char:['Personnage','Character','Personaggio'],item:['Objet','Item','Oggetto'],event:['Événement','Event','Evento'],cor:['Corruption','Corruption','Corruzione']};
for(const h in DECKS)for(const[k,d]of DECKS[h]){d.hero=h;CARDS[h+'_'+k]=d}
for(const dk in REC)for(const[k,d]of REC[dk]){d.d=dk;CARDS[k]=d}
function starter(h){const d=[];for(const[k,def,n]of DECKS[h])for(let i=0;i<(n||1);i++)d.push(mk(h+'_'+k));return shuffle(d)}

/* ---------- deck Ombre ---------- */
// t : mov | tre | thr | ene · sc : symbole de scénario (dg)
// Cœur du deck : 6 cartes génériques + Mouvements de l'Ombre. Tout le reste (sc:1) est propre au scénario.
// put : [lieu, couleur, nombre] · where : lieu nommé ou 'side' (à côté du plateau central)
const SH={
 move:{t:'mov',n:["Mouvement de l'Ombre",'Shadow Move',"Movimento dell'Ombra"]},
 ambush:{t:'tre',x:3,v:1,n:['Embuscade','Ambush','Imboscata']},
 call:{t:'tre',x:3,n:["L'Appel de l'Anneau",'Call of the Ring',"Il Richiamo dell'Anello"]},
 scouts:{t:'ene',x:3,n:['Éclaireurs orques','Orc Scouts','Esploratori orchi']},
 rider:{t:'ene',x:3,n:['Cavalier noir','Black Rider','Cavaliere nero']},
 // ===== scénario 4 : Assaut sur Dol Guldur (symbole : œil) — 26 cartes
 hunters:{t:'ene',x:3,sc:4,n:['Chasseurs de Dol Guldur','Hunters from Dol Guldur','Cacciatori di Dol Guldur']},
 descent:{t:'ene',x:3,sc:4,put:[['carrock','r',1],['gue','r',1],['iris','r',1]],n:['Descente des Monts Brumeux','Descent from the Misty Mountains','Calata dai Monti Nebbiosi']},
 webs:{t:'ene',x:3,sc:4,put:[['bourg','b',1],['route','b',1]],n:['Toiles autour du Bourg','Webs around Woodmen-town','Ragnatele intorno al Villaggio']},
 troll:{t:'ene',sc:4,gl:2,n:['Troll des Monts de Mirkwood','Troll of the Mirkwood Mountains','Troll dei Monti di Bosco Atro']},
 sorcery:{t:'tre',x:3,sc:4,sor:1,n:['Sorcellerie noire','Dark Sorcery','Stregoneria oscura']},
 nine:{t:'tre',x:3,sc:4,n:['Le cri des Nazgûl','Cry of the Nazgûl','Il grido dei Nazgûl']},
 tracks:{t:'thr',sc:4,where:'sentier',cost:'CSV',n:["Traces sur le Sentier des Elfes",'Tracks on the Elf-path','Tracce sul Sentiero degli Elfi']},
 refugees:{t:'thr',sc:4,where:'bourg',cost:'CIV',n:['Le Bourg en péril','Woodmen-town in Peril','Il Villaggio in pericolo']},
 waters:{t:'thr',sc:4,where:'iris',cost:'SSV',n:['Eaux souillées des Iris','Fouled Waters of the Gladden','Acque contaminate degli Iris']},
 roads:{t:'thr',sc:4,where:'route',cost:'CCV',n:['Ténèbres sur la Vieille Route','Darkness on the Old Road','Tenebre sulla Vecchia Strada']}};
// noms de cartes : toujours en anglais
const SN=k=>SH[k].n[LI()];
const SHT={mov:["Mouvement de l'Ombre",'Shadow Move',"Movimento dell'Ombra"],tre:['Traîtrise','Treachery','Tradimento'],thr:['Menace','Threat','Minaccia'],ene:['Ennemi','Enemy','Nemico']};
const SHART={move:'sh_move',ambush:'sh_ambush',breath:'sh_whisper',doubt:'sh_tempt',call:'sh_tempt',scouts:'sh_orcs',rider:'sh_whisper',hunters:'sh_orcs',ford:'sh_raid',road:'sh_orcs',garrison:'sh_captain',wolves:'sh_raid',crossing:'sh_orcs',descent:'sh_raid',nest:'sh_spiders',brood:'sh_spiders',webs:'sh_spiders',troll:'sh_captain',whisper:'sh_move',sorcery:'sh_move',lost:'sh_dark',spies:'sh_whisper',despair:'sh_despair',nine:'sh_whisper',weary:'sh_tired',sting:'sh_spiders',tracks:'sh_ambush',spy:'sh_treason',rhos:'sh_radagast',refugees:'sh_raid',waters:'sh_dark',roads:'sh_dark',rumours:'sh_hoard'};

/* ---------- missions ---------- */
// missions secrètes : toutes vérifiables sur la table en fin de partie
const mkIn=(p,t)=>Object.keys(p.mk).filter(l=>t==='fort'?LOCS[l].cat==='fort':hasT(l,t)),mkSum=(p,ls)=>ls.reduce((s,l)=>s+(p.mk[l]||0),0);
const SECRETS=[
 {k:'orcbane',g:3,ok:p=>p.trophies>=10,n:['Fléau des orques','Bane of Orcs','Flagello degli orchi'],tx:['10 cubes ou plus sur votre piste de trophées.','10 or more cubes on your trophy track.','10 o più cubetti sul tuo tracciato dei trofei.']},
 {k:'feat',g:3,ok:p=>p.naz+p.troll+p.chief>=1,n:["Fait d'armes",'Feat of Arms',"Fatto d'armi"],tx:['Avoir vaincu un Nazgûl, un Troll ou le Capitaine.','Have defeated a Nazgûl, a Troll or the Captain.','Aver sconfitto un Nazgûl, un Troll o il Capitano.']},
 {k:'lore',g:3,ok:p=>mkSum(p,mkIn(p,'sanctuaire'))>=2,n:['Maître du savoir','Lore-master','Maestro del sapere'],tx:['2 de vos cubes ou plus dans des lieux [[sanctuaire]].','2 or more of your cubes in [[sanctuaire]] locations.','2 o più dei tuoi cubetti in luoghi [[sanctuaire]].']},
 {k:'light',g:3,ok:p=>mkIn(p,'foret').length>=3,n:['Lumière dans les ténèbres','Light in the Darkness','Luce nelle tenebre'],tx:['Un de vos cubes dans 3 lieux [[foret]] différents.','One of your cubes in 3 different [[foret]] locations.','Un tuo cubetto in 3 luoghi [[foret]] diversi.']},
 {k:'friend',g:3,ok:p=>p.recDone>=3,n:['Ami des Peuples libres','Friend of the Free Peoples','Amico dei Popoli Liberi'],tx:['3 cartes recrutées ou plus dans votre deck.','3 or more recruited cards in your deck.','3 o più carte reclutate nel tuo mazzo.']},
 {k:'wander',g:3,ok:p=>Object.keys(p.mk).length>=4,n:['Grand voyageur','Great Wanderer','Grande viandante'],tx:['Un de vos cubes dans 4 lieux différents.','One of your cubes in 4 different locations.','Un tuo cubetto in 4 luoghi diversi.']},
 {k:'council',g:3,ok:p=>Object.values(p.mk).some(n=>n>=3),n:['Bras du Conseil','Arm of the Council','Braccio del Consiglio'],tx:['3 de vos cubes ou plus sur un même lieu.','3 or more of your cubes on one location.','3 o più dei tuoi cubetti in uno stesso luogo.']},
 {k:'paths',g:3,ok:p=>mkSum(p,mkIn(p,'passage'))>=2,n:['Gardien des chemins','Warden of the Paths','Custode dei sentieri'],tx:['2 de vos cubes ou plus dans des lieux [[passage]].','2 or more of your cubes in [[passage]] locations.','2 o più dei tuoi cubetti in luoghi [[passage]].']}];
const PERSO={ // missions personnelles : 2 étapes, chacune dans un type de lieu
 aragorn:[{t:'sauvage',c:'CV?',n:['Traquer en terre sauvage','Track through the Wild','Seguire tracce nelle terre selvagge']},{t:'sanctuaire',c:'IIC?',n:['Serment des Dúnedain','Oath of the Dúnedain','Giuramento dei Dúnedain']}],
 gandalf:[{t:'colonie',c:'IS?',n:['Écouter les rumeurs','Hear the rumours','Ascoltare le voci']},{t:'sanctuaire',c:'SSI?',n:['Conseil secret','Secret counsel','Consiglio segreto']}],
 legolas:[{t:'passage',c:'CC?',n:['Éclaireur des chemins','Scout the paths','Esploratore dei sentieri']},{t:'fort',c:'IIS?',n:['Rapport au roi','Report to the King','Rapporto al re']}],
 eowyn:[{t:'sauvage',c:'CI?',n:['Chevauchée de la Marche','Ride of the Mark','Cavalcata del Mark']},{t:'fort',c:'IIC?',n:["Alliance d'Eorl",'Alliance of Eorl','Alleanza di Eorl']}],
 gimli:[{t:'colonie',c:'CI?',n:['Commerce des Nains','Dwarven trade','Commercio dei Nani']},{t:'fort',c:'IIC?',n:['Amitié forgée','Forged friendship','Amicizia forgiata']}]};
const PROGK={voy:['voy0','voy1','voy2'],end:['end0','end1','end2'],her:['her0','her1','her2']};

// plateaux de héros, asymétriques : piste de gauche (compense la faiblesse du deck) et scores des cases du haut (sans plafond)
const EPR={aragorn:['IS','draw','types'],gandalf:['SC','mv','dg'],legolas:['CI','vig','rec'],eowyn:['CS','life','alone'],gimli:['mv','CI','tro']};
const LEGS={aragorn:'forts',gandalf:'pure',legolas:'forests',eowyn:'foes',gimli:'bastion'};
const SCOREF={types:p=>['passage','colonie','sauvage','sanctuaire','forteresse'].filter(t=>mkIn(p,t).length).length,dg:p=>mkSum(p,mkIn(p,'sanctuaire')),rec:p=>p.recDone,
 alone:p=>Object.keys(p.mk).filter(l=>G.players.every(q=>q===p||!q.mk[l])).length,tro:p=>Math.floor(p.trophies/4),
 forts:p=>2*mkIn(p,'fort').length,pure:p=>{const c=corruptCount(p);return c?c===1?2:0:4},forests:p=>mkIn(p,'foret').length,foes:p=>2*(p.naz+p.chief+(p.troll||0)),bastion:p=>2*Object.values(p.mk).filter(n=>n>=2).length};
const scoreCap=(p,k)=>SCOREF[k](p);
const BTX={IS:['1 fois par tour : 1 👑 compte comme 1 📜','Once per turn: 1 👑 counts as 1 📜','1 volta per turno: 1 👑 vale 1 📜'],SC:['1 fois par tour : 1 📜 compte comme 1 ⚔️','Once per turn: 1 📜 counts as 1 ⚔️','1 volta per turno: 1 📜 vale 1 ⚔️'],CI:['1 fois par tour : 1 ⚔️ compte comme 1 👑','Once per turn: 1 ⚔️ counts as 1 👑','1 volta per turno: 1 ⚔️ vale 1 👑'],CS:['1 fois par tour : 1 ⚔️ compte comme 1 📜','Once per turn: 1 ⚔️ counts as 1 📜','1 volta per turno: 1 ⚔️ vale 1 📜'],
 draw:['Piochez 1 carte quand vous résolvez une Menace','Draw 1 card when you resolve a Threat','Pesca 1 carta quando risolvi una Minaccia'],mv:['+[[mv1]] par tour','+[[mv1]] per turn','+[[mv1]] per turno'],vig:['+1 🌿 permanente','+1 permanent 🌿','+1 🌿 permanente'],life:['+1 ❤ maximum','+1 maximum ❤','+1 ❤ massima'],
 types:['1 gloire par type de lieu avec votre cube','1 glory per location type with your cube','1 gloria per tipo di luogo con un tuo cubetto'],dg:['1 gloire par cube dans un lieu [[sanctuaire]]','1 glory per cube in a [[sanctuaire]] location','1 gloria per cubetto in un luogo [[sanctuaire]]'],rec:['1 gloire par carte recrutée','1 glory per recruited card','1 gloria per carta reclutata'],alone:['1 gloire par lieu où vous êtes seule à avoir des cubes','1 glory per location where only you have cubes','1 gloria per luogo dove solo tu hai cubetti'],tro:['1 gloire par lot de 4 trophées','1 glory per 4 trophies','1 gloria ogni 4 trofei'],
 forts:['2 gloire par lieu [[forteresse]] avec votre cube','2 glory per [[forteresse]] location with your cube','2 gloria per luogo [[forteresse]] con un tuo cubetto'],pure:['4 gloire sans Corruption, 2 avec une seule','4 glory with no Corruption, 2 with only one','4 gloria senza Corruzione, 2 con una sola'],forests:['1 gloire par lieu [[foret]] avec votre cube','1 glory per [[foret]] location with your cube','1 gloria per luogo [[foret]] con un tuo cubetto'],foes:['2 gloire par Nazgûl, Troll ou chef vaincu','2 glory per Nazgûl, Troll or chief defeated','2 gloria per Nazgûl, Troll o capo sconfitto'],bastion:['2 gloire par lieu avec 2 de vos cubes','2 glory per location with 2 of your cubes','2 gloria per luogo con 2 tuoi cubetti']};
const MID={};
const boardKey=(h,k,i)=>k==='voy'?EPR[h][i]:k==='end'?MID[h][i]:k==='her'&&i===2?LEGS[h]:null,boardTx=(h,k,i)=>{const b=boardKey(h,k,i);return b?BTX[b][LI()]:(T().prog[PROGK[k][i]]||'').replace('{M}',{C:'⚔️',I:'👑',S:'📜'}[HEROES[h].main])};
const midN=(p,b)=>MID[p.hero].filter((x,i)=>x===b&&p.tr.end>i).length,hasB=(p,b)=>{const i=EPR[p.hero].indexOf(b);return i>=0&&p.tr.voy>i||midN(p,b)>0},maxHp=p=>HEROES[p.hero].hp+(hasB(p,'life')?1:0);
const SCN=[{n:['Les Orques des Monts Brumeux','Orcs of the Misty Mountains','Gli Orchi delle Montagne Nebbiose'],y:'2951',s:1,i:'⛰',on:1},{n:['La Traque de Gollum','The Hunt for Gollum','La Caccia a Gollum'],y:'3009–3017',s:2,i:'👣',on:1},{n:['Les Archives de Fornost','The Archives of Fornost','Gli Archivi di Fornost'],y:'',s:3,i:'🏛',on:1},{n:['Assaut sur Dol Guldur','Assault on Dol Guldur','Assalto a Dol Guldur'],y:'2951',s:4,i:'👁',on:1}];

// couleurs des joueurs (jamais rouge ni noir : orques et ennemi du scénario)
const PCOL=[['#2b6fd6',['Bleu','Blue','Blu']],['#dc9a00',['Jaune','Yellow','Giallo']],['#9a4fd8',['Violet','Purple','Viola']],['#8a5730',['Marron','Brown','Marrone']]];
const pc=p=>PCOL[p.col??G.players.indexOf(p)][0];

// noms des 3 pistes, imprimés en italique sur le plateau de chaque héros
const LORE={aragorn:{voy:["Leçons d'Elrond",'Lessons of Elrond','Lezioni di Elrond'],end:['Endurance du Rôdeur',"The Ranger's Endurance",'Resistenza del Ramingo'],her:["Héritier d'Isildur",'Heir of Isildur','Erede di Isildur']},
 gandalf:{voy:['Flamme d’Anor','Flame of Anor','Fiamma di Anor'],end:['Marche du Pèlerin gris',"The Grey Pilgrim's Road",'Cammino del Grigio Pellegrino'],her:['Serviteur du Feu Secret','Servant of the Secret Fire','Servitore del Fuoco Segreto']},
 legolas:{voy:['Fils de Thranduil','Son of Thranduil','Figlio di Thranduil'],end:['Sens des Elfes','Senses of the Elves','Sensi degli Elfi'],her:['Archer de Mirkwood','Archer of Mirkwood','Arciere di Bosco Atro']},
 eowyn:{voy:['Conseils de Théoden','Counsels of Théoden','Consigli di Théoden'],end:["Fille d'Eorl",'Daughter of Eorl','Figlia di Eorl'],her:['Vierge au bouclier','Shieldmaiden','Fanciulla dello scudo']},
 gimli:{voy:['Longues routes','Long Roads','Lunghe strade'],end:['Robustesse des Nains','Hardiness of the Dwarves','Tempra dei Nani'],her:["Porte-hache d'Erebor",'Axe-bearer of Erebor','Portatore d’ascia di Erebor']}};
const trk=(p,k)=>LORE[p.hero][k][LI()];

// textes des cartes liées à un lieu, écrits à partir des données
const SHRULE={};
// « sur le Vieux Gué » : nom du lieu avec sa préposition
const ONLOC={carrock:['sur le Carrock','on the Carrock','sul Carroccio'],gue:['sur le Vieux Gué','on the Old Ford','sul Vecchio Guado'],iris:['sur les Champs aux Iris','on the Gladden Fields','sui Campi Iridati'],route:['sur la Vieille Route','on the Old Road','sulla Vecchia Strada'],etroits:['sur les Étroits de la Forêt','on the Narrows of the Forest','sulle Strettoie della Foresta'],dolguldur:['sur Dol Guldur','on Dol Guldur','su Dol Guldur'],sentier:['sur le Sentier des Elfes','on the Elf-path','sul Sentiero degli Elfi'],bourg:['sur le Bourg des Hommes','on Woodmen-town','sul Villaggio dei Boschi'],
 framsburg:['sur Framsburg','on Framsburg','su Framsburg'],aire:["sur l'Aire des Aigles","on the Eagles' Eyrie",'sul Nido delle Aquile'],gobelin:['sur Goblinville','on Goblin-town','sulla Città dei Goblin'],haut:['sur le Col Haut','on the High Pass','sul Passo Alto'],porte:['sur la Porte de la Forêt','on the Forest Gate','sulla Porta della Foresta']};
const PLACE=['Placez','Place','Metti'],ANDW=[' et ',' and ',' e '],ECHO=[0,1,2].map(i=>`[[echo]]${i?': ':' : '}${KWT.echo[i]}.`);
function genTx(keys){const E={C:'⚔️',I:'👑',S:'📜'};
 const RES=[(c,v)=>`Résoudre ici : ${c}${v?' + défausser 1 🌿':''} → 1 accomplissement.`,(c,v)=>`Resolve here: ${c}${v?' + discard 1 🌿':''} → 1 deed.`,(c,v)=>`Risolvi qui: ${c}${v?' + scarta 1 🌿':''} → 1 impresa.`];
 Object.assign(SHRULE,{tracks:["Chaque Mouvement de l'Ombre y ajoute [[orc]].",'Each Shadow Move adds [[orc]] there.',"Ogni Movimento dell'Ombra vi aggiunge [[orc]]."],spy:['Y recruter coûte 1 👑 de plus.','Recruiting there costs 1 more 👑.','Reclutare lì costa 1 👑 in più.'],rhos:['La Veille de Radagast est impossible.','Radagast’s Watch is impossible.','La Veglia di Radagast è impossibile.'],refugees:["Au prochain Mouvement de l'Ombre, si cette carte est encore en jeu : +1 Rituel.",'At the next Shadow Move, if this card is still in play: +1 Ritual.',"Al prossimo Movimento dell'Ombra, se questa carta è ancora in gioco: +1 Rituale."],waters:['Y finir son tour donne 1 Corruption.','Ending your turn there gives 1 Corruption.','Finire il turno lì dà 1 Corruzione.'],roads:['Entrer dans un lieu [[passage]] coûte 1 pas de plus.','Entering a [[passage]] location costs 1 extra step.','Entrare in un luogo [[passage]] costa 1 passo in più.'],rumours:['Recruter coûte 1 👑 de plus.','Recruiting costs 1 more 👑.','Reclutare costa 1 👑 in più.']});
 const SIDE=['À côté du plateau central.','Beside the main board.','Accanto al tabellone centrale.'];
 for(const k of keys){const S=SH[k];if(S.put)SHTX[k]=[0,1,2].map(i=>{const a=S.put.map(([l,c,n])=>(c==='r'?'[[orc]]':SH[k].sc===1?'[[war]]':SH[k].sc===3?'[[wgt]]':'[[spi]]').repeat(n)+' '+ONLOC[l][i]),z=a.pop();return `${PLACE[i]} ${a.length?a.join(', ')+ANDW[i]:''}${z}.`});
  if(S.echo)SHTX[k]=SHTX[k].map((t,i)=>t.includes('[[echo]]')?t:t+' '+ECHO[i]);
  if(S.t==='thr')SHTX[k]=[0,1,2].map(i=>`${S.where==='side'?SIDE[i]:lnam(S.where)[i]+'.'} ${SHRULE[k][i]} ${RES[i](S.cost.split('').filter(c=>c!=='V').map(c=>E[c]).join(''),S.cost.includes('V'))}`.replace(/Résoudre ici|Resolve here|Risolvi qui/,m=>S.where==='side'?m.split(' ')[0]:m))}}
genTx(Object.keys(SH));

// ===== 24 cartes Rencontre (44 × 68 mm), communes à tous les scénarios : chacune se résout dans n'importe quel lieu de son type
// c : coût · e : effet (étapes du moteur) · v : intérêt pour l'IA
const ENC={
 hunters2:{ty:'passage',c:'C',e:[{op:'defeat',n:2,range:1}],v:5,n:['Chasseurs à l’affût','Hunters in Wait','Cacciatori in agguato'],tx:['Vainquez 2 ennemis, sur votre lieu ou un lieu voisin.','Defeat 2 enemies on your location or a neighbouring one.','Sconfiggi 2 nemici, sul tuo luogo o su uno vicino.']},
 beacon1:{ty:'passage',c:'C',e:[{op:'defeat',n:2,range:1,adjOnly:1,only:'orc'}],v:5,n:['Le feu d’alarme','The Alarm Beacon','Il fuoco d’allarme'],tx:['Vainquez 2 [[orc]] sur un lieu voisin.','Defeat 2 [[orc]] on a neighbouring location.','Sconfiggi 2 [[orc]] su un luogo vicino.']},
 goats1:{ty:'passage',c:'S',e:[{op:'mv',n:4}],v:3,n:['Le sentier de chèvres','The Goat Track','Il sentiero delle capre'],tx:['[[mv4]].','[[mv4]].','[[mv4]].']},
 camp2:{ty:'passage',c:'C',e:[{op:'draw',n:2}],v:4,n:['Le camp abandonné','The Abandoned Camp','L’accampamento abbandonato'],tx:['Piochez 2 cartes.','Draw 2 cards.','Pesca 2 carte.']},
 cache:{ty:'passage',c:'C',e:[{op:'trim'},{op:'draw',n:2}],v:5,n:['La cache des voyageurs','Travellers’ Cache','Il nascondiglio dei viandanti'],tx:['Retirez du jeu 1 carte de votre main ou de votre défausse, puis piochez 2 cartes.','Remove 1 card in your hand or discard pile from the game, then draw 2 cards.','Rimuovi dal gioco 1 carta dalla mano o dagli scarti, poi pesca 2 carte.']},
 honey1:{ty:'sauvage',c:'S',e:[{op:'heal',n:3}],v:3,n:['Le miel sauvage','Wild Honey','Il miele selvatico'],tx:['+3 ❤.','+3 ❤.','+3 ❤.']},
 tombs1:{ty:'sauvage',c:'SS',e:[{op:'recall'},{op:'recall'}],v:6,n:['Les tombes anciennes','Ancient Tombs','Le tombe antiche'],tx:['Reprenez en main 2 cartes de votre défausse.','Take 2 cards from your discard pile into your hand.','Riprendi in mano 2 carte dagli scarti.']},
 blade3:{ty:'sauvage',c:'SS',e:[{op:'defeat',n:3,range:1}],v:6,n:['La lame ancienne','The Ancient Blade','La lama antica'],tx:['Vainquez 3 ennemis, sur votre lieu ou un lieu voisin.','Defeat 3 enemies on your location or a neighbouring one.','Sconfiggi 3 nemici, sul tuo luogo o su uno vicino.']},
 cave:{ty:'sauvage',c:'CC',e:[{op:'troph',n:3}],v:5,n:['La tanière oubliée','The Forgotten Lair','La tana dimenticata'],tx:['Ajoutez [[orc]][[orc]][[orc]] de la réserve à vos trophées.','Add [[orc]][[orc]][[orc]] from the supply to your trophies.','Aggiungi [[orc]][[orc]][[orc]] della riserva ai tuoi trofei.']},
 eagles:{ty:'sauvage',c:'I',e:[{op:'tele'}],v:3,n:['Le vol des Aigles','Flight of the Eagles','Il volo delle Aquile'],tx:['Placez votre héros sur n’importe quel lieu, sauf la Forteresse de l’Ombre.','Place your hero on any location except the Shadow fortress.','Metti il tuo eroe su un luogo qualsiasi, tranne la Fortezza dell’Ombra.']},
 traders1:{ty:'colonie',c:'I',e:[{op:'trim'},{op:'draw',n:1}],v:5,n:['Marchands ambulants','Travelling Traders','Mercanti ambulanti'],tx:['Retirez du jeu 1 carte de votre main ou de votre défausse, puis piochez 1 carte.','Remove 1 card in your hand or discard pile from the game, then draw 1 card.','Rimuovi dal gioco 1 carta dalla mano o dagli scarti, poi pesca 1 carta.']},
 news3:{ty:'colonie',c:'I',e:[{op:'top',n:3}],v:4,n:['Nouvelles de la route','News from the Road','Notizie dalla strada'],tx:['Regardez les 3 premières cartes du deck Ombre ; glissez-en autant que vous voulez sous le deck.','Look at the top 3 Shadow cards; slide as many as you like under the deck.','Guarda le prime 3 carte del mazzo Ombra; mettine sotto il mazzo quante vuoi.']},
 pony3:{ty:'colonie',c:'I',e:[{op:'heal',n:9},{op:'draw',n:1}],v:4,n:['Une bonne auberge','A Good Inn','Una buona locanda'],tx:['Regagnez tous vos ❤ et piochez 1 carte.','Recover all your ❤ and draw 1 card.','Recupera tutti i tuoi ❤ e pesca 1 carta.']},
 moot1:{ty:'colonie',c:'II',e:[{op:'recPick'}],v:7,n:['Le conseil du village','The Village Moot','Il consiglio del villaggio'],tx:['Recrutez gratuitement la carte visible d’un deck Alliés.','Recruit the face-up card of one Ally deck for free.','Recluta gratis la carta visibile di un mazzo Alleati.']},
 cellars:{ty:'forteresse',c:'IS',e:[{op:'recPick'}],v:7,n:['Les celliers','The Cellars','Le cantine'],tx:['Recrutez gratuitement la carte visible d’un deck Alliés.','Recruit the face-up card of one Ally deck for free.','Recluta gratis la carta visibile di un mazzo Alleati.']},
 shelf3:{ty:'forteresse',c:'S',e:[{op:'draw',n:3},{op:'discard',n:1}],v:5,n:['Les rayonnages oubliés','Forgotten Shelves','Gli scaffali dimenticati'],tx:['Piochez 3 cartes, puis défaussez 1 carte.','Draw 3 cards, then discard 1 card.','Pesca 3 carte, poi scarta 1 carta.']},
 hall3:{ty:'forteresse',c:'S',e:[{op:'recall'},{op:'draw',n:1}],v:5,n:['La salle du feu','The Hall of Fire','La sala del fuoco'],tx:['Reprenez en main 1 carte de votre défausse, puis piochez 1 carte.','Take 1 card from your discard pile into your hand, then draw 1 card.','Riprendi in mano 1 carta dagli scarti, poi pesca 1 carta.']},
 beasts1:{ty:'forteresse',c:'IC',e:[{op:'defeat',n:3,range:2}],v:6,n:['Les chiens de garde','The Guard Dogs','I cani da guardia'],tx:['Vainquez 3 ennemis jusqu’à 2 lieux de distance.','Defeat 3 enemies up to 2 locations away.','Sconfiggi 3 nemici fino a 2 luoghi di distanza.']},
 stone3:{ty:'sanctuaire',c:'S',e:[{op:'purge',from:'any'},{op:'purge',from:'any'}],v:4,n:['La pierre elfique','The Elf-stone','La gemma elfica'],tx:['Retirez du jeu jusqu’à 2 Corruptions de votre main ou de votre défausse.','Remove up to 2 Corruption in your hand or discard pile from the game.','Rimuovi dal gioco fino a 2 Corruzioni dalla mano o dagli scarti.']},
 watch2:{ty:'sanctuaire',c:'I',e:[{op:'defeat',n:3,range:1}],v:5,n:['Les guetteurs sylvains','Silvan Watchers','Le vedette silvane'],tx:['Vainquez 3 ennemis, sur votre lieu ou un lieu voisin.','Defeat 3 enemies on your location or a neighbouring one.','Sconfiggi 3 nemici, sul tuo luogo o su uno vicino.']},
 crypt3:{ty:'sanctuaire',c:'CS',e:[{op:'trim'},{op:'trim'}],v:6,n:['La crypte des rois','Crypt of the Kings','La cripta dei re'],tx:['Retirez du jeu jusqu’à 2 cartes de votre main ou de votre défausse.','Remove up to 2 cards in your hand or discard pile from the game.','Rimuovi dal gioco fino a 2 carte dalla mano o dagli scarti.']},
 ferry1:{ty:'riviere',c:'I',e:[{op:'river'},{op:'draw',n:1}],v:4,n:['Le passeur','The Ferryman','Il traghettatore'],tx:['Allez sur n’importe quel autre lieu [[riviere]], puis piochez 1 carte.','Go to any other [[riviere]] location, then draw 1 card.','Vai in qualsiasi altro luogo [[riviere]], poi pesca 1 carta.']},
 gleam1:{ty:'riviere',c:'S',e:[{op:'draw',n:3},{op:'cor',n:1}],v:4,n:['Un éclat dans les roseaux','A Gleam in the Reeds','Un bagliore tra le canne'],tx:['Piochez 3 cartes et prenez 1 Corruption.','Draw 3 cards and take 1 Corruption.','Pesca 3 carte e prendi 1 Corruzione.']},
 fish2:{ty:'riviere',c:'I',e:[{op:'draw',n:2}],v:4,n:['La pêche du soir','The Evening Catch','La pesca della sera'],tx:['Piochez 2 cartes.','Draw 2 cards.','Pesca 2 carte.']}};
// boîtes de jeu : base puis extensions (SCN[].ext donne la boîte)
const BOXN=[['Jeu de base','Base game','Gioco base'],['Extension Moria','Moria expansion','Espansione Moria'],['Extension Rohan','Rohan expansion','Espansione Rohan'],['Extension Gondor','Gondor expansion','Espansione Gondor'],['Extension Erebor','Erebor expansion','Espansione Erebor']];
