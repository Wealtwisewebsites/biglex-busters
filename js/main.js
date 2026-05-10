// =============================================
//  BIGLEX BUSTERS — Shared JavaScript
// =============================================

// Navbar scroll effect
const nav = document.querySelector('.navbar');
if (nav) {
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });
}

// Scroll reveal (IntersectionObserver)
const reveals = document.querySelectorAll('.reveal');
if (reveals.length) {
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => ro.observe(el));
}

// Hero elements reveal immediately (staggered)
document.querySelectorAll('.home-hero .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 80 + i * 160);
});
// Inner page hero reveals immediately
document.querySelectorAll('.page-hero .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 100 + i * 120);
});

// Animated counters
function animateCount(el) {
  const target = +el.dataset.count;
  const suffix = el.dataset.suffix || '';
  const dur = 1800;
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const so = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('[data-count]').forEach(animateCount);
        so.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  so.observe(statsBar);
}

// Mobile menu
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('menuOverlay');
  const closeBtn = document.getElementById('menuClose');
  if (!hamburger) return;
  const open = () => { mobileMenu.classList.add('open'); overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { mobileMenu.classList.remove('open'); overlay.classList.remove('open'); document.body.style.overflow = ''; };
  hamburger.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', close);
  document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', close));
})();

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
  });
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Hero lead capture form handler
(function () {
  const form = document.getElementById('heroLeadForm');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const status = document.getElementById('heroFormStatus');
    const name = form.querySelector('#h-name').value.trim();
    const phone = form.querySelector('#h-phone').value.trim();
    if (!name || !phone) {
      status.style.color = '#f87171';
      status.textContent = 'Please fill in your name and phone number.';
      return;
    }
    btn.textContent = 'Sending…';
    btn.disabled = true;
    // PLACEHOLDER: wire to Formspree, EmailJS, or backend
    setTimeout(function () {
      status.style.color = '#4ade80';
      status.textContent = "Request received — we'll be in touch within 24 hours.";
      btn.textContent = 'Request a Quote →';
      btn.disabled = false;
      form.reset();
    }, 1200);
  });
})();

// Contact form handler
window.handleSubmit = function (e) {
  e.preventDefault();
  const btn = e.target.querySelector('[type="submit"]');
  const status = document.getElementById('formStatus');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  // PLACEHOLDER: Replace with Formspree, EmailJS, or backend API
  // Example Formspree:
  // fetch('https://formspree.io/f/YOUR_FORM_ID', {
  //   method: 'POST', body: new FormData(e.target), headers: { Accept: 'application/json' }
  // }).then(r => r.ok ? successFn() : errorFn());
  setTimeout(() => {
    if (status) {
      status.style.color = '#5cb85c';
      status.textContent = "Thank you — we'll be in touch within 24 hours.";
    }
    btn.textContent = 'Send Enquiry →';
    btn.disabled = false;
    e.target.reset();
  }, 1400);
};
