/* ============ QUIZ ============ */

function showIntro(){
  const level = LEVELS[currentLevelIndex];
  const intro = level.intro || {};

  document.getElementById('intro-title').textContent = level.name;
  document.getElementById('intro-description').textContent = intro.description || "Préparez-vous à apprendre !";
  
  if(intro.videoId){
    document.getElementById('youtube-player').src = 
      `https://www.youtube.com/embed/${intro.videoId}?rel=0`;
  }

  showScreen('screen-intro');
}

function startQuiz(){
  currentQuestionIndex = 0;
  answered = false;
  if (!allAnswersHistory[currentLevelIndex])
    allAnswersHistory[currentLevelIndex] = [];
  loadQuestion();
  showScreen('screen-quiz');
}

function loadQuestion(){
  const level = LEVELS[currentLevelIndex];
  const q = level.questions[currentQuestionIndex];
  answered = false;

  document.getElementById('quiz-title').textContent = level.name;
  document.getElementById('quiz-progress').textContent =
    currentQuestionIndex + 1 + ' / ' + level.questions.length;

  document.getElementById('quiz-code').textContent = q.code;
  document.getElementById('quiz-question').textContent = q.question;
  
  const feedbackDiv = document.getElementById('feedback');
  feedbackDiv.textContent = '';
  feedbackDiv.classList.remove('show', 'correct', 'wrong');

  const answersDiv = document.getElementById('quiz-answers');
  answersDiv.innerHTML = '';

  q.answers.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = ans;
    btn.onclick = () => checkAnswer(i, btn, q);
    answersDiv.appendChild(btn);
  });

  // Afficher les boutons de navigation 
  updateNavigationButtons();
}

function updateNavigationButtons(){
  const level = LEVELS[currentLevelIndex];
  const prevBtn = document.getElementById('prev-question-btn');
  const nextBtn = document.getElementById('next-question-btn');
  const completeBtn = document.getElementById('complete-level-btn');
  
  // Afficher Précédent si on n'est pas à la première question
  if(prevBtn) prevBtn.style.display = currentQuestionIndex > 0 ? 'flex' : 'none';
  
  // Afficher Suivant si on n'est pas à la dernière question
  if(nextBtn) nextBtn.style.display = currentQuestionIndex < level.questions.length - 1 ? 'flex' : 'none';
  
  // Afficher "Terminer le niveau" si on est à la dernière question ET qu'elle a été répondues
  const isLastQuestion = currentQuestionIndex === level.questions.length - 1;
  const isAnswered = (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex] !== undefined;
  if(completeBtn) completeBtn.style.display = (isLastQuestion && isAnswered) ? 'flex' : 'none';
}

function goToPreviousQuestion(){
  if(currentQuestionIndex > 0){
    currentQuestionIndex--;
    answered = (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex] !== undefined;
    
    if(answered){
      // Question déjà répondues : afficher la réponse
      loadAnsweredQuestion();
    } else {
      // Nouvelle question : charger vierge
      loadQuestion();
    }
  }
}

function goToNextQuestion(){
  const level = LEVELS[currentLevelIndex];
  if(currentQuestionIndex < level.questions.length - 1){
    currentQuestionIndex++;
    answered = (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex] !== undefined;
    
    if(answered){
      // Question déjà répondues : afficher la réponse
      loadAnsweredQuestion();
    } else {
      // Nouvelle question : charger vierge
      loadQuestion();
    }
  }
}

function loadAnsweredQuestion(){
  const level = LEVELS[currentLevelIndex];
  const q = level.questions[currentQuestionIndex];
  const history = (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex];
  answered = true;

  document.getElementById('quiz-title').textContent = level.name;
  document.getElementById('quiz-progress').textContent =
    currentQuestionIndex + 1 + ' / ' + level.questions.length;

  document.getElementById('quiz-code').textContent = q.code;
  document.getElementById('quiz-question').textContent = q.question;

  const answersDiv = document.getElementById('quiz-answers');
  answersDiv.innerHTML = '';

  q.answers.forEach((ans, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = ans;
    btn.disabled = true; // Désactiver les boutons pour les questions déjà répondues
    
    if(i === history.selectedIndex) {
      btn.classList.add(history.isCorrect ? 'correct' : 'wrong');
    }
    if(i === q.correct && !history.isCorrect) {
      btn.classList.add('correct');
    }
    
    answersDiv.appendChild(btn);
  });

  const feedbackDiv = document.getElementById('feedback');
  feedbackDiv.className = 'show ' + (history.isCorrect ? 'correct' : 'wrong');
  feedbackDiv.innerHTML = `
    <strong>${history.isCorrect ? '✓ Bravo, c\'est correct !' : 'Pas tout à fait...'}</strong><br>
    ${history.isCorrect ? q.explanation : q.wrongExplanation}<br>
    ${!history.isCorrect ? `<strong style="color: var(--accent2);">Conseil :</strong> ${q.explanation}` : ''}
  `;

  updateNavigationButtons();
}

function checkAnswer(i, btn, q){
  if(answered) return;
  answered = true;

  const buttons = document.querySelectorAll('.answer-btn');
  questionCount++;

  const feedbackDiv = document.getElementById('feedback');
  
  if(i === q.correct){
    btn.classList.add('correct');
    correctAnswersStreak++;
    points += 10;
    updatePoints();
    
    // Sauvegarder dans l'historique
    (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex] = {
      selectedIndex: i,
      isCorrect: true
    };

    feedbackDiv.className = 'show correct';
    feedbackDiv.innerHTML = `
      <strong>✓ Bravo, c'est correct !</strong><br>
      ${q.explanation || 'Bonne réponse !'}
    `;
    
    if (UPGRADES.effects.find(e => e.id === 'effect-multiplier')?.active) {
      btn.style.boxShadow = '0 0 20px var(--accent)';
    }
    
    if (UPGRADES.effects.find(e => e.id === 'effect-particles')?.active) {
      spawnParticles(btn);
    }
  } else {
    btn.classList.add('wrong');
    buttons[q.correct].classList.add('correct');
    correctAnswersStreak = 0;
    
    // Sauvegarder dans l'historique
    (allAnswersHistory[currentLevelIndex] ??= [])[currentQuestionIndex] = {
      selectedIndex: i,
      isCorrect: false
    };

    feedbackDiv.className = 'show wrong';
    feedbackDiv.innerHTML = `
      <strong>Pas tout à fait...</strong><br>
      ${q.wrongExplanation || 'La bonne réponse est en surbrillance.'}<br>
      <strong style="color: var(--accent2);">Conseil :</strong> ${q.explanation || 'Relisez attentivement le code.'}
    `;
  }

  // Désactiver tous les boutons après réponse
  buttons.forEach(b => b.disabled = true);
  
  // Afficher les boutons de navigation
  updateNavigationButtons();
}

function completeLevel(){
  const level = LEVELS[currentLevelIndex];

  level.reward.unlocked = true;

  if(currentLevelIndex < LEVELS.length - 1){
    currentLevelIndex++;
    if(currentLevelIndex + 1 > unlockedLevels) unlockedLevels = currentLevelIndex + 1;
  }

  checkBadges();
  saveGame();
  renderLevelList();

  showScreen('screen-map');
}
