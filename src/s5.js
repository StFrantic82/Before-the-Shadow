/* ================= extension Moria, scénario 5 : La Colonie de Balin ================= */
const S5LOCS={
 porteouest:{t:'passage',ty:['passage','foret'],x:130,y:190,n:['Porte de l’Ouest','West-gate','Porta Ovest']},
 lac:{t:'sauvage',ty:['sauvage','riviere'],x:150,y:440,n:['Lac souterrain','Underground Lake','Lago sotterraneo']},
 carrefour:{t:'colonie',ty:['colonie'],x:335,y:330,n:['Quartier des Nains','Dwarf-quarters','Quartiere dei Nani']},
 mazarbul:{t:'forteresse',ty:['forteresse','colonie'],x:420,y:135,n:['Chambre de Mazarbul','Chamber of Mazarbul','Camera di Mazarbul']},
 mines:{t:'sauvage',ty:['sauvage','montagne'],x:335,y:550,n:['Filons de mithril','Mithril Veins','Vene di mithril']},
 salle2:{t:'sauvage',ty:['sauvage'],x:590,y:260,n:['Deuxième Salle','Second Hall','Seconda Sala']},
 profondeurs:{t:'foyer',ty:['foyer'],x:540,y:520,n:['Les Profondeurs','The Deeps','Le Profondità']},
 pont:{t:'passage',ty:['passage'],x:690,y:395,n:['Pont de Khazad-dûm','Bridge of Khazad-dûm','Ponte di Khazad-dûm']},
 porteest:{t:'passage',ty:['passage','montagne'],x:800,y:215,n:['Porte de l’Est','East-gate','Porta Est']},
 miroir:{t:'sanctuaire',ty:['sanctuaire','riviere'],x:885,y:375,n:['Lac du Miroir','Mirrormere','Mirolago']},
 oree:{t:'forteresse',ty:['forteresse','foret'],x:800,y:560,n:['Orée de la Lórien','Eaves of Lórien','Margine di Lórien']}};
for(const k in S5LOCS)LNAMES[k]=S5LOCS[k].n;
Object.assign(ONLOC,{porteouest:['sur la Porte de l’Ouest','on the West-gate','sulla Porta Ovest'],lac:['sur le Lac souterrain','on the Underground Lake','sul Lago sotterraneo'],carrefour:['sur le Quartier des Nains','on the Dwarf-quarters','sul Quartiere dei Nani'],mines:['sur les Filons de mithril','on the Mithril Veins','sulle Vene di mithril'],salle2:['sur la Deuxième Salle','on the Second Hall','sulla Seconda Sala'],pont:['sur le Pont de Khazad-dûm','on the Bridge of Khazad-dûm','sul Ponte di Khazad-dûm']});
const S5VIA=/*V5*/{"porteest-miroir": [850, 270, 850, 283, 855, 346, 864, 355], "miroir-oree": [835, 430, 835, 446, 800, 515, 800, 531], "porteest-pont": [750, 270, 750, 287, 723, 363, 711, 375], "pont-salle2": [690, 366, 690, 354, 659, 298, 647, 298], "pont-profondeurs": [613, 433, 599, 433, 540, 477, 540, 491], "salle2-mazarbul": [569, 240, 558, 229, 509, 173, 494, 173], "salle2-carrefour": [533, 298, 511, 298, 427, 368, 405, 368], "mazarbul-carrefour": [363, 190, 363, 207, 335, 284, 335, 301], "carrefour-mines": [335, 385, 335, 494, 335, 480, 335, 521], "carrefour-porteouest": [314, 310, 299, 295, 216, 228, 194, 228], "carrefour-lac": [265, 368, 249, 368, 182, 409, 171, 420], "lac-mines": [208, 495, 208, 547, 238, 588, 254, 588], "lac-porteouest": [150, 411, 150, 386, 154, 270, 154, 245], "mines-profondeurs": [416, 588, 426, 588, 463, 558, 472, 558], "porteest-salle2": [735, 253, 720, 253, 677, 298, 647, 298]};
const S5EDGES=['porteest-miroir','miroir-oree','porteest-pont','pont-salle2','pont-profondeurs','salle2-mazarbul','salle2-carrefour','mazarbul-carrefour','carrefour-mines','carrefour-porteouest','carrefour-lac','lac-mines','lac-porteouest','mines-profondeurs','porteest-salle2'];
// réglages : 12 marqueurs (1 à 3 Tambours, 4 à 7 or, 8 à 10 gemmes, 11 et 12 mithril)
const S5MOVES=12,S5END=8,S5LOST=4,S5MAX=3,DIGC='????',DRUM=3,TRV=n=>n<8?1:n<11?2:3,TRT=n=>n<8?0:n<11?1:2;
const DIG0={mines:3,lac:2,carrefour:2,salle2:2,porteouest:2,pont:1},COLL='mazarbul';
const trVal=p=>p.deliv.reduce((s,n)=>s+TRV(n),0);
SCD[5]={locs:S5LOCS,via:S5VIA,edges:S5EDGES,start:'porteest',foe:'spi',naz:0,moves:S5MOVES,mv:'move5',troll:'troll5',rec:{mazarbul:'col',oree:'gal'},cubes:{profondeurs:{r:2,b:0},mines:{r:0,b:1}},corrupt:['profondeurs'],
 rs:{mazarbul:{x:312,y:41,pop:'right',v:'top'},oree:{x:692,y:466,pop:'left',v:'bottom'}},left:['porteouest','lac','mines','pont'],ass:{x:36,y:30,w:238,h:86}};
