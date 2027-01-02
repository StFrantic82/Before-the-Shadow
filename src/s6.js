/* ================= extension Moria, scénario 6 : Le Fléau de Durin ================= */
const S6LOCS={
 porteest:{t:'forteresse',ty:['forteresse','passage'],x:815,y:190,n:['Porte de l’Est','East-gate','Porta Est']},
 miroir:{t:'sanctuaire',ty:['sanctuaire','riviere'],x:880,y:365,n:['Lac du Miroir','Mirrormere','Mirolago']},
 oree:{t:'forteresse',ty:['forteresse','foret'],x:800,y:560,n:['Orée de la Lórien','Eaves of Lórien','Margine di Lórien']},
 pont:{t:'passage',ty:['passage'],x:660,y:350,n:['Pont de Khazad-dûm','Bridge of Khazad-dûm','Ponte di Khazad-dûm']},
 salle2:{t:'sauvage',ty:['sauvage'],x:580,y:160,n:['Deuxième Salle','Second Hall','Seconda Sala']},
 mazarbul:{t:'colonie',ty:['colonie'],x:375,y:130,n:['Chambre de Mazarbul','Chamber of Mazarbul','Camera di Mazarbul']},
 forges:{t:'colonie',ty:['colonie','montagne'],x:420,y:345,n:['Forges abandonnées','Abandoned Forges','Fucine abbandonate']},
 niveau7:{t:'sauvage',ty:['sauvage','montagne'],x:180,y:250,n:['Septième Niveau','Seventh Level','Settimo Livello']},
 puits:{t:'sauvage',ty:['sauvage','riviere'],x:430,y:545,n:['Puits noyé','Drowned Well','Pozzo sommerso']},
 profondeurs:{t:'foyer',ty:['foyer'],x:165,y:485,n:['Les Profondeurs','The Deeps','Le Profondità']}};
for(const k in S6LOCS)LNAMES[k]=S6LOCS[k].n;
Object.assign(ONLOC,{forges:['sur les Forges abandonnées','on the Abandoned Forges','sulle Fucine abbandonate'],niveau7:['sur le Septième Niveau','on the Seventh Level','sul Settimo Livello'],puits:['sur le Puits noyé','on the Drowned Well','sul Pozzo sommerso']});
const S6VIA=/*V6*/{"profondeurs-niveau7": [165, 456, 165, 433, 180, 328, 180, 305], "niveau7-forges": [243, 305, 243, 325, 330, 383, 350, 383], "forges-salle2": [441, 325, 456, 310, 537, 237, 537, 215], "salle2-pont": [623, 215, 623, 232, 627, 318, 639, 330], "pont-porteest": [660, 321, 660, 303, 721, 228, 739, 228], "porteest-miroir": [873, 245, 873, 259, 880, 322, 880, 336], "miroir-oree": [830, 420, 830, 437, 800, 514, 800, 531], "mazarbul-salle2": [449, 168, 461, 168, 511, 198, 523, 198], "mazarbul-niveau7": [318, 185, 318, 203, 279, 288, 261, 288], "puits-profondeurs": [354, 583, 334, 583, 253, 523, 233, 523], "puits-forges": [430, 516, 430, 499, 420, 417, 420, 400], "puits-pont": [451, 525, 471, 505, 554, 388, 583, 388]}/*V6*/;
// la route du Fléau : flèches rouges imprimées sur le plateau, dans ce sens
const S6ROUTE=['profondeurs','niveau7','forges','salle2','pont','porteest'];
const S6EDGES=['profondeurs-niveau7','niveau7-forges','forges-salle2','salle2-pont','pont-porteest','porteest-miroir','miroir-oree','mazarbul-salle2','mazarbul-niveau7','puits-profondeurs','puits-forges','puits-pont'];
// réglages : 6 marqueurs (1 à 3 Runes, 4 à 6 gloire)
const S6MOVES=11,RUNEC='S??',HOLDN=4,BREAKC='CCSSS',FLW=3,RUNE0={salle2:1,mazarbul:1,forges:1,niveau7:1,puits:2};
const flAt=()=>typeof G!=='undefined'&&G&&G.fl?S6ROUTE[G.fl.i]:null;
SCD[6]={locs:S6LOCS,via:S6VIA,edges:S6EDGES,start:'porteest',foe:'spi',naz:0,moves:S6MOVES,mv:'move6',troll:'troll6',rec:{porteest:'fer',oree:'gal'},cubes:{profondeurs:{r:2,b:0},puits:{r:0,b:1}},corrupt:['profondeurs'],
 rs:{porteest:{x:707,y:96,pop:'left',v:'top'},oree:{x:692,y:466,pop:'left',v:'bottom'}},left:['profondeurs','niveau7','puits','forges'],ass:{x:36,y:30,w:238,h:86}};
