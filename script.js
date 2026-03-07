/* =============================================
   CUSTOM CURSOR
   ============================================= */
(function initCursor() {
  var dot = document.getElementById('cursor-dot');
  var outline = document.getElementById('cursor-outline');

  if (!dot || !outline) return;

  // Hide on touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  var mouseX = window.innerWidth / 2;
  var mouseY = window.innerHeight / 2;
  var outlineX = mouseX;
  var outlineY = mouseY;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Lerp factor for outline lag
  var lerpFactor = 0.12;

  function animateCursor() {
    outlineX += (mouseX - outlineX) * lerpFactor;
    outlineY += (mouseY - outlineY) * lerpFactor;
    outline.style.left = outlineX + 'px';
    outline.style.top = outlineY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Expand on interactive elements
  var interactiveSelectors = 'a, button, .service-item, .tool-item, .project-card, .carousel-card, .category-card, .cta-button';
  document.querySelectorAll(interactiveSelectors).forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      outline.classList.add('cursor-expand');
    });
    el.addEventListener('mouseleave', function () {
      outline.classList.remove('cursor-expand');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', function () {
    dot.style.opacity = '0';
    outline.style.opacity = '0';
  });
  document.addEventListener('mouseenter', function () {
    dot.style.opacity = '1';
    outline.style.opacity = '1';
  });
})();

/* =============================================
   NAVBAR SCROLL & ACTIVE LINK
   ============================================= */
(function initNav() {
  var navbar = document.getElementById('navbar');
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');
  var links = document.querySelectorAll('.nav-link');

  // Scroll class
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
  }, { passive: true });

  // Mobile toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.classList.contains('nav-link')) {
        navLinks.classList.remove('open');
      }
    });
  }

  // Update active nav link based on scroll position
  function updateActiveLink() {
    var sections = ['home', 'about', 'skills', 'projects', 'contact'];
    var scrollPos = window.scrollY + 120;

    sections.forEach(function (id) {
      var section = document.getElementById(id);
      if (!section) return;
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      var link = document.querySelector('.nav-link[href="#' + id + '"]');
      if (!link) return;

      if (scrollPos >= top && scrollPos < bottom) {
        links.forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }
})();

/* =============================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ============================================= */
(function initReveal() {
  var revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealEls.forEach(function (el) {
    observer.observe(el);
  });
})();

/* =============================================
   INFINITE CAROUSEL — CLONE ITEMS
   ============================================= */
(function initCarousel() {
  var track = document.getElementById('carousel-track');
  if (!track) return;

  // Clone items for seamless loop
  var items = track.querySelectorAll('.carousel-item');
  items.forEach(function (item) {
    var clone = item.cloneNode(true);
    track.appendChild(clone);
  });
})();

/* =============================================
   SCROLL TO TOP BUTTON
   ============================================= */
(function initScrollTop() {
  var btn = document.getElementById('scroll-top');
  if (!btn) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* =============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================= */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var targetId = this.getAttribute('href');
    if (targetId === '#') return;
    var target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    var navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    var top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top: top, behavior: 'smooth' });
  });
});

/* =============================================
   CONTACT FORM
   ============================================= */
(function initContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('.mini-submit');
    if (btn) {
      btn.textContent = 'Sent! ✓';
      btn.style.background = '#2ecc71';
      setTimeout(function () {
        btn.textContent = 'Send →';
        btn.style.background = '';
        form.reset();
      }, 3000);
    }
  });
})();
