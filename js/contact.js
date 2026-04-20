/* contact.js - Contact page animations */

function initContactPage() {
  /* Hero title reveal */
  const tl = gsap.timeline({ delay: 0.2 });
  tl.from('#contact-hero .label', { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' })
    .to('.h-word', { y: 0, duration: 1.1, stagger: 0.1, ease: 'power4.out' }, '-=0.3')
    .from('.contact-sub', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');

  /* Form fields stagger */
  gsap.from('.form-group', {
    y: 40, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-form', start: 'top 80%' }
  });

  gsap.from('.form-submit', {
    y: 30, opacity: 0, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.form-submit', start: 'top 90%' }
  });

  /* Contact info blocks */
  gsap.from('.ci-block', {
    x: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.contact-info', start: 'top 80%' }
  });

  /* Visual parallax */
  gsap.to('#contact-visual img', {
    yPercent: 15, ease: 'none',
    scrollTrigger: { trigger: '#contact-visual', scrub: 1.5, start: 'top bottom', end: 'bottom top' }
  });

  /* Form submission */
  const form = document.getElementById('contact-form');
  const success = document.getElementById('formSuccess');
  if (form && success) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      gsap.to(form, {
        y: -20, opacity: 0, duration: 0.5, ease: 'power3.in',
        onComplete: () => {
          form.style.display = 'none';
          success.classList.add('show');
          gsap.from(success, { scale: 0.8, opacity: 0, duration: 0.7, ease: 'back.out(1.7)' });
        }
      });
    });
  }

  /* Input focus animations */
  document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input.parentElement.querySelector('.form-line'), { width: '100%', duration: 0.4, ease: 'power3.out' });
    });
    input.addEventListener('blur', () => {
      if (!input.value) {
        gsap.to(input.parentElement.querySelector('.form-line'), { width: 0, duration: 0.4, ease: 'power3.in' });
      }
    });
  });
}

const origInit = window.initPage;
window.initPage = function () {
  if (origInit) origInit();
  initContactPage();
};
