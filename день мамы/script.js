const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.innerHTML = '♫ <span>Выключить музыку</span>';
    } catch (error) {
      showToast('Положи аудиофайл mamont.mp3 рядом с index.html ♡');
    }
  } else {
    music.pause();
    musicToggle.innerHTML = '♫ <span>Включить музыку</span>';
  }
});

menuToggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('.reason-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('open'));
});

const envelope = document.getElementById('envelope');
envelope.addEventListener('click', () => {
  const opened = envelope.classList.toggle('open');
  envelope.setAttribute('aria-expanded', String(opened));
});

document.querySelectorAll('.flower').forEach(flower => {
  flower.addEventListener('click', () => {
    document.getElementById('flowerMessage').textContent = flower.dataset.message;
    flower.animate([{transform:'scale(1)'},{transform:'scale(1.35) rotate(10deg)'},{transform:'scale(1)'}], {duration:450});
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function makeHeart(x, y) {
  const heart = document.createElement('span');
  heart.className = 'heart-pop';
  heart.textContent = ['♡','♥','💗','✿'][Math.floor(Math.random()*4)];
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.setProperty('--drift', `${Math.random()*180-90}px`);
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1900);
}
document.getElementById('confettiBtn').addEventListener('click', () => {
  for (let i=0;i<34;i++) setTimeout(() => makeHeart(innerWidth*(.15+Math.random()*.7), innerHeight*(.55+Math.random()*.25)), i*35);
  showToast('Миллион сердечек для мамы! ♡');
});

function fallingPetal() {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = Math.random() > .5 ? '✿' : '♡';
  petal.style.left = `${Math.random()*100}vw`;
  petal.style.fontSize = `${12+Math.random()*13}px`;
  petal.style.opacity = `${.35+Math.random()*.45}`;
  petal.style.animationDuration = `${8+Math.random()*8}s`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 17000);
}
setInterval(fallingPetal, 1250);
