// Edubate website interactions (all pages)
(function () {
  'use strict';

  const BASE = document.body.dataset.base || '';
  const ROUTES = {
    school: 'solutions/schools/',
    college: 'solutions/colleges/',
    coaching: 'solutions/coaching/',
    incubator: 'solutions/incubators/',
    other: 'solutions/general/',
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
    const setMenu = (open) => {
      mMenu.classList.toggle('hidden', !open);
      mBtn.setAttribute('aria-expanded', String(open));
      mBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    mBtn.addEventListener('click', () => setMenu(mMenu.classList.contains('hidden')));
    mMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mMenu.classList.contains('hidden')) { setMenu(false); mBtn.focus(); } });
  }

  // ---------- Stacked tables on phones: label each cell with its column ----------
  document.querySelectorAll('.data-table').forEach((t) => {
    const heads = Array.from(t.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    t.querySelectorAll('tbody tr').forEach((tr) => Array.from(tr.children).forEach((td, k) => { if (heads[k]) td.setAttribute('data-label', heads[k]); }));
  });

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

  // ---------- Demo portal pop-up (home) ----------
  const demoModal = document.getElementById('demo-portal-modal');
  const demoSeg = demoModal ? Array.from(demoModal.querySelectorAll('[data-demo-org]')) : [];
  function setDemoOrg(key) {
    demoSeg.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.demoOrg === key)));
    if (window.EdubateSandbox) window.EdubateSandbox.setOrg(key);
  }
  demoSeg.forEach((b) => b.addEventListener('click', () => setDemoOrg(b.dataset.demoOrg)));
  // Deep link: /?demo=coaching opens the demo pop-up pre-set to that organization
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
  // ---------- Carousels: hero screens (fade) and classroom formats (sliding track) ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const slides = Array.from(root.querySelectorAll('[data-slide]'));
    if (slides.length < 2) return;
    const track = root.querySelector('[data-track]');
    const gos = Array.from(root.querySelectorAll('[data-go]'));
    const capOut = root.querySelector('[data-cap-out]');
    const toggle = root.querySelector('[data-toggle]');
    const ms = Number(root.dataset.interval) || 5000;
    let i = 0; let timer = null; let paused = reduceMotion; let hover = false;
    function show(n, focusTab) {
      i = (n + slides.length) % slides.length;
      if (track) track.style.transform = `translateX(-${i * 100}%)`;
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === i);
        if (track) { if (k === i) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true'); s.inert = k !== i; }
      });
      gos.forEach((g, k) => {
        const on = k === i;
        if (g.getAttribute('role') === 'tab') { g.setAttribute('aria-selected', String(on)); g.tabIndex = on ? 0 : -1; if (on && focusTab) g.focus(); }
        else g.setAttribute('aria-current', String(on));
        if (on && g.scrollIntoView && g.closest('.fmt-tabs')) { const bar = g.closest('.fmt-tabs'); bar.scrollTo({ left: g.offsetLeft - bar.clientWidth / 2 + g.clientWidth / 2, behavior: reduceMotion ? 'auto' : 'smooth' }); }
      });
      if (capOut && slides[i].dataset.cap) capOut.innerHTML = slides[i].dataset.cap;
    }
    function tick() { clearTimeout(timer); if (!paused && !hover && !document.hidden) timer = setTimeout(() => { show(i + 1); tick(); }, ms); }
    function setPaused(p) {
      paused = p; tick();
      if (toggle) {
        toggle.setAttribute('aria-label', p ? 'Play slideshow' : 'Pause slideshow');
        toggle.innerHTML = p ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3v14H7zM14 5h3v14h-3z"/></svg>';
      }
    }
    gos.forEach((g, k) => g.addEventListener('click', () => { show(k); tick(); }));
    const tabs = gos.filter((g) => g.getAttribute('role') === 'tab');
    tabs.forEach((g) => g.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); show(i + (e.key === 'ArrowRight' ? 1 : -1), true); tick(); }
    }));
    const prev = root.querySelector('[data-prev]'); const next = root.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', () => { show(i - 1); tick(); });
    if (next) next.addEventListener('click', () => { show(i + 1); tick(); });
    if (toggle) toggle.addEventListener('click', () => setPaused(!paused));
    root.addEventListener('mouseenter', () => { hover = true; tick(); });
    root.addEventListener('mouseleave', () => { hover = false; tick(); });
    root.addEventListener('focusin', () => { hover = true; tick(); });
    root.addEventListener('focusout', () => { hover = false; tick(); });
    document.addEventListener('visibilitychange', tick);
    // Swipe on touch screens
    let x0 = null;
    root.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { show(i + (dx < 0 ? 1 : -1)); tick(); } x0 = null; });
    show(0); setPaused(paused);
  });

  // ---------- Organization roulette (home) ----------
  document.querySelectorAll('[data-roulette]').forEach((root) => {
    const wheel = root.querySelector('[data-wheel]');
    const segs = Array.from(root.querySelectorAll('[data-org-pick]'));
    const hubCode = root.querySelector('[data-hub-code]');
    const hubLabel = root.querySelector('[data-hub-label]');
    let rot = 0; let current = segs[0] && segs[0].dataset.orgPick;
    function pick(key, opts = {}) {
      const seg = segs.find((s) => s.dataset.orgPick === key);
      if (!seg) return;
      const a = Number(seg.dataset.angle);
      // Spin clockwise so the chosen segment lands under the pointer (extra turns for a roulette feel)
      let target = -a; while (target <= rot) target += 360;
      target += (opts.turns || 0) * 360;
      if (key !== current || opts.turns) rot = target;
      wheel.style.setProperty('--rot', `${rot}deg`);
      segs.forEach((s) => { const on = s === seg; s.setAttribute('aria-selected', String(on)); s.tabIndex = on ? 0 : -1; });
      const delay = reduceMotion ? 0 : (opts.turns ? 900 : 350);
      setTimeout(() => {
        root.querySelectorAll('[data-org-panel]').forEach((p) => { p.hidden = p.dataset.orgPanel !== key; });
        root.querySelectorAll('[data-org-visual]').forEach((p) => {
          const on = p.dataset.orgVisual === key; p.hidden = !on;
          if (on) p.querySelectorAll('.float-card').forEach((c) => { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; });
        });
        if (hubCode) hubCode.innerHTML = seg.dataset.code;
        if (hubLabel) hubLabel.textContent = seg.dataset.label;
      }, delay);
      current = key;
      if (opts.focus) seg.focus();
    }
    segs.forEach((s, k) => {
      s.addEventListener('click', () => pick(s.dataset.orgPick));
      s.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); pick(segs[(k + d + segs.length) % segs.length].dataset.orgPick, { focus: true }); }
      });
    });
    const spin = root.querySelector('[data-spin]');
    if (spin) spin.addEventListener('click', () => {
      const others = segs.filter((s) => s.dataset.orgPick !== current);
      pick(others[Math.floor(Math.random() * others.length)].dataset.orgPick, { turns: 1 });
    });
    let saved = null; try { saved = localStorage.getItem('edubate_org'); } catch (_) { /* ignore */ }
    if (saved && saved !== current && segs.some((s) => s.dataset.orgPick === saved)) pick(saved);
  });

  // ---------- "How an AI course is built" stepper (home) ----------
  document.querySelectorAll('[data-flow-root]').forEach((root) => {
    const steps = Array.from(root.querySelectorAll('[data-flow]'));
    const panes = Array.from(root.querySelectorAll('.flow-pane'));
    const fill = root.querySelector('.flow-track i');
    const prog = root.querySelector('.flow-progress');
    const ms = 6000; let i = 0; let timer = null; let stopped = reduceMotion; let seen = false;
    function show(n, focus) {
      i = (n + steps.length) % steps.length;
      steps.forEach((s, k) => { const on = k === i; s.setAttribute('aria-selected', String(on)); s.tabIndex = on ? 0 : -1; s.classList.toggle('done', k < i); if (on && focus) s.focus(); });
      panes.forEach((p, k) => { p.hidden = k !== i; });
      if (fill) fill.style.setProperty('--p', `${(i / (steps.length - 1)) * 100}%`);
      run();
    }
    function run() {
      clearTimeout(timer);
      if (prog) { prog.classList.remove('run'); void prog.offsetWidth; }
      if (stopped || !seen) return;
      if (prog) { prog.style.setProperty('--dur', `${ms}ms`); prog.classList.add('run'); }
      timer = setTimeout(() => show(i + 1), ms);
    }
    steps.forEach((s, k) => {
      s.addEventListener('click', () => { stopped = true; show(k); });
      s.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); stopped = true; show(i + d, true); }
      });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => en.forEach((x) => { seen = x.isIntersecting; run(); }), { threshold: 0.35 }).observe(root);
    }
    show(0);
  });
})();
