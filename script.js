/* ═══════════════════════════════════════════
   BIRTHDAY WEBSITE — script.js
   Flow: Loading → PIN → Gift → Main Site
═══════════════════════════════════════════ */

const SECRET_PIN = '250603';
let pinEntry = '';

/* ─────────────────────────────────────────
   STEP 0 · LOADING SCREEN
───────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(showPinScreen, 2800);
});

function showPinScreen() {
  document.getElementById('loading-screen').classList.remove('active');
  document.getElementById('pin-screen').classList.add('active');
}

/* ─────────────────────────────────────────
   STEP 1 · PIN SCREEN
───────────────────────────────────────── */
document.querySelectorAll('.pin-btn[data-val]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (pinEntry.length >= 6) return;
    pinEntry += btn.dataset.val;
    updatePinDisplay();
    if (pinEntry.length === 6) {
      setTimeout(checkPin, 200);
    }
  });
});

document.getElementById('pin-del').addEventListener('click', () => {
  if (pinEntry.length > 0) {
    pinEntry = pinEntry.slice(0, -1);
    updatePinDisplay();
    document.getElementById('pin-error').classList.add('hidden');
  }
});

function updatePinDisplay() {
  for (let i = 0; i < 6; i++) {
    const dot = document.getElementById('d' + i);
    dot.classList.toggle('filled', i < pinEntry.length);
  }
}

function checkPin() {
  if (pinEntry === SECRET_PIN) {
    for (let i = 0; i < 6; i++) {
      const dot = document.getElementById('d' + i);
      dot.style.background = '#7ec8a0';
    }
    setTimeout(showGiftScreen, 600);
  } else {
    const errEl = document.getElementById('pin-error');
    errEl.classList.remove('hidden');
    document.querySelectorAll('.pin-dot').forEach(d => {
      d.classList.add('shake');
      d.style.background = '#e88a9a';
      setTimeout(() => { d.classList.remove('shake'); d.style.background = ''; }, 500);
    });
    pinEntry = '';
    setTimeout(() => { updatePinDisplay(); }, 500);
  }
}

/* ─────────────────────────────────────────
   STEP 2 · GIFT ANIMATION
───────────────────────────────────────── */
function showGiftScreen() {
  document.getElementById('pin-screen').classList.remove('active');
  document.getElementById('gift-screen').classList.add('active');

  setTimeout(() => {
    document.getElementById('gift-lid').classList.add('open');
    spawnStars();
  }, 900);

  setTimeout(() => {
    document.getElementById('gift-screen').classList.remove('active');
    launchMainSite();
  }, 3200);
}

function spawnStars() {
  const container = document.getElementById('gift-stars');
  const emojis = ['✨','🌸','🎀','💫','🌷','🎊','⭐','💕'];
  for (let i = 0; i < 16; i++) {
    const el = document.createElement('span');
    el.className = 'gift-star';
    el.textContent = emojis[i % emojis.length];
    const angle = (i / 16) * 360;
    const rad   = angle * Math.PI / 180;
    const dist1 = 60 + Math.random() * 40;
    const dist2 = 100 + Math.random() * 60;
    el.style.setProperty('--tx',  Math.cos(rad) * dist1 + 'px');
    el.style.setProperty('--ty',  Math.sin(rad) * dist1 - 40 + 'px');
    el.style.setProperty('--tx2', Math.cos(rad) * dist2 + 'px');
    el.style.setProperty('--ty2', Math.sin(rad) * dist2 - 80 + 'px');
    el.style.animationDelay = (i * 60) + 'ms';
    el.style.left = '-8px';
    el.style.top  = '-60px';
    container.appendChild(el);
  }
}

