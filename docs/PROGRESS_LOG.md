# Edubate Website — Progress Log

- [Init] Initialized `PROGRESS_LOG.md` for token-safe incremental tracking.
- [Step 1] `PORTAL_NOTES.md` and 4 screenshots in `assets/portal/` already captured from read-only portal exploration.
- [styles.css] Upgraded to Edubate Light Blue (#38BDF8/#0EA5E9/#E0F2FE) & Warm Yellow (#FACC15/#EAB308) palette with liquid-glass (backdrop-filter: blur) cards and dropdown styles.
- [index.html] Updated to Light Blue & Yellow liquid-glass theme, replaced top-level org links with "Our Organization" dropdown, added #edubate-sandbox-mount, #org-lead-modal, and #sandbox-upsell-modal.
- [script.js] Implemented 5-second delayed #org-lead-modal trigger (with sessionStorage dismissal) and kept screenshot switcher + demo form handlers.
- [sandbox.js] Created interactive Edubate portal clone inside #edubate-sandbox-mount with Add User, Create Classroom/Batch, Live Class/Session controls, and 2-workflow #sandbox-upsell-modal trigger (dummy client-side state only).
- [solutions/*.html] Created 5 tailored solution pages (schools.html, colleges.html, coaching.html, incubators.html, general.html) with Light Blue & Yellow theme, #edubate-logo-placeholder, and "Our Organization" dropdown.
- [Handoff] Remaining for Gemini: connect #demo-form and #org-modal-form to a real backend, add Open Graph/SEO meta tags and favicon, and deploy to GitHub Pages.

## 2026-12-05 — CLAUDE.md / CONTENT_BRIEF.md alignment pass
- [Theme] Rewrote `styles.css` to the Yellow & Light Blue liquid-glass system: `blur(16px)` glass surfaces with slate-200 borders, `.glass-nav`, `.tag-sky` / `.tag-yellow`, yellow CTA + ghost buttons, focus rings, sober modal fade-in, reduced-motion support. `index.html` now uses `edubate-bg`.
- [index.html] Removed every coding-lab / compiler reference and all `assets/portal/*.png` screenshots (they showed another brand's logo, "Coding" plan names and a personal email). Replaced with an HTML sample-data dashboard on `youracademy.edubate.in`. Rebuilt sections from CONTENT_BRIEF: 6 formats, 5 AI tools, live classroom, 7 roles, solutions directory, white-label/safety/admissions USPs, integrations, FAQ, OG meta.
- [Navbar] Single "Our Organization" dropdown (Schools, Colleges & Universities, Coaching Institutes, Incubators & Franchise Networks, Corporate L&D & Others) on desktop + grouped block in the mobile menu; now opens on hover, click/tap and keyboard (Esc closes).
- [script.js] `#org-lead-modal` never opens on load: shows 5s after load OR once 30% of the page is scrolled, once per session, waits if the sandbox upsell modal is open; Esc/backdrop/close dismiss. Submitting routes school→schools.html, college→colleges.html, coaching→coaching.html, incubator→incubators.html, other→general.html.
- [sandbox.js] Rebuilt the interactive mini-portal at `youracademy.edubate.in` (sample data, no network calls, all user input HTML-escaped). 5 sections: Users & Roles (all 7 roles with descriptions + live terminology renaming), Classrooms (all 6 formats with "best for" hints), Live Classroom (whiteboard hand-off, screen share, cloud recording, attendance, stopwatch/countdown timer, coverage logged at class end → summary), AI Course Builder (Brief → Blueprint → Lessons → AI video → human review), Admissions & EduCoins (New → Awaiting Pay → Razorpay → Assessment → Enrolled pipeline + EduCoins leaderboard). `#sandbox-upsell-modal` still opens after 2+ distinct workflows (and defers to the org modal if that is open).
- [solutions/*.html] Regenerated all 5 pages from one template: shared glass navbar with "Our Organization" dropdown (current page marked) + mobile menu, OG meta, segment-specific pain points and 6 USPs from CONTENT_BRIEF §3, recommended formats, 5 AI tools, roles + 5 integrations, contact form, `../script.js`. Incubators page re-scoped to Incubators, Accelerators & Franchise Networks (no coding content).
- [Verify] Banned-term scan (coding/compiler/Blockly/Python/AptCoder/AptCortex/portal screenshots) is clean across all site files; logo placeholder present in navbar + footer on all 6 pages. Headless jsdom tests: 26/26 pass (modal hidden at 4s, shown at 5s or on 30% scroll, dismissal remembered, routing fires; dropdown click/outside-close; all sandbox flows; upsell after 2 workflows; no runtime errors). A visual browser check could not be run in this session.
- [Pending] `robots.txt` / `sitemap.xml` (need the final domain), `og:image`, a real backend for `#demo-form`, final logo in `#edubate-logo-placeholder`. `assets/portal/*.png` are no longer referenced and should not be published (they show other branding and a personal email).

## 2026-12-05 (pass 2) — Multi-page rebuild
- [Portal] User signed in themselves; explored read-only (Dashboard, Users → Create user dialog, Classrooms list + Create Classroom wizard steps 1–2 incl. all 6 template property sets, classroom detail, AI course materials board + creator form, Admissions, Competitions). Nothing created/edited/deleted; no live room joined.
- [assets/portal] Saved 9 masked JPG screenshots (logo → Edubate tile, personal data blurred, coding wording replaced) + 2 MP4 walkthroughs (`walkthrough-classroom.mp4`, `walkthrough-tour.mp4`) with posters via ffmpeg crossfades.
- [PORTAL_NOTES.md] Rewritten from this exploration: shell/visual language, exact field names and steps for Create user and Create Classroom, template property matrix, admissions stages, course-materials creator. No PII recorded.
- [styles.css] New editorial design system: Fraunces display + Manrope body, ink/sky/sun tokens, eyebrow labels, ruled lists, data tables, browser frames for real media, segmented org selector, glass nav/modals, dark multi-column footer, reduced-motion support. No 3-column badge grids or purple gradients.
- [Pages] Generated 12 static pages with one shared navbar ("Our Organization" dropdown with routing, Home/Features/Pricing/About/Contact, Book a Demo) and footer: index, features, pricing, about, contact, privacy (placeholder), terms (placeholder), solutions/{schools,colleges,coaching,incubators,general}.
- [index.html] Asymmetric hero with real walkthrough video, "Try Interactive Demo Portal" → `#demo-portal-modal` (org selector + cloned portal), inline "Select your organization" tabs with tailored use cases, real-screenshot walkthrough section, formats table from the portal template matrix, AI review section, safety ladder, `#org-lead-modal`, `#sandbox-upsell-modal`.
- [Footer] Modeled on kaushalhub.in: brand + "An initiative of SNN Eduworld Pvt. Ltd.", Platform & Explore, Our Organization, Get in Touch (C-26, C Block, Sector 59, Noida 201309, email/phone placeholders, embedded Google Map, Get Directions), bottom bar © 2026 SNN Eduworld Pvt. Ltd. + Privacy/Terms + social placeholders.
- [pricing.html] Three tiers with explicit [Confirm] placeholders for prices, limits and plan contents; plan-limit table from the real dashboard; FAQ.
- [script.js] Rewritten for all pages: accessible modals (Esc/backdrop/focus return), mobile menu, "Our Organization" dropdown (click/keyboard, remembers choice), home org tabs (arrow keys, restores last org), video pause/play (respects reduced motion), demo pop-up with org selector + `index.html?demo=<org>` deep link, contact form validation, `#org-lead-modal` at 7s or 25% scroll (once per session, waits if another modal is open) capturing Name / Organization Type / Email / optional Phone and redirecting to the matching `solutions/*.html`.
- [sandbox.js] Cloned portal (white icon rail, #EEF3F9 canvas, blue titles, portal pills) with 7 views: Dashboard, Users (exact Create user dialog: 6 account-type tiles with FULL state, Institute*, Grade/level*, Temporary Password, First/Last Name*, Date of Birth*, Gender*, Parent Name), Classrooms (list + 5-step "Classrooms · Setup" wizard with the real template property matrix; nothing created until Review), Live room, AI course materials (3-step creator → blueprint → video generation → board columns), Admissions (New → Awaiting payment → Paid · Assessment → Enrolled), Competitions with EduCoins. Org profiles (school/college/coaching/incubator/other) switch terminology, institutes, levels, courses, staff and default template. Upsell modal after 2+ workflows. Mounted in the home pop-up and inline (pre-set) on each solutions page.
- [Verify] Headless jsdom suite: 642/642 checks pass (all 12 pages load without errors, every internal link/anchor/media resolves, footer content + map on every page, lead modal closed at 6s / open at 7s / opens on scroll, validation + routing, org tabs, demo preset + switching, create user (incl. escaping), full classroom wizard, AI flow, admissions, live timer, EduCoins, solution presets, contact validation). Headless Chrome renders reviewed for home, demo pop-up, footer, pricing, coaching; no horizontal overflow at 390px. Branding scan clean (no AptCoder/AptCortex/coding/compiler terms in site files).
- [Pending] Confirm email/phone, social URLs, prices/plan contents (marked [Confirm]), privacy & terms text; connect `#demo-form` and `#org-modal-form` to a backend; final logo into `#edubate-logo-placeholder`; robots.txt/sitemap.xml once the domain is known. Old `assets/portal/*.png` files (other branding) are unreferenced and should be removed before publishing.

## 2026-12-05 — Solutions nav, partners ribbon, comparison table, scroll-triggered lead modal, About restructure
- **Navbar:** "Our Organization" dropdown renamed to **Solutions** on all 12 pages (desktop + mobile, incl. menu aria-label). Order: Home · Features · Pricing · Solutions · About · Contact · Book a Demo. Footer column 3 keeps the "Our Organization" title per CLAUDE.md §5.
- **Ecosystem Partners ribbon (index.html):** continuous CSS marquee directly below the hero, labelled "Our Ecosystem Partners", 12 partners (FITT IIT Delhi, Microsoft, IIM Lucknow EIC, IIT Ropar, Kotak BizLab, DST, India Exim Bank, Cyran AI Solutions, SIDBI, NSDC, AICTE, Startup Punjab). Duplicate track is `aria-hidden`; pauses on hover/focus; static wrapped list under prefers-reduced-motion. Shown as typeset wordmarks — each item carries `data-logo="assets/partners/<slug>.svg"` so official logos can be dropped in once supplied/approved.
- **Comparison table (index.html #organizations):** replaced the tabbed "Select your organization" selector with a side-by-side table — columns Schools / Colleges / Coaching Institutes / Incubators / Corporate & Others; rows Classroom Formats, AI & Teaching Workflows, Content Safety, Admissions & Payments, Best-Fit Setup (content from CONTENT_BRIEF.md). Footer row links to each `solutions/*.html` page and opens the demo pop-up preset to that org. Sticky first column, horizontal scroll on small screens.
- **script.js:** removed the 7-second timer and the 25%-scroll trigger. `#org-lead-modal` now opens only once the end of the comparison table (`#org-comparison-end`) rises past the lower third of the viewport — IntersectionObserver, with a scroll-position fallback; once per session; waits if another pop-up is open. Fields (Name, Organization Type, Email, optional Phone) and redirect to the matching solutions page unchanged. Removed the obsolete org-tab code; "Try demo" buttons without a preset fall back to the visitor's saved org.
- **about.html:** restructured — "An initiative of SNN Eduworld Pvt. Ltd." badge in the hero; "Practical learning. Real-world impact." section; Vision and Mission blocks; values list; Ecosystem Partners grid (12); parent company + address.
- **Verified:** jsdom suite 680/680 (incl. no modal after 10s idle, opens only past the table via both IO and scroll paths, navbar text/order on every page, 12 partners, table rows/columns/links, About vision/mission/partners); banned-term scan clean; headless Chrome renders of index and about checked.

## 2026-12-05 — Brand kit, partner logos, 2x screenshots, pricing from PRICING_SPEC.md
- **Brand kit applied (all 12 pages):** `#edubate-logo-placeholder` replaced by the official SVG logos — `edubate-logo-horizontal-color.svg` in the navbar, `edubate-logo-horizontal-reverse.svg` in the navy footer (served from `assets/brand-kit/01-logo/svg/`, aspect-correct width/height, never recoloured).
- **Favicons + OG:** copied the favicon set (ico/svg/16/32/48, apple-touch, Android 192/512) and `og-image-1200x630.png` to the site root; `site.webmanifest` rewritten with relative icon paths; every `<head>` now has icon/manifest links, `theme-color #1D4ED8`, `og:image` + `twitter:image`. (`og:image` is relative until the live domain is known — make it absolute at launch.)
- **Typography & colour (brand guidelines p.6–10):** self-hosted Sora 400/600/700 (headlines, -2% tracking) and Inter Regular/Medium/SemiBold (body, subset to Latin + ₹/✓, WOFF ~28 KB each) in `assets/fonts/`; Google Fonts removed. Ink → Midnight Navy `#0B1A3A`, body → Slate `#4B5563`, text-blue → Edubate Blue `#1D4ED8`; yellow CTAs + light-blue surfaces kept. Amber "spark" marker added only to genuine AI features (AI tool lists, AI pricing line).
- **Ecosystem Partners ribbon:** now the first block directly under the navbar on `index.html` (before the hero), built from all 12 logo images in `assets/partners/` — trimmed, normalised 2x WebP copies in `assets/partners/web/` (originals untouched), no plain-text names; duplicate loop track `aria-hidden` with empty alts; pause on hover; static under reduced motion. `about.html` Ecosystem Partners section shows the same 12 logos in a bordered grid.
- **Portal screenshots re-captured at true 2x:** user's signed-in staging session, strictly read-only (forms/dialogs opened and cancelled; wizard advanced to step 2 only; nothing created/edited/deleted). Each screen rendered at an 800×531 viewport and captured as four 2x tiles (local CSS scale only), stitched to 1600×1062. Masking done in the local DOM before capture: portal logo → Edubate mark, greeting/org/plan names neutralised, people/course rows blurred, certificate and placeholder text neutralised. Exported as WebP (40–80 KB each, smaller than the old 800px JPGs); old JPGs removed; both walkthrough MP4s rebuilt at 1600×1062 from the new stills. All `<img>` tags updated with intrinsic 2x dimensions.
- **Pricing (strictly PRICING_SPEC.md):** `pricing.html` rebuilt — launch-offer banner, "Simple pricing for every institute" + subtitle, Monthly/Yearly toggle (2 months free; yearly = 10× monthly with effective ₹/mo), 3 plan cards (Edubate Premium ₹5,999, Edubate Pro ₹12,999 "Most popular", Edubate Max ₹24,999) with spec CTAs, AI course builder/AI video "Custom pricing: talk to us", full 20-row comparison table (People/Classes/Selling/AI/Support) and the exact GST/trial footer note; FAQ rewritten from the spec. Home page gets a pricing preview section with the same banner, toggle and cards plus a link to the full comparison. No crossed-out prices, no competitor names.
- **Navbar/About/comparison table/lead modal:** already done in the previous pass ("Solutions" dropdown, kaushalhub-style About with Vision & Mission, side-by-side org comparison table, `#org-lead-modal` only after scrolling past that table) — re-verified.
- **Verified:** jsdom suite 922/922 (official logos + no placeholder on every page, favicon/OG/manifest present and resolvable, no old webfonts, no crossed-out prices, no competitor names, every link/anchor/media/head asset resolves, marquee = 12 distinct partner images first under the navbar, About = 12 logos, pricing banner/plans/monthly+yearly+effective prices/toggle/CTAs/20 table rows/GST + AI note, home pricing preview, lead-modal behaviour); branding scan clean (word-boundary match — `decoding="async"` is not "coding"); no horizontal overflow at 390px on any page (fixed an sr-only containment bug in the pricing table); headless Chrome renders of home, pricing and about reviewed.
- **Still pending:** confirm email/phone/social URLs; absolute `og:image` URL once the domain is live; backend for `#demo-form` / `#org-modal-form`; partner-logo usage permission; old unreferenced `assets/portal/*.png` files (dashboard.png, courses.png, coding-lab.png, white-label-settings.png) carry other branding and a non-compliant filename — delete before publishing.

## 2026-12-05 — Contact details, legal pages, footer & form consent links
- **Company & contact details** (Contact page + every footer): "Edubate — An initiative of SNN Eduworld Pvt. Ltd.", C-26, C Block, Sector 59, Noida, Uttar Pradesh 201309, hello@edubate.in (mailto), +91-9318497057 (tel). Map titles/meta updated; placeholder values removed.
- **Footer (CLAUDE.md §5)**: brand line "Edubate — An initiative of SNN Eduworld Pvt. Ltd.", columns Platform & Explore / Solutions / Get in Touch (with map + Get Directions); bottom bar "© 2026 Edubate · An initiative of SNN Eduworld Pvt. Ltd. All rights reserved." + Privacy Policy and Terms & Conditions links + social links.
- **terms.html** (18 sections) and **privacy.html** (15 sections) built from LEGAL_SPEC.md: glass hero with last-updated/contact card, sticky numbered table of contents, anchored sections, Grievance Officer contact block, cross-links between both pages. Uses the brand-kit logo/favicon, Sora/Inter, and yellow/light-blue accents.
- **Consent links on forms**: "By continuing/submitting, you agree to our Terms & Conditions and Privacy Policy" under the home lead modal (all pages) and the Contact demo form.
- **Checks**: jsdom suite 992/992 passing (every internal link + #anchor resolves across all 12 pages; footer/contact/legal assertions); banned-term scan clean; no horizontal overflow at 390px on terms, privacy, contact, home.
- **Open items**: legal text should be reviewed by legal counsel before launch (especially trial/refund and liability wording); social links are placeholders; og:image uses a relative URL (needs the final domain); unused old PNGs in assets/portal/ (dashboard.png, courses.png, coding-lab.png, white-label-settings.png) should be deleted before publishing.
- **Cleanup (2026-12-05)**: deleted the four unused pre-2x PNGs from `assets/portal/` (dashboard, courses, white-label-settings and the coding-named file); PORTAL_NOTES.md and HANDOFF.md updated to match.

## 2026-12-06 — CEO review (V2): clean URLs, home redesign, pricing, features, about, guided tour
- **Clean URLs**: every page moved into its own folder (`features/index.html`, `pricing/`, `about/`, `contact/`, `privacy/`, `terms/`, `solutions/*/`). All navbar, footer, in-page and script links (`script.js` routes) now use extensionless paths, written relative to each page so they resolve to `/features/`, `/solutions/schools/` etc. on edubate.in and also from a GitHub Pages project URL. Asset paths re-based (`../` / `../../assets/…`). Canonical + `og:url` per page; `og:image` is now absolute (`https://edubate.in/og-image-1200x630.png`). New `404.html` forwards old `*.html` links to the clean URLs.
- **Repo cleanup**: removed `sandbox 2.js`, `script 2.js`, `PROGRESS_LOG 2.md`, `ACTION_LOG.txt`, `PROMPT.md`, `HANDOFF.md`; moved `CONTENT_BRIEF.md`, `PRICING_SPEC.md`, `LEGAL_SPEC.md`, `PORTAL_NOTES.md`, `PROGRESS_LOG.md` into `docs/` (README.md + CLAUDE.md stay at root). Stopped tracking `.DS_Store`; added `.gitignore`.
- **Home**: hero carousel of 5 real 2x portal screens now spans from the headline to the CTA buttons (caption, dots, pause; stats moved below). Static comparison table replaced by an interactive **organization roulette** (spin or pick; tailored copy + a generated visual per segment: real screen backdrop with animated sample-data cards). "Five steps" section and overlapping screenshot replaced by **How an AI course is built** (Brief → Blueprint → Lessons & assessments → AI video → Review & publish; auto-advancing stepper, real screens for steps 1 and 5, animated illustrations for 2–4). Classroom formats rewritten ("Deliver live cohorts, 1-to-1 mentoring, webinars and self-paced programmes from one unified platform.") as a **carousel with floating captions** and an animated illustration per format. AI section sharpened ("AI builds the first draft. Your educators own the final word.") with **"and more…"** chips. Animated highlight on **youracademy** in youracademy.edubate.in. Pricing preview rebuilt to the new spec.
- **Pricing** (from docs/PRICING_SPEC.md): Founding 50 banner, 4 plans in one row (Premium ₹5,999, Pro ₹12,999, Max ₹24,999, Enterprise Custom), Monthly/Yearly **Save 20%** (₹4,799 / ₹10,399 / ₹19,999 a month; ₹57,590 / ₹1,24,790 / ₹2,39,990 a year), "+ 18% GST" next to every price, "Everything in Premium/Pro/Max, plus", "Every plan includes" strip, 4-column comparison table, spec footer note, refreshed FAQ. No payment-gateway claims, no crossed-out prices, no competitor names.
- **Features**: text cut down; capabilities shown as format thumbnails, a 7-role org chart, AI tool tiles + "and more…", a live-classroom illustration, a moderation flow + strike ladder, an admissions funnel, an annotated dashboard with hotspots, a white-label sign-in illustration and integration tiles. Razorpay removed from the integrations list.
- **About**: partners ribbon and admin-dashboard mockup removed; official stacked Edubate logo featured in a glass panel; new concise story (patchwork problem → one platform → the Woven Spark mark and "Learning that never stops"), vision & mission, SNN Eduworld Pvt. Ltd. block with contacts.
- **Demo portal tutorial** (`sandbox.js`): 7-step guided tour (organization → create user → create classroom → live classroom → AI content → admissions → competitions) with spotlight ring, pulsing sidebar icon, "Step X of 7", Back / Next → / Finish, Skip tutorial, arrow-key support. Auto-starts once per session when the demo pop-up opens or an embedded portal scrolls into view; "Take the tour" restarts it.
- **Fixes**: Terms trial wording aligned with the pricing spec (14 days, 30 min AI video, no card, OTP, one trial per institute; Enterprise listed); "facultys/batchs" typo on the Colleges and Coaching pages.
- **Checks**: 13 pages / 832 internal references (links, anchors, assets, canonical URLs) resolve with no `.html` links left; banned-term scan clean; no horizontal overflow at 390px on any page; no script errors; roulette, carousels, stepper, pricing toggle and the full tour exercised in the browser.
- **Open items**: Razorpay / "0% commission" claims still appear on the Schools, Coaching and Corporate solution pages, in the demo portal, and in Terms/Privacy (from LEGAL_SPEC) — conflicts with the pricing spec's "payment collected outside the platform"; confirm before removing. Social links are still placeholders. Legal text still needs counsel review.

## 2026-12-06 — V3: fluid widths, mobile pass, section guides, payment copy archived

**Fluid zoom-out scaling**
- Every page container now uses `max-w-site`, which reads `--site-max: min(1440px, max(76rem, 92vw))` (`styles.css` `:root` and each page's Tailwind config).
- Measured widths: 1216px at 1280, then 1440px at 1600, 1920 and 2560.

**Mobile (375 / 390 / 768)**
- An audit of all 12 pages at all 3 widths found zero horizontal overflow.
- Fixed: the demo frame bar on solution pages overflowed at 375. The URL now truncates and the bar keeps its buttons.
- Modals:
  - Lead and upsell modals cap their height at the viewport and scroll inside.
  - Tighter padding on phones, and 44px close buttons.
  - The demo pop-up has a compact header, and its org switcher scrolls sideways.
- Navigation:
  - The mobile menu button and links are 44px touch targets.
  - The menu closes on link tap or Escape, scrolls when it is tall, and switches its aria-label between Open and Close.
- Tables:
  - The solution-page format tables stack into labelled cards on phones (`data-label` is set by `script.js`).
  - The pricing comparison keeps feature names and group labels pinned while swiping, with a "Swipe sideways" hint.

**Demo portal tutorials (`sandbox.js`)**
- Main tour:
  - 7 steps in the home pop-up, including "Select your organization".
  - 6 steps on `solutions/*/` pages, where the org step is dropped because there is no switcher.
- Per-section guides: each sidebar section has its own mini-tutorial that spotlights its exact buttons, filters and workflows.
  - Dashboard: 5 steps.
  - Users: 6.
  - Classrooms: list 3, plus wizard steps when the wizard is open.
  - Live room: 5, plus the class-ended summary.
  - AI course materials: board 4, plus the form steps when the form is open.
  - Admissions: 4.
  - Competitions: 3.
- When guides play:
  - Each guide auto-plays the first time a section is opened in a session, after the main tour.
  - Replay anytime from the "?" button at the bottom of the portal sidebar, or the "Section guide" button in each section header.
  - A guide closes itself when you switch section.
- Also fixed plurals in the portal: "Faculty", not "Facultys"; "batches", not "batchs".

**Payment wording removed, archived**
- Razorpay and "0% commission" copy was removed from:
  - `solutions/schools|coaching|general`
  - the demo portal's Admissions view
  - `terms/`: the learner-fees bullet was removed.
  - `privacy/`: the gateway is no longer named.
- The original text and the replacement text are kept in the hidden file `docs/.archive/payment-gateway-copy.md`, ready to restore.

**About page**
- The bottom company block now reads "Edubate — An initiative of SNN Eduworld Pvt. Ltd."
- The story line now reads "So we set out to build…".

**Checks**
- Link check: 13 pages, 832 refs, 0 problems.
- Banned-term and Razorpay scan: clean.
- Tours and all 7 section guides exercised in the browser.

## 2026-12-07 — SEO re-applied on top of V2 (clean URLs)
- V2 (791f818/762f9f0) had dropped the SEO layer. Local SEO commit saved on branch `seo-backup`; `main` synced to origin/main; SEO re-applied without changing V2 design/copy.
- **Heads (12 pages, via `tools/seo_head.py`)**: titles (home "Edubate | Learning Experiential Platform Under Your Brand"), 120–160-char descriptions matching V2 copy (no payment-gateway wording), canonical/og:url on `https://www.edubate.in/<folder>/` (V2 had non-www `edubate.in`, which redirects), OG/Twitter, favicon set incl. 192px, JSON-LD (Organization+LocalBusiness with SNN Eduworld parent and Kaushal Hub sister brand; WebSite; breadcrumbs; pricing `FAQPage` from V2's 6 FAQs and `OfferCatalog` from V2's plans), `analytics.js` include. GSC verification tag restored on home. Video data dropped (V2 home has no videos).
- **404.html**: added 192px icon, apple-touch icon, analytics; V2's JS forwarder kept.
- **Redirect files** for the 11 old `.html` URLs → clean folders (canonical + meta refresh + JS), so Google's known URLs don't 404.
- **sitemap.xml** rebuilt with clean URLs + 8 portal screenshot image entries; **llms.txt** updated to clean URLs and V2 pricing; **llms-full.txt** regenerated from V2 pages and added to the deploy `cp` line; **site.webmanifest** restored (id/start_url/scope/lang/description).
- **CLAUDE.md**: added "SEO Essentials — Keep These" section. APTCODER footer line / JSON-LD entry NOT re-added (V2 CLAUDE.md forbids AptCoder) pending confirmation.

## 2026-12-24 — CTAs, booking pop-up, contact form, heading layout
- Removed the Founding 50 offer everywhere, including the per-plan "AI video minutes (first 50)" lines. The trial's 30 minutes of AI video stays.
- One demo CTA site-wide: "Book a demo" (`data-book-demo`) opens the booking pop-up built in `script.js`. Max and Edubate Enterprise use "Contact sales" → `contact/?topic=sales#book`.
- Booking rules (closed weekdays, `CLOSED_DATES`, time slots, 60 days ahead) are constants in `bookDemo()` in `script.js`.
- Contact form is general, with a topic dropdown. `FORM_ENDPOINT` in `script.js` is empty: until it is set, forms open the visitor's email app addressed to hello@edubate.in.
- Section headings fit one line on desktop (`one-line` classes in `styles.css`); organization codes (K12, UNI…) replaced with emoji.
- Added `tools/google-apps-script.gs` (runs inside the Google Sheet): saves demo bookings, enquiries and home pop-up leads, emails the team and the visitor, and refuses a demo slot that is already taken. Goes live once its /exec URL is in `FORM_ENDPOINT`.
- Franchise networks removed from the site: the segment is now "Incubators" only. Organization name is required in every form, including the home pop-up.
- Apps Script: team alerts now go to the addresses ticked in the sheet tab "Email settings" (Team, Sales, others); each row records who was emailed. Emails are sent from the Zoho mailbox hello@edubate.in once `zohoConnect` has run; team alerts fall back to Google if Zoho fails.
- Forms connected: `FORM_ENDPOINT` in `script.js` points to the Apps Script web app; a test booking from the site was saved.
