import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { business } from "@/data/business";
import { fullAddress, getBranch, publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { services } from "@/data/services";
import { brands } from "@/data/brands";
import { repairCostFactors } from "@/data/content";
import { branchLd, faqLd, pageMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/home/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return publishedBranches.map((b) => ({ slug: b.slug }));
}

const META: Record<string, { title: string; description: string }> = {
  "ashok-nagar": {
    title: "Laptop Service Center in Ashok Nagar, Chennai",
    description:
      "Laptop service center and laptop shop in Ashok Nagar, Chennai: 53rd Street, 7th Avenue. Chip-level repair, all brands, used & new laptops. Near KK Nagar.",
  },
  pattabiram: {
    title: "Laptop Service Center in Pattabiram, Chennai",
    description:
      "Laptop service center and laptop shop in Pattabiram: 478 CTH Road. Chip-level repair, all brands, used & new laptops. Serving Avadi, Hindu College & nearby.",
  },
};

export async function generateMetadata({ params }: Props) {
  const b = getBranch((await params).slug);
  if (!b) return {};
  const m = META[b.slug] ?? { title: `${b.name}`, description: b.intro };
  return pageMetadata({ ...m, path: `/locations/${b.slug}` });
}

export default async function BranchPage({ params }: Props) {
  const b = getBranch((await params).slug);
  if (!b) notFound();
  const areas = serviceAreas.filter((a) => a.branch === b.slug);
  const msg = `Hello Quantum Systems ${b.shortName}, I would like to enquire about a laptop/computer service.`;

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Locations", path: "/locations" }, { name: b.shortName, path: `/locations/${b.slug}` }]}
        eyebrow={`${business.claim} laptop service center · ${b.locality}`}
        title={b.slug === "pattabiram" ? "Expert laptop & computer service center in Pattabiram, Chennai" : "Expert laptop & computer service center in Ashok Nagar, Chennai"}
        intro={b.intro}
      >
        <ContactLink kind="directions" href={b.directionsUrl} label={`Directions header ${b.shortName}`} className={cx(btn.base, btn.primary)}>
          <Navigation className="h-4 w-4" aria-hidden /> Get directions
        </ContactLink>
        <ContactLink kind="call" href={telLink(b.phone.tel)} label={`Call header ${b.shortName}`} className={cx(btn.base, btn.outline)}>
          <Phone className="h-4 w-4" aria-hidden /> Call {b.phone.display}
        </ContactLink>
        <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp header ${b.shortName}`} className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> WhatsApp
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="card p-7">
            <h2 className="text-2xl">{b.name}</h2>
            <ul className="mt-6 space-y-4 text-slate-ink/90">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden /><address className="not-italic">{fullAddress(b)}</address></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                <span><ContactLink kind="call" href={telLink(b.phone.tel)} label={`Call details ${b.shortName}`} className="font-semibold hover:text-brand-700">{b.phone.display}</ContactLink>
                  {" · "}<ContactLink kind="call" href={telLink(business.phones.secondary.tel)} label={`Call secondary ${b.shortName}`} className="hover:text-brand-700">{business.phones.secondary.display}</ContactLink></span>
              </li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden /><a href={`mailto:${business.email}`} className="break-all hover:text-brand-700">{business.email}</a></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" aria-hidden />{b.hours}</li>
            </ul>
            <h3 className="mt-8 text-lg">Finding us</h3>
            <p className="mt-2 leading-relaxed text-muted">{b.directionsNote}</p>
            <h3 className="mt-8 text-lg">Nearby areas</h3>
            <p className="mt-2 text-muted">{b.nearby.join(" · ")}</p>
          </div>
          <iframe
            title={`Google Map: ${b.name}`}
            src={b.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-[360px] w-full rounded-[var(--radius-card)] border border-line bg-soft"
          />
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-x prose-qs">
          <h2 className="!mt-0">{b.local.title}</h2>
          {b.local.paragraphs.map((p) => <p key={p} className="max-w-3xl">{p}</p>)}
          <h2>{repairCostFactors.title}</h2>
          {repairCostFactors.paragraphs.map((p) => <p key={p} className="max-w-3xl">{p}</p>)}
          <p className="max-w-3xl">
            Not sure whether to fix an old laptop? Read{" "}
            <Link href="/services/laptop-repair">should you repair or replace your laptop</Link>.
          </p>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow={`At ${b.shortName}`} title="Services available at this branch" text="Call ahead for specific parts or complex jobs and we'll confirm the next steps." />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card card-hover flex h-full items-center justify-between gap-3 p-5 hover:border-brand-100">
                  <span><span className="block font-semibold">{s.name}</span><span className="text-sm text-muted">{s.summary}</span></span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
            <li>
              <Link href="/refurbished-laptops" className="card card-hover flex h-full items-center justify-between gap-3 p-5 hover:border-brand-100">
                <span><span className="block font-semibold">Refurbished & second-hand laptops</span><span className="text-sm text-muted">Ask for current stock.</span></span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
              </Link>
            </li>
          </ul>
          <h3 className="mt-12 text-lg">Laptop brands we repair at {b.shortName}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {brands.map((br) => (
              <li key={br.slug}><Link href={`/brands/${br.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand-700">{br.slug === "macbook-repair" ? "MacBook repair" : `${br.name} laptop repair`}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      {areas.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="Service areas" title={`Customers we serve from ${b.shortName}`} />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="card card-hover flex items-center justify-between p-5 font-semibold hover:border-brand-100">
                    Laptop service near {a.name} <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={areas.length > 0 ? "section bg-soft" : "section"}>
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={`${b.shortName} branch: questions`} />
          <FaqList faqs={b.faqs} />
        </div>
      </section>

      <CtaBand message={msg} />
      <JsonLd data={[branchLd(b), faqLd(b.faqs)]} />
    </>
  );
}
