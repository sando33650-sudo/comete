# Comète — Flipper roguelike · v2.0.1

Flipper néon et cosmique jouable au doigt, en plein écran, sur iPad (portrait ou paysage). Chaque course traverse 3 mondes (actes) de 3 manches ; chaque monde a deux tables, et la route choisie décide de la table. Chaque manche impose un score à atteindre, et la troisième manche de chaque acte est un boss. Entre les manches, la boutique propose des reliques, des améliorations de la table et des charmes.

## Installer sur iPad comme une application (PWA)

Le jeu est en ligne : ouvre **https://sando33650-sudo.github.io/comete/** dans **Safari**, puis **Partager** → **Sur l'écran d'accueil** → **Ajouter**. L'icône ouvre le jeu en plein écran, il fonctionne **hors ligne** après la première ouverture et se met à jour tout seul.

La suite ne sert qu'à héberger sa propre copie (gratuit, permanent, faisable entièrement depuis l'iPad).

### GitHub Pages (recommandé)

1. Dans l'app **Fichiers**, touche `comete-pwa-v2.0.1.zip`, `comete-musiques-v2.0-1.zip` et `comete-musiques-v2.0-2.zip` pour les décompresser, puis déplace les musiques (`mus_*.mp3`) dans le dossier `assets` du premier. Sans elles, le jeu marche mais garde la musique générative de la v1.
2. Dans Safari, connecte-toi sur **github.com** → **New repository** → nom `comete` → **Public** → **Create repository**.
3. Touche **uploading an existing file**, puis sélectionne **tous les fichiers** du dossier décompressé (`index.html`, `sw.js`, `version.json`, `manifest.webmanifest`, les `icon-*.png`, les `splash-*.png` et le dossier `assets`) → **Commit changes**.
4. **Settings** → **Pages** → *Build and deployment* : Source **Deploy from a branch**, branche **main**, dossier **/(root)** → **Save**. Attends une à deux minutes.
5. Ouvre `https://TON-IDENTIFIANT.github.io/comete/` dans **Safari**.
6. Bouton **Partager** → **Sur l'écran d'accueil** → laisse activée l'option d'ouverture en tant qu'app web → **Ajouter**.

L'icône Comète apparaît sur l'écran d'accueil. Le jeu s'ouvre en plein écran et fonctionne **hors ligne** après la première ouverture.

### Alternative : Vercel Drop

Sur `vercel.com/drop`, choisis directement le fichier `.zip`. Sans compte, le déploiement est temporaire ; avec un compte gratuit, l'adresse est permanente. Ensuite, même étape 6.

### Mises à jour : automatiques depuis la v2.0.1

À chaque ouverture (lancement ou retour au premier plan), le jeu demande au serveur quelle version il sert et installe la plus récente en quelques secondes. L'installation se fait à l'écran titre ou entre deux manches, **jamais pendant une manche** ; la course, les records et les réglages sont conservés. L'écran titre affiche le numéro de version, suivi de « à jour » quand le serveur l'a confirmé. Hors ligne, le jeu s'ouvre avec la version déjà installée.

**Une seule fois, depuis la v2.0 ou une version plus ancienne** : ferme complètement l'app (balayage vers le haut dans le sélecteur d'apps), puis rouvre-la. Ces versions ne cherchent les mises à jour qu'au lancement complet.

Pour publier une nouvelle version sur sa propre copie :

