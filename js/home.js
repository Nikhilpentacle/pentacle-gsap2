/* home.js - Home page specific animations */

function initHomePage() {
  /* Hero reveal sequence */
  const tl = gsap.timeline({ delay: 0.2 });

  tl.to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .to('.h-word', {
      y: 0, duration: 1.1, stagger: 0.08, ease: 'power4.out'
    }, '-=0.4')
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');

  /* Hero heading parallax on scroll */
  gsap.to('.hero-heading', {
    yPercent: 30, ease: 'none',
    scrollTrigger: { trigger: '#hero', scrub: 1, start: 'top top', end: 'bottom top' }
  });

  /* Hero video scale on scroll */
  gsap.to('.hero-media video', {
    scale: 1.15, ease: 'none',
    scrollTrigger: { trigger: '#hero', scrub: 1.5, start: 'top top', end: 'bottom top' }
  });

  /* About section - sticky parallax */
  gsap.from('.about-left', {
    x: -60, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#about', start: 'top 75%' }
  });
  gsap.from('.about-right', {
    x: 60, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#about', start: 'top 75%' }
  });

  /* Work showcase items */
  gsap.utils.toArray('.ws-item').forEach((item, i) => {
    gsap.from(item, {
      y: 100, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 85%' }
    });
  });

  /* Services stagger with line reveal */
  gsap.utils.toArray('.svc-item').forEach((item, i) => {
    gsap.from(item, {
      y: 60, opacity: 0, duration: 0.7, delay: i * 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '#services', start: 'top 75%' }
    });
  });

  /* CTA section */
  gsap.from('#cta .cta-inner', {
    scale: 0.9, opacity: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#cta', start: 'top 75%' }
  });

  /* Marquee speed on scroll */
  ScrollTrigger.create({
    trigger: '.marquee-wrap',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: self => {
      const speed = 1 + self.getVelocity() / 2000;
      document.querySelector('.marquee-track').style.animationDuration = (20 / Math.abs(speed)) + 's';
    }
  });
}

/* Wait for preloader to finish */
const origInit = window.initPage;
window.initPage = function () {
  if (origInit) origInit();
  initHomePage();
};
