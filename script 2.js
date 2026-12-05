// Mobile navigation toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Use-cases interactive tabs (Home page)
const tabButtons = document.querySelectorAll('.usecase-tab');
const tabPanels = document.querySelectorAll('.usecase-panel');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-tab');

    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    tabPanels.forEach((panel) => {
      if (panel.id === `tab-${target}`) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });
  });
});

// FAQ accordion
const faqTriggers = document.querySelectorAll('.faq-trigger');

faqTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const content = trigger.nextElementSibling;
    const icon = trigger.querySelector('.faq-icon');

    content.classList.toggle('hidden');
    icon.textContent = content.classList.contains('hidden') ? '+' : '−';
  });
});

// Demo form placeholder handler
const demoForm = document.getElementById('demo-form');
const formStatus = document.getElementById('form-status');

if (demoForm && formStatus) {
  demoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.classList.remove('hidden');
    demoForm.reset();
  });
}

// ==================== PHASE 1: ORGANIZATION ROUTING LEAD MODAL ====================
const orgModal = document.getElementById('org-lead-modal');
const closeOrgModalBtn = document.getElementById('close-org-modal');
const openOrgModalBtns = document.querySelectorAll('[data-open-org-modal]');
const orgLeadForm = document.getElementById('org-lead-form');

const ORG_ROUTES = {
  school: 'solutions/schools.html',
  college: 'solutions/colleges.html',
  coaching: 'solutions/coaching.html',
  incubator: 'solutions/incubators.html',
  other: 'solutions/general.html',
};

if (orgModal) {
  // Show lead modal shortly after landing (only once per session unless re-opened)
  if (!sessionStorage.getItem('edubate_org_modal_seen')) {
    setTimeout(() => {
      orgModal.classList.remove('hidden');
      sessionStorage.setItem('edubate_org_modal_seen', '1');
    }, 1200);
  }

  openOrgModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      orgModal.classList.remove('hidden');
    });
  });

  if (closeOrgModalBtn) {
    closeOrgModalBtn.addEventListener('click', () => {
      orgModal.classList.add('hidden');
    });
  }

  if (orgLeadForm) {
    orgLeadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('lead-name')?.value.trim() || '';
      const orgType = document.getElementById('lead-org-type')?.value || 'other';
      const email = document.getElementById('lead-email')?.value.trim() || '';
      const phone = document.getElementById('lead-phone')?.value.trim() || '';

      // Store locally until connected to CRM/backend
      try {
        localStorage.setItem(
          'edubate_last_lead',
          JSON.stringify({ name, orgType, email, phone, timestamp: new Date().toISOString() })
        );
      } catch (_) {}

      const targetUrl = ORG_ROUTES[orgType] || ORG_ROUTES.other;
      window.location.href = targetUrl;
    });
  }
}
