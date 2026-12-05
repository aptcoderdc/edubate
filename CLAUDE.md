# CLAUDE.md — Edubate Website Project Guide

This file provides full context, rules, architecture, and build instructions for **Claude Code** working on the **Edubate** SaaS LMS marketing & sales website.

---

## 1. Project Overview & Strict Rules
- **Product**: **Edubate** — a pure **B2B SaaS white-labeled Learning Management System (LMS)** ("Learning Experiential Platform") by **SNN Eduworld Pvt. Ltd.**, sold to Schools, Colleges/Universities, Coaching Institutes, Incubators/Accelerators, and Corporate/Training Organizations.
- **Strict SaaS Positioning Rule**: Position Edubate strictly as a **general-purpose SaaS LMS platform** for teaching, training, admissions, and operations. Do **NOT** position it as a coding helper, and do **NOT** mention any code compiler, Blockly/codely, or coding-specific IDE anywhere in the website.
- **Strict Branding Rule**: Brand everything **exclusively as Edubate** (with `SNN Eduworld Pvt. Ltd.` as the parent company in the footer/about). Do **NOT** mention `AptCoder` or `AptCortex` anywhere in visible UI, copy, HTML comments, metadata, or filenames. Use **`EduCoins`** for learner reward points.
  - **Single exception (approved 2026-12-05)**: AptCoder may appear **only** as a sister brand of SNN Eduworld Pvt. Ltd., always written **APTCODER** — the very-bottom footer line "SNN Eduworld Pvt. Ltd. brands: APTCODER · Kaushal Hub · Edubate" (all three linked), the About page's parent-company sentence, the matching `subOrganization` entries in the JSON-LD and the "SNN Eduworld" section of `llms.txt`, linking to `https://aptcoder.com/`. Never describe Edubate itself with AptCoder (or AptCortex) wording, and never mention coding features.
- **Brand Kit & Logo Assets (`assets/brand-kit/`)**: Replace `#edubate-logo-placeholder` and add the official `<link rel="icon">` favicon using the files extracted from `Edubate-Brand-Kit-v1.zip` inside `assets/brand-kit/`.
- **Incremental Logging**: After every completed milestone or file update, append a short entry to `PROGRESS_LOG.md`.

---

## 2. Visual Design — Non-AI-ish, Authentic B2B SaaS Aesthetic
- **Avoid Generic "AI-ish" Templates**:
  - Do NOT use repetitive 3-column numbered-badge grids, generic purple/indigo gradients, or cliché AI hero layouts.
  - Design an **authentic, bespoke, human-crafted B2B SaaS website** for decision-makers aged 25–50: clean editorial typography, balanced asymmetry, generous whitespace, **high-resolution crisp portal screenshots**, and sober **Yellow & Light Blue** accents with subtle Liquid-Glass surfaces.
- **Brand Palette**:
  - **Light Blue** (primary highlights, soft surfaces, trust accents): `#0EA5E9`, `#38BDF8`, `#E0F2FE`
  - **Yellow** (primary CTAs, active highlights): `#FACC15`, `#EAB308` (paired with `#0F172A` dark slate text for crisp contrast)
- **Motion & Media (Sharp, High-Resolution & Lightweight)**:
  - Re-capture / export all portal screenshots at **2x Retina resolution (`deviceScaleFactor: 2`)** and optimize them (crisp WebP / compressed PNG) so UI text is razor-sharp with small file sizes—never blurry or low-res.

---

## 3. Multi-Page Site Architecture (Link Every Page Together)
Convert the site from a 1-page layout into a **full multi-page website** where every page shares a consistent navbar and detailed footer:
1. `index.html` — **Home Page**:
   - **Flowing Ecosystem Partners Image Ribbon (Immediately Below Navbar)**: Place the continuous horizontal marquee ribbon labeled **"Our Ecosystem Partners"** **directly under the navbar at the very top of `index.html`** (before the hero), using **all partner logo images** from `assets/partners/` (extracted from `organisations.zip`)—not plain text.
   - Hero with crisp high-res portal screenshots & animated product walkthroughs, plus a **"Try Interactive Demo Portal"** CTA button that opens a **pop-up modal container** (do **not** embed the large sandbox inline on `index.html`).
   - **Tabular Organization Comparison Section** (replacing the clicker-only list): Display a clean, side-by-side **comparison/features table** across all 5 organization types (**Schools**, **Colleges**, **Coaching Institutes**, **Incubators**, **Corporate & Others**) showing key capabilities (Classroom Formats, AI & Teaching Workflows, Content Safety, Admissions & Payments, Best-Fit Setup) with direct links to each organization's page and demo.
