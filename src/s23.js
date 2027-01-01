/* ================= scénarios 2 (La Traque de Gollum) et 3 (Les Archives de Fornost) ================= */
const S2LOCS={
 thranduil:{t:'forteresse',ty:['forteresse','foret'],x:330,y:120,n:LNAMES.thranduil},
 esgaroth:{t:'forteresse',ty:['forteresse','colonie','riviere'],x:700,y:110,n:['Esgaroth','Esgaroth','Esgaroth']},
 lisiere:{t:'sauvage',ty:['sauvage','foret'],x:640,y:270,n:['Lisière est','Eastern Eaves','Margine orientale']},
 monts:{t:'sauvage',ty:['montagne','foret'],x:400,y:290,n:LNAMES.monts},
 route:{t:'passage',ty:['passage','foret'],x:170,y:260,n:LNAMES.route},
 etroits:{t:'passage',ty:['passage','foret'],x:210,y:420,n:LNAMES.etroits},
 dolguldur:{t:'foyer',ty:['foyer','foret'],x:130,y:575,n:LNAMES.dolguldur},
 celebrant:{t:'sanctuaire',ty:['sanctuaire','riviere'],x:375,y:575,n:['Champs du Celebrant','Field of Celebrant','Campi del Celebrant']},
 brunes:{t:'sauvage',ty:['sauvage'],x:555,y:425,n:['Terres Brunes','Brown Lands','Terre Brune']},
 emyn:{t:'sauvage',ty:['montagne','passage'],x:640,y:575,n:['Emyn Muil','Emyn Muil','Emyn Muil']},
 marais:{t:'sauvage',ty:['sauvage','riviere'],x:860,y:500,n:['Marais des Morts','Dead Marshes','Paludi Morte']}};
const S3LOCS={
 annuminas:{t:'sanctuaire',ty:['sanctuaire','riviere'],x:140,y:190,n:['Annúminas','Annúminas','Annúminas']},
 fornost:{t:'sauvage',ty:['sauvage'],x:340,y:150,n:['Fornost','Fornost','Fornost']},
 carndum:{t:'foyer',ty:['foyer','montagne'],x:620,y:100,n:['Carn Dûm','Carn Dûm','Carn Dûm']},
 etten:{t:'sauvage',ty:['sauvage','foret'],x:800,y:200,n:["Landes d'Etten",'Ettenmoors','Lande di Etten']},
 bree:{t:'forteresse',ty:['forteresse','colonie'],x:330,y:375,n:['Bree','Bree','Brea']},
 amonsul:{t:'passage',ty:['passage','montagne'],x:540,y:320,n:['Amon Sûl','Amon Sûl','Amon Sûl']},
 pont:{t:'passage',ty:['passage','foret'],x:704,y:412,n:['Dernier Pont','Last Bridge','Ultimo Ponte']},
 fondcombe:{t:'forteresse',ty:['forteresse','sanctuaire'],x:880,y:480,n:['Fondcombe','Rivendell','Gran Burrone']},
 galgals:{t:'sauvage',ty:['sauvage','foret'],x:150,y:430,n:['Hauts des Galgals','Barrow-downs','Tumulilande']},
 tharbad:{t:'colonie',ty:['colonie','riviere'],x:400,y:575,n:['Tharbad','Tharbad','Tharbad']}};
for(const L of[S2LOCS,S3LOCS])for(const k in L)if(!LNAMES[k])LNAMES[k]=L[k].n;
Object.assign(ONLOC,{esgaroth:['sur Esgaroth','on Esgaroth','su Esgaroth'],lisiere:['sur la Lisière est','on the Eastern Eaves','sul Margine orientale'],monts:['sur les Monts de Mirkwood','on the Mountains of Mirkwood','sui Monti di Bosco Atro'],celebrant:['sur les Champs du Celebrant','on the Field of Celebrant','sui Campi del Celebrant'],brunes:['sur les Terres Brunes','on the Brown Lands','sulle Terre Brune'],emyn:['sur Emyn Muil','on Emyn Muil','su Emyn Muil'],marais:['sur les Marais des Morts','on the Dead Marshes','sulle Paludi Morte'],
 annuminas:['sur Annúminas','on Annúminas','su Annúminas'],fornost:['sur Fornost','on Fornost','su Fornost'],etten:["sur les Landes d'Etten",'on the Ettenmoors','sulle Lande di Etten'],amonsul:['sur Amon Sûl','on Amon Sûl','su Amon Sûl'],pont:['sur le Dernier Pont','on the Last Bridge',"sull'Ultimo Ponte"],galgals:['sur les Hauts des Galgals','on the Barrow-downs','sulle Tumulilande'],tharbad:['sur Tharbad','on Tharbad','su Tharbad']});
