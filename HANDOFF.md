# Edubate Website — Handoff Checkpoint

## Completed Files & Sections
- **`PORTAL_NOTES.md`**: Structured summary of all 16 admin routes, dashboards, AI authoring pipelines, coding lab, 6 delivery modes, governance, and white-label settings.
- **`assets/portal/`**: 2x WebP portal screenshots and walkthrough MP4s (see PORTAL_NOTES.md).
- **`index.html`**: Responsive marketing & sales website branded exclusively as **Edubate**, featuring:
  - Navbar & Footer with `#edubate-logo-placeholder` intact
  - Hero section with interactive 4-tab live portal screenshot switcher
  - Verified platform metrics strip
  - `#features` (6 core capability cards)
  - `#usps` (white-label flexibility, App Copilot & Learner Assistant, compute metering)
  - `#use-cases` (Coding Bootcamps, K-12 & Coaching, Colleges & Universities, Corporate Training)
  - `#demo` (walkthrough request form)
- **`styles.css`** & **`script.js`**: Clean Tailwind-complementing styles and vanilla JS for mobile menu, screenshot tab switching, and demo form feedback.
- **`ACTION_LOG.txt`**: Step-by-step chronological log of all actions taken.

## Remaining Work / Next Steps
- **Logo Replacement**: Replace `#edubate-logo-placeholder` in `index.html` (navbar and footer) with the final Edubate SVG/PNG logo.
- **Form Backend**: Connect `#demo-form` in `script.js` / `index.html` to a real backend endpoint (e.g., Formspree, Web3Forms, or custom API).
- **Pricing Section**: Add a `#pricing` section if tiered SaaS/white-label pricing is ready.
- **SEO & Social Metadata**: Add Open Graph (`og:title`, `og:description`, `og:image`), Twitter cards, and `favicon.ico`.
- **GitHub Pages Deployment**: Push to GitHub and enable GitHub Pages (or add a GitHub Actions workflow).

## Key Platform USPs & Quirks to Remember
- **Strict Branding**: Never mention AptCoder or AptCortex anywhere in copy, comments, or metadata—use **Edubate** exclusively.
- **6 Delivery Modes**: Live group, Live private, Flexible live group, Live webinar, Self-paced scheduled, Self-paced open.
- **14 Feature Flags & 7 Vertical Presets**: Highlight that Edubate adapts terminology (learner/teacher/guardian/level) across K-12, Coaching, College, Medical, Skill Academy, and Corporate Training.
