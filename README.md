# Comète — Flipper roguelike · bêta 5.8.1

> Le jeu est une **bêta** : il ne s'appellera « version » que lorsque tout aura été essayé, une course complète comprise (`D.BETA` dans `src/05b_content.js`).

Flipper roguelike jouable au doigt, en plein écran, sur iPad (portrait ou paysage). Chaque course traverse 3 mondes (actes) de 3 manches ; chaque monde a trois ou quatre machines, et la route choisie décide de la table. Chaque manche impose un score à atteindre ; l'objectif passé, toutes les billes se jouent et le score monte d'étoile en étoile. La troisième manche de chaque acte est un boss. Entre les manches, la boutique propose des reliques, des améliorations de la table et des charmes. Et sous chaque machine, il y en a une autre, à découvrir.

Au départ d'une course, on choisit son **héros** (onze en tout) : chacun a un pouvoir qui part tout seul, un plateau rien qu'à lui, et la plupart se débloquent au fil du jeu. La toute première partie commence sans rien à choisir, sur Comète, avec une première bille guidée.

En **partie libre**, on choisit son plateau et son héros (ou aucun), et on joue trois billes pour le **top score**.

## Installer sur iPad comme une application (PWA)

Le jeu est en ligne : ouvre **https://sando33650-sudo.github.io/comete/** dans **Safari**, puis **Partager** → **Sur l'écran d'accueil** → **Ajouter**. L'icône ouvre le jeu en plein écran, il fonctionne **hors ligne** après la première ouverture et se met à jour tout seul. Selon la version d'iOS, **Partager** se trouve derrière le bouton **•••**. Sur Android : ouvre le lien dans **Chrome**, puis **⋮** → **Ajouter à l'écran d'accueil**.

### Changer d'icône sans perdre sa progression

Un jeu ajouté de nouveau à l'écran d'accueil repart de zéro : chaque icône a sa propre mémoire, et supprimer l'ancienne efface la sienne. Dans l'ordre :

1. Avec l'ancienne icône : **Réglages** → **Ma progression** → **Copier**.
2. Dans Safari, ouvre le lien du jeu, puis **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
3. Avec la nouvelle icône : **Réglages** → **Ma progression** → **Coller** → **Reprendre**.
4. Quand tout y est, supprime l'ancienne icône.

### Héberger sa propre copie (facultatif)

1. Sur **https://github.com/sando33650-sudo/comete**, connecte-toi puis touche **Fork** → **Create fork** : la copie contient tout le jeu, images et musiques comprises.
2. Dans la copie : **Settings** → **Pages** → *Build and deployment* : Source **Deploy from a branch**, branche **main**, dossier **/(root)** → **Save**. Attends une à deux minutes.
3. Ouvre `https://TON-IDENTIFIANT.github.io/comete/` dans **Safari**, puis **Partager** → **Sur l'écran d'accueil** → **Ajouter**.

Pour la mettre à jour plus tard : bouton **Sync fork** en haut de la copie. Pour l'archiver : **Code** → **Download ZIP**.

### Mises à jour : automatiques depuis la v2.0.1

À chaque ouverture (lancement ou retour au premier plan), le jeu demande au serveur quelle version il sert et installe la plus récente en quelques secondes. L'installation se fait à l'écran titre ou entre deux manches, **jamais pendant une manche** ; la course, les records et les réglages sont conservés. L'écran titre affiche le numéro de version, suivi de « à jour » quand le serveur l'a confirmé. Hors ligne, le jeu s'ouvre avec la version déjà installée.

**Une seule fois, depuis la v2.0 ou une version plus ancienne** : ferme complètement l'app (balayage vers le haut dans le sélecteur d'apps), puis rouvre-la. Ces versions ne cherchent les mises à jour qu'au lancement complet.

La course en cours et la progression sont conservées, quelle que soit la version de départ (depuis la v1.0). Pour les versions précédentes : les reliques de la v1.0 qui ont changé sont converties, celles qui ont disparu sont remboursées en éclats ✦. Une course v1.1 reprise en monde 2 ou 3 passe directement sur la nouvelle table du monde.

## Contrôles

| Action | Tactile | Clavier |
|---|---|---|
| Flippers gauches | Toucher la moitié gauche de l'écran (maintenir = flippers levés) | Z, ←, Maj gauche |
| Flippers droits | Toucher la moitié droite | M, →, Maj droite |
| Lanceur | Glisser vers le bas puis relâcher (la force dépend de la course) | Espace (maintenir) |
| Secousse | Coup sec à la tablette, ou glissement rapide vers le haut (attention au TILT) | ↑ |
| Pouvoir du héros | Rien à toucher : il part tout seul | — |
| Pause | Bouton ❚❚ | Échap |

## Correction de la bêta 5.8.1

