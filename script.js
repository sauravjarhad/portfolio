/* ========================================
   PARTICLE ANIMATION
   ======================================== */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouseX = 0;
let mouseY = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.speedY = (Math.random() - 0.5) * 0.3;
    this.opacity = Math.random() * 0.4 + 0.1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(168, 85, 247, ${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 150) {
        const opacity = (1 - dist / 150) * 0.12;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(108, 92, 231, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  connectParticles();
  requestAnimationFrame(animateParticles);
}

resizeCanvas();
initParticles();
animateParticles();

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

/* ========================================
   TYPEWRITER EFFECT
   ======================================== */
const typewriterEl = document.getElementById('typewriter');
const phrases = ['Software Engineer.', 'AI/ML Enthusiast.', 'Web Developer.', 'Problem Solver.'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 80;

function typeWriter() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 40;
  } else {
    typewriterEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 80;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 400;
  }

  setTimeout(typeWriter, typeSpeed);
}

typeWriter();

/* ========================================
   NAVBAR
   ======================================== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');

// Scroll styling
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile toggle
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close on link click
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// Active link on scroll
const sections = document.querySelectorAll('.section, .hero');

function updateActiveLink() {
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveLink);

/* ========================================
   SCROLL REVEAL
   ======================================== */
function addRevealClasses() {
  const revealElements = document.querySelectorAll(
    '.section-header, .about-text, .about-terminal, .skill-card, .project-card, .contact-info, .contact-form, .highlight-card'
  );
  revealElements.forEach(el => el.classList.add('reveal'));
}

function handleReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const triggerPoint = window.innerHeight * 0.88;

  reveals.forEach((el, index) => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerPoint) {
      el.style.transitionDelay = `${index % 4 * 0.1}s`;
      el.classList.add('revealed');
    }
  });
}

addRevealClasses();
window.addEventListener('scroll', handleReveal);
handleReveal(); // trigger for elements in view on load

/* ========================================
   SKILL BARS ANIMATION
   ======================================== */
function animateSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  skillFills.forEach(fill => {
    const rect = fill.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.9) {
      fill.style.width = fill.dataset.width + '%';
    }
  });
}

window.addEventListener('scroll', animateSkillBars);

/* ========================================
   COUNTER ANIMATION
   ======================================== */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const current = parseInt(counter.textContent);

    if (current < target) {
      const rect = counter.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        const increment = target / 40;
        const timer = setInterval(() => {
          const val = parseInt(counter.textContent);
          if (val < target) {
            counter.textContent = Math.ceil(val + increment);
          } else {
            counter.textContent = target;
            clearInterval(timer);
          }
        }, 30);
        // prevent re-animating
        counter.dataset.target = '0';
      }
    }
  });
}

window.addEventListener('scroll', animateCounters);
animateCounters();

/* ========================================
   SCROLL TO TOP
   ======================================== */
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ========================================
   CONTACT FORM
   ======================================== */
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const btn = contactForm.querySelector('button');
  const originalHTML = btn.innerHTML;

  btn.innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px;">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
    Message Sent!
  </span>`;
  btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.style.background = '';
    btn.disabled = false;
    contactForm.reset();
  }, 3000);
});

/* ========================================
   SMOOTH REVEAL ON LOAD
   ======================================== */
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});
