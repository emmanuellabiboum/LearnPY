function spawnParticles(element) {
  const rect = element.getBoundingClientRect();
  
  for (let i = 0; i < 8; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.innerHTML = '<i class="bi bi-star-fill"></i>';
    particle.style.left = rect.left + rect.width / 2 + 'px';
    particle.style.top = rect.top + rect.height / 2 + 'px';
    
    const angle = (Math.PI * 2 * i) / 8;
    const velocity = 5;
    particle.style.setProperty('--vx', Math.cos(angle) * velocity);
    particle.style.setProperty('--vy', Math.sin(angle) * velocity);
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
  }
}

function flashFeedback(msg, good){
  const fb = document.getElementById('feedback');
  fb.textContent = msg;
  fb.style.color = good ? 'var(--accent2)' : 'var(--accent)';
}
