/* ============================================================
   GRACEFULLY GIVEN — script.js
   Scroll animations, navbar, mobile menu, interactions
   ============================================================ */

(function () {
  'use strict';

  /* ─── Navbar: scroll effect ─────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // run on load


  /* ─── Mobile Menu ───────────────────────────────────────── */
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobileMenu');
  const mobileLinks  = document.querySelectorAll('.mobile-link');

  function openMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    if (mobileMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
    }
  });


  /* ─── Scroll Reveal (IntersectionObserver) ──────────────── */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once visible, stop observing to save resources
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach(el => revealObserver.observe(el));


  /* ─── Scroll to Top Button ──────────────────────────────── */
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ─── Smooth scroll for all anchor links ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });


  /* ─── Season Cards keyboard support ────────────────────── */
  document.querySelectorAll('.season-card[role="button"]').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
    card.addEventListener('click', () => {
      // Scroll to products section
      const products = document.getElementById('products');
      if (products) {
        const navHeight = navbar.offsetHeight;
        const top = products.getBoundingClientRect().top + window.scrollY - navHeight - 12;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  /* ─── Newsletter Form ───────────────────────────────────── */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterBtn   = document.getElementById('newsletter-submit');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = newsletterEmail.value.trim();

      if (!email || !isValidEmail(email)) {
        shakeInput(newsletterEmail);
        return;
      }

      // Success state
      newsletterBtn.textContent = '✓ You\'re In! Welcome to the Community';
      newsletterBtn.style.background = '#6a9e6e';
      newsletterBtn.disabled = true;
      newsletterEmail.disabled = true;
      newsletterEmail.value = '';

      // Reset after 5 seconds
      setTimeout(() => {
        newsletterBtn.textContent = 'Join The Grace Community';
        newsletterBtn.style.background = '';
        newsletterBtn.disabled = false;
        newsletterEmail.disabled = false;
      }, 5000);
    });
  }

  // Footer mini-newsletter
  const footerSubscribeBtn = document.getElementById('footer-subscribe');
  const footerEmailInput   = document.getElementById('footer-email');

  if (footerSubscribeBtn) {
    footerSubscribeBtn.addEventListener('click', () => {
      const email = footerEmailInput.value.trim();
      if (!email || !isValidEmail(email)) {
        shakeInput(footerEmailInput);
        return;
      }
      footerSubscribeBtn.textContent = '✓ Subscribed!';
      footerSubscribeBtn.style.background = '#6a9e6e';
      footerEmailInput.value = '';
      setTimeout(() => {
        footerSubscribeBtn.textContent = 'Subscribe';
        footerSubscribeBtn.style.background = '';
      }, 4000);
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeInput(input) {
    input.style.borderColor = '#e07070';
    input.style.animation = 'shake 0.4s ease';
    setTimeout(() => {
      input.style.animation = '';
      setTimeout(() => { input.style.borderColor = ''; }, 300);
    }, 400);
  }

  // Add shake keyframe dynamically
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-8px); }
      40%       { transform: translateX(8px); }
      60%       { transform: translateX(-6px); }
      80%       { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(shakeStyle);


  /* ─── Hero Parallax (subtle) ────────────────────────────── */
  const heroBgDecoration = document.querySelector('.hero-bg-decoration');

  if (heroBgDecoration) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      const heroHeight = document.querySelector('.hero').offsetHeight;
      if (scrolled < heroHeight) {
        const ratio = scrolled / heroHeight;
        heroBgDecoration.style.transform = `translateY(${ratio * 40}px)`;
      }
    }, { passive: true });
  }


  /* ─── Product card hover - add ripple feel ──────────────── */
  document.querySelectorAll('.product-card, .season-card, .testimonial-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
      this.style.willChange = 'transform, box-shadow';
    });
    card.addEventListener('mouseleave', function () {
      this.style.willChange = 'auto';
    });
  });


  /* ─── Active nav link highlighting ─────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navAnchorLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchorLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${id}`) {
              link.style.color = 'var(--deep-brown)';
            }
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(s => sectionObserver.observe(s));


  /* ─── Floating badge micro-interaction ─────────────────── */
  const badge = document.querySelector('.hero-image-badge');
  if (badge) {
    document.querySelector('.hero-image-frame')?.addEventListener('mouseenter', () => {
      badge.style.transform = 'translateX(-8px)';
      badge.style.transition = 'transform 0.3s ease';
    });
    document.querySelector('.hero-image-frame')?.addEventListener('mouseleave', () => {
      badge.style.transform = '';
    });
  }

  console.log('%c✝ Gracefully Given — Built with prayer, intention, and love.', 'color: #C9896B; font-family: Georgia, serif; font-size: 14px;');

})();
