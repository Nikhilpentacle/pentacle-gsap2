/* main.js - Shared across all pages */
gsap.registerPlugin(ScrollTrigger);

/* -- PRELOADER -- */
(function () {
  const pre = document.getElementById('preloader');
  const bar = document.querySelector('.pre-bar');
  const count = document.querySelector('.pre-count');
  if (!pre) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) { progress = 100; clearInterval(interval); done(); }
    bar.style.width = progress + '%';
    count.textContent = Math.floor(progress) + '%';
  }, 80);

  function done() {
    gsap.to(pre, {
      yPercent: -100, duration: 1, ease: 'power4.inOut', delay: 0.3,
      onComplete: () => { pre.style.display = 'none'; initPage(); }
    });
  }
})();

/* -- CURSOR -- */
(function () {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  gsap.ticker.add(() => {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    gsap.set(dot, { x: mx, y: my });
    gsap.set(ring, { x: rx, y: ry });
  });

  document.querySelectorAll('a, button, .wg-card, .ws-item, .team-card, .val-card, .svc-item').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-grow'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-grow'));
  });
})();

/* -- NAV SCROLL -- */
(function () {
  const nav = document.getElementById('nav');
  if (!nav) return;
  ScrollTrigger.create({
    start: 'top -80',
    onEnter: () => nav.classList.add('scrolled'),
    onLeaveBack: () => nav.classList.remove('scrolled')
  });
})();

/* -- HAMBURGER -- */
(function () {
  const btn = document.querySelector('.hamburger');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });
  document.querySelectorAll('.mm-link').forEach(l => {
    l.addEventListener('click', () => { btn.classList.remove('open'); menu.classList.remove('open'); });
  });
})();

/* -- SCROLL PROGRESS LINE -- */
(function () {
  const line = document.createElement('div');
  line.className = 'h-scroll-line';
  document.body.appendChild(line);
  gsap.to(line, {
    width: '100%', ease: 'none',
    scrollTrigger: { scrub: 0.3, start: 'top top', end: 'bottom bottom' }
  });
})();

/* -- PARALLAX IMAGES -- */
function initParallax() {
  document.querySelectorAll('.parallax-img').forEach(img => {
    const wrap = img.parentElement;
    gsap.fromTo(img,
      { yPercent: -12 },
      { yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: wrap, scrub: 1.2, start: 'top bottom', end: 'bottom top' }
      }
    );
  });
}

/* -- SPLIT TITLE ANIMATION -- */
function initSplitTitles() {
  document.querySelectorAll('.split-title').forEach(el => {
    const words = el.querySelectorAll('.h-word');
    if (words.length > 0) {
      gsap.to(words, {
        y: 0, opacity: 1, stagger: 0.08, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    } else {
      gsap.from(el, {
        y: 60, opacity: 0, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    }
  });
}

/* -- REVEAL ANIMATIONS -- */
function initReveals() {
  gsap.utils.toArray('.reveal-up').forEach(el => {
    gsap.to(el, {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' }
    });
  });
}

/* -- STAGGER CARDS -- */
function initStaggerCards() {
  const groups = ['.wg-grid', '.values-grid', '.team-grid', '.perks-grid', '.services-grid'];
  groups.forEach(sel => {
    const grid = document.querySelector(sel);
    if (!grid) return;
    const cards = grid.children;
    gsap.from(cards, {
      y: 80, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: grid, start: 'top 80%' }
    });
  });
}

/* -- COUNTER ANIMATION -- */
function initCounters() {
  document.querySelectorAll('.stat-n').forEach(el => {
    const target = parseInt(el.dataset.target);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target, duration: 2, ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.floor(this.targets()[0].val); }
        });
      }
    });
  });
}

/* -- PAGE INIT -- */
function initPage() {
  initParallax();
  initSplitTitles();
  initReveals();
  initStaggerCards();
  initCounters();
  ScrollTrigger.refresh();
}
