/* ==========================================================================
   Global ID-Tech Summit 2027 (UIDAI) — Interactive Scripts
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEYS = {
    theme: 'gits_theme',
    contrast: 'gits_contrast',
    fontScale: 'gits_font_scale',
    lang: 'gits_lang'
  };

  /* ------------------------------------------------------------------------
     1. Bilingual UI Chrome Translations (EN / हिंदी)
     ------------------------------------------------------------------------ */
  const I18N = {
    en: {
      govBanner: 'Government of India · Ministry of Electronics & IT (MeitY) · Unique Identification Authority of India (UIDAI)',
      skipMain: 'Skip to Main Content',
      navAbout: 'About',
      navFocus: 'Focus areas',
      navAttend: 'Who will attend',
      navAgenda: 'Agenda',
      navAwards: 'Awards',
      navSpeakers: 'Speakers',
      navFaq: 'FAQ',
      navContact: 'Contact',
      registerBtn: 'Register',
      heroTagline: 'Shaping the Future of Trusted Digital Identity',
      heroCtaPrimary: 'Register Interest',
      heroCtaSecondary: 'Explore Focus Areas',
      aboutHeading: 'About the Summit',
      whyHeading: 'Why now? The changing identity landscape',
      pillarsHeading: 'Three Pillars Shaping the Future of Trusted Digital Identity',
      attendHeading: 'Bringing Together the Global Digital Identity Community',
      outcomesHeading: 'Expected outcomes',
      faqHeading: 'Frequently asked questions',
      agendaPageTitle: 'Global ID-Tech Summit 2027 — Agenda',
      agendaCsTitle: 'Summit Agenda — Coming Soon',
      speakersCsTitle: 'Distinguished Speakers — Coming Soon',
      comingSoonBadge: 'Coming Soon'
    },
    hi: {
      govBanner: 'भारत सरकार · इलेक्ट्रॉनिक्स और सूचना प्रौद्योगिकी मंत्रालय (MeitY) · भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI)',
      skipMain: 'मुख्य सामग्री पर जाएँ',
      navAbout: 'परिचय',
      navFocus: 'मुख्य विषय',
      navAttend: 'प्रतिभागी',
      navAgenda: 'कार्यक्रम',
      navAwards: 'पुरस्कार',
      navSpeakers: 'वक्ता',
      navFaq: 'सामान्य प्रश्न',
      navContact: 'संपर्क',
      registerBtn: 'पंजीकरण करें',
      heroTagline: 'विश्वसनीय डिजिटल पहचान के भविष्य का निर्माण',
      heroCtaPrimary: 'पंजीकरण रुचि दर्ज करें',
      heroCtaSecondary: 'मुख्य विषय देखें',
      aboutHeading: 'शिखर सम्मेलन के बारे में',
      whyHeading: 'अब क्यों? बदलता पहचान परिदृश्य',
      pillarsHeading: 'विश्वसनीय डिजिटल पहचान के भविष्य को आकार देने वाले तीन स्तंभ',
      attendHeading: 'वैश्विक डिजिटल पहचान समुदाय को एक साथ लाना',
      outcomesHeading: 'अपेक्षित परिणाम',
      faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
      agendaPageTitle: 'ग्लोबल आईडी-टेक समिट 2027 — कार्यक्रम',
      agendaCsTitle: 'शिखर सम्मेलन कार्यक्रम — शीघ्र आ रहा है',
      speakersCsTitle: 'प्रमुख वक्ता — शीघ्र घोषणा',
      comingSoonBadge: 'शीघ्र आ रहा है'
    }
  };

  /* ------------------------------------------------------------------------
     2. Accessibility & Theme Controls (Persisted across pages)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  let fontScale = parseFloat(localStorage.getItem(STORAGE_KEYS.fontScale)) || 1;
  let currentTheme = localStorage.getItem(STORAGE_KEYS.theme) || 'light';
  let highContrast = localStorage.getItem(STORAGE_KEYS.contrast) === 'high';
  let currentLang = localStorage.getItem(STORAGE_KEYS.lang) || 'en';

  function applyPreferences() {
    fontScale = Math.min(1.25, Math.max(0.85, Math.round(fontScale * 100) / 100));
    root.style.setProperty('--font-scale', fontScale);
    localStorage.setItem(STORAGE_KEYS.fontScale, String(fontScale));

    if (currentTheme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    localStorage.setItem(STORAGE_KEYS.theme, currentTheme);

    if (highContrast) {
      root.setAttribute('data-contrast', 'high');
    } else {
      root.removeAttribute('data-contrast');
    }
    localStorage.setItem(STORAGE_KEYS.contrast, highContrast ? 'high' : 'normal');

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.innerHTML = currentTheme === 'dark'
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg><span>Dark</span>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><span>Light</span>';
      themeBtn.setAttribute('aria-pressed', String(currentTheme === 'dark'));
    }

    const contrastBtn = document.getElementById('contrastToggle');
    if (contrastBtn) {
      contrastBtn.classList.toggle('is-active', highContrast);
      contrastBtn.setAttribute('aria-pressed', String(highContrast));
    }

    applyLanguage(currentLang);
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    localStorage.setItem(STORAGE_KEYS.lang, currentLang);
    root.setAttribute('lang', currentLang);

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function initUtilityBar() {
    document.getElementById('fontDecrease')?.addEventListener('click', () => {
      fontScale -= 0.1;
      applyPreferences();
    });
    document.getElementById('fontReset')?.addEventListener('click', () => {
      fontScale = 1;
      applyPreferences();
    });
    document.getElementById('fontIncrease')?.addEventListener('click', () => {
      fontScale += 0.1;
      applyPreferences();
    });
    document.getElementById('contrastToggle')?.addEventListener('click', () => {
      highContrast = !highContrast;
      applyPreferences();
    });
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyPreferences();
    });
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    applyPreferences();
  }

  /* ------------------------------------------------------------------------
     3. Live Summit Countdown (28 January 2027, 10:00 IST)
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const targetMs = new Date('2027-01-28T10:00:00+05:30').getTime();
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    const inlineEl = document.getElementById('cd-inline');

    if (!daysEl && !inlineEl) return;

    function pad(n) {
      return String(Math.max(0, n)).padStart(2, '0');
    }

    function tick() {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(minutes);
      if (secsEl) secsEl.textContent = pad(seconds);

      if (inlineEl) {
        inlineEl.textContent = `${pad(days)}d : ${pad(hours)}h : ${pad(minutes)}m : ${pad(seconds)}s`;
      }
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar, Navbar Shadow & Active Section Spy
     ------------------------------------------------------------------------ */
  function initScrollBehavior() {
    const progressBar = document.getElementById('scrollProgress');
    const navbar = document.querySelector('.navbar');
    const spySections = Array.from(document.querySelectorAll('section[data-nav-section], footer[data-nav-section]'));
    const navLinks = Array.from(document.querySelectorAll('.nav-link[data-spy]'));

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      if (progressBar) {
        progressBar.style.width = `${pct}%`;
      }
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollTop > 12);
      }

      if (spySections.length && navLinks.length) {
        let activeId = spySections[0].getAttribute('data-nav-section');
        const offset = 140;
        for (const sec of spySections) {
          if (sec.getBoundingClientRect().top <= offset) {
            activeId = sec.getAttribute('data-nav-section');
          }
        }
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-spy') === activeId);
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById('mobileToggle');
    const menu = document.getElementById('navLinks');
    if (!toggle || !menu) return;

    function closeMenu() {
      menu.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        // Close others for a crisp accordion experience
        items.forEach((other) => {
          if (other !== item && other.classList.contains('is-open')) {
            other.classList.remove('is-open');
            other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
            const otherPanel = other.querySelector('.faq-panel');
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
        });

        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
        panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : null;
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Registration Interest Modal
     ------------------------------------------------------------------------ */
  function initRegistrationModal() {
    const backdrop = document.getElementById('registerModal');
    if (!backdrop) return;

    const closeBtn = backdrop.querySelector('[data-close-modal]');
    const form = document.getElementById('registerForm');
    const successBox = document.getElementById('registerSuccess');
    const resetBtn = document.getElementById('registerResetBtn');

    function openModal() {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      backdrop.querySelector('input')?.focus();
    }

    function closeModal() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-open-register]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    closeBtn?.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeModal();
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.style.display = 'none';
      successBox?.classList.add('is-visible');
    });

    resetBtn?.addEventListener('click', () => {
      form?.reset();
      if (form) form.style.display = '';
      successBox?.classList.remove('is-visible');
      closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     8. Coming Soon Notify Forms & Copy Email
     ------------------------------------------------------------------------ */
  function initUtilities() {
    document.querySelectorAll('[data-notify-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        const feedback = form.parentElement.querySelector('[data-notify-feedback]');
        if (!input || !input.checkValidity()) {
          input?.reportValidity();
          return;
        }
        const email = input.value.trim();
        input.value = '';
        if (feedback) {
          feedback.textContent = `Thank you! We have noted ${email} for official updates from the Global ID-Tech Summit Secretariat.`;
          feedback.classList.add('is-visible');
        }
      });
    });

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-copy-email');
        try {
          await navigator.clipboard.writeText(email);
          const original = btn.innerHTML;
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.innerHTML = original;
          }, 2000);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     10. Subtle Backdrop Vortex Parallax (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  function initHeroVortexMotion() {
    const vortex = document.getElementById('heroVortex');
    if (!vortex || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hero = vortex.closest('.hero, .cs-hero');
    if (!hero) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    function update() {
      rafId = null;
      const scrollShift = Math.min(window.scrollY * 0.08, 42);
      vortex.style.transform = `translate3d(${targetX}px, ${targetY + scrollShift}px, 0) scale(1.03)`;
    }

    function schedule() {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    }

    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = Math.round(nx * -14 * 10) / 10;
      targetY = Math.round(ny * -10 * 10) / 10;
      schedule();
    }, { passive: true });

    hero.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      schedule();
    }, { passive: true });

    window.addEventListener('scroll', schedule, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     11. Agenda Programme Track Filters & A4 Print Action
     ------------------------------------------------------------------------ */
  function initAgendaProgramme() {
    const filterBtns = Array.from(document.querySelectorAll('[data-agenda-filter]'));
    const sections = Array.from(document.querySelectorAll('[data-prog-group]'));
    const tracks = Array.from(document.querySelectorAll('[data-track-id]'));
    const printBtn = document.getElementById('printAgendaBtn');

    if (filterBtns.length && sections.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-agenda-filter');

          filterBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });

          if (target === 'all') {
            sections.forEach((s) => s.classList.remove('is-hidden'));
            tracks.forEach((t) => t.classList.remove('is-hidden'));
          } else if (target === 'plenary') {
            sections.forEach((s) => {
              s.classList.toggle('is-hidden', s.getAttribute('data-prog-group') !== 'plenary');
            });
            tracks.forEach((t) => t.classList.remove('is-hidden'));
          } else {
            sections.forEach((s) => {
              s.classList.toggle('is-hidden', s.getAttribute('data-prog-group') !== 'breakouts');
            });
            tracks.forEach((t) => {
              t.classList.toggle('is-hidden', t.getAttribute('data-track-id') !== target);
            });
          }
        });
      });
    }

    printBtn?.addEventListener('click', () => {
      window.print();
    });
  }

  /* Initialize Everything on DOM Ready */
  document.addEventListener('DOMContentLoaded', () => {
    initUtilityBar();
    initCountdown();
    initScrollBehavior();
    initMobileNav();
    initFaq();
    initRegistrationModal();
    initUtilities();
    initReveal();
    initHeroVortexMotion();
    initAgendaProgramme();
  });
})();
