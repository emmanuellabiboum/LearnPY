
// Attendre le DOM chargé
document.addEventListener('DOMContentLoaded', () => {
  // Navigation
  document.querySelectorAll('.back-btn').forEach(btn => {
    btn.addEventListener('click', () => showScreen(btn.dataset.target));
  });

  // Charger la partie et initialiser
  loadGame();
  renderLevelList();
  renderInventory();
  updatePoints();
  showScreen('screen-map');

  // Sauvegarde automatique toutes les 30 secondes
  setInterval(saveGame, 30000);
});

/* ============ THÈME LUMINEUX ============ */
function toggleTheme() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('light-mode');
  const themeIcon = document.getElementById('theme-icon');
  if (isDarkMode) {
    themeIcon.className = 'bi bi-moon';
  } else {
    themeIcon.className = 'bi bi-sun';
  }
  localStorage.setItem('learnPYDarkMode', isDarkMode);
  saveGame();
}
