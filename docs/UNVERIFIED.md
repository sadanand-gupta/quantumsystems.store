# Details to confirm with the client before launch

| # | Item | Current value on the site | Why it's unverified | Where to change |
|---|------|---------------------------|---------------------|-----------------|
| 1 | ~~Ashok Nagar house number~~ | **83/2**, 1st Floor, 53rd Street, 7th Avenue | **Confirmed 10-Dec-2026** by the client's Company Profile (PDF): "#83/2, 53rd Street, 1st Floor, 7th Avenue, Ashok Nagar, Chennai-600083" | `src/data/locations.ts` |
| 2 | ~~Hours per branch~~ | Ashok Nagar Mon–Sat 10:30–20:00; Pattabiram Mon–Sat 10:00–19:00; Sunday closed | **Confirmed 12-Dec-2026** by the owner | `business.ts` |
| 3 | Phone per branch | Both branches show +91 98405 15740; alternate +91 98405 15741 (both confirmed in use 7-Dec-2026) | Unknown which number belongs to which branch | `locations.ts` |
| 4 | ~~Pattabiram Google Maps listing~~ | geo 13.1194381, 80.0797901; gbpUrl cid 3434525573708135648; map embed of the listing | **Resolved 10-Dec-2026** from the client's share link (kgmid /g/11n3ygn3w0). The profile itself still needs: website → quantumsystems.store, phone added, hours fixed (see #2) | `locations.ts` |
| 5 | Branches 3 & 4 | Not published | No addresses supplied | `locations.ts` |
| 6 | Testimonials (Prashanth, Sirajudeen S) | Shown on home page | Copied from the client's own old site; confirm they're genuine and that the customers allow it | `content.ts` |
| 7 | On-site support / pickup-drop | Stated as offered; customers asked to check their area | **Service confirmed 10-Dec-2026** (owner's Company Profile). Still open: which areas are covered, and whether it is free or charged | `content.ts` (strengths), `services.ts` |
| 8 | ~~"BGA rework stations, oscilloscopes and diagnostic tools"~~ | Chip-level service, About page, strengths | **Confirmed 10-Dec-2026** by the client's Company Profile | `services.ts`, `about/page.tsx`, `content.ts` |
| 9 | Mac repair scope | "Independent, not Apple Authorised" | Old site said "Apple-certified repair experts". Not repeated without proof | `services.ts` |
| 10 | Rentals still offered | All 5 rental types listed | From old site; confirm each is current | `content.ts` |
| 11 | Refurbished stock, prices, warranty | Catalogue empty, "ask for stock" | No inventory supplied | `products.ts` |
| 12 | Privacy policy & terms | Draft text | Agreement says client approves the privacy notice | `privacy-policy`, `terms` |
| 13 | Email for enquiries | contact@quantumsystems.store (main) + quantumsystemsch@gmail.com | Confirmed 7-Dec-2026. The mailbox for contact@ must exist at the domain's email host | `ENQUIRY_TO` env var |
| 14 | Languages | Schema says English and Tamil | Confirm staff assist in Tamil | `lib/seo.ts` |
| 15 | Domain | quantumsystems.store | "Subject to availability and client approval" | `NEXT_PUBLIC_SITE_URL` |
| 17 | ~~Opening date, experience, house number~~ | January 2021; 20 years (since 2006); 83/2 | **Confirmed 12-Dec-2026** by the owner and the visiting card | `business.ts`, `locations.ts` |
| 16 | "Certified technicians" / "certified refurbished" | Not on the site | The owner's Company Profile (10-Dec-2026) uses these words. Use only if the owner names the certification (who issued it). "Genuine spare parts" from the same profile **is** now on the site | `content.ts` (strengths) |
| 18 | CCTV and interactive panel scope | Both branches; installation / setup and service | The user asked for both on 29-Dec-2026. Exact scope (sales, repair, areas covered) not itemised by the owner | `services.ts`, `locations.ts` |

**Not shown anywhere, on purpose:** proprietor's name, GSTIN, prices, turnaround times (except "same day laptop repair", which the owner confirmed on 29-Dec-2026), warranty periods, years of experience, certifications, "authorised service centre", ratings or review counts.

## Confirmed by Speedolive / client, 7-Dec-2026
- Battery replacement, charging-port replacement, hinge repair, internal cleaning and water-damage repair are all offered.
- All types of laptop services (all brands) and all types of desktop services are offered.
These no longer need confirming. The service and brand pages state them as facts.

## Sales and rentals questions (added 11-Dec-2026)
Common searches we can't answer yet. Ask the client before adding them to FAQs:
- Do we buy old laptops or offer exchange? ("sell old laptop", "laptop exchange offer")
- Rentals: minimum rental period, deposit / ID needed, delivery areas and charges, rental to individual students.
- Refurbished laptops: standard warranty period (currently "terms depend on the laptop").

## Social profiles (added 15-Dec-2026, see docs/SOCIAL-PROFILES.md)
- Does the shop already have a Facebook page, Instagram account, LinkedIn page or YouTube channel? None is linked from the site or the Google profiles.
- Handles `quantumsystems.chennai` / `quantumsystemschennai`: availability not checked.
- Headcount for the LinkedIn company size (assumed 2–10).
- Who posts, and how often.

## Home page additions (21-Dec-2026)
- ~~**Accessories**~~ (batteries, chargers & adapters, keyboards & mouse, RAM & SSD, laptop screens, data recovery software & antivirus licences): **confirmed 21-Dec-2026** by the owner (via the user) as supplied at both shops. Shown in the home strip, FAQ, schema (named only, no price) and llms.txt.
- **Google reviews**: the review slider still has only the 2 old-site testimonials. The 10 Google reviews are to be pasted by the owner/user (name, text, stars). Never marked up as Review/AggregateRating.

## Our Clients logos (added 21-Dec-2026)
- ~~The 10 client logos on the home page~~ (copied from the old site quantumsystems.tech): **confirmed 21-Dec-2026** by the owner (via the user) that all 10 are happy to be shown. Also named in llms.txt.
