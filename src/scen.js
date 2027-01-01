/* ================= scénarios : chaque scénario apporte sa carte, ses cartes et ses textes ================= */
// SC (déclaré dans text.js) : numéro du scénario en cours. setScen(n) remplace le contenu des tables partagées (LOCS, EDGES…).
/* ---------- scénario 1 : Les Orques des Monts Brumeux ---------- */
const S1LOCS={
 framsburg:{t:'sauvage',ty:['sauvage','riviere'],x:470,y:95,n:['Framsburg','Framsburg','Framsburg']},
 aire:{t:'sanctuaire',ty:['sanctuaire','montagne'],x:190,y:110,n:['Aire des Aigles',"Eagles' Eyrie",'Nido delle Aquile']},
 gobelin:{t:'foyer',ty:['foyer','montagne'],x:150,y:300,n:['Goblinville','Goblin-town','Città dei Goblin']},
 haut:{t:'passage',ty:['passage','montagne'],x:250,y:470,n:['Col Haut','High Pass','Passo Alto']},
 carrock:{t:'passage',ty:['passage','riviere'],x:440,y:250,n:['Le Carrock','The Carrock','Il Carroccio']},
 beorn:{t:'forteresse',ty:['forteresse'],x:690,y:270,n:['Maison de Beorn',"Beorn's House",'Casa di Beorn']},
 gue:{t:'colonie',ty:['colonie','riviere'],x:470,y:420,n:['Vieux Gué','Old Ford','Vecchio Guado']},
 iris:{t:'sauvage',ty:['sauvage','riviere'],x:450,y:575,n:['Champs aux Iris','Gladden Fields','Campi Iridati']},
 porte:{t:'passage',ty:['passage','foret'],x:850,y:110,n:['Porte de la Forêt','Forest Gate','Porta della Foresta']},
 bourg:{t:'forteresse',ty:['forteresse','foret'],x:790,y:500,n:['Bourg des Hommes','Woodmen-town','Villaggio dei Boschi']}};