- **TILT** : recharger la page ou fermer l'application ne l'efface plus. La bille reste perdue, et son bonus aussi (sauf avec l'Amortisseur).
- **Charmes** : ce qu'un charme utilisé avait encore à donner est gardé après une coupure. Cela vaut pour le Bouclier, la Surcharge, Chronos, le Rempart, la Pluie d'or, et pour les billes de l'Essaim et de la Comète jumelle.
- **Réserve de bonus** : elle s'affiche dès le retour dans la partie, sans attendre Reprendre.
- **Partie libre, écran couché** : le tableau des scores est à gauche, les héros et le bouton Jouer à droite. Plus rien à faire défiler sur tablette.

## Nouveautés de la bêta 5.8 — « Nouveau départ »

- **Tout le monde repart de zéro** : scores, héros, reliques, course en cours et classement partagé. Les réglages restent. Un mot l'explique une seule fois, au premier lancement. Rien n'est effacé sur l'appareil ni sur le serveur : le jeu range ses données sous de nouveaux noms et ne lit plus les anciens. Une progression copiée avant la 5.8 n'est plus acceptée.
- **Signature de trois à cinq lettres** ou chiffres.
- **Classement partagé** : il garde maintenant le héros à côté de chaque score.
- **L'Astronaute** faisait des parties sans fin. Son vol dure 5 secondes, compte moins de points (×1,5, et ×3 en SUPER), et n'arrête plus le temps de la bille rendue. **Le Chien** et **la Pilote** ont des pouvoirs plus courts et qui reviennent moins vite.
- **Pour tous les héros** (sauf le DJ et la Faucheuse) : sur une même bille, chaque pouvoir demande une jauge plus remplie que le précédent. La bille suivante repart à la normale.
- **Bille rendue au départ** : 8 secondes au lieu de 12.
- **Trou mystère** : une seule bille offerte par manche, et son bouclier ne s'ajoute plus à celui qui est déjà là.
- **Quitter en pause ne coûte plus rien** : score, bonus et bille sont notés tout de suite, en course comme en partie libre.
- Corrigés : le score qui s'affichait à 0 quand on tournait la tablette pendant une pause ; la mise à jour qui pouvait effacer les fichiers d'un autre jeu installé à la même adresse.

## Correction des bêtas 5.7.1 et 5.7.2

- **Icône à l'installation** : sur iPhone et iPad, Safari prenait la plus grande icône annoncée (248 Ko), qui arrivait parfois trop tard ; il posait alors une image de la page à la place. Il n'y a plus qu'une icône de 49 Ko, demandée avant tout le reste. Le guide d'installation dit d'attendre qu'elle s'affiche avant de toucher Ajouter.
- **Lien partagé** : WhatsApp et Messages montrent l'icône et le nom du jeu (`partage.jpg`, balises Open Graph).

## Nouveautés de la bêta 5.7

- **Un build qui se tient paie vraiment.** Les objectifs n'ont pas bougé. Trois familles de reliques ne rapportaient presque rien quand on les réunissait, elles sont au niveau des autres :

| Famille | 2 reliques | 4 reliques |
|---|---|---|
| Fournaise | Bumpers et slingshots : points ×3, et +40 de bonus par touche | Toutes les 8 touches de bumper ou de slingshot : multiplicateur +1 |
| Trajectoire | Rampes, orbites et trou noir : points ×2, et 5,5 s pour enchaîner un combo | Dès le deuxième tir d'un combo, chaque tir donne +1 au multiplicateur |
| Fortune | Tous les points +40 %, et +2 ✦ par manche gagnée | Tous les points encore +40 %, et de meilleurs intérêts |

- **La Pilote**, pouvoir SUPER : elle démarre à ×4 au lieu de ×2, et monte jusqu'à ×9.
- **Le Clown** : son numéro dure 10 secondes, compte double, et chaque rebond l'allonge plus. En SUPER : deux billes de plus et points ×4. C'était le seul héros avec qui on gagnait moins souvent que sans héros.

## Nouveautés de la bêta 5.6

- **Partie libre avec un héros** : sur la page d'un plateau, on choisit son héros parmi ceux qu'on a débloqués, ou « Sans héros ». Son pouvoir marche comme en course, et son événement commence s'il est chez lui. Le dernier choisi reste pour la fois d'après. Un héros encore fermé dit comment le débloquer.
- La tête du héros reste à côté du score, en partie libre aussi. Avec un héros, les scores montent de deux à quatre fois, parfois plus (simulation) : ceux faits avant, sans héros, gardent une bille à côté d'eux.

## Nouveautés de la bêta 5.5

- **Écran blanc en pleine partie** : corrigé. Le jeu créait et jetait environ deux cents petits nœuds sonores par seconde ; le moteur de Safari a un défaut qui fait tomber la page quand l'un d'eux est jeté au mauvais moment. Les bruitages se jouent maintenant avec un jeu de voix fixe, réutilisé (`Audio.voix` dans `src/01_audio.js`) : plus rien n'est jeté.
- **Si la page est coupée malgré tout**, le jeu rouvre directement la manche, en pause, avec son score et sa bille (`src/14_retour.js`).
- **Musiques** : chaque plateau a son thème, 22 en tout. Un thème, c'est quatre accompagnements, une respiration, cinq mélodies sur deux grilles d'accords et une couche de multibille ; le jeu les enchaîne sur la mesure sans rejouer deux fois de suite la même chose. Cinq boss dont la boucle durait moins d'une minute sont refaits de la même façon.
- **Le Chien** : ses prises comptent ×2 à ×5, il déterre des os, fonce à chaque coup de flipper et relance une bille perdue dans une rampe.
- **L'Astronaute** : son vol est refait. La bille enchaîne les choses à toucher sans s'arrêter, et c'est toi qui la lances : une mire bleue à gauche, une mire orange à droite, tu tapes d'un côté et elle fonce dessus, points doublés. Vol un peu plus court, 7 secondes.

## Correction de la bêta 5.4.1

- Une manche coupée avant une mise à jour reprend à la bonne bille, avec son score, ses étoiles, la jauge du héros et son objectif d'origine. Avant, elle repartait à zéro quand la mise à jour changeait les objectifs.

## Nouveautés de la bêta 5.4 — « Onze héros, et ce qu'on prend aux boss »

### Cinq nouveaux héros

Il y en a maintenant un par machine. Les cinq arrivants se débloquent en jouant ; chacun a son pouvoir, son événement chez lui, son trophée et ses sons.

| Héros | Ce qui remplit sa jauge | Son pouvoir | Pour l'avoir |
|---|---|---|---|
| Le Chien | Tape la bille avec tes flippers : il adore qu’on la lance. | **Va chercher !** : Pendant 8 secondes, il court toucher tout ce qui rapporte, et ses prises comptent ×2, ×3, jusqu’à ×4. Toutes les cinq prises, il déterre un os. Si ta bille tombe, il te la relance dans une rampe. Chaque coup de flipper le fait foncer, chaque grand tir ajoute 1 seconde. | Terminer une course, gagnée ou perdue |
| La Pilote | Fais monter le compte-tours : tourniquet, rampes et orbites. | **Pied au plancher** : Pendant 9 secondes, ce que tu touches fait passer les vitesses : tes points comptent ×2, ×3, et jusqu’à ×6. Aucune bille ne se perd. Chaque grand tir ajoute 1,5 seconde. Si tu ne touches plus rien, elle rétrograde. | Lancer le multibille de Turbo |
| Le Capitaine | Passe dans les couloirs : en haut, sur les côtés, près des flippers. | **Marée haute** : La mer monte pendant 10 secondes : la bille rebondit sur l’eau, et des vagues la portent vers ce qui rapporte. Chaque vague rapporte plus que la précédente, et chaque couloir fait durer la marée. | Lancer le multibille du Tourbillon |
| Le Martien | Garde la bille dans le haut du plateau : chaque seconde compte. | **Enlèvement** : Une soucoupe suit ta bille. Trois fois, quand elle redescend, son rayon l’aspire et la relâche tout en haut. Tes points comptent double. Le rayon touche tout ce qu’il croise. | Lancer le multibille du Vaisseau-mère |
| La Pharaonne | Allume des lettres et touche des cibles. | **Toucher d’or** : Pendant 10 secondes, tout ce que tu touches se change en or, et chaque seconde tout cet or te paie encore. Aucune bille ne se perd. Chaque élément changé en or ajoute une demi-seconde. | Lancer le multibille de Singularité |

| Héros | Famille | Chaque relique | À trois, SUPER | Chez lui | Événement | Trophée |
|---|---|---|---|---|---|---|
| Le Chien | Gardien | +1,5 s de course | un deuxième chien court avec lui | Comète | *La chasse aux os* : attrape 28 os avec lui | Gamelle d’or : il part courir au début de chaque manche |
| La Pilote | Trajectoire | +1,5 s à fond | démarre à ×4, jusqu’à ×9 | Turbo | *Le tour chronométré* : passe les 7 balises, dans l’ordre | Coupe d’or : pied au plancher au début de chaque bille |
| Le Capitaine | Fortune | +1,5 s de marée | les vagues jettent aussi des ✦ | Tourbillon | *Le trésor englouti* : ouvre les 7 coffres | Ancre d’or : la marée monte au début de chaque manche |
| Le Martien | Gravité | +1 enlèvement | points ×4 au lieu de ×2 | Vaisseau-mère | *Le vol des vaches* : fais enlever 12 vaches | Soucoupe d’or : la soucoupe arrive au début de chaque manche |
| La Pharaonne | Constellation | +1,5 s d’or | l’or paie deux fois plus | Singularité | *Les scarabées sacrés* : attrape 10 scarabées | Masque d’or : le toucher d’or au début de chaque manche |

- L'**Astronaute** : en apesanteur, la bille file d'elle-même vers ce qui rapporte (rampe, trou, cible, lettre) au lieu de flotter au hasard. Le **Clown** a été allégé : moins de billes et moins d'effets en même temps.

### La tête du héros à côté du score

- En course, chaque score garde la tête du héros qui l'a fait : accueil, liste des plateaux, tableaux, signature, présentation de la manche, « untel est passé devant toi », record de course. En **partie libre**, une simple bille, jusqu'à la 5.6. Les scores d'avant la 5.4 montrent une bille aussi, le jeu ne sait pas qui les a faits.
- Le serveur des top scores sait garder ce héros (`serveur/scores.js`, colonne ajoutée par `serveur/migration-heros.sql`). Tant qu'il n'est pas mis à jour, les têtes restent sur l'appareil ; ensuite, elles partent toutes seules, une fois. Les jeux plus anciens continuent de marcher avec lui.

### Ce qu'on prend aux boss

Un boss battu ne donne plus une relique ordinaire : il laisse le choix entre **trois objets à lui**, introuvables ailleurs. L'objet agit jusqu'à la fin de la course et ne prend aucun emplacement (`src/04h_butins.js`).

| Boss | À prendre |
|---|---|
| Le Colosse | **Cœur de séisme** : Toutes les 25 touches de bumper ou de slingshot, la table tremble : toutes les cibles tombent et toutes les lettres s’allument.<br>**Peau de fer** : La première bille perdue de chaque manche revient en jeu, avec tout son bonus et tout son multiplicateur.<br>**Bras de géant** : Tes flippers sont plus longs, les bumpers et les slings rapportent trois fois plus, et tes coups contre les boss comptent double. |
| La Pesanteur | **Poche de vide** : Dans la moitié haute du plateau, la gravité est divisée par deux : la bille y reste bien plus longtemps.<br>**Coussin de gravité** : Une fois par bille, un champ de force sous les flippers la renvoie en l’air.<br>**Petite lune** : Une lune tourne autour de ta bille et touche à sa place les cibles, les lettres, les bumpers et les boss. |
| L’Avare | **Bourse percée** : Des pièces d’or tombent sur le plateau : passe dessus, chacune vaut 1 ✦ (8 par manche).<br>**Main baladeuse** : Boutique : tout est à moitié prix.<br>**Poches sans fond** : Deux emplacements de relique et un emplacement de charme de plus, et 5 ✦ pour commencer à les remplir. |
| La Tempête | **Bonne bourrasque** : Quand la bille part dans un couloir de sortie, le vent la ramène au milieu du plateau (2 fois par bille).<br>**Orage apprivoisé** : Toutes les 8 secondes, la foudre frappe à ta place : une cible, une lettre ou un bumper, points ×5.<br>**Vent arrière** : Après une rampe, une orbite ou un trou : tous les points ×2,5 pendant 6 secondes. |
| L’Éclipse | **Clair de lune** : La lune éclaire toujours une sorte d’élément : ses points sont ×8. Touche-la, et la lumière change de place.<br>**Sœur jumelle** : Chaque bille part avec une jumelle : tu joues toujours à deux billes au départ.<br>**Nuit d’or** : Toutes les 40 secondes, une nuit étoilée tombe sur la table pour 10 secondes : tous les points ×4. |
| Le Dévoreur | **Estomac fragile** : Une gueule attend sous les flippers : elle recrache une bille perdue sur trois.<br>**Digestion lente** : La moitié du bonus et du multiplicateur de chaque bille passe à la bille suivante.<br>**Goût de tout** : Avec chaque bille, la première touche de chaque sorte d’élément ajoute +1 au multiplicateur (8 sortes). |
| Court-Jus | **Bille survoltée** : Un coup de flipper charge la bille : pendant 3 secondes, tous les points sont ×2,5.<br>**Fil dénudé** : Un bumper touché envoie un arc électrique sur la cible ou la lettre la plus proche : elle compte comme touchée.<br>**Fusible grillé** : Plus jamais de tilt. Une secousse toutes les 4 secondes remonte la bille deux fois plus haut. |
| La Fileuse | **Toile de secours** : Une toile est tendue entre tes flippers : elle attrape la bille et la pose sur l’un d’eux (2 fois par manche).<br>**Au bout du fil** : Après une rampe, une orbite ou un trou, un fil retient la bille : elle redescend doucement, droit sur un flipper.<br>**Fil d’Ariane** : Tu as deux fois plus de temps pour enchaîner tes tirs, et chaque combo ajoute +1 au multiplicateur. |

### Cinq raretés, trente reliques, et une collection

- Commune, peu commune, rare, **épique**, **légendaire** : chacune a sa couleur, son prix et ses chances de sortir. Les plus rares sortent plus souvent dans les derniers mondes.
- **Trente reliques** (cinq par famille, une de chaque rareté) et **trois charmes** de plus : 76 reliques en tout (`src/05f_reliques.js`).
- Vingt et une reliques et les trois charmes **se gagnent en jouant** : le Codex dit comment, et où on en est. Un objet gagné est annoncé à la fin de la manche, puis apparaît dans les courses suivantes. Ce qui a été fait avant la 5.4 compte.

| À gagner | Comment |
|---|---|
| Volcan | Touche 400 bumpers |
| Surchauffe | Touche 70 bumpers dans une même manche |
| Souffle du dragon | Bats 6 boss |
| Fusée à étages | Réussis 60 rampes |
| Vitesse de libération | Enchaîne un combo de 5 tirs |
| Queue de comète | Réussis 200 orbites |
| Zodiaque | Complète 20 fois le mot du haut |
| Pléiades | Abats 15 rangées de cibles |
| Aurore | Monte le multiplicateur à ×10 |
| Big Bang | Monte le multiplicateur à ×25 |
| Pendule | Lance 6 multibilles |
| Cordes cosmiques | Lance 20 multibilles |
| Étoile binaire | Gagne 25 jackpots |
| Trou blanc | Trouve 3 passages secrets |
| Lingot | Gagne 200 ✦ en tout |
| Mécène | Croise 35 reliques différentes |
| Pactole | Gagne une course |
| Filet | Fais-toi rendre 25 billes |
| Métronome | Joue sur 7 machines différentes |
| Phénix | Termine 6 courses, gagnées ou perdues |
| Rembobinage | Gagne le trophée de 3 héros |
| Avalanche (charme) | Réussis 10 missions |
| Essaim (charme) | Lance 12 multibilles |
| Pluie d’or (charme) | Gagne 100 ✦ en tout |

### Retours d'essai (ChatGPT, testeur)

- **Première partie** : « Jouer » lance la bille tout de suite, sur Comète, sans choix de héros ni fiche à lire. Deux indications seulement, au moment où elles servent : lancer, puis les flippers. La première bille est rendue pendant 30 secondes, l'objectif de cette manche est allégé, et le pouvoir du héros se présente à la deuxième bille (`src/13_premiere.js`). Coupé avec **Réglages → Aides tactiles**.
- **Avant une manche** : sur tablette et ordinateur en paysage, tout tient sur un écran, même dans une fenêtre basse. « C'est parti » a sa propre bande et ne recouvre plus aucune fiche.
- **« Un flipper a bloqué ? »** : seules comptent les 45 secondes d'avant la pause. Un appui plus ancien, resté en mémoire faute d'événement depuis, n'est plus compté.

### Équilibre, mesuré par simulation

Huit courses complètes par héros, jouées par un joueur simulé qui rate un tir sur cinq (seize pour les références de la 5.3). Visé : de 55 à 75 % de courses finies. À huit courses, l'écart au hasard est d'environ 15 points.

| Héros | Manches gagnées sur 9 | Courses finies | Un pouvoir toutes les | Objectif |
|---|---|---|---|---|
| Aucun | 3,5 | 13 % | | ×1 |
| Le Bandit | 7,4 | 75 % | 18 s | ×1,6 |
| Le Chien | 6,1 | 50 % (à ×1,7, réglé depuis à ×1,6) | 30 s | ×1,6 |
| La Pilote | | 63 % | | ×1,15 |
| Le Capitaine | 7,4 | 75 % | 28 s | ×1,5 |
| Le Martien | 7,6 | 75 % | 27 s | ×1,75 |
| La Pharaonne | 6,4 | 63 % | 28 s | ×1,7 |

L'objectif est celui de la manche, multiplié pour ce héros : ses points comptent plus vite, son objectif monte d'autant.

### Rampes : précises, mais faisables

- **En face du flipper.** Les 27 rampes ont été mesurées avec le vrai moteur, bille bloquée sur le flipper puis lâchée, et bille qui roule. Onze demandaient un angle ou un moment improbables (32° de travers et 2 ms à la Crypte, la toute pointe du 3e flipper pour le tunnel de Turbo). Leur entrée est maintenant tournée vers le flipper, et l'aile de la station-service ne cache plus le tunnel. Règle, contrôlée par `test/rampes.js` : 15° au plus, et au moins 10 ms pour appuyer bille bloquée (de 10 à 18 ms). Les autres rampes n'ont pas bougé.
- **L'appui compte à son instant exact.** Il était pris au début de l'image suivante, donc arrondi à 17 ms (60 images par seconde) ou 8 ms (120) : autant que la fenêtre d'une rampe, et un appui parfait ratait parfois sans raison. À 60 images par seconde, il passait 7 fois sur 10 à Comète et 2 fois sur 3 à Turbo ; il passe maintenant à chaque fois (`Flipper.commande` dans `src/02_physics.js`, `Input.instant` dans `src/09_input.js`, `test/instant.js`).
- **Pouvoir du Bandit.** Pendant **Plein midi**, un tir qui passe à moins de 7° d'une entrée y est ramené, et la ligne de visée le montre : à Far West, 48, 38 et 24 ms au lieu de 16, 10 et 8, soit environ 180, 140 et 90 ms à l'écran avec le ralenti (`redresse`). Hors de ce pouvoir, aucune aide.
- Turbo rapporte davantage depuis que son tunnel est accessible : son objectif monte de 20 %.

## Nouveautés de la bêta 5.3 — « Qui joue ? »

Au départ d'une course, on choisit son héros. **Rien à toucher pendant la partie** : chacun a quelque chose à réussir sur le plateau, qui brille à sa couleur. Assez de réussites, et son pouvoir part tout seul. Continuer à réussir le fait durer. La toute première bille l'offre, pour le découvrir.

| Héros | Ce qui remplit sa jauge | Son pouvoir | Pour l'avoir |
|---|---|---|---|
| L'Astronaute | Les grands tirs : rampes, orbites, trous | **Apesanteur** : la bille vole 5 secondes et ne peut pas se perdre. Taper à gauche ou à droite la fait foncer sur la mire de ce côté, et ce tir rapporte moitié plus | Au départ |
| Le Bandit | Les cibles | **Plein midi** : quand la bille revient sur un flipper, le temps ralentit et une ligne montre où elle va partir ; un tir qui passe à moins de 7° d'une rampe y est ramené. Dans le mille, points ×3, puis ×4, ×5… Trois tirs, et ceux qui réussissent ne sont pas décomptés (six au plus) | Au départ |
| La Faucheuse | Les âmes qui flottent : passer dedans | **Sursis** : une vie d'avance. La dernière bille tombe, elle la repose sur un flipper. Dans une même manche, chaque vie demande deux âmes de plus que la précédente | Au départ |
| Le Clown | Les rebonds sur les bumpers et les slings | **Jonglage** : une bille de plus pendant 10 secondes, points doublés, aucune ne se perd. Chaque rebond fait durer le numéro | Lancer le multibille du Carrousel |
| Le Fantôme | Les lettres du plateau | **Possession** : on pilote la bille 6 secondes (gauche, droite, les deux pour monter). Elle passe au travers des bumpers et des cibles, et tout compte triple | Lancer le multibille du Donjon |
| Le DJ | Des éléments différents : chacun ajoute un son | **Basses à fond** : pendant 8 secondes, chaque battement de la musique envoie une onde qui tape tout autour de la bille | Trouver un plateau caché |

### Combiner avec les reliques

Chaque héros a sa famille. La boutique en propose plus souvent, et montre sur la carte ce que l'achat lui apporte.

| Héros | Famille | Chaque relique | À trois, le pouvoir devient SUPER |
|---|---|---|---|
| L'Astronaute | Gravité | +0,5 s de vol | points ×3 quand tu la lances, ×1,5 sinon |
| Le Bandit | Fortune | +1 tir | tirs réussis ×5 |
| La Faucheuse | Gardien | 1 âme de moins à trouver | deux vies d'avance |
| Le Clown | Fournaise | +1,5 s de jonglage | deux billes de plus et points ×4 |
| Le Fantôme | Constellation | +1,5 s de pilotage | points ×5 |
| Le DJ | Trajectoire | +1,5 s de basses | ondes bien plus larges |

### Chez lui

Chaque héros a son plateau. Là, la jauge pleine lance **son événement** : le pouvoir reste à fond, aucune bille ne se perd, et il y a quelque chose à attraper avant la fin du temps. Raté : remplir de nouveau la jauge pour réessayer. Réussi : un quart de l'objectif en points, et un **trophée** gardé jusqu'à la fin de la course.

| Héros | Plateau | Événement | Trophée |
|---|---|---|---|
| L'Astronaute | Station Zéro | *Sortie dans l'espace* : 10 satellites à attraper en fonçant dessus | Casque d'or : chaque bille commence en apesanteur |
| Le Bandit | Far West | *Le duel de midi* : toucher 6 fois le hors-la-loi, qui tire s'il en a le temps | Étoile de shérif : midi sonne au début de chaque bille |
| La Faucheuse | Manoir | *La ronde de minuit* : 8 âmes à attraper | Faux d'or : une vie d'avance au début de chaque manche |
| Le Clown | Carrousel | *Lâcher de ballons* : 30 ballons à crever | Nez d'or : un numéro au début de chaque manche |
| Le Fantôme | Donjon | *Les clés du donjon* : 10 clés à ramasser | Clé d'or : on pilote au début de chaque bille |
| Le DJ | Champ de force | *Le grand concert* : 8 projecteurs à allumer | Disque d'or : les basses partent au début de chaque manche |

- La route passe une fois par chez lui, même si c'est le plateau d'un monde plus lointain : à la première, à la deuxième ou à la quatrième manche, au sort. La toute première fois avec un héros, c'est dès la première route. On peut toujours prendre l'autre.
- Un trophée gagné dore pour de bon le portrait du héros, dans l'écran de choix et le codex.

### À savoir

- Un héros à débloquer n'est qu'une silhouette, avec un indice. Quand il arrive, il s'annonce en pleine partie, puis sur l'écran de fin de manche.
- La jauge se garde d'une manche à l'autre, et elle est dans la sauvegarde. Bille au lanceur ou dans un trou : le pouvoir attend qu'elle ressorte.
- Les héros remplacent les trois « noyaux » de départ (Comète, Pulsar, Quasar), qui n'étaient que des bonus. Une course commencée avant la 5.3 se termine comme avant, sans pouvoir.
- En partie libre, pas de pouvoir jusqu'à la 5.5 ; depuis la 5.6, on y choisit son héros.
- **Aperçu privé** : assemblé avec `ESSAI = True` dans `build.py`, il ajoute trois réglages d'essai sous le choix du héros (*Tout ouvrir*, *Première partie*, *Commencer sur son plateau*, *Jauge rapide*) et garde les scores sur l'appareil. `ESSAI = False` pour la mise en ligne.

### Top scores : les trois premiers

- La liste des plateaux montre les **trois premiers joueurs** de chacun, et ta place si tu es plus bas. L'afficheur de l'accueil les fait défiler aussi.
- Un tableau garde ses cinq meilleurs scores, comme sur un vrai flipper : une seule personne peut les tenir tous. Les joueurs suivants sont alors nommés juste dessous, pour en voir toujours au moins trois.
- Le classement partagé renvoie dix lignes par plateau ; quand elles sont pleines, le jeu demande en plus le meilleur score de chacun (`synchroJoueurs` dans `src/06c_tops.js`), et personne ne reste caché.

### Équilibre, mesuré par simulation

Un robot joue des courses complètes avec chaque héros (seize pour un joueur moyen, vingt-quatre pour un occasionnel), en passant chez lui dès que la route le propose (`test/pouvoirs_courses.js`). Manches gagnées, sur neuf, et part des courses finies :

| | Joueur moyen | Joueur occasionnel |
|---|---|---|
| Sans héros | 5,1 · 25 % | 1,8 · 0 % |
| Astronaute | 7,1 · 56 % | 4,5 · 13 % |
| Bandit | 7,3 · 50 % | 5,5 · 25 % |
| Faucheuse | 7,5 · 63 % | 4,2 · 4 % |
| Clown | 8,2 · 81 % | 3,9 · 4 % |
| Fantôme | 7,6 · 63 % | 5,1 · 21 % |
| DJ | 7,3 · 63 % | 4,2 · 13 % |

Pour garder du défi, les objectifs montent avec un héros : ×1,1 dans le premier monde, ×1,3 dans le deuxième, ×1,5 dans le troisième, un peu plus pour l'Astronaute, la Faucheuse et le Clown. Ils montent moins que les pouvoirs : un héros aide à voir le bout d'une course. Un événement se réussit, selon le héros et l'adresse, dans la moitié à la totalité des essais (`test/fetes.js`), et on peut réessayer tant que la manche dure. Les réglages sont dans `src/05e_joueurs.js` : longueur des jauges (`D.SEUILS`), objectifs (`D.CIBLE_HEROS`, `cible`), durées et multiplicateurs dans chaque fiche.

## Nouveautés v5.2.1 — « Des flippers qui répondent à chaque appui »

### Flippers : la cause du blocage
Un flipper, gauche ou droit, restait parfois en bas sous le pouce, surtout quand les deux pouces jouaient en même temps. Cela venait de la façon dont l'iPhone et l'iPad annoncent les touchers : quand un pouce se pose pendant que l'autre bouge un peu ou se lève, un seul des deux gestes est signalé à la page, et l'appui n'arrivait jamais au jeu.

- Le jeu regarde maintenant la liste des doigts posés à chaque signal, quel qu'il soit : un appui oublié est rattrapé aussitôt.
- Une tape plus brève qu'une image, ou reçue en retard, donne quand même un vrai battement de flipper.
- Un pouce resté posé garde son flipper levé quand une nouvelle bille part.
- **Réglages → Flippers** montre combien d'appuis l'appareil avait oubliés et que le jeu a rattrapés.
- Rejoué par simulation (`test/doigts_ios.py`) : 18 à 29 % d'appuis perdus avant selon la façon de jouer, aucun maintenant. Une bille ne peut pas retenir un flipper : vérifié avec 98 000 appuis, bille posée partout autour, sur 14 plateaux.

### Aussi
- **Musique d'accueil** : *Néon*, synthwave, faite avec les mêmes synthés que les plateaux (`tools/audio/accueil.py`). L'ancienne, disco, ne ressemblait pas au reste du jeu.
- **Manoir** : la bille ne peut plus se poser entre la porte ouverte de la bibliothèque et le bout du flipper du grenier.
- **Bille qui tourne en rond** sans revenir aux flippers (très rare) : ses rebonds dévient après 12 secondes, elle est poussée après 24.

## Nouveautés v5.2 — « Cinq scores à battre »

### Des scores comme sur un vrai flipper
- En arrivant sur un plateau, on voit ses **cinq meilleurs scores**. Dès qu'un score entre dans les cinq, le jeu demande de signer : **à chaque fois, et pour chaque plateau**. Les dernières initiales utilisées sont déjà posées : une touche suffit, ou on les change (celles des autres joueurs de l'appareil sont proposées).
- La même personne peut tenir plusieurs places. Un score battu descend d'un rang, le sixième sort du tableau.
- L'entrée dans les cinq et le top score sont annoncés en jeu. À la fin de la manche : la place obtenue, ou les points qui manquaient.
- Tout reste en mémoire sur l'appareil et, avec une connexion, dans le classement partagé. Les scores déjà signés sont repris.
- Des **scores d'usine** attendent maintenant aussi en course, à la mesure de ce que rapporte chaque machine.

