/* ============================================================
   ZAID ANSARI PORTFOLIO — script.js
   Pure vanilla JS
   ============================================================ */

'use strict';

// ============================================================
// 1. CURSOR GLOW EFFECT
// ============================================================
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow) return;

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top  = glowY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
})();


// ============================================================
// 2. STICKY NAVBAR + ACTIVE LINK HIGHLIGHTING
// ============================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateNavbar() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link
    let currentSection = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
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
// 3. HAMBURGER MOBILE MENU
// ============================================================
(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('navLinks');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && menu.classList.contains('open')) {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
})();


// ============================================================
// 4. SMOOTH SCROLLING FOR NAV LINKS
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
// 5. TYPING ANIMATION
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
  const typingSpeed  = 90;
  const deletingSpeed = 55;
  const pauseAfterType = 2000;
  const pauseAfterDelete = 400;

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

  setTimeout(type, 800);
})();


// ============================================================
// 6. PARTICLE / FLOATING DOT CANVAS BACKGROUND
// ============================================================
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let animId;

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
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r:  Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.15,
        color: Math.random() > 0.5 ? '0,255,136' : '0,212,255',
      });
    }
  }

  function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,255,136,${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function drawGrid() {
    const step = 60;
    ctx.strokeStyle = 'rgba(255,255,255,0.025)';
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
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(animate);
  }

  function init() {
    resize();
    const count = Math.floor((canvas.width * canvas.height) / 14000);
    createParticles(Math.min(count, 90));
    if (animId) cancelAnimationFrame(animId);
    animate();
  }

  const resizeObserver = new ResizeObserver(init);
  resizeObserver.observe(canvas.parentElement);
  init();
})();


// ============================================================
// 7. SCROLL FADE-IN (INTERSECTION OBSERVER)
// ============================================================
(function initFadeIn() {
  const targets = document.querySelectorAll('.fade-in');
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings within same parent
          const siblings = entry.target.parentElement.querySelectorAll('.fade-in');
          let delay = 0;
          siblings.forEach((sib, idx) => {
            if (sib === entry.target) delay = idx * 80;
          });
          setTimeout(() => {
            entry.target.classList.add('visible');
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
// 8. SKILL BAR ANIMATION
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
    { threshold: 0.4 }
  );

  bars.forEach((bar) => observer.observe(bar));
})();


// ============================================================
// 9. CONTACT FORM VALIDATION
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

    // Name
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Please enter your name.';
      nameInput.style.borderColor = '#ff5555';
      valid = false;
    } else {
      nameError.textContent = '';
      nameInput.style.borderColor = '';
    }

    // Email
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

    // Message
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

  // Live validation
  [nameInput, emailInput, messageInput].forEach((el) => {
    el.addEventListener('input', () => {
      if (el.style.borderColor === 'rgb(255, 85, 85)') validate();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Show spinner
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });

      if (response.ok) {
        // Success — email sent to your Gmail!
        submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
        submitBtn.disabled = false;
        successMsg.classList.add('show');
        form.reset();
        setTimeout(() => successMsg.classList.remove('show'), 6000);
      } else {
        // Formspree error
        const data = await response.json();
        const errMsg = (data && data.errors)
          ? data.errors.map(err => err.message).join(', ')
          : 'Something went wrong. Please try again.';
        submitBtn.innerHTML = '<span>Try Again</span> <i class="fa-solid fa-rotate-right"></i>';
        submitBtn.disabled = false;
        alert('Error: ' + errMsg);
      }
    } catch (err) {
      // Network error
      submitBtn.innerHTML = '<span>Try Again</span> <i class="fa-solid fa-rotate-right"></i>';
      submitBtn.disabled = false;
      alert('Network error. Please check your connection and try again.');
    }
  });
})();


// ============================================================
// 10. FOOTER YEAR
// ============================================================
(function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