Object.assign(SH,{
 move5:{t:'mov',sc:5,x:S5MOVES,n:SH.move.n},
 walls5:{t:'ene',x:3,sc:5,fx:'hunters',n:['Gobelins dans les murs','Goblins in the Walls','Goblin nelle pareti']},
 bands5:{t:'ene',x:3,sc:5,put:[['salle2','r',1],['pont','r',1],['carrefour','r',1]],n:['Bandes des salles du bas','Bands from the Lower Halls','Bande delle sale inferiori']},
 webs5:{t:'ene',x:3,sc:5,put:[['mines','b',1],['lac','b',1]],n:['Toiles dans les galeries','Webs in the Tunnels','Ragnatele nelle gallerie']},
 troll5:{t:'ene',sc:5,gl:2,fx:'troll',at:'pont',n:['Troll des cavernes','Cave Troll','Troll delle caverne']},
 drums5:{t:'tre',x:3,sc:5,fx:'drums',n:['Tambours dans les Profondeurs','Drums in the Deep','Tamburi nel profondo']},
 thief5:{t:'tre',x:3,sc:5,v:1,fx:'steal',n:['Mains dans le noir','Hands in the Dark','Mani nel buio']},
 rise5:{t:'thr',sc:5,fx:'tracks',where:'mines',cost:'CSV',n:['Le nid sous les filons','The Nest below the Veins','Il nido sotto le vene']},
 greed5:{t:'thr',sc:5,fx:'spy',where:'mazarbul',cost:'IIC',n:['La fièvre du mithril','Mithril Fever','La febbre del mithril']},
 crack5:{t:'thr',sc:5,fx:'roads',ty:'passage',where:'pont',cost:'CCV',n:['Le pont fissuré','The Cracked Bridge','Il ponte incrinato']},
 black5:{t:'thr',sc:5,fx:'waters',where:'lac',cost:'SSV',n:['Les eaux noires','The Black Waters','Le acque nere']}});