const S2VIA=/*V2*/{"thranduil-esgaroth": [404, 158, 433, 158, 570, 148, 600, 148], "thranduil-monts": [387, 175, 387, 188, 400, 248, 400, 261], "thranduil-route": [256, 158, 241, 158, 202, 229, 191, 240], "esgaroth-lisiere": [622, 165, 622, 177, 640, 229, 640, 241], "monts-lisiere": [480, 328, 493, 328, 549, 308, 562, 308], "route-monts": [232, 298, 246, 298, 306, 328, 320, 328], "monts-etroits": [338, 345, 338, 363, 244, 387, 231, 400], "route-etroits": [217, 315, 217, 326, 210, 380, 210, 391], "etroits-dolguldur": [143, 475, 143, 486, 130, 535, 130, 546], "dolguldur-celebrant": [219, 613, 318, 613, 289, 613, 301, 613], "celebrant-emyn": [449, 613, 600, 613, 556, 613, 575, 613], "celebrant-brunes": [375, 546, 375, 501, 478, 463, 501, 463], "lisiere-brunes": [580, 325, 580, 336, 555, 385, 555, 396], "brunes-emyn": [596, 480, 596, 492, 611, 547, 619, 555], "brunes-marais": [609, 463, 838, 463, 689, 538, 784, 538], "emyn-marais": [705, 613, 722, 613, 802, 572, 802, 555]}/*V2*/,S3VIA=/*V3*/{"annuminas-fornost": [205, 228, 219, 228, 275, 188, 288, 188], "fornost-carndum": [369, 150, 392, 150, 499, 138, 523, 138], "carndum-etten": [717, 138, 729, 138, 771, 172, 779, 180], "fornost-bree": [321, 205, 321, 226, 330, 325, 330, 346], "bree-amonsul": [400, 413, 415, 413, 490, 390, 490, 375], "fornost-amonsul": [392, 188, 419, 188, 540, 237, 540, 291], "amonsul-etten": [561, 300, 579, 282, 696, 238, 722, 238], "amonsul-pont": [590, 375, 590, 421, 596, 450, 642, 450], "etten-pont": [740, 255, 740, 275, 704, 363, 704, 383], "pont-fondcombe": [751, 467, 751, 477, 760, 518, 793, 518], "etten-fondcombe": [860, 255, 860, 285, 880, 421, 880, 451], "bree-galgals": [260, 413, 247, 413, 191, 430, 179, 430], "annuminas-galgals": [140, 245, 140, 268, 150, 378, 150, 401], "galgals-tharbad": [228, 468, 255, 468, 361, 537, 379, 555], "bree-tharbad": [384, 430, 384, 448, 400, 528, 400, 546], "tharbad-pont": [400, 546, 400, 468, 512, 450, 642, 450]}/*V3*/;
const S2EDGES=['thranduil-esgaroth','thranduil-monts','thranduil-route','esgaroth-lisiere','monts-lisiere','route-monts','monts-etroits','route-etroits','etroits-dolguldur','dolguldur-celebrant','celebrant-emyn','celebrant-brunes','lisiere-brunes','brunes-emyn','brunes-marais','emyn-marais'];
const S3EDGES=['annuminas-fornost','fornost-carndum','carndum-etten','fornost-bree','bree-amonsul','fornost-amonsul','amonsul-etten','amonsul-pont','etten-pont','pont-fondcombe','etten-fondcombe','bree-galgals','annuminas-galgals','galgals-tharbad','bree-tharbad','tharbad-pont'];
// réglages
const S2MOVES=4,S3MOVES=6,HUNTSTEP=1,HUNTF=6,ARCEND=8,ARCLOST=5,ARCMAX=2,CAPTC='IS?',TRACKC='S??',SEEKC='S?';
// Gollum (marqueur 1) est caché au sud, parmi les marqueurs 1 à 4
const S2SOUTH=['celebrant','brunes','emyn','marais'];
const ARCH0={fornost:4,annuminas:3,amonsul:2,galgals:2,tharbad:1},ARCT=n=>Math.ceil(n/4)-1; // 1-4 Annales, 5-8 Cartes, 9-12 Généalogies
const SCD={
 2:{locs:S2LOCS,via:S2VIA,start:'thranduil',foe:'spi',naz:1,moves:S2MOVES,mv:'move2',troll:'troll2',rec:{thranduil:'elf',esgaroth:'lac'},cubes:{etroits:{r:2,b:0},monts:{r:0,b:1}},corrupt:['dolguldur'],
  rs:{thranduil:{x:222,y:26,pop:'right',v:'top'},esgaroth:{x:592,y:16,pop:'left',v:'top'}},left:['route','etroits','marais'],ass:{x:766,y:214,w:214,h:86}},
 3:{locs:S3LOCS,via:S3VIA,start:'bree',foe:'wgt',naz:2,moves:S3MOVES,mv:'move3',troll:'troll3',rec:{bree:'dun',fondcombe:'riv'},cubes:{etten:{r:2,b:0},galgals:{r:0,b:1}},corrupt:['carndum'],
  rs:{bree:{x:222,y:281,pop:'right',v:'top'},fondcombe:{x:772,y:386,pop:'left',v:'bottom'}},left:['annuminas','fornost','carndum','galgals','amonsul','pont'],ass:{x:548,y:542,w:232,h:86}}};
