/* ============================================================
   ROMANTIC SURPRISE WEBSITE — script.js
   ============================================================ */

'use strict';

// ============================================================
// ✏️ CUSTOMIZE: Edit these variables for your relationship
// ============================================================

/** ✏️ The love letter text — edit freely, use \n for new lines */
const LOVE_LETTER = `Every time I look at you, I fall a little more in love.

You are the reason mornings feel beautiful, the reason I smile at my phone like a fool, and the reason I believe something as perfect as us could actually exist.

You're not just my person — you're my home, my calm, my greatest adventure. You make the ordinary feel extraordinary simply by being in it.

I made this little surprise because words in texts are never enough. I wanted you to know, with every heart and every pixel, just how deeply, completely, and endlessly I love you.

Thank you for being you. Thank you for choosing me.`;

/** ✏️ Reasons why you love your boyfriend — add, edit, or remove any */
const reasons = [
  { emoji: '😂', text: 'Your laugh is my favourite sound in the world' },
  { emoji: '🤗', text: 'Your hugs feel like home' },
  { emoji: '🧠', text: 'You are the smartest person I know' },
  { emoji: '💪', text: 'Your strength inspires me every day' },
  { emoji: '🌙', text: 'You stay up late just to talk to me' },
  { emoji: '🍕', text: 'You always know exactly what I want to eat' },
  { emoji: '🎮', text: 'You let me win sometimes (I know you do)' },
  { emoji: '🌧️', text: 'You make rainy days feel magical' },
  { emoji: '🐶', text: 'The way you are with animals melts my heart' },
  { emoji: '📱', text: 'You text back fast because you care' },
  { emoji: '✨', text: 'You see magic in the smallest things' },
  { emoji: '🌹', text: 'You make me feel like the most special person alive' },
  { emoji: '🎶', text: 'You send me songs that say what we feel' },
  { emoji: '💤', text: 'Your sleepy voice is the cutest thing ever' },
  { emoji: '🤝', text: 'You always take my side (except when I\'m wrong)' },
  { emoji: '🌟', text: 'You push me to be better without pushing me away' },
  { emoji: '😊', text: 'You make every room brighter just by walking in' },
  { emoji: '💌', text: 'You remember every little thing I mention' },
  { emoji: '🏡', text: 'Being with you is the safest I\'ve ever felt' },
  { emoji: '❤️', text: 'You love me exactly as I am' },
];

/** ✏️ Quiz questions — edit questions, options, and correct index (0-based) */
const quizQuestions = [
  {
    q: 'What is my love language?',
    options: ['Acts of Service', 'Quality Time', 'Words of Affirmation', 'Physical Touch'],
    correct: 1, // ✏️ Change to the correct answer index
  },
  {
    q: 'What would be my dream date night?',
    options: ['Fancy restaurant', 'Movie night at home', 'Stargazing', 'Amusement park'],
    correct: 2, // ✏️ Change to the correct answer index
  },
  {
    q: 'What food could I eat every single day?',
    options: ['Pizza 🍕', 'Ice cream 🍦', 'Biryani 🍛', 'Pasta 🍝'],
    correct: 0, // ✏️ Change to the correct answer index
  },
  {
    q: 'What do I say when I miss you?',
    options: ['"Hi"', '"I miss your face 🥺"', '"When are you free?"', '"Come online!!!"'],
    correct: 1, // ✏️ Change to the correct answer index
  },
  {
    q: 'How much do I love you?',
    options: ['A lot', 'So much', 'Infinitely', 'All of the above ❤️'],
    correct: 3,
  },
];

/** ✏️ Spin the wheel prizes — 8 items recommended */
const WHEEL_PRIZES = [
  'Unlimited Hugs 🤗',
  'Movie Date 🎬',
  'Long Call 📞',
  'Surprise Gift 🎁',
  'Kiss Coupon 💋',
  'Ice Cream Date 🍦',
  'Romantic Dinner 🍽️',
  'Special Surprise ✨',
];

/** ✏️ Date you two started dating / met (YYYY-MM-DD) */
const TOGETHER_SINCE = '2023-01-15';

// ============================================================
// NAVIGATION
// ============================================================

let currentSection = 'welcomeScreen';

function goToSection(id) {
  const current = document.getElementById(currentSection);
  const next    = document.getElementById(id);
  if (!next || currentSection === id) return;

  current.classList.add('exit');
  setTimeout(() => {
    current.classList.remove('active', 'exit');
    next.classList.add('active');
    currentSection = id;
    onSectionEnter(id);
  }, 500);
}