const S1VIA={"aire-framsburg":[259,148,279,148,373,133,393,133],"aire-gobelin":[137,165,137,181,150,255,150,271],"aire-carrock":[243,165,243,193,326,288,382,288],"gobelin-haut":[227,355,227,368,250,428,250,441],"framsburg-carrock":[440,150,440,161,440,210,440,221],"framsburg-porte":[547,133,582,133,712,148,783,148],"carrock-gue":[462,305,462,318,470,378,470,391],"carrock-beorn":[498,288,518,288,610,308,630,308],"haut-gue":[310,508,328,508,400,458,418,458],"gue-beorn":[522,458,612,458,644,352,644,325],"gue-iris":[450,475,450,486,450,535,450,546],"beorn-porte":[690,241,690,221,763,148,783,148],"gue-bourg":[522,458,554,458,684,538,716,538],"iris-bourg":[527,613,557,613,614,538,716,538],"porte-bourg":[799,165,799,211,790,425,790,471]};
const LAIRS=['gobelin','haut','framsburg','carrock','iris','porte'],LAIRCOST=['C','C','I','?'],LAIRG=n=>n<4?1:n<6?2:3,S1CUB=7;
Object.assign(SH,{
 move1:{t:'mov',sc:1,x:4,n:SH.move.n},
 // ennemis
 raid1:{t:'ene',sc:1,put:[['haut','r',3]],n:['Pillards gobelins','Goblin Raiders','Razziatori goblin']},
 drums1:{t:'ene',sc:1,put:[['gobelin','r',2]],n:['Les tambours de Goblinville','Drums of Goblin-town','I tamburi della Città dei Goblin']},
 ford1:{t:'ene',sc:1,put:[['gue','r',2]],n:['Le Gué attaqué','The Ford under Attack','Il Guado sotto attacco']},
 rocks1:{t:'ene',sc:1,put:[['carrock','r',2]],n:['Gobelins sur les rochers','Goblins on the Rocks','Goblin sulle rocce']},
 ruins1:{t:'ene',sc:1,put:[['framsburg','r',2]],n:['Les ruines occupées','The Occupied Ruins','Le rovine occupate']},
 gate1:{t:'ene',sc:1,put:[['porte','r',2]],n:['Orques à la lisière',"Orcs at the Forest's Edge",'Orchi al margine della foresta']},
 descent1:{t:'ene',sc:1,put:[['haut','r',1],['gue','r',1],['carrock','r',1]],n:['La nuit des gobelins','Night of the Goblins','La notte dei goblin']},
 hunters1:{t:'ene',sc:1,fx:'hunters',n:['Embuscade dans les rochers','Ambush in the Rocks','Imboscata tra le rocce']},
 wargs1:{t:'ene',sc:1,put:[['aire','b',2]],n:['Loups des Monts Brumeux','Wolves of the Misty Mountains','Lupi delle Montagne Nebbiose']},
 wargs2:{t:'ene',sc:1,put:[['iris','b',2]],n:['Meute des Champs aux Iris','Pack of the Gladden Fields','Branco dei Campi Iridati']},
 grand:{t:'ene',sc:1,gl:2,fx:'troll',at:'gobelin',n:['Le Grand Gobelin','The Great Goblin','Il Grande Goblin']},
 // traîtrises
 storm1:{t:'tre',sc:1,v:1,fx:'sting',ty:'montagne',n:['Orage en montagne','Mountain Thunderstorm','Tempesta in montagna']},
 stolen1:{t:'tre',sc:1,v:1,echo:1,fx:'weary',n:['Poneys volés','Stolen Ponies','Pony rubati']},
 mist1:{t:'tre',sc:1,v:2,fx:'lost',ty:'montagne',zone:'montagne',n:['Perdus dans la brume','Lost in the Mist','Smarriti nella nebbia']},
 deep1:{t:'tre',sc:1,fx:'deep',n:['Du fond des tunnels','From the Deep Tunnels','Dal fondo delle gallerie']},
 gold1:{t:'tre',sc:1,sor:1,fx:'doubt',n:["La fièvre de l'or",'Gold-fever','La febbre dell’oro']},
 crows1:{t:'tre',sc:1,v:2,fx:'spies',n:['Les corbeaux espionnent','Watching Crows','I corvi spiano']},
 cold1:{t:'tre',sc:1,fx:'despair',n:['Nuit glaciale','Bitter Night','Notte gelida']},
 plunder1:{t:'tre',sc:1,sor:1,fx:'plunder',n:['Pillage','Plunder','Saccheggio']},
 // menaces
 burn1:{t:'thr',sc:1,fx:'spy',at:'beorn',where:'gue',cost:'CIV',n:['Le Vieux Gué brûle','The Old Ford Burns','Il Vecchio Guado brucia']},
 pass1:{t:'thr',sc:1,fx:'roads',ty:'montagne',where:'haut',cost:'CS',n:['Le Col Haut fermé','The High Pass Closed','Il Passo Alto chiuso']},
 siege1:{t:'thr',sc:1,fx:'spy',where:'bourg',cost:'IIC',n:['Le Bourg assiégé','Woodmen-town Besieged','Il Villaggio assediato']},
 den1:{t:'thr',sc:1,fx:'tracks',where:'iris',cost:'CSV',n:['Le camp des Champs aux Iris','Camp on the Gladden Fields','Il campo dei Campi Iridati']},
 smoke1:{t:'thr',sc:1,fx:'waters',where:'framsburg',cost:'SSV',n:['Fumées sur Framsburg','Smoke over Framsburg','Fumo su Framsburg']},
 toll1:{t:'thr',sc:1,fx:'lairs',where:'porte',cost:'IIC',n:['Les éclaireurs du Grand Gobelin',"The Great Goblin's Scouts",'Gli esploratori del Grande Goblin']},
 council1:{t:'thr',sc:1,fx:'rumours',where:'side',cost:'IIS',n:['Le conseil des gobelins','The Goblin Council','Il consiglio dei goblin']}});
Object.assign(SHTX,{
 move1:["Chaque groupe de [[orc]] avance d'un pas vers la Ville ou la Forteresse la plus proche, chaque groupe de [[war]] de 2 pas vers le héros le plus proche. Puis chaque Repaire sans [[orc]] en reçoit 1.",'Each [[orc]] group moves 1 step toward the nearest Town or Fortress, each [[war]] group 2 steps toward the nearest hero. Then each Lair without [[orc]] receives 1.',"Ogni gruppo di [[orc]] avanza di un passo verso la Città o la Fortezza più vicina, ogni gruppo di [[war]] di 2 passi verso l'eroe più vicino. Poi ogni Covo senza [[orc]] ne riceve 1."],
 hunters1:SHTX.hunters,stolen1:SHTX.weary,gold1:SHTX.doubt,crows1:SHTX.spies,cold1:SHTX.despair,
 grand:['Goblinville : le Grand Gobelin. Force 5 (⚔️), les coups restent. 2 blessures.','Goblin-town: the Great Goblin. Strength 5 (⚔️), hits stay. 2 wounds.','Città dei Goblin: il Grande Goblin. Forza 5 (⚔️), i colpi restano. 2 ferite.'],
 storm1:SHTX.sting.map(s=>s.replace('[[foret]]','[[montagne]]')),mist1:SHTX.lost.map(s=>s.replaceAll('[[foret]]','[[montagne]]')),
 deep1:['Placez [[orc]] sur chaque Repaire.','Place [[orc]] on each Lair.','Metti [[orc]] su ogni Covo.'],
 plunder1:['Placez [[orc]][[orc]] sur le lieu où vous avez le plus de cubes. Si vous n’en avez aucun, [[echo]] : révélez 1 autre carte Ombre.','Place [[orc]][[orc]] on the location where you have the most cubes. If you have none, [[echo]]: reveal 1 more Shadow card.','Metti [[orc]][[orc]] sul luogo dove hai più cubetti. Se non ne hai, [[echo]]: rivela 1 altra carta Ombra.']});