/* ---------- cartes Ombre ---------- */
Object.assign(SH,{
 move2:{t:'mov',sc:2,x:S2MOVES,n:SH.move.n},
 trail2:{t:'ene',x:2,sc:2,fx:'hunters',n:['Orques sur la piste','Orcs on the Trail','Orchi sulle tracce']},
 moria2:{t:'ene',x:2,sc:2,put:[['celebrant','r',2]],n:['Orques de la Moria','Orcs of Moria','Orchi di Moria']},
 mordor2:{t:'ene',x:2,sc:2,put:[['marais','r',3]],n:['Patrouille du Mordor','Patrol from Mordor','Pattuglia di Mordor']},
 bands2:{t:'ene',x:2,sc:2,put:[['route','r',1],['monts','r',1],['emyn','r',1]],n:['Bandes éparses','Scattered Bands','Bande sparse']},
 brood2:{t:'ene',x:2,sc:2,put:[['route','b',1],['etroits','b',1]],n:['Couvée de la Vieille Route','Brood of the Old Road','Covata della Vecchia Strada']},
 troll2:{t:'ene',sc:2,gl:2,fx:'troll',at:'emyn',n:["Troll de pierre d'Emyn Muil",'Stone Troll of Emyn Muil','Troll di pietra di Emyn Muil']},
 chase2:{t:'tre',x:2,sc:2,fx:'chase',n:['La chasse se resserre','The Hunt Closes In','La caccia si stringe']},
 slip2:{t:'tre',x:2,sc:2,v:1,fx:'slip',n:['Il nous a glissé entre les doigts','Slipped Away','Ci è sfuggito']},
 fog2:{t:'tre',x:2,sc:2,v:2,fx:'lost',ty:'sauvage',zone:'sauvage',n:['Lueurs dans la brume','Lights in the Mist','Luci nella nebbia']},
 tired2:{t:'tre',x:2,sc:2,v:1,echo:1,fx:'weary',n:['Une route sans fin','Endless Road','Una strada senza fine']},
 rumor2:{t:'thr',sc:2,fx:'tracks',where:'marais',cost:'CSV',n:['Les tambours du sud','Drums in the South','Tamburi da sud']},
 smug2:{t:'thr',sc:2,fx:'spy',where:'esgaroth',cost:'IIC',n:["Contrebandiers d'Esgaroth",'Smugglers of Esgaroth','Contrabbandieri di Esgaroth']},
 close2:{t:'thr',sc:2,fx:'roads',ty:'foret',where:'route',cost:'CCV',n:['La forêt se referme','The Forest Closes In','La foresta si chiude']},
 sick2:{t:'thr',sc:2,fx:'waters',where:'celebrant',cost:'SSV',n:['Le champ de bataille hanté','The Haunted Battlefield','Il campo di battaglia infestato']},
 wind2:{t:'thr',sc:2,fx:'poison',where:'brunes',cost:'SCV',n:['Le vent de cendres','Wind of Ashes','Vento di cenere']},
 uruk2:{t:'thr',sc:2,fx:'fury',where:'emyn',cost:'CCV',n:['Les Uruks du Mordor','Uruks of Mordor','Gli Uruk di Mordor']},
 lies2:{t:'thr',sc:2,fx:'rumours',where:'side',cost:'IIS',n:['De faux témoins','False Witnesses','Falsi testimoni']},
 move3:{t:'mov',sc:3,x:S3MOVES,n:SH.move.n},
 wolves3:{t:'ene',x:2,sc:3,fx:'hunters',n:['Loups du Nord','Wolves of the North','Lupi del Nord']},
 host3:{t:'ene',x:2,sc:3,put:[['etten','r',3]],n:['Troupe des Landes','Host of the Moors','Schiera delle Lande']},
 bands3:{t:'ene',x:2,sc:3,put:[['annuminas','r',1],['fornost','r',1],['amonsul','r',1]],n:["Éclaireurs d'Angmar",'Scouts of Angmar','Esploratori di Angmar']},
 barrow3:{t:'ene',x:2,sc:3,put:[['galgals','b',2]],n:['Les tertres s’ouvrent','The Barrows Open','I tumuli si aprono']},
 dead3:{t:'ene',x:2,sc:3,put:[['fornost','b',1],['annuminas','b',1]],n:['Morts d’Arnor','Dead of Arnor','Morti di Arnor']},
 troll3:{t:'ene',sc:3,gl:2,fx:'troll',at:'pont',n:['Troll du Bois des Trolls','Troll of the Trollshaws','Troll del Bosco dei Troll']},
 angmar3:{t:'tre',x:2,sc:3,sor:1,fx:'blight',n:["L'ombre d'Angmar",'Shadow of Angmar',"L'ombra di Angmar"]},
 burn3:{t:'tre',x:2,sc:3,v:1,fx:'burn',n:['Parchemins en feu','Burning Scrolls','Pergamene in fiamme']},
 road3:{t:'tre',x:2,sc:3,v:1,echo:1,fx:'weary',n:['Routes effondrées','Broken Roads','Strade crollate']},
 crebain3:{t:'tre',x:2,sc:3,v:2,fx:'spies',n:['Crebain au-dessus de la route','Crebain over the Road','Crebain sulla strada']},
 war3:{t:'thr',sc:3,fx:'tracks',where:'etten',cost:'CSV',n:['Les Landes se soulèvent','The Moors Rise','Le Lande insorgono']},
 spy3:{t:'thr',sc:3,fx:'spy',where:'bree',cost:'IIC',n:['Un espion à Bree','A Spy in Bree','Una spia a Brea']},
 pass3:{t:'thr',sc:3,fx:'roads',ty:'passage',where:'amonsul',cost:'CCV',n:['La Route de l’Est coupée','The East Road Cut','La Via Orientale interrotta']},
 lake3:{t:'thr',sc:3,fx:'waters',where:'annuminas',cost:'SSV',n:['Le lac noirci','The Darkened Lake','Il lago oscurato']},
 plague3:{t:'thr',sc:3,fx:'poison',where:'tharbad',cost:'SCV',n:['La fièvre des marais','Marsh Fever','La febbre delle paludi']},
 kings3:{t:'thr',sc:3,fx:'fury',where:'fornost',cost:'CCV',n:['La rage du Nord','Fury of the North','La furia del Nord']},
 fear3:{t:'thr',sc:3,fx:'rumours',where:'side',cost:'IIS',n:['La peur des villages','Fear in the Villages','La paura dei villaggi']}});
