# CLAUDE-SEO.md: Local SEO playbook for Quantum Systems

Instructions for Claude (or any developer) doing SEO work on this site. Read this before you add pages, write content, or change metadata. Business facts live in `src/data/*.ts`. Never hard-code them anywhere else.

---

## 1. Goal

Get Quantum Systems found by people near our shops who search for laptop or computer repair, and turn those visits into **calls, WhatsApp chats and direction requests**. We don't chase traffic for its own sake.

Two things decide local rankings: the website (this repo) and the **Google Business Profiles** (GBP). Google ranks the local "Maps pack" on **relevance, distance and prominence**. We can improve relevance and prominence. We can't change distance, and we never promise rankings.

## 2. Target locations: priority order

| # | Location | Type | Page | Nearest shop |
|---|----------|------|------|--------------|
| 1 | **Pattabiram** | Physical branch | `/locations/pattabiram` | No. 478, CTH Road, Pattabiram, Chennai 600072 |
| 2 | **Ashok Nagar** | Physical branch (head office) | `/locations/ashok-nagar` | No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083 |
| 3 | **Hindu College** | Service area | `/service-areas/hindu-college` | Pattabiram |
| 4 | **Nemilichery** | Service area | `/service-areas/nemilichery` | Pattabiram |
| 5 | **Thiruninravur** | Service area | `/service-areas/thiruninravur` | Pattabiram |
| 6 | **Avadi** | Service area | `/service-areas/avadi` | Pattabiram |
| 7 | **Veppampattu** | Service area | `/service-areas/veppampattu` | Pattabiram |
| 8 | **Thirumullaivoyal** | Service area | `/service-areas/thirumullaivoyal` | Pattabiram |
| 9 | **K.K. Nagar** | Service area | `/service-areas/kk-nagar` | Ashok Nagar |
| 10 | **West Mambalam** | Service area | `/service-areas/west-mambalam` | Ashok Nagar |
| 11 | **Vadapalani** | Service area | `/service-areas/vadapalani` | Ashok Nagar (one Metro stop) |
| 12 | **T. Nagar** | Service area | `/service-areas/t-nagar` | Ashok Nagar |
| (later) | Paruthipattu, Ambattur, Kodambakkam, Saidapet | Service area | Add only with unique content | nearest branch |

Like GBS Computers' neighbourhood pages, each area page sits around a **real branch** and names it. GBS has a shop in each of its areas, while ours are served from the nearest branch, so every page states that plainly.

Geography to use in content (west-line suburban order): **Avadi → Hindu College → Pattabiram → Nemilichery → Thiruninravur**, all along CTH Road (Chennai–Tiruvallur High Road). Ashok Nagar is in central-west Chennai, separate from this corridor.

### The one hard rule
**A service-area page must say plainly that there is no shop in that area** and name the nearest branch. Never use wording, schema or Google Business Profiles that suggest a physical presence in Avadi, Hindu College, Nemilichery or Thiruninravur. Doorway pages (the same text with the town name swapped) are against Google's spam policies. Each area page needs its own content: real local context, what customers there typically need, how to reach the branch, and FAQs specific to that area.

## 3. Keyword map (one primary theme per URL)

Keep this mapping stable. Two pages must not target the same primary phrase.

**Spelling:** write "service center", not "centre": it is what people here type (see `docs/KEYWORD-RESEARCH-2026-12-12.md`).