2. `features.html` — **Platform Features** (6 classroom formats, 7 roles, 5 AI tools, live classroom, AI content safety, admissions CRM, integrations).
3. `pricing.html` — **Pricing & Plans**: Build directly from **`PRICING_SPEC.md`** (Launch offer banner, Monthly/Yearly toggle, 3 plan cards: Edubate Premium ₹5,999, Edubate Pro ₹12,999, Edubate Max ₹24,999, plus full feature comparison table underneath).
4. `about.html` — **About Edubate** (Match the About section style from `kaushalhub.in`: **"An initiative of SNN Eduworld Pvt. Ltd."**, practical learning + real-world impact, Vision & Mission blocks, and **all partner logo images** from `assets/partners/`).
5. `contact.html` — **Book a Demo / Contact** (Lead form, office address, confirmed contact `+91-9318497057`, `hello@edubate.in`, embedded map).
6. `terms.html` & `privacy.html` — **Legal Pages**: Built strictly from **`LEGAL_SPEC.md`** (adapted for **Edubate** SaaS LMS under **SNN Eduworld Pvt. Ltd.**, Noida jurisdiction, zero AptCoder mentions).
7. `solutions/` — **Tailored Organization Pages**:
   - `solutions/schools.html`
   - `solutions/colleges.html`
   - `solutions/coaching.html`
   - `solutions/incubators.html`
   - `solutions/general.html`

---

## 4. Navigation, Lead Modal & Exact Portal Cloning Rules
1. **Navbar "Solutions" Auto-Selector (Renamed from "Our Organization")**:
   - Rename `"Our Organization"` to **`Solutions`** in the navbar across all pages—a clean dropdown menu that routes visitors to `solutions/schools.html`, `colleges.html`, `coaching.html`, `incubators.html`, or `general.html`.
   - Link cleanly to Home, Features, Pricing, Solutions, About, Contact, and Book a Demo.
2. **Scroll-Triggered Lead Modal After Comparison Table (`script.js`)**:
   - Do **NOT** trigger `#org-lead-modal` on a 5-second timer (it feels too early).
   - Trigger `#org-lead-modal` **only when the visitor scrolls past the Organization Comparison Table** on `index.html` (using `IntersectionObserver` or scroll position, once per session).
   - Captures Name, Organization Type, Email ID, and optional Phone, then redirects to the selected `solutions/*.html` page.
3. **Exact Portal Cloning + Org-Specific Demo Pop-Up (`sandbox.js`)**:
   - **Do NOT invent or recreate the portal UI from imagination.**
   - Open `https://coding.app.staging.platform.aptcoder.com/dashboard` using the login credentials provided by the user (**strictly read-only**: do not edit, create, or delete anything).
   - Document the exact UI, sidebar, colors, and step-by-step flows in `PORTAL_NOTES.md`, and capture real screenshots + animated walkthrough GIFs/videos into `assets/portal/`.
   - **Home Page (`index.html`)**: Display the real screenshots & animated walkthroughs inline, and wire **"Try Interactive Demo Portal"** to open a **pop-up modal container** housing the cloned interactive portal. Inside that pop-up, include an **Organization Selector** (School, College, Coaching, Incubator, Corporate/Other) that dynamically switches the demo portal's tabs, fields, and workflows to match **that organization's specific use cases** (e.g., adding students/founders, creating classrooms/batches, running live sessions).
   - **Solution Pages (`solutions/*.html`)**: Embed the same cloned interactive portal container pre-set to that page's organization, triggering `#sandbox-upsell-modal` after 2+ interactions.

---

## 5. Detailed Footer (Matched to Kaushal Hub + SNN Eduworld Pvt. Ltd.)
Every page must include a rich, multi-column footer modeled on `https://kaushalhub.in/`:
- **Column 1 (Brand)**: Official Edubate logo, short tagline, and *"Edubate — An initiative of SNN Eduworld Pvt. Ltd."*
- **Column 2 (Platform & Explore)**: Links to `index.html`, `features.html`, `pricing.html`, `about.html`, `contact.html`.
- **Column 3 (Solutions)**: Links to `solutions/schools.html`, `solutions/colleges.html`, `solutions/coaching.html`, `solutions/incubators.html`, `solutions/general.html`.
- **Column 4 (Get in Touch + Small Map)**:
  - Company: **Edubate** (*An initiative of SNN Eduworld Pvt. Ltd.*)
  - Office Address: **`C-26, C Block, Sector 59, Noida, Uttar Pradesh 201309`**
  - Email & Phone: **`hello@edubate.in`** · **`+91-9318497057`**
  - **Small Embedded Map**: Compact Google Maps `<iframe>` showing Sector 59, Noida + a `"Get Directions"` link.
- **Bottom Bar**: `© 2026 Edubate · An initiative of SNN Eduworld Pvt. Ltd. All rights reserved.` + clickable links to `privacy.html` and `terms.html` + Social links.
