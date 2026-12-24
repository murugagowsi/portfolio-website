/* ==========================================================================
   Gowsika G - Portfolio script
   Small, dependency-free enhancements:
   1. Mark the page as JS-enabled (lets CSS hide elements only for scroll reveal)
   2. Light / dark theme toggle (remembered between visits)
   3. Mobile navigation menu
   4. Scroll-reveal animations
   5. Contact form that opens the visitor's email app (no backend needed)
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 2. Theme toggle ---------- */
  var themeBtn = document.querySelector('.theme-toggle');

  // Returns 'dark' or 'light' for what the visitor currently sees
  function currentTheme() {
    var explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function updateThemeButton() {
    if (!themeBtn) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeBtn.setAttribute('aria-label', 'Switch to ' + next + ' mode');
  }

  if (themeBtn) {
    updateThemeButton();
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: still works for this visit */ }
      updateThemeButton();
    });
  }

  /* ---------- 3. Mobile navigation ---------- */
  var navToggle = document.querySelector('.nav-toggle');
  var navLinks = document.getElementById('nav-links');

  function setNav(open) {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    navLinks.classList.toggle('is-open', open);
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      setNav(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close the menu after choosing a section
    navLinks.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') setNav(false);
    });

    // Escape closes the menu and returns focus to the menu button
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- 4. Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);   // animate once only
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Very old browsers: show everything straight away
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 5. Contact form (mailto) ---------- */
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = form.elements['Name'].value.trim();
      var replyTo = form.elements['Reply-to'].value.trim();
      var message = form.elements['Message'].value.trim();

      var subject = 'Portfolio enquiry from ' + name;
      var body = 'Name: ' + name + '\nEmail: ' + replyTo + '\n\n' + message;

      // Opens the visitor's email app with the message filled in
      window.location.href =
        'mailto:gowsika870@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      if (note) {
        note.textContent = 'Your email app should open with the message ready to send. If not, email gowsika870@gmail.com directly.';
      }
    });
  }
})();