Object.assign(SH,{
 move6:{t:'mov',sc:6,x:S6MOVES,n:SH.move.n},
 arrows6:{t:'ene',x:3,sc:6,fx:'hunters',n:['Flèches dans le noir','Arrows in the Dark','Frecce nel buio']},
 host6:{t:'ene',x:3,sc:6,put:[['salle2','r',1],['forges','r',1],['pont','r',1]],n:['L’armée de la Moria','Host of Moria','L’esercito di Moria']},
 things6:{t:'ene',x:3,sc:6,put:[['puits','b',1],['niveau7','b',1]],n:['Choses sans nom','Nameless Things','Cose senza nome']},
 troll6:{t:'ene',sc:6,gl:2,fx:'troll',at:'salle2',n:['Troll de la Deuxième Salle','Troll of the Second Hall','Troll della Seconda Sala']},
 flame6:{t:'tre',x:3,sc:6,fx:'flame',n:['Ombre et flamme','Shadow and Flame','Ombra e fiamma']},
 whip6:{t:'tre',x:3,sc:6,v:1,fx:'whip',n:['Fouet de feu','Whip of Fire','Frusta di fuoco']},
 well6:{t:'thr',sc:6,fx:'tracks',where:'puits',cost:'CSV',n:['Ce qui monte du Puits','What Climbs the Well','Ciò che sale dal Pozzo']},
 siege6:{t:'thr',sc:6,fx:'spy',where:'porteest',cost:'IIC',n:['La Porte encerclée','The Gate Surrounded','La Porta accerchiata']},
 stairs6:{t:'thr',sc:6,fx:'roads',ty:'montagne',where:'forges',cost:'CCV',n:['Escaliers effondrés','Broken Stairs','Scale crollate']},
 dead6:{t:'thr',sc:6,fx:'waters',where:'mazarbul',cost:'SSV',n:['Les morts de Mazarbul','The Dead of Mazarbul','I morti di Mazarbul']}});
Object.assign(SHTX,{
 move6:["Chaque groupe de [[orc]] gagne 1 cube, puis avance d'un pas vers le héros le plus proche. Le Fléau avance d'un lieu le long des flèches rouges et laisse un jeton Corruption sur le lieu qu'il quitte. S'il est repoussé, retournez son jeton à la place.",'Each [[orc]] group gains 1 cube, then moves 1 step toward the nearest hero. The Bane moves 1 location along the red arrows and leaves a Corruption token on the location it leaves. If it is driven back, flip its token instead.',"Ogni gruppo di [[orc]] guadagna 1 cubetto, poi avanza di un passo verso l'eroe più vicino. Il Flagello avanza di un luogo lungo le frecce rosse e lascia un segnalino Corruzione sul luogo che lascia. Se è respinto, gira invece il suo segnalino."],
 flame6:["Si le Fléau est repoussé, retournez son jeton. Sinon,"+E0(0),'If the Bane is driven back, flip its token. Otherwise,'+E0(1),'Se il Flagello è respinto, gira il suo segnalino. Altrimenti,'+E0(2)],
 whip6:['1 blessure. 3 si le Fléau est sur votre lieu ou un lieu voisin.','1 wound. 3 if the Bane is on your location or an adjacent one.','1 ferita. 3 se il Flagello è sul tuo luogo o su un luogo vicino.'],
 arrows6:SHTX.hunters,
 troll6:['Deuxième Salle : un Troll. Force 5 (⚔️), les coups restent. 2 blessures.','Second Hall: a Troll. Strength 5 (⚔️), hits stay. 2 wounds.','Seconda Sala: un Troll. Forza 5 (⚔️), i colpi restano. 2 ferite.']});
