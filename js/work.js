/* work.js - Work page animations */

function initWorkPage() {
  /* Page hero reveal */
  const tl = gsap.timeline({ delay: 0.2 });
  tl.from('.ph-content .label', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .to('.h-word', { y: 0, duration: 1.1, stagger: 0.1, ease: 'power4.out' }, '-=0.3');

  /* Page hero parallax */
  gsap.to('.ph-bg img, .ph-bg video', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '.page-hero', scrub: 1.5, start: 'top top', end: 'bottom top' }
  });

  /* Filter functionality */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.wg-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach((card, i) => {
        const show = filter === 'all' || card.dataset.cat === filter;
        if (show) {
          card.classList.remove('hidden');
          gsap.fromTo(card,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, delay: i * 0.05, ease: 'power3.out' }
          );
        } else {
          gsap.to(card, {
            y: -20, opacity: 0, duration: 0.4, ease: 'power3.in',
            onComplete: () => card.classList.add('hidden')
          });
        }
      });
    });
  });

  /* Work cards stagger on scroll */
  gsap.from('.wg-card', {
    y: 80, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.wg-grid', start: 'top 80%' }
  });

  /* Reel section */
  gsap.from('.reel-wrap', {
    scale: 0.92, opacity: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#reel', start: 'top 75%' }
  });

  /* Play button */
  const playBtn = document.getElementById('playBtn');
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      const video = document.querySelector('.reel-video');
      const overlay = document.querySelector('.reel-overlay');
      if (video.paused) {
        video.muted = false;
        video.play();
        gsap.to(overlay, { opacity: 0, duration: 0.5, pointerEvents: 'none' });
      } else {
        video.pause();
        gsap.to(overlay, { opacity: 1, duration: 0.5, pointerEvents: 'all' });
      }
    });
  }
}

const origInit = window.initPage;
window.initPage = function () {
  if (origInit) origInit();
  initWorkPage();
};
