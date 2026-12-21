"""Regenerate the SEO <head> block (title, meta, canonical, OG/Twitter, favicons, JSON-LD) of every page. Run: python3 tools/seo_head.py .  Body content is never touched. tools/faq.json mirrors the FAQ on pricing.html."""
import html, json, re, sys
from pathlib import Path

ROOT = Path(sys.argv[1])
SITE = "https://www.edubate.in"
OG_IMAGE = f"{SITE}/og-image-1200x630.png"
TODAY = "2026-12-05"

ORG = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": f"{SITE}/#organization",
    "name": "Edubate",
    "alternateName": ["Edubate LMS", "EduBate", "Edu Bate", "Edubate Learning Experiential Platform"],
    "description": "Edubate is a white-labeled SaaS learning platform (LMS) for schools, colleges, coaching institutes, incubators and corporate training teams.",
    "url": f"{SITE}/",
    "logo": {"@type": "ImageObject", "url": f"{SITE}/android-chrome-512x512.png", "width": 512, "height": 512},
    "image": OG_IMAGE,
    "slogan": "Learning Experiential Platform",
    "areaServed": {"@type": "Country", "name": "India"},
    "knowsAbout": ["Learning management system (LMS)", "White-label LMS", "Live online classes", "Self-paced online courses",
                   "AI course creation", "Admissions CRM", "Corporate training"],
    "email": "hello@edubate.in",
    "telephone": "+91 93197 06153",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "C-26, C Block, Sector 59",
        "addressLocality": "Noida",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "201309",
        "addressCountry": "IN",
    },
    "contactPoint": [
        {
            "@type": "ContactPoint",
            "contactType": "sales",
            "email": "hello@edubate.in",
            "telephone": "+91 93197 06153",
            "areaServed": "IN",
            "availableLanguage": "en",
        },
        {
            "@type": "ContactPoint",
            "contactType": "sales",
            "email": "hello@edubate.in",
            "telephone": "+91 93184 97057",
            "areaServed": "IN",
            "availableLanguage": "en",
        },
    ],
    "parentOrganization": {
        "@type": "Organization",
        "@id": "https://www.edubate.in/#snn-eduworld",
        "name": "SNN Eduworld Pvt. Ltd.",
        "legalName": "SNN Eduworld Pvt. Ltd.",
        "subOrganization": [
            {"@type": "Organization", "name": "Kaushal Hub", "url": "https://kaushalhub.in/"},
            {"@id": f"{SITE}/#organization"},
        ],
    },
    "sameAs": ["https://www.linkedin.com/company/edubate/"],
    # sameAs: add YouTube/Instagram URLs here once confirmed (those footer links are still placeholders).
}
WEBSITE = {
    "@type": "WebSite",
    "@id": f"{SITE}/#website",
    "url": f"{SITE}/",
    "name": "Edubate",
    "alternateName": ["Edubate LMS", "EduBate"],
    "inLanguage": "en-IN",
    "publisher": {"@id": f"{SITE}/#organization"},
}