Object.assign(SHRULE,{well6:SHRULE.war3,siege6:SHRULE.spy3,stairs6:SHRULE.pass1,dead6:SHRULE.lake3});
Object.assign(SHART,{move6:'sh_move',arrows6:'sh_ambush',host6:'sh_orcs',things6:'sh_spiders',troll6:'sh_grow',flame6:'sh_despair',whip6:'sh_despair',well6:'sh_spiders',siege6:'sh_orcs',stairs6:'sh_misty',dead6:'sh_dark'});
/* deck Alliés : Nains des Monts de Fer */
REC.fer=[
 ['fer1',c('Thorin Stonehelm','char',1,'CC',[{op:'gain',g:{C:2},if:['montagne','passage']},{op:'noWound'}],{cost:5,gl:3})],
 ['fer2',c('Mattocks of the Iron Hills','char',1,'C',[{op:'defeat',n:2,range:0}],{cost:4,gl:2})],
 ['fer3',c('Iron Hills Rune-smith','char',1,'S',[{op:'gain',g:{S:2},if:['colonie','passage']}],{cost:3,gl:2})],
 ['fer4',c('Mesh of Fine Steel','item',1,'V',[{op:'heal',n:2}],{cost:3,gl:1})],
 ['fer5',c('Dwarf Rune-stone','item',1,'S',[{op:'gain',g:{S:1},if:['montagne','passage']}],{cost:2,gl:1}),2],
 ['fer6',c('Laden Ponies','item',1,'V',[{op:'mv',n:1}],{cost:1,gl:1}),2]];
