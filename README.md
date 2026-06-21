# LearnPY - Structure du Projet

## Organisation des fichiers

```
learnPY/
├── index.html                    # Page HTML principale
├── css/
│   └── style.css                 # Tous les styles de l'application
├── js/
│   ├── config.js                 # Configuration globale (BADGES, UPGRADES, state)
│   ├── main.js                   # Initialisation et gestion des événements
│   ├── modules/
│   │   ├── storage.js            # saveGame(), loadGame()
│   │   ├── badges.js             # unlockBadge(), checkBadges(), showBadgeNotification()
│   │   ├── effects.js            # spawnParticles(), flashFeedback()
│   │   ├── quiz.js               # loadQuestion(), checkAnswer(), completeLevel()
│   │   ├── shop.js               # renderShop(), buyUpgrade(), applyTheme()
│   │   └── profile.js            # renderProfile()
│   └── utils/
│       └── helpers.js            # showScreen(), updatePoints(), renderLevelList(), etc.
├── data/
│   └── levels.js                 # Définition des niveaux et questions
└── README.md                      # Ce fichier
```

## Dépendances entre modules

```
config.js (données globales)
    ↓
storage.js (sauvegarde/chargement)
    ↓
main.js (initialisation)
    ├── helpers.js (utilitaires)
    ├── badges.js (gestion badges)
    ├── effects.js (effets visuels)
    ├── quiz.js (quiz)
    ├── shop.js (boutique)
    └── profile.js (profil)
```

## Ordre de chargement (dans index.html)

1. **data/levels.js** - Les niveaux doivent être chargés d'abord
2. **js/config.js** - Configuration globale
3. **js/modules/** - Les modules fonctionnels
4. **js/utils/helpers.js** - Utilitaires
5. **js/main.js** - Initialisation générale

## Que faire maintenant

Si tu veux ajouter une nouvelle fonctionnalité :

- **Nouvelle mécanique de quiz** → modifier `js/modules/quiz.js`
- **Nouveaux badges** → ajouter dans `js/config.js` et gérer dans `js/modules/badges.js`
- **Nouveaux effets visuels** → ajouter dans `js/modules/effects.js`
- **Nouvelle page/écran** → créer un nouveau module dans `js/modules/`
- **Styles généraux** → modifier `css/style.css`
- **Nouvelles fonctions utilitaires** → ajouter dans `js/utils/helpers.js`

## Ancien fichier

`game.js` contient l'ancien code monolithique. Tu peux le supprimer après vérification que tout fonctionne correctement.

## Vérifier que ça marche

1. Ouvre `index.html` dans le navigateur
2. Regarde la console pour les erreurs (F12 → Console)
3. Teste les fonctionnalités : niveaux, shop, profil, badges
