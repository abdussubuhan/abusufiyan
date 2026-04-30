// ══ Drive image URL helper ══
function driveImg(id, size = 'w800') {
  return `https://drive.google.com/thumbnail?id=${id}&sz=${size}`;
}

// ══ All images from Drive ══
const IMAGES = [
  { id:'1QVW1H-GQ5g0E2lrYiKTT42tHTUQi-Wrd', cat:'wedding' },
  { id:'1no3SfiJlHbao98Xc6nfsrgeDuA_kCCQv', cat:'wedding' },
  { id:'1voGulJKMJmWnrGO3-D5fxltqZgbYQMss', cat:'decor'   },
  { id:'1BvUgLRmqgUZ8hPf2QOeX9WEZPjAXXbxo', cat:'wedding' },
  { id:'1scn4v9QH0gSgzXW97pG888LxFft2sboF', cat:'event'   },
  { id:'1VDUGXoY-S3rsQ5ntiXYBpQ2TMtmlHDRO', cat:'decor'   },
  { id:'1i2FGyLo4vfuh4HV88aF2ajQfOGN245SC', cat:'event'   },
  { id:'1_-iIDUOTogG3kFFm4Obh4RMYtwhbs-bT', cat:'decor'   },
  { id:'14b7hBKaA-4xdJltLk5XJGAFKbBEIIprd', cat:'wedding' },
  { id:'1hi97EMSLVlIi2ws00ZzorIIMGEevHMG6', cat:'wedding' },
  { id:'1___33jNVsy9qexfNGhg6a4m_hMkd-SnW', cat:'event'   },
  { id:'1c-9L7Oq3koZf4awX0C04wD61dPtzPrGX', cat:'decor'   },
  { id:'1W-TB73cXHKivq7vcGd6xCGBYKAaoBPoc', cat:'wedding' },
  { id:'1BVCX6JNNKityq1LHDsYHqZ2rspigFY35', cat:'wedding' },
  { id:'1y6PvTPoVlxGLPb9AsFsBfvq6f_UQgUTz', cat:'event'   },
  { id:'1YpJF21VZ2yQdEH_f0GIW4KC3JeiVqCdR', cat:'decor'   },
  { id:'1EtUsQEQ68Dg-Fh7w7VwQra54h_AF_mFJ', cat:'wedding' },
  { id:'1s7F15pkXP0n1qJ9GPggC_-H7zYZ7L-_T', cat:'event'   },
  { id:'1Me6w23t2ZujJ5EB-b5_c7eOrXoJNTOLL', cat:'decor'   },
  { id:'1DWZBgeQSddqiv6t3Wxt3Lu7OMccdUlkw', cat:'wedding' },
  { id:'1oO7Llj2uD88vzQ2uWINR13_CO4PeVYhz', cat:'event'   },
  { id:'1nqPDelOS5r3LVm5TXz-f4xVXTfnBPt1P', cat:'decor'   },
  { id:'1ge3q0Bt9aWbfv9vaEVIL3VV7f19OOjZe', cat:'wedding' },
  { id:'1Y2HeXe3o0qnI1IMwzjoJmftGNPJX4Zrf', cat:'event'   },
  { id:'18XGsn4xFzBkeV5AUAO15rYQFUJBDS2mW', cat:'decor'   },
  { id:'1AIhPaW0Wvv7_Xm2AXhPLX_XIzRIyhrh4', cat:'wedding' },
  { id:'1ioDbaxw4Z2_DwXsxj2_hiY-xtGdJtGkD', cat:'event'   },
  { id:'1ewZ6b0-GvypQO4mz-rIHGJL0KbKcw5s4', cat:'decor'   },
  { id:'1XG54OG_e-naMDyRW_UKLGX0qDBj1Ao8x', cat:'event'   },
  { id:'1TgWIYx_eAV5TyZ-tsaTdCaqCLUjiD1Re', cat:'decor'   },
];

