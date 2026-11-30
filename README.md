# Make Your Night (`makeurnight.com`) — Next.js 14 Clean URLs SEO Edition

Full **Next.js 14 App Router (TypeScript + Tailwind CSS)** build with **100% clean extensionless URLs** across all routes, navigation links, canonicals, structured data, and `sitemap.xml`, plus automatic `308` permanent redirects from legacy static paths.

## Clean URL & SEO Architecture
- **Extensionless Canonical URLs:** Every page resolves cleanly at `/`, `/russian-escorts-in-delhi`, `/escorts-in-noida`, `/escorts-in-aerocity`, `/escorts-in-east-delhi-ghaziabad`, and `/escort/<slug>`.
- **Automatic `308` Permanent Redirects (`next.config.mjs`):** Any incoming request with a file extension permanently redirects (`308`) to its clean extensionless URL.
- **Full SSR Metadata & Structured Data:** All 42 routes pre-render `<title>`, `<meta name="description">`, `rel="canonical"`, OpenGraph tags, and `JSON-LD` (`LocalBusiness`, `ProfessionalService`, `Person`, `BreadcrumbList`, `FAQPage`).
- **Clean Sitemap & Robots (`app/sitemap.ts` & `app/robots.ts`):** Serves `/sitemap.xml` and `/robots.txt` using clean extensionless URLs.

## Quick Start
```bash
npm install
npm run dev
```

For production deployment:
```bash
npm run build
npm run start
```