for(const[k,x]of REC.fer){x.d='fer';CARDS[k]=x}
Object.assign(RECNAME,{fer:['Nains des Monts de Fer','Dwarves of the Iron Hills','Nani dei Colli Ferrosi']});Object.assign(RECSYM,{fer:'⚒'});
Object.assign(ARTMAP,{fer1:['dwarf','hero'],fer2:['axe','dep'],fer3:['scroll','dep'],fer4:['shield','dep'],fer5:['gem','dep'],fer6:['horse','dep']});
genTx(Object.keys(SH).filter(k=>SH[k].sc===6));
SCN.push({n:['Le Fléau de Durin','Durin’s Bane','Il Flagello di Durin'],y:'2994',s:5,i:'🔥',on:1,ext:1});
/* ---------- textes ---------- */
U23[6]={
fr:{scenT:'Le Fléau de Durin',thrS:'1 accomplissement',lostM:'Le Fléau a atteint la Porte de l’Est.',fightTroll:'Combattre le Troll',lastT:'Dernière manche',endT:'Fin de partie',endN:'On finit la manche, puis on compte la gloire.',
 intro1:'Dans les Profondeurs, les Nains ont réveillé plus ancien qu’eux. Retrouvez les 3 Runes de Khazad-dûm, attirez le Fléau sur le Pont et rompez-le sous ses pas, avant qu’il n’atteigne la Porte de l’Est.',
 flN:'Le Fléau',flD:'Le Fléau, repoussé',flS:'3 blessures à qui finit son tour ici',runeA:'Chercher une Rune',runeS:'1 accomplissement · retournez 1 pierre gravée : une Rune se pose sur le Pont, une autre pierre vaut 1 gloire ({n} ici)',
 holdA:'Tenir tête au Fléau',holdS:'1 accomplissement · retournez son jeton, face Repoussé : il n’avancera pas au prochain Mouvement de l’Ombre',holdD:'Il est déjà repoussé',brkA:'Rompre le Pont',brkS:'3 accomplissements · le Fléau tombe : on finit la manche',
 runesL:'Runes sur le Pont',mrkL:'Pierre gravée',sMrk:'Pierres gardées',
 st6:['Runes {n}/3','Fléau : {l}','Le Pont est rompu'],
 scenTx:'Tout le monde perd si le Fléau atteint la Porte de l’Est. La partie s’arrête à la fin de la manche où le Pont est rompu.',
 ends:['Le Pont est rompu'],endsP:['Pont rompu : fin de la manche','Fléau à la Porte de l’Est : tout le monde perd'],
 lead2:'Tout le monde perd si le Fléau atteint la Porte de l’Est. Sinon, le plus glorieux gagne.',
 rows:[['mrk','Chercher une Rune','Sur un lieu qui a une pierre gravée, sans ennemi ni jeton Corruption : payez le coût et retournez 1 pierre. C’est 1 accomplissement. Une Rune : posez-la tout de suite sur le Pont. Sinon, gardez la pierre : elle vaut 1 gloire.',RUNEC],['fl','Le Fléau','Il est un ennemi, mais on ne peut pas le vaincre. Il compte comme un chef. À chaque Mouvement de l’Ombre, il avance d’un lieu le long des flèches rouges et laisse un jeton Corruption derrière lui. Finir son tour sur son lieu inflige 3 blessures.',''],['hold','Lui tenir tête','Sur son lieu, même s’il y a d’autres ennemis : retournez son jeton, face Repoussé. C’est 1 accomplissement. Au prochain Mouvement de l’Ombre, retournez-le au lieu de l’avancer.','C'.repeat(HOLDN)],['brk','Rompre le Pont','Quand le Fléau est sur le Pont et que les 3 Runes y sont posées, même s’il y a d’autres ennemis. C’est 3 accomplissements, et le Fléau tombe.',BREAKC]],
 setS:['Posez le plateau central et les 2 decks Alliés (Nains des Monts de Fer, Galadhrim), première carte visible.','Mélangez les 6 pierres gravées et posez-les face cachée : 2 sur le Puits noyé, 1 sur la Deuxième Salle, la Chambre de Mazarbul, les Forges abandonnées et le Septième Niveau.','Posez le jeton Fléau sur les Profondeurs, face En marche. Elles sont corrompues. Posez-y 2 orques, et 1 araignée sur le Puits noyé.',`Deck Ombre : les 12 cartes communes et les ${20+S6MOVES} cartes du scénario (symbole 🔥), dont ${S6MOVES} Mouvements de l’Ombre. Mélangez.`,'Mélangez les 24 cartes Rencontre et glissez-en 3, face visible, dans les encoches en bas du plateau.','Préparez les héros comme d’habitude. Ils commencent à la Porte de l’Est.'],
 sumL:['Tout le monde perd','si le Fléau atteint la Porte de l’Est.','Il avance d’un lieu à chaque Mouvement de l’Ombre.'],sumW:['Un seul héros gagne','quand le Pont est rompu : on finit la manche, et le plus glorieux gagne.','Les accomplissements remplissent votre plateau de héros.'],sumM:'On finit toujours la manche : chacun joue autant de tours.',
 sumF:`1 ⚔️ : 1 orque ou araignée · 5 : Troll · ${HOLDN} : tenir tête au Fléau`,sumH:'partout sauf dans les Profondeurs ; un lieu corrompu doit d’abord être guéri',sumS:['Action du scénario','selon l’action','?','ici : chercher une Rune (📜❔❔), rompre le Pont (⚔️⚔️📜📜📜)'],sumG:[['Pierre gravée gardée','1'],['Troll vaincu','2']],
 foes:['Orques','Araignées','Troll'],shMove:'Fait avancer les orques et le Fléau.',goalL:'Vous affrontez ensemble le scénario, mais un seul héros gagne.',deedL:'Chercher une Rune, tenir tête au Fléau, guérir un lieu corrompu, résoudre une Menace ou remplir une mission est un accomplissement. Rompre le Pont en vaut 3.',mapF:'Les Profondeurs.',
 L:{move:"Mouvement de l'Ombre n°{n}.",overrun:'{l} est envahi : un jeton Corruption y est posé.',trollIn:'Un Troll surgit à {l}.',lost:'Le Fléau atteint la Porte de l’Est : tout le monde perd.',won:'Le Fléau est tombé : la partie est terminée.',runeL:'{p} trouve une Rune à {l} et la pose sur le Pont ({n}/3).',mrkG:'{p} retourne une pierre à {l} : 1 gloire.',flMv:'Le Fléau avance : {l}.',flUp:'Le Fléau reprend sa marche.',holdL:'{p} tient tête au Fléau.',brkL:'{p} rompt le Pont : le Fléau tombe dans l’abîme !',lastL:'{t} : on finit la manche.'}},
en:{scenT:'Durin’s Bane',thrS:'1 deed',lostM:'The Bane reached the East-gate.',fightTroll:'Fight the Troll',lastT:'Last round',endT:'End of the game',endN:'Finish the round, then count glory.',
 intro1:'In the Deeps, the Dwarves woke something older than themselves. Recover the 3 Runes of Khazad-dûm, draw the Bane onto the Bridge and break it beneath its feet, before it reaches the East-gate.',
 flN:'The Bane',flD:'The Bane, driven back',flS:'3 wounds if you end your turn here',runeA:'Search for a Rune',runeS:'1 deed · turn over 1 carved stone: a Rune goes on the Bridge, any other stone is worth 1 glory ({n} here)',
 holdA:'Stand against the Bane',holdS:'1 deed · flip its token to Driven back: it will not move at the next Shadow Move',holdD:'It is already driven back',brkA:'Break the Bridge',brkS:'3 deeds · the Bane falls: finish the round',
 runesL:'Runes on the Bridge',mrkL:'Carved stone',sMrk:'Stones kept',
 st6:['Runes {n}/3','Bane: {l}','The Bridge is broken'],
 scenTx:'Everyone loses if the Bane reaches the East-gate. The game ends at the end of the round in which the Bridge is broken.',
 ends:['The Bridge is broken'],endsP:['Bridge broken: end of round','Bane at the East-gate: everyone loses'],
 lead2:'Everyone loses if the Bane reaches the East-gate. Otherwise the most glorious hero wins.',
 rows:[['mrk','Search for a Rune','On a location with a carved stone, no enemy and no Corruption token: pay the cost and turn over 1 stone. It is 1 deed. A Rune: place it on the Bridge at once. Otherwise keep the stone: it is worth 1 glory.',RUNEC],['fl','The Bane','It is an enemy, but it cannot be defeated. It counts as a chief. At each Shadow Move, it moves 1 location along the red arrows and leaves a Corruption token behind. Ending your turn on its location deals 3 wounds.',''],['hold','Stand against it','On its location, even if there are other enemies: flip its token to Driven back. It is 1 deed. At the next Shadow Move, flip it again instead of moving it.','C'.repeat(HOLDN)],['brk','Break the Bridge','When the Bane is on the Bridge and the 3 Runes are placed there, even if there are other enemies. It is 3 deeds, and the Bane falls.',BREAKC]],
 setS:['Place the main board and the 2 Ally decks (Dwarves of the Iron Hills, Galadhrim), top card face up.','Shuffle the 6 carved stones and place them face down: 2 on the Drowned Well, 1 on the Second Hall, the Chamber of Mazarbul, the Abandoned Forges and the Seventh Level.','Place the Bane token on the Deeps, On the move side up. They are corrupted. Place 2 orcs there, and 1 spider on the Drowned Well.',`Shadow deck: the 12 common cards and the ${20+S6MOVES} scenario cards (🔥 symbol), including ${S6MOVES} Shadow Moves. Shuffle.`,'Shuffle the 24 Encounter cards and slide 3, face up, into the notches at the bottom of the board.','Prepare the heroes as usual. They start at the East-gate.'],
 sumL:['Everyone loses','if the Bane reaches the East-gate.','It moves 1 location at each Shadow Move.'],sumW:['Only one hero wins','when the Bridge is broken: finish the round, and the most glorious hero wins.','Deeds fill your hero board.'],sumM:'Always finish the round: everyone plays the same number of turns.',
 sumF:`1 ⚔️: 1 orc or spider · 5: Troll · ${HOLDN}: stand against the Bane`,sumH:'anywhere except the Deeps; a corrupted location must be healed first',sumS:['Scenario action','depends on the action','?','here: search for a Rune (📜❔❔), break the Bridge (⚔️⚔️📜📜📜)'],sumG:[['Carved stone kept','1'],['Troll defeated','2']],
 foes:['Orcs','Spiders','Troll'],shMove:'Moves the orcs and the Bane.',goalL:'You face the scenario together, but only one hero wins.',deedL:'Searching for a Rune, standing against the Bane, healing a corrupted location, resolving a Threat or fulfilling a mission is a deed. Breaking the Bridge is worth 3.',mapF:'The Deeps.',
 L:{move:'Shadow Move no. {n}.',overrun:'{l} is overrun: a Corruption token is placed there.',trollIn:'A Troll appears at {l}.',lost:'The Bane reaches the East-gate: everyone loses.',won:'The Bane has fallen: the game is over.',runeL:'{p} finds a Rune at {l} and places it on the Bridge ({n}/3).',mrkG:'{p} turns over a stone at {l}: 1 glory.',flMv:'The Bane moves: {l}.',flUp:'The Bane is on the move again.',holdL:'{p} stands against the Bane.',brkL:'{p} breaks the Bridge: the Bane falls into the abyss!',lastL:'{t}: finish the round.'}},
it:{scenT:'Il Flagello di Durin',thrS:'1 impresa',lostM:'Il Flagello ha raggiunto la Porta Est.',fightTroll:'Combatti il Troll',lastT:'Ultimo giro',endT:'Fine partita',endN:'Si finisce il giro, poi si conta la gloria.',
 intro1:'Nelle Profondità i Nani hanno svegliato qualcosa di più antico di loro. Ritrova le 3 Rune di Khazad-dûm, attira il Flagello sul Ponte e spezzalo sotto i suoi passi, prima che raggiunga la Porta Est.',
 flN:'Il Flagello',flD:'Il Flagello, respinto',flS:'3 ferite a chi finisce il turno qui',runeA:'Cercare una Runa',runeS:'1 impresa · gira 1 pietra incisa: una Runa va sul Ponte, un’altra pietra vale 1 gloria ({n} qui)',
 holdA:'Tenere testa al Flagello',holdS:'1 impresa · gira il suo segnalino sul lato Respinto: non avanzerà al prossimo Movimento dell’Ombra',holdD:'È già respinto',brkA:'Spezzare il Ponte',brkS:'3 imprese · il Flagello cade: si finisce il giro',
 runesL:'Rune sul Ponte',mrkL:'Pietra incisa',sMrk:'Pietre tenute',
 st6:['Rune {n}/3','Flagello: {l}','Il Ponte è spezzato'],
 scenTx:'Perdono tutti se il Flagello raggiunge la Porta Est. La partita finisce alla fine del giro in cui il Ponte è spezzato.',
 ends:['Il Ponte è spezzato'],endsP:['Ponte spezzato: fine del giro','Flagello alla Porta Est: perdono tutti'],
 lead2:'Perdono tutti se il Flagello raggiunge la Porta Est. Altrimenti vince il più glorioso.',
 rows:[['mrk','Cercare una Runa','Su un luogo con una pietra incisa, senza nemici né segnalino Corruzione: paga il costo e gira 1 pietra. È 1 impresa. Una Runa: mettila subito sul Ponte. Altrimenti tieni la pietra: vale 1 gloria.',RUNEC],['fl','Il Flagello','È un nemico, ma non si può sconfiggere. Conta come un capo. A ogni Movimento dell’Ombra avanza di un luogo lungo le frecce rosse e lascia un segnalino Corruzione dietro di sé. Finire il turno sul suo luogo infligge 3 ferite.',''],['hold','Tenergli testa','Sul suo luogo, anche se ci sono altri nemici: gira il suo segnalino sul lato Respinto. È 1 impresa. Al prossimo Movimento dell’Ombra, giralo di nuovo invece di farlo avanzare.','C'.repeat(HOLDN)],['brk','Spezzare il Ponte','Quando il Flagello è sul Ponte e vi sono le 3 Rune, anche se ci sono altri nemici. Sono 3 imprese, e il Flagello cade.',BREAKC]],
 setS:['Metti il tabellone centrale e i 2 mazzi Alleati (Nani dei Colli Ferrosi, Galadhrim), prima carta visibile.','Mescola le 6 pietre incise e mettile coperte: 2 sul Pozzo sommerso, 1 sulla Seconda Sala, sulla Camera di Mazarbul, sulle Fucine abbandonate e sul Settimo Livello.','Metti il segnalino Flagello sulle Profondità, lato In marcia. Sono corrotte. Metti lì 2 orchi, e 1 ragno sul Pozzo sommerso.',`Mazzo Ombra: le 12 carte comuni e le ${20+S6MOVES} carte dello scenario (simbolo 🔥), tra cui ${S6MOVES} Movimenti dell’Ombra. Mescola.`,'Mescola le 24 carte Incontro e infilane 3, scoperte, nelle tacche in basso sul tabellone.','Prepara gli eroi come al solito. Iniziano alla Porta Est.'],
 sumL:['Perdono tutti','se il Flagello raggiunge la Porta Est.','Avanza di un luogo a ogni Movimento dell’Ombra.'],sumW:['Vince un solo eroe','quando il Ponte è spezzato: si finisce il giro e vince il più glorioso.','Le imprese riempiono la tua plancia eroe.'],sumM:'Si finisce sempre il giro: tutti giocano lo stesso numero di turni.',
 sumF:`1 ⚔️: 1 orco o ragno · 5: Troll · ${HOLDN}: tenere testa al Flagello`,sumH:'ovunque tranne nelle Profondità; un luogo corrotto va prima guarito',sumS:['Azione dello scenario','secondo l’azione','?','qui: cercare una Runa (📜❔❔), spezzare il Ponte (⚔️⚔️📜📜📜)'],sumG:[['Pietra incisa tenuta','1'],['Troll sconfitto','2']],
 foes:['Orchi','Ragni','Troll'],shMove:'Fa avanzare gli orchi e il Flagello.',goalL:'Affrontate insieme lo scenario, ma vince un solo eroe.',deedL:'Cercare una Runa, tenere testa al Flagello, guarire un luogo corrotto, risolvere una Minaccia o compiere una missione è un’impresa. Spezzare il Ponte ne vale 3.',mapF:'Le Profondità.',
 L:{move:"Movimento dell'Ombra n. {n}.",overrun:'{l} è invaso: vi si mette un segnalino Corruzione.',trollIn:'Un Troll appare a {l}.',lost:'Il Flagello raggiunge la Porta Est: perdono tutti.',won:'Il Flagello è caduto: la partita è finita.',runeL:'{p} trova una Runa a {l} e la mette sul Ponte ({n}/3).',mrkG:'{p} gira una pietra a {l}: 1 gloria.',flMv:'Il Flagello avanza: {l}.',flUp:'Il Flagello riprende la marcia.',holdL:'{p} tiene testa al Flagello.',brkL:'{p} spezza il Ponte: il Flagello cade nell’abisso!',lastL:'{t}: si finisce il giro.'}}};
