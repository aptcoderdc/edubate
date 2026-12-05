# Edubate — White-Labeled B2B SaaS LMS Website

Official marketing and product website for **Edubate** (*Learning Experiential Platform*), an initiative of **SNN Eduworld Pvt. Ltd.**

---

## Pages & Structure

- `index.html` — Home page (Ecosystem Partners marquee, Hero, high-res portal showcase, interactive organization comparison table, scroll-triggered lead modal, and pop-up interactive demo portal)
- `features.html` — Full platform capabilities (6 classroom formats, 7 roles, 5 AI tools, live classroom, AI content moderation, admissions CRM, and native integrations)
- `pricing.html` — Launch plans (**Edubate Premium**, **Edubate Pro**, **Edubate Max**) with Monthly/Yearly toggle and full feature comparison table
- `about.html` — About Edubate, Vision & Mission, Ecosystem Partners, and SNN Eduworld Pvt. Ltd.
- `contact.html` — Demo request form, office address, and embedded map
- `privacy.html` & `terms.html` — Privacy Policy and Terms & Conditions
- `solutions/` — Tailored solution pages with organization-specific interactive portal demos:
  - `solutions/schools.html`
  - `solutions/colleges.html`
  - `solutions/coaching.html`
  - `solutions/incubators.html`
  - `solutions/general.html`

### Core Assets & Scripts
- `styles.css` — Custom styling, Liquid-Glass surfaces, and responsive utilities
- `script.js` — Navigation, Solutions dropdown, scroll-triggered lead modal, and form handling
- `sandbox.js` — Cloned interactive portal demo container with organization-specific workflows
- `assets/` — Brand kit (`brand-kit/`), partner logos (`partners/`), and portal screenshots (`portal/`)
- Root favicons & manifest — `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og-image-1200x630.png`, `site.webmanifest`

---

## Preview Locally

Run a lightweight static server from this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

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
- **Phone**: `+91-9318497057`
