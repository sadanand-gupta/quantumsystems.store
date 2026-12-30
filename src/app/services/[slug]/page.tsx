import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Phone } from "lucide-react";
import { getService, services } from "@/data/services";
import { publishedBranches } from "@/data/locations";
import { serviceAreas } from "@/data/areas";
import { faqLd, pageMetadata, serviceLd } from "@/lib/seo";
import { serviceMessage, telLink, whatsappLink } from "@/lib/whatsapp";
import { FaqList, JsonLd, PageHeader, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { BranchCard, CtaBand, ImageCard } from "@/components/home/blocks";
import { ImageSlider } from "@/components/ui/ImageSlider";
import { serviceGalleries } from "@/data/gallery";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: s.image });
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const related = s.related.map((r) => services.find((x) => x.slug === r)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  const msg = serviceMessage(s.name.toLowerCase());

  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }, { name: s.navLabel, path: `/services/${s.slug}` }]}
        eyebrow="Service · Chennai"
        title={s.name}
        intro={s.summary}
      >
        <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp (${s.slug})`} className={cx(btn.base, btn.whatsapp)}>
          <WhatsAppIcon className="h-4.5 w-4.5" /> Enquire on WhatsApp
        </ContactLink>
        <ContactLink kind="call" href={telLink()} label={`Call (${s.slug})`} className={cx(btn.base, btn.outline)}>
          <Phone className="h-4 w-4" aria-hidden /> Call Now
        </ContactLink>
      </PageHeader>

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="prose-qs">
            {s.intro.map((p) => <p key={p}>{p}</p>)}
            <h2>What we handle</h2>
            <ul className="!list-none !pl-0 grid gap-2.5 sm:grid-cols-2">
              {s.includes.map((i) => (
                <li key={i} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-leaf-700" aria-hidden />{i}</li>
              ))}
            </ul>
            {s.signs && (
              <>
                <h2>{s.signs.title}</h2>
                <ul>{s.signs.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </>
            )}
            <h2>How it works</h2>
            <p>
              {s.shareText ? "Call or WhatsApp us with what you need" : "Call or WhatsApp us with your device model and the problem"}, or walk in at our <Link href="/locations/ashok-nagar">Ashok Nagar</Link> or{" "}
              <Link href="/locations/pattabiram">Pattabiram</Link> shop. {s.shareText ? "We understand the requirement or check the fault" : "We inspect the device, explain the fault"} and give you an estimate, and work starts only after you approve it.
            </p>
            {s.guides?.map((g) => (
              <div key={g.title}>
                <h2>{g.title}</h2>
                {g.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            ))}
            {s.guides && (
              <p>
                Compare with our <Link href="/refurbished-laptops">second-hand, refurbished and new laptops</Link>, or see how{" "}
                <Link href="/services/chip-level-motherboard-repair">chip-level motherboard repair</Link> and an{" "}
                <Link href="/services/laptop-ssd-ram-upgrade">SSD and RAM upgrade</Link> work.
              </p>
            )}
          </div>
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="card overflow-hidden">
              {serviceGalleries[s.slug] ? (
                <ImageSlider slides={serviceGalleries[s.slug]} label={`${s.navLabel} images`} sizes="(min-width:1024px) 35vw, 100vw" aspect="aspect-[3/2]" />
              ) : (
                <div className="group shine relative overflow-hidden">
                  <Image src={s.image} alt={s.imageAlt} width={900} height={600} sizes="(min-width:1024px) 35vw, 100vw" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.04]" />
                </div>
              )}
              <div className="p-6">
                <h2 className="text-lg">Get help with {s.navLabel.toLowerCase()}</h2>
                <p className="mt-2 text-sm text-muted">{s.shareText ?? "Share your device model and a photo of the problem for quicker guidance."}</p>
                <div className="mt-5 grid gap-2.5">
                  <ContactLink kind="whatsapp" href={whatsappLink(msg)} label={`WhatsApp aside (${s.slug})`} className={cx(btn.base, btn.whatsapp)}>
                    <WhatsAppIcon className="h-4.5 w-4.5" /> WhatsApp us
                  </ContactLink>
                  <Link href={`/contact?service=${encodeURIComponent(s.name)}`} className={cx(btn.base, btn.outline)}>Send an enquiry</Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title={`${s.navLabel}: common questions`} />
          <FaqList faqs={s.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Where to go" title={`${s.navLabel} at our Chennai branches`} />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {publishedBranches.map((b) => <BranchCard key={b.slug} b={b} />)}
          </div>
          <p className="mt-6 text-muted">
            {s.navLabel} for customers in Pattabiram, Ashok Nagar and nearby areas:{" "}
            {serviceAreas.map((a, i) => (
              <span key={a.slug}>{i > 0 && ", "}<Link href={`/service-areas/${a.slug}`} className="font-semibold text-brand-700 hover:underline">{a.name}</Link></span>
            ))}
            .
          </p>
          {related.length > 0 && (
            <>
              <h2 className="mt-20 text-2xl">Related services</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((r) => <ImageCard key={r.slug} title={r.navLabel} text={r.summary} href={`/services/${r.slug}`} image={r.image} />)}
              </div>
            </>
          )}
        </div>
      </section>

      <CtaBand message={msg} />
      <JsonLd data={[serviceLd(s), faqLd(s.faqs)]} />
    </>
  );
}
