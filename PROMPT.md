# Token-Safe Master Prompt for Antigravity / Claude 4 — Edubate Website

Copy and paste this prompt into **Antigravity** (alongside your portal login credentials):

---

## Strict Rules (Read First)
1. **Strict Branding**: Brand everything **exclusively as Edubate**. Do **NOT** mention AptCoder or AptCortex anywhere in the website copy, HTML comments, filenames, CSS/JS, or visible UI.
2. **Logo Placeholder**: Keep `#edubate-logo-placeholder` intact in the navbar and footer so the logo can be added manually later.
3. **Token-Safety / Incremental Logging Rule (CRITICAL)**:
   - After **EVERY single step or file edit**, immediately append a short entry (e.g., `[File] Changed X -> Y`) to **`PROGRESS_LOG.md`** BEFORE starting the next step.
   - Work in small atomic steps (1 file or 1 section at a time) so zero progress is lost if tokens run out mid-session.

---

## Step 1: Read-Only Portal Exploration & Workflow Mapping (Do This First)
1. Open `https://coding.app.staging.platform.aptcoder.com/dashboard` in your browser and log in with the credentials I provide.
2. **Strictly read-only**: Do NOT edit, create, delete, or modify any data in the portal.
3. Inspect and document the exact UI structure, sidebar/header layout, color/card patterns, and **exact step-by-step workflows** (including exact field names, dropdowns, buttons, and table columns) for:
   - **Dashboard overview**
   - **Adding a User / Student / Instructor** (exact form fields & steps)
   - **Creating a Class / Batch** (exact form fields & steps)
   - **Live Class / Session View** (exact controls & layout)
   - Any other standout USPs/modules (coding labs, assessments, analytics, etc.)
4. Save all findings immediately to **`PORTAL_NOTES.md`** and save 2–4 clean screenshots to **`assets/portal/`** (masking any sensitive/staging URLs or emails). Log completion in **`PROGRESS_LOG.md`**.

---

## Step 2: Design, Navigation & Modal Fixes (Log Each File in `PROGRESS_LOG.md`)
1. **Theme Color Upgrade (Yellow & Light Blue — Less Boring, Still Sober)**:
   - The current slate/indigo theme feels too plain. Update `index.html`, `solutions/*.html`, and `styles.css` to use **Edubate's Yellow & Light Blue** palette:
     - Primary / Highlights: Crisp **Light Blue** (`#38BDF8` / `#0EA5E9` / soft `#E0F2FE` surfaces)
     - Accent / Primary CTAs: Warm **Yellow** (`#FACC15` / `#EAB308` with high-contrast dark slate text `#0F172A`)
     - Keep the **Liquid-Glass** cards (`backdrop-filter: blur`) and clean, readable typography suitable for decision-makers aged 25–50 (energetic and modern, not noisy).
2. **Navbar Organization Dropdown**:
   - In `index.html` and all `solutions/*.html` pages, remove the individual top-level links (`Schools`, `Colleges`, `Coaching`, `Incubators`, `Others`) from the navbar.
   - Replace them with a single **"Our Organization"** (or **"Solutions"**) dropdown menu containing links to `schools.html`, `colleges.html`, `coaching.html`, `incubators.html`, and `general.html`.
3. **5-Second / Scroll-Delayed Lead Modal**:
   - In `script.js`, do **NOT** show `#org-lead-modal` immediately at 1.2s on page load.
   - Trigger `#org-lead-modal` **5 seconds after page load** (or after the visitor has scrolled down and spent ~5 seconds viewing the first screen) so they get a strong first impression before the pop-up appears.

---

## Step 3: Clone Real Portal Pages Inside the Interactive Container (`sandbox.js`)
Using the exact UI layout and step-by-step flows documented in `PORTAL_NOTES.md`:
1. Upgrade `#edubate-sandbox-mount` in `sandbox.js` so it is **not** a generic mockup—**clone the real portal's look, sidebar/navigation, exact form fields, and step-by-step interactions** inside the container using dummy client-side state:
   - Replicate the exact **Add User** flow (same fields, validation, and resulting roster view).
   - Replicate the exact **Create Class / Batch** flow (same steps, fields, and class card/table output).
   - Replicate the exact **Live Class / Session** screen layout.
2. Keep the high-intent **"Want to Explore More?"** lead modal (`#sandbox-upsell-modal`) triggering after the user interacts with 2+ cloned workflows.
3. Ensure zero sensitive data or real backend API calls are exposed in `sandbox.js`—everything inside the container must run safely on dummy local data.

---

## Step 4: Organization Copy & Handoff
1. Update `#features`, `#usps`, and `solutions/*.html` with the real Edubate USPs discovered in `PORTAL_NOTES.md` (tailored separately for Schools, Colleges, Coaching Institutes, Incubators, and Corporate/Others).
2. Before finishing (or if tokens run low), update **`PROGRESS_LOG.md`** with what's completed and what remains for Gemini to finish (such as form backend wiring, SEO tags, and GitHub Pages deployment).
