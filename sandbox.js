// Edubate demo portal — cloned from the real admin portal (see PORTAL_NOTES.md).
// Sample data only: no network calls, nothing stored, all input HTML-escaped.
(function () {
  'use strict';

  // ---------- Verified reference data (PORTAL_NOTES.md §3–§7) ----------
  const TEMPLATES = [
    { name: 'Live Group Class', desc: 'Scheduled group class with teacher and moderator.', delivery: 'Instructor Led', session: 'Group', staffing: 'Teacher And Moderator', video: 'Teacher and students', schedule: 'Pre Scheduled Operations', release: 'On Class Start', progress: 'Classroom Level', live: true, teacher: 'required', moderator: 'required' },
    { name: 'Live Private Class', desc: 'Scheduled one-to-one class where the student can join the live room.', delivery: 'Instructor Led', session: 'Private', staffing: 'Teacher Only', video: 'Teacher and students', schedule: 'Pre Scheduled Operations', release: 'On Class Start', progress: 'Classroom Level', live: true, teacher: 'required', moderator: 'none', single: true },
    { name: 'Flexible Live Group Class', desc: 'Scheduled group class where coverage is selected at class start, moderator is required, teacher is optional, and staff schedule overlap is allowed.', delivery: 'Instructor Led', session: 'Group', staffing: 'Moderator Required Teacher Optional', video: 'Teacher and students', schedule: 'Pre Scheduled Operations', release: 'On Class Start', progress: 'Classroom Level', live: true, teacher: 'optional', moderator: 'required' },
    { name: 'Live Webinar', desc: 'Scheduled single-session webinar where one staff host controls the room and participants register or enroll separately.', delivery: 'Instructor Led', session: 'Group', staffing: 'Single Staff Host', video: 'Teacher and students', schedule: 'Pre Scheduled Operations', release: 'On Class Start', progress: 'None', live: true, teacher: 'host', moderator: 'none', webinar: true },
    { name: 'Self-paced Scheduled Course', desc: 'No live class operations; lessons unlock by configured lesson release schedule.', delivery: 'Self Paced', session: 'Group', staffing: 'None', video: 'No VC', schedule: 'Lesson Release Schedule', release: 'By Lesson Schedule', progress: 'Student Course Level', live: false, teacher: 'none', moderator: 'none' },
    { name: 'Self-paced Open Course', desc: 'No live class operations; published course content is open immediately.', delivery: 'Self Paced', session: 'Group', staffing: 'None', video: 'No VC', schedule: 'Open Access', release: 'Open Access', progress: 'Student Course Level', live: false, teacher: 'none', moderator: 'none' },
  ];
  const PROPS = [['delivery', 'Delivery'], ['session', 'Session'], ['staffing', 'Staffing'], ['video', 'Video'], ['schedule', 'Schedule'], ['release', 'Release'], ['progress', 'Progress']];
  const ACCOUNT_TYPES = ['Student', 'Teacher', 'Moderator', 'Operation Manager', 'Content Manager', 'Sales Manager'];
  const LEAD_STAGES = ['New', 'Awaiting payment', 'Paid · Assessment', 'Enrolled'];

  // ---------- Organization profiles (sample data) ----------
  const ORG = {
    school: {
      name: 'Greenfield Public School', admin: 'Principal', learner: 'Student', learners: 'Students', teacher: 'Teacher', level: 'Grade', parent: true,
      institutes: ['Main Campus', 'Junior Wing'], levels: ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'], teacherFull: true, defaultTemplate: 0,
      courses: ['Grade 8 Science', 'Grade 6 English Grammar', 'Grade 10 Mathematics', 'Grade 9 Social Studies'],
      staff: [['Meera', 'Iyer', 'Teacher'], ['Sana', 'Qureshi', 'Moderator'], ['Kabir', 'Rao', 'Teacher']],
      people: [['Aarav', 'Mehta', 'Grade 8', 'Rohit Mehta'], ['Diya', 'Sharma', 'Grade 8', 'Neha Sharma'], ['Kabir', 'Singh', 'Grade 9', 'Amit Singh'], ['Anaya', 'Nair', 'Grade 7', 'Priya Nair']],
      classes: [['Grade 8 Science — Section B', 0, 'Grade 8 Science', 32, 'Open', 62], ['Grade 10 Maths — Revision', 5, 'Grade 10 Mathematics', 85, 'Open', 40], ['Open Day Webinar', 3, 'Admissions Open Day', 140, 'Scheduled', 0]],
      leads: [['Ira Kapoor', 'Grade 6 Admissions 2027', 0], ['Vihaan Gupta', 'Grade 6 Admissions 2027', 1], ['Myra Joshi', 'Grade 9 Admissions 2027', 2]],
      comp: 'Inter-House Science Quiz',
    },
    college: {
      name: 'Riverside College of Commerce', admin: 'Dean', learner: 'Learner', learners: 'Learners', teacher: 'Faculty', level: 'Semester', parent: false,
      institutes: ['School of Management', 'School of Commerce'], levels: ['Semester 1', 'Semester 2', 'Semester 3', 'Semester 4'], teacherFull: false, defaultTemplate: 0,
      courses: ['Principles of Marketing', 'Financial Accounting I', 'Business Communication', 'Organizational Behaviour'],
      staff: [['Dr. Anil', 'Verma', 'Teacher'], ['Ritu', 'Das', 'Moderator'], ['Prof. Leena', 'George', 'Teacher']],
      people: [['Rohan', 'Kulkarni', 'Semester 3', ''], ['Sneha', 'Pillai', 'Semester 3', ''], ['Arjun', 'Bose', 'Semester 1', ''], ['Fatima', 'Khan', 'Semester 1', '']],
      classes: [['BBA Sem 3 — Marketing (Div A)', 0, 'Principles of Marketing', 64, 'Open', 48], ['Guest Lecture: Careers in Finance', 3, 'Careers Series', 210, 'Scheduled', 0], ['Accounting Refresher', 5, 'Financial Accounting I', 120, 'Open', 71]],
      leads: [['Kunal Arora', 'BBA Admissions 2027', 0], ['Nidhi Rao', 'MBA Admissions 2027', 2], ['Sahil Jain', 'BBA Admissions 2027', 3]],
      comp: 'Inter-Department Business Quiz',
    },
    coaching: {
      name: 'Apex Test Prep', admin: 'Director', learner: 'Student', learners: 'Students', teacher: 'Faculty', level: 'Batch', parent: true,
      institutes: ['Sector 18 Centre', 'Online'], levels: ['Foundation Batch', 'Target Batch', 'Crash Course'], teacherFull: false, defaultTemplate: 0,
      courses: ['Quantitative Aptitude', 'Logical Reasoning', 'English for Competitive Exams', 'General Awareness'],
      staff: [['Vikram', 'Saini', 'Teacher'], ['Pooja', 'Arora', 'Moderator'], ['Neeraj', 'Bhatia', 'Teacher']],
      people: [['Harsh', 'Yadav', 'Target Batch', 'Suresh Yadav'], ['Simran', 'Kaur', 'Target Batch', 'Gurpreet Kaur'], ['Aditya', 'Mishra', 'Foundation Batch', 'Rakesh Mishra'], ['Tanvi', 'Shah', 'Crash Course', 'Kiran Shah']],
      classes: [['Target Batch — Quant (Evening)', 0, 'Quantitative Aptitude', 45, 'Open', 55], ['Free Demo Class: Reasoning', 3, 'Logical Reasoning', 180, 'Scheduled', 0], ['1-to-1 Doubt Clearing — Harsh', 1, 'Quantitative Aptitude', 1, 'Open', 30]],
      leads: [['Ritika Sen', 'Target Batch — Quant (Evening)', 0], ['Mohit Chauhan', 'Target Batch — Quant (Evening)', 1], ['Ayesha Siddiqui', 'Free Demo Class: Reasoning', 2]],
      comp: 'Weekly Quant Challenge',
    },
    incubator: {
      name: 'LaunchPad Founders Network', admin: 'Programme Director', learner: 'Founder', learners: 'Founders', teacher: 'Mentor', level: 'Cohort', parent: false,
      institutes: ['Noida Hub', 'Jaipur Centre', 'Pune Centre'], levels: ['Cohort 7', 'Cohort 8'], teacherFull: false, defaultTemplate: 2,
      courses: ['Customer Discovery Playbook', 'Pitch & Fundraising', 'Go-to-Market Basics', 'Unit Economics'],
      staff: [['Rajiv', 'Malhotra', 'Teacher'], ['Asha', 'Menon', 'Moderator'], ['Dev', 'Chawla', 'Moderator']],
      people: [['Nikhil', 'Agarwal', 'Cohort 8', ''], ['Zara', 'Ali', 'Cohort 8', ''], ['Karan', 'Oberoi', 'Cohort 7', ''], ['Pallavi', 'Reddy', 'Cohort 7', '']],
      classes: [['Cohort 8 — Customer Discovery (Noida)', 2, 'Customer Discovery Playbook', 24, 'Open', 58], ['Demo Day Info Session', 3, 'Programme Overview', 95, 'Scheduled', 0], ['Pitch Clinic — Jaipur', 2, 'Pitch & Fundraising', 18, 'Open', 35]],
      leads: [['Aman Tiwari', 'Cohort 9 Applications', 0], ['Sara Thomas', 'Cohort 9 Applications', 2], ['Rahul Bajaj', 'Cohort 9 Applications', 3]],
      comp: 'Founder Pitch Sprint',
    },
    other: {
      name: 'Northwind Industries — L&D', admin: 'L&D Head', learner: 'Trainee', learners: 'Trainees', teacher: 'Trainer', level: 'Track', parent: false,
      institutes: ['Head Office', 'Regional Office'], levels: ['New Joiner Track', 'Manager Track', 'Sales Track'], teacherFull: false, defaultTemplate: 4,
      courses: ['New Joiner Onboarding', 'Workplace Safety Essentials', 'Consultative Selling', 'First-Time Manager'],
      staff: [['Nandini', 'Rao', 'Teacher'], ['Arvind', 'Kumar', 'Moderator'], ['Shalini', 'Gupta', 'Content Manager']],
      people: [['Rahul', 'Desai', 'New Joiner Track', ''], ['Priyanka', 'Shetty', 'New Joiner Track', ''], ['Manoj', 'Pandey', 'Manager Track', ''], ['Kavya', 'Iyer', 'Sales Track', '']],
      classes: [['December Onboarding Cohort', 4, 'New Joiner Onboarding', 38, 'Open', 44], ['Safety Refresher (Open)', 5, 'Workplace Safety Essentials', 410, 'Open', 82], ['Town Hall: Q4 Sales Kick-off', 3, 'Sales Enablement', 260, 'Scheduled', 0]],
      leads: [['Open seats: Manager Track', 'First-Time Manager', 0], ['Sneha Kapoor', 'Consultative Selling', 2], ['Ravi Shankar', 'Consultative Selling', 3]],
      comp: 'Product Knowledge Challenge',
    },
  };

  const NAV = [
    { id: 'dashboard', label: 'Dashboard', icon: 'M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z' },
    { id: 'users', label: 'Users', icon: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 11a3 3 0 100-6M22 21a6 6 0 00-5-5.9' },
    { id: 'classrooms', label: 'Classrooms', icon: 'M3 5h18v11H3zM8 20h8M12 16v4' },
    { id: 'live', label: 'Live room', icon: 'M15 10l5-3v10l-5-3M3 7h12v10H3z' },
    { id: 'materials', label: 'AI course materials', icon: 'M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z' },
    { id: 'admissions', label: 'Admissions', icon: 'M4 4h16v4H4zM6 8v12h12V8M10 12h4' },
    { id: 'competitions', label: 'Competitions', icon: 'M8 4h8v5a4 4 0 01-8 0zM5 5H3v2a3 3 0 003 3M19 5h2v2a3 3 0 01-3 3M12 13v4M8 21h8' },
  ];

  // ---------- Helpers ----------
  const pl = (t) => (/faculty$/i.test(t) ? t : /(ch|sh|s|x)$/i.test(t) ? `${t}es` : `${t}s`); // Faculty stays Faculty; Batch → Batches
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const initials = (f, l) => esc(((f || '')[0] || '') + ((l || '')[0] || '')).toUpperCase();
  const uname = (f, l) => `${f}.${l}`.toLowerCase().replace(/[^a-z.]/g, '');
  const icon = (d, cls = 'h-5 w-5') => `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const BLUE = 'text-[#1D4ED8]';
  const BTN = 'inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-40';
  const BTN2 = 'inline-flex items-center gap-2 rounded-lg border border-[#1D4ED8]/40 bg-white px-4 py-2 text-sm font-semibold text-[#1D4ED8] hover:bg-blue-50';
  const INPUT = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-[#1D4ED8] focus:outline-none';
  const LBL = 'block text-[11px] font-bold uppercase tracking-wider text-slate-500';
  const CARD = 'rounded-xl border border-slate-200 bg-white';
  const pill = (t) => {
    const c = /Enrolled|Open|Onboarded|Live|On time|Finished/.test(t) ? 'bg-emerald-50 text-emerald-700' : /Assessment|pending|partly|payment|Draft/.test(t) ? 'bg-amber-50 text-amber-700' : /Expired|Ended|Lost/.test(t) ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-[#1D4ED8]';
    return `<span class="inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-semibold ${c}">${esc(t)}</span>`;
  };
  const GUIDE_BTN = `<button type="button" data-section-guide class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-sky-400" title="Replay this section’s guide"><span class="grid h-4 w-4 place-items-center rounded-full bg-sky-100 text-[10px] font-bold text-[#1D4ED8]" aria-hidden="true">?</span>Section guide</button>`;
  const header = (title, sub, actions = '') => `
    <div class="flex flex-wrap items-start justify-between gap-3" data-g="head">
      <div><h3 class="text-xl font-bold ${BLUE}">${title}</h3><p class="text-sm text-slate-600">${sub}</p></div>
      <div class="flex flex-wrap gap-2">${actions}${GUIDE_BTN}</div>
    </div>`;
  const kpis = (items) => `<div data-g="kpis" class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-${Math.min(items.length, 6)}">${items.map(([l, v, sub]) => `
    <div class="${CARD} px-4 py-3"><div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">${l}</div><div class="text-xl font-bold text-slate-900">${v}</div>${sub ? `<div class="text-[11px] text-slate-500">${sub}</div>` : ''}</div>`).join('')}</div>`;
  const spark = (pts) => `<svg viewBox="0 0 60 20" class="h-6 w-16" aria-hidden="true"><polyline fill="none" stroke="#1D4ED8" stroke-width="1.6" points="${pts.map((y, i) => `${i * 12},${20 - y}`).join(' ')}"/></svg>`;
  const ring = (p) => `<svg viewBox="0 0 36 36" class="h-9 w-9" aria-label="${p}% progress"><circle cx="18" cy="18" r="15" fill="none" stroke="#E2E8F0" stroke-width="3"/><circle cx="18" cy="18" r="15" fill="none" stroke="#1D4ED8" stroke-width="3" stroke-dasharray="${(p / 100) * 94.2} 94.2" transform="rotate(-90 18 18)"/><text x="18" y="21" text-anchor="middle" font-size="8" font-weight="700" fill="#0F172A">${p ? p + '%' : '–'}</text></svg>`;

  // ---------- Instance ----------
  function createPortal(mount, orgKey) {
    let S;
    const interacted = new Set();
    let upsellShown = false;
    let timer = null;

    function reset(key) {
      const o = ORG[key] || ORG.school;
      S = {
        key, o, view: 'dashboard', modal: null, wizard: null, toast: '',
        users: o.people.map(([f, l, lvl, p], i) => ({ f, l, role: 'Student', level: lvl, inst: o.institutes[0], parent: p, created: `Dec ${4 - (i % 3)}, 2026`, onboarding: i % 3 === 2 ? 'Onboarding pending' : 'Onboarded' }))
          .concat(o.staff.map(([f, l, r]) => ({ f, l, role: r, level: '', inst: o.institutes[0], parent: '', created: 'Nov 28, 2026', onboarding: 'Onboarded' }))),
        classes: o.classes.map(([title, t, course, n, status, prog]) => ({ title, t, course, n, status, prog, starts: 'Dec 8, 2026, 10:00 AM' })),
        leads: o.leads.map(([name, cls, stage]) => ({ name, cls, stage })),
        boards: [
          { col: 0, title: o.courses[2], meta: '6 lessons · 18 videos', done: 3, total: 18, note: '15 awaiting review' },
          { col: 1, title: o.courses[3], meta: '4 lessons · 12 videos', done: 5, total: 12, note: '7 not started' },
          { col: 2, title: o.courses[0], meta: '5 lessons · 15 videos', done: 15, total: 15, note: 'all drafts ready' },
          { col: 3, title: o.courses[1], meta: '3 lessons · 9 videos', done: 0, total: 9, note: 'Plans need review' },
        ],
        ai: null,
        live: { board: o.teacher, share: false, rec: true, secs: 15 * 60, mode: 'countdown', running: false, coverage: '', ended: false, att: false },
        coins: [[o.people[0][0] + ' ' + o.people[0][1], 420], [o.people[1][0] + ' ' + o.people[1][1], 365], [o.people[2][0] + ' ' + o.people[2][1], 310]],
      };
      stopTimer();
    }

    function touch(k) {
      interacted.add(k);
      if (interacted.size >= 2 && !upsellShown && window.EdubateUI) {
        upsellShown = true;
        const tryOpen = () => {
          const lead = document.getElementById('org-lead-modal');
          if (lead && lead.classList.contains('open')) { setTimeout(tryOpen, 3000); return; }
          window.EdubateUI.openModal('sandbox-upsell-modal');
        };
        setTimeout(tryOpen, 900);
      }
    }

    function toast(msg) { S.toast = msg; render(); setTimeout(() => { if (S.toast === msg) { S.toast = ''; render(); } }, 2600); }

    // ----- Shell -----
    function render() {
      const o = S.o;
      mount.innerHTML = `
      <div class="flex min-h-[40rem] gap-4 bg-[#EEF3F9] p-3 text-slate-800 sm:p-4" style="font-family: 'Source Sans 3', Manrope, system-ui, sans-serif">
        <aside class="sticky top-0 flex w-14 shrink-0 flex-col items-center gap-1 self-start rounded-2xl bg-white py-3 shadow-sm">
          <div class="mb-1 grid h-9 w-9 place-items-center rounded-lg bg-sky-500 text-sm font-extrabold text-white" title="${esc(o.name)}">E</div>
          <div class="mb-2 grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-[10px] font-bold text-slate-600">${initials(o.admin, o.admin.split(' ')[1] || 'A')}</div>
          ${NAV.map((n) => `<button type="button" data-nav="${n.id}" title="${n.label}" aria-label="${n.label}" class="grid h-10 w-10 place-items-center rounded-xl transition ${S.view === n.id ? 'bg-blue-50 text-[#1D4ED8]' : 'text-slate-500 hover:bg-slate-50'}">${icon(n.icon)}</button>`).join('')}
          <span class="my-1 h-px w-8 bg-slate-200" aria-hidden="true"></span>
          <button type="button" data-section-guide title="Section guide" aria-label="Section guide: replay the tutorial for this section" class="grid h-9 w-9 place-items-center rounded-full border border-sky-200 bg-sky-50 text-sm font-extrabold text-[#1D4ED8] transition hover:bg-sky-100">?</button>
        </aside>
        <section class="relative min-w-0 flex-1">
          ${S.toast ? `<div class="absolute right-0 top-0 z-10 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-lg" role="status">${esc(S.toast)}</div>` : ''}
          ${({ dashboard: vDash, users: vUsers, classrooms: vClassrooms, live: vLive, materials: vMaterials, admissions: vAdmissions, competitions: vComps })[S.view]()}
        </section>
      </div>
      ${S.modal === 'user' ? mUser() : ''}`;
      bind();
    }

    // ----- Dashboard -----
    function vDash() {
      const o = S.o;
      const stu = S.users.filter((u) => u.role === 'Student').length;
      return `
        <div class="flex flex-wrap items-baseline gap-3" data-g="dash-head"><h3 class="text-xl font-bold ${BLUE}">Good afternoon, ${esc(o.admin)}</h3><span class="text-sm text-slate-500">Friday, Dec 4 · 3 tasks waiting for you</span><span class="ml-auto self-center">${GUIDE_BTN}</span></div>
        <div class="mt-3 flex flex-wrap gap-2 text-xs font-semibold" data-g="dash-limits">
          ${o.teacherFull ? `<span class="rounded-full bg-red-50 px-3 py-1 text-red-600">At the limit: 10 of 10 ${esc(pl(o.teacher.toLowerCase()))}</span>` : ''}
          <span class="rounded-full bg-amber-50 px-3 py-1 text-amber-700">Near the limit: ${S.classes.length + 86} of 100 live classrooms</span>
          <span class="rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">● 4 online</span>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3" data-g="dash-kpis">
          ${[['Users', S.users.length, `${stu} ${o.learners.toLowerCase()}`, [4, 5, 5, 8, 14, 16]], ['Live classrooms', S.classes.filter((c) => TEMPLATES[c.t].live).length, `${S.classes.length} in all`, [8, 8, 9, 9, 10, 10]], ['Sessions held', 46, '61 h in rooms', [3, 9, 6, 12, 10, 14]],
             ['Attendance', '88%', 'share of offered seats taken', [10, 12, 11, 13, 14, 15]], ['Lessons completed', 214, `${stu} ${o.learners.toLowerCase()} learning`, [5, 7, 12, 9, 13, 16]], ['Assignments', 73, '61 passed', [6, 8, 7, 11, 12, 13]]]
            .map(([l, v, s, sp]) => `<div class="${CARD} flex items-end justify-between p-4"><div><div class="text-[11px] font-bold uppercase tracking-wider text-slate-500">${l}</div><div class="mt-1 text-2xl font-bold">${v}</div><div class="text-xs text-slate-500">${s}</div></div>${spark(sp)}</div>`).join('')}
        </div>
        <div class="mt-4 grid gap-3 lg:grid-cols-2">
          <div class="${CARD} p-4" data-g="dash-today"><div class="flex justify-between"><h4 class="font-bold">Today and upcoming</h4><span class="text-sm font-semibold ${BLUE}">Schedule</span></div>
            <ul class="mt-3 divide-y divide-slate-100 text-sm">${S.classes.slice(0, 3).map((c, i) => `<li class="flex items-center justify-between gap-3 py-2"><div><div class="font-semibold">${['10:00 AM', '2:00 PM', '5:30 PM'][i]} · ${esc(c.title)}</div><div class="text-xs text-slate-500">${esc(TEMPLATES[c.t].name)}</div></div>${pill('Scheduled')}</li>`).join('')}</ul></div>
          <div class="${CARD} p-4" data-g="dash-action"><h4 class="font-bold">Needs your action</h4>
            <ul class="mt-3 space-y-2 text-sm">
              <li class="flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-amber-400"></span>Assess ${esc(S.leads[0].name)} <span class="text-xs text-slate-400">· assessment call</span></li>
              <li class="flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-amber-400"></span>Approve 3 discussion posts in ${esc(S.classes[0].title)}</li>
              <li class="flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-amber-400"></span>Review AI evaluation: 22 assignments</li>
            </ul>
            <p class="mt-4 text-xs text-slate-500">Try: <button type="button" data-nav="users" class="font-semibold ${BLUE} underline">add a ${esc(o.learner.toLowerCase())}</button> · <button type="button" data-nav="classrooms" class="font-semibold ${BLUE} underline">create a classroom</button> · <button type="button" data-nav="materials" class="font-semibold ${BLUE} underline">draft a course with AI</button></p>
          </div>
        </div>`;
    }

    // ----- Users -----
    function vUsers() {
      const o = S.o;
      const count = (r) => S.users.filter((u) => u.role === r).length;
      return `
        ${header('Users', `Manage roles and access for ${esc(pl(o.teacher.toLowerCase()))} and ${esc(o.learners.toLowerCase())}.`,
          `<button type="button" class="${BTN2}" data-g="users-export" data-toast="Export prepared (sample)">Export</button><button type="button" class="${BTN}" data-open-user>+ Create New User</button><button type="button" class="${BTN2}" data-g="users-bulk" data-toast="Bulk import opens a CSV upload in the real portal">Bulk ${esc(o.learners)}</button>`)}
        ${kpis([['All users', S.users.length], [pl(o.teacher), count('Teacher')], [o.learners, count('Student')], ['Moderators', count('Moderator')]])}
        <div class="${CARD} mt-4 overflow-x-auto">
          <div class="flex flex-wrap gap-2 border-b border-slate-100 p-3" data-g="users-filters"><input class="${INPUT} max-w-xs" placeholder="Name, username, email or mobile…" aria-label="Search users" /><select class="${INPUT} max-w-[11rem]" aria-label="Institute"><option>All institutes</option>${o.institutes.map((i) => `<option>${esc(i)}</option>`).join('')}</select><select class="${INPUT} max-w-[11rem]" aria-label="${esc(o.level)}"><option>All ${esc(pl(o.level.toLowerCase()))}</option></select></div>
          <table class="w-full min-w-[40rem] text-left text-sm" data-g="users-table">
            <thead><tr class="text-[11px] uppercase tracking-wider text-slate-500"><th class="px-4 py-2">User</th><th class="px-4 py-2">Role</th><th class="px-4 py-2">Username</th><th class="px-4 py-2">Created</th><th class="px-4 py-2">Onboarding</th></tr></thead>
            <tbody class="divide-y divide-slate-100">${S.users.map((u) => `
              <tr${u.isNew ? ' class="bg-blue-50/60"' : ''}><td class="px-4 py-2.5"><div class="flex items-center gap-3"><span class="grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-[11px] font-bold text-slate-600">${initials(u.f, u.l)}</span><div><div class="font-semibold">${esc(u.f)} ${esc(u.l)}</div><div class="text-xs text-slate-500">${[u.level, u.inst, u.parent ? 'Parent: ' + u.parent : ''].filter(Boolean).map(esc).join(' | ')}</div></div></div></td>
              <td class="px-4 py-2.5">${esc(u.role === 'Student' ? o.learner : u.role === 'Teacher' ? o.teacher : u.role)}</td><td class="px-4 py-2.5 text-slate-600">${esc(uname(u.f, u.l))}</td><td class="px-4 py-2.5 text-slate-600">${esc(u.created)}</td><td class="px-4 py-2.5">${pill(u.onboarding)}</td></tr>`).join('')}
            </tbody></table>
        </div>`;
    }

    function mUser() {
      const o = S.o;
      const m = S.userForm;
      const label = (r) => (r === 'Student' ? o.learner : r === 'Teacher' ? o.teacher : r);
      const needsLevel = m.role === 'Student';
      return `
      <div class="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/40 p-4" data-user-backdrop>
        <form class="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-xl bg-white shadow-2xl" id="sbx-user-form" novalidate>
          <div class="flex items-start justify-between border-b border-slate-100 px-5 py-3"><div><h4 class="font-bold">Create user</h4><p class="text-sm text-slate-500">Add a new member to the platform.</p></div><button type="button" data-close-user class="rounded p-1 text-xl leading-none text-slate-400 hover:text-slate-700" aria-label="Close">&times;</button></div>
          <div class="grid gap-4 p-5 md:grid-cols-2">
            <fieldset class="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <legend class="px-1 text-sm font-bold">Role &amp; Access</legend>
              <p class="text-xs font-semibold text-slate-600">Account Type *</p>
              <div class="mt-2 grid grid-cols-3 gap-2">${ACCOUNT_TYPES.map((r) => {
                const full = r === 'Teacher' && o.teacherFull;
                return `<button type="button" data-role="${r}" ${full ? 'disabled title="Seats are full"' : ''} class="relative rounded-lg border px-2 py-3 text-center text-xs font-semibold ${m.role === r ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'} ${full ? 'cursor-not-allowed opacity-60' : ''}">${full ? '<span class="absolute right-1.5 top-1 text-[9px] font-bold text-red-600">FULL</span>' : ''}${esc(label(r))}</button>`;
              }).join('')}</div>
              <div class="mt-3 flex justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600"><span>${esc(label(m.role))} seats</span><span class="font-semibold">${m.role === 'Student' ? 'No seat limit' : '4 / 10 used'}</span></div>
              <div class="mt-3 grid grid-cols-2 gap-3">
                <label class="text-xs font-semibold text-slate-600">Institute *<select name="inst" class="${INPUT} mt-1"><option value="">Select Institute</option>${o.institutes.map((i) => `<option ${m.inst === i ? 'selected' : ''}>${esc(i)}</option>`).join('')}</select></label>
                ${needsLevel ? `<label class="text-xs font-semibold text-slate-600">${esc(o.level)} *<select name="level" class="${INPUT} mt-1"><option value="">Select ${esc(o.level.toLowerCase())}</option>${o.levels.map((l) => `<option ${m.level === l ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>` : '<div></div>'}
              </div>
              <label class="mt-3 block text-xs font-semibold text-slate-600">Temporary Password<input type="password" name="pw" class="${INPUT} mt-1" placeholder="Optional" autocomplete="new-password" /></label>
            </fieldset>
            <fieldset class="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
              <legend class="px-1 text-sm font-bold">Identity &amp; Contact</legend>
              <div class="grid grid-cols-2 gap-3">
                <label class="text-xs font-semibold text-slate-600">First Name *<input name="f" maxlength="40" value="${esc(m.f)}" class="${INPUT} mt-1" placeholder="e.g. John" /></label>
                <label class="text-xs font-semibold text-slate-600">Last Name *<input name="l" maxlength="40" value="${esc(m.l)}" class="${INPUT} mt-1" placeholder="e.g. Doe" /></label>
                <label class="text-xs font-semibold text-slate-600">Date of Birth *<input type="date" name="dob" value="${esc(m.dob)}" class="${INPUT} mt-1" /></label>
                <label class="text-xs font-semibold text-slate-600">Gender *<select name="g" class="${INPUT} mt-1">${['MALE', 'FEMALE', 'OTHER'].map((g) => `<option ${m.g === g ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
                ${o.parent && m.role === 'Student' ? `<label class="col-span-2 text-xs font-semibold text-slate-600">Parent Name<input name="parent" maxlength="60" value="${esc(m.parent)}" class="${INPUT} mt-1" placeholder="Optional" /></label>` : ''}
              </div>
            </fieldset>
          </div>
          ${m.err ? `<p class="px-5 text-sm font-semibold text-red-600" role="alert">${esc(m.err)}</p>` : ''}
          <div class="flex justify-end gap-2 border-t border-slate-100 px-5 py-3"><button type="button" data-close-user class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">Cancel</button><button type="submit" class="${BTN}">Create User</button></div>
        </form>
      </div>`;
    }

    // ----- Classrooms -----
    function vClassrooms() {
      if (S.wizard) return vWizard();
      const o = S.o;
      const avg = Math.round(S.classes.reduce((a, c) => a + c.prog, 0) / S.classes.length);
      return `
        ${header('Classrooms', 'Manage classroom cohorts, staffing, schedules and course delivery.', `<button type="button" class="${BTN}" data-new-class>+ Create Classroom</button>`)}
        ${kpis([['Classrooms', S.classes.length], ['Live', S.classes.filter((c) => TEMPLATES[c.t].live).length], ['Behind plan', 1], [o.learners, S.classes.reduce((a, c) => a + c.n, 0)], ['Avg progress', avg + '%'], ['Templates', 6]])}
        <div class="${CARD} mt-4 overflow-x-auto">
          <table class="w-full min-w-[40rem] text-left text-sm" data-g="class-table">
            <thead><tr class="text-[11px] uppercase tracking-wider text-slate-500"><th class="px-4 py-2">Progress</th><th class="px-4 py-2">Classroom · Course</th><th class="px-4 py-2">${esc(o.learners)}</th><th class="px-4 py-2">Starts</th><th class="px-4 py-2">Status</th></tr></thead>
            <tbody class="divide-y divide-slate-100">${S.classes.map((c) => `<tr${c.isNew ? ' class="bg-blue-50/60"' : ''}><td class="px-4 py-2">${ring(c.prog)}</td><td class="px-4 py-2"><div class="font-semibold">${esc(c.title)}</div><div class="text-xs text-slate-500">${esc(TEMPLATES[c.t].name)} · ${esc(c.course)}</div></td><td class="px-4 py-2 font-semibold ${BLUE}">${c.n}</td><td class="px-4 py-2 text-slate-600">${esc(c.starts)}</td><td class="px-4 py-2">${pill(c.status)}</td></tr>`).join('')}</tbody>
          </table>
        </div>`;
    }

    const STEPS = [['Template', 'Delivery flow'], ['Classroom', 'Name, institute, course'], ['Schedule', 'Sessions, release, video'], ['People', 'Teacher, moderator, students'], ['Review', 'Confirm and create']];

    function stepValid(w, i) {
      const t = TEMPLATES[w.t];
      if (i === 0) return w.t !== null;
      if (i === 1) return w.inst && w.name.trim() && w.course;
      if (i === 2) return t.live ? w.date && w.time && w.sessions > 0 : true;
      if (i === 3) return (t.teacher === 'required' || t.teacher === 'host' ? !!w.teacher : true) && (t.moderator === 'required' ? !!w.moderator : true);
      return true;
    }

    function vWizard() {
      const o = S.o; const w = S.wizard; const t = w.t !== null ? TEMPLATES[w.t] : null;
      const step = w.step;
      const staff = (role) => S.users.filter((u) => u.role === role).map((u) => `${u.f} ${u.l}`);
      let body = '';
      if (step === 0) {
        body = `<p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">Template</p><h4 class="mt-1 font-bold">Choose classroom flow</h4>
          <div class="mt-3 grid gap-3 md:grid-cols-3">${TEMPLATES.map((x, i) => `<button type="button" data-tpl="${i}" class="rounded-xl border p-4 text-left transition ${w.t === i ? 'border-[#1D4ED8] bg-blue-50/50 ring-1 ring-[#1D4ED8]' : 'border-slate-200 bg-white hover:border-slate-300'}"><div class="font-bold">${x.name}</div><div class="mt-1 text-xs leading-relaxed text-slate-500">${x.desc}</div></button>`).join('')}</div>
          ${t ? `<div class="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">${PROPS.map(([k, l]) => `<div class="rounded-lg bg-slate-50 px-3 py-2"><div class="text-[10px] font-bold uppercase tracking-wider text-slate-500">${l}</div><div class="text-sm font-semibold">${t[k]}</div></div>`).join('')}</div>` : ''}`;
      } else if (step === 1) {
        body = `<p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">Classroom</p><h4 class="mt-1 font-bold">Name, institute, and course</h4>
          <div class="mt-3 grid gap-3 md:grid-cols-3">
            <label class="${LBL}">Institute<select data-w="inst" class="${INPUT} mt-1 normal-case tracking-normal"><option value="">Select</option>${o.institutes.map((i) => `<option ${w.inst === i ? 'selected' : ''}>${esc(i)}</option>`).join('')}</select></label>
            <label class="${LBL}">Classroom name<input data-w="name" maxlength="60" value="${esc(w.name)}" placeholder="Batch name" class="${INPUT} mt-1 normal-case tracking-normal" /></label>
            <label class="${LBL}">Published course<select data-w="course" class="${INPUT} mt-1 normal-case tracking-normal"><option value="">Select</option>${o.courses.map((c) => `<option ${w.course === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
            <label class="${LBL}">Course certificate template<select class="${INPUT} mt-1 normal-case tracking-normal"><option>${esc(o.name)} completion certificate (default)</option></select></label>
          </div><p class="mt-2 text-xs text-slate-500">${esc(o.learners)} who complete the course get this certificate.</p>`;
      } else if (step === 2) {
        body = `<p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">Schedule</p><h4 class="mt-1 font-bold">Sessions, release, video</h4>
          ${t.live ? `<div class="mt-3 grid gap-3 md:grid-cols-3">
            <label class="${LBL}">First session<input type="date" data-w="date" value="${esc(w.date)}" class="${INPUT} mt-1" /></label>
            <label class="${LBL}">Time<input type="time" data-w="time" value="${esc(w.time)}" class="${INPUT} mt-1" /></label>
            <label class="${LBL}">${t.webinar ? 'Sessions' : 'Number of sessions'}<input type="number" min="1" max="${t.webinar ? 1 : 120}" data-w="sessions" value="${w.sessions}" ${t.webinar ? 'readonly' : ''} class="${INPUT} mt-1" /></label>
          </div>` : `<p class="mt-3 text-sm text-slate-600">No live class operations for this template.</p>`}
          <div class="mt-3 grid grid-cols-2 gap-2 md:grid-cols-3"><div class="rounded-lg bg-slate-50 px-3 py-2"><div class="text-[10px] font-bold uppercase text-slate-500">Release</div><div class="text-sm font-semibold">${t.release}</div></div><div class="rounded-lg bg-slate-50 px-3 py-2"><div class="text-[10px] font-bold uppercase text-slate-500">Video</div><div class="text-sm font-semibold">${t.video}</div></div><div class="rounded-lg bg-slate-50 px-3 py-2"><div class="text-[10px] font-bold uppercase text-slate-500">Schedule</div><div class="text-sm font-semibold">${t.schedule}</div></div></div>`;
      } else if (step === 3) {
        const stu = S.users.filter((u) => u.role === 'Student');
        body = `<p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">People</p><h4 class="mt-1 font-bold">${esc(o.teacher)}, moderator, ${esc(o.learners.toLowerCase())}</h4>
          <div class="mt-3 grid gap-3 md:grid-cols-2">
            ${t.teacher !== 'none' ? `<label class="${LBL}">${t.teacher === 'host' ? 'Host' : esc(o.teacher)} ${t.teacher === 'optional' ? '(optional)' : ''}<select data-w="teacher" class="${INPUT} mt-1 normal-case tracking-normal"><option value="">Select</option>${staff('Teacher').concat(t.teacher === 'host' ? staff('Moderator') : []).map((n) => `<option ${w.teacher === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
            ${t.moderator !== 'none' ? `<label class="${LBL}">Moderator<select data-w="moderator" class="${INPUT} mt-1 normal-case tracking-normal"><option value="">Select</option>${staff('Moderator').map((n) => `<option ${w.moderator === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>` : ''}
          </div>
          ${t.teacher === 'none' && t.moderator === 'none' ? '<p class="mt-3 text-sm text-slate-600">No staff needed for self-paced templates.</p>' : ''}
          <p class="mt-4 text-xs font-bold uppercase tracking-wider text-slate-500">${t.webinar ? 'Participants register through the webinar link' : `Enroll ${esc(o.learners.toLowerCase())}`}</p>
          ${t.webinar ? '' : `<div class="mt-2 grid gap-2 sm:grid-cols-2">${stu.map((u, i) => `<label class="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"><input type="checkbox" data-stu="${i}" ${w.students.includes(i) ? 'checked' : ''} ${t.single && !w.students.includes(i) && w.students.length ? 'disabled' : ''} /> ${esc(u.f)} ${esc(u.l)} <span class="ml-auto text-xs text-slate-400">${esc(u.level)}</span></label>`).join('')}</div>`}`;
      } else {
        const rows = [['Template', t.name], ['Institute', w.inst], ['Classroom', w.name], ['Course', w.course], ['Schedule', t.live ? `${w.sessions} session(s) from ${w.date} at ${w.time}` : t.schedule], [esc(o.teacher), w.teacher || '—'], ['Moderator', w.moderator || '—'], [o.learners, t.webinar ? 'Open registration' : String(w.students.length)]];
        body = `<p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">Review</p><h4 class="mt-1 font-bold">Confirm and create</h4>
          <dl class="mt-3 grid gap-2 sm:grid-cols-2">${rows.map(([k, v]) => `<div class="rounded-lg bg-slate-50 px-3 py-2"><dt class="text-[10px] font-bold uppercase text-slate-500">${k}</dt><dd class="text-sm font-semibold">${esc(v)}</dd></div>`).join('')}</dl>`;
      }
      const ok = stepValid(w, step);
      return `
        <div class="flex flex-wrap items-start justify-between gap-3"><div class="flex items-start gap-3"><button type="button" data-wiz-exit class="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white" aria-label="Back">‹</button><div><h3 class="text-xl font-bold ${BLUE}">Classrooms · Setup</h3><p class="text-sm text-slate-600">Pick a delivery template, then set the classroom, schedule and people. Nothing is created until the review step.</p></div></div>
          <button type="button" data-wiz-create class="${BTN}" ${step === 4 ? '' : 'disabled'}>Create Classroom</button></div>
        <ol class="mt-4 grid grid-cols-5 gap-2" data-g="wiz-steps">${STEPS.map(([a, b], i) => `<li class="flex items-center gap-2 rounded-xl border px-3 py-2 ${i === step ? 'border-[#1D4ED8] bg-white' : 'border-transparent'}"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-[#1D4ED8] text-white' : 'border border-slate-300 text-slate-500'}">${i < step ? '✓' : i + 1}</span><span class="hidden min-w-0 md:block"><span class="block text-sm font-semibold">${a}</span><span class="block truncate text-[11px] text-slate-500">${b}</span></span></li>`).join('')}</ol>
        <div class="${CARD} mt-3 p-5" data-g="wiz-body">
          <div class="mb-4 flex flex-wrap gap-6 border-b border-slate-100 pb-3 text-xs text-slate-600"><span>Classroom <strong>${S.classes.length} of 100 used</strong></span><span>Class operation <strong>${143 + S.classes.length} of 1000 used</strong></span></div>
          ${body}
          <div class="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm"><span class="text-slate-500">Step ${step + 1} of 5</span>
            <div class="flex gap-2">${step > 0 ? `<button type="button" data-wiz-prev class="rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold">Previous</button>` : ''}${step < 4 ? `<button type="button" data-wiz-next class="${BTN}" ${ok ? '' : 'disabled'}>Next: ${STEPS[step + 1][0]}</button>` : ''}</div></div>
        </div>`;
    }

    // ----- Live room (from the product brief; live rooms were not opened during read-only exploration) -----
    function stopTimer() { if (timer) clearInterval(timer); timer = null; if (S) S.live.running = false; }
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    function vLive() {
      const o = S.o; const L = S.live; const c = S.classes.find((x) => TEMPLATES[x.t].live) || S.classes[0];
      if (L.ended) return `${header('Class ended', esc(c.title))}
        <div class="mt-4 grid gap-3 sm:grid-cols-3">${[['Attendance', '29 / 32', 'saved automatically'], ['Recording', L.rec ? 'Saved' : 'Off', L.rec ? 'cloud recording ready' : 'recording paused'], ['Coverage', L.coverage || 'Not specified', 'logged at class end']].map(([a, b, d]) => `<div class="${CARD} p-4"><div class="text-[11px] font-bold uppercase text-slate-500">${a}</div><div class="mt-1 text-lg font-bold">${esc(b)}</div><div class="text-xs text-slate-500">${d}</div></div>`).join('')}</div>
        <button type="button" data-live="restart" class="${BTN2} mt-4">Start another class</button>`;
      return `${header('Live room', `${esc(c.title)} · ${esc(o.teacher)} + Moderator · in the browser, no extra software`, `<span data-g="live-rec" class="rounded-full px-3 py-1.5 text-xs font-bold ${L.rec ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'}">${L.rec ? '● Cloud recording' : 'Recording paused'}</span>`)}
        <div class="mt-4 grid gap-3 lg:grid-cols-3">
          <div class="rounded-xl bg-slate-900 p-3 lg:col-span-2" data-g="live-board">
            <div class="relative grid h-56 place-items-center rounded-lg bg-white">
              <span class="absolute left-3 top-2 text-[10px] font-bold uppercase tracking-wider text-[#1D4ED8]">${L.share ? 'Screen share' : 'Whiteboard'}</span>
              ${L.share ? `<p class="text-sm font-semibold">Sharing: “${esc(c.course)} — slides 4 to 9”</p>` : `<div class="text-center"><svg viewBox="0 0 220 80" class="mx-auto h-24 w-64" aria-hidden="true"><path d="M10 60 C50 10, 90 10, 120 45 S190 70, 210 20" fill="none" stroke="#0EA5E9" stroke-width="3"/><circle cx="120" cy="45" r="5" fill="#FACC15"/></svg><p class="text-xs text-slate-600">Board held by <strong>${esc(L.board)}</strong></p></div>`}
            </div>
            <div class="mt-3 flex flex-wrap justify-center gap-2 text-xs font-semibold" data-g="live-controls">
              <button type="button" data-live="board" class="rounded-lg bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-700">${L.board === o.teacher ? `Hand board to ${esc(o.people[0][0])}` : 'Take board back'}</button>
              <button type="button" data-live="share" class="rounded-lg bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-700">${L.share ? 'Stop sharing' : 'Share screen'}</button>
              <button type="button" data-live="rec" class="rounded-lg bg-slate-800 px-3 py-1.5 text-white hover:bg-slate-700">${L.rec ? 'Pause recording' : 'Resume recording'}</button>
              <button type="button" data-live="att" class="rounded-lg bg-[#FACC15] px-3 py-1.5 text-slate-900">${L.att ? 'Attendance saved ✓' : 'Save attendance'}</button>
            </div>
          </div>
          <div class="space-y-3">
            <div class="${CARD} p-4" data-g="live-timer"><div class="flex justify-between text-xs font-bold uppercase text-slate-500">Class timer<button type="button" data-live="mode" class="normal-case ${BLUE}">${L.mode === 'countdown' ? 'Countdown' : 'Stopwatch'} ⇄</button></div>
              <div id="sbx-timer" class="mt-1 font-mono text-3xl font-bold">${fmt(L.secs)}</div>
              <div class="mt-2 flex gap-2"><button type="button" data-live="timer" class="${BTN} !px-3 !py-1">${L.running ? 'Pause' : 'Start'}</button><button type="button" data-live="treset" class="rounded-lg border border-slate-300 px-3 py-1 text-sm font-semibold">Reset</button></div></div>
            <div class="${CARD} p-4 text-sm" data-g="live-end"><p class="text-slate-600">People <strong>29 / 32</strong> · Chat <strong>6</strong> new</p>
              <label class="mt-3 block text-xs font-bold uppercase text-slate-500">Coverage at class end<input id="sbx-coverage" maxlength="80" value="${esc(L.coverage)}" placeholder="e.g. Chapter 4, sections 4.1–4.3" class="${INPUT} mt-1 normal-case" /></label>
              <button type="button" data-live="end" class="mt-3 w-full rounded-lg bg-slate-900 px-3 py-2 font-semibold text-white">End class &amp; log coverage</button></div>
          </div>
        </div>`;
    }

    // ----- AI course materials -----
    function vMaterials() {
      const o = S.o;
      if (S.ai) return vAIForm();
      const cols = [['Needs attention', 'border-red-500', 'text-red-600'], ['In progress', 'border-[#1D4ED8]', BLUE], ['Ready to review', 'border-emerald-600', 'text-emerald-700'], ['Blueprint saved', 'border-slate-400', 'text-slate-600']];
      return `${header('Material generation', 'Saved course blueprints. Open a course to generate, review and publish its videos.', `<button type="button" class="${BTN}" data-ai-new>✦ Generate course materials</button>`)}
        ${kpis([['Courses', S.boards.length], ['Lessons', S.boards.reduce((a, b) => a + parseInt(b.meta, 10), 0)], ['Planned videos', S.boards.reduce((a, b) => a + b.total, 0)]])}
        <div class="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4" data-g="ai-board">${cols.map(([name, bc, tc], ci) => `
          <div class="rounded-xl border border-slate-200 bg-white/70 p-2"><div class="flex justify-between border-b-2 ${bc} px-2 pb-2 text-sm font-bold"><span>${name}</span><span class="${tc}">${S.boards.filter((b) => b.col === ci).length}</span></div>
            <div class="mt-2 space-y-2">${S.boards.filter((b) => b.col === ci).map((b) => `<div class="rounded-lg border-l-4 ${bc} bg-white p-3 shadow-sm${b.isNew ? ' ring-2 ring-[#FACC15]' : ''}"><div class="truncate text-sm font-bold">${esc(b.title)}</div><div class="text-xs text-slate-500">${esc(b.meta)}</div><div class="mt-2 h-1.5 rounded bg-slate-100"><div class="h-1.5 rounded bg-[#1D4ED8]" style="width:${Math.round((b.done / b.total) * 100)}%"></div></div><div class="mt-1 flex justify-between text-[11px] text-slate-500"><span>${esc(b.note)}</span><span class="font-semibold">${b.done} / ${b.total}</span></div></div>`).join('') || '<p class="px-2 py-3 text-xs text-slate-400">Nothing here</p>'}</div></div>`).join('')}</div>
        <p class="mt-3 text-xs text-slate-500" data-g="ai-note">Every AI draft is reviewed by your ${esc(pl(o.teacher.toLowerCase()))} or Content Manager before ${esc(o.learners.toLowerCase())} see it.</p>`;
    }

    function vAIForm() {
      const o = S.o; const a = S.ai;
      const steps = [['Course details', 'What to teach, to whom, and how'], ['Review blueprint', 'Check the lessons and videos AI planned'], ['Generate videos', 'Start, review and publish the videos']];
      let body = '';
      if (a.step === 0) {
        body = `<div class="grid gap-4 md:grid-cols-2">
          <div class="space-y-3"><p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">What to teach</p>
            <label class="${LBL}">Course topic *<input data-ai="topic" maxlength="80" value="${esc(a.topic)}" placeholder="Topic or skills to teach" class="${INPUT} mt-1 normal-case tracking-normal" /></label>
            <div class="grid grid-cols-2 gap-3"><label class="${LBL}">Subject *<input data-ai="subject" maxlength="40" value="${esc(a.subject)}" placeholder="e.g. Science, Commerce" class="${INPUT} mt-1 normal-case tracking-normal" /></label>
              <label class="${LBL}">${esc(pl(o.level))} *<select data-ai="level" class="${INPUT} mt-1 normal-case tracking-normal"><option value="">Select</option>${o.levels.map((l) => `<option ${a.level === l ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label></div>
            <label class="${LBL}">Target audience *<input data-ai="audience" maxlength="80" value="${esc(a.audience)}" placeholder="Age or ${esc(o.level.toLowerCase())} and prior experience" class="${INPUT} mt-1 normal-case tracking-normal" /></label>
            <label class="${LBL}">What learners will be able to do *<input data-ai="outcome" maxlength="120" value="${esc(a.outcome)}" placeholder="Observable skills the course will teach and assess" class="${INPUT} mt-1 normal-case tracking-normal" /></label>
          </div>
          <div class="space-y-3"><p class="text-[11px] font-bold uppercase tracking-wider ${BLUE}">How it is made</p>
            <div class="grid grid-cols-2 gap-3"><label class="${LBL}">Language<select class="${INPUT} mt-1 normal-case tracking-normal"><option>English (India)</option><option>Hindi</option></select></label><label class="${LBL}">Difficulty<select class="${INPUT} mt-1 normal-case tracking-normal"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div>
            <div class="grid grid-cols-3 gap-3"><label class="${LBL}">Lessons<input type="number" min="1" max="12" data-ai="lessons" value="${a.lessons}" class="${INPUT} mt-1" /></label><label class="${LBL}">Videos / lesson<input type="number" min="1" max="6" data-ai="vpl" value="${a.vpl}" class="${INPUT} mt-1" /></label><label class="${LBL}">Video length<select class="${INPUT} mt-1 normal-case tracking-normal"><option>4 minutes</option><option>6 minutes</option></select></label></div>
            <div class="grid grid-cols-2 gap-3"><label class="${LBL}">Narration voice<select class="${INPUT} mt-1 normal-case tracking-normal"><option>Female (default)</option><option>Male</option></select></label><label class="${LBL}">Slide design<select class="${INPUT} mt-1 normal-case tracking-normal"><option>Organization slide design</option></select></label></div>
            <p class="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">${a.lessons * a.vpl} videos · ${a.lessons * a.vpl * 4} min. AI prepares prior knowledge, progression, a running example and scope, then plans the videos for your review.</p>
          </div></div>`;
      } else if (a.step === 1) {
        body = `<p class="text-sm text-slate-600">AI planned <strong>${a.lessons} lessons</strong> and <strong>${a.lessons * a.vpl} videos</strong> for “${esc(a.topic)}”. Edit anything before generating.</p>
          <ol class="mt-3 space-y-2">${Array.from({ length: a.lessons }, (_, i) => `<li class="rounded-lg border border-slate-200 bg-white p-3"><div class="font-semibold">Lesson ${i + 1} · ${['Foundations', 'Key ideas in practice', 'Worked examples', 'Applying it', 'Review & assessment', 'Project'][i % 6]}</div><div class="mt-1 text-xs text-slate-500">${Array.from({ length: a.vpl }, (_, j) => `Video ${j + 1}`).join(' · ')} · Written assignment after each video</div></li>`).join('')}</ol>`;
      } else {
        const pct = Math.min(100, a.gen);
        body = `<p class="text-sm text-slate-600">Generating narrated, branded videos with in-video checkpoints…</p>
          <div class="mt-3 h-2 rounded bg-slate-100"><div class="h-2 rounded bg-[#1D4ED8] transition-all" style="width:${pct}%"></div></div>
          <p class="mt-2 text-xs text-slate-500">${Math.round((pct / 100) * a.lessons * a.vpl)} / ${a.lessons * a.vpl} drafts ready${pct >= 100 ? ' — sent to review' : ''}</p>`;
      }
      const valid = a.step !== 0 || (a.topic.trim() && a.subject.trim() && a.level && a.audience.trim() && a.outcome.trim());
      return `<div class="flex items-start gap-3"><button type="button" data-ai-exit class="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 bg-white" aria-label="Back">‹</button><div><h3 class="text-xl font-bold ${BLUE}">Course materials</h3><p class="text-sm text-slate-600">Describe the course or upload reference documents; AI plans the lessons and videos for you to review.</p></div></div>
        <ol class="mt-4 grid grid-cols-3 gap-2" data-g="ai-steps">${steps.map(([s, d], i) => `<li class="flex items-center gap-2 rounded-xl border px-3 py-2 ${i === a.step ? 'border-[#1D4ED8] bg-white' : 'border-transparent'}"><span class="grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${i < a.step ? 'bg-emerald-500 text-white' : i === a.step ? 'bg-[#1D4ED8] text-white' : 'border border-slate-300 text-slate-500'}">${i < a.step ? '✓' : i + 1}</span><span class="hidden md:block"><span class="block text-sm font-semibold">${s}</span><span class="block text-[11px] text-slate-500">${d}</span></span></li>`).join('')}</ol>
        <div class="${CARD} mt-3 p-5" data-g="ai-body">${body}
          <div class="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-4">${a.step === 0 ? `<button type="button" data-ai-next class="${BTN}" ${valid ? '' : 'disabled'}>Generate blueprint</button>` : a.step === 1 ? `<button type="button" data-ai-next class="${BTN}">Generate videos</button>` : `<button type="button" data-ai-done class="${BTN}" ${a.gen >= 100 ? '' : 'disabled'}>Open materials board</button>`}</div></div>`;
    }

    // ----- Admissions -----
    function vAdmissions() {
      const o = S.o;
      const count = (i) => S.leads.filter((l) => l.stage === i).length;
      const actions = ['Verify contact →', 'Mark fee received →', 'Complete assessment →'];
      return `${header('Admissions', 'Everyone who started registering through a classroom’s portal link, from first visit to enrolment.', `<button type="button" class="${BTN2}" data-g="adm-export" data-toast="CSV export prepared (sample)">Export CSV</button>`)}
        ${kpis([['All leads', S.leads.length], ['New', count(0)], ['Awaiting payment', count(1)], ['Paid · Assessment', count(2)], ['Enrolled', count(3)]])}
        <form id="sbx-lead-form" class="mt-4 flex flex-wrap gap-2" novalidate><input name="n" maxlength="50" placeholder="New enquiry — name" class="${INPUT} max-w-xs" aria-label="Enquiry name" /><select name="c" class="${INPUT} max-w-xs" aria-label="Classroom">${S.classes.map((c) => `<option>${esc(c.title)}</option>`).join('')}</select><button class="${BTN}">Add enquiry</button></form>
        <div class="${CARD} mt-3 overflow-x-auto"><table class="w-full min-w-[38rem] text-left text-sm" data-g="adm-table"><thead><tr class="text-[11px] uppercase tracking-wider text-slate-500"><th class="px-4 py-2">Lead</th><th class="px-4 py-2">Classroom</th><th class="px-4 py-2">Stage</th><th class="px-4 py-2">Source</th><th class="px-4 py-2">Next step</th></tr></thead>
          <tbody class="divide-y divide-slate-100">${S.leads.map((l, i) => `<tr${l.isNew ? ' class="bg-blue-50/60"' : ''}><td class="px-4 py-2.5 font-semibold">${esc(l.name)}</td><td class="px-4 py-2.5 text-slate-600">${esc(l.cls)}</td><td class="px-4 py-2.5">${pill(l.stage === 2 ? 'Assessment' : LEAD_STAGES[l.stage])}</td><td class="px-4 py-2.5 text-slate-600">direct</td><td class="px-4 py-2.5">${l.stage < 3 ? `<button type="button" data-lead="${i}" class="text-sm font-semibold ${BLUE} hover:underline">${actions[l.stage]}</button>` : '<span class="text-sm font-semibold text-emerald-700">Enrolled ✓</span>'}</td></tr>`).join('')}</tbody></table></div>
        <p class="mt-2 text-xs text-slate-500">Each lead moves from enquiry to enrolment in one place, with the next step for your team on every row.</p>`;
    }

    // ----- Competitions & EduCoins -----
    function vComps() {
      const o = S.o;
      return `${header('Competitions', 'Create, publish and monitor quiz competitions.')}
        <div class="mt-4 grid gap-3 lg:grid-cols-3">
          <div class="${CARD} p-4 lg:col-span-2" data-g="comp-card"><div class="flex items-center justify-between">${pill('Live')}<span class="text-xs text-slate-500">Ends Dec 21, 2026</span></div>
            <h4 class="mt-2 text-lg font-bold">${esc(o.comp)}</h4><p class="text-sm text-slate-600">15 questions · 20 min · 150 EduCoins</p>
            <p class="mt-3 text-xs text-slate-500">Questions drawn from the AI question bank, with explanations shown after submission. Winners get a verifiable certificate.</p></div>
          <div class="${CARD} p-4" data-g="comp-board"><h4 class="text-xs font-bold uppercase tracking-wider text-slate-500">Live leaderboard · EduCoins</h4>
            <ol class="mt-2 space-y-1.5 text-sm">${[...S.coins].sort((a, b) => b[1] - a[1]).map(([n, c], i) => `<li class="flex justify-between"><span>${i + 1}. ${esc(n)}</span><strong>${c}</strong></li>`).join('')}</ol>
            <button type="button" data-award class="${BTN} mt-3 w-full justify-center">Award 50 EduCoins to ${esc(S.coins[2][0].split(' ')[0])}</button></div>
        </div>`;
    }

    // ----- Events -----
    function bind() {
      const $ = (sel) => mount.querySelector(sel);
      const $$ = (sel) => mount.querySelectorAll(sel);
      $$('[data-nav]').forEach((b) => b.addEventListener('click', () => { S.view = b.dataset.nav; S.wizard = null; S.ai = S.ai && S.ai.step === 2 && S.ai.gen < 100 ? S.ai : null; render(); }));
      $$('[data-toast]').forEach((b) => b.addEventListener('click', () => toast(b.dataset.toast)));

      // Users
      const openUser = $('[data-open-user]');
      if (openUser) openUser.addEventListener('click', () => { S.userForm = { role: 'Student', inst: '', level: '', f: '', l: '', dob: '', g: 'MALE', parent: '', err: '' }; S.modal = 'user'; render(); });
      const uf = $('#sbx-user-form');
      if (uf) {
        const sync = () => { const fd = new FormData(uf); ['inst', 'level', 'f', 'l', 'dob', 'g', 'parent'].forEach((k) => { if (fd.has(k)) S.userForm[k] = String(fd.get(k)); }); };
        $$('[data-role]').forEach((b) => b.addEventListener('click', () => { sync(); S.userForm.role = b.dataset.role; S.userForm.err = ''; render(); }));
        $$('[data-close-user]').forEach((b) => b.addEventListener('click', () => { S.modal = null; render(); }));
        $('[data-user-backdrop]').addEventListener('click', (e) => { if (e.target.hasAttribute('data-user-backdrop')) { S.modal = null; render(); } });
        uf.addEventListener('submit', (e) => {
          e.preventDefault(); sync();
          const m = S.userForm;
          const miss = [!m.inst && 'Institute', m.role === 'Student' && !m.level && S.o.level, !m.f.trim() && 'First Name', !m.l.trim() && 'Last Name', !m.dob && 'Date of Birth'].filter(Boolean);
          if (miss.length) { m.err = `Please fill in: ${miss.join(', ')}.`; render(); return; }
          S.users.forEach((u) => { u.isNew = false; });
          S.users.unshift({ f: m.f.trim(), l: m.l.trim(), role: m.role, level: m.role === 'Student' ? m.level : '', inst: m.inst, parent: m.parent.trim(), created: 'Dec 4, 2026', onboarding: 'Onboarding pending', isNew: true });
          S.modal = null; touch('users');
          toast(`${m.role === 'Student' ? S.o.learner : m.role} created — onboarding invite ready`);
        });
      }

      // Classroom wizard
      const nc = $('[data-new-class]');
      if (nc) nc.addEventListener('click', () => { S.wizard = { step: 0, t: S.o.defaultTemplate, inst: '', name: '', course: '', date: '2026-12-08', time: '10:00', sessions: 12, teacher: '', moderator: '', students: [] }; render(); });
      if (S.wizard) {
        const w = S.wizard;
        $$('[data-tpl]').forEach((b) => b.addEventListener('click', () => { w.t = Number(b.dataset.tpl); w.teacher = ''; w.moderator = ''; w.students = []; if (TEMPLATES[w.t].webinar) w.sessions = 1; render(); }));
        $$('[data-w]').forEach((el) => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
          const k = el.dataset.w; w[k] = k === 'sessions' ? Math.max(1, Number(el.value) || 1) : el.value;
          const next = $('[data-wiz-next]'); if (next) next.disabled = !stepValid(w, w.step);
          if (el.tagName === 'SELECT') render();
        }));
        $$('[data-stu]').forEach((cb) => cb.addEventListener('change', () => { const i = Number(cb.dataset.stu); w.students = cb.checked ? w.students.concat(i) : w.students.filter((x) => x !== i); render(); }));
        const nx = $('[data-wiz-next]'); if (nx) nx.addEventListener('click', () => { if (stepValid(w, w.step)) { w.step += 1; render(); } });
        const pv = $('[data-wiz-prev]'); if (pv) pv.addEventListener('click', () => { w.step -= 1; render(); });
        $('[data-wiz-exit]').addEventListener('click', () => { S.wizard = null; render(); });
        const cr = $('[data-wiz-create]');
        if (cr) cr.addEventListener('click', () => {
          if (w.step !== 4) return;
          const t = TEMPLATES[w.t];
          S.classes.forEach((c) => { c.isNew = false; });
          S.classes.unshift({ title: w.name.trim(), t: w.t, course: w.course, n: t.webinar ? 0 : w.students.length, status: t.live ? 'Scheduled' : 'Open', prog: 0, starts: t.live ? `${w.date} · ${w.time}` : 'Open access', isNew: true });
          S.wizard = null; touch('classrooms');
          toast('Classroom created');
        });
      }

      // Live room
      $$('[data-live]').forEach((b) => b.addEventListener('click', () => {
        const L = S.live; const a = b.dataset.live;
        if (a === 'board') { L.board = L.board === S.o.teacher ? `${S.o.people[0][0]} ${S.o.people[0][1]}` : S.o.teacher; L.share = false; }
        if (a === 'share') L.share = !L.share;
        if (a === 'rec') L.rec = !L.rec;
        if (a === 'att') L.att = true;
        if (a === 'mode') { stopTimer(); L.mode = L.mode === 'countdown' ? 'stopwatch' : 'countdown'; L.secs = L.mode === 'countdown' ? 900 : 0; }
        if (a === 'treset') { stopTimer(); L.secs = L.mode === 'countdown' ? 900 : 0; }
        if (a === 'timer') {
          if (L.running) stopTimer();
          else {
            L.running = true;
            timer = setInterval(() => {
              L.secs = L.mode === 'countdown' ? Math.max(0, L.secs - 1) : L.secs + 1;
              const el = mount.querySelector('#sbx-timer'); if (el) el.textContent = fmt(L.secs);
              if (L.mode === 'countdown' && L.secs === 0) { stopTimer(); if (S.view === 'live') render(); }
            }, 1000);
          }
        }
        if (a === 'end') { stopTimer(); L.ended = true; L.att = true; }
        if (a === 'restart') Object.assign(L, { ended: false, coverage: '', att: false, share: false, board: S.o.teacher, secs: L.mode === 'countdown' ? 900 : 0 });
        if (a !== 'restart') touch('live');
        render();
      }));
      const cov = $('#sbx-coverage'); if (cov) cov.addEventListener('input', () => { S.live.coverage = cov.value; });

      // AI course materials
      const an = $('[data-ai-new]'); if (an) an.addEventListener('click', () => { S.ai = { step: 0, topic: '', subject: '', level: '', audience: '', outcome: '', lessons: 3, vpl: 3, gen: 0 }; render(); });
      if (S.ai) {
        const a = S.ai;
        $$('[data-ai]').forEach((el) => el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
          const k = el.dataset.ai; a[k] = (k === 'lessons' || k === 'vpl') ? Math.min(k === 'lessons' ? 12 : 6, Math.max(1, Number(el.value) || 1)) : el.value;
          if (el.tagName === 'SELECT' || k === 'lessons' || k === 'vpl') render();
          else { const nx = $('[data-ai-next]'); if (nx) nx.disabled = !(a.topic.trim() && a.subject.trim() && a.level && a.audience.trim() && a.outcome.trim()); }
        }));
        const nx = $('[data-ai-next]');
        if (nx) nx.addEventListener('click', () => {
          a.step += 1; touch('materials');
          if (a.step === 2) {
            const iv = setInterval(() => { if (S.ai !== a) return clearInterval(iv); a.gen += 20; if (a.gen >= 100) clearInterval(iv); if (S.view === 'materials') render(); }, 450);
          }
          render();
        });
        const dn = $('[data-ai-done]');
        if (dn) dn.addEventListener('click', () => {
          S.boards.forEach((b) => { b.isNew = false; });
          S.boards.unshift({ col: 2, title: a.topic.trim(), meta: `${a.lessons} lessons · ${a.lessons * a.vpl} videos`, done: a.lessons * a.vpl, total: a.lessons * a.vpl, note: 'all drafts ready', isNew: true });
          S.ai = null; toast('Course sent to “Ready to review”');
        });
        const ax = $('[data-ai-exit]'); if (ax) ax.addEventListener('click', () => { S.ai = null; render(); });
      }

      // Admissions
      $$('[data-lead]').forEach((b) => b.addEventListener('click', () => { const l = S.leads[Number(b.dataset.lead)]; if (l && l.stage < 3) l.stage += 1; touch('admissions'); render(); }));
      const lf = $('#sbx-lead-form');
      if (lf) lf.addEventListener('submit', (e) => {
        e.preventDefault(); const fd = new FormData(lf); const n = String(fd.get('n') || '').trim();
        if (!n) { toast('Enter a name for the enquiry'); return; }
        S.leads.forEach((l) => { l.isNew = false; });
        S.leads.unshift({ name: n, cls: String(fd.get('c')), stage: 0, isNew: true }); touch('admissions'); render();
      });

      // Competitions
      const aw = $('[data-award]'); if (aw) aw.addEventListener('click', () => { S.coins[2][1] += 50; touch('competitions'); render(); });
    }

    reset(orgKey);
    render();
    return {
      setOrg(key) { if (!ORG[key] || key === S.key) return; reset(key); render(); },
      get org() { return S.key; },
    };
  }

  // ---------- Guided tutorial (7 steps in the home pop-up, 6 on solution pages) + per-section guides ----------
  const TOUR_KEY = 'edubate_tour_done';
  const GUIDES_KEY = 'edubate_guides_seen';
  const ORG_NAMES = { school: 'Schools', college: 'Colleges', coaching: 'Coaching', incubator: 'Incubators', other: 'Corporate & Others' };
  const TOUR = [
    { org: true, nav: null, sel: '[data-tour-org]', title: 'Select your organization',
      body: () => 'Switch between Schools, Colleges, Coaching, Incubators and Corporate. Roles, fields and sample data change to match.' },
    { nav: 'users', sel: '[data-open-user]', title: 'Create a user', body: () => 'Add a student, teacher or any of six roles. Each role tile shows how many seats your plan has left.' },
    { nav: 'classrooms', sel: '[data-new-class]', title: 'Create a classroom', body: () => 'Pick one of six delivery templates, then set the classroom, schedule and people. Nothing is created until you review it.' },
    { nav: 'live', sel: '[data-g="live-board"]', title: 'Preview the live classroom', body: () => 'Hand over the whiteboard, run the class timer and record attendance — all in the browser.' },
    { nav: 'materials', sel: '[data-ai-new]', title: 'Explore AI content creation', body: () => 'Describe a course and AI plans the lessons and videos. Every output waits for an educator’s review.' },
    { nav: 'admissions', sel: '[data-g="kpis"]', title: 'Admissions pipeline', body: () => 'Follow every enquiry from registration to enrolment, with follow-up tasks for your team.' },
    { nav: 'competitions', sel: '[data-g="comp-card"]', title: 'Competitions & leaderboards', body: () => 'Run timed quiz competitions and reward learners with EduCoins on a live leaderboard. Tap “?” in the sidebar any time for a guide to the section you are in.' },
  ];
  const lc = (t) => t.toLowerCase();
  // One mini-tutorial per sidebar section. Steps whose target is not on screen (e.g. wizard vs. list view) are skipped.
  const GUIDES = {
    dashboard: { name: 'Dashboard', steps: [
      { sel: '[data-g="dash-head"]', title: 'Your day at a glance', body: (o) => `The ${esc(o.admin)}’s home screen: today’s date and how many tasks are waiting for you.` },
      { sel: '[data-g="dash-limits"]', title: 'Plan limit chips', body: () => 'Red means a limit is reached, amber means you are close to it, so you can add seats before anyone is blocked. The green chip shows who is online right now.' },
      { sel: '[data-g="dash-kpis"]', title: 'Key numbers', body: (o) => `Users, live classrooms, sessions held, attendance, lessons completed and assignments. Each tile has a short trend line and a note on your ${esc(lc(o.learners))}.` },
      { sel: '[data-g="dash-today"]', title: 'Today and upcoming', body: () => 'The next scheduled classes with the delivery template each one uses. “Schedule” opens the full calendar.' },
      { sel: '[data-g="dash-action"]', title: 'Needs your action', body: () => 'Assessments, discussion posts and AI evaluations waiting for your approval. The “Try” links underneath jump straight to common tasks.' },
    ] },
    users: { name: 'Users', steps: [
      { sel: '[data-open-user]', title: '+ Create New User', body: () => 'Opens the Create User form. Pick a role (Student, Teacher, Moderator, Operation, Content or Sales Manager), then the institute and personal details. A role tile is greyed out when its seats are full.' },
      { sel: '[data-g="users-bulk"]', title: 'Bulk import', body: (o) => `Add a whole ${esc(lc(o.level))} of ${esc(lc(o.learners))} at once from a CSV file instead of one at a time.` },
      { sel: '[data-g="users-export"]', title: 'Export', body: () => 'Downloads the current list, with your filters applied, as a spreadsheet.' },
      { sel: '[data-g="kpis"]', title: 'Role counts', body: (o) => `Live totals for all users, ${esc(pl(lc(o.teacher)))}, ${esc(lc(o.learners))} and moderators. They update as soon as you add someone.` },
      { sel: '[data-g="users-filters"]', title: 'Search and filters', body: (o) => `Search by name, username, email or mobile, then narrow the list by institute and ${esc(lc(o.level))}.` },
      { sel: '[data-g="users-table"]', title: 'User table', body: () => 'Each person’s role, auto-generated username, created date and onboarding status. Anyone you just added is highlighted at the top.' },
    ] },
    classrooms: { name: 'Classrooms', steps: [
      { sel: '[data-new-class]', title: '+ Create Classroom', body: () => 'Starts a five-step wizard: Template → Classroom → Schedule → People → Review.' },
      { sel: '[data-g="kpis"]', title: 'Classroom health', body: (o) => `Total and live classrooms, how many are behind plan, ${esc(lc(o.learners))} enrolled, average progress and the six delivery templates.` },
      { sel: '[data-g="class-table"]', title: 'Classroom list', body: (o) => `The ring shows how far each course has run. Each row lists the template, course, ${esc(lc(o.learners))}, start date and status.` },
      { sel: '[data-g="wiz-steps"]', title: 'Wizard steps', body: () => 'Your place in the five steps. “Next” unlocks once the required fields on the current step are filled in.' },
      { sel: '[data-g="wiz-body"]', title: 'Step details', body: () => 'The usage bar shows how many classrooms and class operations your plan has used. Fill in this step; on Template, the cards show how each flow is delivered and staffed.' },
      { sel: '[data-wiz-create]', title: 'Create Classroom', body: () => 'Turns on only on the Review step, so nothing is created until you have checked it. Use ‹ to go back to the list.' },
    ] },
    live: { name: 'Live room', steps: [
      { sel: '[data-g="live-rec"]', title: 'Recording status', body: () => 'Shows whether cloud recording is running. Recordings are saved to the classroom when the class ends.' },
      { sel: '[data-g="live-board"]', title: 'Whiteboard and screen', body: () => 'The shared stage. It shows the whiteboard, or your slides while you share your screen.' },
      { sel: '[data-g="live-controls"]', title: 'Class controls', body: (o) => `Hand the board to a ${esc(lc(o.learner))} and take it back, share your screen, pause recording, and save attendance in one click.` },
      { sel: '[data-g="live-timer"]', title: 'Class timer', body: () => 'Switch between stopwatch and countdown with ⇄, then use Start, Pause and Reset to keep activities on time.' },
      { sel: '[data-g="live-end"]', title: 'End class and log coverage', body: () => 'Shows who is in the room and new chat messages. Note what was covered, then end the class to save attendance, the recording and coverage together.' },
      { sel: '[data-live="restart"]', title: 'Class summary', body: () => 'The ended class shows attendance, the recording and coverage. “Start another class” reopens the room.' },
    ] },
    materials: { name: 'AI course materials', steps: [
      { sel: '[data-ai-new]', title: '✦ Generate course materials', body: () => 'Describe what to teach, to whom and the outcome. AI drafts a blueprint of lessons and videos for you to review.' },
      { sel: '[data-g="kpis"]', title: 'Content totals', body: () => 'Courses, lessons and planned videos across all saved blueprints.' },
      { sel: '[data-g="ai-board"]', title: 'Course board', body: () => 'Courses move across four columns: Needs attention, In progress, Ready to review and Blueprint saved. The bar on each card shows how many videos are generated.' },
      { sel: '[data-g="ai-note"]', title: 'Educators stay in charge', body: (o) => `No AI draft reaches ${esc(lc(o.learners))} until a ${esc(lc(o.teacher))} or Content Manager approves it.` },
      { sel: '[data-g="ai-steps"]', title: 'Three steps', body: () => 'Course details → Review blueprint → Generate videos. You can edit the blueprint before any video is made.' },
      { sel: '[data-g="ai-body"]', title: 'Course details', body: (o) => `Fill in the topic, subject, ${esc(lc(o.level))}, audience and outcome, plus the number of lessons and videos per lesson. Then choose “Generate blueprint”.` },
    ] },
    admissions: { name: 'Admissions', steps: [
      { sel: '[data-g="kpis"]', title: 'Stage counters', body: () => 'How many leads sit at each stage: New, Awaiting payment, Paid · Assessment and Enrolled.' },
      { sel: '[data-g="adm-export"]', title: 'Export CSV', body: () => 'Downloads every lead and their stage for your counsellors or reports.' },
      { sel: '#sbx-lead-form', title: 'Add an enquiry', body: () => 'Log a walk-in or phone enquiry against a classroom. It joins the pipeline as a New lead.' },
      { sel: '[data-g="adm-table"]', title: 'Lead pipeline', body: () => 'Each lead’s classroom, stage and source. The “Next step” button moves them forward: verify contact, record the fee, complete the assessment, then enrol.' },
    ] },
    competitions: { name: 'Competitions', steps: [
      { sel: '[data-g="comp-card"]', title: 'Live competition', body: () => 'A timed quiz with its question count, duration, EduCoins prize and end date. Questions come from the AI question bank and winners get a certificate.' },
      { sel: '[data-g="comp-board"]', title: 'Live leaderboard', body: (o) => `${esc(o.learners)} ranked by EduCoins, updated as answers come in.` },
      { sel: '[data-award]', title: 'Award EduCoins', body: () => 'Reward effort or a great answer. The leaderboard reorders straight away.' },
    ] },
  };
  const tStore = {
    get() { try { return sessionStorage.getItem(TOUR_KEY); } catch (_) { return '1'; } },
    set() { try { sessionStorage.setItem(TOUR_KEY, '1'); } catch (_) { /* ignore */ } },
  };
  const gStore = {
    seen() { try { return JSON.parse(sessionStorage.getItem(GUIDES_KEY) || '[]'); } catch (_) { return Object.keys(GUIDES); } },
    add(v) { try { const s = gStore.seen(); if (!s.includes(v)) { s.push(v); sessionStorage.setItem(GUIDES_KEY, JSON.stringify(s)); } } catch (_) { /* ignore */ } },
  };

  function createTour(mount) {
    const modal = mount.closest('.modal');
    const host = mount.closest('.modal-panel') || mount.closest('.frame') || mount.parentElement;
    const scroller = mount.parentElement;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    // The organization step belongs only to the home-page pop-up, where the org switcher exists.
    const tourSteps = TOUR.filter((s) => !s.org || (modal && modal.querySelector('[data-tour-org]')));
    let i = -1; let steps = []; let kind = 'tour'; let guideName = ''; let quiet = false;
    let ring = null; let cardEl = null; let pulsed = null;

    const orgKey = () => (instances.find((x) => x.mount === mount) || {}).org || mount.dataset.sandboxOrg || 'school';
    const profile = () => ORG[orgKey()] || ORG.school;
    const currentView = () => { const b = mount.querySelector('aside [data-nav].bg-blue-50'); return b ? b.dataset.nav : 'dashboard'; };
    function q(sel) {
      if (sel === '[data-tour-org]') return (modal && modal.querySelector('[data-tour-org]')) || null;
      return mount.querySelector(sel);
    }
    const target = () => (i >= 0 && steps[i] ? q(steps[i].sel) : null);

    function place() {
      if (i < 0 || !ring) return;
      const el = target();
      if (!el) { if (kind === 'guide') end(); return; }
      const hr = host.getBoundingClientRect(); const r = el.getBoundingClientRect();
      const pad = 6;
      const top = Math.max(r.top - hr.top - pad, 4); const left = Math.max(r.left - hr.left - pad, 4);
      const w = Math.max(Math.min(r.width + pad * 2, hr.width - left - 4), 24); const h = Math.max(Math.min(r.height + pad * 2, hr.height - top - 4), 24);
      Object.assign(ring.style, { top: `${top}px`, left: `${left}px`, width: `${w}px`, height: `${h}px` });
      const cw = cardEl.offsetWidth; const ch = cardEl.offsetHeight;
      let ct = top + h + 12; if (ct + ch > hr.height - 8) ct = top - ch - 12; if (ct < 8) ct = Math.max(8, hr.height - ch - 12);
      let cl = left; if (cl + cw > hr.width - 12) cl = hr.width - cw - 12; cl = Math.max(12, cl);
      if (hr.width < 560) { cl = (hr.width - cw) / 2; ct = hr.height - ch - 12; }
      Object.assign(cardEl.style, { top: `${ct}px`, left: `${cl}px` });
    }

    function show(n) {
      i = n;
      const s = steps[i];
      if (pulsed) { pulsed.classList.remove('tour-pulse'); pulsed = null; }
      if (s.nav) {
        const nb = mount.querySelector(`[data-nav="${s.nav}"]`);
        if (nb && !nb.className.includes('bg-blue-50')) { quiet = true; nb.click(); quiet = false; }
        const nb2 = mount.querySelector(`[data-nav="${s.nav}"]`);
        if (nb2) { nb2.classList.add('tour-pulse'); pulsed = nb2; }
      }
      const last = i === steps.length - 1;
      const label = kind === 'tour' ? `Step ${i + 1} of ${steps.length}` : `${guideName} guide · ${i + 1} of ${steps.length}`;
      cardEl.innerHTML = `<p class="step">${label}</p><h3 id="tour-title-${uid}">${s.title}</h3><p>${s.body(profile(), orgKey())}</p>
        <div class="tour-dots" aria-hidden="true">${steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
        <div class="tour-actions"><button type="button" class="tour-skip" data-tour-skip>${kind === 'tour' ? 'Skip tutorial' : 'Close guide'}</button>
        ${i > 0 ? '<button type="button" class="btn btn-line !px-3 !py-1.5 text-xs" data-tour-back>Back</button>' : ''}
        <button type="button" class="btn btn-sun !px-3 !py-1.5 text-xs" data-tour-next>${last ? (kind === 'tour' ? 'Finish' : 'Got it') : 'Next →'}</button></div>`;
      cardEl.querySelector('[data-tour-skip]').addEventListener('click', end);
      const back = cardEl.querySelector('[data-tour-back]'); if (back) back.addEventListener('click', () => show(i - 1));
      cardEl.querySelector('[data-tour-next]').addEventListener('click', () => (i === steps.length - 1 ? end() : show(i + 1)));
      later(() => {
        if (i !== n) return;
        const el = target();
        if (el && scroller && scroller.contains(el)) {
          const sr = scroller.getBoundingClientRect(); const r = el.getBoundingClientRect();
          if (r.top < sr.top || r.bottom > sr.bottom) scroller.scrollTop += r.top - sr.top - 24;
        }
        place();
        const nx = cardEl && cardEl.querySelector('[data-tour-next]'); if (nx && document.activeElement !== nx) nx.focus({ preventScroll: true });
      });
    }

    const uid = Math.random().toString(36).slice(2, 7);
    const later = (fn) => { requestAnimationFrame(fn); setTimeout(fn, 80); };
    const mo = new MutationObserver(() => later(place));
    function onKey(e) {
      if (i < 0) return;
      if (e.key === 'ArrowRight' && i < steps.length - 1) { e.preventDefault(); show(i + 1); }
      if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); show(i - 1); }
      if (e.key === 'Escape' && !modal) end();
    }
    function teardown() {
      if (pulsed) pulsed.classList.remove('tour-pulse');
      mo.disconnect();
      if (scroller) scroller.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
      document.removeEventListener('keydown', onKey);
      if (ring) ring.remove(); if (cardEl) cardEl.remove();
      ring = cardEl = pulsed = null; i = -1;
    }
    function open(list, k, name) {
      if (i >= 0) teardown();
      if (!list.length) return;
      steps = list; kind = k; guideName = name || '';
      ring = document.createElement('div'); ring.className = 'tour-ring'; ring.setAttribute('aria-hidden', 'true');
      cardEl = document.createElement('div'); cardEl.className = 'tour-card glass-strong';
      cardEl.setAttribute('role', 'dialog'); cardEl.setAttribute('aria-labelledby', `tour-title-${uid}`); cardEl.setAttribute('aria-live', 'polite');
      host.append(ring, cardEl);
      mo.observe(mount, { childList: true, subtree: true });
      if (scroller) scroller.addEventListener('scroll', place, { passive: true });
      window.addEventListener('resize', place);
      document.addEventListener('keydown', onKey);
      show(0);
    }
    function start() { if (i >= 0 && kind === 'tour') return; open(tourSteps, 'tour'); }
    function guide(view) {
      const v = view || currentView(); const g = GUIDES[v]; if (!g) return;
      gStore.add(v);
      const list = g.steps.filter((s) => q(s.sel));
      open(list.length ? list : [{ sel: 'section', title: g.name, body: () => 'Explore this section freely. Everything here uses sample data.' }], 'guide', g.name);
    }
    function end() {
      const wasTour = kind === 'tour' && i >= 0;
      teardown();
      if (wasTour) {
        tStore.set();
        const dash = mount.querySelector('[data-nav="dashboard"]'); if (dash) { quiet = true; dash.click(); quiet = false; }
      }
    }

    // "?" / "Section guide" buttons are re-rendered with the portal, so listen on the mount.
    mount.addEventListener('click', (e) => {
      if (e.target.closest('[data-section-guide]')) { e.preventDefault(); guide(); return; }
      const nav = e.target.closest('[data-nav]');
      if (nav && !quiet && i >= 0 && kind === 'guide') end(); // a section guide belongs to its section
      // First visit to a section (after the main tour) plays its guide once per session.
      if (nav && !quiet && i < 0 && tStore.get() && !gStore.seen().includes(nav.dataset.nav)) {
        const v = nav.dataset.nav; setTimeout(() => { if (i < 0 && currentView() === v) guide(v); }, 250);
      }
    });

    // Restart control for the full tour
    let restart = modal && modal.querySelector('[data-tour-restart]');
    if (!restart) {
      const bar = host.querySelector('.frame-bar');
      if (bar) { restart = document.createElement('button'); restart.type = 'button'; restart.className = 'tour-restart'; restart.textContent = 'Take the tour'; bar.appendChild(restart); }
    }
    if (restart) restart.addEventListener('click', () => { if (i >= 0 && kind === 'tour') show(0); else open(tourSteps, 'tour'); });

    // Auto-start once per session: when the demo pop-up opens, or when an embedded portal scrolls into view
    if (modal) {
      modal.addEventListener('modal:open', () => { if (!tStore.get()) setTimeout(start, 450); });
      modal.addEventListener('modal:close', () => { if (i >= 0) end(); });
    } else if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((en) => {
        if (en.some((x) => x.isIntersecting) && !tStore.get()) { io.disconnect(); setTimeout(start, 600); }
      }, { threshold: 0.55 });
      io.observe(host);
    }
    return { start, end, guide, get step() { return i; }, get kind() { return kind; }, get steps() { return steps.length; } };
  }

  // ---------- Auto-mount ----------
  const instances = [];
  function init() {
    document.querySelectorAll('[data-sandbox-org]').forEach((el) => { const p = createPortal(el, el.dataset.sandboxOrg); p.mount = el; p.tour = createTour(el); instances.push(p); });
  }
  window.EdubateSandbox = {
    setOrg(key) { instances.forEach((i) => i.setOrg(key)); },
    get instances() { return instances; },
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
