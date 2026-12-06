/* ============================================================
   ZAID ANSARI PORTFOLIO — script.js
   Pure vanilla JS • Multi-theme + Interactive Animations
   ============================================================ */

'use strict';

// ============================================================
// 0. THEME CONFIG & PARTICLE PALETTE SYNC
// ============================================================
const THEMES = [
  { id: 'solar',  label: 'Solar',  rgb1: '245,158,11',  rgb2: '20,184,166'  },
  { id: 'ocean',  label: 'Ocean',  rgb1: '99,102,241',  rgb2: '34,211,238'  },
  { id: 'aurora', label: 'Aurora', rgb1: '168,85,247',  rgb2: '255,107,107' },
];

let activeTheme = THEMES[0];

(function initThemeSwitcher() {
  const toggleBtn = document.getElementById('themeToggle');
  const labelEl   = toggleBtn ? toggleBtn.querySelector('.theme-label') : null;

  function applyTheme(themeObj) {
    activeTheme = themeObj;
    if (themeObj.id === 'solar') {
      document.documentElement.removeAttribute('data-color-theme');
    } else {
      document.documentElement.setAttribute('data-color-theme', themeObj.id);
    }
    if (labelEl) labelEl.textContent = themeObj.label;
    try { localStorage.setItem('portfolio-theme-v3', themeObj.id); } catch (_) {}
    window.dispatchEvent(new CustomEvent('themechange', { detail: themeObj }));
  }

  // Restore saved theme if present (defaults to Solar)
  try {
    const saved = localStorage.getItem('portfolio-theme-v3');
    const found = THEMES.find((t) => t.id === saved);
    if (found) applyTheme(found);
  } catch (_) {}

  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const nextIdx = (THEMES.findIndex((t) => t.id === activeTheme.id) + 1) % THEMES.length;
    applyTheme(THEMES[nextIdx]);
  });
})();


// ============================================================
// 1. DUAL CUSTOM CURSOR + GLOW EFFECT
// ============================================================
(function initCustomCursor() {
  const glow = document.getElementById('cursorGlow');
  const ring = document.getElementById('cursorRing');
  const dot  = document.getElementById('cursorDot');
  if (!glow && !ring && !dot) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let glowX = mouseX, glowY = mouseY;
  let ringX = mouseX, ringY = mouseY;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = mouseX + 'px';
      dot.style.top  = mouseY + 'px';
    }
  });

  const interactiveSelector = 'a, button, input, textarea, .project-card, .skill-category, .tool-chip, .cert-preview-trigger';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      if (ring) ring.classList.add('hovered');
      if (dot)  dot.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      if (ring) ring.classList.remove('hovered');
      if (dot)  dot.classList.remove('hovered');
    }
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;

    if (glow) {
      glow.style.left = glowX + 'px';
      glow.style.top  = glowY + 'px';
    }
    if (ring) {
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
})();


// ============================================================
// 2. SCROLL PROGRESS BAR & BACK TO TOP
// ============================================================
(function initScrollHelpers() {
  const progressBar = document.getElementById('scrollProgress');
  const backToTop   = document.getElementById('backToTop');

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (progressBar) progressBar.style.width = pct + '%';
    if (backToTop) {
      if (scrollTop > 420) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();


// ============================================================
// 3. STICKY NAVBAR + ACTIVE LINK HIGHLIGHTING
// ============================================================
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  if (!navbar) return;

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();
})();


// ============================================================
// 4. HAMBURGER MOBILE MENU
// ============================================================
(function initHamburger() {
  const navbar   = document.getElementById('navbar');
  const btn      = document.getElementById('hamburger');
  const menu     = document.getElementById('navLinks');
  const backdrop = document.getElementById('navBackdrop');
  if (!btn || !menu) return;

  function closeMenu() {
    btn.classList.remove('open');
    menu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    if (backdrop) backdrop.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  btn.addEventListener('click', toggleMenu);
  if (backdrop) backdrop.addEventListener('click', closeMenu);

  menu.querySelectorAll('.nav-link, .nav-mobile-cta, .nav-mobile-socials a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target) && !menu.contains(e.target) && menu.classList.contains('open')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      closeMenu();
    }
  });
})();