/* ─────────────────────────────────────────
   STEP 3 · MAIN SITE
───────────────────────────────────────── */
function launchMainSite() {
  const site = document.getElementById('main-site');
  site.classList.remove('hidden');
  site.style.opacity = '0';
  site.style.transition = 'opacity .8s ease';
  setTimeout(() => { site.style.opacity = '1'; }, 30);

  const music = document.getElementById('bg-music');
  music.volume = 0.3;
  music.play().catch(() => {});

  document.getElementById('music-toggle').addEventListener('click', () => {
    const btn = document.getElementById('music-toggle');
    if (music.paused) {
      music.play();
      btn.textContent = '🎵';
    } else {
      music.pause();
      btn.textContent = '🔇';
    }
  });

  setupScrollReveal();
  setupDateSection();
  setupLetterSection();
  setupBouquet();
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────── */
function setupScrollReveal() {
  const sections = document.querySelectorAll('.section');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.reveal').forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 120);
        });
        onSectionVisible(e.target.id);
      }
    });
  }, { threshold: 0.25 });

  sections.forEach(s => io.observe(s));

  document.querySelectorAll(
    '.hero-eyebrow, .hero-title, .hero-sub, .hero-divider, .scroll-arrow, ' +
    '.section-eyebrow, .section-title, .photo-frame, .bouquet-note, ' +
    '.closing-card, .date-now, .date-arrow-down, .date-now-label'
  ).forEach(el => el.classList.add('reveal'));
}

const sectionSeen = new Set();
function onSectionVisible(id) {
  if (sectionSeen.has(id)) return;
  sectionSeen.add(id);
  if (id === 'sec-date')    triggerDateAnimation();
  if (id === 'sec-letter')  triggerLetterAnimation();
  if (id === 'sec-bouquet') triggerBouquetAnimation();
}

/* ─────────────────────────────────────────
   DATE SECTION — scatter then assemble
───────────────────────────────────────── */
function setupDateSection() {}

function triggerDateAnimation() {
  const dpDay  = document.getElementById('dp-day');
  const dpYear = document.getElementById('dp-year');

  dpDay.style.transition  = 'none';
  dpYear.style.transition = 'none';
  dpDay.style.transform   = `translate(${randOff()}px, ${randOff()}px) rotate(${randRot()}deg)`;
  dpYear.style.transform  = `translate(${randOff()}px, ${randOff()}px) rotate(${randRot()}deg)`;
  dpDay.style.opacity     = '0.3';
  dpYear.style.opacity    = '0.3';

  setTimeout(() => {
    dpDay.style.transition  = 'transform 1s cubic-bezier(.4,0,.2,1), opacity .8s ease';
    dpYear.style.transition = 'transform 1.2s cubic-bezier(.4,0,.2,1), opacity .8s ease';
    dpDay.style.transform   = 'translate(0,0) rotate(0deg)';
    dpYear.style.transform  = 'translate(0,0) rotate(0deg)';
    dpDay.style.opacity     = '1';
    dpYear.style.opacity    = '1';
  }, 300);

  setTimeout(() => {
    document.getElementById('days-counter').classList.remove('hidden');
    animateCounter(0, 8400, 2200);
  }, 2000);
}

function randOff() { return (Math.random() - .5) * 120; }
function randRot() { return (Math.random() - .5) * 40; }