Object.assign(SHRULE,{burn1:['Recruter à la Maison de Beorn coûte 1 👑 de plus.',"Recruiting at Beorn's House costs 1 more 👑.",'Reclutare alla Casa di Beorn costa 1 👑 in più.'],
 pass1:['Entrer dans un lieu [[montagne]] coûte 1 pas de plus.','Entering a [[montagne]] location costs 1 extra step.','Entrare in un luogo [[montagne]] costa 1 passo in più.'],
 siege1:['Y recruter coûte 1 👑 de plus.','Recruiting there costs 1 more 👑.','Reclutare lì costa 1 👑 in più.'],
 den1:["Chaque Mouvement de l'Ombre y ajoute [[orc]].",'Each Shadow Move adds [[orc]] there.',"Ogni Movimento dell'Ombra vi aggiunge [[orc]]."],
 smoke1:['Finir son tour ici donne 1 Corruption.','Ending your turn here gives 1 Corruption.','Finire il turno qui dà 1 Corruzione.'],
 toll1:['Détruire un Repaire coûte 1 ⚔️ de plus.','Destroying a Lair costs 1 more ⚔️.','Distruggere un Covo costa 1 ⚔️ in più.'],
 council1:['Recruter coûte 1 👑 de plus.','Recruiting costs 1 more 👑.','Reclutare costa 1 👑 in più.']});
Object.assign(SHART,{move1:'sh_move',raid1:'sh_raid',drums1:'sh_captain',ford1:'sh_raid',rocks1:'sh_misty',ruins1:'sh_orcs',gate1:'sh_orcs',descent1:'sh_misty',hunters1:'sh_ambush',wargs1:'sh_wolves',wargs2:'sh_wolves',grand:'sh_captain',storm1:'sh_dark',stolen1:'sh_tired',mist1:'sh_dark',deep1:'sh_sentries',gold1:'sh_hoard',crows1:'sh_radagast',cold1:'sh_tired',plunder1:'sh_raid',burn1:'sh_raid',pass1:'sh_misty',siege1:'sh_ambush',den1:'sh_orcs',smoke1:'sh_dark',toll1:'sh_orcs',council1:'sh_captain'});
// deck Alliés : Hommes des Bois
REC.men=[
 ['men1',c('Chieftain of the Woodmen','char',1,'CI',[{op:'gain',g:{C:3},if:['colonie','foret']},{op:'draw',n:1,if:['colonie','foret']}],{cost:5,gl:3})],
 ['men2',c('Woodmen Archers','char',1,'C',[{op:'defeat',n:1,range:2}],{cost:3,gl:2})],
 ['men3',c('Watch-fires','event',1,'V',[{op:'face',act:'discard',ty:'ene'}],{cost:3,gl:2})],
 ['men4',c('Forest Guide','char',2,'V',[{op:'mv',n:4,if:['foret']}],{cost:2,gl:1})],
 ['men5',c("Woodcutter's Axe",'item',1,'C',[{op:'gain',g:{C:2},if:['foret']}],{cost:2,gl:1})],
 ['men6',c('Village Militia','char',1,'C',[{op:'gain',g:{C:2},if:['colonie']},{op:'noWound',if:['colonie']}],{cost:2,gl:1})],
 ['men7',c('Herb-lore','event',1,'S',[{op:'heal',n:2},{op:'purge'}],{cost:1,gl:1})],
 ['men8',c('Barter at the Market','event',1,'I',[{op:'gain',g:{I:2},if:['colonie']}],{cost:1,gl:1})]];