# path: (title, description, page @type, breadcrumb trail [(name, path)] or None)
PAGES = {
    "index.html": ("Edubate | Learning Experiential Platform Under Your Brand",
        "Edubate is a white-label LMS for schools, colleges, coaching institutes and training teams, with live classes, AI course tools and admissions on one portal.",
        "WebPage", None),
    "features/index.html": ("LMS Features: Live Classes, AI Tools & Admissions | Edubate",
        "Edubate at a glance: six classroom formats, seven roles, AI course building, a live classroom, content safety, admissions, white-label and integrations.",
        "WebPage", [("Features", "features/index.html")]),
    "pricing/index.html": ("Pricing & Plans: Learning Platform from ₹5,999 | Edubate",
        "Edubate plans: Premium ₹5,999, Pro ₹12,999 and Max ₹24,999 a month + 18% GST, plus custom Enterprise. Save 20% yearly. Premium has a 14-day free trial.",
        "WebPage", [("Pricing", "pricing/index.html")]),
    "about/index.html": ("About Us: An Initiative of SNN Eduworld | Edubate",
        "Edubate is the white-labeled Learning Experiential Platform for schools, colleges, coaching institutes, incubators and training teams, by SNN Eduworld Pvt. Ltd.",
        "AboutPage", [("About", "about/index.html")]),
    "contact/index.html": ("Book a Demo & Contact Us | Edubate",
        "Book an Edubate demo: hello@edubate.in, +91 93197 06153 or +91 93184 97057. Office: C-26, C Block, Sector 59, Noida. An initiative of SNN Eduworld Pvt. Ltd.",
        "ContactPage", [("Contact", "contact/index.html")]),
    "privacy/index.html": ("Privacy Policy | Edubate",
        "Read how Edubate, an initiative of SNN Eduworld Pvt. Ltd., Noida, collects, uses, shares and protects personal data on its website and learning platform.",
        "WebPage", [("Privacy Policy", "privacy/index.html")]),
    "terms/index.html": ("Terms & Conditions | Edubate",
        "Edubate Terms & Conditions: the agreement for using the Edubate website and white-labeled learning platform, an initiative of SNN Eduworld Pvt. Ltd., Noida.",
        "WebPage", [("Terms & Conditions", "terms/index.html")]),
    "solutions/schools/index.html": ("LMS for Schools (K-12): One Branded Portal | Edubate",
        "Edubate gives K-12 schools one safe, branded portal for classes, homework, notices, admissions and reports, with AI for teachers and moderation parents trust.",
        "WebPage", [("Schools (K-12)", "solutions/schools/index.html")]),
    "solutions/colleges/index.html": ("LMS for Colleges & Universities | Edubate",
        "One Edubate platform for every department and campus: campus hierarchy, role-based dashboards and rubric-based assessment that stays consistent at scale.",
        "WebPage", [("Colleges & Universities", "solutions/colleges/index.html")]),
    "solutions/coaching/index.html": ("LMS & Admissions CRM for Coaching Institutes | Edubate",
        "Edubate helps coaching institutes turn enquiries into enrolled students: a built-in CRM, AI-built notes and test series, and every batch format under your name.",
        "WebPage", [("Coaching Institutes", "solutions/coaching/index.html")]),
    "solutions/incubators/index.html": ("LMS for Incubators & Franchise Networks | Edubate",
        "Edubate helps incubators and franchise networks push one playbook to every cohort and centre, with local moderators, visiting mentors and a head-office view.",
        "WebPage", [("Incubators & Franchise Networks", "solutions/incubators/index.html")]),
    "solutions/general/index.html": ("Corporate Training & L&D Portal | Edubate",
        "Edubate gives corporate L&D teams and independent educators a branded training portal, live in days, replacing scattered apps for calls, files and payments.",
        "WebPage", [("Corporate L&D & Others", "solutions/general/index.html")]),
}


VIDEOS = []  # the V2 home page has no walkthrough videos


FAQ = json.load(open(Path(__file__).with_name("faq.json")))

PLANS = [  # facts exactly as shown on pricing/index.html (V2)
    ("Edubate Premium", "For coaching institutes starting online, under the Edubate name", 5999, 57590,
     "300 active learners; 5 teachers; all 6 class formats (live, webinar, self-paced); 250 GB video storage; your logo and colours; 14-day free trial."),
    ("Edubate Pro", "For growing institutes that want their own brand, domain and admissions", 12999, 124790,
     "Everything in Premium, plus white-label (your domain, no Edubate branding), open registration link for admissions, discussion forum and session recordings, 1,000 learners, 15 teachers, 1 TB video storage."),
    ("Edubate Max", "For multi-centre institutes and franchise networks", 24999, 239990,
     "Everything in Pro, plus 3,000 learners, 40 teachers, up to 10 institutes under one account, 2 TB video storage and a dedicated success manager."),
]