### Plateaux cachés : on les découvre, on ne les choisit plus
- Aucun plateau caché n'est plus proposé sur la carte, et leurs noms n'apparaissent nulle part tant qu'on n'y est pas allé : le Codex et les top scores n'en donnent que le nombre.
- Chaque machine a un endroit qui **sonne creux** quand la bille le touche. Des **flèches violettes** s'allument alors l'une après l'autre : deux ou trois tirs à réussir dans l'ordre, sur la même bille, avec 18 secondes pour chacun.
- Le passage s'ouvre pendant une demi-minute. Il n'aspire plus la bille : il faut tirer dedans.
- La bille **tombe tout de suite** sous la machine, et la manche continue en bas : même score, mêmes billes, même objectif, et un trésor à gagner en y marquant assez de points.
- Pendant une manche de boss, le passage mène à un **boss secret**.
- Mesuré par simulation (`test/passages.js`) : sans le chercher, un joueur occasionnel tombe dedans dans 6 % des manches environ ; un bon joueur, dans 18 %.
- Les points faits en haut comptent pour le tableau du haut ; ceux du bas, pour celui du plateau caché.

### Page d'accueil
- Refaite comme le fronton d'un flipper : la bille-comète, une enseigne à ampoules qui courent, la soucoupe et sa vache, et tous les personnages des plateaux. Tout est dessiné pour le jeu, et la composition s'adapte à l'iPad et à l'iPhone, debout ou couchés.
- Un afficheur à points fait défiler les top scores au-dessus des boutons.

