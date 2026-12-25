# Printing Tools

A fast, privacy-first suite of browser-side utilities for printing, PDF manipulation, image editing, and document conversion—built with **Astro** (Static Site Generation) + **React Islands** for instant Google indexing and zero-upload client-side privacy.

## Live Tools

- **Invoice Duplicator** (`/invoice-duplicator/`) — Crop half-page A5 invoices and duplicate two distortion-free copies onto a single A4 PDF sheet.
- **Passport Photo Maker** (`/passport-photo/`) — Crop to 35×45mm or US 2×2", remove backgrounds locally with AI, add background colors or a suit overlay, and tile onto A4, A5, or 4×6 paper with crop marks.
- **AI Background Remover** (`/background-remover/`) — Remove photo backgrounds in the browser with comparison slider, edge feathering, drop shadows, and custom colors/gradients/backdrops.
- **Merge PDFs** (`/pdf-merge/`) — Combine and reorder multiple PDFs cleanly.
- **E-Sign PDF** (`/pdf-sign/`) — Draw, type, or upload a signature, position it on any PDF page, and download.
- **Image to PDF** (`/image-to-pdf/`) — Convert and reorder JPG and PNG images into a single PDF.
- **Google Doc to Markdown** (`/google-doc-to-markdown/`) — Convert Google Docs rich clipboard HTML into clean Markdown and HTML (preserving bold, italics, and lists for Samsung Notes and blogs).
- **Text Extractor (OCR)** (`/text-extractor/`) — Extract text from images and multi-page PDFs locally with Tesseract.js.

## Tech Stack

- **Framework**: [Astro](https://astro.build/) (`output: 'static'`, `format: 'directory'`)
- **Interactive Islands**: React 19 via `@astrojs/react` (`client:only="react"` for browser PDF/Canvas/WASM tools)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **SEO & Indexing**: `@astrojs/sitemap`, per-route static HTML, canonical URLs, JSON-LD (`SoftwareApplication`, `HowTo`, `FAQPage`, `BreadcrumbList`, `TechArticle`), OpenGraph & Twitter Cards
- **Monetization**: Configurable Google AdSense (`src/components/AdUnit.astro`, `public/ads.txt`, Privacy Policy / Terms / About / Contact pages, Cookie Consent notice)
- **Testing**: Vitest

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure optional environment variables:**
   Copy `.env.example` to `.env` if you want to test Google AdSense or Search Console verification tags locally:
   ```bash
   cp .env.example .env
   ```

3. **Start Astro dev server:**
   ```bash
   npm run dev
   ```

4. **Run unit tests:**
   ```bash
   npm test -- --run
   ```

5. **Build static production output (`dist/`):**
   ```bash
   npm run build
   ```

## Google Indexing & AdSense Setup

See the dedicated [SEO & Google AdSense Setup Guide](./SEO_AND_ADS_GUIDE.md) for:
- Why the migration from React SPA to Astro fixes Google indexing
- How to verify the site in **Google Search Console** and submit `sitemap-index.xml`
- How to configure **Google AdSense** (`PUBLIC_ADSENSE_CLIENT`, slot IDs, `ads.txt`, and GitHub Actions variables)

## Deployment (GitHub Pages)

The project includes both:
1. **GitHub Actions** ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) — automatically builds `./dist` and publishes it to the `gh-pages` branch on pushes to `main` (set **Settings → Pages → Source** to **Deploy from a branch → `gh-pages`**; optional AdSense/Search Console IDs can be set under *Settings → Secrets and variables → Actions → Variables*).
2. **Manual CLI deploy**:
   ```bash
   npm run deploy
   ```

## Contributing

Contributions, bug reports, and feature requests are welcome! Visit the in-app `/contribute/` page or open an issue on [GitHub](https://github.com/sahajananddigital/printing-tools/issues).
