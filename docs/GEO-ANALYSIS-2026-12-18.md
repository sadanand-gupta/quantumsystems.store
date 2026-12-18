# GEO / AI-search check: quantumsystems.store (18-Dec-2026)

Point-in-time check of the live site. Live = repo `main` 917699f (15-Dec); sitemap lastmod matches.

## GEO readiness: 78/100 (checklist score, not a citation forecast)

| Area | Score | Why |
|---|---|---|
| Technical access | 20/20 | Every AI crawler gets HTTP 200 and the full page; content is server-rendered (1,934 words in raw HTML) |
| Structure | 18/20 | One H1, 14 H2s, FAQ section, clean title / description / canonical |
| Citability | 18/25 | Clear facts (address, hours, phones, since 2006, "not an authorised center"), FAQ answers; no "what does a repair cost / repair or replace" passages yet |
| Authority and brand | 10/20 | No reviews in schema, only 3 social profiles (new), no YouTube, not found in a web search for its own name |
| Multi-modal | 12/15 | Images present; stock hero image; no video |

## AI crawler access (robots.txt: `User-Agent: * Allow: /`, `/api/` blocked)

| Crawler | Governs | Status |
|---|---|---|
| OAI-SearchBot | ChatGPT Search citations | Allowed, 200 |
| ChatGPT-User | ChatGPT browsing for a user | Allowed, 200 |
| GPTBot | OpenAI training | Allowed, 200 |
| Claude-SearchBot | Claude search citations | Allowed, 200 |
| Claude-User | Claude browsing for a user | Allowed, 200 |
| ClaudeBot | Anthropic training | Allowed, 200 |
| PerplexityBot | Perplexity search | Allowed, 200 |
| Googlebot | Google Search, AI Overviews, AI Mode, and Gemini answers grounded in Search | Allowed, 200 |
| Google-Extended | Gemini / Vertex training and grounding | Allowed, 200 |
| bingbot | Bing (feeds Copilot and ChatGPT search) | Allowed, 200 |

## llms.txt
Present and accurate (business facts, branches, services). Optional: Google ignores it, and no major assistant has confirmed it uses it. Keep it, no further work.

## Schema
FAQPage, two ComputerStore/LocalBusiness branches (each with sameAs = GBP), WebSite, Organization (sameAs = both GBPs, Facebook, Instagram, LinkedIn). No aggregateRating (correct: no reviews are shown on the site).

## Search & Entity Grounding Check (WebSearch proxy, US index, 18-Dec-2026)

| Query | Site appeared? | What came back |
|---|---|---|
| Quantum Systems laptop service center Ashok Nagar Chennai | No | ASUS store (GBS Systems), "Quantum Innovations" (George Town) |
| quantumsystems.store | No | Unrelated "Quantum Systems" (drone company, quantum computing) |
| laptop service center Pattabiram Chennai | No | IndiaMART, Urban Company; "no shop in Pattabiram found" |
| chip-level laptop repair near Avadi / Thiruninravur | No | IndiaMART listings, Laposys (Ambattur), Ram Infotech |
| refurbished laptop shop Ashok Nagar Chennai | No | ASUS store, IndiaMART, edify.club |

The site is about 10 days old. Assistants answer from Bing (ChatGPT, Copilot) and Google (Gemini, AI Overviews), so nothing appears until those indexes have it. Recheck: **17-Jan-2027**.

## Off-site entity consistency
- **www.quantumsystems.tech still serves the old site** (HTTP 200, old title, no redirect). https://quantumsystems.tech does not answer. The old site still shows 83/1. Two sites for one business split the entity, and assistants may quote the old address.
- Both GBPs still link to quantumsystems.tech (as of 12-Dec, unless the owner has since changed them).
- Name "Quantum Systems" collides with a large drone company and quantum-computing firms. The site needs "Chennai" / "laptop" with the name everywhere (it already does).
- No listings yet on Justdial, IndiaMART, Sulekha or Bing Places. Search results for these areas lean heavily on IndiaMART and Justdial.

## Top 5 changes (in order)
1. **Point the .tech domains to the new Vercel project** so the redirect in next.config.ts takes effect (or remove them). Then change both GBP website links to quantumsystems.store.
2. **Google Search Console + Bing Webmaster Tools**: verify, submit the sitemap, request indexing for `/` and both branch pages. Bing matters most for ChatGPT and Copilot.
3. **Listings with the same name, address and phone**: Bing Places, Justdial, IndiaMART, Sulekha, Apple Business Connect, each linking to quantumsystems.store.
4. **Reviews on both GBPs** (QR codes at the counter), and a Pattabiram phone number on its profile.
5. **Citable passages**: DONE in the repo 18-Dec (not deployed): "Should you repair or replace your laptop?" + "What decides the cost of a laptop repair?" on /services/laptop-repair (plus FAQ "Is it worth repairing an old laptop?"), the cost section on both branch pages, Permissions-Policy header. Still open: real shop photos instead of the stock hero image (owner).
