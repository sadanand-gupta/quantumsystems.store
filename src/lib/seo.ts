import type { Metadata } from "next";
import { SITE_URL, business } from "@/data/business";
import { publishedBranches, type Branch } from "@/data/locations";
import { services, type Service } from "@/data/services";
import { accessories } from "@/data/accessories";
import type { Product } from "@/data/products";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path === "/" ? "" : path}`;

const OG_IMAGE = "/images/business/laptops-hero.webp";

/** Build per-page metadata with canonical, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  image = OG_IMAGE,
  noindex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      siteName: business.name,
      title,
      description,
      locale: "en_IN",
      images: [{ url: image, alt: `${business.name}, Chennai` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/* ---------- JSON-LD builders (only verified facts) ---------- */

const orgId = `${SITE_URL}/#organization`;
const branchId = (b: Branch) => `${SITE_URL}/locations/${b.slug}#business`;

/** Both shops open Monday to Saturday; the times differ. */
const openingHours = (b: Branch) => [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: b.openingTimes.opens,
    closes: b.openingTimes.closes,
  },
];

const gbpProfiles = () => publishedBranches.map((b) => b.gbpUrl).filter((u): u is string => !!u);
const orgProfiles = () => [...gbpProfiles(), ...business.social.map((s) => s.url)];

/** WebSite node: tells Google the site name to show in results. */
export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: business.name,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
    // The agency that designed and built the site (the footer's "Website by" credit).
    creator: {
      "@type": "Organization",
      name: business.developer.name,
      url: business.developer.url,
      description: `Web design and development company that designed and built the ${business.name} website.`,
      email: business.developer.email,
      telephone: business.developer.whatsapp.tel,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "website development enquiries",
        telephone: business.developer.whatsapp.tel,
        email: business.developer.email,
        url: business.developer.whatsapp.wa,
      },
    },
  };
}

/** The founder and owner as a Person, linked to his LinkedIn profile (business.founder). */
export function founderLd() {
  const f = business.founder;
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/about#founder`,
    name: f.name,
    givenName: f.givenName,
    familyName: f.familyName,
    jobTitle: f.role,
    url: absoluteUrl("/about"),
    sameAs: [f.linkedin],
    worksFor: { "@id": orgId },
    knowsAbout: ["Laptop repair", "Chip-level motherboard repair", "MacBook repair", "IT hardware rental"],
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: business.name,
    url: SITE_URL,
    logo: absoluteUrl("/images/brand/quantum-systems-logo.png"),
    email: business.email,
    telephone: business.phones.primary.tel,
    description: business.description,
    foundingDate: business.founded,
    founder: founderLd(),
    // Only profiles of this site's business: the branches' Google Business Profiles
    // and the official social pages (business.social). The old website is not
    // listed: quantumsystems.store is the only site in use.
    ...(orgProfiles().length ? { sameAs: orgProfiles() } : {}),
    contactPoint: [
      { "@type": "ContactPoint", telephone: business.phones.primary.tel, contactType: "customer service", areaServed: "IN", availableLanguage: ["en"] },
    ],
    subOrganization: publishedBranches.map((b) => ({ "@id": branchId(b) })),
  };
}

export function branchLd(b: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": ["ComputerStore", "LocalBusiness"],
    "@id": branchId(b),
    name: b.name,
    parentOrganization: { "@id": orgId },
    url: absoluteUrl(`/locations/${b.slug}`),
    image: absoluteUrl(OG_IMAGE),
    logo: absoluteUrl("/images/brand/quantum-systems-logo.png"),
    telephone: b.phone.tel,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: b.street,
      addressLocality: `${b.locality}, ${b.city}`,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: b.country,
    },
    ...(b.geo ? { geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng } } : {}),
    hasMap: b.gbpUrl ?? b.directionsUrl,
    ...(b.gbpUrl ? { sameAs: [b.gbpUrl] } : {}),
    knowsAbout: ["Laptop repair", "Desktop repair", "Chip-level motherboard repair", "Laptop service center", "Second-hand laptops"],
    openingHoursSpecification: openingHours(b),
    areaServed: [b.locality, ...b.nearby].map((n) => ({ "@type": "Place", name: `${n}, Chennai` })),
    makesOffer: [
      ...[...services.map((s) => s.name), "Refurbished & second-hand laptop sales", "Laptop and IT equipment rental"].map((n) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: n },
      })),
      // Accessories: named only, with no price (CLAUDE-SEO.md section 6). Plain Offers, not
      // Product: Google flags a Product without price/reviews as an invalid product snippet
      // (Search Console, 24-Dec-2026: "Product snippets: 12 invalid items").
      ...accessories.map((a) => ({ "@type": "Offer", name: a.label, category: "Laptop accessories and spare parts" })),
    ],
  };
}

/**
 * Service area page: laptop and computer repair offered TO an area BY its nearest branch.
 * The area goes in areaServed only, never in an address: there is no shop there.
 */
export function areaServiceLd(areaName: string, areaSlug: string, branch: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/service-areas/${areaSlug}#service`,
    name: `Laptop and computer repair for ${areaName}`,
    serviceType: "Laptop repair",
    url: absoluteUrl(`/service-areas/${areaSlug}`),
    provider: { "@id": branchId(branch) },
    areaServed: { "@type": "Place", name: `${areaName}, Chennai, Tamil Nadu` },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceLocation: { "@id": branchId(branch) },
      servicePhone: branch.phone.tel,
      serviceUrl: absoluteUrl(`/service-areas/${areaSlug}`),
    },
  };
}

export function serviceLd(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: absoluteUrl(`/services/${s.slug}`),
    provider: publishedBranches.map((b) => ({ "@id": branchId(b) })),
    areaServed: { "@type": "City", name: "Chennai" },
  };
}

/** A non-repair offering (rentals, laptop sales) provided by both branches, with its item list. */
export function offeringLd({ name, serviceType, description, path, items }: { name: string; serviceType: string; description: string; path: string; items: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    provider: publishedBranches.map((b) => ({ "@id": branchId(b) })),
    areaServed: { "@type": "City", name: "Chennai" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: items.map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
    },
  };
}

export function productLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    brand: { "@type": "Brand", name: p.brand },
    model: p.model,
    description: p.description,
    image: p.images.map((i) => absoluteUrl(i)),
    itemCondition: p.condition === "New" ? "https://schema.org/NewCondition" : "https://schema.org/RefurbishedCondition",
    ...(p.price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: p.price,
            availability: p.availability === "sold_out" ? "https://schema.org/SoldOut" : p.availability === "limited" ? "https://schema.org/LimitedAvailability" : "https://schema.org/InStock",
            url: absoluteUrl(`/refurbished-laptops/${p.slug}`),
            seller: { "@id": orgId },
          },
        }
      : {}),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
