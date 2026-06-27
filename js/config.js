/* ============ CONFIGURATION GLOBALE ============ */

/* THÈME GLOBAL */
let isDarkMode = true; // true = sombre, false = clair

/* BADGES - Débloqués automatiquement à des jalons */
const BADGES = [
  { id: 'first-step', icon: 'bi-play-circle', name: 'Premier pas', desc: 'Terminer le niveau 1', unlocked: false },
  { id: 'flawless', icon: 'bi-lightning', name: 'Sans erreur', desc: 'Compléter un niveau sans se tromper', unlocked: false },
  { id: 'collector', icon: 'bi-gem', name: 'Collectionneur', desc: 'Débloquer 5 récompenses', unlocked: false },
  { id: 'completionist', icon: 'bi-trophy', name: 'Complétiste', desc: 'Terminer tous les niveaux', unlocked: false },
  { id: 'rich', icon: 'bi-coin', name: 'Fortune', desc: 'Accumuler 500 points', unlocked: false },
  { id: 'scholar', icon: 'bi-book', name: 'Savant', desc: 'Répondre à 50 questions', unlocked: false },
];

/* AMÉLIORATIONS ACHETABLES - Débloquées avec des points */
const UPGRADES = {
  themes: [
    { id: 'theme-cyan', name: 'Cyan Energy', icon: 'bi-palette', cost: 100, desc: 'Thème cyan fluorescent', colors: { accent: '#00d9ff', accent2: '#0099ff', accent3: '#00ff99' } },
    { id: 'theme-purple', name: 'Purple Nights', icon: 'bi-palette', cost: 150, desc: 'Thème violet sombre', colors: { accent: '#b544f3', accent2: '#7c3aed', accent3: '#c084fc' } },
    { id: 'theme-orange', name: 'Fire Zone', icon: 'bi-palette', cost: 200, desc: 'Thème orange brûlant', colors: { accent: '#ff8c42', accent2: '#ff5722', accent3: '#ffb74d' } },
    { id: 'theme-green', name: 'Neon Green', icon: 'bi-palette', cost: 180, desc: 'Thème vert néon', colors: { accent: '#39ff14', accent2: '#00ff00', accent3: '#7fff00' } },
  ],
  effects: [
    { id: 'effect-particles', name: 'Particules de victoire', icon: 'bi-stars', cost: 150, desc: 'Effets de particules au succès', active: false },
    { id: 'effect-glow', name: 'Lueur élémentale', icon: 'bi-brightness-high', cost: 120, desc: 'Effet de lueur sur les boutons', active: false },
    { id: 'effect-animations', name: 'Animations fluides', icon: 'bi-play-btn', cost: 200, desc: 'Plus d\'animations et de transitions', active: false },
    { id: 'effect-multiplier', name: 'Multiplicateur x1.5', icon: 'bi-rocket', cost: 500, desc: '+50% de points temporairement', active: false },
  ],
  titles: [
    { id: 'title-pythonmaster', name: '"Maître du Python"', icon: 'bi-star', cost: 250, desc: 'Affiche un titre prestigieux', selected: false },
    { id: 'title-bugmaster', name: '"Chasseur de bugs"', icon: 'bi-bug', cost: 180, desc: 'Pour les vrais développeurs', selected: false },
    { id: 'title-speedster', name: '"Éclair"', icon: 'bi-lightning-charge', cost: 220, desc: 'Titre élite obtenu', selected: false },
    { id: 'title-legend', name: '"Légende vivante"', icon: 'bi-award-fill', cost: 350, desc: 'Pour les plus grands', selected: false },
  ]
};

/* ============ ÉTAT DU JOUEUR ============ */

let points = 0;
let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let answered = false;
let unlockedLevels = 1;
let correctAnswersStreak = 0;
let questionCount = 0;
let unlockedItems = 0;
let allAnswersHistory = {}; // Historique des réponses pour navigation

let userProfile = {
  username: null,  // Sera généré à la première sauvegarde
  title: null,
  avatarIcon: 'bi-person-circle',
  purchasedUpgrades: [],
  activeTheme: null,
};
