// Edubate website interactions (all pages)
(function () {
  'use strict';

  const BASE = document.body.dataset.base || '';
  const ROUTES = {
    school: 'solutions/schools.html',
    college: 'solutions/colleges.html',
    coaching: 'solutions/coaching.html',
    incubator: 'solutions/incubators.html',
    other: 'solutions/general.html',
  };
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (_) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (_) { /* storage blocked */ } },
  };

  // ---------- Modals ----------
  let lastFocus = null;
  const isOpen = (m) => m && m.classList.contains('open');
  const anyOpen = () => Array.from(document.querySelectorAll('.modal')).some(isOpen);

  function openModal(id) {
    const m = document.getElementById(id);
    if (!m || isOpen(m)) return false;
    lastFocus = document.activeElement;
    m.classList.add('open');
    document.body.classList.add('modal-locked');
    const f = m.querySelector('input, select, textarea, button:not(.modal-close)');
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 30);
    m.dispatchEvent(new CustomEvent('modal:open'));
    return true;
  }

  function closeModal(m) {
    if (!isOpen(m)) return;
    m.classList.remove('open');
    if (!anyOpen()) document.body.classList.remove('modal-locked');
    m.dispatchEvent(new CustomEvent('modal:close'));
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  document.querySelectorAll('.modal').forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m || e.target.closest('[data-close]')) closeModal(m);
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = Array.from(document.querySelectorAll('.modal.open')).pop();
    if (open) closeModal(open);
  });

  window.EdubateUI = { openModal, closeModal: (id) => closeModal(document.getElementById(id)), anyOpen };

  // ---------- Mobile menu ----------
  const mBtn = document.getElementById('mobile-menu-btn');
  const mMenu = document.getElementById('mobile-menu');
  if (mBtn && mMenu) {
    mBtn.addEventListener('click', () => {
      const hidden = mMenu.classList.toggle('hidden');
      mBtn.setAttribute('aria-expanded', String(!hidden));
    });
  }

  // ---------- "Solutions" dropdown ----------
  document.querySelectorAll('.org-dropdown').forEach((dd) => {
    const btn = dd.querySelector('.org-dropdown-btn');
    const set = (open) => { dd.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', (e) => { e.stopPropagation(); set(!dd.classList.contains('open')); });
    dd.addEventListener('keydown', (e) => {
      const items = Array.from(dd.querySelectorAll('[role="menuitem"]'));
      const i = items.indexOf(document.activeElement);
      if (e.key === 'Escape') { set(false); btn.focus(); }
      if (e.key === 'ArrowDown') { e.preventDefault(); set(true); items[(i + 1) % items.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); set(true); items[(i - 1 + items.length) % items.length].focus(); }
    });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) set(false); });
    dd.querySelectorAll('[data-org-route]').forEach((a) => a.addEventListener('click', () => {
      try { localStorage.setItem('edubate_org', a.dataset.orgRoute); } catch (_) { /* ignore */ }
    }));
  });

  // ---------- Pricing: Monthly / Yearly toggle (every pricing block on the page stays in sync) ----------
  const billingBtns = Array.from(document.querySelectorAll('[data-billing-set]'));
  function setBilling(mode) {
    document.querySelectorAll('[data-pricing]').forEach((b) => { b.dataset.billing = mode; });
    billingBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.billingSet === mode)));
  }
  billingBtns.forEach((b) => b.addEventListener('click', () => setBilling(b.dataset.billingSet)));

  // ---------- Walkthrough videos: pause / play ----------
  document.querySelectorAll('.video-toggle').forEach((b) => {
    const v = b.closest('figure').querySelector('video');
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); v.removeAttribute('autoplay'); b.textContent = 'Play'; }
    b.addEventListener('click', () => {
      if (v.paused) { v.play(); b.textContent = 'Pause'; b.setAttribute('aria-label', 'Pause walkthrough'); }
      else { v.pause(); b.textContent = 'Play'; b.setAttribute('aria-label', 'Play walkthrough'); }
    });
  });

  // Below-the-fold walkthrough videos: download and start only when they come near the viewport.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-autoplay-visible]').forEach((v) => {
    const b = v.closest('figure') && v.closest('figure').querySelector('.video-toggle');
    if (reduceMotion) return; // the toggle above already shows "Play"
    const start = () => {
      v.preload = 'auto';
      const p = v.play();
      if (p && p.catch) p.catch(() => { if (b) { b.textContent = 'Play'; b.setAttribute('aria-label', 'Play walkthrough'); } });
    };
    if (!('IntersectionObserver' in window)) { start(); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); start(); }
    }, { rootMargin: '300px 0px' });
    io.observe(v);
  });

  // ---------- Demo portal pop-up (home) ----------
  const demoModal = document.getElementById('demo-portal-modal');
  const demoSeg = demoModal ? Array.from(demoModal.querySelectorAll('[data-demo-org]')) : [];
  function setDemoOrg(key) {
    demoSeg.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.demoOrg === key)));
    if (window.EdubateSandbox) window.EdubateSandbox.setOrg(key);
  }
  demoSeg.forEach((b) => b.addEventListener('click', () => setDemoOrg(b.dataset.demoOrg)));
  // Deep link: index.html?demo=coaching opens the demo pop-up pre-set to that organization
  const demoParam = new URLSearchParams(window.location.search).get('demo');
  if (demoModal && demoParam !== null) {
    const key = ROUTES[demoParam] ? demoParam : 'school';
    const openDeep = () => { setDemoOrg(key); openModal('demo-portal-modal'); };
    if (window.EdubateSandbox) openDeep(); else window.addEventListener('load', openDeep, { once: true });
  }

  document.querySelectorAll('[data-open-demo]').forEach((btn) => btn.addEventListener('click', () => {
    if (!demoModal) return;
    let saved = null;
    try { saved = localStorage.getItem('edubate_org'); } catch (_) { /* ignore */ }
    const key = btn.dataset.openDemo || (ROUTES[saved] ? saved : 'school');
    setDemoOrg(key);
    openModal('demo-portal-modal');
  }));

  // ---------- Form helpers ----------
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const phoneOk = (v) => !v || /^[+()\d\s-]{7,20}$/.test(v);
  function validate(form, errEl) {
    const fd = new FormData(form);
    let msg = '';
    form.querySelectorAll('[required]').forEach((f) => { if (!msg && !String(fd.get(f.name) || '').trim()) msg = 'Please fill in all required fields.'; });
    if (!msg && fd.get('email') !== null && !emailOk(String(fd.get('email')).trim())) msg = 'Please enter a valid email address.';
    if (!msg && !phoneOk(String(fd.get('phone') || '').trim())) msg = 'Please enter a valid phone number, or leave it blank.';
    if (errEl) { errEl.textContent = msg; errEl.classList.toggle('hidden', !msg); }
    return !msg;
  }

  // ---------- Contact / demo form (placeholder until a backend is connected) ----------
  const demoForm = document.getElementById('demo-form');
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(demoForm, document.getElementById('demo-form-error'))) return;
      const st = document.getElementById('demo-form-status');
      st.textContent = 'Thank you — we’ll be in touch shortly to schedule your walkthrough.';
      st.classList.remove('hidden');
      demoForm.reset();
    });
  }

  // ---------- Lead modal: only once the visitor scrolls past the comparison table (home, once per session) ----------
  const lead = document.getElementById('org-lead-modal');
  if (lead) {
    const KEY = 'edubate_lead_modal_done';
    const mark = document.getElementById('org-comparison-end') || document.getElementById('org-comparison');
    let io = null;
    let retry = null;
    const cleanup = () => { if (io) io.disconnect(); window.removeEventListener('scroll', onScroll); clearTimeout(retry); };
    // "Past the table" = the end of the table has risen above the lower third of the viewport
    const passed = () => mark && mark.getBoundingClientRect().top < window.innerHeight * 0.65;
    function show() {
      if (store.get(KEY)) return cleanup();
      if (anyOpen()) { clearTimeout(retry); retry = setTimeout(show, 4000); return; } // never stack on another pop-up
      cleanup();
      openModal('org-lead-modal');
    }
    function onScroll() { if (passed()) show(); }
    if (mark && !store.get(KEY)) {
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver((entries) => {
          entries.forEach((en) => { if (en.isIntersecting || en.boundingClientRect.top < 0) show(); });
        }, { rootMargin: '0px 0px -35% 0px' });
        io.observe(mark);
      } else {
        window.addEventListener('scroll', onScroll, { passive: true });
      }
    }
    lead.addEventListener('modal:close', () => store.set(KEY, '1'));

    const form = document.getElementById('org-modal-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validate(form, document.getElementById('org-modal-error'))) return;
      const type = new FormData(form).get('orgType');
      const st = document.getElementById('org-modal-status');
      st.textContent = 'Thanks! Taking you to your Edubate page…';
      st.classList.remove('hidden');
      store.set(KEY, '1');
      try { localStorage.setItem('edubate_org', type); } catch (_) { /* ignore */ }
      setTimeout(() => { window.location.href = BASE + (ROUTES[type] || ROUTES.other); }, 700);
    });
  }
})();
