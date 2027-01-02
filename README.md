# Before the Shadow

**▶ Jouer en ligne : https://stfrantic82.github.io/Before-the-Shadow/**

Un jeu de **Simone Luciani & Matthieu Verdier** · 2 à 4 joueurs · 14 ans et + · 30 minutes par joueur.

Prototype jouable d'un jeu de société de deckbuilding et d'aventure en Terre du Milieu, entre 2951 et 3018 du Troisième Âge. Le Conseil Blanc envoie ses héros contenir l'Ombre, mais chacun brigue la gloire.

**Scénarios jouables :** 1. Les Orques des Monts Brumeux (★☆☆☆☆), une course entre héros sans défaite possible, idéale pour apprendre ; 2. La Traque de Gollum (★★☆☆☆), retrouver Gollum et le livrer à Thranduil avant les Chasseurs ; 3. Les Archives de Fornost (★★★☆☆), sauver 8 archives avant que l'ombre d'Angmar n'en détruise 4 ; 4. Assaut sur Dol Guldur (★★★★☆), contenir le Rituel du Nécromancien et mener l'Assaut du Conseil Blanc. Vous jouez un héros contre 1 à 3 héros menés par l'IA, ou en ligne. Extension Moria : 5. La Colonie de Balin (★★☆☆☆), explorer des salles cachées et rapporter 8 trésors avant que les orques n'emportent la Colonie ; 6. Le Fléau de Durin (★★★★★), retrouver 3 Runes, attirer le Fléau sur le Pont et le rompre sous lui avant qu'il n'atteigne la Porte de l'Est.

## Jouer

Ouvre `index.html` dans un navigateur, ou utilise le lien GitHub Pages ci-dessus.

