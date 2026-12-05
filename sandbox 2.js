// Edubate Phase 2: Interactive Mini-Portal Sandbox
// Lets visitors test Add User, Create Class, and Live Class Preview without signing up,
// then triggers a high-intent lead modal after they engage.

(function () {
  const mount = document.getElementById('edubate-sandbox-mount');
  if (!mount) return;

  const orgLabel = mount.getAttribute('data-org') || 'Academy';
  let interactionCount = 0;
  let upsellShown = false;

  // Initial seed data tailored lightly to look realistic
  const users = [
    { name: 'Ananya Verma', role: 'Student', batch: 'Cohort A' },
    { name: 'Prof. Rajesh Nair', role: 'Instructor', batch: 'All Batches' },
    { name: 'Kabir Mehta', role: 'Student', batch: 'Cohort B' },
  ];

  const classes = [
    { title: 'Orientation & Onboarding', schedule: 'Mon, 10:00 AM', instructor: 'Prof. Rajesh Nair', status: 'Published' },
    { title: 'Core Module 01: Foundations', schedule: 'Wed, 04:00 PM', instructor: 'Prof. Rajesh Nair', status: 'Live Ready' },
  ];

  mount.innerHTML = `
    <div class="liquid-glass rounded-2xl overflow-hidden border border-slate-200">
      <!-- Top Sandbox Bar -->
      <div class="bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1.5">
            <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
            <span class="w-2.5 h-2.5 rounded-full bg-slate-600"></span>
          </div>
          <span class="text-xs font-mono text-slate-300">demo.${orgLabel.toLowerCase().replace(/[^a-z0-9]/g, '')}.edubate.app</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-300">Interactive Preview (No Sign-Up Required)</span>
          <button id="sandbox-unlock-btn" class="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-semibold text-white transition">
            Explore Full Portal
          </button>
        </div>
      </div>

      <!-- Sandbox Navigation Tabs -->
      <div class="bg-white/80 border-b border-slate-200 px-5 pt-3 flex flex-wrap gap-2">
        <button class="sandbox-tab active px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 border-brand-600 text-brand-700 bg-brand-50/50" data-panel="users">
          1. Add &amp; Manage Users
        </button>
        <button class="sandbox-tab px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 border-transparent text-slate-600 hover:text-slate-900" data-panel="classes">
          2. Create a Class
        </button>
        <button class="sandbox-tab px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 border-transparent text-slate-600 hover:text-slate-900" data-panel="live">
          3. Live Class Demo
        </button>
      </div>

      <!-- Panel 1: Add Users -->
      <div id="sandbox-panel-users" class="sandbox-panel p-6 space-y-5 bg-white/60">
        <form id="sandbox-add-user-form" class="grid sm:grid-cols-4 gap-3 items-end">
          <div class="sm:col-span-2">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
            <input id="sb-user-name" type="text" required placeholder="e.g. Priya Sharma" class="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Role</label>
            <select id="sb-user-role" class="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500">
              <option value="Student">Student</option>
              <option value="Instructor">Instructor</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition">
            + Add User
          </button>
        </form>

        <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table class="w-full text-left text-sm">
            <thead class="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th class="px-4 py-2.5">Name</th>
                <th class="px-4 py-2.5">Role</th>
                <th class="px-4 py-2.5">Batch / Group</th>
                <th class="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody id="sandbox-user-tbody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>

      <!-- Panel 2: Create a Class -->
      <div id="sandbox-panel-classes" class="sandbox-panel hidden p-6 space-y-5 bg-white/60">
        <form id="sandbox-add-class-form" class="grid sm:grid-cols-4 gap-3 items-end">
          <div class="sm:col-span-2">
            <label class="block text-xs font-semibold text-slate-600 mb-1">Class / Session Title</label>
            <input id="sb-class-title" type="text" required placeholder="e.g. Weekly Doubt Clearing Session" class="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Schedule</label>
            <input id="sb-class-schedule" type="text" required placeholder="Fri, 05:00 PM" class="w-full px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <button type="submit" class="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition">
            + Create Class
          </button>
        </form>

        <div id="sandbox-class-list" class="grid sm:grid-cols-2 gap-3"></div>
      </div>

      <!-- Panel 3: Live Class Demo -->
      <div id="sandbox-panel-live" class="sandbox-panel hidden p-6 bg-white/60">
        <div class="rounded-xl border border-slate-200 bg-slate-900 text-white p-6 grid md:grid-cols-3 gap-6 items-center">
          <div class="md:col-span-2 space-y-3">
            <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span> Simulated Live Classroom
            </div>
            <h4 class="text-xl font-bold" id="live-demo-title">Core Module 01: Interactive Session</h4>
            <p class="text-sm text-slate-300">
              See how instructors run live classes with built-in attendance tracking, screen sharing, Q&amp;A chat, and automatic cloud recording.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <button id="toggle-live-sim-btn" class="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-sm font-semibold transition">
                Join Demo Classroom
              </button>
              <span id="live-sim-status" class="text-xs text-slate-400 self-center">Ready to preview</span>
            </div>
          </div>
          <div class="rounded-xl bg-slate-800 border border-slate-700 p-4 space-y-2.5 text-xs">
            <p class="font-semibold text-slate-200 border-b border-slate-700 pb-2">Session Checklist</p>
            <p class="text-slate-300">✓ Auto-attendance enabled</p>
            <p class="text-slate-300">✓ Cloud recording active</p>
            <p class="text-slate-300">✓ Student Q&amp;A &amp; polls ready</p>
          </div>
        </div>
      </div>
    </div>

    <!-- High-Intent Upsell Modal (Triggered after engagement) -->
    <div id="sandbox-upsell-modal" class="hidden fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-white rounded-2xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-200 modal-animate relative">
        <button id="close-upsell-btn" class="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-xl leading-none" aria-label="Close">&times;</button>
        <span class="text-xs font-bold uppercase tracking-wider text-brand-600">Ready for the Full Experience?</span>
        <h3 class="mt-2 text-xl font-extrabold text-slate-900">Want to Explore the Complete ${orgLabel} Portal?</h3>
        <p class="mt-2 text-sm text-slate-600">
          You've just tested the basics. Leave your email and requirements below, and our team will set up a personalized walkthrough with your own branding.
        </p>
        <form id="upsell-lead-form" class="mt-5 space-y-3">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Work Email *</label>
            <input type="email" required placeholder="you@organization.com" class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1">Your Requirements (Optional)</label>
            <textarea rows="2" placeholder="e.g. 500 students, live classes, custom domain..." class="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"></textarea>
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition">
            Request Full Portal Walkthrough
          </button>
          <p id="upsell-form-status" class="hidden text-center text-xs font-semibold text-emerald-600">
            Thank you! Our team will reach out shortly with your custom demo.
          </p>
        </form>
      </div>
    </div>
  `;

  function renderUsers() {
    const tbody = document.getElementById('sandbox-user-tbody');
    if (!tbody) return;
    tbody.innerHTML = users
      .map(
        (u) => `
      <tr>
        <td class="px-4 py-2.5 font-medium text-slate-900">${u.name}</td>
        <td class="px-4 py-2.5 text-slate-600">${u.role}</td>
        <td class="px-4 py-2.5 text-slate-500">${u.batch}</td>
        <td class="px-4 py-2.5"><span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">Active</span></td>
      </tr>`
      )
      .join('');
  }

  function renderClasses() {
    const list = document.getElementById('sandbox-class-list');
    if (!list) return;
    list.innerHTML = classes
      .map(
        (c) => `
      <div class="p-4 rounded-xl bg-white border border-slate-200 flex justify-between items-start gap-3">
        <div>
          <h4 class="font-bold text-slate-900 text-sm">${c.title}</h4>
          <p class="text-xs text-slate-500 mt-1">${c.schedule} · ${c.instructor}</p>
        </div>
        <span class="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold shrink-0">${c.status}</span>
      </div>`
      )
      .join('');
  }

  function trackInteraction() {
    interactionCount += 1;
    if (interactionCount >= 2 && !upsellShown) {
      upsellShown = true;
      setTimeout(() => {
        const modal = document.getElementById('sandbox-upsell-modal');
        if (modal) modal.classList.remove('hidden');
      }, 650);
    }
  }

  renderUsers();
  renderClasses();

  // Tab switching inside sandbox
  const sbTabs = mount.querySelectorAll('.sandbox-tab');
  const sbPanels = mount.querySelectorAll('.sandbox-panel');

  sbTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-panel');
      sbTabs.forEach((t) => {
        t.classList.remove('active', 'border-brand-600', 'text-brand-700', 'bg-brand-50/50');
        t.classList.add('border-transparent', 'text-slate-600');
      });
      tab.classList.add('active', 'border-brand-600', 'text-brand-700', 'bg-brand-50/50');
      tab.classList.remove('border-transparent', 'text-slate-600');

      sbPanels.forEach((p) => {
        p.id === `sandbox-panel-${target}` ? p.classList.remove('hidden') : p.classList.add('hidden');
      });
    });
  });

  // Add user handler
  const addUserForm = document.getElementById('sandbox-add-user-form');
  if (addUserForm) {
    addUserForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('sb-user-name');
      const roleInput = document.getElementById('sb-user-role');
      if (!nameInput.value.trim()) return;
      users.unshift({
        name: nameInput.value.trim(),
        role: roleInput.value,
        batch: 'Cohort A',
      });
      renderUsers();
      addUserForm.reset();
      trackInteraction();
    });
  }

  // Add class handler
  const addClassForm = document.getElementById('sandbox-add-class-form');
  if (addClassForm) {
    addClassForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('sb-class-title');
      const schedInput = document.getElementById('sb-class-schedule');
      if (!titleInput.value.trim()) return;
      classes.unshift({
        title: titleInput.value.trim(),
        schedule: schedInput.value.trim() || 'Upcoming',
        instructor: 'Assigned Faculty',
        status: 'Scheduled',
      });
      renderClasses();
      addClassForm.reset();
      trackInteraction();
    });
  }

  // Live class toggle
  const liveBtn = document.getElementById('toggle-live-sim-btn');
  const liveStatus = document.getElementById('live-sim-status');
  if (liveBtn && liveStatus) {
    liveBtn.addEventListener('click', () => {
      liveBtn.textContent = 'Connected to Demo Room ✓';
      liveBtn.classList.replace('bg-brand-600', 'bg-emerald-600');
      liveStatus.textContent = 'Simulated audio/video & attendance active';
      trackInteraction();
    });
  }

  // Manual unlock button & modal close
  const unlockBtn = document.getElementById('sandbox-unlock-btn');
  const upsellModal = document.getElementById('sandbox-upsell-modal');
  const closeUpsellBtn = document.getElementById('close-upsell-btn');
  const upsellForm = document.getElementById('upsell-lead-form');
  const upsellStatus = document.getElementById('upsell-form-status');

  if (unlockBtn && upsellModal) {
    unlockBtn.addEventListener('click', () => upsellModal.classList.remove('hidden'));
  }
  if (closeUpsellBtn && upsellModal) {
    closeUpsellBtn.addEventListener('click', () => upsellModal.classList.add('hidden'));
  }
  if (upsellForm && upsellStatus) {
    upsellForm.addEventListener('submit', (e) => {
      e.preventDefault();
      upsellStatus.classList.remove('hidden');
      upsellForm.reset();
    });
  }
})();