### Musique d'accueil (remplacée par *Néon* en v5.2.1)
- Un vrai thème, écrit pour le jeu et dans l'esprit disco-funk des flippers des années 70 : cuivres, cordes, chœur, basse, guitare, clavinet, piano électrique, vibraphone, batterie, et la mélodie au synthétiseur. 52 mesures à 116 à la noire, le dernier refrain monte d'un ton, et la boucle est sans couture. 

### Manoir : le flipper du grenier
- En sortant du monte-plats, la bille ne touchait que la pointe du flipper. Le plancher du grenier est maintenant un petit toboggan : la bille saute sur le **milieu du flipper** et y reste jouable près d'une demi-seconde (mesuré : 0,4 s, contre 0,05 s avant). Un coussin l'amortit au fond.
- Flipper tenu levé, on peut parfois la **bloquer**, puis viser : tôt, la lucarne ; plus tard, les malles.

### Musiques plus variées
- Les sept plus répétitives ont une deuxième partie et un retour varié : la boutique, les boss Le Colosse, La Pesanteur, L'Avare, Le Dévoreur, L'Éclipse, et Sous le plateau. Même début, même tempo, mêmes instruments ; leurs boucles durent maintenant une minute et demie à deux minutes. Les autres n'ont pas changé.

### Plein écran, icône, progression à emporter
- Dans un navigateur, un bouton **plein écran** (accueil, pause, réglages) cache la barre d'adresse sur Android et sur ordinateur. L'iPhone et l'iPad ne le permettent pas à un jeu dans une page : le bouton montre comment l'installer sur l'écran d'accueil, où il prend tout l'écran.
- **Nouvelle icône**, et écran de lancement assorti. iPhone et iPad gardent l'icône du jour de l'installation : pour avoir la nouvelle, il faut ajouter le jeu de nouveau à l'écran d'accueil (marche à suivre plus haut).
- **Réglages → Ma progression** : *Copier*, puis *Coller* sur un autre appareil ou dans le jeu réinstallé. Tout suit : déblocages, plateaux cachés, course en cours, scores, réglages. La progression remplacée est mise de côté.

