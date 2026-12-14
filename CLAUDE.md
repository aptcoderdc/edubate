# CLAUDE.md — Edubate Website Project Guide (CEO Review & V2 Polish)

This file provides full context, rules, architecture, and build instructions for **Claude Code** working on the **Edubate** SaaS LMS website.

---

## 1. Strict Branding, Positioning & Clean URLs
- **Product & Company**: **Edubate** (*Learning Experiential Platform*), an initiative of **SNN Eduworld Pvt. Ltd.** (`C-26, C Block, Sector 59, Noida, Uttar Pradesh 201309`, `hello@edubate.in`, `+91 93197 06153` and `+91 93184 97057` — show both, new number first).
- **Strict SaaS Positioning**: Pure **B2B SaaS LMS platform**—NEVER mention code compilers, Blockly/codely, or coding-helper tools. Use **`EduCoins`** for reward coins. Never mention `AptCoder` or `AptCortex`.
- **Clean Extensionless URLs (CRITICAL)**:
  - The live site on GitHub Pages (`edubate.in`) must NOT show `.html` in the address bar (e.g., `edubate.in/`, `edubate.in/features/`, `edubate.in/pricing/`, `edubate.in/about/`, `edubate.in/contact/`, `edubate.in/solutions/schools/`).
  - Convert pages to directory-based clean routes (`features/index.html`, `pricing/index.html`, `about/index.html`, `contact/index.html`, `privacy/index.html`, `terms/index.html`, `solutions/schools/index.html`, etc.) and update all navbar, footer, and internal links to `/` or `/features/`, `/pricing/`, `/about/`, `/contact/`, `/solutions/schools/`, etc.

---

## 2. CEO Review Changes — Home Page (`index.html`)
1. **Hero Image / Carousel Size**:
   - Enlarge the right-hand hero portal carousel so it spans cleanly from the top headline (`Run your institution's learning on your own portal.`) down to the bottom CTA buttons—so the portal frame never looks cut off or incomplete.
2. **Organization Selector (Roulette / Interactive Switcher + Visuals)**:
   - Replace the static 5-column comparison table with an **interactive roulette / switcher style** across **Schools, Colleges, Coaching Institutes, Incubators, and Corporate & Others**.
   - Selecting an organization updates the content on one side (left/right) and displays a **custom generated visual / animated GIF / illustration** for that specific platform on the opposite side.
3. **Replace "Five steps. Nothing is created until you review it." (Fix Overlapping Screenshot)**:
   - Remove the overlapping classroom-setup screenshot and the old "creating users / course materials" steps.
   - Replace with **"How an AI Course is Built"**—a clean, attractive, client-friendly flow (e.g., 4–5 crisp visual steps showing how an educator goes from brief/syllabus to reviewed AI course).
4. **Rephrase & Upgrade the 6 Classroom Formats Section**:
   - Rephrase the headline *"Sell batches, 1-to-1s, webinars and recorded courses from one place."* into polished executive SaaS language (e.g., *"Deliver live cohorts, 1-to-1 mentoring, webinars, and self-paced programs from one unified platform."*).
   - Replace the plain 6-row table with an **interactive Carousel + Floating Caption Container** showing each format (**Live Group Class**, **Live Private Class**, **Flexible Live Group**, **Live Webinar**, **Self-Paced Scheduled**, **Self-Paced Open**) with its caption/details and a generated visual/GIF/video preview.
5. **Upgrade "AI drafts. Your people decide."**:
   - Make the headline and copy sharper and more compelling (e.g., *"AI builds the first draft. Your educators own the final word."*).
   - After the 5 AI tools, clearly add **"and more..."** (highlighting automated attendance, AI content moderation, daily summary briefs, etc.) so it doesn't feel limited to 5 items.
6. **Highlight `youracademy.edubate.in`**:
   - In the *"Your brand, your tools"* section, give **`youracademy`** in `youracademy.edubate.in` a clean, subtle **animated highlight** (e.g., animated underline/shimmer/badge).

---

## 3. Page-by-Page Changes (`features`, `pricing`, `about`, `contact`)
1. **`features/` (`features/index.html`)**:
   - Eliminate repeated text from `index.html`. Reduce copy length and present capabilities primarily through **pictorial formats, diagrams, generated GIFs, images, and short visual previews**.
