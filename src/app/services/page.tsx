import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { rentals } from "@/data/content";
import { brands } from "@/data/brands";
import { pageMetadata } from "@/lib/seo";
import { PageHeader, SectionHeading } from "@/components/ui/primitives";
import { CtaBand, ImageCard } from "@/components/home/blocks";

export const metadata = pageMetadata({
  title: "Laptop & Computer Services in Chennai",
  description:
    "Laptop and desktop repair in Chennai: chip-level motherboard work, screens, keyboards, SSD/RAM upgrades, data recovery, Mac, printers, software and rentals.",
  path: "/services",
});

export default function ServicesPage() {
  const repair = services.filter((s) => s.category === "repair");
  const setup = services.filter((s) => s.category === "setup");
  const software = services.filter((s) => s.category === "software");
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Our services"
        title="Laptop, desktop and IT services in Chennai"
        intro="Sales, service, software and rentals: everything Quantum Systems offers at our Ashok Nagar and Pattabiram shops."
      />
      <section className="section">
        <div className="container-x">
          <SectionHeading eyebrow="Repair & servicing" title="Hardware repair" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {repair.map((s) => <ImageCard key={s.slug} title={s.name} text={s.summary} href={`/services/${s.slug}`} image={s.image} />)}
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="Security & classrooms" title="CCTV and interactive panels" text="Set up and serviced from both our branches." />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {setup.map((s) => <ImageCard key={s.slug} title={s.name} text={s.summary} href={`/services/${s.slug}`} image={s.image} />)}
            </div>
          </div>

          <div className="mt-20">
            <SectionHeading eyebrow="By brand" title="Laptop brands we repair" text="Independent, out-of-warranty service for all major brands." />
            <ul className="mt-6 flex flex-wrap gap-2">
              {brands.map((b) => (
                <li key={b.slug}><Link href={`/brands/${b.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 font-semibold hover:border-brand hover:text-brand-700">{b.slug === "macbook-repair" ? "MacBook repair" : `${b.name} laptop repair`}</Link></li>
              ))}
            </ul>
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Software" title="Software & IT support" />
              <div className="mt-8 grid gap-6">
                {software.map((s) => <ImageCard key={s.slug} title={s.name} text={s.summary} href={`/services/${s.slug}`} image={s.image} />)}
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Sales & rentals" title="Buy or rent" />
              <div className="mt-8 grid gap-4">
                <Link href="/refurbished-laptops" className="card card-hover flex items-center justify-between gap-4 p-6 hover:border-brand-100">
                  <span><span className="block text-lg font-bold">New & refurbished laptops</span><span className="text-muted">Laptops and desktops from HP, Dell, Lenovo, Acer, ASUS and Apple.</span></span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                </Link>
                <Link href="/rentals" className="card card-hover flex items-center justify-between gap-4 p-6 hover:border-brand-100">
                  <span><span className="block text-lg font-bold">Rentals</span><span className="text-muted">{rentals.map((r) => r.name.replace(" Rental", "")).join(", ")}.</span></span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-brand-700" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