const E0=i=>` [[echo]]${i?': ':' : '}${KWT.echo[i]}.`;
Object.assign(SHTX,{
 move2:["Chaque groupe de [[orc]] gagne 1 cube, puis avance d'un pas vers le héros le plus proche. Les Chasseurs avancent d'un pas vers Gollum, ou vers le marqueur caché le plus proche si Gollum n'est pas trouvé.",'Each [[orc]] group gains 1 cube, then moves 1 step toward the nearest hero. The Hunters move 1 step toward Gollum, or toward the nearest hidden marker if Gollum is not found.',"Ogni gruppo di [[orc]] guadagna 1 cubetto, poi avanza di un passo verso l'eroe più vicino. I Cacciatori avanzano di un passo verso Gollum, o verso il segnalino nascosto più vicino se Gollum non è stato trovato."],
 move3:["Chaque groupe de [[orc]] gagne 1 cube, puis avance d'un pas vers le héros le plus proche. Posez 1 jeton Corruption sur le lieu voisin d'un lieu corrompu qui a le plus d'archives ; 1 archive y est détruite.",'Each [[orc]] group gains 1 cube, then moves 1 step toward the nearest hero. Place 1 Corruption token on the location next to a corrupted one that has the most archives; 1 archive there is destroyed.',"Ogni gruppo di [[orc]] guadagna 1 cubetto, poi avanza di un passo verso l'eroe più vicino. Metti 1 segnalino Corruzione sul luogo vicino a uno corrotto con più archivi; lì 1 archivio è distrutto."],
 chase2:["Les Chasseurs avancent d'un pas vers Gollum ou vers le marqueur caché le plus proche. S'ils ne sont pas sur le plateau,"+E0(0),'The Hunters move 1 step toward Gollum or toward the nearest hidden marker. If they are not on the board,'+E0(1),'I Cacciatori avanzano di un passo verso Gollum o verso il segnalino nascosto più vicino. Se non sono sul tabellone,'+E0(2)],
 slip2:["Si Gollum est trouvé et que personne ne le tient, il fuit sur le lieu voisin le plus loin des héros. Sinon,"+E0(0),'If Gollum is found and nobody holds him, he flees to the neighbouring location farthest from the heroes. Otherwise,'+E0(1),'Se Gollum è stato trovato e nessuno lo tiene, fugge nel luogo vicino più lontano dagli eroi. Altrimenti,'+E0(2)],
 angmar3:["Posez 1 jeton Corruption sur le lieu voisin d'un lieu corrompu qui a le plus d'archives ; 1 archive y est détruite. S'il n'en reste aucun : Écho.",'Place 1 Corruption token on the location next to a corrupted one that has the most archives; 1 archive there is destroyed. If none is left: Echo.','Metti 1 segnalino Corruzione sul luogo vicino a uno corrotto con più archivi; lì 1 archivio è distrutto. Se non ne resta nessuno: Eco.'],
 burn3:["1 archive que vous portez est détruite. Si vous n'en portez pas,"+E0(0),'1 archive you carry is destroyed. If you carry none,'+E0(1),'1 archivio che porti è distrutto. Se non ne porti,'+E0(2)],
 trail2:SHTX.hunters,wolves3:SHTX.hunters,tired2:SHTX.weary,road3:SHTX.weary,lure2:SHTX.doubt,crown3:SHTX.doubt,eyes2:SHTX.spies,crebain3:SHTX.spies,cold2:SHTX.despair,winter3:SHTX.despair,
 troll2:['Emyn Muil : un Troll. Force 5 (⚔️), les coups restent. 2 blessures.','Emyn Muil: a Troll. Strength 5 (⚔️), hits stay. 2 wounds.','Emyn Muil: un Troll. Forza 5 (⚔️), i colpi restano. 2 ferite.'],
 troll3:['Dernier Pont : un Troll. Force 5 (⚔️), les coups restent. 2 blessures.','Last Bridge: a Troll. Strength 5 (⚔️), hits stay. 2 wounds.','Ultimo Ponte: un Troll. Forza 5 (⚔️), i colpi restano. 2 ferite.'],
 foul2:SHTX.sting.map(s=>s.replace('[[foret]]','[[riviere]]')),frost3:SHTX.sting.map(s=>s.replace('[[foret]]','[[montagne]]')),
 fog2:SHTX.lost.map(s=>s.replaceAll('[[foret]]','[[sauvage]]')),fog3:SHTX.lost.map(s=>s.replaceAll('[[foret]]','[[sauvage]]'))});
{const tr=["Chaque Mouvement de l'Ombre y ajoute [[orc]].",'Each Shadow Move adds [[orc]] there.',"Ogni Movimento dell'Ombra vi aggiunge [[orc]]."],sp=['Y recruter coûte 1 👑 de plus.','Recruiting there costs 1 more 👑.','Reclutare lì costa 1 👑 in più.'],rd=t=>[`Entrer dans un lieu [[${t}]] coûte 1 pas de plus.`,`Entering a [[${t}]] location costs 1 extra step.`,`Entrare in un luogo [[${t}]] costa 1 passo in più.`],wa=['Y finir son tour donne 1 Corruption.','Ending your turn there gives 1 Corruption.','Finire il turno lì dà 1 Corruzione.'],po=['Chaque soin rend 1 Vie de moins.','Each healing restores 1 Life less.','Ogni cura restituisce 1 Vita in meno.'],fu=['Combattre des [[orc]] coûte 1 ⚔️ de plus.','Fighting [[orc]] costs 1 more ⚔️.','Combattere [[orc]] costa 1 ⚔️ in più.'],ru=['Recruter coûte 1 👑 de plus.','Recruiting costs 1 more 👑.','Reclutare costa 1 👑 in più.'];
 Object.assign(SHRULE,{rumor2:tr,smug2:sp,close2:rd('foret'),sick2:wa,wind2:po,uruk2:fu,lies2:ru,war3:tr,spy3:sp,pass3:rd('passage'),lake3:wa,plague3:po,kings3:fu,fear3:ru})}