// ============================================================
// 5. SMOOTH SCROLLING FOR NAV LINKS
// ============================================================
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


// ============================================================
// 6. TYPING ANIMATION
// ============================================================
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Frontend Developer',
    'Data Analyst',
    'JavaScript Developer',
    'Web Developer',
    'UI Craftsman',
    'Data Analyst',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let isDeleting  = false;
  const typingSpeed      = 85;
  const deletingSpeed    = 50;
  const pauseAfterType   = 1900;
  const pauseAfterDelete = 380;

  function type() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);

      if (charIndex === current.length) {
        setTimeout(() => { isDeleting = true; type(); }, pauseAfterType);
        return;
      }
      setTimeout(type, typingSpeed);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, pauseAfterDelete);
        return;
      }
      setTimeout(type, deletingSpeed);
    }
  }

  setTimeout(type, 700);
})();


// ============================================================
// 7. INTERACTIVE PARTICLE CONSTELLATION CANVAS
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let animId;
  const pointer = { x: null, y: null, radius: 130 };

  function updatePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (clientY >= rect.top && clientY <= rect.bottom) {
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
    } else {
      pointer.x = null;
      pointer.y = null;
    }
  }

  window.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
  window.addEventListener('touchstart', (e) => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
  window.addEventListener('touchend', () => {
    pointer.x = null;
    pointer.y = null;
  });

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r:  Math.random() * 1.8 + 0.6,
        opacity: Math.random() * 0.55 + 0.2,
        slot: Math.random() > 0.5 ? 1 : 2,
      });
    }
  }

  function drawConnections() {
    const maxDist = 135;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.16;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${activeTheme.rgb1},${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Connect particle to mouse pointer
      if (pointer.x !== null && pointer.y !== null) {
        const dx = particles[i].x - pointer.x;
        const dy = particles[i].y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < pointer.radius) {
          const alpha = (1 - dist / pointer.radius) * 0.35;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${activeTheme.rgb2},${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }
  }

  function drawGrid() {
    const step = 64;
    ctx.strokeStyle = 'rgba(255,255,255,0.022)';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawGrid();
    drawConnections();

    particles.forEach((p) => {
      // Gentle pointer repulsion
      if (pointer.x !== null && pointer.y !== null) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < pointer.radius && dist > 0) {
          const force = (pointer.radius - dist) / pointer.radius;
          p.x += (dx / dist) * force * 1.1;
          p.y += (dy / dist) * force * 1.1;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const rgb = p.slot === 1 ? activeTheme.rgb1 : activeTheme.rgb2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb},${p.opacity})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    const count = Math.floor((canvas.width * canvas.height) / 13500);
    createParticles(Math.min(count, 95));
    if (animId) cancelAnimationFrame(animId);
    animate();
  }

  const resizeObserver = new ResizeObserver(init);
  resizeObserver.observe(canvas.parentElement);
  init();
})();


// ============================================================
// 8. SCROLL FADE-IN & STAGGERED TOOL CHIPS
// ============================================================
(function initFadeIn() {
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const siblings = entry.target.parentElement.querySelectorAll(':scope > .fade-in');
          let delay = 0;
          siblings.forEach((sib, idx) => {
            if (sib === entry.target) delay = idx * 90;
          });
          setTimeout(() => {
            entry.target.classList.add('visible');

            // Cascade tool chips inside about-tools
            if (entry.target.classList.contains('about-tools')) {
              const chips = entry.target.querySelectorAll('.tool-chip');
              chips.forEach((chip, idx) => {
                chip.style.transitionDelay = `${idx * 40}ms`;
              });
            }
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
})();


// ============================================================
// 9. ANIMATED STAT COUNTERS
// ============================================================
(function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el     = entry.target;
        const target = parseInt(el.dataset.count, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const startTime = performance.now();

        function update(now) {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((c) => observer.observe(c));
})();


// ============================================================
// 10. SKILL BAR ANIMATION
// ============================================================
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const level = bar.dataset.level || 0;
          bar.style.width = level + '%';
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.35 }
  );

  bars.forEach((bar) => observer.observe(bar));
})();


