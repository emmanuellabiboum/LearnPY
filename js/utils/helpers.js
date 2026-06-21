/* ============ FONCTIONS UTILITAIRES ============ */

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  document.getElementById(id).style.display = 'block';
  
  if (id === 'screen-shop') renderShop();
  if (id === 'screen-profile') renderProfile();
  if (id === 'screen-map') renderLevelList();
}

function updatePoints(){
  document.getElementById('points').textContent = points;
  document.getElementById('shop-points').textContent = points;
  saveGame();
}

function renderLevelList(){
  const list = document.getElementById('level-list');
  list.innerHTML = '';

  LEVELS.forEach((level, i) => {
    const div = document.createElement('div');
    let state = 'locked';
    if(i < currentLevelIndex) state = 'done';
    else if(i === currentLevelIndex) state = 'active';

    div.className = 'level ' + state;

    let statusIcon = 'bi-lock-fill';
    if(state === 'done') statusIcon = 'bi-check-circle-fill';
    if(state === 'active') statusIcon = 'bi-play-fill';

    div.innerHTML = `
      <div class="lvl-icon"><i class="bi ${level.icon}"></i></div>
      <div>
        <div class="lvl-name">${level.name}</div>
        <div class="lvl-desc">${level.desc}</div>
      </div>
      <div class="lvl-status"><i class="bi ${statusIcon}"></i></div>
    `;

    if(state === 'done'){
      // Pour les niveaux terminés : afficher un modal de choix
      div.addEventListener('click', (levelIdx => {
        return () => {
          showLevelChoiceModal(levelIdx, LEVELS[levelIdx].name);
        };
      })(i));
    } else if(state === 'active'){
      // Pour le niveau actuel : démarrer directement
      div.addEventListener('click', (levelIdx => {
        return () => {
          currentLevelIndex = levelIdx;
          currentQuestionIndex = 0;
          correctAnswersStreak = 0;
          showIntro();
        };
      })(i));
    }

    list.appendChild(div);
  });
}

function showLevelChoiceModal(levelIdx, levelName){
  document.getElementById('modal-level-name').textContent = `${levelName}`;
  window.selectedLevelForChoice = levelIdx;
  document.getElementById('modal-level-choice').style.display = 'flex';
}

function viewPreviousAnswers(){
  const levelIdx = window.selectedLevelForChoice;
  currentLevelIndex = levelIdx;
  currentQuestionIndex = 0;
  closeModal();
  startQuiz();
}

function restartLevel(){
  const levelIdx = window.selectedLevelForChoice;
  currentLevelIndex = levelIdx;
  currentQuestionIndex = 0;
  correctAnswersStreak = 0;
  answered = false;
  answersHistory = [];
  closeModal();
  showIntro();
}

function closeModal(){
  document.getElementById('modal-level-choice').style.display = 'none';
  document.getElementById('modal-reset-confirm').style.display = 'none';
  window.selectedLevelForChoice = null;
}

function confirmReset(){
  document.getElementById('modal-reset-confirm').style.display = 'flex';
}

function resetGame(){
  // Réinitialiser toutes les données
  points = 0;
  currentLevelIndex = 0;
  unlockedLevels = 1;
  questionCount = 0;
  answered = false;
  correctAnswersStreak = 0;
  answersHistory = [];
  
  // Réinitialiser les badges
  BADGES.forEach(b => b.unlocked = false);
  
  // Réinitialiser les achats
  UPGRADES.themes.forEach(u => { u.active = false; u.selected = false; });
  UPGRADES.effects.forEach(u => { u.active = false; u.selected = false; });
  UPGRADES.titles.forEach(u => { u.active = false; u.selected = false; });
  
  // Réinitialiser le profil
  userProfile = {
    username: 'Joueur ' + Math.floor(Math.random() * 9000 + 1000),
    title: 'Sans titre',
    avatarIcon: 'bi-person-circle',
    purchasedUpgrades: [],
    activeTheme: null
  };
  
  saveGame();
  closeModal();
  showScreen('screen-map');
  renderLevelList();
  updatePoints();
  renderProfile();
}

function renderInventory(){
  // Fonction maintenant vide car la chambre/déco est supprimée
}

function placeObject(icon, x, y){
  const el = document.createElement('div');
  el.className = 'obj';
  el.innerHTML = `<i class="bi ${icon}"></i>`;
  el.style.left = (x - 27) + 'px';
  el.style.top = (y - 27) + 'px';
  el.draggable = true;

  el.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text/plain', icon);
    setTimeout(() => el.remove(), 0);
  });

  room.appendChild(el);
}