for(const[k,d]of REC.men){d.d='men';CARDS[k]=d}
RECNAME.men=['Hommes des Bois','Woodmen','Uomini dei Boschi'];RECSYM.men='🪓';
Object.assign(ARTMAP,{men1:['banner','hero'],men2:['bow','elf'],men3:['campfire','beo'],men4:['wanderer','elf'],men5:['axe','elf'],men6:['shield','dep'],men7:['lembas','elf'],men8:['chest','beo']});
Object.assign(ENC,{
 beacon1:{sc:1,loc:'haut',c:'C',e:[{op:'defeat',n:2,range:1,adjOnly:1,only:'orc'}],v:5,a:'men3',n:["Le feu d'alarme",'The Alarm Beacon','Il fuoco d’allarme'],tx:['Vainquez 2 [[orc]] sur un lieu voisin.','Defeat 2 [[orc]] on a neighbouring location.','Sconfiggi 2 [[orc]] su un luogo vicino.']},
 goats1:{sc:1,loc:'haut',c:'S',e:[{op:'mv',n:4}],v:3,a:'aragorn_path',n:['Le sentier de chèvres','The Goat Track','Il sentiero delle capre'],tx:['Déplacez-vous de 4 pas.','Move 4 steps.','Muoviti di 4 passi.']},
 eagles1:{sc:1,loc:'aire',c:'I',e:[{op:'tele'}],v:3,a:'gandalf_gwaihir',n:['Le vol des Aigles','Flight of the Eagles','Il volo delle Aquile'],tx:["Placez votre héros sur n'importe quel lieu, sauf Goblinville.",'Place your hero on any location except Goblin-town.','Metti il tuo eroe su un luogo qualsiasi, tranne la Città dei Goblin.']},
 honey1:{sc:1,loc:'carrock',c:'S',e:[{op:'heal',n:3}],v:3,a:'beo7',n:['Le miel sauvage','Wild Honey','Il miele selvatico'],tx:['+3 Vie.','+3 Life.','+3 Vita.']},
 traders1:{sc:1,loc:'gue',c:'I',e:[{op:'trim'},{op:'draw',n:1}],v:5,a:'aragorn_friends',n:['Marchands du Vieux Gué','Traders at the Old Ford','Mercanti del Vecchio Guado'],tx:ENC.traders.tx},
 ferry1:{sc:1,loc:'gue',c:'I',e:[{op:'river'},{op:'draw',n:1}],v:4,a:'elf8',n:['Le passeur du Gué','The Ferryman','Il traghettatore'],tx:["Allez sur n'importe quel autre lieu [[riviere]], puis piochez 1 carte.",'Go to any other [[riviere]] location, then draw 1 card.','Vai in qualsiasi altro luogo [[riviere]], poi pesca 1 carta.']},
 feast1:{sc:1,loc:'beorn',c:'I',e:[{op:'heal',n:9},{op:'draw',n:1}],v:4,a:'beo6',n:ENC.feast.n,tx:ENC.feast.tx},
 beasts1:{sc:1,loc:'beorn',c:'IC',e:[{op:'defeat',n:3,range:2}],v:6,a:'beo1',n:['Les bêtes de Beorn',"Beorn's Beasts",'Le bestie di Beorn'],tx:["Vainquez 3 ennemis jusqu'à 2 lieux de distance.",'Defeat 3 enemies up to 2 locations away.','Sconfiggi 3 nemici fino a 2 luoghi di distanza.']},
 gleam1:{sc:1,loc:'iris',c:'S',e:[{op:'draw',n:3},{op:'cor',n:1}],v:4,a:'aragorn_barahir',n:ENC.gleam.n,tx:['Piochez 3 cartes et prenez 1 Corruption.','Draw 3 cards and take 1 Corruption.','Pesca 3 carte e prendi 1 Corruzione.']},
 tombs1:{sc:1,loc:'framsburg',c:'SS',e:[{op:'recall'},{op:'recall'}],v:6,a:'eowyn_simbel',n:['Les tombes des Éothéod','Tombs of the Éothéod','Le tombe degli Éothéod'],tx:['Reprenez en main 2 cartes de votre défausse.','Take 2 cards from your discard pile into your hand.','Riprendi in mano 2 carte dagli scarti.']},
 moot1:{sc:1,loc:'bourg',c:'II',e:[{op:'recHere'}],v:7,a:'beo7',n:ENC.council.n,tx:ENC.cellars.tx},
 hunters2:{sc:1,loc:'porte',c:'C',e:[{op:'defeat',n:2,range:1}],v:5,a:'men2',n:['Les chasseurs du Bourg','Hunters of Woodmen-town','I cacciatori del Villaggio'],tx:['Vainquez 2 ennemis, sur votre lieu ou un lieu voisin.','Defeat 2 enemies on your location or a neighbouring one.','Sconfiggi 2 nemici, sul tuo luogo o su uno vicino.']}});
