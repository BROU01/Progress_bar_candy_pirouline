const progressBar = document.getElementById('progressBar');
const percentageLabel = document.getElementById('percentageLabel');
const progressSlider = document.getElementById('progressSlider');
const progressInput = document.getElementById('progressInput');
const presetButtons = document.querySelectorAll('.preset-buttons .candy-btn');
const animateBtn = document.getElementById('animateBtn');

let animationInterval = null;

function setProgress(value) {
  // Limiter entre 0 et 100
  let v = Math.max(0, Math.min(100, Math.round(value)));

  // Mettre à jour tous les éléments
  progressBar.style.width = v + '%';
  percentageLabel.textContent = v + '%';
  progressSlider.value = v;
  progressInput.value = v;

  // Effet pop sur le pourcentage
  percentageLabel.classList.remove('pop');
  void percentageLabel.offsetWidth; // force reflow
  percentageLabel.classList.add('pop');

  // Couleur dynamique selon la progression
  updateColor(v);
}

function updateColor(value) {
  const bar = progressBar;
  if (value < 30) {
    bar.style.filter = 'hue-rotate(320deg) saturate(1.2)';
  } else if (value < 60) {
    bar.style.filter = 'hue-rotate(0deg)';
  } else if (value < 90) {
    bar.style.filter = 'hue-rotate(30deg) saturate(1.1)';
  } else {
    bar.style.filter = 'hue-rotate(60deg) saturate(1.3)';
  }
}

// Slider
progressSlider.addEventListener('input', (e) => {
  stopAnimation();
  setProgress(e.target.value);
});

// Input numérique
progressInput.addEventListener('input', (e) => {
  stopAnimation();
  setProgress(e.target.value);
});

progressInput.addEventListener('blur', (e) => {
  setProgress(e.target.value);
});

// Boutons prédéfinis
presetButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    stopAnimation();
    setProgress(btn.dataset.value);
  });
});

// Animation aléatoire
function stopAnimation() {
  if (animationInterval) {
    clearInterval(animationInterval);
    animationInterval = null;
    animateBtn.textContent = 'Animer aléatoirement';
    animateBtn.style.filter = '';
  }
}

function startAnimation() {
  let current = parseInt(progressSlider.value);
  let direction = 1;

  animateBtn.textContent = 'Arrêter l\'animation';
  animateBtn.style.filter = 'hue-rotate(180deg)';

  animationInterval = setInterval(() => {
    const step = Math.floor(Math.random() * 5) + 1;
    current += step * direction;

    if (current >= 100) {
      current = 100;
      direction = -1;
    } else if (current <= 0) {
      current = 0;
      direction = 1;
    }

    setProgress(current);
  }, 80);
}

animateBtn.addEventListener('click', () => {
  if (animationInterval) {
    stopAnimation();
  } else {
    startAnimation();
  }
});

// Initialisation
setProgress(70);
