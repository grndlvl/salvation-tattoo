# Salvation Tattoo Studio — website

Single-page marketing site for Salvation Tattoo Studio in Martinez, Georgia. It is a dependency-free static site at
runtime, prepared for GitHub Pages with automated linting and WCAG checks.

## Files

```text
index.html                         Content, metadata, and JSON-LD
styles.css                        Responsive design system and layouts
script.js                         Accessible mobile navigation
images/                           Optimized served assets and social image
design/originals/                 Unserved source assets from the existing site
design/research.md                Facts, benchmark, and design rationale
robots.txt / llms.txt             Search and answer-engine guidance
sitemap.xml / CNAME / .nojekyll   Domain and Pages plumbing
tests/a11y/                       Playwright + axe and Pa11y test harness
.github/workflows/deploy-pages.yml Quality-gated GitHub Pages deployment
```

## Local development

```bash
npm install
python3 -m http.server 8000
```

Open `http://localhost:8000`. The shipped site has no build step and no runtime dependencies.

Quality gates:

```bash
npm run lint
npx playwright install chromium
npm run a11y
```

## Brand and design

- Palette: near-navy `#06052c`, cream `#f5eddf`, mint `#9fc2a7`, lavender `#ad8bea`, and gold `#c09218`, derived
  directly from the owner-supplied logo.
- Primary mark: the owner-supplied single-line lavender wordmark. The stacked and navy alternatives are archived in
  `design/originals/`; the earlier circular mark remains the compact favicon.
- Fonts: Archivo for clean, confident headings and DM Sans for friendly body copy.
- Signature move: the studio's real awards-and-art display leads a cream-and-lavender split hero; the supplied wordmark,
  rounded panels, and small gold star details carry the existing brand language through the rest of the site.
- Accessibility: skip link, semantic landmarks, visible focus, keyboard-operable menu and disclosures, meaningful alt
  text, reduced-motion behavior, and responsive reflow.

## Assets and sources

The logo, studio exterior, artist portraits, and tattoo photographs came from the business’s public website,
`salvationtattoostudio.com`, and were optimized into WebP/JPEG pairs. Source URLs and the design benchmark are
documented in `design/research.md`. The owner should replace them with original exports if higher-quality or newer
images are available.

## ⚠️ Verify before launch

Everything below was compiled from public business sources and should be confirmed by the owner before the new site
replaces the current site:

- Address and phone: 3564 River Watch Pkwy, Martinez, GA 30907; 762-328-8591.
- Hours: Tuesday–Saturday, 12–6 PM. Confirm whether these are walk-in, front-desk, or appointment hours and whether
  Sunday/Monday should explicitly say closed.
- Artist roster: Brooke Ayers, Sydney, and Berke Jewell are on the current artist page; Bredee appears only as a
  separate Instagram booking link. Confirm roster, titles, pronouns, bios, and preferred booking URLs.
- Artist experience: Brooke “since 2010” and Sydney “since 2014” are taken from the current studio site.
- Services: tattoos and permanent makeup are published. No pricing has been added.
- Accessibility: the current site describes the physical studio as ADA compliant. Confirm specific accessible entrance,
  parking, restroom, and accommodation details before expanding this claim.
- Awards and ratings: the existing site claims 25+ awards, a five-star Google rating with 145+ reviews, and several
  Brooke Ayers awards. These time-sensitive claims were intentionally omitted from prominent site copy and structured
  data pending verification.
- Origin story and faith-forward positioning: adapted conservatively from the current About page; owner should approve
  the wording.
- Portfolio attribution: style labels and artist credits follow the current Styles page. Confirm each photo and credit
  before launch.
- Image rights: images were sourced only from the business’s existing public website for a proposed redesign. Confirm
  permission and replace with owner-supplied masters where possible.
- Custom domain: no `CNAME` is currently deployed. Add `www.salvationtattoostudio.com` only when the DNS and Wix
  cutover are ready; canonical and social metadata already use the intended production URL.
- Contact flow: this static site sends visitors to artist-specific booking destinations or the studio phone; it does not
  submit a contact form.

## Deploy

The workflow deploys from `main` only after HTML, CSS, formatting, axe-core, Pa11y, keyboard, reflow, and reduced-motion
checks pass. In GitHub, enable **Settings → Pages → Source: GitHub Actions**. Do not point the custom domain to Pages
until the owner approves the verify list.
