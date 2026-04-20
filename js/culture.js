/* culture.js - Culture page animations */

function initCulturePage() {
  /* Page hero reveal */
  const tl = gsap.timeline({ delay: 0.2 });
  tl.from('.ph-content .label', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .to('.h-word', { y: 0, duration: 1.1, stagger: 0.1, ease: 'power4.out' }, '-=0.3');

  /* Hero parallax */
  gsap.to('.ph-bg video', {
    yPercent: 20, ease: 'none',
    scrollTrigger: { trigger: '.page-hero', scrub: 1.5, start: 'top top', end: 'bottom top' }
  });

  /* Manifesto text reveal word by word */
  const manifesto = document.querySelector('.manifesto-text');
  if (manifesto) {
    gsap.from(manifesto, {
      y: 60, opacity: 0, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: manifesto, start: 'top 80%' }
    });
  }

  /* Values cards stagger */
  gsap.from('.val-card', {
    y: 80, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.values-grid', start: 'top 80%' }
  });

  /* Team cards with image scale */
  gsap.utils.toArray('.team-card').forEach((card, i) => {
    gsap.from(card, {
      y: 60, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.team-grid', start: 'top 80%' }
    });
  });

  /* Gallery items stagger */
  gsap.from('.gal-item', {
    scale: 0.9, opacity: 0, stagger: 0.1, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' }
  });

  /* Culture video reveal */
  gsap.from('.cv-wrap', {
    scale: 0.92, opacity: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#culture-video', start: 'top 75%' }
  });

  /* Perks stagger */
  gsap.from('.perk-item', {
    y: 60, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.perks-grid', start: 'top 80%' }
  });
}

const origInit = window.initPage;
window.initPage = function () {
  if (origInit) origInit();
  initCulturePage();
};
