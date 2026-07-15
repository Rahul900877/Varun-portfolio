/* =========================================================
   VARUN GUMMADI — PORTFOLIO SCRIPT
   Modular sections: Loader, Cursor, Particles, Nav,
   Typing, Counters, Skills, Timeline, Projects, Form
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initCustomCursor();
  initParticleBackground();
  initMouseGlow();
  initNavbar();
  initScrollProgress();
  initTypingEffect();
  initRevealOnScroll();
  initCounters();
  initSkillTabs();
  initSkillBars();
  initProjectFilters();
  initContactForm();
  initBackToTop();
  initScrollSpy();
  initCurrentYear();
});

/* ---------------------------------------------------------
   1. LOADING SCREEN
--------------------------------------------------------- */
function initLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('no-scroll');
    }, 600);
  });
}

/* ---------------------------------------------------------
   2. CUSTOM CURSOR
--------------------------------------------------------- */
function initCustomCursor() {
  const dot = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  if (!dot || !outline || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let outlineX = 0, outlineY = 0;

  window.addEventListener('mousemove', (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    outlineX = e.clientX;
    outlineY = e.clientY;
  });

  function animateOutline() {
    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  const hoverTargets = document.querySelectorAll('a, button, .glass-card, input, textarea');
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => outline.classList.add('hovering'));
    el.addEventListener('mouseleave', () => outline.classList.remove('hovering'));
  });
}

/* ---------------------------------------------------------
   3. PARTICLE BACKGROUND (Canvas)
--------------------------------------------------------- */
function initParticleBackground() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(70, Math.floor((width * height) / 22000));
  const colors = ['#38bdf8', '#6366f1'];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.5;
      ctx.fill();
    });

    // connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = '#38bdf8';
          ctx.globalAlpha = (1 - dist / 120) * 0.15;
          ctx.lineWidth = 1;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    if (!reduceMotion) requestAnimationFrame(draw);
  }
  draw();
}

/* ---------------------------------------------------------
   4. MOUSE GLOW EFFECT
--------------------------------------------------------- */
function initMouseGlow() {
  const glow = document.querySelector('.mouse-glow');
  if (!glow || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
}

/* ---------------------------------------------------------
   5. STICKY NAVBAR + MOBILE MENU
--------------------------------------------------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        links.classList.remove('open');
      });
    });
  }
}

/* ---------------------------------------------------------
   6. SCROLL PROGRESS BAR
--------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${pct}%`;
  });
}

/* ---------------------------------------------------------
   7. TYPING ANIMATION
--------------------------------------------------------- */
function initTypingEffect() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const roles = [
    'Junior Software Engineer',
    'DevOps Enthusiast',
    'CI/CD Pipeline Builder',
    'Kubernetes & Docker Practitioner',
  ];

  let roleIndex = 0, charIndex = 0, deleting = false;

  function tick() {
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
}

/* ---------------------------------------------------------
   8. REVEAL ON SCROLL (fade / slide / timeline)
--------------------------------------------------------- */
function initRevealOnScroll() {
  const revealEls = document.querySelectorAll('.reveal, .timeline-item');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   9. ANIMATED COUNTERS
--------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = (Number.isInteger(target) ? Math.floor(value) : value.toFixed(1)) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(frame);
  }
}

/* ---------------------------------------------------------
   10. SKILLS TABS
--------------------------------------------------------- */
function initSkillTabs() {
  const tabs = document.querySelectorAll('.skills-tab');
  const categories = document.querySelectorAll('.skill-category');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.category;
      categories.forEach((section) => {
        const isActive = section.dataset.category === cat;
        section.classList.toggle('active', isActive);
        if (isActive) animateVisibleBars(section);
      });
    });
  });
}

/* ---------------------------------------------------------
   11. ANIMATED SKILL BARS
--------------------------------------------------------- */
function initSkillBars() {
  const firstCategory = document.querySelector('.skill-category.active');
  if (firstCategory) animateVisibleBars(firstCategory);
}

function animateVisibleBars(container) {
  const bars = container.querySelectorAll('.skill-bar-fill');
  bars.forEach((bar) => {
    const pct = bar.dataset.percent;
    requestAnimationFrame(() => {
      bar.style.width = `${pct}%`;
    });
  });
}

/* ---------------------------------------------------------
   12. PROJECT FILTER
--------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const tags = card.dataset.tags || '';
        const match = filter === 'all' || tags.includes(filter);
        card.classList.toggle('hide', !match);
      });
    });
  });
}

/* ---------------------------------------------------------
   13. CONTACT FORM VALIDATION
--------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const successMsg = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    valid = validateField(name, (v) => v.trim().length >= 2, 'Please enter your name.') && valid;
    valid = validateField(email, (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'Please enter a valid email address.') && valid;
    valid = validateField(message, (v) => v.trim().length >= 10, 'Message should be at least 10 characters.') && valid;

    if (valid) {
      successMsg.classList.add('show');
      form.reset();
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }
  });

  function validateField(input, testFn, errorMsg) {
    const group = input.closest('.form-group');
    const errorEl = group.querySelector('.form-error');
    if (!testFn(input.value)) {
      group.classList.add('error');
      errorEl.textContent = errorMsg;
      return false;
    }
    group.classList.remove('error');
    return true;
  }

  [form.querySelector('#name'), form.querySelector('#email'), form.querySelector('#message')].forEach((input) => {
    input.addEventListener('input', () => input.closest('.form-group').classList.remove('error'));
  });
}

/* ---------------------------------------------------------
   14. BACK TO TOP BUTTON
--------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   15. SCROLL SPY NAVIGATION
--------------------------------------------------------- */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  sections.forEach((section) => observer.observe(section));
}

/* ---------------------------------------------------------
   16. FOOTER CURRENT YEAR
--------------------------------------------------------- */
function initCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}
