# Phase 1: Baseline Audit & Product Guardrails — SKYNODES UAV (`https://www.skynodesuav.in/`)

**Audit Date:** 2026-12-31
**Legal Entity:** WAY POINT (Brand: SKYNODES UAV) | GSTIN: `27ERZPS3567Q2Z5` | HQ: Deolali Camp, Nashik, Maharashtra

---

## 1. Live Technical & Sitemap Baseline
- **XML Sitemap (`https://www.skynodesuav.in/sitemap.xml`):** 73 web URLs, 175 image URLs (Last downloaded by Google: `2026-12-30`, 0 errors, 0 warnings).
- **AI & Crawl Endpoints:** `/robots.txt` (allows `GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `Google-Extended`), `/llms.txt`, `/llms-full.txt`, `/merchant-feed.xml` (99,413 bytes, HTTP 200).
- **Edge Caching & Security Headers:** Active `x-cache=HIT` (`s-maxage=300`), `HSTS`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `CSP`.

## 2. Google Search Console (Dec 3 – Dec 30, 2026) & GA4 (Last 28d)
- **GSC Totals:** 64 Clicks | 1,754 Impressions | 3.65% Avg CTR | 6.88 Avg Position.
- **GA4 Growth (Last 28d vs Prev 28d):** Active Users `73 -> 151` (+106.8%), Sessions `134 -> 271` (+102.2%), Pageviews `435 -> 1,029` (+136.6%), Engagement Rate `64.2%`.
- **High-Impression / Low-CTR Opportunities Observed in GSC:**
  - `balsa wood sheets` (pos 1.4, 32 imp, 1 click)
  - `nitro engine` (pos 1.3, 16 imp, 0 clicks)
  - `20 cc engine price` (pos 7.25, 8 imp, 0 clicks)
  - `rc plane simulator` (pos 1.5, 6 imp, 0 clicks)
  - `/product/acc-12` (pos 6.4, 126 imp, 2 clicks)

## 3. SEMrush Pre-Campaign Baseline (`db=in`, Dec 30, 2026)
- **Authority Score:** `n/a`
- **Organic Traffic:** `0`
- **Organic Keywords:** `6` (`+100%`)
- **Paid Traffic / Keywords:** `0`
- **Referring Domains / Backlinks:** `0` / `0` *(Primary authority bottleneck)*
- **AI Search Visibility:** `14` | Mentions: `2` (AI Mode: `2`) | Cited Pages: `0`

## 4. Product & Accuracy Guardrails (Do Not Claim / Rules)
- Only list products actually in stock or in catalog (`O.S. Max 0.46 AX II`, `65AX`, `DLE 20cc/65cc`, `Futaba 6K/TM-18/R3008SB`, `Seagull Models ARF`, `AAA Contest Balsa 2mm-15mm`, `RealFlight Evolution`). Never claim `O.S. Max 75AX ABL` (not in store).
- Prepaid-only checkout via Razorpay (no COD).
- Balsa Wood MOQ = 5 sheets minimum (mix & match allowed).
- GST Rates: `5%, 12%, or 18%` statutory GST ITC invoices; Delivery Timeline: `24-hour dispatch • 2–5 business days Pan-India`.
- Keep `/checkout`, `/admin`, `/profile`, `/api/*` `noindex` / excluded from sitemap.
