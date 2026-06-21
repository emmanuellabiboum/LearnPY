function unlockBadge(badgeId) {
  const badge = BADGES.find(b => b.id === badgeId);
  if (badge && !badge.unlocked) {
    badge.unlocked = true;
    showBadgeNotification(badge.name);
    saveGame();
  }
}

function checkBadges() {
  if (currentLevelIndex >= 1) unlockBadge('first-step');
  if (correctAnswersStreak === LEVELS[currentLevelIndex]?.questions.length) {
    unlockBadge('flawless');
  }
  
  unlockedItems = LEVELS.filter(l => l.reward.unlocked).length;
  if (unlockedItems >= 5) unlockBadge('collector');
  if (currentLevelIndex >= LEVELS.length) unlockBadge('completionist');
  if (points >= 500) unlockBadge('rich');
  if (questionCount >= 50) unlockBadge('scholar');
}

function showBadgeNotification(badgeName) {
  const notif = document.createElement('div');
  notif.className = 'badge-notification';
  notif.innerHTML = `<i class="bi bi-star-fill"></i> Nouveau badge : <strong>${badgeName}</strong>`;
  document.body.appendChild(notif);
  
  setTimeout(() => notif.remove(), 3500);
}