for(const g in U23[6]){const A=U[g],B=U23[6][g],cp=JSON.parse(JSON.stringify({sum:A.sum,learn:A.learn,learnV:A.learnV,tuto:A.tuto})),s=cp.sum;
 s.lose=B.sumL;s.win=B.sumW;s.more=B.sumM;s.acts[1][3]=B.sumF;s.acts[3][1]=B.sumH;s.acts[5]=B.sumS;s.gl=[...s.gl.slice(0,2),...B.sumG,...s.gl.slice(4)];
 for(const a of cp.learn){if(a[0]==='goal')a[2]=B.goalL;if(a[0]==='deed')a[2]=B.deedL}
 const v=cp.learnV;v.foes=B.foes;v.scen={...v.scen,t:B.scenT,lead:B.lead2};v.map[2][2]=B.mapF;v.sh=[['move6',B.shMove],['whip6',v.sh[1][1]],['siege6',v.sh[2][1]],['host6',v.sh[3][1]]];
 U23[6][g]={...A,...B,...cp,L:{...A.L,...B.L}}}
/* ---------- règles propres ---------- */
// le Fléau avance d'un lieu sur sa route ; repoussé, son jeton se retourne à la place
function bane(){if(!G.fl||G.over)return;if(!G.fl.up){G.fl.up=1;log('flUp');return}
 const a=flAt();if(!G.corrupt.includes(a))G.corrupt.push(a);G.fl.i++;log('flMv',{l:LN(flAt())});if(G.fl.i>=S6ROUTE.length-1){G.over={lost:true};log('lost')}}