1. Décompresse `comete-pwa-v2.0.1.zip` dans **Fichiers**. Depuis la v2.0, les musiques n'ont pas changé ; depuis une version plus ancienne, ajoute celles des deux archives `comete-musiques-v2.0-*.zip` dans `assets`.
2. Sur github.com, ouvre le dépôt `comete` → **Add file** → **Upload files** → sélectionne **tous les fichiers** du dossier décompressé, `version.json` compris (c'est lui qui annonce la nouvelle version) → **Commit changes**.
3. Attends une à deux minutes (onglet **Actions** : coche verte) : les appareils se mettent à jour à l'ouverture suivante.

La course en cours et la progression sont conservées, quelle que soit la version de départ (v1.0, v1.1, v1.2 ou v2.0). Le dossier `assets` (peintures des tables, musiques, sons des boss) doit être envoyé avec les autres fichiers. Pour les versions précédentes : les reliques de la v1.0 qui ont changé sont converties, celles qui ont disparu sont remboursées en éclats ✦. Une course v1.1 reprise en monde 2 ou 3 passe directement sur la nouvelle table du monde.

## Contrôles

| Action | Tactile | Clavier |
|---|---|---|
| Flippers gauches | Toucher la moitié gauche de l'écran (maintenir = flippers levés) | Z, ←, Maj gauche |
| Flippers droits | Toucher la moitié droite | M, →, Maj droite |
| Lanceur | Glisser vers le bas puis relâcher (la force dépend de la course) | Espace (maintenir) |
| Secousse | Glissement rapide vers le haut (attention au TILT) | ↑ |
| Pause | Bouton ❚❚ | Échap |

## Nouveautés v2.0.1 — fluidité, corrections visuelles et mise à jour automatique

La physique des 6 tables est inchangée (comparée collision par collision avec la v2.0).

### Mise à jour automatique
- Le jeu se met à jour tout seul à chaque ouverture, à l'écran titre ou entre deux manches ; la course reprend au même écran.
- La nouvelle page est téléchargée et vérifiée avant tout ; seuls les fichiers modifiés sont retéléchargés ; les musiques déjà écoutées restent disponibles hors ligne.
- Réseau lent : le jeu s'ouvre au bout de 4 s avec la version installée. Serveur en panne : la copie locale n'est jamais remplacée par une page d'erreur.

### Saccades
- La table n'est plus jamais reconstruite en pleine partie. Avant, un ralentissement déclenchait jusqu'à trois reconstructions complètes, puis laissait l'image floue. Désormais elle est préparée pendant la présentation de la manche, et la qualité automatique ne touche qu'aux particules et à la définition d'affichage.
- Effets pré-rendus (brouillard, obscurité, ralenti, étiquettes de points, spinner, poteaux, météores) : plus aucun dégradé, texte ou flou calculé à chaque image.
- Panneaux sans flou d'arrière-plan, jauges et halos animés par le compositeur, score rafraîchi 20 fois par seconde.
- Cadence recalée sur l'écran : l'horloge du navigateur est arrondie à la milliseconde, la bille avançait par à-coups minuscules.
- Couche musicale du multibille chargée à l'avance ; réglage du roulement de bille allégé.

### Bugs visuels
- Bandeau de mission qui clignotait à chaque progrès, jeux de lumière stroboscopiques ou coupés net, flashs en rafale, éclairs et secousses tirés au hasard à chaque image.
- Brouillard, vent, anneaux et flashs qui débordaient sur la caisse ; traînée qui barrait la table après une téléportation ; étiquettes de points superposées ou coupées au bord.
- Décor provisoire remplacé brusquement par la peinture ; écran teinté en deux moitiés au début de chaque manche.
- Couloirs et tablier en rectangles sombres, libellés recouverts par les flèches et les rampes, inserts cachés, rampe qui masquait bumpers et multiplicateurs, contour sombre de la géante gazeuse, traînée beige de la comète.
- Barre de score qui mordait sur la table en portrait ; reliques posées sur la table sur téléphone.
- Au retour d'arrière-plan, l'app vérifie ses images et les redessine si iPadOS les a vidées.

### Aspect
- Rampes en deux matières : montée en plastique, retour en fil de métal (on voit la table au travers). Tablier, lanceur, kickback, spinner, iris, coque du vaisseau et peintures retouchés.

## Nouveautés v2.0 — 6 tables, graphismes et son refaits

### Deux tables par monde
Chaque route mène à l'une des deux tables du monde ; le boss se joue sur l'autre (on voit donc les deux tables à chaque monde).

| Monde | Tables | Inspiration et mécanique |
|---|---|---|
| 1 · La Nébuleuse | **Comète** · **Carrousel** | Carrousel : flippers « zipper » (Bally *Bazaar*, 1966) — allume les deux soucoupes et les flippers s'allongent 20 s ; moyeu central entouré de 4 poteaux chromés qui tournent (plus vite verrou allumé et en multibille) ; 5 bumpers. |
| 2 · La Ceinture | **Tourbillon** · **Vaisseau-mère** | Vaisseau-mère : bouclier d'énergie devant le hangar (*Medieval Madness*, *Attack from Mars*), à briser en plusieurs coups (bille captive ou tirs directs) ; détruit, il allume le verrou ; il se reforme plus solide. Bille captive dans son couloir. |
| 3 · Le Cœur galactique | **Singularité** · **Champ de force** | Champ de force : mini-plateau sans flippers (*Twilight Zone*, Powerfield) ; la rampe y dépose la bille, chaque bouton allume un aimant qui la relance vers le trou du haut (gros bonus et verrou allumé). |

- Les cartes de route montrent la table (plan miniature, nom, mécaniques) ; le codex et l'aide décrivent les 6 tables.
- Équilibrage par simulation ; objectif ajusté pour Champ de force (−15 %).

### Graphismes (rendu iPad Retina)
- Chaque table a sa peinture cosmique (comète, planète à anneaux, galaxie spirale, géante gazeuse, trou noir, pulsar), générée hors ligne.
- Matériaux : rails chromés à lueur néon, caoutchoucs, plastiques translucides, inserts en verre, ombres portées douces, rampes en plastique clair avec leur ombre.
- Bille chromée à reflets, flippers en plastique ivoire, bumpers à anneau chromé, cibles sérigraphiées.
- Les 7 boss sont peints (Colosse de roche et de lave, planète à anneaux, gemme d'or, cyclone, éclipse, dévoreur, étoile mourante), avec parties animées (yeux, gueule, éruptions, éclairs).
- Tout est pré-rendu à la résolution de l'écran : 60 images/s conservées.

### Son
- 15 musiques originales : écran titre, boutique, un thème par monde (avec une couche « multibille » calée sur la mesure), un thème par boss.
- Chaque boss a sa signature sonore : apparition, alerte, attaque, coup reçu, défaite.
- Mixage pensé pour les haut-parleurs de l'iPad (graves déplacés vers la zone audible, compression, limiteur) ; les effets restent accordés à la musique en cours.
- Les musiques se chargent à la demande ; en attendant (ou hors ligne), la musique générative de la v1 prend le relais.

## Nouveautés v1.2 — une table par monde

| Monde | Table | Ce qui change |
|---|---|---|
| 1 · La Nébuleuse | **Comète** | La table d'origine : 2 flippers, 1 rampe, trou noir, orbites. |
| 2 · La Ceinture | **Tourbillon** | 3 flippers (un flipper supérieur droit nourri par l'orbite), 2 rampes qui se croisent en X et ramènent la bille vers le flipper opposé, 2 disques tournants qui s'emballent pendant la « tempête » (verrou allumé, multibille), « œil » central fermé par un iris : il s'ouvre verrou allumé, en multibille ou 12 s après un N·O·V·A complété. |
| 3 · Le Cœur galactique | **Singularité** | 4 flippers sur deux niveaux : un **pont supérieur** (couloirs N·O·V·A, bumpers, cibles tombantes et fixes, 2 flippers) qui se vide par le centre vers le plateau du bas. On y monte par 2 rampes, par l'orbite ou par le **trou de ver** (le trou noir renvoie la bille sur le pont). L'orbite fait le tour du pont et redescend par la sortie droite (boucle). **Multibille à 4 billes.** |

- Tous les flippers d'un même côté battent avec le même bouton.
- La nouvelle table est annoncée au choix de route et à l'intro de la première manche du monde ; le codex et l'aide décrivent les trois tables. Le fond des menus montre la table du monde en cours.
- Phénomènes et boss se placent automatiquement sur chaque table.
- Robustesse : détection des billes coincées qui « tremblent » sans avancer (relance automatique), une bille posée au fond du trou noir est capturée.
- Inspirations : Whirlwind (disques tournants, flipper supérieur), Black Knight (plateau supérieur, 4 flippers, rampes qui y montent), Twilight Zone (flipper intermédiaire).

## Nouveautés v1.1

- **Familles de reliques** : 46 reliques réparties en 6 familles (Fournaise, Trajectoire, Constellation, Gravité, Fortune, Gardien). Réunis-en 2 puis 4 de la même famille pour des bonus d'ensemble. La boutique propose plus souvent les familles déjà commencées.
- **Reliques à déclencheurs** : en jeu, l'icône d'une relique s'illumine et affiche son effet (« +1 × », « Foudre ! »…). Certaines grandissent pendant toute la course (compteur sur l'icône).
- **Décompte de fin de bille** façon Balatro : flux × multiplicateur, puis chaque relique de fin de bille s'applique ligne par ligne. Toucher l'écran accélère le décompte.
- **Traits des éléments** : aux niveaux 3 et 5, chaque élément de la table gagne un trait (bumpers électriques puis pulsar, rampe double…) et change d'aspect.
- **Phénomènes de secteur** : chaque route impose un phénomène qui modifie physiquement la table (astéroïde errant, portails, comète filante, satellites, amas, pluie de météores).
- **Missions de 30 s** lancées par les cibles fixes et le trou noir.
- **Boss incarnés** : le boss occupe le centre de la table, sa barre de vie est l'objectif, le frapper inflige des dégâts bonus et ses attaques sont annoncées. Le boss final a 3 phases.
- **Menus redessinés** : icônes vectorielles néon, cartes lisibles (famille, rareté, mots-clés en couleur, ligne de synergie), fiche détaillée au toucher, résumé de construction en haut des écrans.
- Correctif : avec l'anomalie « Rampe scellée », une bille pouvait rester coincée dans l'entonnoir de la rampe.

## Règles en bref

- **Bonus × multiplicateur** : chaque cible remplit le *flux* ; à la fin de chaque bille, flux × multiplicateur s'ajoute au score. Les couloirs **N·O·V·A** (décalés par les flippers) augmentent le multiplicateur ; la rampe et les boucles allument un couloir.
- **Multibille** : abattre les 4 cibles tombantes allume le verrou et dégage le trou noir ; deux verrous lancent le multibille (jackpots sur les rampes et les orbites, super jackpot au trou noir). 3 billes sur Comète et Tourbillon, 4 sur Singularité.
- **Combos** : rampe, orbites et trou noir enchaînés en moins de 4 s.
- **Sauvegarde de bille** de 10 s au lancement, **kickback** à gauche (cibles fixes), **skill shot** sur la lettre clignotante.
- **Économie** : éclats ✦ gagnés en fin de manche (billes non jouées, dépassement de l'objectif, défi, intérêts).
- **Contenu** : 46 reliques en 6 familles, 16 traits d'éléments, 6 phénomènes, 6 missions, 7 boss incarnés, 11 anomalies, 7 charmes, 11 défis, 3 noyaux de départ, 6 niveaux d'ascension.

## Technique

- `index.html` (HTML + CSS + JavaScript, ~575 Ko) et un dossier `assets` (~12 Mo : 6 peintures de tables et 7 boss en WebP, 15 musiques et 7 banques de sons en MP3), sans dépendance externe.
- Physique 2D maison : pas fixe de 1 ms (1 000 Hz), flippers dynamiques (inertie finie, cône arrondi), restitution dépendante de la vitesse d'impact, rampes sur des couches dédiées (tracé « tortue » générique), pente de la table calibrée à partir des valeurs réelles (inclinaison ~6,5°, bille 27 mm).
- Rendu Canvas 2D (`src/07_render.js`) : une couche fixe par table, mise en cache et posée pixel pour pixel, puis uniquement ce qui bouge en sprites pré-rendus ; canevas limité à la table ; secousse et assombrissement en CSS ; qualité adaptative sans reconstruction (réglage Auto).
- Audio : musiques et sons de boss rendus hors ligne (synthèse Python numpy/scipy, encodage MP3), bouclage sans couture, chargement à la demande ; effets synthétisés en direct (Web Audio) et accordés à la piste en cours.
- Sauvegarde locale (localStorage) : progression, réglages et course en cours (reprise entre les manches).
- Mise à jour : `build.py` calcule l'empreinte de la version et l'écrit dans `version.json` et dans la page ; le jeu les compare à chaque ouverture (`checkUpdate` dans `src/10_main.js`). Service worker : `src/sw.template.js`.

- Tables décrites par des données (`src/03_table.js` pour Comète et les briques communes, `src/03b_tables.js` pour Tourbillon et Singularité, `src/03c_tables_v2.js` pour Carrousel, Vaisseau-mère et Champ de force) : ajouter une table = une définition `build(c)` + son entrée dans `D.TABLES_BY_ACT`.
- Couches fixes et boss peints : `src/07c_render_v2.js` ; jouets et phénomènes : `src/07b_render_ext.js` ; musique v2 : `src/01c_music_v2.js` ; générateurs hors ligne dans `tools/` (`tools/art/playfields.py`, `tools/art/bosses.py`, `tools/art/poster.py`, `tools/audio/music.py`, `tools/audio/boss_sfx.py`).

Les sources (`comete-sources-v2.0.1.zip`) contiennent les modules (`src/`), le script d'assemblage (`build.py`), le générateur d'icônes et les tests headless : empreinte de la table Comète (`test/table_fingerprint.js`), recherche de poches (`test/pockets.js`), carte des tirs (`test/shotmap.js`), robustesse par table (`test/table_chaos.js`, `test/table_mods.js`), courses complètes (`test/runsim2.js`), parcours navigateur (`test/v2_browser.py`), moteur audio (`test/audio_v2.py`), aperçus (`test/preview.py`, `test/boss_preview.py`).

Tests dans WebKit, le moteur de Safari (`test/wk.py`) : fluidité effet par effet (`test/perf_wk.py`), chaîne d'affichage (`test/pipeline_v201.py`), clignotements image par image (`test/flicker.py`), captures des tables, des effets et des boss (`test/wk_tables.py`, `test/fx_wk.py`). Reprise des courses d'une version à l'autre : `test/upgrade_v2.py`. Mise à jour automatique, 22 contrôles (réseau lent, coupure, serveur en panne, entre deux manches) : `test/update_auto.py`.
