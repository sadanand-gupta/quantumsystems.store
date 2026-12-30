# Asset manifest

All originals are in `_source/original-images/`, downloaded 7-Dec-2026 from `https://www.quantumsystems.tech/Asserts/` (the client's own website; the owner authorised reuse). The optimised versions are produced by `npm run images` (`scripts/optimize-images.mjs`).

| Served file (`public/images/…`) | Original file on old site | Shows | Used on | Note |
|---|---|---|---|---|
| brand/quantum-systems-logo.webp / .png | Quntum Systems Logo .png | Official logo | Header, footer, schema logo | Genuine brand asset |
| (app) icon.png, apple-icon.png | cropped from the logo | QS mark | Favicon | Generated |
| business/laptops-hero.webp | wmremove-transformed (1)-Picsart-AiImageEnhancer.jpeg | Row of laptops (cropped) | Home hero, default OG image | Stock-style. Replace with a real shop photo |
| business/about.webp | aboutus.png | About illustration | About | Stock-style |
| services/laptop-repair.webp | Laptop Repair.jpeg | Laptop internals | Laptop repair, screen, keyboard | Stock-style |
| services/desktop-repair.webp | Desktop Repair.jpeg | Desktop motherboard | Desktop repair, SSD/RAM | Stock-style |
| services/chip-level-repair.webp | chip level.jpeg | Soldering a board | Chip-level page, home | Stock-style |
| services/mac-repair.webp | mac repair.jpg | Opened MacBook | Mac repair | Stock-style |
| services/printer-repair.webp | printer repair.jpeg | Printer service | Printer repair | Stock-style |
| services/nas-server.webp | nas.jpg | Storage/server | Data recovery | Stock-style |
| services/operating-systems.webp | os.png | OS logos | Software & IT | Contains Apple/Linux/Windows marks: descriptive use |
| services/antivirus.webp, ms-office.webp, adobe.webp | anti.png, ms office.png, ad.JPG | Software boxes / app icons | Home gallery strip, Software & IT and Windows/virus service sliders | Third-party marks: descriptive use |
| services/refurbished-laptops.webp | sales 1.jpg | "Refurb, Reuse, Recycle" laptops | Refurbished section, home card | Stock-style |
| services/new-laptops.webp | sales 2.jpg | Laptops | Refurbished page (empty state) | Stock-style |
| services/laptop-rental.webp | rental lap.png | Laptop | Rentals | Stock-style |
| services/desktop-rental.webp | desktop.jpg | Desktop | Rentals | Stock-style |
| services/network-rental.webp | network-switch-with-cables.jpg | Network switch | Rentals | Stock-style |
| services/mac-rental.webp | rental_apple-removebg-preview.png | Apple devices | Rentals | Stock-style |
| services/projector-rental.webp | projector.png | Projector | Rentals | Stock-style |
| services/cctv-camera.webp | none: CC0 photo, rawpixel.com/image/5906961 (29-Dec-2026) | CCTV camera on a wall, no brand visible | CCTV page, home cards and sliders | Stock, free for commercial use. Replace with the owner's photo |
| services/cctv-dome.webp | none: CC0 photo by joncutrer, flickr.com/photos/47121680@N00/52587633352 | Dome camera, no brand visible | CCTV page slider, home strip | Stock, free for commercial use |
| services/interactive-panel.webp | none: drawn for this site (interactive-panel.svg) | Interactive panel illustration | Interactive panel page, home cards and sliders | Illustration. Replace with the owner's photo |
| accessories/*.svg (6 files: battery, charger, keyboard, ram, screen, software) | none: drawn for this site (21-Dec-2026) | Illustrations of laptop accessories | Home accessories strip | Illustrations, not product photos. Replace with real shop photos when sent |
| clients/*.webp (10 files) | 1 .client.png … 10 . client.png on the old site, kept as `client-<name>.*` in `_source/original-images/` | Client logos (Lucas TVS, Unislink, Rajalakshmi School of Business, SIBAS Ultrasonics, Great Lakes Institute of Management, Crystal Delta, Aravind Laboratories, Amshuhu iTech Solution, Geekayvee Hydraulics, GrowSmart) | Home "Our Clients" strip | Logos belong to their owners; names read from the logos. Confirm permission (UNVERIFIED #9) |

Since 11-Dec-2026 every image above is also used in `src/data/gallery.ts` (home hero slider, home "Repair · Buy · Rent" strip, rentals/sales/service sliders). Alt text there describes the image, never "our shop".

## Needed from the client (highest SEO and trust value)
Please send these as original photos from a phone, in landscape, well lit:

| Requested file name | What to shoot | Where it will go |
|---|---|---|
| `locations/ashok-nagar-storefront.webp` | Building entrance + signboard, 53rd Street | Ashok Nagar page, schema image |
| `locations/ashok-nagar-interior.webp` | Shop floor / counter | Ashok Nagar page |
| `locations/pattabiram-storefront.webp` | Shop front on CTH Road with signboard | Pattabiram page, schema image |
| `locations/pattabiram-interior.webp` | Inside the shop | Pattabiram page |
| `business/technician-bench.webp` | Technician at the repair bench / microscope | Home hero (replaces stock hero), About |
| `business/chip-level-work.webp` | Real board-level work (BGA station, soldering) | Chip-level page |
| `products/<slug>-1.webp …` | Each refurbished laptop: front, keyboard, side ports | Catalogue |

The same photos should be uploaded to each Google Business Profile.