function animateCounter(from, to, duration) {
  const el    = document.getElementById('days-number');
  const start = performance.now();
  function step(now) {
    const t       = Math.min((now - start) / duration, 1);
    const eased   = 1 - Math.pow(1 - t, 3);
    const current = Math.round(from + (to - from) * eased);
    el.textContent = current.toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ─────────────────────────────────────────
   LETTER SECTION — typewriter
   ✏️ Ubah isi teks surat di sini
───────────────────────────────────────── */
const LETTER_TEXT = `happy birthday Audinda Nurul Istiqlal.

Thank you for being here in this world and for teaching me so many things about the true meaning of life. Thank you for being such a kind person with a personality that is always inspiring and wonderful. Thank you for holding on and fighting through everything until now. Thank you for embracing who you truly are and for staying genuine. I always pray that God surrounds your life with endless goodness, blessings, and happiness.

Twenty-three years have not been easy, but you are amazing because you never gave up. There have been many steep climbs and sharp obstacles along the way, yet you have always managed to overcome them. You are at your most special when you are simply being yourself. You have a remarkable charm, and that is why so many people cherish and value your presence in their lives.

I hope all of my prayers today reach God. I hope you continue to grow stronger through life's ups and downs. I am not going anywhere; I will always be one of the people who stays by your side. I hope you can be more patient whenever you are faced with difficult challenges.

I also hope that you continue becoming an even better person every day. Never get tired of learning and growing. I truly believe that your future will be brighter than ever.

I love you, sayang. Happy Birthday. ❤️`;

function setupLetterSection() {}

let letterStarted = false;
function triggerLetterAnimation() {
  if (letterStarted) return;
  letterStarted = true;

  const el     = document.getElementById('letter-text');
  const cursor = document.getElementById('letter-cursor');
  let   idx    = 0;
  const speed  = 22;

  function type() {
    if (idx < LETTER_TEXT.length) {
      el.textContent += LETTER_TEXT[idx++];
      el.scrollTop = el.scrollHeight;
      const delay = LETTER_TEXT[idx - 1] === '\n' ? 200 :
                    '.!?,'.includes(LETTER_TEXT[idx - 1]) ? 120 : speed;
      setTimeout(type, delay);
    } else {
      cursor.style.display = 'none';
    }
  }
  type();
}

/* ─────────────────────────────────────────
   BOUQUET SECTION — animated roses
───────────────────────────────────────── */
function setupBouquet() {
  const wrapper = document.getElementById('bouquet-wrapper');

  const paper = document.createElement('div');
  paper.className = 'b-paper';
  paper.style.animationDelay = '0s';
  wrapper.appendChild(paper);

  const ribbon = document.createElement('div');
  ribbon.className = 'b-ribbon';
  ribbon.textContent = '🎀';
  ribbon.style.animationDelay = '.5s';
  wrapper.appendChild(ribbon);
}

let bouquetStarted = false;
function triggerBouquetAnimation() {
  if (bouquetStarted) return;
  bouquetStarted = true;

  const wrapper = document.getElementById('bouquet-wrapper');

  const roses = [
    { emoji:'🌹', x:128, y:60,  delay:.2  },
    { emoji:'🌹', x:100, y:80,  delay:.3  },
    { emoji:'🌹', x:158, y:75,  delay:.4  },
    { emoji:'🌹', x:78,  y:110, delay:.5  },
    { emoji:'🌹', x:182, y:105, delay:.55 },
    { emoji:'🌹', x:128, y:30,  delay:.6  },
    { emoji:'🌹', x:55,  y:140, delay:.65 },
    { emoji:'🌹', x:205, y:135, delay:.7  },
    { emoji:'🌹', x:108, y:120, delay:.75 },
    { emoji:'🌹', x:148, y:125, delay:.8  },
    { emoji:'🌸', x:40,  y:170, delay:.85 },
    { emoji:'🌸', x:220, y:165, delay:.9  },
    { emoji:'🌷', x:88,  y:55,  delay:.95 },
    { emoji:'🌷', x:168, y:50,  delay:1.0 },
    { emoji:'✨', x:30,  y:80,  delay:1.1 },
    { emoji:'✨', x:230, y:75,  delay:1.15},
  ];

  const leaves = [
    { x:60,  y:90,  delay:.6  },
    { x:200, y:85,  delay:.7  },
    { x:45,  y:140, delay:.8  },
    { x:215, y:130, delay:.85 },
    { x:30,  y:190, delay:.9  },
    { x:240, y:185, delay:.95 },
  ];

  roses.forEach(r => {
    const el = document.createElement('div');
    el.className = 'b-rose';
    el.textContent = r.emoji;
    el.style.left  = r.x + 'px';
    el.style.top   = r.y + 'px';
    el.style.animationDelay = r.delay + 's';
    wrapper.appendChild(el);
  });

  leaves.forEach(l => {
    const el = document.createElement('div');
    el.className = 'b-leaf';
    el.textContent = '🍃';
    el.style.left  = l.x + 'px';
    el.style.top   = l.y + 'px';
    el.style.animationDelay = l.delay + 's';
    wrapper.appendChild(el);
  });
}