function onSectionEnter(id) {
  switch (id) {
    case 'loveLetter':       startTypewriter(); break;
    case 'gallerySection':   initGallery(); break;
    case 'timelineSection':  observeTimeline(); break;
    case 'reasonsSection':   buildReasonCards(); break;
    case 'quizSection':      startQuiz(); break;
    case 'spinSection':      drawWheel(); break;
    case 'scratchSection':   initScratch(); break;
    case 'countdownSection': startCountdown(); break;
    case 'fireworksSection': startFireworks(); break;
    case 'finalPage':        startFinalPage(); break;
  }
}

function replayAll() {
  goToSection('welcomeScreen');
}

// ============================================================
// AMBIENT PARTICLE SYSTEM
// ============================================================

(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx    = canvas.getContext('2d');
  const particles = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  const SYMBOLS = ['❤️','💕','✨','💫','🌸','💖','🌹'];

  class Particle {
    constructor() { this.reset(true); }
    reset(initial) {
      this.x    = Math.random() * canvas.width;
      this.y    = initial ? Math.random() * canvas.height : canvas.height + 20;
      this.size = 10 + Math.random() * 16;
      this.speedY = -(0.3 + Math.random() * 0.7);
      this.speedX = (Math.random() - .5) * 0.4;
      this.opacity = 0.08 + Math.random() * 0.18;
      this.sym  = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
      this.angle = Math.random() * Math.PI * 2;
      this.spin  = (Math.random() - .5) * 0.02;
    }
    update() {
      this.y     += this.speedY;
      this.x     += this.speedX;
      this.angle += this.spin;
      if (this.y < -30) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.sym, 0, 0);
      ctx.restore();
    }
  }

  for (let i = 0; i < 55; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

// ============================================================
// MUSIC PLAYER
// ============================================================

const bgMusic     = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const volSlider   = document.getElementById('volumeSlider');
let   musicPlaying = false;

musicToggle.addEventListener('click', () => {
  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.innerHTML = '<i class="fas fa-music"></i>';
  } else {
    bgMusic.play().catch(() => {});
    musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
  }
  musicPlaying = !musicPlaying;
});

volSlider.addEventListener('input', () => {
  bgMusic.volume = volSlider.value;
});

// ============================================================
// SECTION 2 — ENVELOPE
// ============================================================

function openEnvelope() {
  const env = document.getElementById('envelope');
  if (env.classList.contains('open')) return;
  env.classList.add('open');
  document.getElementById('envelopeTip').textContent = '';
  spawnConfetti(80);
  setTimeout(() => goToSection('loveLetter'), 900);
}

// ============================================================
// CONFETTI
// ============================================================

function spawnConfetti(count = 80) {
  const colors = ['#ff2d6b','#ffd700','#ff6fa8','#fff0f5','#ffe566','#ff4081'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = `
      left: ${Math.random() * 100}vw;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      width: ${6 + Math.random() * 10}px;
      height: ${6 + Math.random() * 10}px;
      border-radius: ${Math.random() > .5 ? '50%' : '2px'};
      animation-duration: ${1.5 + Math.random() * 2.5}s;
      animation-delay: ${Math.random() * .6}s;
    `;
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// ============================================================
// SECTION 3 — TYPEWRITER
// ============================================================

function startTypewriter() {
  const el    = document.getElementById('typedText');
  const text  = LOVE_LETTER;
  let   i     = 0;
  el.innerHTML = '';

  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  el.appendChild(cursor);

  const interval = setInterval(() => {
    if (i >= text.length) { clearInterval(interval); return; }
    const char = text[i++];
    if (char === '\n') {
      el.insertBefore(document.createElement('br'), cursor);
    } else {
      const span = document.createElement('span');
      span.textContent = char;
      el.insertBefore(span, cursor);
    }
  }, 28);
}

// ============================================================
// SECTION 4 — CAROUSEL
// ============================================================

let slideIndex = 0;

function initGallery() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dotsEl = document.getElementById('carouselDots');
  dotsEl.innerHTML = '';
  slides.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => setSlide(i);
    dotsEl.appendChild(d);
  });
  setSlide(0);
}

