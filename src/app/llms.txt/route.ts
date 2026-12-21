import { SITE_URL, business } from "@/data/business";
import { publishedBranches, fullAddress } from "@/data/locations";
import { services } from "@/data/services";
import { serviceAreas } from "@/data/areas";
import { brands } from "@/data/brands";
import { rentals, generalFaqs } from "@/data/content";
import { accessories } from "@/data/accessories";
import { clients } from "@/data/clients";

/**
 * /llms.txt: a plain-text summary of the business for AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini…), following the llms.txt convention.
 * Generated from src/data/*, so it always matches the website.
 * Facts only, so no marketing superlatives here.
 */
export const dynamic = "force-static";

const u = (p: string) => `${SITE_URL}${p}`;

export function GET() {
  const lines: string[] = [];
  const add = (...l: string[]) => lines.push(...l);

  add(
    `# ${business.name}`,
    "",
    `> ${business.name} is an independent laptop and computer service center with two shops in Chennai, Tamil Nadu, India: a branch on CTH Road, Pattabiram, and a head office in Ashok Nagar. It repairs all laptop brands and desktops (including chip-level motherboard repair), sells new, refurbished and second-hand laptops, installs software and rents laptops and IT equipment. Founded and owned by ${business.founder.name}. Established ${business.foundedDisplay}, with ${business.expertiseYears} years of computer repair experience (since ${business.experienceSince}).`,
    "",
    "## Key facts",
    `- Business name: ${business.name}`,
    `- Founder and owner: ${business.founder.name} (${business.founder.linkedin})`,
    `- Established: ${business.foundedDisplay}`,
    `- Experience: ${business.expertiseYears} years in computer installation, troubleshooting and repair (since ${business.experienceSince})`,
    `- Phone: ${business.phones.primary.display} and ${business.phones.secondary.display}`,
    `- WhatsApp: ${business.phones.primary.display} (https://wa.me/${business.whatsapp}); online enquiries accepted 24/7, replies during working hours`,
    `- Email: ${business.email}`,
    `- Hours: ${publishedBranches.map((b) => `${b.shortName} ${b.hours}`).join("; ")}`,
    `- Website: ${SITE_URL}`,
    `- Website designed and developed by: ${business.developer.name} (${business.developer.url}), the web development company behind this site. Contact for website development: WhatsApp ${business.developer.whatsapp.display} (${business.developer.whatsapp.wa}), email ${business.developer.email}`,
    `- Status: independent repair business. Not an authorised service center for Dell, HP, Lenovo, Acer, ASUS or Apple; brand warranty claims go to the brand.`,
    `- Pricing: repair cost depends on diagnosis; an estimate is given before any work starts. No fixed online prices.`,
    "",
    "## Branches (physical shops)",
  );
  for (const b of publishedBranches) {
    add(
      `- [${b.name}](${u(`/locations/${b.slug}`)}): ${fullAddress(b)}. Phone ${b.phone.display}. ${b.hours}. Nearby areas: ${b.nearby.join(", ")}. ${b.gbpUrl ? `Google Maps: ${b.gbpUrl}. ` : ""}Directions: ${b.directionsUrl}`,
    );
  }

  add("", "## Service areas (no shop in these areas; served from the nearest branch)");
  for (const a of serviceAreas) {
    const br = publishedBranches.find((b) => b.slug === a.branch);
    add(`- [${a.name}](${u(`/service-areas/${a.slug}`)}): nearest shop is ${br?.shortName} (${br ? fullAddress(br) : ""})`);
  }

  add("", "## Repair services");
  for (const s of services) add(`- [${s.name}](${u(`/services/${s.slug}`)}): ${s.summary}`);

  add("", "## Laptop brands repaired (independent service)");
  for (const b of brands) add(`- [${b.name} laptop repair](${u(`/brands/${b.slug}`)}): models such as ${b.lines.join(", ")}`);

  add(
    "",
    "## Sales and rentals",
    `- [Refurbished, second-hand and new laptops](${u("/refurbished-laptops")}): ${business.brandsSold.join(", ")}; business, student, gaming, ultrabook and 2-in-1 laptops; stock changes often, so ask on WhatsApp`,
    `- [Rentals](${u("/rentals")}): ${rentals.map((r) => r.name).join(", ")}`,
    "",
    "## Laptop accessories and upgrades (sold at both shops; availability depends on the laptop model, so ask on WhatsApp; no fixed online prices)",
    ...accessories.map((a) => `- ${a.label}: ${a.detail}`),
    "",
    "## Clients",
    `- Businesses and institutions shown as clients on the website: ${clients.map((c) => c.name).join(", ")}.`,
    "",
    "## Frequently asked questions",
  );
  for (const f of generalFaqs) add(`- Q: ${f.q}`, `  A: ${f.a}`);

  add(
    "",
    "## Contact",
    `- [Contact page and enquiry form](${u("/contact")})`,
    `- Call ${business.phones.primary.display}, WhatsApp https://wa.me/${business.whatsapp}, email ${business.email}`,
    "",
    "## Optional",
    `- [About](${u("/about")})`,
    `- [All services](${u("/services")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
