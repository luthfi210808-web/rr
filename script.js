/* =========================================================================
   script.js | Vanilla JavaScript, tanpa library
   Fitur: loader, progress bar, navbar sticky, indikator navigasi,
   menu hamburger, tema terang/gelap, reveal saat scroll, validasi form.
   ========================================================================= */

(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;

  /* ---------- 1. Loader ---------- */
  const loader = $('#loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('hide'), 350);
  });

  /* ---------- 2. Tahun otomatis di footer ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 3. Navbar sticky, progress bar, tombol kembali ke atas ---------- */
  const navbar = $('#navbar');
  const progress = $('#scrollProgress');
  const backToTop = $('#backToTop');

  const onScroll = () => {
    const y = window.scrollY;
    const maxScroll = root.scrollHeight - window.innerHeight;

    navbar.classList.toggle('scrolled', y > 30);
    progress.style.transform = `scaleX(${maxScroll > 0 ? y / maxScroll : 0})`;
    backToTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 4. Menu hamburger (mobile) ---------- */
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');

  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
    document.body.classList.toggle('no-scroll', open);
  };

  hamburger.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('open'));
  });

  /* ---------- 5. Indikator navigasi animasi + link aktif ---------- */
  const navItems = $$('.nav-link');
  const indicator = $('#navIndicator');

  const moveIndicator = (link) => {
    const isDesktop = window.matchMedia('(min-width: 881px)').matches;
    if (!link || !isDesktop) {
      indicator.style.opacity = '0';
      return;
    }
    indicator.style.opacity = '1';
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.transform = `translateX(${link.offsetLeft}px)`;
  };

  const setActive = (id) => {
    const activeLink = navItems.find((link) => link.getAttribute('href') === `#${id}`);
    navItems.forEach((link) => link.classList.toggle('active', link === activeLink));
    moveIndicator(activeLink);
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  $$('main section[id]').forEach((section) => sectionObserver.observe(section));

  window.addEventListener('resize', () => {
    const current = navItems.find((link) => link.classList.contains('active'));
    moveIndicator(current);
    if (window.innerWidth > 880) setMenu(false);
  });

  // Tutup menu mobile ketika salah satu link ditekan
  navItems.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  /* ---------- 6. Tema terang / gelap ---------- */
  const themeToggle = $('#themeToggle');

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeToggle.innerHTML = theme === 'light'
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
  };

  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  } catch (error) {
    // Penyimpanan tidak tersedia, gunakan tema default
  }
  applyTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (error) {
      // Abaikan jika penyimpanan diblokir browser
    }
  });

  /* ---------- 7. Animasi reveal saat scroll (Intersection Observer) ---------- */
  // Anak dari elemen [data-stagger] akan muncul bertahap
  $$('[data-stagger]').forEach((group) => {
    [...group.children].forEach((child, index) => {
      child.classList.add('reveal');
      child.style.setProperty('--delay', `${index * 0.08}s`);
    });
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- 8. Validasi contact form ----------
     Catatan: form ini hanya memvalidasi isian di sisi klien.
     Pengiriman pesan sungguhan membutuhkan backend atau layanan
     pihak ketiga (misalnya Formspree, EmailJS, atau Google Apps Script). */
  const form = $('#contactForm');
  const formStatus = $('#formStatus');

  const rules = {
    name: {
      test: (value) => value.trim().length >= 3,
      message: 'Nama minimal 3 karakter.'
    },
    email: {
      test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
      message: 'Masukkan alamat email yang valid.'
    },
    message: {
      test: (value) => value.trim().length >= 10,
      message: 'Pesan minimal 10 karakter.'
    }
  };

  const validateField = (fieldName) => {
    const input = form.elements[fieldName];
    const rule = rules[fieldName];
    const isValid = rule.test(input.value);
    const wrapper = input.closest('.field');

    wrapper.classList.toggle('invalid', !isValid);
    input.setAttribute('aria-invalid', String(!isValid));
    $(`#${fieldName}-error`).textContent = isValid ? '' : rule.message;
    return isValid;
  };

  // Validasi ulang saat pengguna mengetik, setelah field pernah disubmit dengan salah
  Object.keys(rules).forEach((fieldName) => {
    form.elements[fieldName].addEventListener('input', () => {
      if (form.dataset.submitted === 'true') validateField(fieldName);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.dataset.submitted = 'true';

    let firstInvalid = null;
    Object.keys(rules).forEach((fieldName) => {
      const valid = validateField(fieldName);
      if (!valid && !firstInvalid) firstInvalid = form.elements[fieldName];
    });

    if (firstInvalid) {
      formStatus.className = 'form-status error';
      formStatus.textContent = 'Periksa kembali isian yang ditandai merah.';
      firstInvalid.focus();
      return;
    }

    formStatus.className = 'form-status info';
    formStatus.textContent = 'Isian sudah valid. Pesan belum terkirim karena form ini belum terhubung ke server. Lihat README untuk integrasi backend atau layanan pihak ketiga.';
  });
})();
