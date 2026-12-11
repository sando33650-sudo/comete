# Comète — Flipper roguelike · v1.0

Flipper néon et cosmique jouable au doigt, en plein écran, sur iPad (portrait ou paysage). Chaque course traverse 3 actes de 3 manches. Chaque manche impose un score à atteindre, et la troisième manche de chaque acte est un boss. Entre les manches, la boutique propose des reliques, des améliorations de la table et des charmes.

## Installer sur iPad comme une application (PWA)

Une PWA doit être servie depuis une adresse web en HTTPS. La méthode ci-dessous est gratuite, permanente et se fait entièrement depuis l'iPad.

### GitHub Pages (recommandé)

1. Dans l'app **Fichiers**, touche `comete-pwa-v1.0.zip` pour le décompresser.
2. Dans Safari, connecte-toi sur **github.com** → **New repository** → nom `comete` → **Public** → **Create repository**.
3. Touche **uploading an existing file**, puis sélectionne **tous les fichiers** du dossier décompressé (`index.html`, `sw.js`, `manifest.webmanifest`, les `icon-*.png` et les `splash-*.png`) → **Commit changes**.
4. **Settings** → **Pages** → *Build and deployment* : Source **Deploy from a branch**, branche **main**, dossier **/(root)** → **Save**. Attends une à deux minutes.
5. Ouvre `https://TON-IDENTIFIANT.github.io/comete/` dans **Safari**.
6. Bouton **Partager** → **Sur l'écran d'accueil** → laisse activée l'option d'ouverture en tant qu'app web → **Ajouter**.

L'icône Comète apparaît sur l'écran d'accueil. Le jeu s'ouvre en plein écran et fonctionne **hors ligne** après la première ouverture.

### Alternative : Vercel Drop

Sur `vercel.com/drop`, choisis directement le fichier `.zip`. Sans compte, le déploiement est temporaire ; avec un compte gratuit, l'adresse est permanente. Ensuite, même étape 6.

### Mettre à jour

Remplace les fichiers dans le dépôt (même procédure d'envoi). Le jeu détecte la nouvelle version à l'ouverture suivante (stratégie réseau d'abord, cache en secours).

## Contrôles

| Action | Tactile | Clavier |
|---|---|---|
| Flipper gauche | Toucher la moitié gauche de l'écran (maintenir = flipper levé) | Z, ←, Maj gauche |
| Flipper droit | Toucher la moitié droite | M, →, Maj droite |
| Lanceur | Glisser vers le bas puis relâcher (la force dépend de la course) | Espace (maintenir) |
| Secousse | Glissement rapide vers le haut (attention au TILT) | ↑ |
| Pause | Bouton ❚❚ | Échap |

## Règles en bref

- **Bonus × multiplicateur** : chaque cible remplit le *flux* ; à la fin de chaque bille, flux × multiplicateur s'ajoute au score. Les couloirs **N·O·V·A** (décalés par les flippers) augmentent le multiplicateur ; la rampe et les boucles allument un couloir.
- **Multibille** : abattre les 4 cibles tombantes allume le verrou et dégage le trou noir ; deux verrous lancent le multibille (jackpots sur la rampe et les orbites, super jackpot au trou noir).
- **Combos** : rampe, orbites et trou noir enchaînés en moins de 4 s.
- **Sauvegarde de bille** de 10 s au lancement, **kickback** à gauche (cibles fixes), **skill shot** sur la lettre clignotante.
- **Économie** : éclats ✦ gagnés en fin de manche (billes non jouées, dépassement de l'objectif, défi, intérêts).
- **Contenu** : 33 reliques, 7 charmes, 8 éléments améliorables, 12 anomalies de secteur, 7 boss, 11 défis, 3 noyaux de départ, 6 niveaux d'ascension.

## Technique

- Un seul `index.html` autonome (HTML + CSS + JavaScript, ~260 Ko), sans dépendance externe ni ressource réseau.
- Physique 2D maison : pas fixe de 1 ms (1 000 Hz), flippers dynamiques (inertie finie, cône arrondi), restitution dépendante de la vitesse d'impact, rampe sur une seconde couche, pente de la table calibrée à partir des valeurs réelles (inclinaison ~6,5°, bille 27 mm).
- Rendu Canvas 2D : couches statiques pré-rendues, sprites lumineux en mélange additif, qualité adaptative.
- Audio 100 % synthétisé (Web Audio) : effets accordés à l'harmonie de la musique, musique générative par couches d'intensité (menu, jeu, boss, multibille).
- Sauvegarde locale (localStorage) : progression, réglages et course en cours (reprise entre les manches).

Les sources (`comete-sources-v1.0.zip`) contiennent les modules (`src/`), le script d'assemblage (`build.py`), le générateur d'icônes et les tests headless (physique, bot de jeu, simulation de courses, captures).
