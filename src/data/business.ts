/**
 * Single source of truth for Quantum Systems business details.
 * Sources: quantumsystems.tech (fetched 7-Dec-2026) and the Speedolive x Quantum Systems
 * service agreement (5-Dec-2026). Anything marked `verify` must be confirmed by the client
 * before launch: see /docs/UNVERIFIED.md.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://quantumsystems.store").replace(/\/$/, "");

export const business = {
  name: "Quantum Systems",
  legalType: "Proprietorship",
  tagline: "Laptop & computer sales, service and IT support in Chennai",
  description:
    "Quantum Systems is a Chennai laptop and computer service business with shops in Ashok Nagar and Pattabiram. We repair laptops, desktops, MacBooks and printers (including chip-level motherboard work), sell new and refurbished laptops, install software and rent out laptops, desktops and IT equipment.",
  email: "contact@quantumsystems.store",
  /** Older address, still monitored. */
  emailAlt: "quantumsystemsch@gmail.com",
  phones: {
    primary: { display: "+91 98405 15740", tel: "+919840515740" },
    secondary: { display: "+91 98405 15741", tel: "+919840515741" },
  },
  /** WhatsApp number without "+" (wa.me format). Old site uses this number for WhatsApp. */
  whatsapp: "919840515740",
  /** Opening hours per shop, confirmed by the owner 12-Dec-2026. Both are closed on Sundays. */
  hours: {
    ashokNagar: { summary: "Mon–Sat 10:30 AM – 8:00 PM · Sunday closed", opens: "10:30", closes: "20:00" },
    pattabiram: { summary: "Mon–Sat 10:00 AM – 7:00 PM · Sunday closed", opens: "10:00", closes: "19:00" },
  },
  oldWebsite: "https://www.quantumsystems.tech/",
  /** Ashok Nagar Google Business Profile (shows its reviews). Was a plain Google search link. */
  reviewsUrl: "https://maps.google.com/?cid=8062607197606008123",
  brandsSold: ["HP", "Dell", "Lenovo", "Acer", "ASUS", "Apple"],
  /** Confirmed by the owner 12-Dec-2026 (matches the Google profile). Was January 2023. */
  founded: "2021-01",
  foundedDisplay: "January 2021",
  /** Experience of the owner and team, not years in business: computer installation and troubleshooting
   *  since 2006 (confirmed by the owner, 12-Dec-2026). Was 7. */
  expertiseYears: 20,
  experienceSince: 2006,
  /**
   * Marketing claim requested by the client (8-Dec-2026). Change or remove it here in one place.
   * ASCI expects "No.1 / best" claims to be substantiated; keep it out of structured data.
   */
  claim: "No.1",
  /**
   * Founder and owner (from his LinkedIn profile, shared by the client 18-Dec-2026: "Founder at Quantum
   * Systems"). Shown on /about, in the Organization schema's `founder` and in llms.txt, so searches and AI
   * assistants can answer "who owns / who founded Quantum Systems". The 20 years since 2006 is his career.
   */
  founder: {
    name: "Yuvaraj Masilamani",
    givenName: "Yuvaraj",
    familyName: "Masilamani",
    role: "Founder & Owner",
    linkedin: "https://www.linkedin.com/in/yuvaraj-masilamani-2ba0a837/",
  },
  /**
   * Official social profiles (links confirmed from the owner's accounts, 15-Dec-2026). Shown as icons in
   * the footer and listed in the Organization schema's sameAs. When a custom Facebook username or LinkedIn
   * public URL is set, change the url here, in this one place.
   */
  social: [
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=100089536810996" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/quantumsystemsch/" },
    { key: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/147137943/" },
  ],
  /**
   * The agency that designed and built the site. Contact details (given by Speedolive, 18-Dec-2026) are
   * used only in machine-readable data (WebSite schema `creator`, llms.txt), never shown in the UI.
   */
  developer: {
    name: "Speedolive",
    url: "https://speedolive.in",
    email: "speedolive369@gmail.com",
    whatsapp: { display: "+91 78240 51456", tel: "+917824051456", wa: "https://wa.me/917824051456" },
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/refurbished-laptops", label: "Refurbished Laptops" },
  { href: "/rentals", label: "Rentals" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
] as const;