// ══ Story Chapters — each chapter shows one featured image + supporting thumbs ══
const CHAPTERS = [
  {
    tag: 'Wedding Décor', num: '01',
    title: 'Where Every\n<em>Wedding Blooms</em>',
    body: 'Grand mandaps adorned with cascading roses, jasmine garlands, and golden marigolds — Abu Sufiyan turns sacred wedding moments into floral masterpieces that guests remember forever.',
    featured: 0, thumbs: [1, 8, 9, 12]
  },
  {
    tag: 'Stage Design', num: '02',
    title: 'The <em>Grand\nStage</em>',
    body: 'Reception stages that command attention. From towering floral backdrops to illuminated arches, each stage is designed to make the couple feel like royalty amid a garden of dreams.',
    featured: 13, thumbs: [14, 3, 16, 23]
  },
  {
    tag: 'Floral Arches', num: '03',
    title: '<em>Entrance</em>\nArches & Gates',
    body: 'First impressions crafted in petals. Abu\'s entrance arches and floral gates welcome guests into a world transformed — where every doorway becomes a portal to celebration.',
    featured: 19, thumbs: [11, 2, 7, 25]
  },
  {
    tag: 'Event Florals', num: '04',
    title: 'Celebrations\n<em>In Full Bloom</em>',
    body: 'Birthdays, naming ceremonies, anniversaries, housewarmings — no occasion is too intimate or too grand. Each event gets a unique floral identity crafted with care and artistry.',
    featured: 4, thumbs: [6, 10, 20, 27]
  },
  {
    tag: 'Décor Details', num: '05',
    title: 'Beauty Lives\n<em>in the Details</em>',
    body: 'Table centrepieces, floating arrangements, floral walls and backdrops — the finishing touches that transform a venue into an experience. Every corner tells a story.',
    featured: 15, thumbs: [5, 18, 24, 28]
  },
  {
    tag: 'Recent Works', num: '06',
    title: 'The Latest\n<em>Floral Stories</em>',
    body: 'Fresh from the studio — Abu\'s newest creations pushing the boundaries of floral artistry in Kochi, Perumbavoor, Aluva and across Ernakulam. Each work more breathtaking than the last.',
    featured: 22, thumbs: [21, 26, 29, 17]
  },
];

// ══ Build story chapters ══
function buildChapters() {
  const container = document.getElementById('storyChapters');
  if (!container) return;
  container.innerHTML = CHAPTERS.map((ch, i) => {
    const isReverse = i % 2 !== 0;
    const feat = IMAGES[ch.featured];
    const thumbsHTML = ch.thumbs.map(idx => `
      <div class="chapter-thumb" onclick="openLightbox(${idx})">
        <img src="${driveImg(IMAGES[idx].id, 'w300')}" alt="Floral work" loading="lazy"/>
      </div>`).join('');
    return `
    <div class="chapter${isReverse ? ' chapter-reverse' : ''}" data-ch="${i}">
      <div class="chapter-img-wrap" onclick="openLightbox(${ch.featured})">
        <img src="${driveImg(feat.id, 'w1200')}" alt="${ch.tag}" loading="lazy"/>
      </div>
      <div class="chapter-text">
        <span class="chapter-num">${ch.num}</span>
        <span class="chapter-tag">${ch.tag}</span>
        <h3 class="chapter-title">${ch.title.replace('\n','<br/>')}</h3>
        <p class="chapter-body">${ch.body}</p>
        <div class="chapter-thumbs">${thumbsHTML}</div>
      </div>
    </div>`;
  }).join('');
  observeChapters();
}

// ══ Chapter scroll observer ══
function observeChapters() {
  const chapters = document.querySelectorAll('.chapter');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  chapters.forEach(c => obs.observe(c));
}

