# Google Indexing & AdSense Setup Guide

This document explains everything done in the Astro migration so Google can crawl, index, and approve **Printing Tools** for **Google AdSense**, plus the manual steps you need to complete in Google Search Console and Google AdSense.

---

## 1. Why the Previous Site Was Not Indexed in Google

The previous Vite + React Single Page Application had several blockers for search engines:

1. **HTTP 404 redirect hack (`public/404.html`)**: GitHub Pages returned an HTTP `404` status code for every sub-route (`/invoice-duplicator`, `/pdf-merge`, etc.) before JavaScript redirected via `?/path`. Crawlers treat `404` responses as missing pages and drop them from the index.
2. **Empty initial HTML (`<div id="root"></div>`)**: All page headings, descriptions, and `<meta>` tags via `react-helmet-async` only existed after client-side JavaScript executed.
3. **Incomplete `sitemap.xml`**: Newer tools (`/image-to-pdf`, `/background-remover`, `/google-doc-to-markdown`) were missing from the manual sitemap.
4. **Thin tool pages & missing policy pages**: Tool routes had minimal text and lacked the `Privacy Policy`, `Terms`, `About`, and `Contact` pages required by Google AdSense reviewers.

---

## 2. What Changed in the Astro Architecture

- **True Static HTML per Route (`output: 'static'`, `trailingSlash: 'always'`, `build.format: 'directory'`)**:
  Every page builds into its own `index.html` (`dist/invoice-duplicator/index.html`, `dist/docs/pdf-merge/index.html`, etc.) and serves with **HTTP 200 OK** directly from GitHub Pages.
- **Static `<head>` SEO (`src/layouts/BaseLayout.astro`)**:
  Unique `<title>`, `<meta name="description">`, `<meta name="keywords">`, `<meta name="robots">`, `<link rel="canonical">`, Open Graph, and Twitter tags are rendered at build time.
- **Structured Data (JSON-LD)**:
  - Homepage: `WebSite` + `ItemList`
  - Every tool page: `SoftwareApplication` + `HowTo` + `FAQPage` + `BreadcrumbList`
  - Documentation pages (`/docs/` & `/docs/<slug>/`): `CollectionPage` / `TechArticle` + `BreadcrumbList` + `FAQPage`
- **Rich Static Content Around React Islands**:
  Interactive React tools run inside `client:only="react"` islands while headings, overviews, step-by-step instructions, tips, FAQs, and internal links render as pure semantic HTML.
- **Automated Sitemap & Robots**:
  - `@astrojs/sitemap` generates `sitemap-index.xml` and `sitemap-0.xml` for every route (excluding `404`).
  - `public/robots.txt` points directly to `https://sahajananddigital.github.io/printing-tools/sitemap-index.xml`.
- **AdSense-Ready Components & Compliance Pages**:
  - `src/components/AdUnit.astro` supports `top`, `inContent`, `bottom`, and `sidebar` responsive AdSense slots with reserved `min-height` to avoid layout shift (CLS).
  - Empty ad placeholders are **hidden in production** until you configure a real Publisher ID (`ca-pub-...`), preventing AdSense rejections for dummy ad boxes.
  - Added `/privacy-policy/`, `/terms/`, `/about/`, `/contact/`, `public/ads.txt`, and `CookieConsent.astro`.

---

## 3. Step-by-Step: Get Indexed in Google Search Console

1. **Deploy the Astro build** to GitHub Pages (push to `main` so `.github/workflows/deploy.yml` runs, or run `npm run deploy`).
   - In GitHub repository **Settings → Pages**, make sure **Source** is set to **GitHub Actions** (if using `.github/workflows/deploy.yml`) or the `gh-pages` branch (if using `npm run deploy`).
   - If the `deploy` job says `Branch "main" is not allowed to deploy to github-pages`, go to **Settings → Environments → `github-pages` → Deployment branches and tags** and add `main` as an allowed branch (this happens when migrating from a `gh-pages` branch setup).
2. **Verify site ownership in [Google Search Console](https://search.google.com/search-console)**:
   - Add a **URL prefix** property: `https://sahajananddigital.github.io/printing-tools/`
   - Choose **HTML tag** verification, copy the `content="..."` value.
   - Set `PUBLIC_GOOGLE_SITE_VERIFICATION` in your GitHub repository **Settings → Secrets and variables → Actions → Variables** (or in `.env` for manual deploys) and redeploy.
3. **Submit your Sitemap**:
   - In Google Search Console → **Sitemaps**, submit:
     `sitemap-index.xml`
4. **Request Indexing for Key Pages**:
   - Use Search Console's **URL Inspection** tool to test and click **Request Indexing** on:
     - `https://sahajananddigital.github.io/printing-tools/`
     - `https://sahajananddigital.github.io/printing-tools/invoice-duplicator/`
     - `https://sahajananddigital.github.io/printing-tools/passport-photo/`
     - `https://sahajananddigital.github.io/printing-tools/background-remover/`
     - `https://sahajananddigital.github.io/printing-tools/docs/`

---

## 4. Step-by-Step: Activate Google AdSense

### Important Note on `github.io` Subpaths vs. Custom Domains
- Google AdSense prefers **root domains** (`yourdomain.com`) or personal `github.io` root sites (`sahajananddigital.github.io`). Many AdSense applications for a repository subpath (`/printing-tools/`) require either:
  1. Adding a **custom domain** (e.g., `printingtools.example.com`) to GitHub Pages (recommended for AdSense approval!), **or**
  2. Verifying the root `https://sahajananddigital.github.io` property and placing `ads.txt` at `https://sahajananddigital.github.io/ads.txt`.
- If you attach a custom domain later, simply set `SITE_URL=https://yourdomain.com` and `BASE_PATH=/` in `.env` / GitHub Actions variables, and `public/ads.txt` will automatically be served at `https://yourdomain.com/ads.txt`.

### Configuration Steps
1. Create ad units (Display / In-article responsive) in your **Google AdSense** dashboard and note:
   - Your Publisher ID: `ca-pub-XXXXXXXXXXXXXXXX`
   - Slot IDs for `top`, `inContent`, `bottom` (and optionally `sidebar`).
2. Update `public/ads.txt` with your publisher line:
   ```text
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```
3. Set these variables in **GitHub Repository → Settings → Secrets and variables → Actions → Variables** (or in `.env` before `npm run deploy`):
   - `PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX`
   - `PUBLIC_ADSENSE_SLOT_TOP=1234567890`
   - `PUBLIC_ADSENSE_SLOT_IN_CONTENT=2345678901`
   - `PUBLIC_ADSENSE_SLOT_BOTTOM=3456789012`
4. Push or re-run the deploy workflow. `BaseLayout.astro` will automatically inject `<meta name="google-adsense-account">` and the AdSense `<script>`, and `AdUnit.astro` will render live responsive ad units.
