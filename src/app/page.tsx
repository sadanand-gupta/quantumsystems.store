import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Cpu, Layers, MapPin, Navigation, Phone, Receipt, ShieldCheck, Store, Wrench } from "lucide-react";
import { business } from "@/data/business";
import { publishedBranches } from "@/data/locations";
import { serviceCategories, services } from "@/data/services";
import { brands } from "@/data/brands";
import { generalFaqs, processSteps, strengths, testimonials } from "@/data/content";
import { refurbishedTypes, products } from "@/data/products";
import { serviceAreas } from "@/data/areas";
import { pageMetadata, faqLd, branchLd } from "@/lib/seo";
import { telLink, whatsappLink } from "@/lib/whatsapp";
import { ContactLink } from "@/components/ui/ContactLink";
import { WhatsAppIcon } from "@/components/ui/icons";
import { FaqList, JsonLd, SectionHeading } from "@/components/ui/primitives";
import { btn, cx } from "@/components/ui/styles";
import { BranchCard, CtaBand } from "@/components/home/blocks";
import { ProductCard } from "@/components/products/ProductCard";
import { ImageSlider } from "@/components/ui/ImageSlider";
import { ImageMarquee } from "@/components/ui/ImageMarquee";
import { AccessoriesMarquee } from "@/components/ui/AccessoriesMarquee";
import { accessories, accessoryServiceLinks } from "@/data/accessories";
import { ReviewSlider } from "@/components/ui/ReviewSlider";
import { CountUp } from "@/components/ui/CountUp";
import { ClientLogos } from "@/components/ui/ClientLogos";
import { clients } from "@/data/clients";
import { gallery, heroSlides } from "@/data/gallery";

export const metadata = pageMetadata({
  title: "Laptop Service Center in Pattabiram & Ashok Nagar, Chennai",
  description:
    "Laptop service center & shop in Pattabiram (CTH Road) and Ashok Nagar, Chennai. All-brand & chip-level repair, used & new laptops, batteries, chargers, SSD.",
  path: "/",
  absoluteTitle: true,
});

const strengthIcons = [Cpu, Receipt, Layers, Wrench, Store, ShieldCheck];
/** Bento: [feature 2×2] + 4 singles, then [wide refurbished] + 2 singles, then 2 wide. Indexes into serviceCategories. */
const BENTO_ORDER = [0, 2, 1, 3, 5, 4, 6, 7, 8, 9];
const POPULAR = ["laptop-screen-replacement", "laptop-battery-charging-repair", "laptop-keyboard-replacement", "laptop-hinge-body-repair", "laptop-overheating-service", "laptop-water-damage-repair", "laptop-ssd-ram-upgrade", "windows-installation-virus-removal", "data-recovery"];
const popular = POPULAR.map((s) => services.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => Boolean(x));