// ============================================================
// 11. 3D CARD TILT, SPOTLIGHT & MOBILE SCROLL ACTIVATION
// ============================================================
(function initCardTiltAndSpotlight() {
  const cards = document.querySelectorAll(
    '.project-card, .skill-category, .contact-form-wrapper, .contact-info-card, .cert-showcase'
  );

  // Mobile / Touch: activate subtle glow & mockup pulse when scrolled into view
  if (window.matchMedia('(pointer: coarse)').matches) {
    const projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length) {
      const mobileObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.classList.toggle('in-view-mobile', entry.isIntersecting);
          });
        },
        { threshold: 0.35 }
      );
      projectCards.forEach((pc) => mobileObserver.observe(pc));
    }
    return;
  }

  cards.forEach((card) => {
    card.classList.add('tilt-card');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Spotlight coordinates
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // Subtle 3D perspective tilt (skip strong tilt on wide cert-showcase)
      if (card.classList.contains('cert-showcase')) return;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4.5;
      const rotateY = ((x - centerX) / centerX) * 4.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


// ============================================================
// 12. MAGNETIC BUTTON INTERACTION
// ============================================================
(function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const buttons = document.querySelectorAll('.hero-cta .btn, .footer-social a, .back-to-top');
  buttons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();


// ============================================================
// 13. CONTACT FORM VALIDATION (FORMSPREE)
// ============================================================
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const nameError    = document.getElementById('nameError');
  const emailError   = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const submitBtn    = document.getElementById('submitBtn');
  const successMsg   = document.getElementById('formSuccess');

  function validate() {
    let valid = true;

    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      nameInput.style.borderColor = '#ff5555';
      valid = false;
    } else {
      nameError.textContent = '';
      nameInput.style.borderColor = '';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Please enter your email address.';
      emailInput.style.borderColor = '#ff5555';
      valid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address.';
      emailInput.style.borderColor = '#ff5555';
      valid = false;
    } else {
      emailError.textContent = '';
      emailInput.style.borderColor = '';
    }

    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      messageError.textContent = 'Message must be at least 10 characters.';
      messageInput.style.borderColor = '#ff5555';
      valid = false;
    } else {
      messageError.textContent = '';
      messageInput.style.borderColor = '';
    }

    return valid;
  }

  [nameInput, emailInput, messageInput].forEach((el) => {
    el.addEventListener('input', () => {
      if (el.style.borderColor === 'rgb(255, 85, 85)') validate();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form),
      });

      if (response.ok) {
        submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
        submitBtn.disabled = false;
        successMsg.classList.add('show');
        form.reset();
        setTimeout(() => successMsg.classList.remove('show'), 6000);
      } else {
        const data = await response.json();
        const errMsg = (data && data.errors)
          ? data.errors.map((err) => err.message).join(', ')
          : 'Something went wrong. Please try again.';
        submitBtn.innerHTML = '<span>Try Again</span> <i class="fa-solid fa-rotate-right"></i>';
        submitBtn.disabled = false;
        alert('Error: ' + errMsg);
      }
    } catch (_) {
      submitBtn.innerHTML = '<span>Try Again</span> <i class="fa-solid fa-rotate-right"></i>';
      submitBtn.disabled = false;
      alert('Network error. Please check your connection and try again.');
    }
  });
})();


// ============================================================
// 14. CERTIFICATE LIGHTBOX MODAL
// ============================================================
(function initCertModal() {
  const modal       = document.getElementById('certModal');
  const backdrop    = document.getElementById('certModalBackdrop');
  const closeBtn    = document.getElementById('closeCertModal');
  const openTrigger = document.getElementById('openCertModalTrigger');
  const openBtn     = document.getElementById('openCertModalBtn');
  if (!modal) return;

  function openModal() {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (openTrigger) openTrigger.addEventListener('click', openModal);
  if (openBtn)     openBtn.addEventListener('click', openModal);
  if (closeBtn)    closeBtn.addEventListener('click', closeModal);
  if (backdrop)    backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();


// ============================================================
// 15. FOOTER YEAR
// ============================================================
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