Object.assign(SHTX,{
 move5:["Chaque groupe de [[orc]] gagne 1 cube, puis avance d'un pas vers la Chambre de Mazarbul. Posez ensuite 1 [[orc]] dans les Profondeurs. S'il y a des [[orc]] à Mazarbul, la Colonie subit 1 perte.",'Each [[orc]] group gains 1 cube, then moves 1 step toward the Chamber of Mazarbul. Then place 1 [[orc]] in the Deeps. If there are [[orc]] at Mazarbul, the Colony suffers 1 loss.',"Ogni gruppo di [[orc]] guadagna 1 cubetto, poi avanza di un passo verso la Camera di Mazarbul. Poi metti 1 [[orc]] nelle Profondità. Se ci sono [[orc]] a Mazarbul, la Colonia subisce 1 perdita."],
 drums5:["Chaque groupe de [[orc]] avance d'un pas vers la Chambre de Mazarbul. S'il n'y a aucun [[orc]] sur le plateau central,"+E0(0),'Each [[orc]] group moves 1 step toward the Chamber of Mazarbul. If there are no [[orc]] on the main board,'+E0(1),'Ogni gruppo di [[orc]] avanza di un passo verso la Camera di Mazarbul. Se non ci sono [[orc]] sul tabellone,'+E0(2)],
 thief5:['Remettez 1 trésor que vous portez, face cachée, sur les Filons de mithril. Si vous n’en portez pas,'+E0(0),'Put 1 treasure you carry back, face down, on the Mithril Veins. If you carry none,'+E0(1),'Rimetti 1 tesoro che porti, coperto, sulle Vene di mithril. Se non ne porti,'+E0(2)],
 walls5:SHTX.hunters,
 troll5:['Pont de Khazad-dûm : un Troll. Force 5 (⚔️), les coups restent. 2 blessures.','Bridge of Khazad-dûm: a Troll. Strength 5 (⚔️), hits stay. 2 wounds.','Ponte di Khazad-dûm: un Troll. Forza 5 (⚔️), i colpi restano. 2 ferite.']});
Object.assign(SHRULE,{rise5:SHRULE.war3,greed5:SHRULE.spy3,crack5:SHRULE.pass3,black5:SHRULE.lake3});
Object.assign(SHART,{move5:'sh_move',walls5:'sh_raid',bands5:'sh_orcs',webs5:'sh_spiders',troll5:'sh_grow',drums5:'sh_despair',thief5:'sh_gollum',rise5:'sh_orcs',greed5:'sh_hoard',crack5:'sh_ambush',black5:'sh_dark'});
/* deck Alliés : la Colonie de Balin */
REC.col=[
 ['col1',c('Óin, son of Gróin','char',1,'CI',[{op:'heal',n:2},{op:'draw',n:1}],{cost:5,gl:3})],
 ['col2',c('Ori the Scribe','char',1,'SS',[{op:'face',act:'bottom'}],{cost:4,gl:2})],
 ['col3',c('Frár & Lóni, Bridge-wardens','char',1,'C',[{op:'gain',g:{C:2},if:['passage']}],{cost:3,gl:2})],
 ['col4',c('Durin’s Axe','item',1,'CC',[{op:'gain',g:{C:2},to:'orc'}],{cost:3,gl:1})],
 ['col5',c('Mithril Ore','item',1,'I',[{op:'gain',g:{I:1},if:['montagne','colonie']}],{cost:2,gl:1}),2],
 ['col6',c('Dwarf-lanterns','item',1,'V',[{op:'mv',n:1}],{cost:1,gl:1}),2]];