Object.assign(SHART,{move2:'sh_move',trail2:'sh_ambush',moria2:'sh_orcs',cliffs2:'sh_captain',mordor2:'sh_patrol',brown2:'sh_raid',eaves2:'sh_raid',bands2:'sh_orcs',spid2:'sh_spiders',web2:'sh_spiders',brood2:'sh_spiders',troll2:'sh_grow',chase2:'sh_move',slip2:'sh_gollum',fog2:'sh_dark',foul2:'sh_poison',tired2:'sh_tired',eyes2:'sh_spies',cold2:'sh_tired',lure2:'sh_tempt',rumor2:'sh_orcs',smug2:'sh_treason',close2:'sh_dark',sick2:'sh_mist',wind2:'sh_despair',uruk2:'sh_fury',lies2:'sh_treason',
 move3:'sh_move',wolves3:'sh_wolves',hill3:'sh_orcs',host3:'sh_orcs',toll3:'sh_sentries',thieves3:'sh_raid',gates3:'sh_captain',bands3:'sh_patrol',barrow3:'sh_mist',dead3:'sh_despair',fen3:'sh_mist',troll3:'sh_grow',angmar3:'sh_whisper',burn3:'sh_raid',fog3:'sh_dark',frost3:'sh_misty',road3:'sh_tired',crebain3:'sh_crows',winter3:'sh_misty',crown3:'sh_hoard',war3:'sh_orcs',spy3:'sh_treason',pass3:'sh_ambush',lake3:'sh_dark',plague3:'sh_poison',kings3:'sh_fury',fear3:'sh_despair'});