function setSlide(n) {
  const slides = document.querySelectorAll('.carousel-slide');
  slideIndex = (n + slides.length) % slides.length;
  document.getElementById('carouselTrack').style.transform = `translateX(-${slideIndex * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}

function nextSlide() { setSlide(slideIndex + 1); }
function prevSlide() { setSlide(slideIndex - 1); }

// Auto-advance
setInterval(() => {
  if (currentSection === 'gallerySection') nextSlide();
}, 4000);

// ============================================================
// SECTION 5 — TIMELINE SCROLL ANIMATION
// ============================================================

function observeTimeline() {
  const items = document.querySelectorAll('.timeline-item[data-aos]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  items.forEach(el => io.observe(el));
}

// ============================================================
// SECTION 6 — REASON CARDS
// ============================================================

function buildReasonCards() {
  const grid = document.getElementById('reasonsGrid');
  if (grid.children.length) return; // Already built
  reasons.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `
      <div class="reason-inner">
        <div class="reason-front">${r.emoji}</div>
        <div class="reason-back">${r.text}</div>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    grid.appendChild(card);
  });
}

// ============================================================
// SECTION 7 — LOVE METER
// ============================================================

function startLoveMeter() {
  const bar   = document.getElementById('meterBar');
  const pct   = document.getElementById('meterPercent');
  const label = document.getElementById('meterLabel');
  const emoji = document.getElementById('meterEmoji');
  const stages = [
    { v: 30,  l: 'Scanning hearts… 🔍', e: '🤔' },
    { v: 60,  l: 'Detecting infinite love…', e: '😍' },
    { v: 90,  l: 'Off the charts!', e: '💕' },
    { v: 100, l: '∞ % Compatible!', e: '💖' },
  ];
  let s = 0;

  bar.style.width = '0%';
  pct.textContent = '0%';
  emoji.textContent = '';

  function next() {
    if (s >= stages.length) return;
    const st = stages[s++];
    bar.style.width    = st.v + '%';
    label.textContent  = st.l;
    emoji.textContent  = st.e;
    pct.textContent    = (s === stages.length ? '∞' : st.v) + '%';
    if (s < stages.length) setTimeout(next, 800);
  }
  next();
}

// ============================================================
// SECTION 8 — QUIZ
// ============================================================

let quizScore = 0;
let quizCurrent = 0;

function startQuiz() {
  quizScore = 0;
  quizCurrent = 0;
  document.getElementById('quizScore').classList.add('hidden');
  document.getElementById('quizCard').classList.remove('hidden');
  showQuestion();
}

function showQuestion() {
  const q = quizQuestions[quizCurrent];
  document.getElementById('questionNum').textContent = `Question ${quizCurrent + 1} of ${quizQuestions.length}`;
  document.getElementById('questionText').textContent = q.q;
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.onclick = () => handleAnswer(btn, i, q.correct);
    opts.appendChild(btn);
  });
}

function handleAnswer(btn, chosen, correct) {
  document.querySelectorAll('.quiz-option').forEach(b => b.onclick = null);
  if (chosen === correct) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    document.querySelectorAll('.quiz-option')[correct].classList.add('correct');
  }
  setTimeout(() => {
    quizCurrent++;
    if (quizCurrent < quizQuestions.length) {
      showQuestion();
    } else {
      showQuizResult();
    }
  }, 1000);
}

function showQuizResult() {
  document.getElementById('quizCard').classList.add('hidden');
  const scoreEl = document.getElementById('quizScore');
  scoreEl.classList.remove('hidden');
  const pct = Math.round((quizScore / quizQuestions.length) * 100);
  let emoji, title, text;
  if (pct >= 80) {
    emoji = '🏆'; title = 'You Know Me So Well!';
    text = `${pct}% correct! You truly pay attention. I love you so much! 💖`;
  } else if (pct >= 50) {
    emoji = '😄'; title = 'Pretty Good!';
    text = `${pct}% correct! We still have so much to learn about each other — and I love that! 💕`;
  } else {
    emoji = '😂'; title = 'You Need More Study Sessions!';
    text = `${pct}% correct! Good thing I love you anyway! More cuddle study sessions needed! 🥰`;
  }
  document.getElementById('scoreEmoji').textContent = emoji;
  document.getElementById('scoreTitle').textContent = title;
  document.getElementById('scoreText').textContent  = text;
}

function restartQuiz() { startQuiz(); }

// ============================================================
// SECTION 9 — SPIN THE WHEEL
// ============================================================

let spinning = false;
let wheelRotation = 0;