## Nouveautés v5.1 — « Top scores » : la partie libre et un classement entre copains

### Partie libre
- Choisis un plateau et joue **trois billes**, sans boutique ni relique, à la même vitesse pour tous : tout le monde est **à égalité**.
- Pas d'objectif : on remonte le tableau, adversaire par adversaire. Le bandeau montre le prochain à battre, chaque dépassement est annoncé en jeu.
- Les onze machines sont ouvertes ; un dessous s'ouvre une fois visité pendant une course. Les éclats ✦ gagnés en jeu valent ici 500 points chacun.
- La course en cours n'est jamais touchée.

### Un tableau par plateau, comme sur un vrai flipper
- On signe de **trois initiales**, et le tableau s'affiche en points lumineux. (v5.1 : un score par personne, dix places. Depuis la v5.2 : les cinq meilleurs scores, avec signature à chaque entrée.)
- **Deux tableaux par plateau** : partie libre, et en course (avec ta machine améliorée). Tes anciens records de course y sont repris.
- Cinq **scores d'usine** attendent sur chaque plateau, à la mesure de ce que rapporte la machine.
- Les meilleurs scores défilent à l'écran titre ; en jeu, dépasser le top score est annoncé.

### Entre copains
- Le classement est **partagé** : tous ceux qui ont le jeu voient les mêmes tableaux.
- « MAX est passé devant toi » s'affiche à l'ouverture, avec un bouton **Revanche**. **Défier un copain** et **Inviter un copain** envoient le lien du jeu par la messagerie de ton choix.
- Plusieurs joueurs sur le même appareil : chacun signe son score, les initiales déjà utilisées sont proposées sous le clavier.
- **Sans connexion**, tout marche : les scores attendent sur l'appareil et partent plus tard.
- Le serveur ne reçoit que le plateau, les trois initiales, le score et sa date. Ni compte, ni nom, ni adresse électronique.
- La copie du jeu publiée chez Claude (artefact) garde les scores sur l'appareil : elle n'a pas le droit de joindre le serveur.

## Nouveautés v5.0 — « Les dessous » : onze machines cachées, une boutique qui se comprend

### Un dessous différent sous chaque machine
Le passage secret menait toujours au même endroit. Chacune des onze machines a maintenant son entrée, à un endroit bien à elle, et son dessous : un plateau à part, avec son tracé, son décor, ses jouets, ses règles et son **trésor**, gagné avec la manche et gardé toute la course.

| Machine | L'entrée | Le dessous | Ce qu'on y trouve | Trésor |
|---|---|---|---|---|
| **Comète** | La planète qui se fend | **Sous le plateau** | Came géante, tapis roulants, rouleaux de compteur | Pièces de rechange : tes deux éléments les plus forts +1 niveau |
| **Carrousel** | La bouche du clown | **L'Orgue** | Orgue de foire : les soufflets donnent de l'air, le carton perforé hisse la bille dans les tuyaux, chacun joue sa note | Rouleau de tickets : +1 emplacement de charme, emplacements remplis |
| **Turbo** | Une plaque d'égout | **Le Garage** | Quatre pistons en cadence, boîte de vitesses à quatre grilles, flaque d'huile | Moteur gonflé : rampe, orbites et spinner +1 niveau |
| **Manoir** | L'horloge | **La Crypte** | Trois cercueils qui se renvoient la bille, tombeau entre les colonnes | Seconde vie : +1 bille à chaque manche |
| **Tourbillon** | Le siphon sous la pieuvre | **La Fosse** | L'eau porte la bille, courants, palourde géante qui s'ouvre quelques secondes | Perle : bille rendue pendant 8 s de plus |
| **Vaisseau-mère** | Une plaque dans la ville | **Le Labo** | Rayon tracteur qui hisse la bille, bras robot, quatre spécimens à libérer | Spécimen : une relique rare |
| **Donjon** | Une trappe en bois | **Les Oubliettes** | Balancier qui fauche la bille, quatre cellules, puits | Clef : +1 emplacement de relique |
| **Far West** | La roche fendue, près de la mine | **La Mine** | Rochers à briser, dynamite, wagonnet d'or | Pépite : +15 ✦ |
| **Singularité** | Le disque du soleil | **Temple de la Lune** | La lune traverse le ciel (pleine, elle vaut double), deux miroirs, chambre sous la pyramide | Pierre de lune : +1 au multiplicateur de départ |
| **Champ de force** | Le lecteur de cassettes | **Face B** | Deux bobines qui font tourner la bille, tête de lecture, égaliseur | Mixtape : tous tes points +20 % |
| **Station Zéro** | La navette de service | **Réacteur** | Anneau qui tourne autour du cœur : viser la brèche, faire monter la température | Cellule d'énergie : tous tes éléments +1 niveau |