2. **`pricing/` (`pricing/index.html`)**:
   - Rebuild strictly from **`PRICING_SPEC.md`** (4 plans in one row: **Edubate Premium ₹5,999**, **Edubate Pro ₹12,999**, **Edubate Max ₹24,999**, **Enterprise Custom**; Monthly / Yearly `Save 20%` toggle; `"EVERYTHING IN PREMIUM/PRO/MAX, PLUS"` predecessor bullets; Founding 50 offer banner; `"Every plan includes"` strip; full comparison table; `+ 18% GST` on every price; no payment gateway claims).
3. **`about/` (`about/index.html`)**:
   - Remove repeated content, remove the "Our Ecosystem Partners" ribbon, and remove the "Edubate Admin Dashboard" mockup from `about`.
   - Feature the **official Edubate logo** prominently and craft a fresh, creative story about Edubate & **SNN Eduworld Pvt. Ltd.**
4. **`contact/` (`contact/index.html`)**:
   - Keep the layout as-is; keep the form ready for Google Sheets / `hello@edubate.in` backend integration (pending sheet URL).

---

## 4. Guided Interactive Tutorial Inside Demo Portal (`sandbox.js`)
- Add a **step-by-step interactive onboarding tutorial overlay** inside the `#edubate-sandbox-mount` demo portal modal so first-time visitors immediately discover every interactive control (sidebar, buttons, forms):
  - **Step 1**: Select your Organization Type (Schools / Colleges / Coaching / Incubators / Corporate)
  - **Step 2**: Create a User (highlight sidebar/button)
  - **Step 3**: Create a Classroom
  - **Step 4**: Preview the Live Classroom
  - **Step 5**: Explore AI Content Creation
  - **Step 6**: Admissions Pipeline
  - **Step 7**: Competitions & Leaderboards
- Include `Step X of 7`, `Next →`, `Back`, and `Skip Tutorial` controls with a clean spotlight/highlight ring around the active UI element.

---

## 5. Repository Cleanup & Organization
- Clean up stray/duplicate files in the root folder (`sandbox 2.js`, `script 2.js`, `PROGRESS_LOG 2.md`, `ACTION_LOG.txt`, `PROMPT.md`, `HANDOFF.md`) and move internal planning/spec `.md` files (`CLAUDE.md`, `CONTENT_BRIEF.md`, `PRICING_SPEC.md`, `LEGAL_SPEC.md`, `PORTAL_NOTES.md`, `PROGRESS_LOG.md`) into a neat `docs/` folder (or keep `CLAUDE.md` + `README.md` at root and move the rest to `docs/`) so the GitHub repo root looks clean and professional.

---

## SEO Essentials — Keep These on Every Change (do not remove)
- **Every page `<head>`** is generated by `tools/seo_head.py` (run `python3 tools/seo_head.py .` after adding/renaming a page or changing copy). It writes: unique `<title>` (≤60 chars, home = "Edubate | Learning Experiential Platform Under Your Brand", others "… | Edubate"), meta description (120–160 chars), **canonical + og:url on `https://www.edubate.in/...` (with `www`, trailing `/`)**, OG/Twitter tags, the favicon set, JSON-LD (Organization/LocalBusiness, WebSite, breadcrumbs, pricing FAQ + plans) and the `analytics.js` include. Keep `tools/faq.json` and the `PLANS` list in sync with `pricing/index.html`.
- **Google Search Console verification tag** in `index.html` (`google-site-verification` … `XNXNCDzY4cczQtACZKmDwkze1bO61KfACFJd1KBTOfA`) — removing it un-verifies Search Console.
- **Google Analytics**: `analytics.js` (GA4 `G-C2V6JTYZJ3`, live domain only) must stay included on every page.
- **`sitemap.xml`** lists the clean URLs (`https://www.edubate.in/features/` …); update it when pages change. `robots.txt`, `llms.txt` and `llms-full.txt` (`python3 tools/build_llms_full.py .`) stay in the root and in the deploy `cp` line.
- **Old `.html` addresses** (`features.html`, `solutions/schools.html` …) are small redirect files to the clean URLs — keep them so old Google links don't 404.