function drawWheel(highlight = -1) {
  const canvas = document.getElementById('wheelCanvas');
  const ctx    = canvas.getContext('2d');
  const cx     = canvas.width / 2;
  const cy     = canvas.height / 2;
  const r      = cx - 4;
  const slice  = (2 * Math.PI) / WHEEL_PRIZES.length;

  const colors = [
    '#ff2d6b','#ffd700','#c2006f','#ff6fa8',
    '#8b0045','#ffe566','#ff4081','#ffb347',
  ];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  WHEEL_PRIZES.forEach((prize, i) => {
    const start = i * slice;
    const end   = start + slice;

    // Segment
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = i === highlight ? '#fff0f5' : colors[i % colors.length];
    ctx.fill();
    ctx.strokeStyle = '#1a0010';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Text
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + slice / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = i % 2 === 0 ? '#1a0010' : '#fff0f5';
    ctx.font = 'bold 10px Lato, sans-serif';
    const words = prize.split(' ');
    words.forEach((w, wi) => {
      ctx.fillText(w, r - 10, wi * 13 - ((words.length - 1) * 6));
    });
    ctx.restore();
  });

  // Center circle
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, 2 * Math.PI);
  ctx.fillStyle = '#1a0010';
  ctx.fill();
  ctx.strokeStyle = '#ffd700';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = '16px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('💖', cx, cy);
}

function spinWheel() {
  if (spinning) return;
  spinning = true;
  document.getElementById('spinBtn').disabled = true;
  document.getElementById('spinResult').classList.add('hidden');

  const extraSpins = 5 + Math.floor(Math.random() * 5);
  const randomAngle = Math.random() * 360;
  const total = extraSpins * 360 + randomAngle;
  const duration = 4000;
  const start = performance.now();
  const startRot = wheelRotation;

  const canvas = document.getElementById('wheelCanvas');
  const ctx    = canvas.getContext('2d');

  function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = startRot + total * ease;
    wheelRotation = current;

    const cx = canvas.width / 2, cy = canvas.height / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((current * Math.PI) / 180);
    ctx.translate(-cx, -cy);
    drawWheel(-1);
    ctx.restore();

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      // Which slice did the pointer land on?
      const slice   = 360 / WHEEL_PRIZES.length;
      const norm    = ((360 - (wheelRotation % 360)) + slice / 2) % 360;
      const idx     = Math.floor(norm / slice) % WHEEL_PRIZES.length;
      const prize   = WHEEL_PRIZES[idx];

      spinning = false;
      document.getElementById('spinBtn').disabled = false;
      const res = document.getElementById('spinResult');
      res.textContent = '🎉 ' + prize;
      res.classList.remove('hidden');
      spawnConfetti(60);
    }
  }
  requestAnimationFrame(frame);
}

// ============================================================
// SECTION 10 — SCRATCH CARD
// ============================================================

function initScratch() {
  const canvas = document.getElementById('scratchCanvas');
  const ctx    = canvas.getContext('2d');
  let isDrawing = false;

  // Gold scratch layer
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0,   '#ffd700');
  grad.addColorStop(0.5, '#ffe566');
  grad.addColorStop(1,   '#c8890a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Instruction text
  ctx.fillStyle = '#1a0010';
  ctx.font = 'bold 18px Lato, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🪙 Scratch Here!', canvas.width / 2, canvas.height / 2 - 10);
  ctx.font = '13px Lato, sans-serif';
  ctx.fillText('Use finger or mouse', canvas.width / 2, canvas.height / 2 + 16);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const src  = e.touches ? e.touches[0] : e;
    return { x: src.clientX - rect.left, y: src.clientY - rect.top };
  }

  function scratch(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  canvas.addEventListener('mousedown',  (e) => { isDrawing = true; scratch(e); });
  canvas.addEventListener('mousemove',  scratch);
  canvas.addEventListener('mouseup',    () => isDrawing = false);
  canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); }, { passive: false });
  canvas.addEventListener('touchmove',  scratch, { passive: false });
  canvas.addEventListener('touchend',   () => isDrawing = false);
}

function resetScratch() {
  initScratch();
}

// ============================================================
// SECTION 11 — COUNTDOWN
// ============================================================

let countdownInterval;

function startCountdown() {
  clearInterval(countdownInterval);
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const start  = new Date(TOGETHER_SINCE);
  const now    = new Date();
  let   diff   = now - start;

  if (diff < 0) { diff = 0; }

  const sec   = Math.floor(diff / 1000);
  const min   = Math.floor(sec / 60);
  const hr    = Math.floor(min / 60);
  const day   = Math.floor(hr  / 24);
  const month = Math.floor(day / 30.44);
  const year  = Math.floor(month / 12);

  document.getElementById('cdYears').textContent  = year;
  document.getElementById('cdMonths').textContent = month % 12;
  document.getElementById('cdDays').textContent   = day % 30;
  document.getElementById('cdHours').textContent  = hr   % 24;
  document.getElementById('cdMins').textContent   = min  % 60;
  document.getElementById('cdSecs').textContent   = sec  % 60;
}

// ============================================================
// SECTION 13 — GIFT BOX
// ============================================================

