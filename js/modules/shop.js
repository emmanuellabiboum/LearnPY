function renderShop() {
  const content = document.getElementById('shop-content');
  const tabs = document.querySelectorAll('.tab-btn');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderShopCategory(tab.dataset.tab);
    });
  });
  
  renderShopCategory('themes');
}

function renderShopCategory(category) {
  const content = document.getElementById('shop-content');
  content.innerHTML = '';
  
  const items = UPGRADES[category];
  if (!items) return;
  
  items.forEach(item => {
    const div = document.createElement('div');
    const isBought = userProfile.purchasedUpgrades.includes(item.id);
    
    div.className = 'shop-item' + (isBought ? ' bought' : '');
    const displayName = category === 'titles' ? item.name.replace(/\"/g, '') : item.name;
    div.innerHTML = `
      <div class="shop-item-icon"><i class="bi ${item.icon}"></i></div>
      <div class="shop-item-name">${category === 'titles' ? `<i class="bi ${item.icon}"></i> ${displayName}` : displayName}</div>
      <div class="shop-item-desc">${item.desc}</div>
      <button class="shop-btn ${isBought ? 'owned' : ''}" 
              onclick="buyUpgrade('${category}', '${item.id}')"
              ${isBought ? 'disabled' : ''}>
        ${isBought ? 'Possédé' : item.cost + ' <i class="bi bi-gem"></i>'}
      </button>
    `;
    
    content.appendChild(div);
  });
}

function buyUpgrade(category, upgradeId) {
  const upgrade = UPGRADES[category].find(u => u.id === upgradeId);
  if (!upgrade) return;
  
  if (points >= upgrade.cost) {
    points -= upgrade.cost;
    userProfile.purchasedUpgrades.push(upgrade.id);
    upgrade.active = true;
    
    if (category === 'themes') {
      applyTheme(upgrade);
      userProfile.activeTheme = upgrade;
    }
    
    if (category === 'titles') {
      UPGRADES.titles.forEach(t => t.selected = false);
      upgrade.selected = true;
      userProfile.title = upgrade.name;
    }
    
    updatePoints();
    renderShop();
    renderProfile();
    saveGame();
  } else {
    alert('Pas assez de points ! Il t\'en manque ' + (upgrade.cost - points));
  }
}

/* ============ THÈMES ============ */

function applyTheme(theme) {
  if (theme.colors) {
    document.documentElement.style.setProperty('--accent', theme.colors.accent);
    document.documentElement.style.setProperty('--accent2', theme.colors.accent2);
    document.documentElement.style.setProperty('--accent3', theme.colors.accent3);
  }
}