for(const[k,x]of REC.col){x.d='col';CARDS[k]=x}
Object.assign(RECNAME,{col:['Colonie de Balin','Balin’s Colony','Colonia di Balin']});Object.assign(RECSYM,{col:'⛏'});
Object.assign(ARTMAP,{col1:['dwarf','hero'],col2:['scroll','dep'],col3:['axe','dep'],col4:['axe','hero'],col5:['gem','dep'],col6:['lantern','dep']});
genTx(Object.keys(SH).filter(k=>SH[k].sc===5));
SCN.push({n:['La Colonie de Balin','Balin’s Colony','La Colonia di Balin'],y:'2989',s:2,i:'⛏',on:1,ext:1});
/* ---------- textes ---------- */
U23[5]={
fr:{scenT:'La Colonie de Balin',thrS:'1 accomplissement',lostM:'La Colonie a subi 4 pertes.',fightTroll:'Combattre le Troll',lastT:'Dernière manche',endT:'Fin de partie',endN:'On finit la manche, puis on compte la gloire.',
 intro1:'Balin a repris Mazarbul, et les vieilles salles de Khazad-dûm cachent encore leurs trésors. Rapportez-les avant que les orques des Profondeurs n’emportent la Colonie.',
 digA:'Explorer',digS:'Retournez les marqueurs de ce lieu un par un ({n} ici). Arrêtez-vous quand vous voulez. Tambour : 2 orques, et tout reste ici',digMore:'Retourner un autre marqueur',digStop:'Prendre et s’arrêter',digF:'Trouvé',digM:'Tambours ! 2 orques arrivent et les trésors trouvés restent ici.',
 trT:['Or','Gemmes','Mithril'],handA:'Rapporter vos trésors',handS:'{n}',arcs:'Salles à explorer',carryL:'Trésors portés',delivLb:'Trésors rapportés',sTrs:'Trésors rapportés',colL:'Pertes de la Colonie',
 st5:['Rapportés {n}/{m}','Pertes {n}/{m}'],
 scenTx:`Tout le monde perd à la ${S5LOST}e perte de la Colonie. La partie s'arrête à la fin de la manche où le ${S5END}e trésor est rapporté à Mazarbul.`,
 ends:[`${S5END} trésors sont rapportés à Mazarbul`],endsP:[`${S5END}e trésor rapporté : fin de la manche`,`${S5LOST}e perte : tout le monde perd`],
 lead2:`Tout le monde perd à la ${S5LOST}e perte de la Colonie. Sinon, le plus glorieux gagne.`,
 rows:[['mrk','Explorer','Sur un lieu qui a des marqueurs, sans ennemi ni jeton Corruption : payez le coût, puis retournez les marqueurs un par un. Après chaque trésor, arrêtez-vous et prenez ce que vous avez trouvé, ou continuez. 1 à 3, Tambours : défaussez-le, posez 2 orques ici et remettez ici, face cachée, les trésors trouvés pendant cette action. Un héros porte 3 trésors au plus. À 0 ❤, il les laisse sur place.','????'],['dlv','Rapporter','À la Chambre de Mazarbul, sans payer. Chaque trésor rapporté est 1 accomplissement et vaut sa gloire : 4 à 7, or, 1 ; 8 à 10, gemmes, 2 ; 11 et 12, mithril, 3.',''],['col','La Colonie','À chaque Mouvement de l’Ombre, les orques avancent vers Mazarbul, puis 1 orque apparaît dans les Profondeurs. S’il y a des orques à Mazarbul, posez-y 1 jeton Blessure : c’est 1 perte. Guérir un lieu corrompu coûte 📜📜 et c’est 1 accomplissement.','']],
 setS:['Posez le plateau central et les 2 decks Alliés (Colonie de Balin, Galadhrim), première carte visible.','Mélangez les marqueurs 1 à 12 et posez-les face cachée : 3 sur les Filons de mithril, 2 sur le Lac souterrain, le Quartier des Nains, la Deuxième Salle et la Porte de l’Ouest, 1 sur le Pont de Khazad-dûm.','Les Profondeurs sont corrompues. Posez-y 2 orques, et 1 araignée sur les Filons de mithril.',`Deck Ombre : les 12 cartes communes et les ${20+S5MOVES} cartes du scénario (symbole ⛏), dont ${S5MOVES} Mouvements de l’Ombre. Mélangez.`,'Mélangez les 24 cartes Rencontre et glissez-en 3, face visible, dans les encoches en bas du plateau.','Préparez les héros comme d’habitude. Ils commencent à la Porte de l’Est.'],
 sumL:['Tout le monde perd',`à la ${S5LOST}e perte de la Colonie.`,'Des orques à Mazarbul après un Mouvement de l’Ombre : 1 perte.'],sumW:['Un seul héros gagne',`au ${S5END}e trésor rapporté : on finit la manche, et le plus glorieux gagne.`,'Les accomplissements remplissent votre plateau de héros.'],sumM:'On finit toujours la manche : chacun joue autant de tours.',
 sumF:'1 ⚔️ : 1 orque ou araignée · 5 : Troll',sumH:'partout sauf dans les Profondeurs ; un lieu corrompu doit d’abord être guéri',sumS:['Action du scénario','selon l’action','?','ici : explorer (❔❔❔❔), rapporter à Mazarbul'],sumG:[['Trésor rapporté (or, gemmes, mithril)','1 / 2 / 3'],['Troll vaincu','2']],
 foes:['Orques','Araignées','Troll'],shMove:'Fait avancer les orques vers Mazarbul.',goalL:'Vous affrontez ensemble le scénario, mais un seul héros gagne.',deedL:'Rapporter un trésor, guérir un lieu corrompu, résoudre une Menace ou remplir une mission est un accomplissement.',mapF:'Les Profondeurs.',
 L:{move:"Mouvement de l'Ombre n°{n}.",overrun:'{l} est envahi : un jeton Corruption y est posé.',trollIn:'Un Troll surgit à {l}.',lost:'La Colonie est perdue : tout le monde perd.',won:'La Colonie prospère : la partie est terminée.',digL:'{p} explore {l} et trouve : {n}.',drumL:'Tambours à {l} !',handL:'{p} rapporte {n} trésor(s) à Mazarbul.',stealL:'{p} perd un trésor : {n}.',colLs:'La Colonie subit une perte ({n}).',lastL:'{t} : on finit la manche.'}},
en:{scenT:'Balin’s Colony',thrS:'1 deed',lostM:'The Colony suffered 4 losses.',fightTroll:'Fight the Troll',lastT:'Last round',endT:'End of the game',endN:'Finish the round, then count glory.',
 intro1:'Balin has retaken Mazarbul, and the old halls of Khazad-dûm still hide their treasures. Bring them back before the orcs of the Deeps overwhelm the Colony.',
 digA:'Explore',digS:'Turn over this location’s markers one by one ({n} here). Stop whenever you like. Drum: 2 orcs, and everything stays here',digMore:'Turn over another marker',digStop:'Take them and stop',digF:'Found',digM:'Drums! 2 orcs arrive and the treasures you found stay here.',
 trT:['Gold','Gems','Mithril'],handA:'Bring back your treasures',handS:'{n}',arcs:'Halls to explore',carryL:'Treasures carried',delivLb:'Treasures brought back',sTrs:'Treasures brought back',colL:'Colony losses',
 st5:['Brought back {n}/{m}','Losses {n}/{m}'],
 scenTx:`Everyone loses at the Colony’s ${S5LOST}th loss. The game ends at the end of the round in which the ${S5END}th treasure is brought back to Mazarbul.`,
 ends:[`${S5END} treasures are brought back to Mazarbul`],endsP:[`${S5END}th treasure brought back: end of round`,`${S5LOST}th loss: everyone loses`],
 lead2:`Everyone loses at the Colony’s ${S5LOST}th loss. Otherwise the most glorious hero wins.`,
 rows:[['mrk','Explore','On a location with markers, no enemy and no Corruption token: pay the cost, then turn the markers over one by one. After each treasure, stop and take what you found, or go on. 1 to 3, Drums: discard it, place 2 orcs here and put the treasures found during this action back here, face down. A hero carries at most 3 treasures. At 0 ❤, they leave them where they are.','????'],['dlv','Bring back','At the Chamber of Mazarbul, at no cost. Each treasure brought back is 1 deed and scores its glory: 4 to 7, gold, 1; 8 to 10, gems, 2; 11 and 12, mithril, 3.',''],['col','The Colony','At each Shadow Move, orcs move toward Mazarbul, then 1 orc appears in the Deeps. If there are orcs at Mazarbul, place 1 Wound token there: it is 1 loss. Healing a corrupted location costs 📜📜 and is 1 deed.','']],
 setS:['Place the main board and the 2 Ally decks (Balin’s Colony, Galadhrim), top card face up.','Shuffle markers 1 to 12 and place them face down: 3 on the Mithril Veins, 2 on the Underground Lake, the Dwarf-quarters, the Second Hall and the West-gate, 1 on the Bridge of Khazad-dûm.','The Deeps are corrupted. Place 2 orcs there, and 1 spider on the Mithril Veins.',`Shadow deck: the 12 common cards and the ${20+S5MOVES} scenario cards (⛏ symbol), including ${S5MOVES} Shadow Moves. Shuffle.`,'Shuffle the 24 Encounter cards and slide 3, face up, into the notches at the bottom of the board.','Prepare the heroes as usual. They start at the East-gate.'],
 sumL:['Everyone loses',`at the Colony’s ${S5LOST}th loss.`,'Orcs at Mazarbul after a Shadow Move: 1 loss.'],sumW:['Only one hero wins',`when the ${S5END}th treasure is brought back: finish the round, and the most glorious hero wins.`,'Deeds fill your hero board.'],sumM:'Always finish the round: everyone plays the same number of turns.',
 sumF:'1 ⚔️: 1 orc or spider · 5: Troll',sumH:'anywhere except the Deeps; a corrupted location must be healed first',sumS:['Scenario action','depends on the action','?','here: explore (❔❔❔❔), bring back to Mazarbul'],sumG:[['Treasure brought back (gold, gems, mithril)','1 / 2 / 3'],['Troll defeated','2']],
 foes:['Orcs','Spiders','Troll'],shMove:'Moves the orcs toward Mazarbul.',goalL:'You face the scenario together, but only one hero wins.',deedL:'Bringing back a treasure, healing a corrupted location, resolving a Threat or fulfilling a mission is a deed.',mapF:'The Deeps.',
 L:{move:'Shadow Move no. {n}.',overrun:'{l} is overrun: a Corruption token is placed there.',trollIn:'A Troll appears at {l}.',lost:'The Colony is lost: everyone loses.',won:'The Colony thrives: the game is over.',digL:'{p} explores {l} and finds: {n}.',drumL:'Drums at {l}!',handL:'{p} brings {n} treasure(s) back to Mazarbul.',stealL:'{p} loses a treasure: {n}.',colLs:'The Colony suffers a loss ({n}).',lastL:'{t}: finish the round.'}},
it:{scenT:'La Colonia di Balin',thrS:'1 impresa',lostM:'La Colonia ha subito 4 perdite.',fightTroll:'Combatti il Troll',lastT:'Ultimo giro',endT:'Fine partita',endN:'Si finisce il giro, poi si conta la gloria.',
 intro1:'Balin ha ripreso Mazarbul, e le antiche sale di Khazad-dûm nascondono ancora i loro tesori. Riportali prima che gli orchi delle Profondità travolgano la Colonia.',
 digA:'Esplorare',digS:'Gira i segnalini di questo luogo uno a uno ({n} qui). Fermati quando vuoi. Tamburo: 2 orchi, e tutto resta qui',digMore:'Gira un altro segnalino',digStop:'Prendi e fermati',digF:'Trovato',digM:'Tamburi! Arrivano 2 orchi e i tesori trovati restano qui.',
 trT:['Oro','Gemme','Mithril'],handA:'Riportare i tuoi tesori',handS:'{n}',arcs:'Sale da esplorare',carryL:'Tesori portati',delivLb:'Tesori riportati',sTrs:'Tesori riportati',colL:'Perdite della Colonia',
 st5:['Riportati {n}/{m}','Perdite {n}/{m}'],
 scenTx:`Perdono tutti alla ${S5LOST}ª perdita della Colonia. La partita finisce alla fine del giro in cui il ${S5END}º tesoro è riportato a Mazarbul.`,
 ends:[`${S5END} tesori sono riportati a Mazarbul`],endsP:[`${S5END}º tesoro riportato: fine del giro`,`${S5LOST}ª perdita: perdono tutti`],
 lead2:`Perdono tutti alla ${S5LOST}ª perdita della Colonia. Altrimenti vince il più glorioso.`,
 rows:[['mrk','Esplorare','Su un luogo con segnalini, senza nemici né segnalino Corruzione: paga il costo, poi gira i segnalini uno a uno. Dopo ogni tesoro, fermati e prendi ciò che hai trovato, oppure continua. Da 1 a 3, Tamburi: scartalo, metti 2 orchi qui e rimetti qui, coperti, i tesori trovati durante questa azione. Un eroe porta al massimo 3 tesori. A 0 ❤, li lascia sul posto.','????'],['dlv','Riportare','Alla Camera di Mazarbul, senza pagare. Ogni tesoro riportato è 1 impresa e vale la sua gloria: da 4 a 7, oro, 1; da 8 a 10, gemme, 2; 11 e 12, mithril, 3.',''],['col','La Colonia','A ogni Movimento dell’Ombra gli orchi avanzano verso Mazarbul, poi 1 orco appare nelle Profondità. Se ci sono orchi a Mazarbul, metti lì 1 segnalino Ferita: è 1 perdita. Guarire un luogo corrotto costa 📜📜 ed è 1 impresa.','']],
 setS:['Metti il tabellone centrale e i 2 mazzi Alleati (Colonia di Balin, Galadhrim), prima carta visibile.','Mescola i segnalini da 1 a 12 e mettili coperti: 3 sulle Vene di mithril, 2 sul Lago sotterraneo, sul Quartiere dei Nani, sulla Seconda Sala e sulla Porta Ovest, 1 sul Ponte di Khazad-dûm.','Le Profondità sono corrotte. Metti lì 2 orchi, e 1 ragno sulle Vene di mithril.',`Mazzo Ombra: le 12 carte comuni e le ${20+S5MOVES} carte dello scenario (simbolo ⛏), tra cui ${S5MOVES} Movimenti dell’Ombra. Mescola.`,'Mescola le 24 carte Incontro e infilane 3, scoperte, nelle tacche in basso sul tabellone.','Prepara gli eroi come al solito. Iniziano alla Porta Est.'],
 sumL:['Perdono tutti',`alla ${S5LOST}ª perdita della Colonia.`,'Orchi a Mazarbul dopo un Movimento dell’Ombra: 1 perdita.'],sumW:['Vince un solo eroe',`al ${S5END}º tesoro riportato: si finisce il giro e vince il più glorioso.`,'Le imprese riempiono la tua plancia eroe.'],sumM:'Si finisce sempre il giro: tutti giocano lo stesso numero di turni.',
 sumF:'1 ⚔️: 1 orco o ragno · 5: Troll',sumH:'ovunque tranne nelle Profondità; un luogo corrotto va prima guarito',sumS:['Azione dello scenario','secondo l’azione','?','qui: esplorare (❔❔❔❔), riportare a Mazarbul'],sumG:[['Tesoro riportato (oro, gemme, mithril)','1 / 2 / 3'],['Troll sconfitto','2']],
 foes:['Orchi','Ragni','Troll'],shMove:'Fa avanzare gli orchi verso Mazarbul.',goalL:'Affrontate insieme lo scenario, ma vince un solo eroe.',deedL:'Riportare un tesoro, guarire un luogo corrotto, risolvere una Minaccia o compiere una missione è un’impresa.',mapF:'Le Profondità.',
 L:{move:"Movimento dell'Ombra n. {n}.",overrun:'{l} è invaso: vi si mette un segnalino Corruzione.',trollIn:'Un Troll appare a {l}.',lost:'La Colonia è perduta: perdono tutti.',won:'La Colonia prospera: la partita è finita.',digL:'{p} esplora {l} e trova: {n}.',drumL:'Tamburi a {l}!',handL:'{p} riporta {n} tesoro/i a Mazarbul.',stealL:'{p} perde un tesoro: {n}.',colLs:'La Colonia subisce una perdita ({n}).',lastL:'{t}: si finisce il giro.'}}};
