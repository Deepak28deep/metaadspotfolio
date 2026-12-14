const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#site-menu');
const progressBar = document.querySelector('.scroll-progress span');
const animationTargets = document.querySelectorAll('[data-reveal], [data-animate]');
const countTargets = document.querySelectorAll('[data-count]');
const navLinks = document.querySelectorAll('[data-nav-link]');
const navSections = document.querySelectorAll('main section[id]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const closeMenu = () => {
  menu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
};

menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('#site-menu a').forEach((link) => link.addEventListener('click', closeMenu));

const updateScrollUI = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) * 100 : 0;
  progressBar.style.width = `${progress}%`;
  header.classList.toggle('scrolled', window.scrollY > 12);
};

updateScrollUI();
window.addEventListener('scroll', updateScrollUI, { passive: true });

const showTarget = (target) => target.classList.add('is-visible');
if (reduceMotion || !('IntersectionObserver' in window)) {
  animationTargets.forEach(showTarget);
} else {
  const revealObserver = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        showTarget(entry.target);
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px' });
  animationTargets.forEach((item) => revealObserver.observe(item));
}

const animateCount = (element) => {
  const target = Number(element.dataset.count);
  const output = element.querySelector('strong');
  const suffix = target === 1500 ? '+' : '';
  if (reduceMotion) {
    output.textContent = target.toLocaleString('en-IN') + suffix;
    return;
  }
  const duration = 1000;
  const start = performance.now();
  const tick = (now) => {
    const ratio = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - ratio, 3);
    output.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
    if (ratio < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

if (reduceMotion || !('IntersectionObserver' in window)) {
  countTargets.forEach(animateCount);
} else {
  const countObserver = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  countTargets.forEach((item) => countObserver.observe(item));
}

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  navSections.forEach((section) => sectionObserver.observe(section));
}