export default function HomePage() {
  const featured = products.filter((p) => p.availability !== "sold_out").slice(0, 3);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-brand-50 via-white to-white">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-20 h-[30rem] w-[30rem] rounded-full bg-brand/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute right-[30%] top-40 h-72 w-72 rounded-full bg-leaf/15 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28 lg:pt-20">
          <div className="animate-rise">
            <Link href="/locations" className="group inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/90 py-1 pl-1 pr-3 text-xs font-semibold text-slate-ink shadow-sm backdrop-blur hover:border-brand">
              <span className="rounded-full bg-gradient-to-r from-brand-700 to-leaf-700 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white">{business.claim} choice</span>
              Best laptop service center · Pattabiram &amp; Ashok Nagar
              <ArrowRight className="h-3.5 w-3.5 text-brand-700 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <h1 className="mt-6 text-[2.4rem] leading-[1.05] tracking-[-0.025em] sm:text-[3.4rem] lg:text-[4rem]">
              Expert laptop &amp; computer service center in <span className="text-gradient">Pattabiram &amp; Ashok Nagar</span>, Chennai
            </h1>
            <p className="lead mt-6 max-w-xl">
              Expert repairs, chip-level motherboard service, upgrades, refurbished laptops and IT support for HP, Dell, Lenovo, Acer, ASUS and Apple, at our shops on CTH Road, Pattabiram (close to Hindu College, Nemilichery and Thiruninravur) and in Ashok Nagar, with an honest diagnosis before any work starts.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-ink">
              {[`${business.expertiseYears} years of experience`, "Expert chip-level technicians", "Multi-brand laptop specialists", "24/7 online enquiries"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-leaf-700" aria-hidden />{t}</li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className={cx(btn.base, btn.primary, "px-7 py-3.5")}>Book a Service <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link href="/refurbished-laptops" className={cx(btn.base, btn.outline, "px-7 py-3.5")}>Explore Refurbished Laptops</Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
              <ContactLink kind="call" href={telLink()} label="Call (hero)" className="inline-flex items-center gap-2 text-ink hover:text-brand-700">
                <Phone className="h-4 w-4 text-brand-700" aria-hidden /> {business.phones.primary.display}
              </ContactLink>
              <ContactLink kind="whatsapp" href={whatsappLink("Hello Quantum Systems, I would like to enquire about laptop repair services.")} label="WhatsApp (hero)" className="inline-flex items-center gap-2 text-ink hover:text-whatsapp-700">
                <WhatsAppIcon className="h-4.5 w-4.5 text-whatsapp-700" /> WhatsApp
              </ContactLink>
              <Link href="/locations" className="inline-flex items-center gap-2 text-ink hover:text-brand-700">
                <Navigation className="h-4 w-4 text-brand-700" aria-hidden /> Get directions
              </Link>
            </div>
          </div>

          <div className="relative lg:pl-4">
            <div className="ring-gradient relative rounded-[2rem] bg-white/70 p-2.5 shadow-[var(--shadow-lift)] backdrop-blur">
              <div className="overflow-hidden rounded-[1.6rem] border border-line bg-white">
                <ImageSlider slides={heroSlides} label="Quantum Systems services" sizes="(min-width:1024px) 46vw, 100vw" priority interval={5500} />
                <div className="grid grid-cols-3 divide-x divide-line border-t border-line text-center">
                  {[["Sales", "New & refurbished"], ["Service", "All brands"], ["Rentals", "Laptops & IT"]].map(([t, s]) => (
                    <div key={t} className="px-2 py-3.5">
                      <p className="text-sm font-bold text-ink">{t}</p>
                      <p className="text-xs text-muted">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="animate-floaty absolute -left-3 top-6 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 pr-4 shadow-[var(--shadow-lift)] backdrop-blur sm:flex lg:-left-8">
              <span className="icon-chip h-9 w-9 rounded-lg"><Cpu className="h-4.5 w-4.5" aria-hidden /></span>
              <span className="text-sm font-bold leading-tight text-ink">Chip-level<br /><span className="font-medium text-muted">motherboard repair</span></span>
            </div>
            <div className="animate-floaty absolute -right-2 bottom-24 hidden items-center gap-3 rounded-2xl border border-line bg-white/95 p-3 pr-4 shadow-[var(--shadow-lift)] backdrop-blur [animation-delay:1.5s] sm:flex lg:-right-6">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-leaf-50 text-leaf-700"><Receipt className="h-4.5 w-4.5" aria-hidden /></span>
              <span className="text-sm font-bold leading-tight text-ink">Estimate first<br /><span className="font-medium text-muted">you approve, we repair</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* ACCESSORIES STRIP */}
      <section aria-labelledby="accessories-title" className="border-b border-line bg-soft py-10">
        <div className="container-x mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">Laptop accessories</p>
            <h2 id="accessories-title" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Batteries, chargers, upgrades &amp; more</h2>
          </div>
          <p className="text-sm text-muted">Tap any item to check availability on WhatsApp.</p>
        </div>
        <AccessoriesMarquee items={accessories} />
        <div className="container-x mt-6">
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            Our Pattabiram and Ashok Nagar shops supply laptop batteries, chargers and adapters, keyboards and mouse, RAM and SSDs, laptop screens, and data recovery software and antivirus licences. Send your laptop&apos;s model number on WhatsApp and we&apos;ll confirm what is available.
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold">
            <span className="text-muted">We also fit them:</span>
            {accessoryServiceLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-brand-700 hover:underline">{l.label}</Link>
            ))}
          </p>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section aria-label="Brands we repair" className="border-b border-line bg-white">
        <div className="container-x flex flex-col items-center gap-6 py-10 lg:flex-row lg:justify-between">
          <p className="shrink-0 text-sm font-semibold text-muted">Repairs &amp; upgrades for every major brand</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 lg:gap-x-14">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/brands/${b.slug}`} className="text-xl font-extrabold tracking-tight text-slate-ink/60 transition-colors hover:text-brand-700 sm:text-2xl">
                  {b.slug === "macbook-repair" ? "MacBook" : b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STATS */}
      <section aria-label="Quantum Systems at a glance" className="border-b border-line bg-white">
        <dl className="container-x grid grid-cols-2 divide-line py-10 lg:grid-cols-4 lg:divide-x">
          {[
            { n: <CountUp to={Number(business.expertiseYears)} suffix=" years" />, l: `Computer repair experience, since ${business.experienceSince}` },
            { n: <CountUp to={2021} from={2000} />, l: `Shop established, ${business.foundedDisplay}` },
            { n: <CountUp to={2} suffix=" branches" duration={1000} />, l: "Pattabiram & Ashok Nagar" },
            { n: <CountUp to={24} suffix="/7" />, l: "Online enquiries on WhatsApp" },
          ].map(({ n, l }) => (
            <div key={l} className="px-4 py-3 text-center lg:px-8">
              <dt className="sr-only">{l}</dt>
              <dd>
                <span className="text-gradient block text-3xl font-extrabold tracking-tight sm:text-4xl">{n}</span>
                <span className="mt-1 block text-sm font-medium text-muted">{l}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* OUR CLIENTS */}
      <section aria-labelledby="clients-title" className="border-b border-line bg-soft py-12">
        <div className="container-x mb-8 text-center">
          <p className="text-sm font-semibold text-brand-700">Trusted by businesses &amp; institutions</p>
          <h2 id="clients-title" className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Our Clients</h2>
        </div>
        <ClientLogos items={clients} />
      </section>

      {/* SERVICES: bento */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="What we do" title="Everything your laptop or desktop needs, under one roof" text="From a cracked screen to a dead motherboard, slow software or a laptop for your next semester." />
            <Link href="/services" className={cx(btn.base, btn.outline, "px-5 py-2.5 text-sm")}>All services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-4">
            {BENTO_ORDER.map((idx) => serviceCategories[idx]).map((c, i) => {
              const feature = i === 0;
              const wide = i === 5 || i >= 8;
              return (
                <Link
                  key={c.href}
                  href={c.href}
                  className={cx(
                    "group card card-hover reveal relative flex overflow-hidden",
                    feature ? "flex-col sm:col-span-2 lg:row-span-2" : wide ? "flex-col sm:col-span-2 sm:flex-row" : "flex-col",
                  )}
                >
                  <div className={cx("shine relative overflow-hidden bg-soft", feature ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : wide ? "aspect-[16/10] sm:aspect-auto sm:w-1/2" : "aspect-[16/10]")}>
                    <Image src={c.image} alt="" fill sizes={feature ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                    {feature && <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />}
                  </div>
                  <div className={cx("flex flex-col p-5", feature && "lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-8", wide && "sm:w-1/2 sm:justify-center sm:p-7")}>
                    {feature && <span className="mb-3 hidden w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white backdrop-blur lg:inline-block">Most requested</span>}
                    <h3 className={cx("text-lg", feature && "lg:text-3xl lg:text-white")}>{c.title}</h3>
                    <p className={cx("mt-2 text-[0.95rem] leading-relaxed text-muted", feature && "lg:max-w-md lg:text-white/80")}>{c.text}</p>
                    <span className={cx("mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700", feature && "lg:text-white")}>
                      Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-sm font-semibold text-muted">Popular repairs:</span>
            {popular.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-ink shadow-sm transition-colors hover:border-brand-100 hover:bg-brand-50 hover:text-brand-800">
                {s.navLabel}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY: every service image, each linking to the page for that search */}
      <section aria-labelledby="explore-heading" className="overflow-hidden border-y border-line bg-gradient-to-b from-white to-brand-50/50 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow">Repair · Buy · Rent</p>
              <h2 id="explore-heading" className="mt-4 text-3xl sm:text-[2.35rem] sm:leading-[1.12]">Repair it, upgrade it, buy one or rent one</h2>
              <p className="lead mt-3">Laptop and desktop repair, software installation, second-hand and new laptops, and laptops, projectors and servers on rent, from our Pattabiram and Ashok Nagar branches.</p>
            </div>
            <Link href="/services" className={cx(btn.base, btn.outline, "px-5 py-2.5 text-sm")}>See every service <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
        <div className="mt-10">
          <ImageMarquee items={gallery} />
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="section bg-soft">
        <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Why Quantum Systems" title={`Why customers choose us as their ${business.claim} laptop service center`} text={`Established in ${business.foundedDisplay}, with ${business.expertiseYears} years of computer repair experience. We find the real fault, explain it in plain language and agree the estimate with you before we touch the device.`} />
            <div className="ring-gradient mt-8 overflow-hidden rounded-3xl bg-white p-2 shadow-[var(--shadow-lift)]">
              <Image src="/images/services/chip-level-repair.webp" alt="Chip-level motherboard repair" width={626} height={417} sizes="(min-width:1024px) 40vw, 100vw" className="h-auto w-full rounded-[1.25rem]" />
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {strengths.map((s, i) => {
              const Icon = strengthIcons[i % strengthIcons.length];
              return (
                <li key={s.title} className="card card-hover reveal p-6">
                  <span className="icon-chip"><Icon className="h-5 w-5" aria-hidden /></span>
                  <h3 className="mt-4 text-lg">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{s.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* REFURBISHED */}
      <section className="section">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Refurbished & new laptops" title="Cleaned, tested laptops ready for work and study" text={`Refurbished and pre-owned laptops from ${business.brandsSold.join(", ")}, plus new laptops and desktops.`} />
            <Link href="/refurbished-laptops" className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:underline">Browse the catalogue <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          {featured.length > 0 ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p) => <ProductCard key={p.slug} p={p} />)}
            </div>
          ) : (
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
              <div className="card overflow-hidden">
                <Image src="/images/services/refurbished-laptops.webp" alt="Refurbished laptops at Quantum Systems" width={900} height={501} sizes="(min-width:1024px) 50vw, 100vw" className="h-auto w-full" />
              </div>
              <div className="card flex flex-col p-7">
                <h3 className="text-xl">Stock changes every week</h3>
                <p className="mt-2 text-muted">Tell us your budget and what you'll use the laptop for. We'll share what's currently available, with photos and specifications.</p>
                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {refurbishedTypes.map((t) => (
                    <li key={t.name} className="flex items-center gap-2 text-sm font-semibold"><Check className="h-4 w-4 text-leaf-700" aria-hidden />{t.name}</li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <ContactLink kind="whatsapp" href={whatsappLink("Hello Quantum Systems, I would like to know which refurbished laptops are currently available.")} label="WhatsApp (refurbished home)" className={cx(btn.base, btn.whatsapp)}>
                    <WhatsAppIcon className="h-4.5 w-4.5" /> Ask for current stock
                  </ContactLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PROCESS */}
      <section className="section relative overflow-hidden bg-ink text-white">
        <div aria-hidden className="bg-grid-dark pointer-events-none absolute inset-0" />
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl" />
        <div className="container-x relative">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow eyebrow-dark">How a repair works</p>
            <h2 className="mt-4 text-3xl text-white sm:text-[2.5rem] sm:leading-[1.1]">Six clear steps. <span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent">No surprises.</span></h2>
            <p className="mt-4 text-lg text-white/65">You always know what's wrong and what it costs before we start.</p>
          </div>
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <li key={s.title} className="group reveal relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-brand/40 hover:bg-white/[0.07]">
                <span className="bg-gradient-to-br from-brand to-leaf bg-clip-text text-4xl font-extrabold text-transparent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-lg text-white">{s.title}</h3>
                <p className="mt-1.5 text-white/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TESTIMONIALS (from client's own website) */}
      {testimonials.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="What customers say" title="Feedback from our customers" center />
            <ReviewSlider items={testimonials} interval={5000} />
            <p className="mt-8 text-center">
              <a href={business.reviewsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">Read our reviews on Google →</a>
            </p>
          </div>
        </section>
      )}

      {/* LOCATIONS */}
      <section className="section bg-soft">
        <div className="container-x">
          <SectionHeading eyebrow="Visit us" title="Our laptop service centers in Pattabiram & Ashok Nagar" text="Walk in during working hours, or call or WhatsApp first so we're ready for your device." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {publishedBranches.map((b) => <BranchCard key={b.slug} b={b} />)}
          </div>
        </div>
      </section>

      {/* LOCAL COVERAGE */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Areas we serve"
            title="Two real branches, and the neighbourhoods around them"
            text="Our Pattabiram branch on CTH Road serves Avadi, Hindu College, Nemilichery, Thiruninravur, Veppampattu and Thirumullaivoyal. Our Ashok Nagar head office serves K.K. Nagar, West Mambalam, Vadapalani and T. Nagar. Each area page tells you exactly which shop to visit."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {publishedBranches.map((b) => (
              <li key={b.slug}>
                <Link href={`/locations/${b.slug}`} className="card card-hover flex items-center justify-between gap-3 border-brand-100 p-4 font-semibold hover:border-brand-100">
                  <span><span className="block text-xs font-semibold uppercase tracking-wider text-leaf-700">Branch</span>Laptop service center in {b.shortName}</span>
                  <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-areas/${a.slug}`} className="card card-hover flex items-center justify-between gap-3 p-4 font-semibold hover:border-brand-100">
                  <span><span className="block text-xs font-semibold uppercase tracking-wider text-muted">Service area</span>Laptop service near {a.name}</span>
                  <ArrowRight className="h-4 w-4 text-brand-700" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-soft">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Questions customers ask us" text="Can't find your answer? Call or WhatsApp. We're happy to help." />
          <FaqList faqs={generalFaqs.slice(2, 17)} />
        </div>
        <JsonLd data={faqLd(generalFaqs.slice(2, 17))} />
      </section>

      {/* Both shops, so the home page carries full local-business details (same @id as the branch pages). */}
      <JsonLd data={publishedBranches.map(branchLd)} />

      <CtaBand />
    </>
  );
}
