# Edubate — White-Labeled B2B SaaS LMS Website

Official marketing and product website for **Edubate** (*Learning Experiential Platform*), an initiative of **SNN Eduworld Pvt. Ltd.**

---

## Pages & Structure (clean URLs)

Every page lives in its own folder, so the address bar never shows `.html`:

| URL | File | What it is |
|---|---|---|
| `/` | `index.html` | Home: partner ribbon, hero portal carousel, organization roulette, "How an AI course is built", classroom-formats carousel, pricing preview, demo portal pop-up |
| `/features/` | `features/index.html` | Capabilities as diagrams and visuals |
| `/pricing/` | `pricing/index.html` | 4 plans, Monthly/Yearly (Save 20%), comparison table — from `docs/PRICING_SPEC.md` |
| `/about/` | `about/index.html` | The Edubate story, vision & mission, SNN Eduworld Pvt. Ltd. |
| `/contact/` | `contact/index.html` | Demo request form, office address and map |
| `/privacy/`, `/terms/` | `privacy/index.html`, `terms/index.html` | Legal pages — from `docs/LEGAL_SPEC.md` |
| `/solutions/schools/` … `/solutions/general/` | `solutions/*/index.html` | Organization pages with an embedded demo portal |
| — | `404.html` | Not-found page; forwards old `*.html` links to the clean URLs |

Internal links are written relative to each page (e.g. `../pricing/`), so they resolve to the same clean URLs on `edubate.in` and also work from a GitHub Pages project URL.

### Core Assets & Scripts
- `styles.css` — Brand tokens, Liquid-Glass surfaces and all components
- `script.js` — Navigation, Solutions dropdown, carousels, organization roulette, AI-course stepper, pricing toggle, scroll-triggered lead modal, forms
- `sandbox.js` — Interactive demo portal (organization-specific) with the 7-step guided tutorial
- `assets/` — Brand kit (`brand-kit/`), fonts (`fonts/`), partner logos (`partners/`), portal screenshots and walkthroughs (`portal/`)
- Root favicons & manifest — `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og-image-1200x630.png`, `site.webmanifest`

### Docs
Internal specs and logs live in `docs/`: `CONTENT_BRIEF.md`, `PRICING_SPEC.md`, `LEGAL_SPEC.md`, `PORTAL_NOTES.md`, `PROGRESS_LOG.md`. `CLAUDE.md` stays at the root.

---

## Preview Locally

Run a lightweight static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser. (Opening the files directly with `file://` won’t resolve folder URLs like `features/`.)

---

## Deploy to GitHub Pages

1. Push this repository to GitHub (e.g., `main` branch).
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. *(Optional)* Add a `CNAME` file in the root if connecting a custom domain.

---

## Contact

- **Edubate** — *An initiative of SNN Eduworld Pvt. Ltd.*
- **Address**: C-26, C Block, Sector 59, Noida, Uttar Pradesh 201309
- **Email**: `hello@edubate.in`
- **Phone**: `+91 93197 06153`, `+91 93184 97057`
