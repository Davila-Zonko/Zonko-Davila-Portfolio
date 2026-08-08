function initInteractiveBehaviors() {
  // ============================================================
  // Theme toggle (persisted)
  // ============================================================
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('gd-theme');
  if (savedTheme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.textContent = '☀️';
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = root.getAttribute('data-theme') === 'dark';
      if (isDark) {
        root.removeAttribute('data-theme');
        localStorage.setItem('gd-theme', 'light');
        themeToggle.textContent = '🌙';
      } else {
        root.setAttribute('data-theme', 'dark');
        localStorage.setItem('gd-theme', 'dark');
        themeToggle.textContent = '☀️';
      }
    });
  }

  // ============================================================
  // Mobile nav toggle
  // ============================================================
  const navtoggle = document.getElementById('navtoggle');
  const navlinks = document.getElementById('navlinks');
  if (navtoggle && navlinks) {
    navtoggle.addEventListener('click', () => {
      const open = navlinks.classList.toggle('open');
      navtoggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navtoggle.textContent = open ? '✕' : '☰';
    });
    navlinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navlinks.classList.remove('open');
        navtoggle.setAttribute('aria-expanded', 'false');
        navtoggle.textContent = '☰';
      });
    });
  }

  // ============================================================
  // Scroll reveals + section-title scan-line signature
  // ============================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealTargets = document.querySelectorAll('.reveal, .reveal-stagger');
  if (prefersReducedMotion) {
    revealTargets.forEach(el => el.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealTargets.forEach(el => revealObserver.observe(el));
  }

  document.querySelectorAll('#home .reveal').forEach(el => el.classList.add('in'));

  const scanTitles = document.querySelectorAll('.sec-title');
  scanTitles.forEach(el => el.classList.add('scan'));
  if (!prefersReducedMotion) {
    const scanObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('play');
          scanObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    scanTitles.forEach(el => scanObserver.observe(el));
  } else {
    scanTitles.forEach(el => el.classList.add('play'));
  }

  // ============================================================
  // Stat count-up
  // ============================================================
  const statNums = document.querySelectorAll('.stat-num');
  function animateCount(el) {
    const raw = el.textContent.trim();
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    if (prefersReducedMotion) { el.textContent = target + suffix; return; }
    let current = 0;
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(eased * target);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if (statNums.length) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statNums.forEach(el => statObserver.observe(el));
  }

  // ============================================================
  // Active nav link on scroll
  // ============================================================
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.navlinks a');
  if (sections.length && navAnchors.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.5, rootMargin: '-76px 0px -40% 0px' });
    sections.forEach(s => navObserver.observe(s));
  }
}