- Une entrée est un repère du décor. (En v5.0 et v5.1, elle s'ouvrait toute seule au bout de quelques passages, aspirait la bille, et le plateau caché était proposé sur la carte. Depuis la v5.2, il faut la déverrouiller et tirer dedans, voir plus haut.)
- Chaque dessous a son multibille et son extra ball, sa musique ou celle de la machine du dessus, entendue à travers le plancher : elle s'éclaircit quand on approche de l'objectif.
- Le Codex compte les passages et garde les dessous déjà visités, avec leur trésor.

### Un boss secret par monde
On les rencontre en prenant le passage pendant une manche de boss (depuis la v5.2 ; avant, sur la carte). **Court-Jus** (monde 1) inverse les flippers ; **La Fileuse** (monde 2) tend deux toiles qui freinent la bille, à déchirer en la lançant fort ; **Tic-Tac** (monde 3), le réveil fou, ne craint les coups que les yeux ouverts, et accélère tout quand il s'emballe. À la dernière manche, le battre donne une **fin secrète**, notée au Codex (trois à trouver).

### Boutique : comprendre ce qu'on achète
- Chaque achat montre **ses chiffres avant → après** : vert et ▲ quand c'est mieux, rouge et ▼ quand on y perd.
- Une **image** montre où il agit, une étiquette dit ce qu'il fait monter : points, bonus, multiplicateur, protection, multibille ou éclats. Mêmes mots et mêmes couleurs dans tout le jeu.
- Une **jauge de 0 à 5** et un gain estimé : ce que l'achat aurait rapporté sur tes dernières manches, calculé avec ta façon de jouer.
- **Ta machine** résume ce que tu as construit ; « Comment tu marques » l'explique en trois images.
- Le « flux » s'appelle maintenant le **bonus** : la réserve de la bille, remplie à chaque touche, puis multipliée et versée au score quand la bille est perdue. En jeu, l'afficheur montre bonus × multiplicateur = ce que la bille vaut.

### Aussi
- 12 musiques et une soixantaine de sons nouveaux.
- Une bille posée dans l'encoche d'une cible abattue est relâchée aussitôt.
- Une petite saccade corrigée : quand le multiplicateur montait à un chiffre à virgule (×2,5), le son du multiplicateur faisait sauter une image. Le défaut existait dans les versions précédentes. Un son ne peut plus interrompre la partie.

## Nouveautés v4.0 — cinq machines des années 80 et 90, passages secrets, flippers sûrs

Les six premières tables partageaient un même squelette : une arche, trois bumpers, une rampe. Les nouvelles ont chacune le leur, un gros jouet mécanique et un tir que les autres n'ont pas. Le bas du plateau (flippers, slings, couloirs) reste commun, et la physique des anciennes tables est inchangée, à deux petits murs près (plus bas).

| Table | Monde | Époque | Ce qu'elle a d'unique |
|---|---|---|---|
| **Turbo** | 1 | Années 80 | Anneau accélérateur où la bille prend de la vitesse, péage à quatre voies, radar, tunnel, 3 rampes |
| **Manoir** | 1 | Années 90 | Horreur. Grenier fermé avec son flipper, monte-plats, bibliothèque qui pivote sur une pièce secrète, horloge qui avance vers minuit |
| **Donjon** | 2 | Années 90 | Pont-levis à enfoncer, catapulte à jauge que l'on tire d'un flipper, dragon qui avale la bille et la recrache |
| **Far West** | 2 | Années 90 | Ni orbites ni couloirs : une rue, un fer à cheval, trois bandits qui surgissent, un revolver qui tire la bille, un train, une mine sous le plancher |
| **Station Zéro** | 3 | Années 80 | Espace. Un hublot sous lequel la bille tombe vers le haut, avec deux flippers à l'envers et cinq panneaux à allumer |

Une course montre d'abord les machines pas encore vues, et la première route de chaque monde en propose toujours une nouvelle.

| Table | Multibille | Extra ball |
|---|---|---|
| **Turbo** | Les 3 feux ou le mot VITE donnent le feu vert ; une rampe vers l'anneau lance 3 billes en course | Trois passages au radar à plus de 200 km/h, puis la station-service |
| **Manoir** | Tourniquet, rampes, BOUH et armures font avancer l'horloge ; à minuit, la pièce secrète libère 3 billes | Les 3 malles du grenier, puis la lucarne |
| **Donjon** | Enfoncer la porte, puis prendre le trône : 3 billes | Nourrir le dragon deux fois, puis aller chercher l'œuf au flipper ou à la catapulte |
| **Far West** | 4 bandits (6, puis 8), puis le saloon ou le fer à cheval | Toucher le train 2 fois |
| **Station Zéro** | 4 panneaux allumés sous la vitre (5 ensuite) : décompression, 3 billes | 3 tours d'orbite, puis le sas |
| **Sous le plateau** | Un fusible gagné (relais, timbres ou TILT), puis la boîte | Trois symboles pareils sur les rouleaux |

Sur ces machines, un trou allumé attire la bille qui passe tout près, comme les aimants des flippers d'époque ; des cercles dorés le signalent.

### Passages secrets
*(Version d'origine. Les règles actuelles sont dans les nouveautés de la v5.2.)*

Chaque machine a un mur fêlé. Deux à six coups au même endroit l'ouvrent ; la bille qui y entre découvre un passage :

- au choix de route suivant, une troisième carte apparaît : la **voie secrète**, vers une table qu'aucune route ne propose, **Sous le plateau** (came géante, tapis roulants, rouleaux de compteur) ;
- juste avant un boss, on choisit son adversaire : le boss prévu, ou **Court-Jus**, le lutin des relais. Trois ampoules sortent, une seule est allumée, et son attaque inverse gauche et droite pendant 4 s. Il paie mieux (reliques plus rares, +4 ✦).

Le Codex compte les passages trouvés et donne un indice pour les autres. En jouant sans le chercher, une manche sur quatre environ en trouve un.

### Flippers qui se bloquaient
Signalé en appuyant sur les deux flippers en même temps. Quatre causes traitées, contrôlées par `test/doigts.py` :

- le choc de deux pouces comptait comme une secousse de la tablette ; répété, il finissait en TILT, qui coupe les flippers. Il est maintenant reconnu et ignoré ;
- Safari oublie parfois la fin d'un toucher quand deux doigts tapent ensemble : la liste des doigts posés fait désormais foi à chaque événement ;
- un doigt « fantôme » resté dans cette liste ne bloque plus son flipper : le nouvel appui le remplace ;
- pendant un multibille, un pouce qui glissait vers le bas était pris pour la tirette du lanceur.

### Aussi
- Sauvegarde de bille : 12 s au lancement (15 s avant).
- 7 musiques et une quarantaine de sons pour les nouvelles machines et Court-Jus.
- Deux endroits où une bille pouvait se poser quelques secondes (Carrousel, Vaisseau-mère) sont fermés.
- Le bouton « C'est parti » reste visible sur un iPad en paysage, même quand la présentation est longue.
- La mise à jour ne garde plus les images en double sur l'appareil.
- Difficulté comparable : 60 courses simulées, joueur moyen, 5,7 manches jouées par course (6,1 en v3.0) et 15 % de courses terminées (17 %). La manche médiane passe de 131 à 110 s : sauvegarde de bille plus courte, machines plus vives.

## Nouveautés v3.0 — six machines, des boss en figurines, un multibille et une extra ball par plateau

Les tables n'avaient pas la même disposition, mais elles se ressemblaient : même nébuleuse, mêmes bumpers, mêmes rails. Chacune est maintenant une machine à part, illustrée comme un vrai flipper, avec son époque et son afficheur de score.

| Table | Univers | Afficheur | Ce qui vit sur le plateau |
|---|---|---|---|
| **Comète** | Espace rétro, années 70 | Chiffres à segments | Spirale op art autour du trou noir, fusée et son chien astronaute qui décollent pour de bon |
| **Carrousel** | Fête foraine, années 60 | Rouleaux | Manège dont les chevaux tournent, grande roue, soucoupes à cloche de verre, clown qui suit la bille des yeux |
| **Tourbillon** | Abysses, années 90 | Matrice de points | Pieuvre géante dont l'œil est le trou central, roues de courant, sous-marin à hublots |
| **Vaisseau-mère** | Invasion façon bande dessinée, années 90 | Matrice de points | Soucoupe géante, rayon tracteur, vache enlevée, ville en panique |
| **Singularité** | Temple du Soleil, années 90 | Matrice de points | Disque ailé, Anubis dont les yeux s'allument, quatre sceaux, scarabée |
| **Champ de force** | Néon, chrome et soleil rayé, années 80 | Alphanumérique | Boule à plasma, robot radiocassette, créature en cuve, aiguille qui pointe le multiplicateur |

- Chaque table a ses bumpers, ses rails, ses flippers, ses plastiques, son titre dessiné et son mot du haut : NOVA, ROUE, ONDE, OVNI, ANKH, VOLT.
- Le motif autour de la table et les couleurs de l'interface suivent l'univers ; les écrans de route montrent une vraie photo de la table.
- La bille a un cerne et reste visible quand elle passe sous une rampe.
- Murs, rampes, flippers et capteurs sont ceux de la v2.1, comparés un par un ; seule nouveauté physique, la cloche des soucoupes du Carrousel.

### Multibilles et extra balls
Chaque plateau a les siens. Les règles sont écrites avant la manche et dans la pause.

| Table | Multibille | Extra ball |
|---|---|---|
| **Comète** | Rampe, mot NOVA ou 4 cibles : 3, 2, 1… la fusée part et largue 2 billes (le compte repart ensuite de 5, puis de 7) | NOVA trois fois : une comète d'or tourne en haut du plateau, il faut la toucher |
| **Carrousel** | Une soucoupe garde la bille sous cloche ; puis l'autre soucoupe, le moyeu ou le mot ROUE : 3 billes et flippers rapprochés | Les 4 cibles deux fois : SPECIAL s'allume dans un couloir du bord et change de côté à chaque sling |
| **Tourbillon** | Une rampe ouvre l'œil (deux la fois d'après), le mot ONDE l'entrouvre 15 s ; tir dans l'œil : le kraken recrache 3 billes | Les 3 cibles allument un hublot du sous-marin ; trois hublots |
| **Vaisseau-mère** | Bouclier détruit (tout coup compte) : le rayon aspire la bille et la captive s'évade, 3 billes | OVNI deux fois : la vache s'envole, il faut toucher la soucoupe avant qu'elle arrive à bord |
| **Singularité** | 2 rampes, orbite et trou de ver : 4 sceaux, 4 billes (chaque sceau demande ensuite un coup de plus) | Les 3 cibles du pont et les 4 autres ouvrent les deux yeux, puis trou de ver |
| **Champ de force** | 3 cibles ou le mot VOLT allument l'aimant : il jette la bille dans la cuve, qui en rend 3 | 5 billes dans le trou du haut de la cuve, à l'aide des aimants |

- **Pendant le multibille**, chaque flèche allumée vaut un jackpot ; toutes prises, le trou central donne le super jackpot. Le mot du haut fait monter la valeur, les cibles tombantes ajoutent une bille. Chaque bille ajoutée a sa couleur ; jamais plus de 8 billes en jeu.
- **Extra ball** : la lampe EXTRA BALL clignote quand elle est à prendre, reste allumée quand elle est gagnée. La bille en plus est dorée. La troisième étoile en donne une aussi (c'était la deuxième en v2.1).

Fréquence mesurée sur des courses simulées : un multibille dans trois manches sur cinq pour un joueur occasionnel, dans presque trois sur quatre pour un joueur moyen (1 à 2 % en v2.1) ; l'extra ball du plateau gagnée une manche sur quatre à une sur deux, en plus de celle de la troisième étoile (0 à 1 % en v2.1).

### Boss en figurines
Des trappes s'ouvrent **en haut et sur les côtés** ; plus rien n'occupe l'axe des flippers, et chaque coup renvoie la bille vers un flipper. Un coup direct retire une part fixe de la vie du boss (4 à 9 %), le reste des points l'entame aussi.

| Boss | Comment il se bat | Comment le battre |
|---|---|---|
| Le Colosse | Deux poings sur les côtés, séisme | Briser les deux poings : la tête sort en haut, dégâts ×2 |
| La Pesanteur | Planète qui grossit puis écrase la table | La frapper la fait rétrécir et retarde l'attaque |
| L'Avare | Surgit d'une trappe à l'autre et vole le flux | Le toucher avant le vol, ou après pour reprendre le butin |
| La Tempête | Souffle depuis son côté | La toucher coupe le vent |
| L'Éclipse | Éteint la table | La trouver dans le noir : dégâts ×2 |
| Le Dévoreur | Ouvre la gueule et aspire | Le frapper gueule fermée ; gueule ouverte, il avale la bille et la recrache par une autre trappe |
| L'Astre mort | Trois phases : mains, puits de gravité, tout à la fois | Briser les mains, puis viser le crâne |

### Dégager le milieu
Astéroïde, satellites, amas et portail ont quitté l'axe des flippers pour un côté de la table, et sont redessinés pour ressortir sur tous les décors.

Mesures sur des combats simulés, joueur moyen, 24 combats par boss et par table (v2.1 → v3.0) : billes perdues dans les deux secondes après un coup au boss, 25 % → 15 % en moyenne ; combats gagnés, 70 % → 80 %. Le Dévoreur, presque imbattable en v2.1 (17 à 46 %), passe à 58 à 71 %.

### Durée et difficulté
Les objectifs ont été relevés pour tenir compte des multibilles. Courses simulées, mêmes tirages (v2.1 → v3.0) :

| Joueur simulé | Manche gagnée, durée médiane | Manches gagnées par course |
|---|---|---|
| Réflexes parfaits (40 courses) | 145 → 243 s | 7,5 → 8,3 |
| Moyen, 15 % de gestes manqués (120 courses) | 117 → 156 s | 5,0 → 5,7 |
| Occasionnel, 30 % de gestes manqués (120 courses) | 97 → 103 s | 3,3 → 3,2 |

Un joueur moyen va donc plus souvent au bout de la course qu'en v2.1 (27 % des courses au lieu de 4 %) ; les niveaux d'ascension restent là pour corser.

## Nouveautés v2.1 — des manches qui durent

Avant, la manche s'arrêtait dès l'objectif atteint : 52 secondes en médiane, et 43 % des billes offertes n'étaient jamais jouées. Une manche gagnée dure maintenant deux à trois fois plus longtemps, à difficulté égale pour un joueur moyen ou occasionnel (mesures plus bas).

- **Toutes les billes se jouent.** L'objectif gagne la manche, mais ne l'arrête plus. Le bouton **Terminer** (deux touches) permet de passer à la suite plus tôt.
- **Étoiles.** L'objectif donne la première ; chaque étoile suivante demande le double du score et rapporte 2 ✦. La deuxième offre une **bille supplémentaire**. La musique monte d'un cran après chaque étoile.
- **Billes plus longues.** La sauvegarde de bille passe de 10 à 15 s.
- **Secouer la tablette.** Un coup sec à l'iPad bouscule la table et dévie la bille, dans le sens du coup ; trop de coups à la suite, c'est le TILT. Force réglable dans les Réglages (Non, Léger, Normal, Fort), avec un essai en direct. iPadOS demande l'accès aux mouvements et peut reposer la question à chaque ouverture. Le glissement rapide vers le haut marche toujours.
- **Boss.** Le jeu ne coupe plus la partie à sa défaite : la table est libérée, les points comptent double et les billes restantes se jouent.
- **Records par table**, affichés avant la manche, à la fin et dans le Codex ; score final qui défile avec ses étoiles.
- **Manche interrompue** (app fermée par iPadOS, batterie) : elle reprend au début de la bille en cours, score compris.
- **Équilibrage** : objectifs relevés pour tenir compte des billes plus longues ; les billes non jouées et le dépassement ne rapportent plus d'éclats, les étoiles les remplacent. Midas et Pulsar ajustés, Supernova limitée à six billes en jeu.

Bugs corrigés : bille coincée entre un bumper et le haut de la table, qui rebondissait sans fin et marquait toute seule ; réaction en chaîne de Supernova (plus de cent billes en jeu dans un cas extrême) ; sauvegarde de bille qui ne s'arrêtait plus quand une bille sauvée retombait dans le lanceur ; bille oubliée dans le lanceur pendant un multibille.

Mesures sur des courses simulées (v2.0.1 → v2.1) :

| Joueur simulé | Manche gagnée, durée médiane | Manches gagnées par course |
|---|---|---|
| Réflexes parfaits | 52 → 148 s | 6,0 → 7,2 |
| Moyen (15 % de gestes manqués) | 52 → 116 s | 4,9 → 4,8 |
| Occasionnel (30 % de gestes manqués) | 47 → 99 s | 3,2 → 3,2 |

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
- Les musiques se chargent à la demande ; en attendant, celle d'avant continue ; un thème introuvable est remplacé par celui de Comète.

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

- **Bonus × multiplicateur** : chaque touche remplit le *bonus* de la bille ; quand elle est perdue, bonus × multiplicateur s'ajoute au score. Le **mot** de la table (NOVA, ROUE, VITE, BOUH, DUEL… ; les flippers décalent les lettres allumées) augmente le multiplicateur ; la rampe et les boucles allument une lettre.
- **Multibille** : une recette par plateau (tableaux plus haut). Chaque flèche allumée vaut un jackpot ; toutes prises, le trou central donne le super jackpot. 3 billes, 4 sur Singularité.
- **Extra ball** : un exploit par plateau, une fois par manche, et une autre à la troisième étoile.
- **Combos** : rampe, orbites et trou noir enchaînés en moins de 4 s.
- **Manche** : 3 billes, toutes jouées. Objectif = première étoile et manche gagnée ; étoiles suivantes à ×2, ×4, ×8… de l'objectif (+2 ✦ chacune, et une extra ball pour la troisième).
- **Sauvegarde de bille** de 8 s au lancement, **kickback** à gauche (cibles fixes), **skill shot** sur la lettre clignotante.
- **Économie** : éclats ✦ gagnés en fin de manche (étoiles, défi, intérêts).
- **Scores** : cinq par plateau, en partie libre et en course ; on signe chaque score qui entre dans les cinq.
- **Passage secret** : l'endroit qui sonne creux, puis les flèches violettes, puis tirer dedans.
- **Contenu** : 76 reliques en 6 familles et 5 raretés, 24 butins de boss, 16 traits d'éléments, 6 phénomènes, 6 missions, 22 tables dont 11 secrètes, 11 passages secrets et 11 trésors, 10 boss en figurines dont 3 secrets, 11 anomalies, 10 charmes, 13 défis, 11 héros à pouvoirs dont 8 à débloquer, avec chacun un événement et un trophée, 6 niveaux d'ascension.

## Technique

- `index.html` (HTML + CSS + JavaScript, ~1,1 Mo) et un dossier `assets` (~71 Mo : illustrations, jouets, figurines et motifs en WebP, 34 musiques et 10 banques de sons en MP3 ; 20 Mo préchargés, le reste à la première écoute), sans dépendance externe.
- Physique 2D maison : pas fixe de 1 ms (1 000 Hz), flippers dynamiques (inertie finie, cône arrondi), restitution dépendante de la vitesse d'impact, rampes sur des couches dédiées (tracé « tortue » générique), pente de la table calibrée à partir des valeurs réelles (inclinaison ~6,5°, bille 27 mm).
- Rendu Canvas 2D (`src/07_render.js`) : une couche fixe par table, mise en cache et posée pixel pour pixel, puis uniquement ce qui bouge en sprites pré-rendus ; canevas limité à la table ; secousse et assombrissement en CSS ; qualité adaptative sans reconstruction (réglage Auto).
- Audio : musiques et sons de boss rendus hors ligne (synthèse Python numpy/scipy, encodage MP3), bouclage sans couture, chargement à la demande ; effets synthétisés en direct (Web Audio) et accordés à la piste en cours.
- Sauvegarde locale (localStorage) : progression, records par table, réglages, top scores et course en cours (reprise entre les manches, ou au début de la bille en cours).
- Top scores : règles, tableaux et échanges dans `src/06c_tops.js`, écrans dans `src/08f_tops.js`, tableau en points lumineux `CM.Panneau` dans `src/08d_afficheurs.js`. Le classement partagé passe par un petit serveur Cloudflare Workers avec une base D1 (`serveur/scores.js`, `schema.sql`, `migration-v2.sql` pour passer de la 5.1 à la 5.2, réglages `wrangler.jsonc`), dont l'adresse est la constante `SCORES` de `build.py`. Le serveur sert en même temps les jeux 5.1 (un score par personne) et 5.2 (cinq scores par plateau). Vide, chaque appareil garde ses scores.
- Mise à jour : `build.py` calcule l'empreinte de la version et l'écrit dans `version.json` et dans la page ; le jeu les compare à chaque ouverture (`checkUpdate` dans `src/10_main.js`). Service worker : `src/sw.template.js`.

- Tables décrites par des données (`src/03_table.js` pour Comète et les briques communes, `src/03b_tables.js` pour Tourbillon et Singularité, `src/03c_tables_v2.js` pour Carrousel, Vaisseau-mère et Champ de force, `src/03d_tables_v4.js` pour Turbo et Manoir, `src/03e_tables_v4b.js` pour Donjon, `src/03f_tables_v4c.js` pour Far West et Station Zéro, `src/03g_table_secrete.js` pour Sous le plateau, `src/03h_dessous_w1.js`, `03i_dessous_w2.js` et `03j_dessous_w3.js` pour les dix autres dessous) : ajouter une table = une définition `build(c)` + son entrée dans `D.TABLES_BY_ACT`.
- Héros : fiches, réglages et longueur des jauges plateau par plateau dans `src/05e_joueurs.js` (`D.JOUEURS`, `D.SEUILS`, `D.CIBLE_HEROS`), règles, jauge et pouvoirs dans `src/06d_pouvoirs.js`, événements dans `src/06e_domicile.js`, les cinq héros de la 5.4 dans `src/06f_cinq.js`, effets dans `src/07h_pouvoirs.js`, sons dans `src/01h_sfx_joueurs.js`, écran de choix, médaillon, trophées et déblocages dans `src/12_joueurs.js`. Portraits et objets des événements : `tools/art/planches/joueurs.mjs`, rendus par `tools/art/joueurs.py` (`fete` pour les objets seuls). La ligne du Bandit est calculée avec la vraie physique, dans un monde à part (`G.predire`) ; les ondes du DJ tombent sur l'horloge de la musique (`CM.battement`). Ajouter un héros = une fiche dans `D.JOUEURS`, son pouvoir dans `CM.Pouvoirs`, son événement dans `06e_domicile.js`, un portrait `jo_<id>.webp`, deux cases sur la planche des objets et un son `pv_<id>`.
- Plein écran, guide d'installation et progression à emporter : `src/11_ecran.js`. Icône : `tools/art/icone` (dessin 3D fait avec Blender, puis `compose.py`), déclinée par `make_icons.py`.
- Page d'accueil : `src/08h_accueil.js`, illustrations `tools/art/planches/accueil.mjs` rendues par `tools/art/accueil.py`. Descente sous la machine : `src/08g_descente.js`.
- Univers graphiques : palette et matières dans `src/05c_skins.js`, couches fixes dans `src/07c_render_v2.js`, jouets animés dans `src/07d_univers.js`, `src/07f_univers_v4.js` et `src/07g_univers_dessous.js`. Passages secrets, trésors et boss secrets : `src/04f_secrets.js` (entrée de chaque machine dans `D.SECRETS`, dessous dans `D.DESSOUS`, trésors dans `D.TRESORS`). Boutique : calculs dans `src/06b_fiche.js`, écran dans `src/08e_boutique.js`. Boss : règles dans `src/04c_boss_v3.js`, dessin dans `src/07e_boss_v3.js`, emplacements des trappes dans `E.modPos.figs` de chaque table. Multibilles et extra balls : `src/04d_multibilles.js`, `src/04e_multi_v4.js` et `src/04g_multi_dessous.js` (une recette par table, textes affichés dans `D.REGLES`). Afficheurs de score : `src/08d_afficheurs.js`. Phénomènes : `src/07b_render_ext.js`. Musique : `src/01c_music_v2.js`.
- Illustrations : dessinées en SVG par du code, dans le repère de la table (`tools/art/planches/*.mjs`), puis rendues par Chrome. `python3 tools/art/rendre.py toutes` (tables), `tools/art/jouets.py toutes|boss|commun` (sprites et `src/05d_jouets.js`), `tools/art/fonds.py` (motifs), `tools/art/vignettes.py boss|tables` (portraits et photos des tables, après `build.py`). Polices des titres : `tools/art/polices` (licence OFL). Les générateurs de la v2 (`playfields.py`, `bosses.py`) ne servent plus. Musique et sons : `tools/audio/music.py`, `tools/audio/boss_sfx.py` ; sept musiques enrichies : `tools/audio/variations.py` ; musique d'accueil : `tools/audio/titre.py` (instruments échantillonnés des banques libres MuseScore General et Fluid R3, licence MIT, rendus par FluidSynth, avec les synthétiseurs du projet) pour la 5.2, et `tools/audio/accueil.py` depuis la 5.2.1, avec les synthétiseurs des plateaux.

Les sources (`comete-sources-v5.3.zip`) contiennent les modules (`src/`), le script d'assemblage (`build.py`), le générateur d'icônes et les tests headless : empreinte de la table Comète (`test/table_fingerprint.js`), recherche de poches (`test/pockets.js`), carte des tirs (`test/shotmap.js`), robustesse par table (`test/table_chaos.js`, `test/table_mods.js`), courses complètes (`test/runsim2.js`), parcours navigateur (`test/v2_browser.py`), moteur audio (`test/audio_v2.py`), aperçus (`test/preview.py`, `test/boss_preview.py`).

Tests dans WebKit, le moteur de Safari (`test/wk.py`) : fluidité effet par effet (`test/perf_wk.py`), chaîne d'affichage (`test/pipeline_v201.py`), clignotements image par image (`test/flicker.py`), captures des tables, des effets et des boss (`test/wk_tables.py`, `test/fx_wk.py`). Reprise des courses d'une version à l'autre : `test/upgrade_v2.py`. Mise à jour automatique, 22 contrôles (réseau lent, coupure, serveur en panne, entre deux manches) : `test/update_auto.py`. Manches longues (étoiles, boss, bouton Terminer, reprise) : `test/manches.py` ; durée et difficulté mesurées par simulation : `test/duree.js` ; billes prises au piège : `test/pieges.js` ; bille coincée entre un bumper et le haut : `test/coince.js`. Secousse de la tablette (capteur et accord de l'iPad simulés) : `test/secousse.py`. Plein écran, guide et progression : `test/ecran.py`. Flipper du grenier : `test/grenier.js`. Pouces : `test/doigts.py` (cas d'école), `test/doigts_ios.py` (touchers fondus par l'iPhone et l'iPad). Course complète, du choix du héros à la victoire : `test/course_complete.py`. Héros : `test/joueurs.py` (choix, jauges, six pouvoirs, six événements, trophées, déblocages, onze formats), `test/pouvoirs_robuste.js` (rien ne reste derrière un pouvoir, 22 plateaux), `test/pouvoirs.js` et `test/pouvoirs_courses.js` (équilibre), `test/jauges.js` (rythme des jauges, plateau par plateau), `test/fetes.js` (réussite des événements), `test/chaleur.js` (où passe la bille), `test/perf_pouvoirs.py` (fluidité). Boss : `test/boss_v3.js` (victoires, billes perdues après un coup), `test/boss_poches.js` (billes coincées derrière une figurine), `test/milieu.js` (danger du milieu). Multibilles et extra balls : `test/multibilles.js` (fréquence par table), `test/multi_robuste.js` (reliques, boss, reprise, TILT). Boutique : `test/fiche.js` (les chiffres annoncés sont ceux du jeu), `test/boutique.py` (écrans, cinq appareils). Passages, trésors et fins secrètes : `test/secrets.js`, `test/dessous.py`. Top scores : `test/tops.js` (règles), `test/serveur.mjs` (serveur, dans le moteur de Cloudflare), `test/tops.py` (plusieurs appareils, coupures de réseau, écrans), `test/libre.js` (ce que rapporte une partie libre).