- Langues : français, anglais, italien (drapeaux sur l'accueil).
- Un tutoriel guidé est disponible depuis l'accueil ; le bouton « ? » le relance en partie.
- **Jouer en ligne** : un joueur crée la partie et donne le code (ou le lien) aux autres, chacun joue sur son écran, sans compte. Connexion directe entre navigateurs (PeerJS) ; l'hôte garde sa page ouverte. Après une coupure, « Jouer en ligne » propose de reprendre.
- L'accueil donne aussi accès aux règles, à la liste des cartes, au print and play (PDF A4) et aux statistiques.
- Une partie locale interrompue se reprend depuis l'accueil.
- **Statistiques** : parties terminées enregistrées dans le navigateur (décompte, cartes jouées, journal, export et import), simulateur de parties entre IA, et analyse de chaque deck héros : répartition de la gloire, stratégies, valeur des cartes.

## Un tour

1. **Actions** : jouer ses cartes, se déplacer, agir, dans l'ordre voulu. Les cartes Ombre attendent face cachée devant soi ; certains effets permettent de les regarder ou de les défausser.
2. **Repos** : défausser ses cartes jouées (2 💍 ou plus : 1 Corruption, sur le dessus du deck), repiocher, subir les blessures.
3. **Ombre** : révéler et résoudre ses cartes Ombre, puis en poser de nouvelles selon les 💍 utilisés.

## Contenu du prototype

- **Icônes** : ⚔️ Combat, 👑 Influence, 📜 Sagesse, 🌿 Vigilance (passive), 💍 Anneau (n'importe quelle icône).
- **Decks Alliés** : Béornides, Elfes sylvains, Galadhrim, Hommes des Bois, Hommes du Lac et de Dale, Fondcombe, Dúnedain ; extension Moria Colonie de Balin et Nains des Monts de Fer (8 cartes et 6 illustrations chacun, coût en Influence, chaque carte rapporte 1 à 3 gloire). Chaque deck a sa mécanique : blessures (Béornides), lieux voisins (Elfes sylvains), cartes Ombre (Galadhrim), défausse volontaire (Hommes des Bois), partage (Hommes du Lac), reprise dans la défausse (Fondcombe), lieux sans cube (Dúnedain), fouille du deck (Balin), Barricades (Monts de Fer).
- **Cartes Héros et Alliés** : une carte se joue soit pour son mouvement, soit pour ses icônes et son effet, qui s'ajoutent. Une botte ✱ a une valeur variable, donnée dans le cadre de la carte.
- **Héros** : boîte de base Aragorn ●○○, Legolas ●○○, Éowyn ●●○, Boromir ●●○, Bilbo ●●○, Gandalf ●●● ; extension Moria Gimli ●●○, Galadriel ●●● et Elrond ●●○ ; extension Rohan Saruman ●●● et Treebeard ●●○. Chaque deck compte 12 cartes et 10 illustrations, dont 1 carte qui reste en jeu.
- **Plateaux de héros** : 240 mm de large, avec le nom et le blason du héros, sa Vie sur une ligne, 3 scores de fin de partie en haut des pistes (12 cubes par joueur : 1, 1 et 2 par piste) et des places pour des cubes de 8 mm. Les encoches sont à la taille des cartes : 56 mm pour les cartes en jeu, 44 mm pour les Rencontres, les Sorts et la carte Ombre du Miroir. Le Pouvoir du héros y est imprimé ; Gandalf a en plus 4 petites cartes Sort. **Aide de jeu** : 1 carte recto verso par joueur (56 × 87 mm), le tour au recto, les actions au verso.
- **Deck Ombre** : 12 cartes communes à tous les scénarios (4 illustrations ×3) + 20 cartes propres au scénario (5 illustrations ×3, 2 Champions et 3 Menaces uniques ; scénario 4 : 1 Champion et 4 Menaces) + 4 à 12 Mouvements de l'Ombre, les mêmes à 2, 3 et 4 joueurs. Le Mouvement de l'Ombre est une carte générique : son effet est imprimé sur le plateau central de chaque scénario.
- **Chemins** : 0 à 3 étapes (points noirs) entre deux lieux, selon la distance.
- **Dos de cartes** : un dos 56 × 87 mm (héros, Alliés, Corruption) et quatre dos 44 × 68 mm (Rencontres, Ombre, Sorts de Gandalf, missions secrètes).
- **PDF** : `rulebook-*.pdf` (règle du jeu), `scenarios-*.pdf` (une fiche par scénario, recto verso), `print-and-play-*.pdf` (matériel). Générés par `src/rules.py` et `src/pnp.py`.
- **Jetons** : chaque scénario a les siens, recto verso, avec l'effet et la gloire imprimés (Repaires, Traces, Archives, Rituel, Exploration, pierres gravées, le Fléau…). Jetons communs : Œil, Nazgûl, Corruption, Blessure, Pouvoir.
- **Cartes Rencontre** : un deck de 18 cartes par boîte, 3 par type de lieu (base et Moria), coût de 2 à 4 icônes. 3 sont visibles dans les encoches en bas du plateau ; un héros les résout depuis n'importe quel lieu du type indiqué, puis glisse la carte sous son plateau. Selon le héros, 3, 4 ou 5 encoches (jusqu'à 5, 6 ou 8 gloire).
- **Illustrations** : 178 dans la boîte de base. Une partie vient des images fournies par l'auteur du projet, le reste est peint par `src/art/` dans le même style.
- **Ennemis** : orques (cubes rouges), araignées (cubes noirs), Nazgûl, Troll des collines, Capitaine de Dol Guldur.
- **Fin de partie** : défaite collective si le Rituel s'achève ; sinon décompte de gloire (plateau, trophées, Nazgûl, chef, cartes recrutées, mission secrète, moins la Corruption).

## Sources

`python3 src/pnp.py` refait les PDF print and play, `node src/sim.js 4 3 200 fast 0 sortie.json` simule 200 parties du scénario 4 à 3 joueurs entre IA. `src/peer.js` est PeerJS 1.5.5 (licence MIT).

**IA** (`src/ai.js`) : à chaque tour, elle essaie des tours entiers sur des copies de la partie où tout ce qu'elle ne voit pas est retiré au sort, puis garde le mieux noté par un petit réseau de neurones (`src/netw.js`). Ce réseau est entraîné par `src/gen.js` (parties entre IA) et `src/train.py`. L'IA n'a accès à aucune carte cachée.

Le dossier `src/` contient les sources du moteur (`data.js`, `engine.js`, `text.js`, `ui.js`) ; `python3 src/build.py` reconstruit `index.html` à partir de `head.html`, `tail.html` et de ces fichiers.

Icônes orque, araignée et loup : [game-icons.net](https://game-icons.net), licence CC BY 3.0.

Projet de jeu non officiel, non affilié à Middle-earth Enterprises ni au Tolkien Estate.
