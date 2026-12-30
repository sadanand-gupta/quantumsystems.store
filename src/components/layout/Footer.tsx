import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches, fullAddress } from "@/data/locations";
import { services } from "@/data/services";
import { serviceAreas } from "@/data/areas";
import { brands } from "@/data/brands";
import { ContactLink } from "@/components/ui/ContactLink";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/ui/icons";
import { telLink, whatsappLink } from "@/lib/whatsapp";

const FOOTER_SERVICES = [
  "laptop-repair",
  "chip-level-motherboard-repair",
  "laptop-screen-replacement",
  "laptop-battery-charging-repair",
  "laptop-keyboard-replacement",
  "data-recovery",
  "desktop-repair",
  "mac-repair", "cctv-installation-service", "interactive-panel-service"];

const company = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/refurbished-laptops", label: "Refurbished Laptops" },
  { href: "/rentals", label: "Rentals" },
  { href: "/locations", label: "Our Locations" },
  { href: "/contact", label: "Contact" },
];

const SOCIAL_ICONS = { facebook: FacebookIcon, instagram: InstagramIcon, linkedin: LinkedInIcon } as const;
// Each network in its own colour, so the icons stand out on the dark footer.
const SOCIAL_BG = {
  facebook: "bg-[#1877F2]",
  instagram: "bg-[linear-gradient(45deg,#f9a825_0%,#e1306c_50%,#833ab4_100%)]",
  linkedin: "bg-[#0A66C2]",
} as const;

const heading = "text-xs font-bold uppercase tracking-[0.14em] text-white";
const link = "text-[0.92rem] text-white/65 transition-colors hover:text-white";
const chip = "inline-block rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[0.82rem] font-medium text-white/75 transition-colors hover:border-brand/50 hover:text-white";

export function Footer() {
  const year = new Date().getFullYear();
  const svc = FOOTER_SERVICES.map((s) => services.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[-10%] h-80 w-80 rounded-full bg-leaf/10 blur-3xl" />

      <div className="container-x relative pt-14 sm:pt-16">
        {/* Top: brand + quick contact */}
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <Link href="/" aria-label={`${business.name} home`} className="inline-block rounded-xl bg-white px-3 py-2">
              <Image src="/images/brand/quantum-systems-logo.webp" alt={`${business.name} logo`} width={600} height={180} sizes="134px" className="h-9 w-auto sm:h-10" />
            </Link>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed">
              Expert laptop &amp; computer service center in Pattabiram &amp; Ashok Nagar, Chennai, established {business.foundedDisplay} with {business.expertiseYears} years of experience: repairs, chip-level motherboard service, refurbished laptops, software and IT rentals.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-white/60">
              <Clock className="h-4 w-4 text-leaf" aria-hidden /> Open Monday to Saturday · Online enquiries 24/7
            </p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-white">Follow us</p>
            <ul aria-label="Social media" className="mt-3 flex items-center gap-3">
              {business.social.map((s) => {
                const Icon = SOCIAL_ICONS[s.key];
                return (
                  <li key={s.key}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer me"
                      aria-label={`${business.name} on ${s.label}`}
                      title={s.label}
                      className={`grid h-11 w-11 place-items-center rounded-full text-white shadow-lg ring-2 ring-white/25 transition hover:-translate-y-0.5 hover:ring-white/70 ${SOCIAL_BG[s.key]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <ContactLink kind="call" href={telLink()} label="Call (footer)" className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-brand/50 hover:bg-white/[0.08]">
              <Phone className="h-5 w-5 text-brand" aria-hidden /> Call
            </ContactLink>
            <ContactLink kind="whatsapp" href={whatsappLink()} label="WhatsApp (footer)" className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-whatsapp/50 hover:bg-white/[0.08]">
              <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> WhatsApp
            </ContactLink>
            <a href={`mailto:${business.email}`} className="flex flex-col items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-2 py-4 text-center text-sm font-semibold text-white transition-colors hover:border-brand/50 hover:bg-white/[0.08]">
              <Mail className="h-5 w-5 text-brand" aria-hidden /> Email
            </a>
            <p className="col-span-3 text-center text-xs text-white/50 sm:text-sm lg:text-right">
              <ContactLink kind="call" href={telLink()} label="Call number (footer)" className="hover:text-white">{business.phones.primary.display}</ContactLink>
              {" · "}
              <ContactLink kind="call" href={telLink(business.phones.secondary.tel)} label="Call secondary (footer)" className="hover:text-white">{business.phones.secondary.display}</ContactLink>
              <span className="hidden sm:inline">{" · "}<a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a></span>
            </p>
          </div>
        </div>

        {/* Branches */}
        <div className="grid gap-3 border-b border-white/10 py-10 sm:grid-cols-2 sm:gap-4">
          {publishedBranches.map((b) => (
            <div key={b.slug} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-leaf"><MapPin className="h-5 w-5" aria-hidden /></span>
              <div className="min-w-0">
                <Link href={`/locations/${b.slug}`} className="font-semibold text-white hover:text-brand">
                  Laptop service center, {b.shortName} <span className="text-xs font-medium uppercase tracking-wider text-white/60">· {b.role}</span>
                </Link>
                <address className="mt-1 text-sm not-italic leading-relaxed text-white/60">{fullAddress(b)}</address>
                <p className="mt-1 text-sm text-white/60">{b.hours}</p>
                <ContactLink kind="directions" href={b.directionsUrl} label={`Directions ${b.shortName} (footer)`} className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-white">
                  <Navigation className="h-3.5 w-3.5" aria-hidden /> Get directions
                </ContactLink>
              </div>
            </div>
          ))}
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 lg:grid-cols-[1fr_0.8fr_1.6fr]">
          <nav aria-label="Services">
            <h2 className={heading}>Services</h2>
            <ul className="mt-4 space-y-2.5">
              {svc.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className={link}>{s.navLabel}</Link></li>
              ))}
              <li>
                <Link href="/services" className="inline-flex items-center gap-1 text-[0.92rem] font-semibold text-brand hover:text-white">
                  All services <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className={heading}>Company</h2>
            <ul className="mt-4 space-y-2.5">
              {company.map((c) => (
                <li key={c.href}><Link href={c.href} className={link}>{c.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="col-span-2 space-y-8 lg:col-span-1">
            <nav aria-label="Areas we serve">
              <h2 className={heading}>Areas we serve</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {publishedBranches.map((b) => (
                  <li key={b.slug}><Link href={`/locations/${b.slug}`} className={chip}>{b.shortName}</Link></li>
                ))}
                {serviceAreas.map((a) => (
                  <li key={a.slug}><Link href={`/service-areas/${a.slug}`} className={chip}>{a.name}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Brands we repair">
              <h2 className={heading}>Brands we repair</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {brands.map((b) => (
                  <li key={b.slug}><Link href={`/brands/${b.slug}`} className={chip}>{b.slug === "macbook-repair" ? "MacBook" : b.name}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center gap-3 py-6 text-center text-xs text-white/50 sm:flex-row sm:justify-between sm:text-left">
          <p>© {year} {business.name}, Chennai. All rights reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms &amp; Conditions</Link></li>
            <li>
              <a
                href={business.developer.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand/60 bg-brand/15 px-4 py-1.5 text-[0.82rem] font-semibold text-white transition-colors hover:bg-brand hover:text-white"
              >
                Website by <span className="font-extrabold">{business.developer.name}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