for(const g in U23[5]){const A=U[g],B=U23[5][g],cp=JSON.parse(JSON.stringify({sum:A.sum,learn:A.learn,learnV:A.learnV,tuto:A.tuto})),s=cp.sum;
 s.lose=B.sumL;s.win=B.sumW;s.more=B.sumM;s.acts[1][3]=B.sumF;s.acts[3][1]=B.sumH;s.acts[5]=B.sumS;s.gl=[...s.gl.slice(0,2),...B.sumG,...s.gl.slice(4)];
 for(const a of cp.learn){if(a[0]==='goal')a[2]=B.goalL;if(a[0]==='deed')a[2]=B.deedL}
 const v=cp.learnV;v.foes=B.foes;v.scen={...v.scen,t:B.scenT,lead:B.lead2};v.map[2][2]=B.mapF;v.sh=[['move5',B.shMove],['thief5',v.sh[1][1]],['greed5',v.sh[2][1]],['bands5',v.sh[3][1]]];
 U23[5][g]={...A,...B,...cp,L:{...A.L,...B.L}}}
/* ---------- règles propres ---------- */
const trN=n=>n<=DRUM?'':T().trT[TRT(n)];
// les orques marchent sur Mazarbul
function march5(){const nc={};for(const l in G.cubes){const c=G.cubes[l];if(c.b)(nc[l]||(nc[l]={r:0,b:0})).b+=c.b;if(c.r){const to=l===COLL?l:stepToward(l,COLL);(nc[to]||(nc[to]={r:0,b:0})).r+=c.r}}G.cubes=nc;for(const l in G.cubes)if(G.cubes[l].r>=6){G.cubes[l].r=0;if(!G.corrupt.includes(l)&&!isDot(l))G.corrupt.push(l);log('overrun',{l:LN(l)})}}
function loss5(){if(!cubesAt(COLL).r)return;G.lost.push(1);log('colLs',{n:G.lost.length});checkEnd()}
// explorer : on retourne les marqueurs un par un, jusqu'à s'arrêter ou réveiller les Tambours
function dig5(l){const p=P(),f=[],X=T(),end=()=>{p.arch.push(...f);log('digL',{p:PN(p),l:LN(l),n:f.map(trN).join(', ')});render()};
 const next=()=>{const n=G.arch[l].pop();if(n<=DRUM){G.arch[l]=shuffle([...G.arch[l],...f]);log('drumL',{l:LN(l)});addCubes(l,'r',2);return modal(X.digA,`<p><b>${esc(X.digM)}</b></p>`,[{l:X.ok,s:0,f:render}])}
  f.push(n);if(!G.arch[l].length||p.arch.length+f.length>=S5MAX)return end();
  const v=f.reduce((s,x)=>s+TRV(x),0);modal(X.digA,`<p>${esc(X.digF)} : <b>${f.map(x=>esc(trN(x))+' '+gstar(16)+TRV(x)).join(', ')}</b></p>`,[{l:X.digMore,s:2.2-v*.7,f:next},{l:X.digStop,s:.6+f.length*.2,f:end}])};next()}