function openGift() {
  const wrap = document.getElementById('giftBoxWrap');
  if (wrap.classList.contains('opened')) return;
  wrap.classList.add('opened');
  spawnConfetti(100);
  setTimeout(() => {
    document.getElementById('giftMessage').classList.remove('hidden');
  }, 700);
}

// ============================================================
// SECTION 14 — FIREWORKS
// ============================================================

let fwAnimId;

function startFireworks() {
  const canvas = document.getElementById('fireworksCanvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const particles = [];

  class FWParticle {
    constructor(x, y, color) {
      this.x = x; this.y = y; this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.alpha = 1;
      this.decay = 0.015 + Math.random() * 0.02;
      this.size  = 3 + Math.random() * 4;
      this.sym   = Math.random() > .7 ? '❤️' : null;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vy += 0.08;
      this.alpha -= this.decay;
    }
    draw() {
      if (this.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = this.alpha;
      if (this.sym) {
        ctx.font = `${this.size * 3}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText(this.sym, this.x, this.y);
      } else {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function burst() {
    const x     = 60 + Math.random() * (canvas.width - 120);
    const y     = 40 + Math.random() * (canvas.height * .6);
    const hue   = Math.floor(Math.random() * 360);
    const color = `hsl(${hue},100%,65%)`;
    for (let i = 0; i < 60; i++) particles.push(new FWParticle(x, y, color));
  }

  let burstInterval = setInterval(burst, 700);
  burst(); burst();

  function loop() {
    ctx.fillStyle = 'rgba(26,0,16,0.18)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    for (let i = particles.length - 1; i >= 0; i--) {
      if (particles[i].alpha <= 0) particles.splice(i, 1);
    }
    fwAnimId = requestAnimationFrame(loop);
  }
  loop();

  // Stop after leaving section
  const observer = new MutationObserver(() => {
    if (!document.getElementById('fireworksSection').classList.contains('active')) {
      clearInterval(burstInterval);
      cancelAnimationFrame(fwAnimId);
      observer.disconnect();
    }
  });
  observer.observe(document.getElementById('fireworksSection'), { attributes: true, attributeFilter: ['class'] });
}

// ============================================================
// SECTION 15 — FINAL PAGE
// ============================================================

let finalAnimId;

function startFinalPage() {
  spawnConfetti(150);

  const canvas = document.getElementById('finalCanvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const hearts = [];

  class FinalHeart {
    constructor() { this.reset(true); }
    reset(init) {
      this.x     = Math.random() * canvas.width;
      this.y     = init ? Math.random() * canvas.height : canvas.height + 30;
      this.size  = 14 + Math.random() * 28;
      this.vy    = -(0.5 + Math.random() * 1);
      this.vx    = (Math.random() - .5) * 0.5;
      this.alpha = 0.15 + Math.random() * 0.4;
      this.sym   = ['❤️','💕','💖','💗','💓'][Math.floor(Math.random() * 5)];
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.y < -40) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.fillText(this.sym, this.x, this.y);
      ctx.restore();
    }
  }

  for (let i = 0; i < 40; i++) hearts.push(new FinalHeart());

  // Mini fireworks
  const fparticles = [];
  function miniburstFinal() {
    const x = 50 + Math.random() * (canvas.width - 100);
    const y = 30 + Math.random() * (canvas.height * .5);
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3;
      fparticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: `hsl(${Math.floor(Math.random()*360)},100%,65%)`,
        alpha: 1, decay: 0.02, size: 2 + Math.random() * 3,
      });
    }
  }
  const finalBurst = setInterval(miniburstFinal, 1000);

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => { h.update(); h.draw(); });
    fparticles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.alpha -= p.decay;
      if (p.alpha <= 0) return;
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    for (let i = fparticles.length - 1; i >= 0; i--) {
      if (fparticles[i].alpha <= 0) fparticles.splice(i, 1);
    }
    finalAnimId = requestAnimationFrame(loop);
  }
  loop();

  const observer = new MutationObserver(() => {
    if (!document.getElementById('finalPage').classList.contains('active')) {
      clearInterval(finalBurst);
      cancelAnimationFrame(finalAnimId);
      observer.disconnect();
    }
  });
  observer.observe(document.getElementById('finalPage'), { attributes: true, attributeFilter: ['class'] });
}

// ============================================================
// INIT
// ============================================================

window.addEventListener('DOMContentLoaded', () => {
  // Draw wheel on load so it's ready
  drawWheel();

  // Prevent double-tap zoom on iOS for buttons
  document.querySelectorAll('button').forEach(b => {
    b.addEventListener('touchend', e => e.preventDefault());
  });
});