// actions de combat contre le Fléau : permises même avec d'autres ennemis
function baneOpts(fl,adj,sfx){const X=T(),p=P(),O=[];if(flAt()!==fl)return O;
 if(fl==='pont'&&G.runes>=3)O.push({key:'brk',lab:X.brkA+sfx,sub:X.brkS,cost:BREAKC.split(''),ctx:{kind:'chief',adj},v:60,fn:()=>{G.fl=null;G.broke=1;p.decisive=1;log('brkL',{p:PN(p)});gainDeed(3,()=>{checkLast();render()})}});
 O.push({key:'hold',lab:X.holdA+sfx,sub:G.fl.up?X.holdS:X.holdD,cost:Array(Math.max(1,HOLDN-G.turn.weak)).fill('C'),ctx:{kind:'chief',adj},no:!G.fl.up,v:G.fl.up?7+G.fl.i*2:0,fn:()=>{G.fl.up=0;log('holdL',{p:PN(p)});gainDeed(1,render,true)}});return O}
function runeOpt(l){const X=T(),p=P();return{key:'rune',lab:X.runeA,sub:fmt(X.runeS,{n:G.arch[l].length}),cost:RUNEC.split(''),v:11,fn:()=>{const n=G.arch[l].pop();if(n<=3){G.runes++;log('runeL',{p:PN(p),l:LN(l),n:G.runes})}else{p.mrk.push(n);log('mrkG',{p:PN(p),l:LN(l)})}gainDeed(1,render)}}}
