// Page-load intro: lock scroll until the overlay has slid away
(function () {
  const intro = document.getElementById('pageIntro');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!intro || reduceMotion) return;

  document.body.classList.add('intro-playing');
  window.setTimeout(() => {
    document.body.classList.remove('intro-playing');
  }, 3000);
})();

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Scroll progress bar (acts as the "court line" at top of viewport)
const progress = document.querySelector('.court-progress');
function updateProgress() {
  if (!progress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progress.style.width = pct + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Trigger the court-line divider draw animation when it scrolls into view
const dividers = document.querySelectorAll('.court-divider');
if (dividers.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  dividers.forEach((divider) => io.observe(divider));
} else {
  dividers.forEach((divider) => divider.classList.add('in-view'));
}

// Contact form — client-side confirmation (no backend yet)
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formError = document.getElementById('formError');
if (contactForm && formSuccess) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.fullName.value.trim();
    const email = contactForm.email.value.trim();
    const interest = contactForm.interest.value;
    const message = contactForm.message.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !validEmail || !interest || !message) {
      if (formError) formError.hidden = false;
      return;
    }

    if (formError) formError.hidden = true;
    contactForm.hidden = true;
    formSuccess.hidden = false;
  });
}
