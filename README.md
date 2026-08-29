# Candy Pirouline Progress Bar

Une barre de progression stylisée « bonbon » animée, construite en HTML, CSS et JavaScript vanilla.

## Caractéristiques

- **Design candy** — rayures spiralées (pirouline), reflets, gloss, ombres 3D et coins arrondis
- **Animations** — rayures qui glissent en boucle + éclat lumineux qui traverse la barre
- **Contrôles interactifs** — slider, champ numérique, boutons prédéfinis (0 %, 25 %, 50 %, 75 %, 100 %)
- **Mode aléatoire** — bouton qui fait osciller la barre entre 0 et 100 % en continu
- **Couleur dynamique** — la teinte évolue selon le pourcentage (rose → rouge → orange → doré)
- **Effet pop** — le texte du pourcentage grossit brièvement à chaque mise à jour
- **Responsive** — s'adapte aux écrans mobiles (≤ 420 px)
- **Accessibilité** — respect de `prefers-reduced-motion` pour désactiver les animations

## Démonstration

Ouvrez simplement `index.html` dans un navigateur.

## Technologiques

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure de la page |
| CSS3 | Design candy, animations `@keyframes`, `backdrop-filter` |
| JavaScript (ES6) | Logique interactive, synchronisation slider/input/barre |
| Google Fonts | Police `Fredoka` |

## Installation

```bash
git clone https://github.com/BROU01/Progress_bar_candy_pirouline.git
cd Progress_bar_candy_pirouline
# Ouvrir index.html dans un navigateur
```

Aucune dépendance ni étape de build n'est nécessaire — le projet fonctionne à l'ouverture directe du fichier HTML.

## Structure du projet

```
Progress_bar_candy_pirouline/
├── index.html   # Page principale
├── style.css    # Styles candy et animations
├── script.js    # Logique de la barre de progression
└── README.md    # Ce fichier
```

## Fonctionnalités détaillées

### Barre de progression
- Rayures diagonales en motif « pirouline » (rouge et blanc) avec animation de défilement
- Reflet gloss en haut de la barre (pseudo-élément `::before`)
- Éclat lumineux qui traverse la barre cycliquement (pseudo-élément `::after`)
- Transition `cubic-bezier` pour un effet rebond à la mise à jour

### Contrôles
- **Slider** — glisser pour ajuster la valeur (0–100)
- **Champ numérique** — saisir une valeur exacte
- **Boutons prédéfinis** — accès rapide aux valeurs clés
- **Bouton « Animer aléatoirement »** — lance/arrête une oscillation automatique

### Comportement dynamique
- La couleur de la barre change selon la progression :
  - `< 30 %` → rose/magenta
  - `30–59 %` → rouge (couleur par défaut)
  - `60–89 %` → rouge orangé
  - `≥ 90 %` → doré
- Toute action de contrôle arrête l'animation en cours

## Licence

Ce projet est un composant UI libre. Utilisez-le comme bon vous semble.
