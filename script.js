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

  // ---------- "Book a demo" pop-up: added to every page, opened by any [data-book-demo] ----------
  const ORG_OPTIONS = [['school', 'Schools (K-12)'], ['college', 'Colleges & Universities'], ['coaching', 'Coaching Institutes'], ['incubator', 'Incubators'], ['other', 'Corporate L&D & Others']];
  const ORG_LABEL = Object.fromEntries(ORG_OPTIONS);
  document.body.insertAdjacentHTML('beforeend', `
<div id="book-demo-modal" class="modal" role="dialog" aria-modal="true" aria-labelledby="bk-title">
  <div class="modal-panel glass-strong relative w-full max-w-4xl rounded-2xl p-7">
    <button type="button" class="modal-close" data-close aria-label="Close">&times;</button>
    <h2 id="bk-title" class="display pr-10 text-2xl">Book a demo</h2>
    <form id="book-demo-form" novalidate>
      <div class="bk-grid">
        <div>
          <div class="bk-cal-head">
            <button type="button" class="icon-btn" data-bk-prev aria-label="Previous month">‹</button>
            <p data-bk-month aria-live="polite"></p>
            <button type="button" class="icon-btn" data-bk-next aria-label="Next month">›</button>
          </div>
          <table class="bk-cal"><thead><tr>${[['Mon', 'Monday'], ['Tue', 'Tuesday'], ['Wed', 'Wednesday'], ['Thu', 'Thursday'], ['Fri', 'Friday'], ['Sat', 'Saturday'], ['Sun', 'Sunday']].map((d) => `<th scope="col" abbr="${d[1]}">${d[0]}</th>`).join('')}</tr></thead><tbody data-bk-days></tbody></table>
          <p class="bk-note">Bookings start from tomorrow. Sundays are closed.</p>
          <label class="field mt-4"><span>Time (IST) *</span><select class="input" name="time" disabled><option value="">Choose a date first</option></select></label>
        </div>
        <div class="grid content-start gap-3">
          <label class="field"><span>Your name *</span><input class="input" name="name" required autocomplete="name" /></label>
          <label class="field"><span>Work email *</span><input class="input" type="email" name="email" required autocomplete="email" /></label>
          <label class="field"><span>Phone (optional)</span><input class="input" type="tel" name="phone" autocomplete="tel" /></label>
          <label class="field"><span>Organization type *</span><select class="input" name="orgType" required><option value="">Choose a type</option>${ORG_OPTIONS.map(([v, l]) => `<option value="${v}">${l.replace(/&/g, '&amp;')}</option>`).join('')}</select></label>
          <label class="field"><span>Organization name *</span><input class="input" name="organization" required autocomplete="organization" /></label>
          <label class="field"><span>What would you like to see? (optional)</span><textarea class="input" name="message" rows="2"></textarea></label>
        </div>
      </div>
      <p id="book-demo-error" class="mt-4 hidden text-sm font-semibold text-red-600" role="alert"></p>
      <button type="submit" class="btn btn-sun mt-4 w-full">Book a demo</button>
      <p class="form-legal mt-3 text-xs text-slate-500">We’ll only use these details to arrange your demo. By submitting, you agree to our <a href="${BASE}terms/">Terms &amp; Conditions</a> and <a href="${BASE}privacy/">Privacy Policy</a>.</p>
    </form>
    <div id="book-demo-status" class="form-done" role="status" tabindex="-1" hidden></div>
  </div>
</div>`);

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
    const f = m.querySelector('input:not(:disabled), select:not(:disabled), textarea, button:not(.modal-close):not(:disabled)');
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

  // ---------- Sending forms ----------
  // Paste the Google Apps Script web app URL here (the script is tools/google-apps-script.gs) to save every enquiry to a Google Sheet.
  // While it is empty, forms open the visitor's email app with a message to hello@edubate.in already written.
  const FORM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbynKbfuzt_Zzba4m1UwIFsDssDImHYO7AtPeYnog1SocRMzkPqKHvUcGmWF4jbWJ624/exec';
  const INBOX = 'hello@edubate.in';
  const escapeHtml = (v) => v.replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  const postForm = (data, opts = {}) => fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data), ...opts }).then((res) => res.json());
  const FAILS = {
    slot_taken: 'That time has just been booked. Please choose another time.',
    too_many: 'We already have several requests from this email address. Please call +91 93197 06153.',
  };
  // Hidden field that people never see; bots fill it in and the script ignores them
  document.querySelectorAll('#contact-form, #book-demo-form, #org-modal-form').forEach((f) => f.insertAdjacentHTML('beforeend', '<input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />'));

  async function sendForm({ type, form, errEl, statusEl, subject, rows, sentTitle, sentText }) {
    const text = rows.filter((r) => r[1]).map(([k, v]) => `${k}: ${v}`).join('\n');
    const btn = form.querySelector('[type="submit"]');
    const done = (html) => { form.hidden = true; statusEl.innerHTML = html; statusEl.hidden = false; statusEl.focus(); };
    if (FORM_ENDPOINT) {
      btn.disabled = true;
      try {
        const out = await postForm({ type, website: form.elements.website.value, ...Object.fromEntries(rows) });
        if (!out.ok) throw new Error(out.error);
        done(`<h3>${sentTitle}</h3><p>${sentText}</p><pre>${escapeHtml(text)}</pre>`);
      } catch (err) {
        errEl.innerHTML = FAILS[err.message] || `That didn’t go through. Please try again, or write to <a href="mailto:${INBOX}">${INBOX}</a>.`;
        errEl.classList.remove('hidden');
      }
      btn.disabled = false;
      return;
    }
    const mail = `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    done(`<h3>One last step: send the email</h3><p>Your email app should open with these details filled in. Press Send there and it reaches us.</p><pre>${escapeHtml(text)}</pre><p>Nothing opened? <a href="${escapeHtml(mail)}">Open the email again</a>, or copy the details and send them to <a href="mailto:${INBOX}">${INBOX}</a>. You can also call <a href="tel:+919319706153">+91 93197 06153</a>.</p><button type="button" class="btn btn-line" data-copy>Copy details</button>`);
    statusEl.querySelector('[data-copy]').addEventListener('click', async (e) => {
      try { await navigator.clipboard.writeText(text); e.target.textContent = 'Copied'; } catch (_) { e.target.textContent = 'Select the text above to copy it'; }
    });
    window.location.href = mail;
  }

  // ---------- Contact form ----------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const topic = contactForm.elements.topic;
    const wanted = new URLSearchParams(window.location.search).get('topic');
    if (wanted && Array.from(topic.options).some((o) => o.value === wanted)) topic.value = wanted;
    const syncTopic = () => contactForm.querySelectorAll('[data-topic-show]').forEach((el) => { el.hidden = el.dataset.topicShow !== topic.value; });
    topic.addEventListener('change', syncTopic);
    window.addEventListener('pageshow', syncTopic);
    syncTopic();
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const errEl = document.getElementById('contact-form-error');
      if (!validate(contactForm, errEl)) return;
      const v = (n) => contactForm.elements[n].value.trim();
      const topicLabel = topic.selectedOptions[0].textContent;
      sendForm({
        type: 'contact', form: contactForm, errEl, statusEl: document.getElementById('contact-form-status'),
        subject: `Website enquiry: ${topicLabel}`,
        rows: [['Topic', topicLabel], ['Name', v('name')], ['Email', v('email')], ['Phone', v('phone')], ['Organization', v('organization')], ['Organization type', ORG_LABEL[v('orgType')]], ['Learners', v('learners')], ['Message', v('message')]],
        sentTitle: 'Message sent', sentText: 'Thank you. We’ll reply by email.',
      });
    });
  }

  // ---------- Book a demo: calendar and time ----------
  (function bookDemo() {
    // Change these to match the team's availability. Dates are YYYY-MM-DD, times are IST.
    const CLOSED_WEEKDAYS = [0];      // 0 = Sunday
    const CLOSED_DATES = [];          // holidays, e.g. '2027-01-26'
    const DAYS_AHEAD = 60;
    const SLOTS = { from: 10 * 60, to: 18 * 60, every: 30 }; // first slot 10:00 AM, last slot 5:30 PM

    const modal = document.getElementById('book-demo-modal');
    const form = document.getElementById('book-demo-form');
    const statusEl = document.getElementById('book-demo-status');
    const errEl = document.getElementById('book-demo-error');
    const body = form.querySelector('[data-bk-days]');
    const label = form.querySelector('[data-bk-month]');
    const prev = form.querySelector('[data-bk-prev]');
    const next = form.querySelector('[data-bk-next]');
    const time = form.elements.time;
    const DAY = 86400000;
    const iso = (t) => new Date(t).toISOString().slice(0, 10);
    const fmt = (t, o) => new Intl.DateTimeFormat('en-IN', { timeZone: 'UTC', ...o }).format(new Date(t));
    // Days are handled as UTC midnights; "today" is the date in India, whatever the visitor's time zone
    const today = () => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
    const isFree = (t) => t > today() && t <= today() + DAYS_AHEAD * DAY && !CLOSED_WEEKDAYS.includes(new Date(t).getUTCDay()) && !CLOSED_DATES.includes(iso(t));
    let chosen = null; let y; let m;

    function render() {
      const first = Date.UTC(y, m, 1);
      const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
      const lead = (new Date(first).getUTCDay() + 6) % 7; // weeks start on Monday
      const cells = Array(lead).fill('<td></td>');
      for (let d = 0; d < count; d += 1) {
        const t = first + d * DAY;
        cells.push(`<td><button type="button" class="bk-day" data-day="${t}" aria-label="${fmt(t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}" aria-pressed="${t === chosen}"${isFree(t) ? '' : ' disabled'}>${d + 1}</button></td>`);
      }
      while (cells.length % 7) cells.push('<td></td>');
      let html = '';
      for (let k = 0; k < cells.length; k += 7) html += `<tr>${cells.slice(k, k + 7).join('')}</tr>`;
      body.innerHTML = html;
      label.textContent = fmt(first, { month: 'long', year: 'numeric' });
      prev.disabled = first <= today();
      next.disabled = Date.UTC(y, m + 1, 1) > today() + DAYS_AHEAD * DAY;
    }
    function goTo(t) { const d = new Date(t); y = d.getUTCFullYear(); m = d.getUTCMonth(); render(); }
    const step = (n) => goTo(Date.UTC(y, m + n, 1));
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));

    function fillTimes() {
      const keep = time.value;
      let html = '<option value="">Choose a time</option>';
      for (let k = SLOTS.from; k < SLOTS.to; k += SLOTS.every) {
        const h = Math.floor(k / 60);
        const l = `${h % 12 || 12}:${String(k % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
        html += `<option>${l}</option>`;
      }
      time.innerHTML = html; time.disabled = false; time.value = keep;
    }
    body.addEventListener('click', (e) => {
      const b = e.target.closest('[data-day]');
      if (!b || b.disabled) return;
      chosen = Number(b.dataset.day);
      body.querySelectorAll('[data-day]').forEach((d) => d.setAttribute('aria-pressed', String(d === b)));
      fillTimes();
    });
    // Arrow keys move between open days
    body.addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[e.key];
      const b = e.target.closest('[data-day]');
      if (!n || !b) return;
      e.preventDefault();
      let t = Number(b.dataset.day) + n * DAY;
      const end = today() + DAYS_AHEAD * DAY;
      while (t > today() && t <= end && !isFree(t)) t += n * DAY;
      if (!isFree(t)) return;
      goTo(t);
      body.querySelector(`[data-day="${t}"]`).focus();
    });

    function open(from) {
      document.querySelectorAll('.modal.open').forEach((x) => closeModal(x)); // never stack pop-ups
      if (form.hidden) { form.reset(); form.hidden = false; statusEl.hidden = true; chosen = null; time.innerHTML = '<option value="">Choose a date first</option>'; time.disabled = true; }
      errEl.classList.add('hidden');
      if (chosen !== null && !isFree(chosen)) chosen = null;
      let t = chosen; if (t === null) { t = today() + DAY; while (!isFree(t) && t < today() + DAYS_AHEAD * DAY) t += DAY; }
      goTo(t);
      // Carry over what we already know: the solution page's type, or what was typed in the contact form
      const src = from && from.closest('#contact-form');
      if (src) ['name', 'email', 'phone', 'organization', 'orgType', 'message'].forEach((n) => { if (src.elements[n].value && !form.elements[n].value) form.elements[n].value = src.elements[n].value; });
      const here = Object.keys(ROUTES).find((k) => window.location.pathname.includes(ROUTES[k]));
      if (here && !form.elements.orgType.value) form.elements.orgType.value = here;
      openModal('book-demo-modal');
    }
    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-book-demo]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      open(a);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (chosen === null || !time.value) {
        errEl.textContent = chosen === null ? 'Please choose a date.' : 'Please choose a time.';
        errEl.classList.remove('hidden');
        return;
      }
      if (!validate(form, errEl)) return;
      const v = (n) => form.elements[n].value.trim();
      const day = fmt(chosen, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      sendForm({
        type: 'demo', form, errEl, statusEl,
        subject: `Demo request: ${day}, ${time.value} IST`,
        rows: [['Date', day], ['Time', `${time.value} IST`], ['Name', v('name')], ['Email', v('email')], ['Phone', v('phone')], ['Organization', v('organization')], ['Organization type', ORG_LABEL[v('orgType')]], ['Would like to see', v('message')]],
        sentTitle: 'Demo requested', sentText: 'Thank you. We’ll confirm your slot by email.',
      });
    });
  })();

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
      const lead = new FormData(form);
      const type = lead.get('orgType');
      if (FORM_ENDPOINT) postForm({ type: 'lead', website: lead.get('website'), Name: lead.get('name'), Email: lead.get('email'), Phone: lead.get('phone'), Organization: lead.get('organization'), 'Organization type': ORG_LABEL[type] }, { keepalive: true }).catch(() => {});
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