| URL | Primary theme | Secondary themes |
|-----|---------------|------------------|
| `/` | laptop service center in Pattabiram & Ashok Nagar (client's priority: local ranking in the listed areas, 12-Dec-2026) | laptop service center / laptop shop Chennai, near me, laptop battery / charger / RAM / SSD / screen shop Chennai (accessories strip, 21-Dec-2026) |
| `/locations/pattabiram` | laptop service center Pattabiram | laptop repair Pattabiram, computer repair Pattabiram, laptop shop CTH Road |
| `/locations/ashok-nagar` | laptop repair Ashok Nagar Chennai | laptop service Ashok Nagar, computer repair K.K. Nagar / West Mambalam |
| `/service-areas/avadi` | laptop repair Avadi | computer repair Avadi, laptop service near Avadi |
| `/service-areas/hindu-college` | laptop repair near Hindu College | student laptop repair, laptop upgrade Hindu College |
| `/service-areas/nemilichery` | laptop repair Nemilichery | computer service Nemilichery |
| `/service-areas/thiruninravur` | laptop repair Thiruninravur | computer repair Thiruninravur |
| `/services/laptop-repair` | laptop repair & service Chennai | laptop not turning on, laptop overheating |
| `/services/chip-level-motherboard-repair` | chip-level laptop repair Chennai | laptop motherboard repair Chennai |
| `/services/laptop-screen-replacement` | laptop screen replacement Chennai | laptop display replacement |
| `/services/laptop-keyboard-replacement` | laptop keyboard replacement Chennai | laptop keypad replacement |
| `/services/laptop-ssd-ram-upgrade` | laptop SSD upgrade / RAM upgrade Chennai | make laptop faster |
| `/services/data-recovery` | data recovery Chennai | hard disk data recovery |
| `/services/desktop-repair` | desktop repair Chennai | computer repair near me |
| `/services/mac-repair` | MacBook repair Chennai | Mac service (independent) |
| `/services/printer-repair` | printer repair Chennai | printer service |
| `/services/software-it-support` | software installation / IT support Chennai | Windows installation, NAS setup |
| `/refurbished-laptops` | second-hand laptop shop Chennai | refurbished laptops Chennai, second-hand laptops Pattabiram, used laptops near me, used laptop for students, buy new laptop (FAQ + branch block, 11-Dec-2026) |
| `/rentals` | laptop rental Chennai | laptop on rent, projector rental, desktop / MacBook / server rental (FAQ, Service + OfferCatalog schema, 11-Dec-2026) |

Added for common searches (7-Dec-2026):

| URL | Primary theme | Secondary themes |
|-----|---------------|------------------|
| `/services/cctv-installation-service` | CCTV installation & service Chennai | CCTV camera not working (no brand names, client's instruction 29-Dec-2026) |
| `/services/interactive-panel-service` | interactive panel setup & service Chennai | smart board for schools (no brand names) |
| `/services/laptop-battery-charging-repair` | laptop battery replacement Chennai | laptop not charging, plugged in not charging, charging port repair, swollen battery |
| `/services/laptop-hinge-body-repair` | laptop hinge repair Chennai | broken laptop repair, laptop body / panel replacement |
| `/services/laptop-overheating-service` | laptop overheating repair | laptop fan noise, laptop servicing / cleaning, laptop shutting down |
| `/services/laptop-water-damage-repair` | laptop water damage repair | liquid spill on laptop, tea/coffee spilled on laptop |
| `/services/windows-installation-virus-removal` | Windows installation Chennai | laptop formatting, virus removal, laptop slow, MS Office installation |
| `/brands/dell-laptop-repair` | Dell laptop repair / service Chennai | Dell service center near me (independent), Inspiron/Vostro/Latitude repair |
| `/brands/hp-laptop-repair` | HP laptop repair / service Chennai | HP Pavilion / Victus repair, HP hinge repair |
| `/brands/lenovo-laptop-repair` | Lenovo laptop repair Chennai | ThinkPad / IdeaPad repair |
| `/brands/acer-laptop-repair` | Acer laptop repair Chennai | Aspire / Nitro repair |
| `/brands/asus-laptop-repair` | ASUS laptop repair Chennai | VivoBook / TUF / ROG repair |
| `/brands/macbook-repair` | MacBook repair Chennai | MacBook Air / Pro battery, screen (independent) |

### 3a. What people search: clusters × our target areas

There is no search-volume data in this repo. These are the usual patterns for local laptop-repair searches in Indian cities. After launch, confirm them with Google Search Console (Queries) and Keyword Planner, and re-order priorities from real data. Each cluster's **landing page** is fixed: the area name is handled by the branch/area page plus internal links, **not** by making one page per service per area.

| Search cluster (how people type it) | Typical area variants | Landing page |
|---|---|---|
| laptop repair / laptop service center / laptop shop **near me** | "laptop service center pattabiram", "laptop repair avadi", "laptop shop near hindu college", "computer repair thiruninravur", "laptop service nemilichery", "laptop repair ashok nagar" | Branch page (Pattabiram / Ashok Nagar) or area page |
| computer repair / computer shop / desktop repair | "computer shop pattabiram", "computer service avadi" | `/services/desktop-repair` + branch/area pages |
| **brand** service center ("dell service center", "hp laptop service", "lenovo service center") | "+ avadi / pattabiram / ashok nagar / near me" | `/brands/<brand>` (states independent) |
| laptop **screen / display** replacement, laptop display price | "+ chennai / near me" | `/services/laptop-screen-replacement` |
| laptop **battery** replacement, laptop **not charging**, charger | "+ near me / chennai" | `/services/laptop-battery-charging-repair` |
| laptop **keyboard / keypad** replacement, keys not working | | `/services/laptop-keyboard-replacement` |
| laptop **hinge** repair, broken laptop | | `/services/laptop-hinge-body-repair` |
| laptop **overheating / fan noise**, laptop **service / cleaning** | | `/services/laptop-overheating-service` |
| laptop **not turning on / dead**, **motherboard** repair, **chip level** | "chip level service chennai" | `/services/chip-level-motherboard-repair` |
| **water / liquid spill** on laptop | | `/services/laptop-water-damage-repair` |
| **SSD upgrade**, **RAM upgrade**, laptop slow | | `/services/laptop-ssd-ram-upgrade` |
| **Windows installation**, formatting, **virus removal** | "windows installation near me" | `/services/windows-installation-virus-removal` |
| **data recovery**, hard disk recovery | "+ chennai" | `/services/data-recovery` |
| **second hand / used / refurbished laptop**, laptop **shop**, laptop **sales** | "second hand laptop pattabiram / avadi", "used laptop shop near me" | `/refurbished-laptops` + branch/area pages |
| **MacBook** repair / battery / screen | | `/brands/macbook-repair`, `/services/mac-repair` |
| **printer** repair / service | | `/services/printer-repair` |
| laptop / projector **rental** | "laptop rental chennai" | `/rentals` |

How the area signal reaches each cluster (already implemented):
- Every **area page** links to all services and all brand pages, and has FAQs for the top area searches (battery near X, second-hand laptops near X, "Dell/HP/Lenovo service center near X").
- Every **service page** names the branches and links to all area pages.
- Every **brand page** answers "where near Pattabiram/Avadi" and links to the area pages.
- **Branch pages** link to every service and brand.
- GBP for Pattabiram lists the service areas and services (section 7). For "near me" searches this matters more than the website.

Do **not** create `/avadi/laptop-battery-replacement` style pages unless that combination has unique, substantial content (for example real photos and stories of repairs done for customers there). Otherwise they're doorway pages.

Use keywords the way people actually speak. Put the primary theme in the `<title>`, the H1 (or a close variant) and the first paragraph, then write normally. **No keyword stuffing**: don't repeat a town name in every sentence, and don't add hidden text or "near me" lists.

### 3b. "Laptop service center near me" / "computer repair near me"

"Near me" searches are answered mainly by the **Google Maps local pack**, using the searcher's location. Google ignores the words "near me" on a page, so never stuff them into copy. What decides whether Quantum Systems shows up:

| Factor | Where | Status / action |
|---|---|---|
| **Distance** from searcher to the shop's map pin | GBP | Fixed. Only the two verified shops can rank. Areas without a shop rely on prominence |
| **Primary GBP category** | GBP | Set **Computer repair service** on both profiles. Add "Laptop repair service" if Google offers it, plus Computer store and Used computer store |
| **Business name** on GBP | GBP | Real name only ("Quantum Systems"). Adding keywords to the name breaks Google's rules and risks suspension |
| **Reviews**: count, recency, replies, words like "laptop service" in them | GBP | Review QR code at both counters. Ask every customer. Reply to all |
| **Services list + service areas** on GBP | GBP | Add every service in `services.ts`. Pattabiram service areas: Avadi, Hindu College, Nemilichery, Thiruninravur, Veppampattu, Thirumullaivoyal |
| **Photos and posts** | GBP | Storefront with signboard, interior, technicians. A post every week |
| **Website relevance** | this repo | Done: "Laptop service center" in home/branch/area titles and H1s; ComputerStore + LocalBusiness schema with address, geo, hours, `areaServed`, all services in `makesOffer`, GBP link in `sameAs` (Ashok Nagar CID 8062607197606008123); a "Where is the nearest laptop service center?" FAQ |
| **Website ↔ GBP link** | both | Each GBP's website field → its own `/locations/<slug>` page (with UTM). Each branch page links back to its GBP |
| **Citations** (same NAP) | directories | Justdial, Sulekha, Bing Places, Apple Business Connect, Facebook (section 8) |

Still missing on the site: the **Pattabiram GBP URL and map pin** (`gbpUrl`, `geo` in `locations.ts`). Add them as soon as the profile link is known. Until then its schema has no coordinates.

## 4. On-page rules

- **Title**: about 50–60 characters, theme first, then the location, ending with "| Quantum Systems" (added by the layout template). The home page uses an absolute title.
- **Meta description**: about 140–160 characters. Say the service, the location, and give one call to action (Call / WhatsApp).
- **One H1 per page.** H2s for sections, no skipped levels.
- **Every page links** to at least one branch page and one related service. Area pages link to their nearest branch and to the popular services.
- **NAP consistency**: Name, Address and Phone come only from `src/data/business.ts` and `src/data/locations.ts`. They must match the Google Business Profiles **character for character** (house number, "1st Floor", pin code).
- **Images**: WebP, descriptive file names (`laptop-screen-replacement-pattabiram.webp`), useful alt text, `width`/`height` set. Don't present stock photos as our shop. Real shop photos go in `public/images/locations/`.
- **Canonical URL** on every page (handled by `pageMetadata()` in `src/lib/seo.ts`).
- Add new pages to `src/app/sitemap.ts` (data-driven pages are added automatically).

## 5. Structured data (JSON-LD)

Implemented in `src/lib/seo.ts`:
- `Organization`: every page (layout).
- `ComputerStore` + `LocalBusiness`: one per branch, on `/locations` and each branch page. Includes address, geo (Ashok Nagar only for now), hours and `areaServed`.
- `Service`: each service page.
- `Product`: each product page, with `offers` only when a real price exists.
- `BreadcrumbList`: every inner page.
- `FAQPage`: pages with a visible FAQ. The FAQ must be visible on the page.

**Never** add `Review` or `AggregateRating` markup about ourselves (self-serving reviews aren't eligible). This also covers the home review slider and the Our Clients strip. Never put service areas in `address`. Validate with the Rich Results Test after every change.

## 6a. Strong claims we CAN use (true, confirmed 8-Dec-2026)
Use these in place of "No.1 / authorised / certified":
- "**Expert** laptop & computer service center", "**expert chip-level technicians**", "**multi-brand laptop specialists**"
- "**24/7 online enquiries**" (WhatsApp and the website form accept messages any time; replies come during working hours). Never "24/7 service" or "24/7 repairs".
- "All types of laptop and desktop services", "every major brand"
- "Diagnosis and estimate before any work starts"
- "**Genuine spare parts**", "**transparent pricing**", "**on-site support and pickup & drop**" (owner's Company Profile, 10-Dec-2026; coverage areas not confirmed)
- "**Established January 2021**" (confirmed 12-Dec-2026; was 2023) and "**20 years of experience**" in computer installation and troubleshooting, since 2006 (confirmed by the owner 12-Dec-2026; it replaces "7 years"). Never write "20 years in business": the shop opened in 2021.
- "**No.1 / best** laptop service center": the client's decision (8-Dec-2026). It lives only in `business.claim` plus a few meta descriptions. ASCI expects such claims to be substantiated, so keep it out of JSON-LD, and if challenged, change `business.claim`.

### 5a. Home-page sections added 21-Dec-2026 (SEO / AEO / GEO)
- **Accessories strip**: heading + factual paragraph + links to the matching repair pages (battery, screen, keyboard, SSD/RAM, data recovery, Windows). Named in `branchLd` `makesOffer` as plain `Offer`s (name + category) with **no price**. Never as `Product`: a Product without price/reviews is an invalid product snippet in Search Console (fixed 24-Dec-2026). Answered in the home FAQ ("Do you sell laptop batteries, chargers, keyboards, RAM and SSDs?") and listed in `/llms.txt`. Say availability depends on the model; never prices or stock claims.
- **FAQ "See more"**: all questions stay in the HTML (`hidden` attribute), and the home `FAQPage` JSON-LD lists the same 15 questions that are on the page (4 added 24-Dec-2026 for the client keyword sheets).
- **Our Clients**: logos with `"<name> logo"` alt text; the names are in `/llms.txt`. No schema, and no claims beyond "our clients".
- **Stats count-up**: the server HTML holds the final numbers; the animation never replaces them with 0.
- After deploy: submit the home URL to IndexNow (`npm run indexnow`) and request indexing in GSC.

## 6. Content rules: things we must not say

The client hasn't verified these. Don't write them anywhere (page copy, meta, schema, GBP):
- Prices, "starting from ₹…", fixed turnaround times ("1-hour repair")
- Warranty periods, "guaranteed", "100% success"
- "Apple Authorised / Certified", "authorised service center" for any brand
- "cheapest" (see 6a for the client-approved "No.1 / best")
- Numbers of devices repaired, customer counts
- "Certified technicians", "authorised" (we are neither)
- Pickup/drop or on-site support **with a coverage area, timing or "free"** attached. The service itself is confirmed (owner's Company Profile, 10-Dec-2026): say it's offered and ask customers to check whether their area is covered.
- New testimonials that aren't from a real, approved source

When a fact gets confirmed, add it to the data file and note the source in a comment.

## 7. Google Business Profile tasks (outside this repo, highest impact)

For **each** branch profile (Ashok Nagar, Pattabiram):
1. Primary category **Computer repair service**. Secondary: Laptop repair service (if offered), Computer store, Used computer store, Computer support and services, Data recovery service.
2. Exact NAP as in `locations.ts`. Website link → `https://quantumsystems.store/locations/<slug>?utm_source=gbp&utm_medium=organic&utm_campaign=<slug>`.
3. Hours match the website. Add holiday hours.
4. **Services** list with descriptions. Copy the service names from `services.ts`.
5. **Service areas** (Pattabiram profile): Pattabiram, Hindu College, Nemilichery, Thiruninravur, Avadi (plus nearby areas). Keep the shop address visible.
6. **Real photos**: storefront (with signboard), interior, technicians at work, the workbench and microscope, refurbished stock. Add new ones every month. Then copy the best into `public/images/locations/` and the asset manifest.
7. **Reviews**: ask every satisfied customer, using the review QR code (deliverable in the agreement). Reply to every review. Never offer incentives for reviews.
8. Weekly **GBP posts**: new refurbished stock, a repair tip, seasonal offers (only once approved).
9. Verify the Pattabiram listing exists and is owner-verified. Add the 3rd and 4th branches only after verifying their addresses.

## 8. Citations & backlinks (consistent NAP)

Submit identical NAP to: Justdial, Sulekha, IndiaMART (refurbished laptops), Bing Places, Apple Business Connect, Facebook page, Instagram profile link, Google Maps for each branch. Keep a list in `docs/CITATIONS.md` with login owner = Quantum Systems. Relevant local links: Pattabiram/Avadi community pages, college notice boards (with permission), local business associations.

## 9. Measurement

- Google Search Console: Domain property for `quantumsystems.store`. Submit `/sitemap.xml`. Check Pages → Indexing weekly for the first month.
- GA4 (`NEXT_PUBLIC_GA_ID`): mark `click_call`, `click_whatsapp`, `click_directions` and `generate_lead` as **Key events**.
- GBP Performance: calls, direction requests and website clicks per branch.
- Track monthly: impressions and clicks for each area keyword (GSC → filter query contains "pattabiram", "avadi", "thiruninravur", "nemilichery", "hindu college", "ashok nagar").

## 10. AI search (ChatGPT, Gemini, Perplexity, AI Overviews)

These read the same signals: clear factual sentences, consistent NAP, schema, and third-party mentions. Keep:
- One clear factual paragraph near the top of each page (what, where, how to contact).
- FAQs written as real questions with direct answers.
- The same business description across the site, GBP and directories.

Don't claim guaranteed AI visibility.

## 11. Adding a new location or area page: checklist

1. Branch: add it to `branches` in `src/data/locations.ts` with `published: false`, fill every field from the verified GBP, then flip it to `true`.
2. Area: add to `serviceAreas` in `src/data/areas.ts`. You need at least 3 unique paragraphs, real local context, the nearest-branch statement, 2+ FAQs specific to that area, and common needs.
3. Add a row to the keyword map (section 3) of this file.
4. Run `npm run build`. Check the title and description lengths and validate the JSON-LD.
5. After deploy: request indexing in GSC.
