function renderProfile() {
  document.getElementById('profile-username').textContent = userProfile.username;
  const profileTitleEl = document.getElementById('profile-title');
  const selectedTitle = UPGRADES.titles.find(t => t.selected) || UPGRADES.titles.find(t => t.name === userProfile.title);
  if (selectedTitle) {
    const cleanName = selectedTitle.name.replace(/\"/g, '').replace(/\"/g, '');
    profileTitleEl.innerHTML = `<i class="bi ${selectedTitle.icon}"></i> ${cleanName}`;
  } else {
    profileTitleEl.textContent = userProfile.title || 'Sans titre';
  }
  document.getElementById('profile-icon').className = 'bi ' + userProfile.avatarIcon;
  
  document.getElementById('stat-levels').textContent = currentLevelIndex + 1;
  document.getElementById('stat-total').textContent = LEVELS.length;
  document.getElementById('stat-badges').textContent = BADGES.filter(b => b.unlocked).length;
  
  const badgesList = document.getElementById('badges-list');
  badgesList.innerHTML = '';
  
  BADGES.forEach(badge => {
    if (badge.unlocked) {
      const div = document.createElement('div');
      div.className = 'badge-item';
      div.innerHTML = `
        <i class="bi ${badge.icon}"></i>
        <div class="badge-name">${badge.name}</div>
      `;
      div.title = badge.desc;
      badgesList.appendChild(div);
    }
  });
  
  if (badgesList.innerHTML === '') {
    badgesList.innerHTML = '<div class="empty-text">Termine des niveaux pour débloquer des badges !</div>';
  }
  
  const upgradesList = document.getElementById('upgrades-active');
  upgradesList.innerHTML = '';
  
  let hasUpgrades = false;
  ['themes', 'effects', 'titles'].forEach(cat => {
    UPGRADES[cat].forEach(up => {
      if (userProfile.purchasedUpgrades.includes(up.id)) {
        hasUpgrades = true;
        const div = document.createElement('div');
        div.className = 'upgrade-item';
        div.innerHTML = `<i class="bi ${up.icon}"></i> ${up.name}`;
        upgradesList.appendChild(div);
      }
    });
  });
  
  if (!hasUpgrades) {
    upgradesList.innerHTML = '<div class="empty-text">Va au shop pour débloquer des améliorations !</div>';
  }
}