/* ---------- textes du scénario 1 (remplacent ceux du scénario 4 quand SC vaut 1) ---------- */
const U1={
fr:{scenT:'Les Orques des Monts Brumeux',blk:'Warg',blkW:'Warg(s)',fightBlk:'Combattre les Wargs',fightTroll:'Combattre le Grand Gobelin',thrS:'1 accomplissement',lostM:'',lair:'Repaire',lairs:'Repaires',lairA:'Détruire le Repaire',lairS:'1 accomplissement · prenez le marqueur : 1 à 3 gloire, révélée en le prenant',sLair:'Repaires détruits',sMaj:'Lieux protégés',cub:'Cubes posés',lastT:'Dernière manche',endT:'Fin de partie',
 intro1:"Les orques descendent des Monts Brumeux sur la vallée de l'Anduin. Détruisez leurs Repaires, protégez la vallée et devenez le héros le plus glorieux.",
 scenTx:`Pas de défaite. La partie s'arrête à la fin de la manche où un héros pose son ${S1CUB}e cube, où le dernier Repaire est détruit ou où un deck Alliés est vide.`,
 ends:[`Un héros a posé son ${S1CUB}e cube`,'Le dernier Repaire est détruit','Un deck Alliés est vide'],endN:'On finit la manche, puis on compte la gloire.',
 S:{lead:'Une course entre héros. Personne ne peut perdre : le plus glorieux gagne.',l1:'6 Repaires, de valeur cachée',l1x:`Sur son lieu, sans ennemi : payez le coût. C'est 1 accomplissement, et vous prenez le marqueur : 1 à 3 = 1 gloire, 4 et 5 = 2, 6 = 3.`,l2:'Protéger la vallée',l2x:"En fin de partie, sur chaque lieu, le héros qui a le plus de cubes marque 2 gloire (1 chacun en cas d'égalité). Un lieu avec un ennemi ou un jeton Corruption ne rapporte rien.",l3:"Mouvement de l'Ombre",l3x:'Les orques avancent d’un pas vers la Ville ou la Forteresse la plus proche. Les Wargs avancent de 2 pas vers le héros le plus proche. Puis chaque Repaire sans orque en reçoit 1.',l4:'La partie s’arrête quand…'},
 set1:['Posez le plateau central et les 2 decks Alliés (Béornides, Hommes des Bois), première carte visible.','Mélangez les marqueurs 1 à 6 et posez-en un, face cachée, sur Goblinville, Col Haut, Framsburg, Le Carrock, les Champs aux Iris et la Porte de la Forêt : ce sont les Repaires. Posez 1 orque sur chacun.','Deck Ombre : les 6 cartes du cœur, les 30 cartes du scénario (symbole ⛰), dont 4 Mouvements de l’Ombre. Mélangez.','Mélangez les 12 cartes Rencontre et révélez-en 3, chacune sur l’emplacement de son lieu.','Préparez les héros comme d’habitude. Ils commencent au Vieux Gué.'],
 sumL:['Personne ne perd','Ce scénario n’a pas de condition de défaite.','Un lieu avec un ennemi ne rapporte pas de gloire.'],sumW:['Un seul héros gagne','quand la partie s’arrête, le héros qui a le plus de gloire gagne.',`Fin : ${S1CUB}e cube posé, dernier Repaire détruit ou deck Alliés vide.`],sumM:'On finit toujours la manche : chacun joue autant de tours.',
 sumF:'1 ⚔️ : 1 orque ou Warg · 5 : le Grand Gobelin',sumH:'partout sauf Goblinville ; un lieu corrompu doit d’abord être guéri',sumS:['Action du scénario','sur un Repaire','?','ici : détruire un Repaire (⚔️⚔️👑❔)'],sumG:[['Chaque lieu où vous avez le plus de cubes','2 (égalité : 1)'],['Repaire détruit','1 à 3'],['Grand Gobelin vaincu','2']],
 foes:['Orques','Wargs','Repaire'],shMove:'Fait avancer les orques et les Wargs.',glo:'Elle se compte à la fin.',goalL:'Une course : un seul héros gagne.',deedL:'Détruire un Repaire, résoudre une Menace, remplir une mission ou guérir un lieu corrompu est un accomplissement.',mapF:"Goblinville.",
 tuto:[[null,'Bienvenue',`Vous incarnez Aragorn. Les orques descendent des Monts Brumeux. Dans ce scénario, personne ne peut perdre : soyez le héros le plus glorieux.`],['#track','Où en est la partie',`En haut : les Repaires détruits et le héros le plus avancé. La partie s'arrête au dernier Repaire détruit, au ${S1CUB}e cube d'un héros ou quand un deck Alliés est vide.`],['#map','La carte',"Écu : Forteresse des Peuples libres, où l'on recrute. Rond : lieu basique. Étoile sombre : Goblinville. Les cubes rouges sont des orques, les noirs des Wargs. Un marqueur « ? » signale un Repaire."]],
 glLast:"Le carré indique les cubes que chaque héros a posés sur la carte. En fin de partie, avoir le plus de cubes sur un lieu rapporte 2 gloire.",
 L:{move:"Mouvement de l'Ombre n°{n}.",spidersAt:'{n} Warg(s) à {l}.',overrun:'{l} est envahi : un jeton Corruption y est posé.',trollIn:'Le Grand Gobelin surgit à {l}.',trollDown:'{p} abat le Grand Gobelin (+2 gloire).',won:'La vallée respire : la partie est terminée.',lairL:'{p} détruit un Repaire à {l} : marqueur {n}, {g} gloire.',lastL:'{t} : on finit la manche.',eyeL:'{p} prend le jeton Œil.'}},
en:{scenT:'Orcs of the Misty Mountains',blk:'Warg',blkW:'Warg(s)',fightBlk:'Fight the Wargs',fightTroll:'Fight the Great Goblin',thrS:'1 deed',lostM:'',lair:'Lair',lairs:'Lairs',lairA:'Destroy the Lair',lairS:'1 deed · take the marker: 1 to 3 glory, revealed when taken',sLair:'Lairs destroyed',sMaj:'Protected locations',cub:'Cubes placed',lastT:'Last round',endT:'End of the game',
 intro1:'Orcs pour down from the Misty Mountains into the vale of Anduin. Destroy their Lairs, protect the vale and become the most glorious hero.',
 scenTx:`No defeat. The game ends at the end of the round in which a hero places their ${S1CUB}th cube, the last Lair is destroyed or an Allies deck is empty.`,
 ends:[`A hero has placed their ${S1CUB}th cube`,'The last Lair is destroyed','An Allies deck is empty'],endN:'Finish the round, then count glory.',
 S:{lead:'A race between heroes. Nobody can lose: the most glorious hero wins.',l1:'6 Lairs of hidden value',l1x:'On its location, with no enemy: pay the cost. It is 1 deed, and you take the marker: 1 to 3 = 1 glory, 4 and 5 = 2, 6 = 3.',l2:'Protect the vale',l2x:'At the end of the game, on each location, the hero with the most cubes scores 2 glory (1 each if tied). A location with an enemy or a Corruption token scores nothing.',l3:'Shadow Move',l3x:'Orcs move 1 step toward the nearest Town or Fortress. Wargs move 2 steps toward the nearest hero. Then each Lair without an orc receives 1.',l4:'The game ends when…'},
 set1:['Place the main board and the 2 Allies decks (Beornings, Woodmen), top card face up.','Shuffle markers 1 to 6 and place one face down on Goblin-town, High Pass, Framsburg, The Carrock, Gladden Fields and Forest Gate: these are the Lairs. Place 1 orc on each.','Shadow deck: the 6 core cards, the 30 scenario cards (⛰ symbol), including 4 Shadow Moves. Shuffle.','Shuffle the 12 Encounter cards and reveal 3, each on its location’s card slot.','Set up the heroes as usual. They start at the Old Ford.'],
 sumL:['Nobody loses','This scenario has no defeat condition.','A location with an enemy scores no glory.'],sumW:['Only one hero wins','when the game ends, the hero with the most glory wins.',`End: ${S1CUB}th cube placed, last Lair destroyed or Allies deck empty.`],sumM:'Always finish the round: everyone plays the same number of turns.',
 sumF:'1 ⚔️: 1 orc or Warg · 5: the Great Goblin',sumH:'anywhere except Goblin-town; a corrupted location must be healed first',sumS:['Scenario action','on a Lair','?','here: destroy a Lair (⚔️⚔️👑❔)'],sumG:[['Each location where you have the most cubes','2 (tie: 1)'],['Lair destroyed','1 to 3'],['Great Goblin defeated','2']],
 foes:['Orcs','Wargs','Lair'],shMove:'Orcs and Wargs advance.',glo:'Counted at the end.',goalL:'A race: only one hero wins.',deedL:'Destroying a Lair, resolving a Threat, completing a mission or healing a corrupted location is a deed.',mapF:'Goblin-town.',
 tuto:[[null,'Welcome','You play Aragorn. Orcs pour down from the Misty Mountains. In this scenario nobody can lose: be the most glorious hero.'],['#track','Where the game stands',`At the top: the Lairs destroyed and the leading hero. The game ends when the last Lair is destroyed, when a hero places their ${S1CUB}th cube or when an Allies deck is empty.`],['#map','The map','Shield: Free Peoples’ fortress, where you recruit. Circle: basic location. Dark star: Goblin-town. Red cubes are orcs, black cubes are Wargs. A “?” marker shows a Lair.']],
 glLast:'The square shows how many cubes each hero has placed on the map. At the end of the game, having the most cubes on a location is worth 2 glory.',
 L:{move:'Shadow Move no. {n}.',spidersAt:'{n} Warg(s) at {l}.',overrun:'{l} is overrun: a Corruption token is placed there.',trollIn:'The Great Goblin appears at {l}.',trollDown:'{p} slays the Great Goblin (+2 glory).',won:'The vale is safer: the game is over.',lairL:'{p} destroys a Lair at {l}: marker {n}, {g} glory.',lastL:'{t}: finish the round.',eyeL:'{p} takes the Eye token.'}},
it:{scenT:'Gli Orchi delle Montagne Nebbiose',blk:'Warg',blkW:'Warg',fightBlk:'Combatti i Warg',fightTroll:'Combatti il Grande Goblin',thrS:'1 impresa',lostM:'',lair:'Covo',lairs:'Covi',lairA:'Distruggi il Covo',lairS:'1 impresa · prendi il segnalino: da 1 a 3 gloria, rivelata quando lo prendi',sLair:'Covi distrutti',sMaj:'Luoghi protetti',cub:'Cubetti messi',lastT:'Ultimo giro',endT:'Fine della partita',
 intro1:"Gli orchi scendono dalle Montagne Nebbiose nella valle dell'Anduin. Distruggi i loro Covi, proteggi la valle e diventa l'eroe più glorioso.",
 scenTx:`Nessuna sconfitta. La partita finisce alla fine del giro in cui un eroe mette il suo ${S1CUB}º cubetto, l'ultimo Covo è distrutto o un mazzo Alleati è vuoto.`,
 ends:[`Un eroe ha messo il suo ${S1CUB}º cubetto`,"L'ultimo Covo è distrutto",'Un mazzo Alleati è vuoto'],endN:'Si finisce il giro, poi si conta la gloria.',
 S:{lead:"Una corsa tra eroi. Nessuno può perdere: vince l'eroe più glorioso.",l1:'6 Covi di valore nascosto',l1x:'Sul suo luogo, senza nemici: paga il costo. È 1 impresa e prendi il segnalino: da 1 a 3 = 1 gloria, 4 e 5 = 2, 6 = 3.',l2:'Proteggere la valle',l2x:"A fine partita, su ogni luogo, l'eroe con più cubetti segna 2 gloria (1 ciascuno in caso di parità). Un luogo con un nemico o un segnalino Corruzione non dà nulla.",l3:"Movimento dell'Ombra",l3x:"Gli orchi avanzano di un passo verso la Città o la Fortezza più vicina. I Warg avanzano di 2 passi verso l'eroe più vicino. Poi ogni Covo senza [[orc]] ne riceve 1.",l4:'La partita finisce quando…'},
 set1:['Metti il tabellone centrale e i 2 mazzi Alleati (Beorniani, Uomini dei Boschi), prima carta visibile.','Mescola i segnalini da 1 a 6 e mettine uno, coperto, su Città dei Goblin, Passo Alto, Framsburg, Il Carroccio, Campi Iridati e Porta della Foresta: sono i Covi. Metti 1 orco su ciascuno.','Mazzo Ombra: le 6 carte del nucleo, le 30 carte dello scenario (simbolo ⛰), tra cui 4 Movimenti dell’Ombra. Mescola.','Mescola le 12 carte Incontro e rivelane 3, ciascuna nello spazio del suo luogo.','Prepara gli eroi come al solito. Iniziano al Vecchio Guado.'],
 sumL:['Nessuno perde','Questo scenario non ha condizioni di sconfitta.','Un luogo con un nemico non dà gloria.'],sumW:['Vince un solo eroe','quando la partita finisce, vince l’eroe con più gloria.',`Fine: ${S1CUB}º cubetto messo, ultimo Covo distrutto o mazzo Alleati vuoto.`],sumM:'Si finisce sempre il giro: tutti giocano lo stesso numero di turni.',
 sumF:'1 ⚔️: 1 orco o Warg · 5: il Grande Goblin',sumH:'ovunque tranne la Città dei Goblin; un luogo corrotto va prima guarito',sumS:['Azione dello scenario','su un Covo','?','qui: distruggere un Covo (⚔️⚔️👑❔)'],sumG:[['Ogni luogo dove hai più cubetti','2 (parità: 1)'],['Covo distrutto','da 1 a 3'],['Grande Goblin sconfitto','2']],
 foes:['Orchi','Warg','Covo'],shMove:'Fa avanzare orchi e Warg.',glo:'Si conta alla fine.',goalL:'Una corsa: vince un solo eroe.',deedL:'Distruggere un Covo, risolvere una Minaccia, compiere una missione o guarire un luogo corrotto è un’impresa.',mapF:'Città dei Goblin.',
 tuto:[[null,'Benvenuto','Interpreti Aragorn. Gli orchi scendono dalle Montagne Nebbiose. In questo scenario nessuno può perdere: sii l’eroe più glorioso.'],['#track','A che punto siamo',`In alto: i Covi distrutti e l’eroe più avanti. La partita finisce con l’ultimo Covo distrutto, con il ${S1CUB}º cubetto di un eroe o quando un mazzo Alleati è vuoto.`],['#map','La mappa','Scudo: Fortezza dei Popoli Liberi, dove si recluta. Cerchio: luogo base. Stella scura: Città dei Goblin. I cubetti rossi sono orchi, i neri Warg. Un segnalino « ? » indica un Covo.']],
 glLast:'Il quadrato indica i cubetti che ogni eroe ha messo sulla mappa. A fine partita, avere più cubetti su un luogo vale 2 gloria.',
 L:{move:"Movimento dell'Ombra n. {n}.",spidersAt:'{n} Warg a {l}.',overrun:'{l} è invaso: vi si mette un segnalino Corruzione.',trollIn:'Il Grande Goblin appare a {l}.',trollDown:'{p} abbatte il Grande Goblin (+2 gloria).',won:'La valle è più sicura: la partita è finita.',lairL:'{p} distrugge un Covo a {l}: segnalino {n}, {g} gloria.',lastL:'{t}: si finisce il giro.',eyeL:'{p} prende il segnalino Occhio.'}}};
{for(const g in U1){const A=U[g],B=U1[g],cp=JSON.parse(JSON.stringify({sum:A.sum,learn:A.learn,learnV:A.learnV,tuto:A.tuto}));
  const s=cp.sum;s.lose=B.sumL;s.win=B.sumW;s.more=B.sumM;s.acts[1][3]=B.sumF;s.acts[3][1]=B.sumH;s.acts[5]=B.sumS;s.gl=[...s.gl.slice(0,2),...B.sumG,...s.gl.slice(4)];
  for(const a of cp.learn){if(a[0]==='goal')a[2]=B.goalL;if(a[0]==='deed')a[2]=B.deedL;if(a[0]==='glory')a[2]=B.glo}
  const v=cp.learnV;v.foes=B.foes;v.scen={...v.scen,t:B.scenT,lead:B.S.lead};v.map[2][2]=B.mapF;v.sh=[['move1',B.shMove],['ambush',v.sh[1][1]],['council1',v.sh[2][1]],['ford1',v.sh[3][1]]];
  cp.tuto=cp.tuto.map((x,i)=>i<3?B.tuto[i]:x[0]==='#scores'?[x[0],x[1],B.glLast]:x);
  U1[g]={...A,...B,...cp,L:{...A.L,...B.L}}}}