def pricing_nodes():
    url = url_for("pricing/index.html")
    offers = []
    for name, tagline, monthly, yearly, desc in PLANS:
        for amount, unit, label in ((monthly, "MON", "monthly"), (yearly, "ANN", "yearly")):
            offers.append({
                "@type": "Offer",
                "name": f"{name} ({label})",
                "price": amount,
                "priceCurrency": "INR",
                "priceSpecification": {"@type": "UnitPriceSpecification", "price": amount, "priceCurrency": "INR",
                                       "unitCode": unit, "valueAddedTaxIncluded": False},
                "itemOffered": {"@type": "Service", "name": name, "description": f"{tagline}. {desc}",
                                "provider": {"@id": f"{SITE}/#organization"}},
                "url": url,
            })
    return [
        {"@type": "OfferCatalog", "@id": f"{url}#plans", "name": "Edubate plans", "itemListElement": offers,
         "description": "Prices in INR; 18% GST is added to every plan. Yearly billing saves 20%. Enterprise (universities, school groups and government programmes) is priced on an annual contract."},
        {"@type": "FAQPage", "@id": f"{url}#faq", "isPartOf": {"@id": f"{url}#webpage"},
         "mainEntity": [{"@type": "Question", "name": q.rstrip(" +"),
                         "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQ]},
    ]


def url_for(path):
    return f"{SITE}/" + (path[:-len("index.html")] if path.endswith("index.html") else path)



def graph_for(path, title, desc, ptype, trail):
    url = url_for(path)
    page = {
        "@type": ptype,
        "@id": f"{url}#webpage",
        "url": url,
        "name": title,
        "description": desc,
        "inLanguage": "en-IN",
        "isPartOf": {"@id": f"{SITE}/#website"},
        "about": {"@id": f"{SITE}/#organization"},
        "primaryImageOfPage": {"@type": "ImageObject", "url": OG_IMAGE},
    }
    graph = [ORG, WEBSITE, page]
    if path == "pricing/index.html":
        graph += pricing_nodes()
    if path == "index.html":
        for vid, poster, name, desc, dur in VIDEOS:
            graph.append({
                "@type": "VideoObject",
                "@id": f"{SITE}/#video-{vid}",
                "name": name,
                "description": desc,
                "thumbnailUrl": f"{SITE}/assets/portal/{poster}",
                "contentUrl": f"{SITE}/assets/portal/{vid}.mp4",
                "uploadDate": "2026-12-05T17:27:09+05:30",
                "duration": dur,
                "inLanguage": "en-IN",
                "publisher": {"@id": f"{SITE}/#organization"},
            })
    if trail:
        items = [{"@type": "ListItem", "position": 1, "name": "Home", "item": f"{SITE}/"}]
        for i, (name, p) in enumerate(trail, start=2):
            items.append({"@type": "ListItem", "position": i, "name": name, "item": url_for(p)})
        graph.append({"@type": "BreadcrumbList", "@id": f"{url}#breadcrumb", "itemListElement": items})
        page["breadcrumb"] = {"@id": f"{url}#breadcrumb"}
    return {"@context": "https://schema.org", "@graph": graph}


def head_block(path, title, desc, ptype, trail):
    pre = "../" * path.count("/")
    e = lambda s: html.escape(s, quote=True)
    url = url_for(path)
    ld = json.dumps(graph_for(path, title, desc, ptype, trail), ensure_ascii=False, indent=2).replace("</", "<\\/")
    ld = "\n".join("  " + l for l in ld.splitlines())
    gsc = ""
    if path == "index.html":
        gsc = (
            "  <!-- Google Search Console verification (home page only). -->\n"
            '  <meta name="google-site-verification" content="XNXNCDzY4cczQtACZKmDwkze1bO61KfACFJd1KBTOfA" />\n'
        )
    return f"""<title>{e(title)}</title>
  <meta name="description" content="{e(desc)}" />
  <link rel="canonical" href="{url}" />
{gsc}  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Edubate" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:url" content="{url}" />
  <meta property="og:title" content="{e(title)}" />
  <meta property="og:description" content="{e(desc)}" />
  <meta property="og:image" content="{OG_IMAGE}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Edubate — white-labeled learning platform" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{e(title)}" />
  <meta name="twitter:description" content="{e(desc)}" />
  <meta name="twitter:image" content="{OG_IMAGE}" />
  <meta name="theme-color" content="#1D4ED8" />
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/android-chrome-192x192.png" type="image/png" sizes="192x192" />
  <link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48" />
  <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
  <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
  <link rel="manifest" href="/site.webmanifest" />
  <script type="application/ld+json">
{ld}
  </script>
  <script src="{pre}analytics.js" defer></script>"""


for path, (title, desc, ptype, trail) in PAGES.items():
    assert len(title) <= 60, (path, len(title))
    assert 120 <= len(desc) <= 160, (path, len(desc))
for path, (title, desc, ptype, trail) in PAGES.items():
    f = ROOT / path
    s = f.read_text()
    end = r"<script src=\"[^\"]*analytics\.js\" defer></script>" if "analytics.js" in s else r"<link rel=\"manifest\" href=\"[^\"]*\" />"
    pat = re.compile(r"<title>.*?" + end, re.S)
    assert len(pat.findall(s)) == 1, path
    s = pat.sub(lambda m: head_block(path, title, desc, ptype, trail), s)
    f.write_text(s)
    print(f"{path}: title {len(title)}, desc {len(desc)}")
