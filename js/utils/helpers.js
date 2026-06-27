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
    if (i < currentLevelIndex) state = 'done';
    else if (i === currentLevelIndex) state = 'active';

    div.className = 'level ' + state;

    let statusIcon = 'bi-lock-fill';
    if (state === 'done') statusIcon = 'bi-check-circle-fill';
    if (state === 'active') statusIcon = 'bi-play-fill';

    div.innerHTML = `
      <div class="lvl-icon"><i class="bi ${level.icon}"></i></div>
      <div>
        <div class="lvl-name">${level.name}</div>
        <div class="lvl-desc">${level.desc}</div>
      </div>
      <div class="lvl-status"><i class="bi ${statusIcon}"></i></div>
    `;

    if (state === 'done') {
      div.addEventListener('click', (levelIdx => {
        return () => {
          showLevelChoiceModal(levelIdx, LEVELS[levelIdx].name, false);
        };
      })(i));
    } else if (state === 'active') {
      div.addEventListener('click', (levelIdx => {
        return () => {
          const hasStarted = allAnswersHistory[levelIdx] &&
                             allAnswersHistory[levelIdx].length > 0;
          if (hasStarted) {
            showLevelChoiceModal(levelIdx, LEVELS[levelIdx].name, true);
          } else {
            currentLevelIndex = levelIdx;
            currentQuestionIndex = 0;
            correctAnswersStreak = 0;
            showIntro();
          }
        };
      })(i));
    }

    list.appendChild(div);
  });
}

function showLevelChoiceModal(levelIdx, levelName, isActive = false){
  document.getElementById('modal-level-name').textContent = levelName;
  window.selectedLevelForChoice = levelIdx;
  window.selectedLevelIsActive = isActive;

  const continueBtn = document.getElementById('modal-continue-btn');
  const viewBtn = document.getElementById('modal-view-btn');
  if (continueBtn) continueBtn.style.display = isActive ? 'flex' : 'none';
  if (viewBtn) viewBtn.style.display = isActive ? 'none' : 'flex';

  document.getElementById('modal-level-choice').style.display = 'flex';
}

function continueLevel(){
  const levelIdx = window.selectedLevelForChoice;
  currentLevelIndex = levelIdx;
  closeModal();

  const history = allAnswersHistory[currentLevelIndex] || [];
  const level = LEVELS[currentLevelIndex];
  let resumeIndex = 0;

  for (let i = 0; i < level.questions.length; i++) {
    if (history[i] === undefined) {
      resumeIndex = i;
      break;
    }
    if (i === level.questions.length - 1) resumeIndex = i;
  }

  currentQuestionIndex = resumeIndex;
  answered = history[resumeIndex] !== undefined;
  showScreen('screen-quiz');
  answered ? loadAnsweredQuestion() : loadQuestion();
}

function viewPreviousAnswers(){
  const levelIdx = window.selectedLevelForChoice;
  currentLevelIndex = levelIdx;
  currentQuestionIndex = 0;
  closeModal();

  const history = allAnswersHistory[currentLevelIndex];
  if (history && history[0] !== undefined) {
    answered = true;
    showScreen('screen-quiz');
    loadAnsweredQuestion();
  } else {
    startQuiz();
  }
}

function restartLevel(){
  const levelIdx = window.selectedLevelForChoice;
  currentLevelIndex = levelIdx;
  currentQuestionIndex = 0;
  correctAnswersStreak = 0;
  answered = false;
  allAnswersHistory[currentLevelIndex] = [];
  closeModal();
  showIntro();
}

function closeModal(){
  document.getElementById('modal-level-choice').style.display = 'none';
  document.getElementById('modal-reset-confirm').style.display = 'none';
  window.selectedLevelForChoice = null;
  window.selectedLevelIsActive = null;
}

function confirmReset(){
  document.getElementById('modal-reset-confirm').style.display = 'flex';
}

function resetGame(){
  points = 0;
  currentLevelIndex = 0;
  unlockedLevels = 1;
  questionCount = 0;
  answered = false;
  correctAnswersStreak = 0;
  allAnswersHistory = {};

  BADGES.forEach(b => b.unlocked = false);

  UPGRADES.themes.forEach(u => { u.active = false; u.selected = false; });
  UPGRADES.effects.forEach(u => { u.active = false; u.selected = false; });
  UPGRADES.titles.forEach(u => { u.active = false; u.selected = false; });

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