/* ---------- changement de scénario ---------- */
const SNAP={},SCTAB=()=>({LOCS,EDGES,VIA,ADJ,RECLOC,...(typeof RSLOT==='undefined'?{}:{RSLOT,THSLOT,ASS})});
const fill=(o,s)=>{if(Array.isArray(o)){o.length=0;o.push(...s)}else{for(const k in o)delete o[k];Object.assign(o,s)}};
const copy=o=>Array.isArray(o)?[...o]:{...o};
function setScen(n){n=n===1?1:4;const tab=SCTAB();if(!SNAP[4]){SNAP[4]={};for(const k in tab)SNAP[4][k]=copy(tab[k])}
 if(n===SC)return;SC=n;
 if(SNAP[n]){for(const k in tab)fill(tab[k],SNAP[n][k]);return}
 const L={};for(const k in S1LOCS){const o=S1LOCS[k];L[k]={...o,z:'vallee',cat:o.t==='forteresse'?'fort':o.t==='foyer'?'ombre':'base'}}
 fill(LOCS,L);fill(VIA,S1VIA);fill(EDGES,Object.keys(S1VIA).map(k=>k.split('-')));fill(RECLOC,{beorn:'beo',bourg:'men'});
 buildDots();
 if(tab.RSLOT){fill(RSLOT,{beorn:{x:582,y:177,pop:'right',v:'top'},bourg:{x:682,y:407,pop:'left',v:'bottom'}});
  fill(THSLOT,Object.fromEntries(Object.keys(S1LOCS).map(k=>[k,[S1LOCS[k].x+(['aire','gobelin','haut','carrock'].includes(k)?-92:34),S1LOCS[k].y-68]])));fill(ASS,{x:36,y:548,w:250,h:86})}
 SNAP[n]={};for(const k in tab)SNAP[n][k]=copy(tab[k])}
genTx(Object.keys(SH).filter(k=>SH[k].sc===1));
