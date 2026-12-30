import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info, Phone } from "lucide-react";
import { brands, getBrand } from "@/data/brands";
import { services } from "@/data/services";
import { serviceAreas } from "@/data/areas";
import { publishedBranches } from "@/data/locations";
import { absoluteUrl, faqLd, pageMetadata } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { BranchCard, CtaBand } from "@/components/home/blocks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

const word = (n: string) => (n.includes("MacBook") ? n : `${n} Laptop`);

export async function generateMetadata({ params }: Props) {
  const b = getBrand((await params).slug);
  if (!b) return {};
  return pageMetadata({
    title: `${word(b.name)} Repair & Service in Chennai`,
    description: `${word(b.name)} repair in Chennai (${b.lines.slice(0, 3).join(", ")}): screen, battery, keyboard and motherboard. Independent service at Pattabiram & Ashok Nagar.`,
    path: `/brands/${b.slug}`,
  });
}

export default async function BrandPage({ params }: Props) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const label = word(b.name);
  const msg = `Hello Quantum Systems, I have a ${b.name} laptop (model: ___) with this problem: ___`;
  const faqs = [
    {
      q: `Is Quantum Systems an authorised ${b.name} laptop service center?`,
      a: `No. We are an independent laptop repair business. For repairs covered by ${b.maker ?? b.name}'s warranty, contact ${b.maker ?? b.name} or its authorised service center. For out-of-warranty repairs, upgrades and chip-level work, we can help.`,
    },
    {
      q: `Which ${b.name} models do you repair?`,
      a: `We regularly see ${b.lines.join(", ")}. For any other model, send us the model number and the problem.`,
    },
    {
      q: `Where can I get my ${label.toLowerCase()} repaired near Pattabiram or Avadi?`,
      a: "At our Pattabiram branch, No. 478, CTH Road, Chennai 600072. It's the nearest Quantum Systems shop for Avadi, Hindu College, Nemilichery and Thiruninravur. Our head office is in Ashok Nagar.",
    },
    {
      q: `Where can I get my ${label} repaired near Ashok Nagar, K.K. Nagar or Vadapalani?`,
      a: "At our head office, No. 83/2, 1st Floor, 53rd Street, 7th Avenue, Ashok Nagar, Chennai 600083. It's also the nearest Quantum Systems shop for West Mambalam and T. Nagar.",
    },
    {
      q: `Where can I get ${label} service near me?`,
      a: `At our Pattabiram and Ashok Nagar shops. Both offer independent ${label} service: repairs, upgrades and chip-level motherboard work for out-of-warranty laptops.`,
    },
    {
      q: `How much does ${label.toLowerCase()} repair cost?`,
      a: "It depends on the model, the fault and the parts. We diagnose first and give you an estimate before starting.",
    },
    ...(b.faqs ?? []),
  ];
  const svc = services.filter((s) => s.category !== "setup" && s.slug !== "printer-repair" && s.slug !== "desktop-repair" && (b.slug === "macbook-repair" || s.slug !== "mac-repair"));

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }, { name: `${b.name} repair`, path: `/brands/${b.slug}` }]}
        eyebrow="Brand repair · Chennai"
        title={`${label} repair & service in Chennai`}
        intro={`Out-of-warranty ${b.name} repairs, upgrades and chip-level motherboard service at our Pattabiram and Ashok Nagar shops.`}
      >
        <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp brand ${b.slug}`} className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> Send your model on WhatsApp
        </ContactLink>
        <ContactLink kind="call" href={telLink()} label={`Call brand ${b.slug}`} className={cx(btn.base, btn.outline)}>
          <Phone className="h-4 w-4" aria-hidden /> Call Now
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-6 flex gap-3 rounded-xl border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0" aria-hidden />
              Quantum Systems is an independent repair business, not an authorised {b.name} service center. {b.maker ?? b.name} is a trademark of its owner.
            </p>
            <div className="prose-qs">
              <p>{b.note}</p>
              <h2>{b.name} models we work on</h2>
              <ul className="!list-none !pl-0 flex flex-wrap gap-2">
                {b.lines.map((l) => <li key={l} className="rounded-full border border-line px-3 py-1 text-sm font-semibold">{b.slug === "macbook-repair" ? l : `${b.name} ${l}`}</li>)}
              </ul>
              <h2>Common {b.name} problems we fix</h2>
              <ul className="!list-none !pl-0 space-y-2.5">
                {b.common.map((c) => <li key={c} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{c}</li>)}
              </ul>
              {b.repairs && (
                <>
                  <h2>{b.repairs.title}</h2>
                  <ul className="!list-none !pl-0 grid gap-2.5 sm:grid-cols-2">
                    {b.repairs.items.map((c) => <li key={c} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{c}</li>)}
                  </ul>
                </>
              )}
            </div>
          </div>
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            {publishedBranches.map((br) => <BranchCard key={br.slug} b={br} />)}
          </aside>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Services" title={`${b.name} repair services`} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {svc.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="card card-hover flex h-full items-center justify-between gap-3 p-5 hover:border-brand-100">
                  <span className="font-semibold">{b.name} {s.navLabel.toLowerCase()}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            Serving customers from{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>{i > 0 && ", "}<Link href={`/service-areas/${a.slug}`} className="font-semibold text-brand-700 hover:underline">{a.name}</Link></span>
            ))}
            , Pattabiram and Ashok Nagar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={`${label} repair: questions`} />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <CtaBand message={msg} />
      <JsonLd
        data={[
          faqLd(faqs),
          { "@context": "https://schema.org", "@type": "Service", name: `${label} repair`, serviceType: "Laptop repair", brand: { "@type": "Brand", name: b.name }, areaServed: { "@type": "City", name: "Chennai" }, url: absoluteUrl(`/brands/${b.slug}`) },
        ]}
      />
    </>
  );
}