/* ---------- decks Alliés ---------- */
const big=(n,x)=>({op:'gain',g:{C:n},to:'big',...x});
REC.lac=[
 ['lac1',c('Brand, King of Dale','char',1,'CI',[{op:'defeat',n:3,range:1}],{cost:5,gl:3})],
 ['lac2',c('The Black Arrow','item',1,'CC',[big(5)],{cost:4,gl:2})],
 ['lac3',c('Archers of the Lake','char',1,'C',[{op:'defeat',n:1,range:1,each:1}],{cost:3,gl:2})],
 ['lac4',c('Merchants of Dale','char',1,'I',[{op:'gain',g:{I:2},if:['fort']},{op:'draw',n:1,if:['fort']}],{cost:2,gl:1})],
 ['lac5',c('Lake-town Barges','event',2,'',[{op:'river'}],{cost:2,gl:1})],
 ['lac6',c('Night Watch of Esgaroth','char',1,'V',[{op:'noWound'}],{cost:2,gl:1})],
 ['lac7',c('Toys of Dale','item',1,'I',[{op:'draw',n:2},{op:'discard',n:1}],{cost:1,gl:1})],
 ['lac8',c('Smoked Fish','item',1,'S',[{op:'heal',n:3}],{cost:1,gl:1})]];
REC.riv=[
 ['riv1',c('Glorfindel','char',2,'CC',[{op:'gain',g:{C:2}},big(2)],{cost:5,gl:3})],
 ['riv2',c('Erestor, Chief Counsellor','char',1,'SS',[{op:'face',act:'discard',n:2}],{cost:4,gl:2})],
 ['riv3',c('Erestor’s Lore','event',1,'S',[{op:'thrDisc',n:2}],{cost:3,gl:2})],
 ['riv4',c('Noldor Blade','item',1,'C',[big(4)],{cost:3,gl:1})],
 ['riv5',c('Elven Riders','char',3,'C',[{op:'mv',n:4,if:['sauvage','passage']}],{cost:2,gl:1})],
 ['riv6',c('The Last Homely House','event',1,'I',[{op:'heal',n:3,if:['fort']},{op:'draw',n:1,if:['fort']}],{cost:2,gl:1})],
 ['riv7',c('Miruvor','item',1,'S',[{op:'heal',n:1},{op:'mv',n:2}],{cost:1,gl:1})],
 ['riv8',c('Lindir’s Song','event',1,'I',[{op:'draw',n:2},{op:'discard',n:1}],{cost:1,gl:1})]];
REC.dun=[
 ['dun1',c('Star of the Dúnedain','item',1,'II',[{op:'recDisc',n:2}],{cost:5,gl:3})],
 ['dun2',c('Rangers of the North','char',2,'CV',[{op:'defeat',n:1,range:1},{op:'mv',n:2}],{cost:4,gl:2})],
 ['dun3',c('Watchers of the Shire','char',1,'V',[{op:'noWound'},{op:'draw',n:1}],{cost:3,gl:2})],
 ['dun4',c('Long Knives of Westernesse','item',1,'C',[{op:'gain',g:{C:3}}],{cost:3,gl:1})],
 ['dun5',c('Bree-land Scouts','char',2,'V',[{op:'face',act:'bottom'}],{cost:2,gl:1})],
 ['dun6',c('Ranger’s Cloak','item',1,'V',[{op:'noWound',if:['sauvage']}],{cost:2,gl:1})],
 ['dun7',c('Secret Paths','event',3,'',[{op:'mv',n:5,if:['sauvage']}],{cost:1,gl:1})],
 ['dun8',c('At the Prancing Pony','event',1,'I',[{op:'gain',g:{I:2},if:['colonie']},{op:'draw',n:1,if:['colonie']}],{cost:1,gl:1})]];