// ══ Lightbox ══
let currentLbIndex = 0;
function openLightbox(idx) {
  currentLbIndex = idx;
  document.getElementById('lbImg').src = driveImg(IMAGES[idx].id, 'w1600');
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function lbNavigate(dir) {
  currentLbIndex = (currentLbIndex + dir + IMAGES.length) % IMAGES.length;
  document.getElementById('lbImg').src = driveImg(IMAGES[currentLbIndex].id, 'w1600');
}
document.getElementById('lbClose').onclick = closeLightbox;
document.getElementById('lbPrev').onclick = () => lbNavigate(-1);
document.getElementById('lbNext').onclick = () => lbNavigate(1);
document.getElementById('lightbox').addEventListener('click', function(e) { if (e.target === this) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbNavigate(-1);
  if (e.key === 'ArrowRight') lbNavigate(1);
});

// ══ Canvas Petal Particles ══
function initCanvas() {
  const canvas = document.getElementById('petalCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, petals = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randBetween(a, b) { return a + Math.random() * (b - a); }

  const colors = [
    'rgba(201,112,90,',
    'rgba(240,217,206,',
    'rgba(201,168,76,',
    'rgba(245,184,160,',
    'rgba(253,232,216,',
  ];

  class Petal {
    constructor() { this.reset(); }
    reset() {
      this.x = randBetween(0, W);
      this.y = randBetween(-H * 0.2, H * 1.1);
      this.z = randBetween(0.2, 1);
      this.size = randBetween(4, 14) * this.z;
      this.speedY = randBetween(0.3, 1.2) * this.z;
      this.speedX = randBetween(-0.4, 0.4);
      this.rot = randBetween(0, Math.PI * 2);
      this.rotSpeed = randBetween(-0.02, 0.02);
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.alpha = randBetween(0.3, 0.8) * this.z;
      this.swing = randBetween(0.01, 0.03);
      this.swingOffset = randBetween(0, Math.PI * 2);
    }
    draw(t) {
      ctx.save();
      ctx.translate(this.x + Math.sin(t * this.swing + this.swingOffset) * 30, this.y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 0.45, this.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      this.rot += this.rotSpeed;
      if (this.y > H + 20) this.reset();
    }
  }

  for (let i = 0; i < 60; i++) petals.push(new Petal());

  let t = 0;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    t += 0.016;
    petals.forEach(p => { p.draw(t); p.update(); });
    requestAnimationFrame(animate);
  }
  animate();
}

// ══ Scroll Reveal (general) ══
function observeReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ══ Stats counter ══
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = +el.dataset.target;
    let current = 0, step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}
new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) { animateStats(); }
}, { threshold: 0.5 }).observe(document.querySelector('.section-stats') || document.body);

// ══ Scroll events ══
window.addEventListener('scroll', () => {
  // Nav style
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
  // Parallax
  const div = document.getElementById('parallaxDiv');
  if (div) {
    const rect = div.getBoundingClientRect();
    const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const img = div.querySelector('.parallax-img');
    if (img) img.style.transform = `translateY(${-progress * 80}px)`;
  }
}, { passive: true });

// ══ Mobile Menu ══
const hamburger = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ══ Form — posts to Convex HTTP endpoint ══
async function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const successEl = document.getElementById('formSuccess');
  const form = e.target;

  btn.textContent = 'Sending… ✿'; btn.disabled = true;

  const payload = {
    name:    form.name.value.trim(),
    phone:   form.phone.value.trim(),
    event:   form.event?.value || undefined,
    date:    form.date?.value  || undefined,
    message: form.message?.value.trim() || undefined,
  };

  try {
    const base = (window.SITE_CONFIG && window.SITE_CONFIG.CONVEX_SITE_URL)
      ? window.SITE_CONFIG.CONVEX_SITE_URL
      : 'https://strong-rook-626.convex.site';

    const res = await fetch(`${base}/submit-enquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (data.success) {
      successEl.textContent = '✓ Thank you! Abu will reach out shortly on WhatsApp or call.';
      successEl.style.color = '#8fac8a';
      successEl.style.display = 'block';
      btn.style.display = 'none';
      form.reset();
    } else {
      throw new Error(data.error || 'Failed');
    }
  } catch (err) {
    successEl.textContent = '⚠ Could not send. Please WhatsApp us at 9072234430.';
    successEl.style.color = '#c9705a';
    successEl.style.display = 'block';
    btn.textContent = 'Try Again ✿'; btn.disabled = false;
  }
}

// ══ Preloader ══
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
    initCanvas();
    buildChapters();
    observeReveal();
  }, 1800);
});
