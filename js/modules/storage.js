function saveGame() {
  const data = {
    points, currentLevelIndex, allAnswersHistory, unlockedLevels, badges: BADGES, upgrades: UPGRADES, userProfile, questionCount, isDarkMode
  };
  localStorage.setItem('pixelhome-save', JSON.stringify(data));
}

function loadGame() {
  const saved = localStorage.getItem('pixelhome-save');
  if (!saved) {
    if (!userProfile.username) {
      userProfile.username = 'Joueur ' + Math.floor(Math.random() * 9000 + 1000);
    }
    applyLightModePreference();
    return;
  }
  
  try {
    const data = JSON.parse(saved);
    points = data.points || 0;
    allAnswersHistory = data.allAnswersHistory || {};
    currentLevelIndex = data.currentLevelIndex || 0;
    unlockedLevels = data.unlockedLevels || 1;
    questionCount = data.questionCount || 0;
    isDarkMode = data.isDarkMode !== undefined ? data.isDarkMode : true;
    
    if (data.badges) {
      data.badges.forEach((b, i) => {
        if (BADGES[i]) BADGES[i].unlocked = b.unlocked;
      });
    }
    
    if (data.upgrades) {
      ['themes', 'effects', 'titles'].forEach(cat => {
        if (data.upgrades[cat]) {
          data.upgrades[cat].forEach((u, i) => {
            if (UPGRADES[cat][i]) {
              UPGRADES[cat][i].active = u.active;
              UPGRADES[cat][i].selected = u.selected;
            }
          });
        }
      });
    }
    
    if (data.userProfile) {
      userProfile = { ...userProfile, ...data.userProfile };
    }
    
    // Appliquer la préférence de thème
    applyLightModePreference();
    
    if (userProfile.activeTheme) {
      applyTheme(userProfile.activeTheme);
    }
  } catch (e) {
    console.error('Erreur de chargement:', e);
  }
}

function applyLightModePreference() {
  if (!isDarkMode) {
    document.body.classList.add('light-mode');
  } else {
    document.body.classList.remove('light-mode');
  }
  const themeIcon = document.getElementById('theme-icon');
  if (themeIcon) {
    themeIcon.className = isDarkMode ? 'bi bi-moon' : 'bi bi-sun';
  }
}
