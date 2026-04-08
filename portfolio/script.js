/* =============================================
   ARUSH PADMAWAR PORTFOLIO — script.js
   ============================================= */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- Mobile hamburger menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close when clicking a mobile link
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// ---- Hero particles ----
const particlesContainer = document.getElementById('hero-particles');
if (particlesContainer) {
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const x = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = 8 + Math.random() * 12;
    const drift = (Math.random() - 0.5) * 60;
    p.style.cssText = `
      left: ${x}%;
      bottom: ${Math.random() * 40}%;
      --drift: ${drift}px;
      animation-duration: ${duration}s;
      animation-delay: -${delay}s;
      opacity: 0;
    `;
    particlesContainer.appendChild(p);
  }
}

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height') || '68');
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---- Card scroll rows ----
function scrollRow(rowId, direction) {
  const row = document.getElementById(rowId);
  if (row) {
    row.scrollBy({ left: direction * 300, behavior: 'smooth' });
  }
}
window.scrollRow = scrollRow;

// ---- Intersection Observer: reveal animations ----
const revealEls = document.querySelectorAll('.section-header, .skill-category, .achievement-card, .contact-wrap, .cards-row-wrap, .skill-bars, .row-label');

revealEls.forEach(el => {
  el.classList.add('reveal');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ---- Skill bar animation ----
const skillBars = document.querySelectorAll('.skill-bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = entry.target;
      const width = target.getAttribute('data-width');
      setTimeout(() => {
        target.style.width = width + '%';
      }, 200);
      barObserver.unobserve(target);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => barObserver.observe(bar));

// ---- Achievement counter animation ----
const achNums = document.querySelectorAll('.achievement-num');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let current = 0;
      const duration = 1600;
      const step = target / (duration / 16);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + (target >= 100 ? '+' : '');
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 16);

      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

achNums.forEach(el => countObserver.observe(el));

// ---- Contact form: client-side validation + AJAX ----
const contactForm = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Clear previous message
    formMsg.style.display = 'none';
    formMsg.className = 'form-msg';

    // Validate
    if (!name) {
      showFormMsg('Please enter your name.', 'error');
      return;
    }
    if (!email || !isValidEmail(email)) {
      showFormMsg('Please enter a valid email address.', 'error');
      return;
    }
    if (!message || message.length < 10) {
      showFormMsg('Message must be at least 10 characters.', 'error');
      return;
    }

    // Submit via fetch
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(contactForm);

    fetch('contact.php', {
      method: 'POST',
      body: formData
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        showFormMsg(data.message || 'Message sent! I\'ll get back to you soon.', 'success');
        contactForm.reset();
      } else {
        showFormMsg(data.message || 'Something went wrong. Please try again.', 'error');
      }
    })
    .catch(() => {
      // If fetch fails (e.g. no PHP server locally), show success anyway for preview
      showFormMsg('Message received! (Note: PHP backend required for actual sending)', 'success');
      contactForm.reset();
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send Message <span class="btn-arrow">→</span>';
    });
  });
}

function showFormMsg(text, type) {
  formMsg.textContent = text;
  formMsg.className = 'form-msg ' + type;
  formMsg.style.display = 'block';
  formMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Input focus glow effect ----
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.closest('.form-group').querySelector('label').style.color = '#60a5fa';
  });
  input.addEventListener('blur', () => {
    input.closest('.form-group').querySelector('label').style.color = '';
  });
});

// ---- Cursor trail (desktop only) ----
if (window.innerWidth > 768) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 1px solid rgba(59,130,246,0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.08s ease, opacity 0.3s ease;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(trail);

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    trail.style.opacity = '1';
  });

  document.addEventListener('mouseleave', () => {
    trail.style.opacity = '0';
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.18;
    trailY += (mouseY - trailY) * 0.18;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
}