for(const d of['lac','riv','dun'])for(const[k,x]of REC[d]){x.d=d;CARDS[k]=x}
Object.assign(RECNAME,{lac:['Hommes du Lac','Men of the Lake','Uomini del Lago'],riv:['Fondcombe','Rivendell','Gran Burrone'],dun:['Dúnedain du Nord','Dúnedain of the North','Dúnedain del Nord']});
Object.assign(RECSYM,{lac:'🐟',riv:'🏠',dun:'🧭'});
Object.assign(ARTMAP,{lac1:['banner','hero'],lac2:['bow','dep'],lac3:['bow','elf'],lac4:['chest','beo'],lac5:['boat','elf'],lac6:['shield','dep'],lac7:['chest','hero'],lac8:['lembas','beo'],riv1:['sword','gal'],riv2:['star','gal'],riv3:['scroll','gal'],riv4:['sword','dep'],riv5:['wanderer','elf'],riv6:['hall','gal'],riv7:['lembas','gal'],riv8:['star','hero'],dun1:['star','hero'],dun2:['wanderer','elf'],dun3:['shield','hero'],dun4:['sword','hero'],dun5:['wanderer','dep'],dun6:['cloak','elf'],dun7:['road','dep'],dun8:['inn','beo']});
/* ---------- Rencontres ---------- */
const TXE={mv4:['Déplacez-vous de 4 pas.','Move 4 steps.','Muoviti di 4 passi.'],mv5:['Déplacez-vous de 5 pas.','Move 5 steps.','Muoviti di 5 passi.'],def2:ENC.hunters2.tx,def3:['Vainquez 3 ennemis, sur votre lieu ou un lieu voisin.','Defeat 3 enemies on your location or a neighbouring one.','Sconfiggi 3 nemici, sul tuo luogo o su uno vicino.'],draw2:ENC.caravan.tx,cel:ENC.cellars.tx,mir:ENC.mirror.tx,trd:ENC.traders.tx,rad:ENC.radagast.tx,feast:ENC.feast.tx,ferry:ENC.ferry1.tx,cave:ENC.cave.tx,gleam:ENC.gleam.tx,gleam1:ENC.gleam1.tx,
 h2p:['+2 Vie. Retirez du jeu 1 Corruption de votre main.','+2 Life. Remove 1 Corruption in your hand from the game.','+2 Vita. Rimuovi dal gioco 1 Corruzione dalla mano.'],trim2:['Retirez du jeu jusqu’à 2 cartes de votre main ou de votre défausse.','Remove up to 2 cards in your hand or discard pile from the game.','Rimuovi dal gioco fino a 2 carte dalla mano o dagli scarti.'],d3:['Piochez 3 cartes, puis défaussez 1 carte.','Draw 3 cards, then discard 1 card.','Pesca 3 carte, poi scarta 1 carta.'],top:['Regardez les 3 premières cartes du deck Ombre ; glissez-en autant que vous voulez sous le deck.','Look at the top 3 Shadow cards; slide as many as you like under the deck.','Guarda le prime 3 carte del mazzo Ombra; mettine sotto il mazzo quante vuoi.'],tele:["Placez votre héros sur n'importe quel lieu, sauf Carn Dûm.",'Place your hero on any location except Carn Dûm.','Metti il tuo eroe su un luogo qualsiasi, tranne Carn Dûm.']};
