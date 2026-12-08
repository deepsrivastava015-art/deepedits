/* =============================================
   Deep Srivastava — Cinematic Portfolio
   script.js — vanilla JS
============================================= */

(() => {
  'use strict';

  /* ---------- Theme Toggle (persistent) ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const STORAGE_KEY = 'ds-theme';

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  } // default "dark" already set in HTML

  themeToggle?.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEY, next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#0a0a0b' : '#f6f4ef');
  });

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky Header ---------- */
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          const delay = (i % 4) * 60;
          setTimeout(() => e.target.classList.add('is-visible'), delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------- Portfolio Tabs & Shorts Slider ---------- */
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.video-grid');
  const shortsTrack = document.querySelector('.video-grid.is-shorts');
  const shortsControls = document.getElementById('shortsControls');
  const shortsPrev = document.getElementById('shortsPrev');
  const shortsNext = document.getElementById('shortsNext');

  const updateSliderButtons = () => {
    if (!shortsTrack || !shortsPrev || !shortsNext) return;
    const maxScroll = Math.max(0, shortsTrack.scrollWidth - shortsTrack.clientWidth);
    shortsPrev.disabled = shortsTrack.scrollLeft <= 2;
    shortsNext.disabled = shortsTrack.scrollLeft >= maxScroll - 2;
  };

  const slideShorts = (dir) => {
    if (!shortsTrack) return;
    const firstCard = shortsTrack.querySelector('.vid-card');
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 304;
    shortsTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  shortsPrev?.addEventListener('click', () => slideShorts(-1));
  shortsNext?.addEventListener('click', () => slideShorts(1));
  shortsTrack?.addEventListener('scroll', updateSliderButtons, { passive: true });
  window.addEventListener('resize', updateSliderButtons);
  updateSliderButtons();

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.querySelectorAll('.vid-card iframe').forEach(frame => {
        const src = frame.getAttribute('src');
        if (src) frame.setAttribute('src', src);
      });
      panels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === target));
      if (shortsControls) shortsControls.hidden = target !== 'shorts';
      if (target === 'shorts') requestAnimationFrame(updateSliderButtons);
    });
  });

  /* ---------- Contact Form Validation + Netlify Submit ---------- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  const setError = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest('.field');
    const errEl = form.querySelector(`[data-err="${name}"]`);
    if (field) field.classList.toggle('has-error', !!msg);
    if (errEl) errEl.textContent = msg || '';
  };

  const validate = (data) => {
    let valid = true;
    setError('name', '');
    setError('email', '');
    if (!data.get('name')?.trim()) { setError('name', 'Please enter your name.'); valid = false; }
    const email = data.get('email')?.trim() || '';
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!email) { setError('email', 'Email is required.'); valid = false; }
    else if (!emailOk) { setError('email', 'Please enter a valid email.'); valid = false; }
    return valid;
  };

  const encode = (data) => {
    const params = new URLSearchParams();
    for (const [k, v] of data.entries()) params.append(k, v);
    return params.toString();
  };

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (!validate(fd)) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn?.setAttribute('disabled', 'true');
    submitBtn?.querySelector('span') && (submitBtn.querySelector('span').textContent = 'Sending…');

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode(fd)
      });
      if (!res.ok) throw new Error('Form submission failed');

      form.reset();
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { success.hidden = true; }, 6000);
    } catch (err) {
      console.error('Form submission error:', err);
      alert('There was an issue sending your message. Please try again.');
    } finally {
      submitBtn?.removeAttribute('disabled');
      if (submitBtn?.querySelector('span')) submitBtn.querySelector('span').textContent = 'Send Message';
    }
  });

  // live error clearing
  ['name', 'email'].forEach(n => {
    form?.querySelector(`[name="${n}"]`)?.addEventListener('input', () => setError(n, ''));
  });

})();