const ec=(sc,loc,c,e,v,a,n,tx)=>({sc,loc,c,e,v,a,n,tx:TXE[tx]}),DRAW=n=>({op:'draw',n}),PUR={op:'purge',from:'any'};
Object.assign(ENC,{
 rope2:ec(2,'emyn','S',[{op:'mv',n:4}],3,'gal8',['La corde elfique','The Elven Rope','La corda elfica'],'mv4'),
 gap2:ec(2,'emyn','C',[{op:'defeat',n:2,range:1}],5,'gimli_axe',['Le défilé','The Gully','La gola'],'def2'),
 lights2:ec(2,'marais','S',[DRAW(3),{op:'eye'}],5,'gandalf_fire',['Les lueurs des morts','Lights of the Dead','Le luci dei morti'],'gleam'),
 fish2:ec(2,'marais','I',[DRAW(2)],4,'elf8',['Les poissons volés','Stolen Fish','Pesci rubati'],'draw2'),
 garden2:ec(2,'brunes','S',[{op:'heal',n:2},{op:'purge'}],4,'beo7',['Les jardins des Ents-femmes','Gardens of the Entwives','I giardini delle Entesse'],'h2p'),
 camp2:ec(2,'brunes','C',[DRAW(2)],4,'men3',['Le camp abandonné','The Abandoned Camp',"L'accampamento abbandonato"],'draw2'),
 watch2:ec(2,'lisiere','I',[{op:'defeat',n:3,range:1}],5,'men2',['Les guetteurs sylvains','Silvan Watchers','Le vedette silvane'],'def3'),
 path2:ec(2,'lisiere','S',[{op:'mv',n:5}],3,'aragorn_path',['Le sentier des chasseurs',"Hunters' Path",'Il sentiero dei cacciatori'],'mv5'),
 cellar2:ec(2,'thranduil','IS',[{op:'recHere'}],7,'legolas_wine',ENC.cellars.n,'cel'),
 song2:ec(2,'thranduil','S',[{op:'recall'},DRAW(1)],5,'elf5',['Le chant des Elfes','Song of the Elves','Il canto degli Elfi'],'mir'),
 market2:ec(2,'esgaroth','I',[{op:'trim'},DRAW(1)],5,'aragorn_friends',["Le marché d'Esgaroth",'Market of Esgaroth','Il mercato di Esgaroth'],'trd'),
 boat2:ec(2,'esgaroth','I',[{op:'river'},DRAW(1)],4,'elf8',['Une barque prête','A Boat Ready','Una barca pronta'],'ferry'),
 shelf3:ec(3,'fornost','S',[DRAW(3),{op:'discard',n:1}],5,'gandalf_archives',['Les rayonnages oubliés','Forgotten Shelves','Gli scaffali dimenticati'],'d3'),
 crypt3:ec(3,'fornost','CS',[{op:'trim'},{op:'trim'}],6,'eowyn_simbel',['La crypte des rois','Crypt of the Kings','La cripta dei re'],'trim2'),
 pony3:ec(3,'bree','I',[{op:'heal',n:9},DRAW(1)],4,'beo6',['Le Poney Fringant','The Prancing Pony','Il Puledro Impennato'],'feast'),
 news3:ec(3,'bree','I',[{op:'top',n:3}],4,'aragorn_friends',['Nouvelles de la route','News from the Road','Notizie dalla strada'],'top'),
 fire3:ec(3,'amonsul','C',[{op:'defeat',n:3,range:1}],5,'men3',['Le feu sur Amon Sûl','Fire on Amon Sûl','Il fuoco su Amon Sûl'],'def3'),
 view3:ec(3,'amonsul','S',[{op:'tele'}],3,'gandalf_gwaihir',['La vue sur l’Eriador','View over Eriador',"La vista sull'Eriador"],'tele'),
 blade3:ec(3,'galgals','SS',[{op:'defeat',n:3,range:1}],6,'aragorn_sword',["La lame de l'Ouistrenesse",'Blade of Westernesse','La lama di Ovesturia'],'def3'),
 hoard3:ec(3,'galgals','C',[DRAW(3),{op:'cor',n:1}],4,'gimli_gold',['Le trésor maudit','The Cursed Hoard','Il tesoro maledetto'],'gleam1'),
 trolls3:ec(3,'etten','CC',[{op:'troph',n:3}],5,'gimli_gold',['Le repaire de trolls','Troll-hoard','Il covo dei troll'],'cave'),
 trail3:ec(3,'etten','S',[{op:'mv',n:4}],3,'aragorn_path',['La piste des Rôdeurs',"Rangers' Trail",'La pista dei Raminghi'],'mv4'),
 stone3:ec(3,'pont','S',[PUR,PUR],4,'aragorn_evenstar',['La pierre elfique','The Elf-stone','La gemma elfica'],'rad'),
 council3:ec(3,'fondcombe','IS',[{op:'recHere'}],7,'gandalf_counsel',["Le conseil d'Elrond",'Council of Elrond','Il consiglio di Elrond'],'cel'),
 hall3:ec(3,'fondcombe','S',[{op:'recall'},DRAW(1)],5,'gal4',['La Salle du Feu','Hall of Fire','La Sala del Fuoco'],'mir'),
 ferry3:ec(3,'tharbad','I',[{op:'river'},DRAW(1)],4,'elf8',['Le gué de Tharbad','Ford of Tharbad','Il guado di Tharbad'],'ferry')});
genTx(Object.keys(SH).filter(k=>SH[k].sc===2||SH[k].sc===3));
const SYMK=sc=>({1:'peak',2:'step',3:'tower',4:'eye'})[sc]||'moon';
